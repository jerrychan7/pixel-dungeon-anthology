// 取产物里的一份许可原文。新写的。单独一个文件，界面测试里换掉它。

import { SITE_ROOT } from '../site-root';

/** file 是相对部署根路径的文件名。 */
export function licenseUrl(file: string): string {
  return `${SITE_ROOT}${file}`;
}

export async function loadLicenseText(file: string): Promise<string> {
  const response = await fetch(licenseUrl(file));
  // 开发服务器对没有的路径回首页，状态码也是 200。
  if (!response.ok || response.headers.get('Content-Type')?.startsWith('text/html') === true) {
    throw new Error(`${file}: ${response.status}`);
  }
  return response.text();
}
