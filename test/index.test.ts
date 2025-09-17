import {
  openGoogleDrivePicker,
  GooglePickerError,
  ErrorCodes,
  loadGoogleApis,
  getAccessToken,
} from '../src';

jest.mock('../src/index.ts', () => {
  const originalModule = jest.requireActual('../src/index.ts');
  return {
    ...originalModule,
    loadGoogleApis: jest.fn().mockResolvedValue(undefined),
    getAccessToken: jest.fn().mockResolvedValue('mock_access_token'),
  };
});

// Mock the global google object
beforeAll(() => {
  // @ts-ignore
  global.google = {
    accounts: {
      oauth2: {
        initTokenClient: jest.fn().mockReturnValue({
          requestAccessToken: jest.fn(),
        }),
      },
    },
    picker: {
      Action: {
        PICKED: 'picked',
        CANCEL: 'cancel',
      },
      DocsView: jest.fn(),
      PickerBuilder: jest.fn().mockImplementation(() => ({
        setAppId: jest.fn().mockReturnThis(),
        setOAuthToken: jest.fn().mockReturnThis(),
        setDeveloperKey: jest.fn().mockReturnThis(),
        addView: jest.fn().mockReturnThis(),
        enableFeature: jest.fn().mockReturnThis(),
        setCallback: jest.fn().mockImplementation(function (this: any, cb) {
          // Simulate user picking a file
          cb({
            action: 'picked',
            docs: [
              {
                id: '123',
                name: 'test.txt',
                mimeType: 'text/plain',
                sizeBytes: '1024',
              },
            ],
          });
          return this;
        }),
        build: jest.fn().mockReturnValue({
          setVisible: jest.fn(),
        }),
      })),
    },
    gapi: {
      load: jest.fn((_api, cb) => cb()),
    },
  };
});

beforeEach(() => {
  // @ts-ignore
  fetch.resetMocks();
});

describe('openGoogleDrivePicker', () => {
  const validOptions = {
    clientId:
      '448282291570-vbiu3kagmku2oht1id849m5kujri8oi6.apps.googleusercontent.com',
    apiKey: 'AIzaSyBhPn_zy-y1lviQ7_FmyLPHhfqWZYI3d_E',
    appId: '448282291570',
  };

  it('should throw an error if required options are missing', async () => {
    const incompleteOptions = { clientId: '', apiKey: '', appId: '' };
    await expect(openGoogleDrivePicker(incompleteOptions)).rejects.toThrow(
      new GooglePickerError(ErrorCodes.MISSING_CONFIG)
    );
  });
});
