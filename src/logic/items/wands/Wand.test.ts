// 覆盖：[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#actions,doUnequip,collect,charge,power,identify,status,upgrade,updateLevel,wandUsed,random,storeInBundle,restoreFromBundle,zapper,Charger,act,delay)、[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#actions,execute,itemSelector)。

import { files } from '@logic/outside';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { ItemScene } from '@logic/testing/item-scene';
import { Buff } from '@logic/actors/buffs/Buff';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { itemRef } from '@logic/item-refs';
import { RingOfPower } from '@logic/items/rings/RingOfPower';
import { Badges } from '@logic/Badges';
import { QuickSlot } from '@logic/QuickSlot';
import { putMob, TestMob } from '@logic/testing/item-scene';
import { useRolls } from '@logic/testing/rolls';
import { Charger, Wand } from '@logic/items/wands/Wand';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { WandOfSlowness } from '@logic/items/wands/WandOfSlowness';
import { answerQuestion } from '@logic/questions';
import { aim, finishWaits, openMagicScene, zap } from '@logic/testing/magic-scene';
import { Bundle } from '@platform/Bundle';

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
});

function carried<T extends WandOfSlowness | WandOfMagicMissile>(wand: T): T {
  wand.collect(scene.hero.belongings.backpack);
  return wand;
}

function charger(): Charger {
  const buff = scene.hero.buff(Charger);
  if (buff === null) {
    throw new Error('没有在充能。');
  }
  return buff;
}

const texts = (): string[] => scene.logs.map((log) => log.text);

describe('充能', () => {
  test('进背包就开始充能，非法师每 40 回合一次，充满为止', () => {
    scene.hero.heroClass = HeroClass.WARRIOR;
    const wand = carried(new WandOfSlowness());
    expect(charger().cooldown()).toBe(40);

    wand.curCharges = 0;
    charger().act();
    charger().act();
    charger().act();
    expect(wand.curCharges).toBe(2);
    expect(charger().cooldown()).toBe(160);
  });

  test('法师按等级加快', () => {
    scene.hero.heroClass = HeroClass.MAGE;
    const wand = new WandOfSlowness();
    wand.setLevel(3);
    carried(wand);
    expect(charger().cooldown()).toBe(20);
  });

  test('停止充能以后状态摘掉', () => {
    const wand = carried(new WandOfSlowness());
    wand.stopCharging();
    expect(scene.hero.buff(Charger)).toBeNull();
  });

  test('升级加上限和一格充能，上限最多 9', () => {
    const wand = new WandOfSlowness();
    wand.curCharges = 0;
    wand.upgrade();
    expect([wand.curCharges, wand.maxCharges]).toEqual([1, 3]);
    for (let i = 0; i < 10; i += 1) {
      wand.upgrade();
    }
    expect(wand.maxCharges).toBe(9);
  });

  test('力量之戒加强度，减到最低是 0；没在充能时不算', () => {
    const wand = new WandOfSlowness();
    wand.upgrade();
    const ring = new RingOfPower();
    ring.upgrade();
    ring.upgrade();
    ring.collect(scene.hero.belongings.backpack);
    ring.doEquip(scene.hero);

    expect(wand.power()).toBe(1);
    carried(wand);
    expect(wand.power()).toBe(3);
  });

  test('降级的力量之戒不会让强度变成负数', () => {
    const wand = carried(new WandOfSlowness());
    const ring = new RingOfPower();
    ring.degradeBy(3);
    ring.collect(scene.hero.belongings.backpack);
    ring.doEquip(scene.hero);
    expect(wand.power()).toBe(0);
  });
});

