// 让类型检查认识 vite 能处理、但 tsc 自己不认识的文件，例如样式表、图片、字体。
/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 打包这一版用的标签，发布时设，见 docs/operations/releasing.md。 */
  readonly VITE_SOURCE_REF?: string;
}

/** 本项目的版本号，打包时写进来，见 scripts/lib/project-version.ts。 */
declare const PROJECT_VERSION: string;

// 有译文的语言清单，由 scripts/languages.ts 生成。
declare module 'virtual:languages' {
  const list: readonly {
    readonly code: import('@shared/languages').LanguageCode;
    /** 从 BASE_URL 起的文件路径。 */
    readonly file: string;
    readonly translated: number;
    readonly total: number;
  }[];
  export default list;
  /** 运行时能重新取到的清单文件，从 BASE_URL 起的路径，内容和默认导出一样。 */
  export const manifest: string;
}

// 语言按钮图标的 data: 网址，由 scripts/language-icon.plugin.ts 生成。
declare module 'virtual:language-icon' {
  const url: string;
  export default url;
}

// 网址带内容哈希的产物：原来的部署路径 → 带哈希的路径。由 scripts/generated-assets.plugin.ts 生成。
declare module 'virtual:asset-urls' {
  const urls: Readonly<Record<string, string>>;
  export default urls;
}

// 游戏里 wiki 链接的地址表，由 scripts/wiki-links.plugin.ts 生成。
declare module 'virtual:wiki-links' {
  const table: Readonly<Record<string, string | undefined>>;
  export default table;
}
