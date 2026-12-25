// wiki-head.js 的内容：换外观的代码和含剧透页面用的代码。全部页面的 <head> 里同步引用这一个文件。新写的。

import { readFileSync } from 'node:fs';

// 去掉整行的注释和缩进。地址要整个写出来传进来：用模板字符串拼文件名的话，Vite 会把匹配到的脚本当模块载入。
const source = (file: URL): string =>
  readFileSync(file, 'utf8')
    .replaceAll(/^ *\/\/.*\n/gm, '')
    .replaceAll(/^ +/gm, '');

export function headScript(): string {
  return (
    source(new URL('./look-script.js', import.meta.url)) +
    source(new URL('./spoiler-script.js', import.meta.url))
  );
}

/** 含剧透页面的正文里唯一的内联脚本。共用文件没取到时什么也不做。 */
export const SPOILER_CALL = 'window.wikiSpoiler?.(document.currentScript.parentElement)';
