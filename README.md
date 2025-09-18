# Google Drive Picker Plus

[![NPM version](https://img.shields.io/npm/v/google-drive-picker-plus.svg)](https://www.npmjs.com/package/google-drive-picker-plus)
[![Build Status](https://img.shields.io/github/actions/workflow/status/your-username/google-drive-picker-plus/main.yml)](https://github.com/your-username/google-drive-picker-plus/actions)

[中文文档](./README.zh-CN.md)

A modern, zero-dependency, typescript-supported **Google Drive Picker API and OAuth2 encapsulation library ** helps you quickly and seamlessly integrate Google Drive file selection functionality in the front end of web applications.

## 💌简单演示

<img src="https://ik.imagekit.io/lxwgemmke/chatai-images/PixPin_2025-09-18_18-04-21.gif?updatedAt=1758190083538&tr=n-ik_ml_thumbnail" alt="demo-gif" style="zoom:150%;" />

## ✨ Features

- **Modern & Simple:** A single async function to handle the entire flow.
- **TypeScript First:** Fully written in TypeScript with comprehensive type definitions.
- **Configurable:** Easily customize MIME types, file size limits, and selection mode.
- **Robust Error Handling:** Standardized error objects for predictable error management.
- **Multiple Module Formats:** Supports UMD, CJS, and ESM for maximum compatibility.

## 🚀 Installation

```bash
pnpm add google-drive-picker-plus
```

## 💡 Usage

```typescript
import { openGoogleDrivePicker, GooglePickerError } from 'google-drive-picker-plus';

async function selectFiles() {
  const options = {
    clientId: 'YOUR_GOOGLE_CLIENT_ID',
    apiKey: 'YOUR_GOOGLE_API_KEY',
    appId: 'YOUR_GOOGLE_APP_ID',
    // Optional configurations
    multiSelect: true,
    maxFileSizeMB: 10,
    mimeTypes: ['image/jpeg', 'image/png', 'application/pdf'],
  };

  try {
    const files = await openGoogleDrivePicker(options);
    console.log('Selected Files:', files);
    // Now you have an array of File objects to work with!
  } catch (error) {
    if (error instanceof GooglePickerError) {
      console.error('Picker Error:', error.code, error.message);
    } else {
      console.error('An unexpected error occurred:', error);
    }
  }
}

// Call the function when needed, e.g., on a button click
document.getElementById('my-button').addEventListener('click', selectFiles);
```

### API Reference

#### `openGoogleDrivePicker(options: PickerOptions): Promise<File[]>`

- **`options`**: `PickerOptions` object.
  - `clientId: string`: **Required**. Your Google API Client ID.
  - `apiKey: string`: **Required**. Your Google API Key.
  - `appId: string`: **Required**. Your Google App ID.
  - `mimeTypes?: string[]`: Optional. An array of allowed MIME types.
  - `maxFileSizeMB?: number`: Optional. Maximum file size in MB.
  - `multiSelect?: boolean`: Optional. Allow multiple file selection. Defaults to `true`.

### Error Handling

The function throws `GooglePickerError` for predictable errors. Each error instance has `code` and `message` properties.

| Code                         | Message                                                |
| ---------------------------- | ------------------------------------------------------ |
| `MISSING_CONFIG`             | Required configuration options are missing.            |
| `SCRIPT_LOAD_FAILED`         | Failed to load Google API scripts.                     |
| `AUTH_FAILED`                | Authorization failed or was denied.                    |
| `USER_CANCELLED`             | User cancelled the file selection.                     |
| `FILE_SIZE_LIMIT_EXCEEDED`   | A selected file exceeds the size limit.                |
| ...and more                  |                                                        |
