// 网站地址只写在 src/shared/project-url.ts 的 SITE_URL。这里把 HTML 页面和 public/ 下文件里的占位符换成它，
// 并查打包产物里有没有没换掉的占位符、和 SITE_URL 不一致的网址。新写的。

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { SITE_URL } from '../../src/shared/project-url.ts';

/** public/ 下写了占位符的文件。它们原样复制，不经过 Vite 对页面的处理，要另外换。值是开发服务器给的类型。 */
export const FILLED_PUBLIC_FILES: Readonly<Record<string, string>> = {
  '404.html': 'text/html; charset=utf-8',
  'manifest.webmanifest': 'application/manifest+json',
};

/** __SITE_URL__ 换成完整网址，__SITE_PATH__ 换成网址里从域名后面起的路径（以 / 开头和结尾）。 */
export function fillSite(text: string): string {
  return text
    .replaceAll('__SITE_URL__', SITE_URL)
    .replaceAll('__SITE_PATH__', new URL(SITE_URL).pathname);
}

const PLACEHOLDER = /__(?:SITE_URL|SITE_PATH|PORTED_VERSION|PROJECT_VERSION|ENTRY_FAILURE_TEXT)__/g;

const TEXT_FILE = /\.(?:html|js|css|json|webmanifest|txt|xml)$/;

/** 页面相对部署根的文件名 → 它的 canonical 应当指向的网址。wiki 的页面由 scripts/wiki/built.ts 查。 */
const CANONICAL: Readonly<Record<string, string>> = {
  'index.html': SITE_URL,
  'original/index.html': `${SITE_URL}original/`,
};

/**
 * directory 是打包产物。返回发现的问题，每项以文件名开头：没换掉的占位符；
 * 域名是本站、开头却不是 SITE_URL 的网址；首页和游戏页的 canonical 不对。
 */
export function addressProblems(directory: string): string[] {
  const host = new URL(SITE_URL).host.replaceAll('.', '\\.');
  // 域名后面紧接着字母、数字、- 或者「.字母」时是另一个域名。
  const address = new RegExp(`https?://${host}(?![\\w-]|\\.\\w)[^\\s"'\`<>()\\\\]*`, 'g');
  const files = readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && TEXT_FILE.test(entry.name))
    .map((entry) => relative(directory, join(entry.parentPath, entry.name)).split(sep).join('/'));
  return files.flatMap((file) => {
    const text = readFileSync(join(directory, file), 'utf8');
    const problems = [
      ...[...text.matchAll(PLACEHOLDER)].map(([found]) => `${file}: 占位符 ${found} 没有换掉`),
      ...[...text.matchAll(address)]
        .filter(([found]) => !found.startsWith(SITE_URL))
        .map(([found]) => `${file}: 网址 ${found} 的开头不是 ${SITE_URL}`),
    ];
    const canonical = CANONICAL[file];
    if (canonical !== undefined && !text.includes(`<link rel="canonical" href="${canonical}"`)) {
      problems.push(`${file}: canonical 应当是 ${canonical}`);
    }
    return problems;
  });
}
