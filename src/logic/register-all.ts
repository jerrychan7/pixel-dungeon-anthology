// 登记全部具体的类，写法见 [类表和编号](/docs/architecture/logic-core.md#类表和编号)。
// 只有应用入口和测试能 import 它，别的逻辑文件不能。
//
// 每个包的类写在 src/logic/register/ 下各自的文件里，由移植那个包的人写，导出一个对象，末尾写 satisfies PackageClasses。
// 这里每个包加三处：一行 import，packages 里一项，registerAll 里一行 ...包名.classes()。

import type { StoredClass } from '@logic/class-ids';
import type { RegisteredClasses } from '@logic/classes';
import type { GeneratedClasses } from '@logic/items/Generator';
import { itemChances } from '@content/item-chances';
import { classOfId, fillClassIds } from '@logic/class-ids';
import { fillClasses } from '@logic/classes';
import { Generator } from '@logic/items/Generator';
import { Rankings } from '@logic/Rankings';
import { Hero } from '@logic/actors/hero/Hero';
import { actorsBlobs } from '@logic/register/actors-blobs';
import { actorsBuffs } from '@logic/register/actors-buffs';
import { actorsHero } from '@logic/register/actors-hero';
import { actorsMobs } from '@logic/register/actors-mobs';
import { actorsMobsNpcs } from '@logic/register/actors-mobs-npcs';
import { itemsArmor } from '@logic/register/items-armor';
import { itemsArmorGlyphs } from '@logic/register/items-armor-glyphs';
import { itemsBags } from '@logic/register/items-bags';
import { itemsFood } from '@logic/register/items-food';
import { itemsKeys } from '@logic/register/items-keys';
import { itemsPotions } from '@logic/register/items-potions';
import { itemsRings } from '@logic/register/items-rings';
import { itemsScrolls } from '@logic/register/items-scrolls';
import { itemsWands } from '@logic/register/items-wands';
import { itemsWeaponEnchantments } from '@logic/register/items-weapon-enchantments';
import { itemsWeaponMelee } from '@logic/register/items-weapon-melee';
import { itemsWeaponMissiles } from '@logic/register/items-weapon-missiles';
import { items } from '@logic/register/items';
import { itemsQuest } from '@logic/register/items-quest';
import { root } from '@logic/register/root';
import { levels } from '@logic/register/levels';
import { levelsPainters } from '@logic/register/levels-painters';
import { levelsTraps } from '@logic/register/levels-traps';
import { plants } from '@logic/register/plants';
import { present } from '@shared/at';
import { NotRegisteredError } from '@shared/NotRegisteredError';

export interface PackageClasses {
  // 登记表里属于这个包的类，名字就是 Classes 里的键。
  classes(): object;
  // 这个包里会存进存档的类，每个一行。
  stored(): readonly StoredClass[];
  // 调用这个包里各父类的 register。没有时写成空函数。
  register(): void;
}

// 写成函数：加载这个文件时，各包的文件可能还没有执行完。
function packages(): readonly PackageClasses[] {
  return [
    actorsBlobs,
    actorsBuffs,
    actorsHero,
    actorsMobs,
    actorsMobsNpcs,
    itemsArmor,
    itemsArmorGlyphs,
    itemsPotions,
    itemsRings,
    itemsScrolls,
    itemsWands,
    itemsWeaponEnchantments,
    itemsWeaponMelee,
    itemsWeaponMissiles,
    levels,
    levelsPainters,
    levelsTraps,
    plants,
    root,
    itemsQuest,
    items,
    itemsBags,
    itemsFood,
    itemsKeys,
  ];
}

// 概率表里的编号就是存档里的类编号，所以从编号表里取类。取不到时抛错。
// 十个大类是否齐全在这里查；每个类属于哪个大类由 Generator 的测试和各类的 category() 保证。
function isGeneratedClasses(classes: object): classes is GeneratedClasses {
  return Object.keys(itemChances).every((category) => category in classes);
}

function generatedClasses(): GeneratedClasses {
  const classes: object = Object.fromEntries(
    Object.entries(itemChances).map(([category, chances]) => [
      category,
      Object.fromEntries(
        chances.map(({ id }) => [id, present(classOfId(id), `概率表里的 ${id} 对应的类`)]),
      ),
    ]),
  );
  if (!isGeneratedClasses(classes)) {
    throw new NotRegisteredError('概率表里缺了大类。');
  }
  return classes;
}

// 应用入口按 restorable 逐个调用平台服务的 Bundle.addClass 或 Bundle.addClassWithoutRestore。
export function storedClasses(): readonly StoredClass[] {
  return packages().flatMap((one) => one.stored());
}

// 应用入口在开局和读档之前调用一次。
export function registerAll(): void {
  // satisfies 保证 RegisteredClasses 里的每个类都有某个包登记，漏掉时类型检查报错。
  fillClasses({
    ...actorsBlobs.classes(),
    ...actorsBuffs.classes(),
    ...actorsHero.classes(),
    ...actorsMobs.classes(),
    ...actorsMobsNpcs.classes(),
    ...itemsArmor.classes(),
    ...itemsArmorGlyphs.classes(),
    ...itemsPotions.classes(),
    ...itemsRings.classes(),
    ...itemsScrolls.classes(),
    ...itemsWands.classes(),
    ...itemsWeaponEnchantments.classes(),
    ...itemsWeaponMelee.classes(),
    ...itemsWeaponMissiles.classes(),
    ...levels.classes(),
    ...levelsPainters.classes(),
    ...levelsTraps.classes(),
    ...plants.classes(),
    ...root.classes(),
    ...itemsQuest.classes(),
    ...items.classes(),
    ...itemsBags.classes(),
    ...itemsFood.classes(),
    ...itemsKeys.classes(),
    Hero,
    Rankings,
  } satisfies RegisteredClasses);
  fillClassIds(storedClasses());
  Generator.register(generatedClasses());
  for (const one of packages()) {
    one.register();
  }
}
