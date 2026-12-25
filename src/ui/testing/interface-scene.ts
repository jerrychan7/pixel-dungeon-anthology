// wiki 里讲地牢画面的那张图摆什么场面，和图上每个部分从页面的哪个元素量。新写的。
// 截图脚本 scripts/wiki/interface-picture.ts 经开发服务器在游戏页面里载入它，界面测试
// wiki-picture.ui.test.tsx 直接引用它：两边摆同一个场面、量同一批元素。改了这里要重截图。
// 这里不能引用 vitest 和 logic/testing/，它要能在打开着的游戏里运行。

import { Terrain } from '@logic/levels/Terrain';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Dungeon } from '@logic/Dungeon';
import { QuickSlot } from '@logic/QuickSlot';
import { HeroActionMove } from '@logic/actors/hero/HeroAction';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Gnoll } from '@logic/actors/mobs/Gnoll';
import { Rat } from '@logic/actors/mobs/Rat';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { present } from '@shared/at';

const cellAt = (x: number, y: number): number => x + y * LevelGrid.WIDTH;

// 英雄站的格子；房间和其余东西按和它的相对位置摆。
const HERO = { x: 15, y: 12 };
const near = (dx: number, dy: number): number => cellAt(HERO.x + dx, HERO.y + dy);
// 出口在英雄正下方很远处，不在画面里：指南针朝正下方。
const EXIT = near(0, 14);

function room(): void {
  const { level } = Dungeon;
  for (let cell = 0; cell < level.map.length; cell += 1) {
    level.set(cell, Terrain.WALL);
  }
  for (let dy = -3; dy <= 2; dy += 1) {
    for (let dx = -3; dx <= 3; dx += 1) {
      level.set(near(dx, dy), Terrain.EMPTY);
    }
  }
  for (const [dx, dy] of [
    [1, -3],
    [2, -3],
    [1, -2],
    [2, -1],
    [-3, 2],
    [-2, 2],
  ] as const) {
    level.set(near(dx, dy), Terrain.GRASS);
  }
  level.set(near(0, 3), Terrain.DOOR);
  level.set(EXIT, Terrain.EXIT);
  level.exit = EXIT;
  level.entrance = near(-3, -3);
  level.visited.fill(false);
  level.mapped.fill(false);
  level.mapped[EXIT] = true;
  level.mobs.clear();
  level.heaps.clear();
  level.plants.clear();
  level.blobs.clear();
}

/**
 * 把现在这一局摆成图里的场面。调用时要在第一层、轮到英雄行动。摆完要存档再读档，画面和行动次序
 * 才按新的一层建；读档以后再调用 interruptScene。
 */
export function stageScene(): void {
  const { hero, level } = Dungeon;
  room();
  hero.pos = near(0, 0);
  hero.HP = Math.round(hero.HT * 0.65);
  hero.exp = Math.round(hero.maxExp() / 2);
  present(hero.buff(Hunger), '英雄的饥饿').satisfy(-Hunger.HUNGRY);

  const gnoll = new Gnoll();
  gnoll.pos = near(1, 1);
  gnoll.HP = Math.round(gnoll.HT * 0.6);
  gnoll.state = gnoll.WANDERING;
  const rat = new Rat();
  rat.pos = near(-2, -2);
  rat.state = rat.SLEEPEING;
  level.mobs.add(gnoll);
  level.mobs.add(rat);
  level.drop(new Dart(3), hero.pos);

  const { belongings } = hero;
  belongings.getItem(Dart)?.detachAll(belongings.backpack);
  const darts = new Dart(8);
  darts.collectToBackpack();
  const wand = new WandOfMagicMissile();
  wand.identify();
  wand.collectToBackpack();
  QuickSlot.set(1, darts);
  QuickSlot.set(2, wand);
  QuickSlot.secondShown = true;
}

/** 读档以后调用：给英雄记一个被打断的动作，让「继续」按钮出现。这一项不进存档。 */
export function interruptScene(): void {
  Dungeon.hero.lastAction = new HeroActionMove(near(-3, 0));
}

/** 图里挂着血条的怪物。 */
export const HEALTH_BAR_CELL = near(1, 1);

// 图上每个部分对应页面里的哪个元素。键是列表里的锚点。
const SELECTORS = {
  hero: '.pd-avatar',
  compass: '.pd-compass > .pd-sprite',
  level: '.pd-level',
  experience: '.pd-exp',
  health: '.pd-hp',
  'status-icons': '.pd-buffs',
  depth: '.pd-depth',
  keys: '.pd-keys',
  menu: '.pd-menu',
  enemies: '.pd-tags > .pd-tag:has(.pd-tag-skull)',
  pickup: '.pd-tags > .pd-tag:has(.pd-tag-item)',
  resume: '.pd-tags > .pd-tag:has(.pd-tag-resume)',
  attack: '.pd-above-toolbar > .pd-tag',
  messages: '.pd-log',
  wait: '.pd-toolbar > .pd-tool:nth-of-type(1)',
  search: '.pd-toolbar > .pd-tool:nth-of-type(2)',
  examine: '.pd-toolbar > .pd-tool:nth-of-type(3)',
  backpack: '.pd-inventory > .pd-tool',
  'second-quickslot': '.pd-toolbar > .pd-quickslot:nth-last-of-type(2)',
  quickslot: '.pd-toolbar > .pd-quickslot:nth-last-of-type(1)',
} as const;

export type Rect = readonly [x: number, y: number, width: number, height: number];

/** 量出每个部分的位置，页面像素，取到一位小数。缺一个就抛错。 */
export function measureParts(): Record<string, Rect> {
  const found: Record<string, Rect> = {};
  for (const [name, selector] of Object.entries(SELECTORS)) {
    const element = present(document.querySelector(selector), `图里的 ${name}（${selector}）`);
    const box = element.getBoundingClientRect();
    const round = (value: number): number => Math.round(value * 10) / 10;
    found[name] = [round(box.x), round(box.y), round(box.width), round(box.height)];
  }
  return found;
}
