// 一种语言的搜索数据：各页的名字（排在最前，搜“徽章”先到徽章页）、页面上带锚点的小标题和列表项
// （讲一类事情的那一节，同样像时比条目先出现）和全部条目。每项是名字、英文名、相对于该语言首页的地址，有别的叫法时再加一个数组。

import { type Messages, setLanguage } from '@shared/i18n';
import type { LanguageCode } from '@shared/languages';
import { aliasesOf, GAME_WORDS } from './aliases';
import { ANCHORS } from './anchors';
import type { Category } from './category';
import { common } from './draft';
import { draftText } from './draft-format';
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

// 页面自己的名字。地址不带锚点。
function pageNames(input: SearchInput): Found[] {
  return input.selected
    .filter((category) => category.implemented)
    .flatMap((category) => category.pages)
    .filter((page) => page !== '')
    .map((page) => {
      const key = common[`page.${page}`];
      return {
        page,
        anchor: '',
        name: draftText(key, pageLanguage(page, input.language)),
        english: draftText(key, 'en'),
      };
    });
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
        // 含剧透的页面上，条目里和更下一级的小标题可能本身就是内容（徽章在游戏里的名字就是获得条件），
        // 搜索结果里不列，只列顶层的小标题。
        const spoiler = category.spoilers[page] !== undefined;
        return shown
          .filter(({ level }) => !spoiler || level === 2)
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

// GAME_WORDS 里的名字，本页语言的和英文的。
function gameWords(input: SearchInput): Map<string, string[]> {
  const found = new Map<string, string[]>();
  for (const language of ['en', input.language] as const) {
    openScene();
    setLanguage(language, language === 'en' ? undefined : input.messages);
    for (const [target, names] of Object.entries(GAME_WORDS)) {
      found.set(target, [...new Set([...(found.get(target) ?? []), ...names()])]);
    }
  }
  return found;
}

export function searchData(input: SearchInput): string {
  const { language } = input;
  const home = pagePath('', language);
  const found = [...pageNames(input), ...sectionsOf(input), ...entriesOf(input)];
  const words = gameWords(input);
  return JSON.stringify(
    found.map(({ page, anchor, name, english }) => {
      const url = `${relativeUrl(home, pagePath(page, pageLanguage(page, language)))}${anchor === '' ? '' : `#${anchor}`}`;
      const target = `${page}#${anchor}`;
      const aliases = aliasesOf(target, name, english, language, words.get(target) ?? []);
      return aliases.length === 0 ? [name, english, url] : [name, english, url, aliases];
    }),
  );
}
