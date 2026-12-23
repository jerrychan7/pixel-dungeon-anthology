// 部署路径换成网址。打包时生成的产物网址带内容哈希，清单由 scripts/generated-assets.plugin.ts 给。新写的。

import urls from 'virtual:asset-urls';

/** path 相对部署的根，例如 `fonts/ja-10.woff2`。清单里没有的原样用。 */
export function deployUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${urls[path] ?? path}`;
}
