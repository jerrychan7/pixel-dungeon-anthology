// 本项目公开的源码仓库。关于页和产物里的许可记录用它。新写的。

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
