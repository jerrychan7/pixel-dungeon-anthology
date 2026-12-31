// 打包时 wiki 的全部文件：页面、样式表、搜索数据、标题字体和整个网站的站点地图。除页面和站点地图外文件名都带内容哈希，
// 页面和样式表里的地址跟着改。页面写出前省掉可省的结束标签和引号。浏览器脚本由打包工具生成，这里只要它最后的路径。页面里的图用游戏的大图，
// 这里不写图片。新写的。

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SITE_URL } from '../../src/shared/project-url.ts';
import { WIKI_MANIFEST } from '../../src/shared/wiki-path.ts';
import type { SiteOptions } from '../../src/wiki/core/site.ts';
import { SHELL_FILE } from '../../src/wiki/layout/shell-file.ts';
import { SITEMAP_FILE, sitemapXml } from '../seo/sitemap.ts';
import { checkGameLinks } from '../wiki-links.plugin.ts';
import { buildHeadingFont } from './fonts.ts';
import type { SiteModule, WikiLanguage } from './load.ts';
import { minify } from './minify.ts';
import { normalize } from './normalize.ts';

export interface WikiOutput {
  /** 从站点根算的路径 → 内容。 */
  readonly files: ReadonlyMap<string, string | Buffer>;
  /** 死链接等问题，空数组表示没有。 */
  readonly problems: readonly string[];
}

/** assets/wiki-style.css → assets/wiki-style.0123456789.css */
function hashed(path: string, content: string | Buffer): string {
  const hash = createHash('sha256').update(content).digest('hex').slice(0, 10);
  return path.replace(/(?=\.[a-z0-9]+$)/, `.${hash}`);
}

/** 样式表在 assets/ 下，url() 里写的是相对它的地址，引号有没有都换。 */
export function renameStyle(css: string, names: ReadonlyMap<string, string>): string {
  return css.replaceAll(/url\((['"]?)([^'")]+)\1\)/g, (written, quote: string, url: string) => {
    const path = url.startsWith('../') ? url.slice(3) : `assets/${url}`;
    const name = names.get(path);
    if (name === undefined) {
      return written;
    }
    const relative = name.startsWith('assets/') ? name.slice('assets/'.length) : `../${name}`;
    return `url(${quote}${relative}${quote})`;
  });
}

/** 把页面里指到 assets/wiki-… 的地址换成带哈希的。没有对应文件时抛错。 */
export function renameAssets(html: string, names: ReadonlyMap<string, string>): string {
  return html.replaceAll(/assets\/wiki-[\w.-]+/g, (path) => {
    const name = names.get(path);
    if (name === undefined) {
      throw new Error(`页面指到了没有生成的文件 ${path}。`);
    }
    return name;
  });
}

export interface OutputOptions {
  readonly root: string;
  readonly site: SiteModule;
  readonly languages: readonly WikiLanguage[];
  /** 浏览器脚本打包后的路径，从站点根算。 */
  readonly script: string;
  readonly atlas: SiteOptions['atlas'];
  readonly collect?: SiteOptions['collect'];
}

// 打包检查靠 normalize 读省过的页面，补不回原样时那些检查查的就不是发布的页面。
function shortened(path: string, html: string): string {
  const short = minify(html);
  if (normalize(short) !== html) {
    throw new Error(`${path} 省掉结束标签和引号以后补不回原样。`);
  }
  return short;
}

export async function wikiOutput(options: OutputOptions): Promise<WikiOutput> {
  const { root, site: module, languages, script, atlas, collect } = options;
  const site = module.generateSite({
    languages,
    siteUrl: SITE_URL,
    atlas,
    ...(collect === undefined ? {} : { collect }),
  });
  const files = new Map<string, string | Buffer>();
  const names = new Map([[module.CLIENT_SCRIPT, script]]);
  const put = (path: string, content: string | Buffer): string => {
    const name = hashed(path, content);
    names.set(path, name);
    files.set(name, content);
    return name;
  };

  for (const picture of site.pictures) {
    put(module.picturePath(picture), readFileSync(join(root, 'src/wiki/interface', picture)));
  }
  const shells: [string, string][] = [];
  for (const [path, text] of site.files) {
    if (SHELL_FILE.test(path)) {
      shells.push([path, text]);
    } else if (path !== module.STYLESHEET) {
      put(path, text);
    }
  }
  // 共用文件里写着搜索数据和图标文件的地址，它们有了最后的名字，才能改它、算它的哈希。
  for (const [path, text] of shells) {
    put(path, renameAssets(text, names));
  }
  const fonts = await Promise.all(
    languages.map(async ({ code }) => {
      const font = module.headingFont(code);
      const headings = site.pages
        .filter((page) => page.language === code)
        .flatMap((page) => page.headings);
      return {
        path: `fonts/${font.name}.woff2`,
        content: await buildHeadingFont(root, font, headings),
      };
    }),
  );
  for (const { path, content } of fonts) {
    put(path, content);
  }
  // 样式表里指到的文件都有了最后的名字，才能改它、算它的哈希。
  put(module.STYLESHEET, renameStyle(site.files.get(module.STYLESHEET) ?? '', names));
  for (const { path, html } of site.pages) {
    files.set(path, shortened(path, renameAssets(html, names)));
  }
  const search = Object.fromEntries(
    languages.map(({ code }) => [code, names.get(module.searchPath(code))]),
  );
  files.set(WIKI_MANIFEST, JSON.stringify({ search }));
  // 整个网站的站点地图，首页和游戏页也在里面。页面清单只有生成器知道，所以在这里写。
  files.set(SITEMAP_FILE, sitemapXml(site.pages));
  const codes = languages.map(({ code }) => code);
  return { files, problems: [...site.problems, ...checkGameLinks(site.pages, codes)] };
}
