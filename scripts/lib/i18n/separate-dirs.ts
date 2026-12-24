// 哪些词条不归游戏用。这些目录下的词条不进游戏的语言 JSON，也不进游戏的像素字体；它们由用它的页面
// 直接打进脚本或者写进生成的页面，字体另切。新写的。

/** 从仓库根起、用 / 分隔的目录；目录下任何深度的 i18n/ 都算。新增单独打包的页面时添在这里。 */
export const SEPARATE_DIRS: readonly string[] = ['src/ui/site', 'src/wiki'];

/** path 是相对仓库根的词条目录，或者一个模块的完整路径。 */
export function isSeparate(path: string): boolean {
  const normal = `/${path.replaceAll('\\', '/')}/`;
  return SEPARATE_DIRS.some((dir) => normal.includes(`/${dir}/`));
}
