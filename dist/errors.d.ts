import { PickerError } from './types';
export declare const ErrorCodes: {
    MISSING_CONFIG: string;
    SCRIPT_LOAD_FAILED: string;
    AUTH_FAILED: string;
    USER_CANCELLED: string;
    FILE_SIZE_LIMIT_EXCEEDED: string;
    DOWNLOAD_FAILED: string;
    UNSUPPORTED_FILE_TYPE: string;
    UNKNOWN_ERROR: string;
};
export declare const ErrorMessages: Record<string, string>;
export declare class GooglePickerError extends Error implements PickerError {
    code: string;
    constructor(code: string, originalError?: any);
}
