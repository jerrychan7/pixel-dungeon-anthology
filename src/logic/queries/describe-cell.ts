// 查看一格时打开哪个窗口、窗口里写什么。次序和内容见下一行。
// 对应 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#informer)（打开窗口的次序）、[WndInfoCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoCell.java#WndInfoCell,TXT_NOTHING)、[WndInfoMob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoMob.java#desc,MobTitle)、[WndInfoItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoItem.java#WndInfoItem,fillFields)、[WndInfoPlant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoPlant.java#WndInfoPlant)、[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#createDescription)。
// 对应 [WndInfoItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoItem.java#TXT_CHEST,TXT_LOCKED_CHEST,TXT_CRYSTAL_CHEST,TXT_TOMB,TXT_SKELETON,TXT_WONT_KNOW,TXT_NEED_KEY,TXT_INSIDE,TXT_OWNER,TXT_REMAINS)。

import { t } from '@logic/queries/i18n';
import { indefinite, capitalizeShown } from '@shared/i18n';
import type { Mob } from '@logic/actors/mobs/Mob';
import type { CharLook, ItemLook } from '@logic/GameEvent';
import type { Heap } from '@logic/items/Heap';
import type { BuffView } from '@logic/queries/hud';
import type { TitleTone } from '@logic/queries/item-view';
import { Actor } from '@logic/actors/Actor';
import { Dungeon } from '@logic/Dungeon';
import { HeapType } from '@logic/items/HeapType';
import { buyPrice } from '@logic/items/trade';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { buffsOfChar } from '@logic/queries/hud';
import { titleToneOf } from '@logic/queries/item-view';
import { itemSubject, mobSubject, plantSubject, terrainSubject } from '@logic/queries/subject';
import { at, present } from '@shared/at';

export type CellView =
  | { readonly kind: 'unknown'; readonly text: string }
  | {
      readonly kind: 'terrain';
      readonly tile: number;
      /** 本层的地砖图 */
      readonly tiles: string | null;
      /** 水的图取自本层的水面贴图，其余地形是 null，按 tile 取地砖 */
      readonly water: string | null;
      readonly title: string;
      readonly text: string;
      /** wiki 链接指到什么，见 subject.ts。null 表示不放链接，下同 */
      readonly subject: string | null;
    }
  /** 界面打开英雄窗口 */
  | { readonly kind: 'hero' }
  | {
      readonly kind: 'mob';
      readonly look: CharLook;
      readonly title: string;
      readonly text: string;
      readonly health: number;
      readonly buffs: readonly BuffView[];
      readonly subject: string;
    }
  /** forSale 是交易窗口的样子，没有按钮，价格已经写在标题里 */
  | {
      readonly kind: 'heap' | 'forSale';
      readonly look: ItemLook;
      readonly title: string;
      readonly titleTone: TitleTone;
      readonly text: string;
      readonly subject: string | null;
    }
  | {
      readonly kind: 'plant';
      readonly image: number;
      readonly title: string;
      readonly text: string;
      readonly subject: string;
    };

function terrain(cell: number): CellView {
  const { level } = Dungeon;
  let tile = at(level.map, cell);
  if (at(LevelGrid.water, cell)) {
    tile = Terrain.WATER;
  } else if (at(LevelGrid.pit, cell)) {
    tile = Terrain.CHASM;
  }

  const lines = [level.tileDesc(tile)];
  for (const blob of level.blobs.values()) {
    if (at(blob.cur, cell) > 0) {
      lines.push(blob.tileDesc() ?? '');
    }
  }
  const text = lines.filter((line) => line !== '').join('\n');

  return {
    kind: 'terrain',
    tile,
    tiles: level.tilesTex(),
    water: tile === Terrain.WATER ? level.waterTex() : null,
    title: capitalizeShown(level.tileName(tile)),
    text: text === '' ? t('describeCell.nothing') : text,
    subject: terrainSubject(tile),
  };
}

// known.ts 也用。
export function mobView(mob: Mob): Extract<CellView, { kind: 'mob' }> {
  return {
    kind: 'mob',
    look: mob.look(),
    title: capitalizeShown(mob.name),
    text: `${mob.description()}\n\n${t('describeCell.mobStatus', { status: mob.state.status() })}`,
    health: mob.HP / mob.HT,
    buffs: buffsOfChar(mob),
    subject: mobSubject(mob),
  };
}

// 箱子、坟墓、遗骨只说是什么，不透露里面有什么。宝箱怪看起来和箱子一样。
function containerTexts(heap: Heap): readonly [title: string, text: string] {
  switch (heap.type) {
    case HeapType.CHEST:
    case HeapType.MIMIC:
      return [t('describeCell.chest'), t('describeCell.wontKnow')];
    case HeapType.TOMB:
      return [t('describeCell.tomb'), t('describeCell.owner')];
    case HeapType.SKELETON:
      return [t('describeCell.skeleton'), t('describeCell.remains')];
    case HeapType.CRYSTAL_CHEST: {
      const item = present(heap.peek(), '水晶箱里的物品');
      return [
        t('describeCell.crystalChest'),
        t('describeCell.inside', { item: indefinite(item.name()) }),
      ];
    }
    case HeapType.LOCKED_CHEST:
    case HeapType.HEAP:
    case HeapType.FOR_SALE:
    case HeapType.HIDDEN:
      // 后三种不会走到这里。
      return [t('describeCell.lockedChest'), t('describeCell.needKey')];
  }
}

// known.ts 也用。调用方要先排除隐藏的物品堆。
export function heapView(heap: Heap): Extract<CellView, { kind: 'heap' | 'forSale' }> {
  if (heap.type !== HeapType.HEAP && heap.type !== HeapType.FOR_SALE) {
    const [title, text] = containerTexts(heap);
    return {
      kind: 'heap',
      look: heap.look(),
      title: capitalizeShown(title),
      titleTone: 'normal',
      text,
      // 只讲箱子本身，里面是什么不影响。
      subject: null,
    };
  }

  const item = present(heap.peek(), '物品堆最上面的物品');
  const forSale = heap.type === HeapType.FOR_SALE && heap.size() === 1 && item.price() > 0;
  return {
    kind: forSale ? 'forSale' : 'heap',
    look: item.look(),
    title: forSale
      ? t('describeCell.sale', { item: item.toString(), price: buyPrice(item) })
      : capitalizeShown(item.toString()),
    titleTone: titleToneOf(item),
    text: item.info(),
    subject: itemSubject(item),
  };
}

export function describeCell(cell: number): CellView {
  const { level, hero, visible } = Dungeon;
  // 原版这里写的是大于 LENGTH，等于 LENGTH 时会越界。
  if (
    cell < 0 ||
    cell >= LevelGrid.LENGTH ||
    (!at(level.visited, cell) && !at(level.mapped, cell))
  ) {
    return { kind: 'unknown', text: t('describeCell.unknown') };
  }

  if (!at(visible, cell)) {
    return terrain(cell);
  }

  if (cell === hero.pos) {
    return { kind: 'hero' };
  }

  const ch = Actor.findChar(cell);
  if (ch !== null && ch.isMob()) {
    return mobView(ch);
  }

  const heap = level.heaps.get(cell);
  if (heap !== null && heap.type !== HeapType.HIDDEN) {
    return heapView(heap);
  }

  const plant = level.plants.get(cell);
  if (plant !== null) {
    return {
      kind: 'plant',
      image: plant.image,
      title: capitalizeShown(plant.plantName),
      text: plant.desc() ?? '',
      subject: plantSubject(plant),
    };
  }

  return terrain(cell);
}
