import { PickerOptions } from './types';
export declare function loadGoogleApis(): Promise<void>;
export declare function getAccessToken(clientId: string): Promise<string>;
/**
 * Opens the Google Drive Picker to select files.
 * @param options Configuration for the picker.
 * @returns A promise that resolves with an array of selected File objects.
 * @throws {GooglePickerError} On any configuration, authentication, or selection error.
 */
export declare function openGoogleDrivePicker(options: PickerOptions): Promise<File[]>;
export * from './types';
export * from './errors';
