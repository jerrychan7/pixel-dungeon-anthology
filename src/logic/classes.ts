// 底层文件要用到具体的类时，从这里取，写法见 [登记表](/docs/architecture/logic-core.md#登记表)。
// 别的文件加载时就会用到这里的 classSet，所以运行时只能 import reset.ts，类一律写 import type。

import type { Alchemy } from '@logic/actors/blobs/Alchemy';
import type { WaterOfAwareness } from '@logic/actors/blobs/WaterOfAwareness';
import type { WaterOfHealth } from '@logic/actors/blobs/WaterOfHealth';
import type { WaterOfTransmutation } from '@logic/actors/blobs/WaterOfTransmutation';
import type { Amok } from '@logic/actors/buffs/Amok';
import type { Awareness } from '@logic/actors/buffs/Awareness';
import type { Barkskin } from '@logic/actors/buffs/Barkskin';
import type { Bleeding } from '@logic/actors/buffs/Bleeding';
import type { Blindness } from '@logic/actors/buffs/Blindness';
import type { Burning } from '@logic/actors/buffs/Burning';
import type { Charm } from '@logic/actors/buffs/Charm';
import type { Cripple } from '@logic/actors/buffs/Cripple';
import type { Frost } from '@logic/actors/buffs/Frost';
import type { Hunger } from '@logic/actors/buffs/Hunger';
import type { Invisibility } from '@logic/actors/buffs/Invisibility';
import type { Levitation } from '@logic/actors/buffs/Levitation';
import type { Light } from '@logic/actors/buffs/Light';
import type { MindVision } from '@logic/actors/buffs/MindVision';
import type { Paralysis } from '@logic/actors/buffs/Paralysis';
import type { Poison } from '@logic/actors/buffs/Poison';
import type { Rage } from '@logic/actors/buffs/Rage';
import type { Roots } from '@logic/actors/buffs/Roots';
import type { Shadows } from '@logic/actors/buffs/Shadows';
import type { Sleep } from '@logic/actors/buffs/Sleep';
import type { Slow } from '@logic/actors/buffs/Slow';
import type { SnipersMark } from '@logic/actors/buffs/SnipersMark';
import type { Speed } from '@logic/actors/buffs/Speed';
import type { Terror } from '@logic/actors/buffs/Terror';
import type { Vertigo } from '@logic/actors/buffs/Vertigo';
import type { Acidic } from '@logic/actors/mobs/Acidic';
import type { Albino } from '@logic/actors/mobs/Albino';
import type { Bandit } from '@logic/actors/mobs/Bandit';
import type { Senior } from '@logic/actors/mobs/Senior';
import type { Shielded } from '@logic/actors/mobs/Shielded';
import type { Dewdrop } from '@logic/items/Dewdrop';
import type { Ankh } from '@logic/items/Ankh';
import type { Gold } from '@logic/items/Gold';
import type { Heap } from '@logic/items/Heap';
import type { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import type { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import type { Haggling } from '@logic/items/rings/RingOfHaggler';
import type { Power } from '@logic/items/rings/RingOfPower';
import type { RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import type { Herbalism } from '@logic/items/rings/RingOfHerbalism';
import type { RingOfThorns } from '@logic/items/rings/RingOfThorns';
import type { ScrollOfEnchantment } from '@logic/items/scrolls/ScrollOfEnchantment';
import type { ScrollOfRecharging } from '@logic/items/scrolls/ScrollOfRecharging';
import type { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import type { Leech as LeechEnchantment } from '@logic/items/weapon/enchantments/Leech';
import type { Knuckles } from '@logic/items/weapon/melee/Knuckles';
import type { AlarmTrap } from '@logic/levels/traps/AlarmTrap';
import type { FireTrap } from '@logic/levels/traps/FireTrap';
import type { GrippingTrap } from '@logic/levels/traps/GrippingTrap';
import type { LightningTrap } from '@logic/levels/traps/LightningTrap';
import type { ParalyticTrap } from '@logic/levels/traps/ParalyticTrap';
import type { PoisonTrap } from '@logic/levels/traps/PoisonTrap';
import type { SummoningTrap } from '@logic/levels/traps/SummoningTrap';
import type { ToxicTrap } from '@logic/levels/traps/ToxicTrap';
import type { Resistance } from '@logic/items/rings/RingOfElements';
import type { Potion } from '@logic/items/potions/Potion';
import type { Ring } from '@logic/items/rings/Ring';
import type { Scroll } from '@logic/items/scrolls/Scroll';
import type { Wand } from '@logic/items/wands/Wand';
import type { MysteryMeat } from '@logic/items/food/MysteryMeat';
import type { ScrollHolder } from '@logic/items/bags/ScrollHolder';
import type { SeedPouch } from '@logic/items/bags/SeedPouch';
import type { WandHolster } from '@logic/items/bags/WandHolster';
import type { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import type { ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Rankings } from '@logic/Rankings';
import { onReset } from '@logic/reset';
import { NotRegisteredError } from '@shared/NotRegisteredError';

// register-all.ts 登记的类。状态和气体用原名，附魔的名字后面加 Enchantment，刻印加 Glyph。
// register-all.ts 按它检查，漏登记一个，类型检查就报错。
export interface RegisteredClasses {
  readonly Acidic: typeof Acidic;
  readonly AlarmTrap: typeof AlarmTrap;
  readonly Albino: typeof Albino;
  readonly Alchemy: typeof Alchemy;
  readonly Amok: typeof Amok;
  readonly Ankh: typeof Ankh;
  readonly Awareness: typeof Awareness;
  readonly Bandit: typeof Bandit;
  readonly Barkskin: typeof Barkskin;
  readonly Bleeding: typeof Bleeding;
  readonly Blindness: typeof Blindness;
  readonly Burning: typeof Burning;
  readonly Charm: typeof Charm;
  readonly Cripple: typeof Cripple;
  readonly Dewdrop: typeof Dewdrop;
  readonly FireTrap: typeof FireTrap;
  readonly Frost: typeof Frost;
  readonly GhostQuest: typeof GhostQuest;
  readonly Gold: typeof Gold;
  readonly GrippingTrap: typeof GrippingTrap;
  readonly Haggling: typeof Haggling;
  readonly Heap: typeof Heap;
  readonly Herbalism: typeof Herbalism;
  readonly Hero: typeof Hero;
  readonly Hunger: typeof Hunger;
  readonly ImpQuest: typeof ImpQuest;
  readonly Invisibility: typeof Invisibility;
  readonly Knuckles: typeof Knuckles;
  readonly LeechEnchantment: typeof LeechEnchantment;
  readonly Levitation: typeof Levitation;
  readonly Light: typeof Light;
  readonly LightningTrap: typeof LightningTrap;
  readonly MindVision: typeof MindVision;
  readonly MysteryMeat: typeof MysteryMeat;
  readonly Paralysis: typeof Paralysis;
  readonly ParalyticTrap: typeof ParalyticTrap;
  readonly Poison: typeof Poison;
  readonly PoisonTrap: typeof PoisonTrap;
  readonly Potion: typeof Potion;
  readonly PotionOfHealing: typeof PotionOfHealing;
  readonly PotionOfStrength: typeof PotionOfStrength;
  readonly Power: typeof Power;
  readonly Rage: typeof Rage;
  readonly Rankings: typeof Rankings;
  readonly Resistance: typeof Resistance;
  readonly Ring: typeof Ring;
  readonly RingOfHaggler: typeof RingOfHaggler;
  readonly RingOfThorns: typeof RingOfThorns;
  readonly Roots: typeof Roots;
  readonly Scroll: typeof Scroll;
  readonly ScrollHolder: typeof ScrollHolder;
  readonly ScrollOfEnchantment: typeof ScrollOfEnchantment;
  readonly ScrollOfRecharging: typeof ScrollOfRecharging;
  readonly ScrollOfUpgrade: typeof ScrollOfUpgrade;
  readonly SeedPouch: typeof SeedPouch;
  readonly Senior: typeof Senior;
  readonly Shadows: typeof Shadows;
  readonly Shielded: typeof Shielded;
  readonly Sleep: typeof Sleep;
  readonly Slow: typeof Slow;
  readonly SnipersMark: typeof SnipersMark;
  readonly Speed: typeof Speed;
  readonly SummoningTrap: typeof SummoningTrap;
  readonly Terror: typeof Terror;
  readonly ToxicTrap: typeof ToxicTrap;
  readonly Vertigo: typeof Vertigo;
  readonly Wand: typeof Wand;
  readonly WandHolster: typeof WandHolster;
  readonly WaterOfAwareness: typeof WaterOfAwareness;
  readonly WaterOfHealth: typeof WaterOfHealth;
  readonly WaterOfTransmutation: typeof WaterOfTransmutation;
}

// register-all.ts 还没有登记的类，登记以后移到上面。
// 类的文件还没有的，类型写成底层文件用到的那几个成员，有了文件就改成 typeof。
export interface UnregisteredClasses {}

export interface Classes extends RegisteredClasses, UnregisteredClasses {}

const filled = new Map<string, unknown>();

onReset(() => {
  filled.clear();
});

// 可以分几次登记，后登记的加进去。同一个名字换成不同的类时抛错。
export function fillClasses(classes: Partial<Classes>): void {
  for (const [name, cl] of Object.entries<unknown>(classes)) {
    if (cl === undefined) {
      throw new NotRegisteredError(`fillClasses：${name} 是 undefined，多半是循环 import 造成的。`);
    }
    if (filled.has(name) && filled.get(name) !== cl) {
      throw new Error(`fillClasses：${name} 已经登记成另一个类。`);
    }
    filled.set(name, cl);
  }
}

export function classOf<K extends keyof Classes>(name: K): Classes[K];
export function classOf(name: string): unknown {
  const found = filled.get(name);
  if (found === undefined) {
    throw new NotRegisteredError(`classOf：${name} 还没有登记。`);
  }
  return found;
}

export type AnyClass = abstract new (...args: never[]) => object;

// 免疫和抗性用的集合，在模块顶层调用。得到的函数第一次执行时才执行 list、建集合，以后返回同一个。
export function classSet(list: () => readonly AnyClass[]): () => ReadonlySet<unknown> {
  let set: ReadonlySet<unknown> | null = null;
  onReset(() => {
    set = null;
  });
  return () => {
    if (set === null) {
      const classes: readonly unknown[] = list();
      if (classes.includes(undefined)) {
        throw new NotRegisteredError('classSet：集合里有 undefined，多半是循环 import 造成的。');
      }
      set = new Set(classes);
    }
    return set;
  };
}
