// 一种语言的搜索数据：页面上带锚点的小标题（讲一类事情的那一节，排在前面，同样像时先出现）和
// 全部条目。每项是名字、英文名、相对于该语言首页的地址，有别的叫法时再加一个数组。

import { type Messages, setLanguage } from '@shared/i18n';
import type { LanguageCode } from '@shared/languages';
import { aliasesOf } from './aliases';
import { ANCHORS } from './anchors';
import type { Category } from './category';
import { anchorOf, type ContentsItem } from './context';
import { titleOf } from './game';
import { type PageId, pageLanguage, pagePath, relativeUrl } from './pages';
import { openScene } from './scene';

export interface SearchInput {
  readonly language: LanguageCode;
  readonly messages: Messages | undefined;
  readonly selected: readonly Category[];
  /** 某一页在某种语言下的目录。 */
  contentsOf(category: Category, page: PageId, language: LanguageCode): readonly ContentsItem[];
}

interface Found {
  readonly page: PageId;
  readonly anchor: string;
  readonly name: string;
  readonly english: string;
}

function sectionsOf(input: SearchInput): Found[] {
  const entries = new Set(Object.values(ANCHORS).map(([page, anchor]) => `${page}#${anchor}`));
  return input.selected
    .filter((category) => category.implemented)
    .flatMap((category) =>
      category.pages.flatMap((page) => {
        const shown = input.contentsOf(category, page, pageLanguage(page, input.language));
        const english = new Map(
          input.contentsOf(category, page, 'en').map(({ anchor, title }) => [anchor, title]),
        );
        return shown
          .filter(({ anchor }) => !entries.has(`${page}#${anchor}`))
          .map(({ anchor, title }) => ({
            page,
            anchor,
            name: title,
            english: english.get(anchor) ?? title,
          }));
      }),
    );
}

function entriesOf(input: SearchInput): Found[] {
  const pages = new Set(
    input.selected.filter((one) => one.implemented).flatMap((one) => one.pages),
  );
  const ids = Object.entries(ANCHORS).filter(([, [page]]) => pages.has(page));
  openScene();
  setLanguage('en');
  const english = ids.map(([id]) => titleOf(id, 'en'));
  openScene();
  setLanguage(input.language, input.messages);
  return ids.map(([id], i) => ({
    ...anchorOf(id),
    name: titleOf(id, input.language),
    english: english[i] ?? '',
  }));
}

export function searchData(input: SearchInput): string {
  const { language } = input;
  const home = pagePath('', language);
  const found = [...sectionsOf(input), ...entriesOf(input)];
  return JSON.stringify(
    found.map(({ page, anchor, name, english }) => {
      const url = `${relativeUrl(home, pagePath(page, pageLanguage(page, language)))}#${anchor}`;
      const aliases = aliasesOf(`${page}#${anchor}`, name, language);
      return aliases.length === 0 ? [name, english, url] : [name, english, url, aliases];
    }),
  );
}
