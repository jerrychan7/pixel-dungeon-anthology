// 页名和它的画面：标题在暗处，本页的东西站在一条地板上。画面只有走进地牢显示，别的外观只显示页名。

import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Terrain } from '@logic/levels/Terrain';
import { capitalizeShown } from '@shared/i18n';
import { Sprite } from '../components/Sprite';
import { must } from '../core/must';
import { type PageInfo, usePage } from '../core/page-context';
import type { PageId } from '../core/pages';
import { named, standingHero, terrainSprite } from '../core/png';
import type { SpriteRef } from '../core/types';
import type { ShellInput } from '../core/shell';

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

export const LOCKED_DOOR = terrainSprite(Terrain.LOCKED_DOOR);

/** 代表一页的图。含剧透的页面一律是锁着的门：它们在每一页的页面列表里，图本身就会透露内容。 */
export function pageIcon(ctx: PageInfo, page: PageId): SpriteRef | undefined {
  return ctx.spoils(page) ? LOCKED_DOOR : ctx.shared.pageIcons[page];
}

const LOGO = named('banner-title', {
  sheet: 'banners.png',
  x: 0,
  y: 0,
  width: 128,
  height: 70,
});

/** 站在地板上的一样东西，和它的条目在哪一页的哪个锚点。没有条目时不写。 */
interface Standing {
  readonly picture: SpriteRef;
  readonly entry?: { readonly page: PageId; readonly anchor: string };
  /** 条目在别的页面上时，它的名字。本页的条目从目录里取。 */
  readonly name?: () => string;
}

// 穿布甲的四个职业，站着的第一帧。
const HEROES: readonly Standing[] = (
  [
    ['warrior', HeroClass.WARRIOR],
    ['mage', HeroClass.MAGE],
    ['rogue', HeroClass.ROGUE],
    ['huntress', HeroClass.HUNTRESS],
  ] as const
).map(([anchor, cl]) => ({
  picture: standingHero(cl),
  entry: { page: 'heroes', anchor },
  name: () => capitalizeShown(HeroClass.title(cl)),
}));

/** 画面里最多站几样东西，再多的在最宽的屏幕上也放不下。 */
const CROWD = 12;

/** 站在地板上的东西。 */
export function castOf(
  page: PageId,
  entries: readonly Standing[],
  icon: SpriteRef | undefined,
): readonly Standing[] {
  if (entries.length > 3 && page !== 'heroes') {
    return entries.slice(0, CROWD);
  }
  if (page === '' || page === 'heroes') {
    return HEROES;
  }
  // 条目没有图的页面：打法页站着四个职业，别的页面是战士，后面是这一页在首页上的图。
  const heroes = page.startsWith('tactics/') ? HEROES : [must(HEROES[0])];
  return icon === undefined ? heroes : [...heroes, { picture: icon }];
}

export function Scene(props: { title: string; spoils: boolean; contents: ShellInput['contents'] }) {
  const ctx = usePage();
  const { page } = ctx;
  const entries = [...ctx.standing.values()].map(({ anchor, picture }) => ({
    picture,
    entry: { page, anchor },
  }));
  const cast = castOf(page, entries, ctx.shared.pageIcons[page]);
  const standing = cast.map(({ picture, entry, name }) => {
    const sprite = <Sprite of={picture} scale={picture.height > 16 ? 2 : 3} />;
    if (entry === undefined) {
      return sprite;
    }
    const here = entry.page === page;
    const listed = props.contents.find(({ anchor }) => here && anchor === entry.anchor);
    return (
      <a
        href={`${here ? '' : ctx.urlOf(entry.page)}#${entry.anchor}`}
        tabindex={-1}
        title={listed?.title ?? name?.()}
      >
        {sprite}
      </a>
    );
  });
  // 含剧透的页面先只有一扇锁着的门，读者选了“显示内容”，本页的东西才站到门后面，样式在 spoiler.tsx。
  // 图的名字也是剧透，所以同样不让搜索引擎摘。
  return (
    <div class="scene">
      {page === '' && (
        <div class="logo">
          <Sprite of={LOGO} />
        </div>
      )}
      <h1>{props.title}</h1>
      {/* 点图跳到条目。目录和总表里有同样的链接，所以这里不让键盘和读屏软件再走一遍。 */}
      <div class="cast" aria-hidden="true">
        {props.spoils ? (
          <>
            <Sprite of={LOCKED_DOOR} scale={3} />
            <span class="cast-spoiler" data-nosnippet>
              {standing}
            </span>
          </>
        ) : (
          standing
        )}
      </div>
    </div>
  );
}
