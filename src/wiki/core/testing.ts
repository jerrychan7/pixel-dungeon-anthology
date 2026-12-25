// 每个分类的 category.test.ts 调用它。只给测试用。分类的 implemented 是 false 时只查词条。

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { setLanguage } from '@shared/i18n';
import { anchorOf, ANCHORS } from './anchors';
import { elementsOf } from './body';
import { CATEGORIES } from './categories';
import type { Category, Collected } from './category';
import { rulesProblems } from './markdown';
import type { SpriteAtlas } from './sprite-atlas';
import { ASSETS, sheetSize } from './png';
import { draftProblems } from './draft-format';
import { createPageInfo } from './page-info';
import { pageLanguage } from './pages';
import { siteProblems, sitesFor } from './scan';
import { sharedProblems } from './shared-check';
import { openScene } from './scene';
import { stableText } from './stable';
import type { SharedData } from './types';

/** 别的分类什么都没有交出来。 */
export const NO_SHARED: SharedData = {
  drops: [],
  found: [],
  foundRuns: 0,
  buffSources: [],
  pageIcons: {},
};

// 假的大图：原版的图从上到下排，左边空出几个像素，横、纵坐标都不是 0，页面漏加原图的位置时看得出来。
function makeTestAtlas(): SpriteAtlas {
  const images: Record<string, readonly [number, number, number, number]> = {};
  let [x, y, widest] = [7, 5, 0];
  for (const name of readdirSync(ASSETS).filter((file) => file.endsWith('.png'))) {
    const { width, height } = sheetSize(name);
    images[name] = [x, y, width, height];
    [y, widest] = [y + height, Math.max(widest, width)];
  }
  return { path: 'original-assets/atlas-test.webp', width: x + widest, height: y, images };
}

export const TEST_ATLAS: SpriteAtlas = makeTestAtlas();

/** 分类存下的取数结果。 */
export function dataFile(category: Category): string {
  return fileURLToPath(new URL(`../${category.name}/data.txt`, import.meta.url));
}

/**
 * 用存下的结果代替现取，给要生成页面的测试用。还没做完的分类给一个空页面。
 */
export function storedCollect(category: Category): Collected {
  if (!category.implemented) {
    return { data: null, shared: {}, render: () => '' };
  }
  return category.restore(JSON.parse(readFileSync(dataFile(category), 'utf8')));
}

// 分类目录里英文和简体中文的机制说明，文件名 → 内容。别的语言的译文不写依据文件，由
// pnpm run i18n 对着英文查。
function markdownOf(category: Category): Record<string, string> {
  const dir = fileURLToPath(new URL(`../${category.name}/`, import.meta.url));
  return Object.fromEntries(
    readdirSync(dir)
      .filter((file) => /(^|\.)(en|zh-Hans)\.md$/.test(file))
      .map((file) => [file, readFileSync(dir + file, 'utf8')]),
  );
}

/** 锚点是 anchor 的那个条目的 HTML，给分类的测试查正文用。 */
export function entryOf(html: string, anchor: string): string {
  const found = elementsOf(html, 'section').find(({ tag }) => tag.includes(` id="${anchor}"`));
  if (found === undefined) {
    throw new Error(`页面上没有条目 ${anchor}。`);
  }
  return found.inside;
}

/** 页首总表的 HTML。 */
export function overviewOf(html: string): string {
  const found = elementsOf(html, 'details').find(({ tag }) => /class="[^"]*\boverview\b/.test(tag));
  if (found === undefined) {
    throw new Error('页面上没有总表。');
  }
  return found.inside;
}

/** 表格各行的 HTML。 */
export const rowsOf = (html: string): string[] => elementsOf(html, 'tr').map((row) => row.inside);

/** 一行里各格的 HTML，表头的格也算。 */
export const cellsOf = (row: string): string[] =>
  elementsOf(row, 'th', 'td').map((cell) => cell.inside);

export function testCategory(category: Category): void {
  describe(category.name, () => {
    // 取数可能慢，几个检查共用一次的结果。
    let cached: Collected | null = null;
    const once = (): Collected => (cached ??= category.collect());

    it('词条的两种语言对得上，依据的规则文件没有改过', () => {
      expect(draftProblems(category.draft)).toEqual([]);
    });

    it.runIf(category.implemented)('机制说明写了依据的规则文件，这些文件没有改过', () => {
      expect(rulesProblems(markdownOf(category))).toEqual([]);
    });

    it.runIf(category.implemented)('负责的规则文件里每处随机数、伤害和状态都说明过', () => {
      expect(siteProblems(sitesFor(category.name), category.sites, once().data)).toEqual([]);
    });

    it.runIf(category.implemented)('交给别的分类的编号和词条键都存在', () => {
      const drafts = new Map(CATEGORIES.map((one) => [one.name, one.draft]));
      expect(sharedProblems(once().shared, drafts)).toEqual([]);
    });

    it.runIf(category.implemented)('负责的条目都有自己的一节', () => {
      const collected = once();
      const missing = category.pages.flatMap((page) => {
        openScene();
        setLanguage('en');
        const language = pageLanguage(page, 'en');
        const drafts = new Map([[category.name, category.draft]]);
        const info = createPageInfo({
          language,
          page,
          shared: { ...NO_SHARED, ...collected.shared },
          category: category.name,
          drafts,
          atlas: TEST_ATLAS,
        });
        const html = collected.render(page, info);
        return Object.keys(ANCHORS)
          .filter((id) => anchorOf(id).page === page)
          .filter((id) => !html.includes(`id="${anchorOf(id).anchor}"`));
      });
      expect(missing).toEqual([]);
    });

    it.runIf(category.implemented)('取数结果和存下的相同', async () => {
      const text = `${stableText(once().data)}\n`;
      const file = dataFile(category);
      if (!existsSync(file)) {
        writeFileSync(file, text);
        throw new Error(`第一次写出 ${file}：看过内容以后把它提交，再跑一次。`);
      }
      // 规则改了而结果变了时，看过差异再用 pnpm exec vitest run <这个目录> -u 更新。
      await expect(text).toMatchFileSnapshot(file);
    });
  });
}
