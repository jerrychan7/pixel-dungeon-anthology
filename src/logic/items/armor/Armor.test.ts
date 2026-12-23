// 覆盖：[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#storeInBundle,restoreFromBundle,doEquip,time2equip,doUnequip,DR,upgrade,safeUpgrade,degrade,maxDurability,proc,toString,name,info,random,typicalSTR,typicalDR,price,inscribe)。

import type { ItemScene } from '@logic/testing/item-scene';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { Badges } from '@logic/Badges';
import { Affection } from '@logic/items/armor/glyphs/Affection';
import { Bounce } from '@logic/items/armor/glyphs/Bounce';
import { Stench } from '@logic/items/armor/glyphs/Stench';
import { itemsArmorGlyphs } from '@logic/register/items-armor-glyphs';
import { openItemScene } from '@logic/testing/item-scene';
import { registerStored } from '@logic/testing/register-stored';
import { pick, useRolls } from '@logic/testing/rolls';
import { Bundle } from '@platform/Bundle';
import { Glyph } from './Armor';
import { ClothArmor } from './ClothArmor';
import { LeatherArmor } from './LeatherArmor';
import { MailArmor } from './MailArmor';
import { ScaleArmor } from './ScaleArmor';
import { PlateArmor } from './PlateArmor';

let scene: ItemScene;

beforeEach(() => {
  scene = openItemScene();
  itemsArmorGlyphs.register();
});

function logged(): string[] {
  return scene.logs.map((log) => log.text);
}

test.each([
  { name: 'cloth armor', Kind: ClothArmor, tier: 1, str: 9, dr: 2, price: 10 },
  { name: 'leather armor', Kind: LeatherArmor, tier: 2, str: 11, dr: 4, price: 20 },
  { name: 'mail armor', Kind: MailArmor, tier: 3, str: 13, dr: 6, price: 40 },
  { name: 'scale armor', Kind: ScaleArmor, tier: 4, str: 15, dr: 8, price: 80 },
  { name: 'plate armor', Kind: PlateArmor, tier: 5, str: 17, dr: 10, price: 160 },
] as const)('$name 的数值', ({ name, Kind, tier, str, dr, price }) => {
  const armor = new Kind();
  expect([armor.name(), armor.tier, armor.STR, armor.DR(), armor.price()]).toEqual([
    name,
    tier,
    str,
    dr,
    price,
  ]);
});

describe('升级和防御', () => {
  test('防御是阶数乘（2 加有效等级加有没有刻印）', () => {
    const armor = new MailArmor().identify().upgradeBy(2);
    expect([armor.DR(), armor.STR]).toEqual([12, 11]);
    armor.inscribeWith(new Bounce());
    expect([armor.DR(), armor.price()]).toEqual([15, 180]);
    armor.degradeBy(5);
    expect([armor.DR(), armor.STR]).toEqual([0, 16]);
  });

  test('耐久是 6 乘（16 减等级）；坏了以后等级不算防御', () => {
    const armor = new MailArmor();
    expect([0, 1, 15, 16, 30].map((lvl) => armor.maxDurabilityAt(lvl))).toEqual([96, 90, 6, 6, 6]);
    armor.upgrade();
    while (!armor.isBroken()) {
      armor.use();
    }
    expect(armor.DR()).toBe(6);
  });

  test('有刻印时普通升级在 1 级以上可能擦掉刻印', () => {
    const armor = new MailArmor().inscribeWith(new Bounce());
    const rolls = useRolls(scene.view, [pick(0, 1)]);
    armor.upgrade();
    expect([armor.isInscribed(), rolls.rest().length]).toEqual([true, 1]);
    armor.upgrade();
    expect([armor.isInscribed(), armor.level()]).toEqual([true, 2]);
    useRolls(scene.view, [pick(1, 2)]);
    armor.upgrade();
    expect(armor.isInscribed()).toBe(false);
    expect(logged()).toHaveLength(1);
  });

  test('safeUpgrade 保留刻印；要求刻印的升级给没有刻印的加一个', () => {
    const armor = new MailArmor().upgradeBy(3).inscribeWith(new Bounce());
    armor.safeUpgrade();
    expect(armor.isInscribed()).toBe(true);
    expect(new MailArmor().upgradeWithGlyph(true).isInscribed()).toBe(true);
    expect(new MailArmor().safeUpgrade().isInscribed()).toBe(false);
  });

  test('换刻印一定换成另一种', () => {
    const armor = new MailArmor().inscribeWith(new Bounce());
    const spy = vi.spyOn(Glyph, 'random');
    spy.mockReturnValueOnce(new Bounce()).mockReturnValueOnce(new Stench());
    armor.inscribe();
    expect(armor.name()).toBe('mail armor of stench');
    spy.mockRestore();
  });
});

