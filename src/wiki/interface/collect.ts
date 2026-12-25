// 讲界面的几页要的数：颜色、时长、花的回合、身上状态的图标、各个例子用的图。新写的。

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Assets } from '@content/Assets';
import { BuffIcon } from '@content/BuffIcon';
import {
  LONG_PRESS_MS,
  STATUS_COLORS,
  TIME_TO_SEARCH,
  TOOLBAR_SPRITES,
} from '@content/interface-values';
import { gridRect } from '@content/sheets';
import { Buff } from '@logic/actors/buffs/Buff';
import { ANCHORS } from '../core/anchors';
import { itemOf, objectOf } from '../core/game';
import { itemSprite } from '../core/png';
import type { EntryId, SpriteRef } from '../core/types';
import { OPERATIONS } from './operations';
import { GAME_MENU, SETTINGS_IN_GAME, SETTINGS_TITLE } from './menus';

const SRC = fileURLToPath(new URL('../../', import.meta.url));

const read = (file: string): string => readFileSync(SRC + file, 'utf8');

/** 样式表里某个选择器写的一项属性。写的是变量时到 ui/text.css 里取它的值。 */
function styled(file: string, selector: string, property: string): string {
  const source = read(file);
  const escaped = selector.replaceAll('.', String.raw`\.`);
  const rule = new RegExp(String.raw`(?:^|\n)${escaped} \{([^}]*)\}`).exec(source)?.[1];
  const value = new RegExp(String.raw`(?:^|[\s;])${property}: ([^;]+);`).exec(rule ?? '')?.[1];
  if (value === undefined) {
    throw new Error(`${file} 里 ${selector} 没有写 ${property}。`);
  }
  const variable = /^var\((--[\w-]+)\)$/.exec(value)?.[1];
  if (variable === undefined) {
    return value;
  }
  const found = new RegExp(String.raw`${variable}: ([^;]+);`).exec(read('ui/text.css'))?.[1];
  if (found === undefined) {
    throw new Error(`ui/text.css 里没有 ${variable}。`);
  }
  return found;
}

export const LOG_KINDS = ['info', 'positive', 'warning', 'negative', 'highlight'] as const;
export const SLOT_MARKS = ['equipped', 'unidentified', 'cursed'] as const;

const hex = (colour: number): string => `#${colour.toString(16).padStart(6, '0')}`;

/** 物品没鉴定、没有状态时不给图标的那些状态，在这里写明它的图标。 */
const ICONS_BY_HAND: Readonly<Record<number, EntryId>> = {
  [BuffIcon.HUNGER]: 'actors.buffs.Hunger',
  [BuffIcon.STARVATION]: 'actors.buffs.Hunger',
};

/** 每个状态图标是哪个状态的，按图标的编号排。 */
function buffIcons(): { readonly icon: number; readonly id: EntryId }[] {
  const found = new Map<number, EntryId>(
    Object.entries(ICONS_BY_HAND).map(([icon, id]) => [Number(icon), id]),
  );
  for (const [id, [page]] of Object.entries(ANCHORS)) {
    if (page !== 'effects') {
      continue;
    }
    const made = objectOf(id);
    if (made instanceof Buff && made.icon() !== BuffIcon.NONE) {
      found.set(made.icon(), id);
    }
  }
  return [...found].toSorted(([a], [b]) => a - b).map(([icon, id]) => ({ icon, id }));
}

const sprite = (id: string): SpriteRef => itemSprite(itemOf(id).image());

export function collect() {
  return {
    longPressSeconds: LONG_PRESS_MS / 1000,
    searchTurns: TIME_TO_SEARCH,
    floating: {
      default: hex(STATUS_COLORS.default),
      positive: hex(STATUS_COLORS.positive),
      neutral: hex(STATUS_COLORS.neutral),
      warning: hex(STATUS_COLORS.warning),
      negative: hex(STATUS_COLORS.negative),
    },
    log: Object.fromEntries(
      LOG_KINDS.map((kind) => [kind, styled('ui/hud/hud.css', `.pd-log-${kind}`, 'color')]),
    ),
    slots: Object.fromEntries(
      SLOT_MARKS.map((mark) => [
        mark,
        styled('ui/widgets/widgets.css', `.pd-slot.pd-${mark}`, 'background-color'),
      ]),
    ),
    buffs: buffIcons(),
    buffSprites: Object.fromEntries(
      buffIcons().map(({ icon }) => [icon, gridRect(Assets.BUFFS_SMALL, 7, icon)]),
    ),
    tools: TOOLBAR_SPRITES,
    // 下面两项给浏览器里的检查读：它不能引用 wiki 的代码，只读存下的这份结果。
    operations: Object.values(OPERATIONS).flatMap((rows) => rows.map(([id]) => id)),
    menus: {
      game: GAME_MENU.map(([key]) => key),
      inGame: SETTINGS_IN_GAME.map(([key]) => key),
      title: SETTINGS_TITLE.map(([key]) => key),
    },
    exampleWeapon: sprite('items.weapon.melee.Sword'),
  };
}

export type InterfaceData = ReturnType<typeof collect>;
