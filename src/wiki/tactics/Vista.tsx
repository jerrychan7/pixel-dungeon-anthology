// 打法页的小画面，用原版图块现拼：五个区域各一幅，五个首领各一幅。标题写在墙上，样式在 layout/style/base.css。
// 新写的。

import { Terrain } from '@logic/levels/Terrain';
import { mobPicture, Sprite } from '../components/Sprite';
import { anchorOf } from '../core/anchors';
import { usePage } from '../core/page-context';
import { itemSprite } from '../core/png';
import type { EntryId, SpriteRef } from '../core/types';

/** 一格图块：[地形编号, 第几列, 第几行]。第 0 行是贴着地板的那排墙，窄屏上放不下的列被裁掉。 */
type Tile = readonly [terrain: number, column: number, row: number];

export interface View {
  /** 用第几个区域的地形图，从 0 开始：下水道、监狱、洞穴、矮人都市、恶魔大厅。 */
  readonly region: number;
  readonly tiles: readonly Tile[];
  /** 站着的怪物，从左到右。 */
  readonly mobs: readonly EntryId[];
  /** 垫在怪物脚下、跟着它走的一格：编号 → 地形。 */
  readonly under?: Readonly<Record<EntryId, number>>;
  /** 打首领的画面：左边站着战士，怪物转过来对着他。 */
  readonly fight?: boolean;
}

const mobs = (...names: readonly string[]): EntryId[] => names.map((name) => `actors.mobs.${name}`);

// 五个区域共用一份摆法，换一张地形图就是另一个区域。
const REGION: readonly Tile[] = [
  [Terrain.WALL_DECO, 1, 0],
  [Terrain.DOOR, 4, 0],
  [Terrain.WALL_DECO, 7, 0],
  [Terrain.BOOKSHELF, 10, 0],
  [Terrain.BOOKSHELF, 11, 0],
  [Terrain.WALL_DECO, 14, 0],
  [Terrain.GRASS, 2, 1],
  [Terrain.GRASS, 8, 1],
  [Terrain.HIGH_GRASS, 9, 1],
  [Terrain.STATUE, 12, 1],
  [Terrain.GRASS, 15, 1],
  [Terrain.HIGH_GRASS, 16, 1],
];

// 水面的编号说的是哪几边也是水，和关卡里算的一样：上 1、右 2、下 4、左 8。
function pool(from: number, to: number): Tile[] {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i).flatMap((column) => {
    const sides = (column < to ? 2 : 0) + (column > from ? 8 : 0);
    return [
      [Terrain.WATER_TILES + sides + 4, column, 1],
      [Terrain.WATER_TILES + sides + 1, column, 2],
    ] as const;
  });
}