describe('施放', () => {
  test('动作里只有法师能装备；充能用完并且知道次数时没有 ZAP', () => {
    const wand = carried(new WandOfSlowness());
    scene.hero.heroClass = HeroClass.WARRIOR;
    expect(wand.actions(scene.hero)).not.toContain('EQUIP');
    scene.hero.heroClass = HeroClass.MAGE;
    expect(wand.actions(scene.hero)).toContain('EQUIP');

    wand.curCharges = 0;
    expect(wand.actions(scene.hero)).toContain('ZAP');
    wand.identify();
    expect(wand.actions(scene.hero)).not.toContain('ZAP');
  });

  test('取消选格子：什么也不发生', () => {
    const wand = new WandOfSlowness();
    aim(scene, wand, null);
    expect(wand.curCharges).toBe(2);
    expect(wand.name()).toContain(' wand');
    expect(wand.name()).not.toBe('Wand of Slowness');
    expect(scene.view.events).toEqual([]);
    expect(scene.hero.cooldown()).toBe(0);
  });

  test('对准自己：只有日志，不认识', () => {
    const wand = new WandOfSlowness();
    aim(scene, wand, scene.center);
    expect(texts()).toEqual(["You can't target yourself"]);
    expect(wand.name()).not.toBe('Wand of Slowness');
  });

  test('飞弹到达以后才扣充能和花时间', () => {
    const wand = new WandOfSlowness();
    aim(scene, wand, scene.center + 3);
    expect(wand.curCharges).toBe(2);
    expect(wand.name()).toBe('Wand of Slowness');
    expect(scene.view.events).toContainEqual(
      expect.objectContaining({ kind: 'magic', from: scene.center }),
    );
    expect(scene.hero.cooldown()).toBe(0);
  });

  test('施放打破隐形', () => {
    Buff.affect(scene.hero, Invisibility, 10);
    vi.spyOn(scene.hero, 'visibleEnemies').mockReturnValue(1);
    aim(scene, new WandOfSlowness(), scene.center + 3);
    expect(scene.hero.buff(Invisibility)).toBeNull();
  });

  test('交还以后扣一格，花一回合', () => {
    const wand = new WandOfSlowness();
    zap(scene, wand, scene.center + 3);
    expect(wand.curCharges).toBe(1);
    expect(scene.hero.cooldown()).toBe(1);
  });

  test('没有充能时空放：花一回合，认出种类和等级', () => {
    const wand = new WandOfSlowness();
    wand.curCharges = 0;
    zap(scene, wand, scene.center + 3);
    expect(scene.hero.cooldown()).toBe(1);
    expect(wand.levelKnown).toBe(true);
    expect(wand.status()).toBe('?/2');
    expect(wand.name()).toBe('Wand of Slowness');
    expect(texts()).toEqual(['your wand fizzles; it must be out of charges for now']);
    expect(scene.view.events.filter((e) => e.kind === 'magic')).toEqual([]);
  });
});

describe('用熟以后鉴定', () => {
  test('第 40 次施放时鉴定', () => {
    const wand = carried(new WandOfSlowness());
    for (let i = 0; i < 39; i += 1) {
      wand.curCharges = 2;
      zap(scene, wand, scene.center + 3);
    }
    expect(wand.isIdentified()).toBe(false);
    wand.curCharges = 2;
    zap(scene, wand, scene.center + 3);
    expect(wand.isIdentified()).toBe(true);
    expect(texts()).toContain('You are now familiar enough with your Wand of Slowness.');
  });

  test('剩下的次数写进存档', () => {
    const wand = carried(new WandOfSlowness());
    zap(scene, wand, scene.center + 3);
    const bundle = new Bundle();
    wand.storeInBundle(bundle);
    expect(bundle.getInt('unfamiliarity')).toBe(39);
    const restored = new WandOfSlowness();
    restored.restoreFromBundle(bundle);
    expect([restored.curCharges, restored.maxCharges]).toEqual([1, 2]);
  });
});

describe('魔弹法杖拆解', () => {
  function disenchant(wand: WandOfMagicMissile): number {
    wand.execute(scene.hero, 'DISENCHANT');
    const question = scene.view.questions.at(-1);
    if (question === undefined) {
      throw new Error('没有请玩家选物品。');
    }
    return question.id;
  }

  test('生来认识，有 3 格；升过级才能拆', () => {
    const wand = new WandOfMagicMissile();
    expect([wand.name(), wand.maxCharges]).toEqual(['Wand of Magic Missile', 3]);
    expect(wand.actions(scene.hero)).not.toContain('DISENCHANT');
    wand.upgrade();
    expect(wand.actions(scene.hero)).toContain('DISENCHANT');
  });

  test('取消：放回背包', () => {
    const wand = carried(new WandOfMagicMissile());
    wand.upgrade();
    const id = disenchant(wand);
    expect(scene.hero.belongings.backpack.items).not.toContain(wand);
    answerQuestion(id, null);
    expect(scene.hero.belongings.backpack.items).toContain(wand);
    expect(scene.hero.cooldown()).toBe(0);
  });

  test('装备着时取消：放回手上', () => {
    const wand = new WandOfMagicMissile();
    wand.upgrade();
    scene.hero.belongings.weapon = wand;
    const id = disenchant(wand);
    expect(scene.hero.belongings.weapon).toBeNull();
    answerQuestion(id, null);
    expect(scene.hero.belongings.weapon).toBe(wand);
  });

  test('选了法杖：它升一级，花两回合，自己没了', () => {
    const wand = carried(new WandOfMagicMissile());
    wand.upgrade();
    const other = carried(new WandOfSlowness());
    answerQuestion(disenchant(wand), { item: itemRef(other) });
    expect(other.level()).toBe(1);
    expect(scene.hero.cooldown()).toBe(2);
    expect(scene.hero.belongings.backpack.items).not.toContain(wand);
  });
});

