import { PickerOptions, PickerFile } from './types';
import { GooglePickerError, ErrorCodes } from './errors';

let gapiLoaded = false;
let gisLoaded = false;

const SCOPES = 'https://www.googleapis.com/auth/drive.file';
const DISCOVERY_DOC =
  'https://www.googleapis.com/discovery/v1/apis/drive/v3/rest';
const ACCESS_TOKEN_KEY = 'google_drive_picker_plus_access_token';

function validateOptions(options: PickerOptions) {
  if (!options.clientId || !options.apiKey || !options.appId) {
    throw new GooglePickerError(ErrorCodes.MISSING_CONFIG);
  }
}

export function loadGoogleApis(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (gapiLoaded && gisLoaded) {
      return resolve();
    }

    const handleScriptLoad = (type: 'gapi' | 'gis') => {
      if (type === 'gapi') gapiLoaded = true;
      if (type === 'gis') gisLoaded = true;
      if (gapiLoaded && gisLoaded) {
        // @ts-ignore
        window.gapi.load('client:picker', () => {
          resolve();
        });
      }
    };

    if (!gapiLoaded) {
      const gapiScript = document.createElement('script');
      gapiScript.src = 'https://apis.google.com/js/api.js';
      gapiScript.async = true;
      gapiScript.defer = true;
      gapiScript.onload = () => handleScriptLoad('gapi');
      gapiScript.onerror = () =>
        reject(new GooglePickerError(ErrorCodes.SCRIPT_LOAD_FAILED));
      document.body.appendChild(gapiScript);
    }

    if (!gisLoaded) {
      const gisScript = document.createElement('script');
      gisScript.src = 'https://accounts.google.com/gsi/client';
      gisScript.async = true;
      gisScript.defer = true;
      gisScript.onload = () => handleScriptLoad('gis');
      gisScript.onerror = () =>
        reject(new GooglePickerError(ErrorCodes.SCRIPT_LOAD_FAILED));
      document.body.appendChild(gisScript);
    }
  });
}

export function getAccessToken(clientId: string): Promise<string> {
  const storedToken = sessionStorage.getItem(ACCESS_TOKEN_KEY);
  if (storedToken) {
    return Promise.resolve(storedToken);
  }

  return new Promise((resolve, reject) => {
    try {
      // @ts-ignore
      const tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: SCOPES,
        callback: (tokenResponse: any) => {
          if (tokenResponse && tokenResponse.access_token) {
            sessionStorage.setItem(
              ACCESS_TOKEN_KEY,
              tokenResponse.access_token
            );
            resolve(tokenResponse.access_token);
          } else {
            reject(new GooglePickerError(ErrorCodes.AUTH_FAILED));
          }
        },
        error_callback: (error: any) => {
          reject(new GooglePickerError(ErrorCodes.AUTH_FAILED, error));
        },
      });
      tokenClient.requestAccessToken({ prompt: 'consent' });
    } catch (error) {
      reject(new GooglePickerError(ErrorCodes.AUTH_FAILED, error));
    }
  });
}

async function downloadAndConvertFile(
  file: PickerFile,
  token: string,
  apiKey: string
): Promise<File> {
  // @ts-ignore
  await window.gapi.client.init({ apiKey, discoveryDocs: [DISCOVERY_DOC] });
  // @ts-ignore
  window.gapi.client.setToken({ access_token: token });

  let downloadUrl: string | undefined;
  let fileName = file.name;
  let fileType = file.mimeType;

  if (file.mimeType.startsWith('application/vnd.google-apps')) {
    // @ts-ignore
    const response = await window.gapi.client.drive.files.get({
      fileId: file.id,
      fields: 'exportLinks,name',
      supportsAllDrives: true,
    });

    const exportLinks = response.result.exportLinks;
    if (!exportLinks) {
      throw new GooglePickerError(ErrorCodes.UNSUPPORTED_FILE_TYPE);
    }

    switch (file.mimeType) {
      case 'application/vnd.google-apps.document':
        downloadUrl =
          exportLinks[
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
          ];
        fileName = `${file.name}.docx`;
        break;
      case 'application/vnd.google-apps.spreadsheet':
        downloadUrl =
          exportLinks[
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
          ];
        fileName = `${file.name}.xlsx`;
        break;
      case 'application/vnd.google-apps.presentation':
        downloadUrl =
          exportLinks[
            'application/vnd.openxmlformats-officedocument.presentationml.presentation'
          ];
        fileName = `${file.name}.pptx`;
        break;
    }
    fileType = 'application/octet-stream';
  } else {
    downloadUrl = `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media`;
  }

  if (!downloadUrl) {
    throw new GooglePickerError(ErrorCodes.UNSUPPORTED_FILE_TYPE);
  }

  const res = await fetch(downloadUrl, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new GooglePickerError(
      ErrorCodes.DOWNLOAD_FAILED,
      await res.json().catch(() => ({}))
    );
  }

  const blob = await res.blob();
  return new File([blob], fileName, { type: fileType });
}

/**
 * Opens the Google Drive Picker to select files.
 * @param options Configuration for the picker.
 * @returns A promise that resolves with an array of selected File objects.
 * @throws {GooglePickerError} On any configuration, authentication, or selection error.
 */
export async function openGoogleDrivePicker(
  options: PickerOptions
): Promise<File[]> {
  validateOptions(options);

  await loadGoogleApis();
  const token = await getAccessToken(options.clientId);

  const selectedFiles = await new Promise<PickerFile[]>((resolve, reject) => {
    // @ts-ignore
    const view = new window.google.picker.DocsView(
      // @ts-ignore
      window.google.picker.ViewId.DOCS
    );
    if (options.mimeTypes) {
      view.setMimeTypes(options.mimeTypes.join(','));
    }

    // @ts-ignore
    const pickerBuilder = new window.google.picker.PickerBuilder()
      .setAppId(options.appId)
      .setOAuthToken(token)
      .setDeveloperKey(options.apiKey)
      .addView(view)
      .setCallback((data: any) => {
        // @ts-ignore
        if (data.action === window.google.picker.Action.PICKED) {
          const docs = data.docs as PickerFile[];
          // Check file size limit if provided
          if (options.maxFileSizeMB) {
            const limitBytes = options.maxFileSizeMB * 1024 * 1024;
            const oversizedFile = docs.find(
              (doc) => parseInt(doc.sizeBytes, 10) > limitBytes
            );
            if (oversizedFile) {
              return reject(
                new GooglePickerError(ErrorCodes.FILE_SIZE_LIMIT_EXCEEDED)
              );
            }
          }
          resolve(docs);
          // @ts-ignore
        } else if (data.action === window.google.picker.Action.CANCEL) {
          reject(new GooglePickerError(ErrorCodes.USER_CANCELLED));
        }
      });

    if (options.multiSelect !== false) {
      // @ts-ignore
      pickerBuilder.enableFeature(
        // @ts-ignore
        window.google.picker.Feature.MULTISELECT_ENABLED
      );
    }

    const picker = pickerBuilder.build();
    picker.setVisible(true);
  });

  const downloadPromises = selectedFiles.map((file) =>
    downloadAndConvertFile(file, token, options.apiKey)
  );

  return Promise.all(downloadPromises);
}

export * from './types';
export * from './errors';
