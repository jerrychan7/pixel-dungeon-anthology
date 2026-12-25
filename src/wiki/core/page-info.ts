// 造出组件用的那一页（page-context.ts 的 PageInfo）。

import type { LanguageCode } from '@shared/languages';
import type { JSX } from '@solidjs/web';
import { EntryLink } from '../components/links';
import { ltr, range } from '../components/numbers';
import { COMMON_NUMBERS, common } from './draft';
import { type Draft, draftText } from './draft-format';
import { fill } from './fill';
import { titleOf } from './game';
import { plainText } from './markup';
import type { PageInfo, TextValues } from './page-context';
import { type PageId, pageLanguage, pagePath, picturePath, relativeUrl } from './pages';
import type { SpriteAtlas } from './sprite-atlas';
import type { CategoryName, EntryId, SharedData, SpriteRef, TextParam } from './types';

export interface PageOptions {
  readonly language: LanguageCode;
  readonly page: PageId;
  readonly shared: SharedData;
  readonly category: CategoryName;
  readonly drafts: ReadonlyMap<CategoryName, Draft>;
  /** 含剧透的页面。 */
  readonly spoilers?: ReadonlySet<PageId>;
  readonly atlas: SpriteAtlas;
  /** 画过的图块记在这里，类名 → 图块。全站共用一个；不给时只记本页。 */
  readonly sprites?: Map<string, SpriteRef>;
}

const isRange = (value: unknown): value is { min: unknown; max: unknown } =>
  typeof value === 'object' && value !== null && 'min' in value && 'max' in value;

// 选单复数用的数量：占位符 n 或 count 给的是一个数（或两端相同的范围）时用它。
function countOf(values: Readonly<Record<string, unknown>>): number | undefined {
  const given = values['count'] ?? values['n'];
  if (typeof given === 'number' || given === undefined || given === null) {
    return given ?? undefined;
  }
  if (isRange(given)) {
    return given.min === given.max && typeof given.min === 'number' ? given.min : undefined;
  }
  // ltr、range 做成的片段里只有一个数时，按那个数算。
  const text = plainText(given);
  return /^\d+(\.\d+)?$/.test(text) ? Number(text) : undefined;
}

function valueOf(param: TextParam): JSX.Element {
  if (typeof param === 'number') {
    return ltr(param);
  }
  return 'entry' in param ? EntryLink({ id: param.entry }) : range(param.min, param.max);
}

// 一块图在哪里、多大，和叫什么无关。
const blockOf = ({ sheet, x, y, width, height, under }: SpriteRef): string =>
  JSON.stringify([sheet, x, y, width, height, under && [under.sheet, under.x, under.y]]);

const CLASS_NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

function addSprite(sprites: Map<string, SpriteRef>, ref: SpriteRef): void {
  if (!CLASS_NAME.test(ref.name)) {
    throw new Error(`图块的名字 ${JSON.stringify(ref.name)} 不能当类名。`);
  }
  const known = sprites.get(ref.name);
  if (known === undefined) {
    sprites.set(ref.name, ref);
  } else if (blockOf(known) !== blockOf(ref)) {
    throw new Error(`两块不同的图都叫 ${ref.name}。`);
  }
}

const mapValues = <T, U>(record: Readonly<Record<string, T>>, change: (value: T) => U) =>
  Object.fromEntries(Object.entries(record).map(([name, value]) => [name, change(value)]));

export function createPageInfo(options: PageOptions): PageInfo {
  const { language, page, shared, category, drafts, atlas, spoilers } = options;
  const sprites = options.sprites ?? new Map<string, SpriteRef>();
  const anchors = new Map<string, 'entry' | 'heading'>();
  const pictures = new Set<string>();
  const entryPictures = new Map<string, SpriteRef>();
  const standing = new Map<string, { anchor: string; picture: SpriteRef }>();
  const titles = new Map<EntryId, string>();
  const from = pagePath(page, language);
  const fixed: TextValues = mapValues(COMMON_NUMBERS, ltr);

  const textFrom: PageInfo['textFrom'] = ({ draft, key, params = {} }, extra = {}) => {
    const entry = drafts.get(draft)?.[key];
    if (entry === undefined) {
      throw new Error(`${draft} 的词条里没有 ${key}。`);
    }
    const count = countOf({ ...params, ...extra });
    return fill(draftText(entry, language, count), { ...mapValues(params, valueOf), ...extra });
  };

  return {
    language,
    page,
    shared,
    atlas,
    useSprite(ref) {
      addSprite(sprites, ref);
    },
    textFrom,
    text: (key, values) => textFrom({ draft: category, key }, values),
    common: (key, values = {}) =>
      fill(draftText(common[key], language, countOf(values)), { ...fixed, ...values }),
    title(id) {
      const known = titles.get(id) ?? titleOf(id, language);
      titles.set(id, known);
      return known;
    },
    spoils: (target) => spoilers?.has(target) === true,
    urlOf: (target) => relativeUrl(from, pagePath(target, pageLanguage(target, language))),
    pictures,
    picture(file) {
      pictures.add(file);
      return relativeUrl(from, picturePath(file));
    },
    anchors,
    claim(anchor, kind) {
      if (anchors.has(anchor)) {
        throw new Error(`${page} 页里锚点 ${anchor} 用了两次。`);
      }
      anchors.set(anchor, kind);
    },
    entryPictures,
    depict(anchor, picture) {
      entryPictures.set(anchor, picture);
    },
    standing,
    stand(anchor, picture, kind = blockOf(picture)) {
      if (!standing.has(kind)) {
        standing.set(kind, { anchor, picture });
      }
    },
  };
}
