import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { CATEGORIES } from './categories';
import { PAGES } from './pages';

const root = fileURLToPath(new URL('../../../', import.meta.url));

function sources(dir: string): { file: string; imports: string[] }[] {
  return readdirSync(root + dir, { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.tsx?$/.test(file) && !file.includes('node_modules'))
    .map((file) => ({
      file: `${dir}/${file}`,
      imports: [
        ...readFileSync(`${root}${dir}/${file}`, 'utf8').matchAll(/(?:from |import\()'([^']+)'/g),
      ].map((match) => match[1] ?? ''),
    }));
}

describe('哪些部分能互相 import', () => {
  it('src/wiki/ 以外的代码不 import 它', () => {
    const bad = [...sources('src'), ...sources('scripts')]
      // scripts/seo/ 在打包时查生成出的 wiki 页面，页面清单要从生成器取。
      // wiki-body.ts 查各语言的正文，要知道哪些语言有这几页。
      .filter(
        ({ file }) =>
          !/^(src\/wiki\/|scripts\/wiki|scripts\/seo\/|scripts\/lib\/i18n\/wiki-body\.ts$)/.test(
            file,
          ),
      )
      // 相对路径按引用它的文件换算，scripts/wiki/ 是生成 wiki 的脚本，别的检查脚本可以引用。
      .filter(({ file, imports }) =>
        imports.some((from) =>
          from.startsWith('.')
            ? join(dirname(file), from).startsWith('src/wiki/')
            : /(^|\/)wiki(\/|$)/.test(from),
        ),
      );
    expect(bad.map(({ file }) => file)).toEqual([]);
  });

  it('src/wiki/ 从界面只用词条，画面只用怪物图的数据，测试以外不用测试工具', () => {
    const bad = sources('src/wiki').flatMap(({ file, imports }) =>
      imports
        .filter(
          (from) =>
            (from.startsWith('@ui') && !/^@ui\/([a-z-]+\/)?i18n$/.test(from)) ||
            (from.startsWith('@render') && from !== '@render/sprites/mob-specs') ||
            (!/\.test\.tsx?$/.test(file) && /(^|\/)testing(\/|-)|\/testing\//.test(from)),
        )
        .map((from) => `${file}: ${from}`),
    );
    expect(bad).toEqual([]);
  });

  it('每个分类有自己的测试，页面表里的页各归一个分类', () => {
    for (const { name } of CATEGORIES) {
      expect(readdirSync(`${root}src/wiki/${name}`)).toContain(
        name === 'example' ? 'index.ts' : 'category.test.ts',
      );
    }
    const owned = CATEGORIES.flatMap(({ name, pages }) => pages.map((page) => [page, name]));
    expect(Object.fromEntries(owned)).toEqual(PAGES);
    expect(owned).toHaveLength(Object.keys(PAGES).length);
  });
});