/** 正文里写成 {table.名字}。 */
export const VIEWS: Readonly<Record<string, View>> = {
  sewers: { region: 0, tiles: REGION, mobs: mobs('Rat', 'Gnoll', 'Crab', 'Goo') },
  prison: {
    region: 1,
    tiles: REGION,
    mobs: mobs('Skeleton', 'Thief', 'Swarm', 'Shaman', 'Tengu'),
  },
  caves: { region: 2, tiles: REGION, mobs: mobs('Bat', 'Brute', 'Spinner', 'DM300') },
  city: { region: 3, tiles: REGION, mobs: mobs('Elemental', 'Warlock', 'Monk', 'Golem', 'King') },
  halls: { region: 4, tiles: REGION, mobs: mobs('Succubus', 'Eye', 'Scorpio', 'Yog') },
  // 它在水里回血。
  goo: {
    region: 0,
    fight: true,
    tiles: [
      [Terrain.WALL_DECO, 1, 0],
      [Terrain.WALL_DECO, 5, 0],
      [Terrain.WALL_DECO, 9, 0],
      [Terrain.WALL_DECO, 13, 0],
      ...pool(2, 7),
      ...pool(11, 13),
      [Terrain.GRASS, 9, 1],
    ],
    mobs: mobs('Goo'),
  },
  // 他把地面变成毒镖陷阱。
  tengu: {
    region: 1,
    fight: true,
    tiles: [
      [Terrain.WALL_DECO, 2, 0],
      [Terrain.LOCKED_DOOR, 8, 0],
      [Terrain.WALL_DECO, 14, 0],
      [Terrain.POISON_TRAP, 3, 1],
      [Terrain.POISON_TRAP, 6, 1],
      [Terrain.POISON_TRAP, 9, 1],
      [Terrain.POISON_TRAP, 10, 2],
      [Terrain.POISON_TRAP, 13, 1],
    ],
    mobs: mobs('Tengu'),
  },
  // 走到失效的陷阱上会修复自己。
  dm300: {
    region: 2,
    fight: true,
    tiles: [
      [Terrain.WALL_DECO, 1, 0],
      [Terrain.WALL_DECO, 6, 0],
      [Terrain.WALL_DECO, 11, 0],
      [Terrain.WALL_DECO, 12, 0],
      [Terrain.INACTIVE_TRAP, 3, 1],
      [Terrain.INACTIVE_TRAP, 7, 1],
      [Terrain.INACTIVE_TRAP, 10, 1],
      [Terrain.INACTIVE_TRAP, 13, 1],
      [Terrain.EMPTY_DECO, 8, 1],
      [Terrain.EMPTY_DECO, 15, 1],
    ],
    mobs: mobs('DM300'),
  },
  // 他在两个基座上轮流召唤手下。
  king: {
    region: 3,
    fight: true,
    tiles: [
      [Terrain.STATUE, 0, 1],
      [Terrain.WALL_DECO, 3, 0],
      [Terrain.LOCKED_DOOR, 8, 0],
      [Terrain.WALL_DECO, 12, 0],
      [Terrain.STATUE, 14, 1],
    ],
    mobs: mobs('King.Undead', 'King', 'King.Undead'),
    under: { 'actors.mobs.King.Undead': Terrain.PEDESTAL },
  },
  // 先打两只拳头，再打本体。
  yog: {
    region: 4,
    fight: true,
    tiles: [
      [Terrain.WALL_DECO, 2, 0],
      [Terrain.WALL_DECO, 6, 0],
      [Terrain.WALL_DECO, 10, 0],
      [Terrain.WALL_DECO, 14, 0],
      [Terrain.EMPTY_DECO, 9, 1],
      [Terrain.EMPTY_DECO, 13, 1],
    ],
    mobs: mobs('Yog.RottingFist', 'Yog', 'Yog.BurningFist', 'Yog.Larva'),
  },
};

const HERO: SpriteRef = { sheet: 'warrior.png', x: 0, y: 15, width: 12, height: 15 };
const SCALE = 3;

/** 图里的名字正文都写着，所以键盘和读屏软件不走这些图。 */
export function Vista(props: { view: View }) {
  const ctx = usePage();
  const { region, tiles, mobs: standing, under = {}, fight = false } = props.view;
  return (
    <div
      class={fight ? 'vista fight' : 'vista'}
      aria-hidden="true"
      style={`--floor:var(--floor-${region});--wall:var(--wall-${region});--water:var(--water-${region})`}
    >
      <div class="vista-tiles">
        {tiles.map(([terrain, column, row]) => (
          <span
            class={terrain >= Terrain.WATER_TILES ? 'water' : undefined}
            style={`--column:${column};--row:${row}`}
          >
            <Sprite of={itemSprite(terrain, `tiles${region}.png`)} scale={SCALE} />
          </span>
        ))}
      </div>
      {fight && <Sprite of={HERO} scale={SCALE} />}
      {standing.map((id) => {
        const { page, anchor } = anchorOf(id);
        const base = under[id];
        return (
          <a href={`${ctx.urlOf(page)}#${anchor}`} tabindex={-1} title={ctx.title(id)}>
            {base !== undefined && (
              <span class="base">
                <Sprite of={itemSprite(base, `tiles${region}.png`)} scale={SCALE} />
              </span>
            )}
            <Sprite of={mobPicture(id)} scale={SCALE} />
          </a>
        );
      })}
    </div>
  );
}
