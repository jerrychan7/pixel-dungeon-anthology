// 页名和它的画面：标题在暗处，本页的东西站在一条地板上。画面只有走进地牢显示，别的外观只显示页名。

import { Sprite } from '../components/Sprite';
import { must } from '../core/must';
import { type PageInfo, usePage } from '../core/page-context';
import type { PageId } from '../core/pages';
import { tileSprite } from '../core/png';
import type { SpriteRef } from '../core/types';

// 走进地牢里各组页面用哪个区域的地板和颜色：0 到 4 是下水道、监狱、洞穴、矮人都市、恶魔大厅。
const REGIONS: readonly (readonly [pages: RegExp, region: number])[] = [
  [/^(heroes|monsters|bosses|characters|effects|enchantments)$/, 1],
  [/^(floors|rooms)$/, 2],
  [/^mechanics\//, 3],
  [/^(tactics\/|badges$|challenges$)/, 4],
];

/** 没有列的页面用第一个区域。 */
export function regionOf(page: PageId): number {
  return REGIONS.find(([pages]) => pages.test(page))?.[1] ?? 0;
}

export const LOCKED_DOOR = tileSprite(10);

/** 代表一页的图。含剧透的页面一律是锁着的门：它们在每一页的页面列表里，图本身就会透露内容。 */
export function pageIcon(ctx: PageInfo, page: PageId): SpriteRef | undefined {
  return ctx.spoils(page) ? LOCKED_DOOR : ctx.shared.pageIcons[page];
}

const LOGO: SpriteRef = { sheet: 'banners.png', x: 0, y: 0, width: 128, height: 70 };

// 穿布甲的四个职业，站着的第一帧。
const HEROES: readonly SpriteRef[] = ['warrior.png', 'mage.png', 'rogue.png', 'ranger.png'].map(
  (sheet) => ({ sheet, x: 0, y: 15, width: 12, height: 15 }),
);

/** 画面里最多站几样东西，再多的在最宽的屏幕上也放不下。 */
const CROWD = 12;

/** 站在地板上的东西。含剧透的页面只画一扇锁着的门。 */
export function castOf(
  page: PageId,
  spoils: boolean,
  entries: readonly SpriteRef[],
  icon: SpriteRef | undefined,
): readonly SpriteRef[] {
  if (spoils) {
    return [LOCKED_DOOR];
  }
  if (entries.length > 3 && page !== 'heroes') {
    return entries.slice(0, CROWD);
  }
  if (page === '' || page === 'heroes') {
    return HEROES;
  }
  // 条目没有图的页面：打法页站着四个职业，别的页面是战士，后面是这一页在首页上的图。
  const heroes = page.startsWith('tactics/') ? HEROES : [must(HEROES[0])];
  return icon === undefined ? heroes : [...heroes, icon];
}

export function Scene(props: { title: string; spoils: boolean }) {
  const ctx = usePage();
  const { page } = ctx;
  // 几个条目用同一张图时只画一次。
  const entries = new Map(
    [...ctx.entryPictures.values()].map((picture) => [JSON.stringify(picture), picture]),
  );
  const cast = castOf(page, props.spoils, [...entries.values()], ctx.shared.pageIcons[page]);
  return (
    <div class="scene">
      {page === '' && (
        <div class="logo">
          <Sprite of={LOGO} />
        </div>
      )}
      <h1>{props.title}</h1>
      <div class="cast" aria-hidden="true">
        {cast.map((picture) => (
          <Sprite of={picture} scale={picture.height > 16 ? 2 : 3} />
        ))}
      </div>
    </div>
  );
}
