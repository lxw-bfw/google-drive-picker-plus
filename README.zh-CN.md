# Google Drive Picker Plus

[![NPM version](https://img.shields.io/npm/v/google-drive-picker-plus.svg)](https://www.npmjs.com/package/google-drive-picker-plus)
[![Build Status](https://img.shields.io/github/actions/workflow/status/your-username/google-drive-picker-plus/main.yml)](https://github.com/your-username/google-drive-picker-plus/actions)

[English](./README.md)


一个现代化、零依赖、支持 TypeScript 的 **Google Drive Picker API 和 OAuth2 封装库**，帮助你在web应用前端中快速无缝集成 Google Drive 文件选择功能。
****
## 💌简单演示

<img src="https://ik.imagekit.io/lxwgemmke/chatai-images/PixPin_2025-09-18_18-04-21.gif?updatedAt=1758190083538&tr=n-ik_ml_thumbnail" alt="demo-gif" style="zoom:150%;" />

## ✨ 功能特性

- **现代 & 简单：** **只需一个异步函数即可完成整个流程**。
- **TypeScript 优先：** 100% 使用 TypeScript 编写，提供完善的类型定义。
- **可配置化：** 可自定义 MIME 类型、文件大小限制和选择模式。
- **健壮的错误处理：** 标准化错误对象，便于统一管理。
- **多模块格式支持：** 兼容 UMD、CJS、ESM，满足不同环境需求。

## 🚀 安装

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

### API 参考

#### `openGoogleDrivePicker(options: PickerOptions): Promise<File[]>`

options: PickerOptions 对象。

clientId: string：必填。你的 Google API Client ID。

apiKey: string：必填。你的 Google API Key。

appId: string：必填。你的 Google App ID。

mimeTypes?: string[]：可选。允许的 MIME 类型数组。

maxFileSizeMB?: number：可选。最大文件大小（单位：MB）。

multiSelect?: boolean：可选。是否允许多文件选择，默认为 true。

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