test('降级少一格上限，多出的充能一起去掉，快捷栏刷新', () => {
  const wand = new WandOfSlowness();
  wand.upgradeBy(2);
  wand.curCharges = wand.maxCharges;
  const update = vi.spyOn(wand, 'updateQuickslot');
  wand.degrade();
  expect([wand.level(), wand.maxCharges, wand.curCharges]).toEqual([1, 3, 3]);
  expect(update).toHaveBeenCalled();
});

// 原版读出的熟悉程度是 0 时补成 40，其他值照用。
test.each<[number, number]>([
  [1, 1],
  [5, 5],
  [0, 40],
])('存档带着等级、充能和熟悉程度 %i', (stored, loaded) => {
  const wand = new WandOfSlowness();
  wand.upgradeBy(2);
  wand.curCharges = 1;
  const bundle = files.newBundle();
  wand.storeInBundle(bundle);
  bundle.put('unfamiliarity', stored);
  bundle.put('curChargeKnown', true);
  const read = new WandOfSlowness();
  read.restoreFromBundle(bundle);
  expect([read.level(), read.maxCharges, read.curCharges]).toEqual([2, 4, 1]);
  const again = files.newBundle();
  read.storeInBundle(again);
  expect([again.getInt('unfamiliarity'), again.getBoolean('curChargeKnown')]).toEqual([
    loaded,
    true,
  ]);
});

// 嬗变之水换出的法杖可能是 0 级而上限是 3 或 4，读回来不能按等级重算。
test('0 级法杖的充能上限按存档里的来', () => {
  const wand = new WandOfSlowness();
  wand.maxCharges = 4;
  wand.curCharges = 4;
  const bundle = files.newBundle();
  wand.storeInBundle(bundle);
  const read = new WandOfSlowness();
  read.restoreFromBundle(bundle);
  expect([read.level(), read.maxCharges, read.curCharges]).toEqual([0, 4, 4]);
});

