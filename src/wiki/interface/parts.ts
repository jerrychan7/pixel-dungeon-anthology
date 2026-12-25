// 地牢画面里有哪些部分、按什么次序编号、编号放在图上哪里。新写的。
// 部分的位置在 screen.json 里，是截图时从页面上量的；这里只写编号相对它放在哪一边。

import type { Direction, PictureData, Rect } from './picture.ts';

/**
 * 编号放哪里，都不盖住它指的东西。top、bottom 是图的上面、下面留出的空条；under 是这个部分的下方；
 * before、after 是它按书写方向的前面、后面；over 是它上方靠前的地方。
 */
export type Side = 'top' | 'bottom' | 'under' | 'before' | 'after' | 'over';

export interface Part {
  /** 列表里的锚点 */
  readonly id: string;
  readonly side: Side;
  /** top、bottom、under 时相对部分中间的位移，按书写方向；'end' 是部分末端往里半个编号 */
  readonly shift?: number | 'end';
  /** 竖直方向的位移 */
  readonly drop?: number;
  /** 看得见的长度，从书写方向的开头量起。元素比看得见的部分长时才写。 */
  readonly length?: number;
}

/** 按编号次序。 */
export const PARTS = [
  { id: 'hero', side: 'top' },
  { id: 'compass', side: 'under', drop: 4 },
  { id: 'level', side: 'after', drop: 3 },
  { id: 'experience', side: 'top', shift: 'end' },
  // 血条的图宽 64，末尾一截是透明的，框里的槽长 47。
  { id: 'health', side: 'under', shift: -10, drop: 1, length: 47 },
  { id: 'status-icons', side: 'under' },
  { id: 'depth', side: 'top' },
  { id: 'keys', side: 'top' },
  { id: 'menu', side: 'top' },
  { id: 'enemies', side: 'before' },
  { id: 'pickup', side: 'before' },
  { id: 'resume', side: 'before' },
  { id: 'attack', side: 'before' },
  { id: 'messages', side: 'over' },
  { id: 'wait', side: 'bottom' },
  { id: 'search', side: 'bottom' },
  { id: 'examine', side: 'bottom' },
  { id: 'backpack', side: 'bottom' },
  { id: 'second-quickslot', side: 'bottom' },
  { id: 'quickslot', side: 'bottom' },
] as const satisfies readonly Part[];

export type PartId = (typeof PARTS)[number]['id'];

/** 编号方块的边长和图上下空条的高，原版像素。 */
export const BADGE = 8;
export const STRIP = 10;

const HALF = BADGE / 2;

function centre(part: Part, [x, y, width, height]: Rect, direction: Direction, image: PictureData) {
  // 书写方向上的“向后”在图上是哪个方向。
  const forward = direction === 'ltr' ? 1 : -1;
  const middle = x + width / 2;
  const along =
    part.shift === 'end'
      ? middle + forward * (width / 2 - HALF)
      : middle + forward * (part.shift ?? 0);
  const drop = part.drop ?? 0;
  const vertical = y + height / 2 + drop;
  const gap = HALF + 1;
  switch (part.side) {
    case 'top':
      return [along, -STRIP / 2 + drop];
    case 'bottom':
      return [along, image.height + STRIP / 2 + drop];
    case 'under':
      return [along, y + height + gap + drop];
    case 'before':
      return [middle - forward * (width / 2 + gap), vertical];
    case 'after':
      return [middle + forward * (width / 2 + HALF + HALF), vertical];
    case 'over':
      return [middle - forward * (width / 2 - 10), y - gap - HALF + drop];
  }
}

/** 这个方向的图上各个编号方块中心的位置，按编号次序。 */
export function badges(
  image: PictureData,
  direction: Direction,
): { readonly id: PartId; readonly x: number; readonly y: number }[] {
  return PARTS.map((part) => {
    const rect = image.parts[direction][part.id];
    if (rect === undefined) {
      throw new Error(
        `screen.json 里没有 ${part.id}，重跑 node scripts/wiki/interface-picture.ts。`,
      );
    }
    const [x = 0, y = 0] = centre(part, rect, direction, image);
    return { id: part.id, x, y };
  });
}

/** 地牢画面里的每个组件：在列表里是哪几条，或者为什么没有。 */
export const HUD_COMPONENTS: Readonly<Record<string, readonly PartId[] | string>> = {
  AttackIndicator: ['attack'],
  BadgeBanner: '得到徽章时的横幅，列在图后面的 banners 里。',
  Banner: '首领被击败和游戏结束的横幅，列在图后面的 banners 里。',
  BuffIndicator: ['status-icons'],
  BusyIndicator: '只在英雄忙时出现，列在图后面的 busy 里。',
  Compass: ['compass'],
  DangerIndicator: ['enemies'],
  GameLog: ['messages'],
  GoldIndicator: '金币变化后才出现两秒，列在图后面的 gold 里。',
  Hud: '整个地牢画面，不单独编号。',
  'hud-sprite': '从原版图片上切一块，别的部分用它画自己。',
  LootIndicator: ['pickup'],
  MobPortrait: '攻击按钮里画的怪物。',
  PickedUpItem: '捡起的东西飞进背包的动画，写在 gold 旁边。',
  QuickSlot: ['quickslot', 'second-quickslot'],
  ResumeButton: ['resume'],
  StatusPane: ['hero', 'level', 'experience', 'health', 'depth', 'keys', 'menu'],
  'status-particles': '流血和升级的粒子，头像和等级上的效果。',
  Tag: '右边几个按钮共用的外框。',
  Toast: '要点一格时才出现，列在图后面的 prompt 里。',
  Toolbar: ['wait', 'search', 'examine', 'backpack'],
};

/** 这个方向的图上各个部分看得见的范围。有的部分在另一个里面（等级在头像的角上），所以从大到小排。 */
export function areas(
  image: PictureData,
  direction: Direction,
): { readonly id: PartId; readonly rect: Rect }[] {
  return PARTS.map((part: Part & { readonly id: PartId }) => {
    const rect = image.parts[direction][part.id];
    if (rect === undefined) {
      throw new Error(`screen.json 里没有 ${part.id}。`);
    }
    const [x, y, width, height] = rect;
    const length = part.length ?? width;
    const from = direction === 'ltr' ? x : x + width - length;
    return { id: part.id, rect: [from, y, length, height] as const };
  }).toSorted((a, b) => b.rect[2] * b.rect[3] - a.rect[2] * a.rect[3]);
}
