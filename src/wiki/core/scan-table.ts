// 「规则文件 → 分类」的扫描分工表。扫描检查（scan.ts）找到一处随机数、伤害或挂状态时，
// 要求负责那个文件的分类在它的 sites.ts 里说明。新增的规则文件没有归到任何一行时测试失败。

import type { CategoryName } from './types';

/**
 * 查哪几种写法。random 是 Random.，damage 是 .damage(，attach 是 .attachTo( 和
 * Buff.affect/append/prolong，value 是在构造函数以外给 HT、defenseSkillValue 赋值。
 */
export type ScanKind = 'random' | 'damage' | 'attach' | 'value';

const ALL: readonly ScanKind[] = ['random', 'damage', 'attach'];
const MOB: readonly ScanKind[] = [...ALL, 'value'];
// 关卡生成里的随机数由关卡统计覆盖，不逐处说明。
const GENERATION: readonly ScanKind[] = ['damage', 'attach'];

/**
 * 路径从 src/logic/ 起。以 / 结尾的是整个目录（含子目录）。从上往下找，第一条匹配的算数。
 */
export const SCAN_TABLE: readonly (readonly [string, CategoryName, readonly ScanKind[]])[] = [
  // A 武器和护甲，含它们的父类。
  ['items/weapon/enchantments/', 'enchantments', ALL],
  ['items/weapon/', 'equipment', ALL],
  ['items/armor/glyphs/', 'enchantments', ALL],
  ['items/armor/', 'equipment', ALL],
  ['items/KindOfWeapon.ts', 'equipment', ALL],
  // B 药水和卷轴。
  ['items/potions/', 'potions-scrolls', ALL],
  ['items/scrolls/', 'potions-scrolls', ALL],
  // C 法杖和戒指。
  ['items/wands/', 'wands-rings', ALL],
  ['items/rings/', 'wands-rings', ALL],
  // D items/ 下其余的文件、种子和植物。
  ['items/', 'misc-items', ALL],
  ['plants/', 'misc-items', ALL],
  // F 首领和它们的部件、角色和任务。
  ['actors/mobs/npcs/', 'bosses-characters', MOB],
  ['actors/mobs/Goo.ts', 'bosses-characters', MOB],
  ['actors/mobs/Tengu.ts', 'bosses-characters', MOB],
  ['actors/mobs/DM300.ts', 'bosses-characters', MOB],
  ['actors/mobs/King.ts', 'bosses-characters', MOB],
  ['actors/mobs/Yog.ts', 'bosses-characters', MOB],
  // E Mob、普通怪物、AI 状态。
  ['actors/mobs/', 'monsters', MOB],
  // I 气体和火、关卡、房间画师、陷阱、地物。
  ['actors/blobs/', 'levels', ALL],
  ['levels/traps/', 'levels', ALL],
  ['levels/features/', 'levels', ALL],
  ['levels/', 'levels', GENERATION],
  ['Dungeon.ts', 'levels', GENERATION],
  ['LevelChange.ts', 'levels', GENERATION],
  ['Bones.ts', 'levels', GENERATION],
  // G 状态及父类 Buff、Char、英雄。
  ['actors/buffs/', 'effects', ALL],
  ['actors/hero/', 'effects', ALL],
  ['actors/Char.ts', 'effects', ALL],
  ['actors/Actor.ts', 'effects', ALL],
];
