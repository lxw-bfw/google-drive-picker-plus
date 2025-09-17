import { PickerError } from './types';

export const ErrorCodes = {
  MISSING_CONFIG: 'MISSING_CONFIG',
  SCRIPT_LOAD_FAILED: 'SCRIPT_LOAD_FAILED',
  AUTH_FAILED: 'AUTH_FAILED',
  USER_CANCELLED: 'USER_CANCELLED',
  FILE_SIZE_LIMIT_EXCEEDED: 'FILE_SIZE_LIMIT_EXCEEDED',
  DOWNLOAD_FAILED: 'DOWNLOAD_FAILED',
  UNSUPPORTED_FILE_TYPE: 'UNSUPPORTED_FILE_TYPE',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
};

export const ErrorMessages: Record<string, string> = {
  [ErrorCodes.MISSING_CONFIG]:
    'Configuration options (clientId, apiKey, appId) are required.',
  [ErrorCodes.SCRIPT_LOAD_FAILED]: 'Failed to load Google API scripts.',
  [ErrorCodes.AUTH_FAILED]: 'Authorization failed or was denied by the user.',
  [ErrorCodes.USER_CANCELLED]: 'User cancelled the file selection.',
  [ErrorCodes.FILE_SIZE_LIMIT_EXCEEDED]:
    'One or more selected files exceed the size limit.',
  [ErrorCodes.DOWNLOAD_FAILED]: 'Failed to download file from Google Drive.',
  [ErrorCodes.UNSUPPORTED_FILE_TYPE]:
    'Unsupported file type or no download link available.',
  [ErrorCodes.UNKNOWN_ERROR]: 'An unknown error occurred.',
};

export class GooglePickerError extends Error implements PickerError {
  code: string;

  constructor(code: string, originalError?: any) {
    const message =
      ErrorMessages[code] || ErrorMessages[ErrorCodes.UNKNOWN_ERROR];
    super(message);
    this.name = 'GooglePickerError';
    this.code = code;

    if (originalError) {
      this.stack += `\nCaused by: ${originalError.stack || originalError.message}`;
    }
  }
}