describe('装备、背包和鉴定', () => {
  test('非法师的菜单只少装备和卸下；还有充能时能施放', () => {
    scene.hero.heroClass = HeroClass.WARRIOR;
    const wand = carried(new WandOfSlowness());
    wand.identify();
    wand.curCharges = 1;
    expect(wand.actions(scene.hero)).toEqual(['DROP', 'THROW', 'ZAP']);
  });

  test('收进背包成功返回真；丢下是物品本身的动作', () => {
    const wand = new WandOfSlowness();
    expect(wand.collect(scene.hero.belongings.backpack)).toBe(true);
    wand.execute(scene.hero, 'DROP');
    expect(scene.hero.belongings.backpack.items).toEqual([]);
    expect(scene.hero.buff(Charger)).toBeNull();
    const { backpack } = scene.hero.belongings;
    while (backpack.items.length < backpack.size) {
      backpack.items.push(new WandOfMagicMissile());
    }
    expect(new WandOfSlowness().collect(backpack)).toBe(false);
  });

  test('装备着的激活时开始充能；卸下停止充能，单独花一回合', () => {
    const wand = new WandOfSlowness();
    scene.hero.belongings.weapon = wand;
    const charge = vi.spyOn(wand, 'charge');
    wand.activate(scene.hero);
    expect(charge).toHaveBeenCalledWith(scene.hero);
    const stop = vi.spyOn(wand, 'stopCharging');
    const spend = vi.spyOn(scene.hero, 'spendAndNext');
    expect(wand.doUnequip(scene.hero, false)).toBe(true);
    expect(stop).toHaveBeenCalled();
    expect(spend).toHaveBeenCalledTimes(1);
  });

  test('停止充能两次只摘一次状态', () => {
    const wand = carried(new WandOfSlowness());
    const detach = vi.spyOn(charger(), 'detach');
    wand.stopCharging();
    wand.stopCharging();
    expect(detach).toHaveBeenCalledTimes(1);
  });

  test('鉴定要种类、等级和充能次数都知道', () => {
    const wand = new WandOfSlowness();
    expect(wand.isIdentified()).toBe(false);
    // 只知道充能次数。
    const bundle = files.newBundle();
    wand.storeInBundle(bundle);
    bundle.put('curChargeKnown', true);
    const charged = new WandOfSlowness();
    charged.restoreFromBundle(bundle);
    expect(charged.isIdentified()).toBe(false);
    // 只差充能次数。
    wand.levelKnown = true;
    wand.cursedKnown = true;
    wand.setKnown();
    expect(wand.isIdentified()).toBe(false);
  });

  test('认出时检查徽章、刷新快捷栏；升级也刷新', () => {
    const badge = vi.spyOn(Badges, 'validateAllWandsIdentified');
    const wand = new WandOfSlowness();
    const update = vi.spyOn(wand, 'updateQuickslot');
    wand.identify();
    expect(badge).toHaveBeenCalled();
    expect(update).toHaveBeenCalled();
    update.mockClear();
    wand.upgrade();
    expect(update).toHaveBeenCalled();
  });

  // 原版 6 * (等级 < 16 ? 16 - 等级 : 1)。
  test.each<[number, number]>([
    [0, 96],
    [1, 90],
    [15, 6],
    [16, 6],
    [20, 6],
  ])('%i 级的耐久是 %i', (level, durability) => {
    expect(new WandOfSlowness().maxDurabilityAt(level)).toBe(durability);
  });

  test('施放时有声音，放完刷新快捷栏、损耗一次', () => {
    const wand = carried(new WandOfSlowness());
    const use = vi.spyOn(wand, 'use');
    const update = vi.spyOn(wand, 'updateQuickslot');
    aim(scene, wand, scene.center + 3);
    expect(scene.view.events).toContainEqual({ kind: 'sound', name: 'snd_zap.mp3' });
    finishWaits(scene.view.events);
    expect(use).toHaveBeenCalled();
    expect(update).toHaveBeenCalled();
  });

  test('读档以后这一局的法杖外观照旧', () => {
    const first = new WandOfSlowness();
    const bundle = files.newBundle();
    Wand.save(bundle);
    Wand.initWoods();
    Wand.restore(bundle);
    const again = new WandOfSlowness();
    expect([again.name(), again.image()]).toEqual([first.name(), first.image()]);
    expect(again.name()).toMatch(/^[a-z]+ wand$/);
    expect(again.name()).not.toBe('null wand');
    expect(again.image()).not.toBe(0);
  });
});

test('充能状态挂上成功；每次只加一格、刷新快捷栏、接着轮下一个', () => {
  const wand = new WandOfSlowness();
  wand.upgradeBy(2);
  wand.curCharges = 0;
  expect(new Charger(wand).attachTo(scene.hero)).toBe(true);
  const update = vi.spyOn(wand, 'updateQuickslot');
  const buff = new Charger(wand);
  buff.attachTo(scene.hero);
  expect(buff.act()).toBe(true);
  expect(wand.curCharges).toBe(1);
  expect(update).toHaveBeenCalledTimes(1);
});

test('鉴定过的法杖施放以后不会再报一次熟悉了', () => {
  const wand = carried(new WandOfSlowness());
  wand.identify();
  zap(scene, wand, scene.center + 3);
  expect(texts()).not.toContain('You are now familiar enough with your Wand of Slowness.');
});

test('只剩一格充能也能施放；飞弹穿过选的格子，停在后面的角色上，记下它', () => {
  const mob = putMob(new TestMob(), scene.center + 5);
  const target = vi.spyOn(QuickSlot, 'target');
  const wand = new WandOfSlowness();
  wand.curCharges = 1;
  aim(scene, wand, scene.center + 3);
  expect(scene.view.events).toContainEqual(
    expect.objectContaining({ kind: 'magic', to: scene.center + 5 }),
  );
  expect(target).toHaveBeenCalledWith(mob);
});

// 原版：一半的可能升 1 级，升了以后再有 0.15 的可能升 1 级。
test.each<[number[], number]>([
  [[0.5], 0],
  [[0.4, 0.15], 1],
  [[0.4, 0.1], 2],
])('随机生成，取到 %o 时是 %i 级', (values, level) => {
  const rolls = useRolls(scene.view, values);
  expect(new WandOfSlowness().random().level()).toBe(level);
  expect(rolls.rest()).toEqual([]);
});

// 魔弹法杖用基类的飞弹效果。
test('基类的飞弹带施放声', () => {
  aim(scene, new WandOfMagicMissile(), scene.center + 3);
  expect(scene.view.events).toContainEqual({ kind: 'sound', name: 'snd_zap.mp3' });
});
