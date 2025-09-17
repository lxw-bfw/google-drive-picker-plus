/**
 * Represents a file selected from the Google Picker.
 */
export interface PickerFile {
    id: string;
    name: string;
    mimeType: string;
    sizeBytes: string;
}
/**
 * Configuration options for the Google Drive Picker.
 */
export interface PickerOptions {
    /** Google API Client ID */
    clientId: string;
    /** Google API Key */
    apiKey: string;
    /** Google App ID */
    appId: string;
    /**
     * A comma-separated list of MIME types to allow.
     * @default Allows all file types.
     * @see https://developers.google.com/drive/api/v3/mime-types
     */
    mimeTypes?: string[];
    /**
     * The maximum file size allowed, in megabytes (MB).
     * @default No limit.
     */
    maxFileSizeMB?: number;
    /**
     * Whether to allow multiple file selection.
     * @default true
     */
    multiSelect?: boolean;
}
/**
 * Standardized error object structure.
 */
export interface PickerError {
    code: string;
    message: string;
}
