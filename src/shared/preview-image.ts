// 分享链接时显示的那张图：文件名和大小。图由 scripts/preview-image.ts 画出，存在 public/ 下。

export const PREVIEW_IMAGE = {
  file: 'preview.webp',
  type: 'image/webp',
  width: 1200,
  height: 630,
} as const;