describe('挨打以后', () => {
  test('刻印改过的伤害往外传，消耗耐久', () => {
    const armor = new MailArmor().upgrade();
    const glyph = new Bounce();
    vi.spyOn(glyph, 'proc').mockReturnValue(3);
    armor.inscribeWith(glyph);
    expect(armor.proc(scene.hero, scene.hero, 8)).toBe(3);
    expect(armor.durability()).toBe(89);
    expect(new MailArmor().proc(scene.hero, scene.hero, 8)).toBe(8);
  });

  test('第 10 次挨打时鉴定', () => {
    const armor = new MailArmor();
    for (let i = 0; i < 9; i += 1) {
      armor.proc(scene.hero, scene.hero, 1);
    }
    expect(armor.levelKnown).toBe(false);
    const validate = vi.spyOn(Badges, 'validateItemLevelAquired');
    armor.proc(scene.hero, scene.hero, 1);
    expect(armor.levelKnown).toBe(true);
    expect(validate).toHaveBeenCalledWith(armor);
    expect(logged()).toEqual([
      'you are now familiar enough with your mail armor to identify it. It is mail armor :13.',
    ]);
  });

  // 原版读出 0 才补回 10。读出来的 1 照用；认出来以后存下的是 0。
  test.each<[number, boolean]>([
    [9, true],
    [10, false],
  ])('挨打 %i 次后读档，不知道等级时再挨一下认出来：%s', (hits, known) => {
    registerStored([{ id: 'items.armor.MailArmor', restorable: true, cl: MailArmor }]);
    const armor = new MailArmor();
    for (let i = 0; i < hits; i += 1) {
      armor.proc(scene.hero, scene.hero, 0);
    }
    const bundle = new Bundle();
    bundle.put('a', armor);
    const loaded = Bundle.read(Bundle.write(bundle))?.get('a');
    if (!(loaded instanceof MailArmor)) {
      throw new Error('读回来的不是锁甲。');
    }
    loaded.levelKnown = false;
    loaded.proc(scene.hero, scene.hero, 0);
    expect(loaded.levelKnown).toBe(known);
  });

  test('存档保留刻印和熟悉程度', () => {
    registerStored([
      { id: 'items.armor.MailArmor', restorable: true, cl: MailArmor },
      ...itemsArmorGlyphs.stored(),
    ]);
    const armor = new MailArmor().upgradeBy(2).inscribeWith(new Affection());
    for (let i = 0; i < 7; i += 1) {
      armor.proc(scene.hero, scene.hero, 0);
    }
    const bundle = new Bundle();
    bundle.put('a', armor);
    const loaded = Bundle.read(Bundle.write(bundle))?.get('a');
    if (!(loaded instanceof MailArmor)) {
      throw new Error('读回来的不是锁甲。');
    }
    expect([loaded.level(), loaded.STR, loaded.name()]).toEqual([2, 11, 'mail armor of affection']);
    for (let i = 0; i < 3; i += 1) {
      loaded.proc(scene.hero, scene.hero, 0);
    }
    expect(loaded.levelKnown).toBe(true);
  });
});

describe('生成', () => {
  test('不改等级，十分之一可能刻印', () => {
    const rolls = useRolls(scene.view, [0.4, pick(1, 10)]);
    const armor = new MailArmor().random();
    expect([armor.level(), armor.isInscribed(), rolls.rest()]).toEqual([0, false, []]);
  });

  test('升 2 级', () => {
    const rolls = useRolls(scene.view, [0.3, pick(0, 3), pick(1, 3), pick(0, 2), pick(1, 10)]);
    const armor = new MailArmor().random();
    expect([armor.level(), armor.cursed, rolls.rest()]).toEqual([2, false, []]);
  });

  test('降级并诅咒，再刻印', () => {
    const rolls = useRolls(scene.view, [0.3, pick(1, 3), pick(1, 2), pick(0, 10), 0]);
    const armor = new MailArmor().random();
    expect([armor.level(), armor.cursed, armor.name()]).toEqual([-1, true, 'mail armor of bounce']);
    expect(rolls.rest()).toEqual([]);
  });
});

