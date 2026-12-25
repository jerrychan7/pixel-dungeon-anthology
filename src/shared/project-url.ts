// 本项目发布的网址和公开的源码仓库。首页、关于页和产物里的许可记录用它。新写的。

/**
 * 网站发布后的完整网址，以 / 结尾。换域名只改这一处，还要做的事见 docs/operations/releasing.md 的「换域名」。
 * 只用在必须写完整网址的地方：canonical、hreflang、404.html。取文件不用它。
 * HTML 页面和 public/ 下的文件里写占位符，由 scripts/lib/site-address.ts 的 fillSite 换掉。
 */
export const SITE_URL = 'https://jerrychan7.github.io/pixel-dungeon-anthology/';

export const SOURCE_URL = 'https://github.com/jerrychan7/pixel-dungeon-anthology';

/**
 * 仓库里和这一版对应的源码的网址。ref 是打包这一版用的标签，发布时由环境变量 VITE_SOURCE_REF 给出；
 * 没有时是仓库首页。
 */
export function sourceUrl(ref: string | undefined): string {
  return ref === undefined || ref === '' ? SOURCE_URL : `${SOURCE_URL}/tree/${ref}`;
}

/** 产物和开发服务器上许可记录的路径，相对部署的根路径。 */
export const LICENSES_PATH = 'licenses/README.txt';
