// 五个区域各一幅小画面：那个区域的墙和地板，站着那里常见的怪物和首领。新写的。

import { mobPicture, Sprite } from '../components/Sprite';
import { anchorOf } from '../core/anchors';
import { usePage } from '../core/page-context';
import { itemSprite } from '../core/png';
import type { EntryId } from '../core/types';

/** 区域的编号就是地形图的编号：下水道、监狱、洞穴、矮人都市、恶魔大厅。最后一个是首领。 */
const RESIDENTS: readonly (readonly EntryId[])[] = [
  ['Rat', 'Gnoll', 'Crab', 'Goo'],
  ['Skeleton', 'Thief', 'Swarm', 'Shaman', 'Tengu'],
  ['Bat', 'Brute', 'Spinner', 'DM300'],
  ['Elemental', 'Warlock', 'Monk', 'Golem', 'King'],
  ['Succubus', 'Eye', 'Scorpio', 'Yog'],
].map((names) => names.map((name) => `actors.mobs.${name}`));

// 点缀用的图块：[地形图里的第几格, 第几列, 第几行]。第 0 行是
// 贴着地板的那排墙，窄屏上放不下的列被裁掉。
const DECOR: readonly (readonly [tile: number, column: number, row: number])[] = [
  [12, 1, 0],
  [5, 4, 0],
  [12, 7, 0],
  [41, 10, 0],
  [41, 11, 0],
  [12, 14, 0],
  [2, 2, 1],
  [2, 8, 1],
  [15, 9, 1],
  [35, 12, 1],
  [2, 15, 1],
  [15, 16, 1],
];

const SCALE = 3;

/** region 是第几个区域，从 0 开始。图里的名字正文都写着，所以键盘和读屏软件不走这些图。 */
export function Vista(props: { region: number }) {
  const ctx = usePage();
  const { region } = props;
  return (
    <div
      class="vista"
      aria-hidden="true"
      style={`--floor:var(--floor-${region});--wall:var(--wall-${region})`}
    >
      <div class="vista-tiles">
        {DECOR.map(([tile, column, row]) => (
          <span style={`--column:${column};--row:${row}`}>
            <Sprite of={itemSprite(tile, `tiles${region}.png`)} scale={SCALE} />
          </span>
        ))}
      </div>
      {(RESIDENTS[region] ?? []).map((id) => {
        const { page, anchor } = anchorOf(id);
        return (
          <a href={`${ctx.urlOf(page)}#${anchor}`} tabindex={-1} title={ctx.title(id)}>
            <Sprite of={mobPicture(id)} scale={SCALE} />
          </a>
        );
      })}
    </div>
  );
}