describe('穿脱', () => {
  test('花 2 除以速度的时间；换下旧的不另外结束回合', () => {
    const { hero } = scene;
    const old = new ClothArmor();
    const next = new MailArmor();
    hero.belongings.armor = old;
    next.collect(hero.belongings.backpack);
    const turns = vi.spyOn(hero, 'spendAndNext');
    expect(next.doEquip(hero)).toBe(true);
    expect(turns).toHaveBeenCalledOnce();
    expect(turns).toHaveBeenCalledWith(2 / hero.speed());
    expect(hero.belongings.armor).toBe(next);
    expect(hero.belongings.backpack.items).toEqual([old]);
  });

  test('诅咒的穿上脱不下', () => {
    const { hero } = scene;
    const armor = new MailArmor();
    armor.cursed = true;
    armor.collect(hero.belongings.backpack);
    armor.doEquip(hero);
    expect(armor.cursedKnown).toBe(true);
    expect(armor.doUnequip(hero, true)).toBe(false);
    const other = new ClothArmor();
    other.collect(hero.belongings.backpack);
    expect(other.doEquip(hero)).toBe(false);
    expect(hero.belongings.armor).toBe(armor);
    expect(hero.belongings.backpack.items).toEqual([other]);
  });

  test('名字后面带力量要求，说明里写防御和力量不足', () => {
    const armor = new PlateArmor();
    expect(armor.info()).toContain('Typical plate armor provides damage absorption up to 10');
    armor.identify().upgrade();
    expect(armor.toString()).toBe('plate armor+1 :16');
    expect(armor.info()).toContain('up to 15 points per attack');
    expect(armor.info()).toContain('will decrease your movement speed');
  });
});

// 原版各处掷的是 Int(3)、Int(3)、Int(2)、Int(10)，取的值放在换一个上限就会变结果的地方。
test('生成：可能一直升到 3 级再刻印', () => {
  const rolls = useRolls(scene.view, [0.3, 0.3, 0.3, 0.4, 0.095, 0]);
  const armor = new MailArmor().random();
  expect([armor.level(), armor.cursed, armor.isInscribed(), rolls.rest()]).toEqual([
    3,
    false,
    true,
    [],
  ]);
});

test('穿上诅咒的护甲报一句话；穿脱都换造型', () => {
  const { hero } = scene;
  const armor = new MailArmor();
  armor.cursed = true;
  armor.collect(hero.belongings.backpack);
  const look = vi.spyOn(hero.sprite, 'updateArmor');
  armor.doEquip(hero);
  expect(logged()).toEqual([`your ${String(armor)} constricts around you painfully`]);
  expect(look).toHaveBeenLastCalledWith(3);
  armor.cursed = false;
  const spend = vi.spyOn(hero, 'spendAndNext');
  expect(armor.doUnequip(hero, true)).toBe(true);
  expect(hero.belongings.armor).toBeNull();
  expect(look).toHaveBeenLastCalledWith(0);
  // 只脱不穿时这一下单独结束回合。
  expect(spend).toHaveBeenCalledTimes(1);
});

test('说明逐字照原版：力量正好够、只知道没诅咒、没有刻印时都不多说', () => {
  const armor = new MailArmor().identify();
  scene.hero.STRValue = 13;
  const known =
    'Interlocking metal links make for a tough but flexible suit of armor.\n\n' +
    'This mail armor provides damage absorption up to 6 points per attack. ';
  expect(armor.info()).toBe(known);
  armor.inscribeWith(new Bounce());
  expect(armor.info()).toContain('It is enchanted.');
  const unknown = new MailArmor();
  expect(unknown.info()).toBe(
    'Interlocking metal links make for a tough but flexible suit of armor.\n\n' +
      'Typical mail armor provides damage absorption up to 6 points per attack ' +
      ' and requires 13 points of strength. ',
  );
});
