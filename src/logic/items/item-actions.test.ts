// 覆盖：[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow,isUpgradable,isIdentified)、[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#min,max,actions,execute,isUpgradable,isIdentified,storeInBundle,restoreFromBundle,glowing)、[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#shatter,splash)、[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#info,TXT_WOOD,TXT_DAMAGE,TXT_WEAPON,min,max,price,toString)、[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#actions,info)、[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#acuracyFactor,speedFactor)、[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#random)、[Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#actions)、[ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#actions)、[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#actions,onThrow)、[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#actions,doPickUp)、[Torch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Torch.java#actions)、[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#actions)、[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#checkOwner)、[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#restoreInBundle)、[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#interact,QUOTES)。
// 1.9.2a 的改动见 [HeroSubClass.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#BERSERKER)。

import type { Item } from '@logic/items/Item';
import type { ItemWorld } from '@logic/testing/item-world';
import { afterEach, beforeEach, describe, expect, onTestFinished, test, vi } from 'vitest';
import { setLanguage } from '@shared/i18n';
import { Actor } from '@logic/actors/Actor';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Rat } from '@logic/actors/mobs/Rat';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { Amulet } from '@logic/items/Amulet';
import { Glyph } from '@logic/items/armor/Armor';
import { Bounce } from '@logic/items/armor/glyphs/Bounce';
import { ArmorKit } from '@logic/items/ArmorKit';
import { Bomb } from '@logic/items/Bomb';
import { DewVial } from '@logic/items/DewVial';
import { LloydsBeacon } from '@logic/items/LloydsBeacon';
import { SeedPouch } from '@logic/items/bags/SeedPouch';
import { WandHolster } from '@logic/items/bags/WandHolster';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Buff } from '@logic/actors/buffs/Buff';
import { Fury } from '@logic/actors/buffs/Fury';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { DarkGold } from '@logic/items/quest/DarkGold';
import { Food } from '@logic/items/food/Food';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { Sheep } from '@logic/items/wands/WandOfFlock';
import { answerQuestion } from '@logic/questions';
import { Honeypot } from '@logic/items/Honeypot';
import { Potion } from '@logic/items/potions/Potion';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { Pickaxe } from '@logic/items/quest/Pickaxe';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import { TomeOfMastery } from '@logic/items/TomeOfMastery';
import { Torch } from '@logic/items/Torch';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Boomerang } from '@logic/items/weapon/missiles/Boomerang';
import { KindOfWeapon } from '@logic/items/KindOfWeapon';
import { Weightstone } from '@logic/items/Weightstone';
import { writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { registerAll, storedClasses } from '@logic/register-all';
import { HERO_CELL, newItemWorld } from '@logic/testing/item-world';
import { registerStored } from '@logic/testing/register-stored';
import { pick, useRolls } from '@logic/testing/rolls';
import { Bundle } from '@platform/Bundle';
import { present } from '@shared/at';

let world: ItemWorld;
beforeEach(() => {
  world = newItemWorld();
  registerAll();
  registerStored(storedClasses());
  Badges.loadGlobal();
});
afterEach(() => {
  vi.restoreAllMocks();
});

function standing<T extends Rat>(mob: T, cell: number): T {
  mob.pos = cell;
  GameScene.addMob(mob);
  Actor.occupyCell(mob);
  return mob;
}

describe('炸弹', () => {
  // 第 4 层：伤害是 Random.Int(5, 18) 减 Random.Int(防御)。鼠的防御是 1。
  beforeEach(() => {
    Dungeon.depth = 4;
  });

  test('伤害是两个随机数的差，没炸死的瘫痪 2 回合', () => {
    const rat = standing(new Rat(), HERO_CELL + 5);
    rat.HP = rat.HT = 40;
    useRolls(world.view, [pick(3, 13), pick(0, 1)]);
    new Bomb().onThrow(HERO_CELL + 6);
    expect(rat.HP).toBe(32);
    expect(rat.buff(Paralysis)?.cooldown()).toBe(2);
  });

  test('炸死自己时记下死因', () => {
    Actor.add(world.hero);
    Actor.occupyCell(world.hero);
    world.hero.HP = 1;
    const fail = vi.spyOn(Dungeon, 'fail').mockImplementation(() => {});
    new Bomb().onThrow(HERO_CELL + 1);
    expect(world.hero.isAlive()).toBe(false);
    expect(fail).toHaveBeenCalledWith('Killed by an explosion of a bomb on level 4');
  });

  test('周围九格里能烧的地形烧掉，再远的不动', () => {
    const near = HERO_CELL + 6;
    const far = HERO_CELL + 8;
    world.level.map[near] = world.level.map[far] = Terrain.HIGH_GRASS;
    writableGrid.flamable[near] = writableGrid.flamable[far] = true;
    new Bomb().onThrow(HERO_CELL + 5);
    expect([world.level.map[near], world.level.map[far]]).toEqual([
      Terrain.EMBERS,
      Terrain.HIGH_GRASS,
    ]);
  });

  test('扔进深渊不爆炸', () => {
    writableGrid.pit[HERO_CELL + 5] = true;
    const drop = vi.spyOn(world.level, 'drop');
    const rat = standing(new Rat(), HERO_CELL + 6);
    new Bomb().onThrow(HERO_CELL + 5);
    expect(rat.HP).toBe(rat.HT);
    expect(drop).toHaveBeenCalled();
    expect(world.view.events.filter((e) => e.kind === 'sound' && e.name.includes('blast'))).toEqual(
      [],
    );
  });

  test('不能升级，一直是鉴定过的', () => {
    expect([new Bomb().isUpgradable(), new Bomb().isIdentified()]).toEqual([false, true]);
  });
});

describe('蜂蜜罐', () => {
  test('扔进深渊不放出蜜蜂', () => {
    writableGrid.pit[HERO_CELL + 5] = true;
    const before = world.level.mobs.size;
    const drop = vi.spyOn(world.level, 'drop');
    new Honeypot().onThrow(HERO_CELL + 5);
    expect(world.level.mobs.size).toBe(before);
    expect(drop).toHaveBeenCalled();
  });
});

describe('鹤嘴锄', () => {
  test('沾过血这件事跟着存档走，沾血以后发红光', () => {
    const axe = new Pickaxe();
    expect(axe.glowing()).toBeNull();
    axe.bloodStained = true;
    const bundle = new Bundle();
    bundle.put('it', axe);
    const read = present(Bundle.read(Bundle.write(bundle)), '容器').get('it');
    if (!(read instanceof Pickaxe)) {
      throw new TypeError('读回来的不是鹤嘴锄。');
    }
    expect(read.bloodStained).toBe(true);
    expect(read.glowing()?.color).toBe(0x550000);
  });

  test('伤害 3 到 12，能挖，不能升级', () => {
    const axe = new Pickaxe();
    expect([axe.min(), axe.max(), axe.isUpgradable(), axe.isIdentified()]).toEqual([
      3,
      12,
      false,
      true,
    ]);
    expect(axe.actions(world.hero)).toEqual(['DROP', 'THROW', 'EQUIP', 'MINE']);
  });

  // 矿脉是紧挨着的 WALL_DECO，只在第 11 到 15 层算数。
  test.each([
    [12, false],
    [10, true],
    [16, true],
  ])('第 %i 层、旁边有墙饰 %s 时挖不了：只提示，不花时间', (depth, deco) => {
    Dungeon.depth = depth;
    if (deco) {
      world.level.map[HERO_CELL + 1] = Terrain.WALL_DECO;
    }
    const log: string[] = [];
    GLog.update.add({
      onSignal: (message) => {
        log.push(message.text);
      },
    });
    const spend = vi.spyOn(world.hero, 'spend');
    new Pickaxe().execute(world.hero, Pickaxe.AC_MINE);
    expect(log).toEqual(['There is no dark gold vein near you to mine']);
    expect(spend).not.toHaveBeenCalled();
  });
});

// 原版的 actions 都在 Item 的「丢下、扔出」后面加自己的一项。
test.each<[string, () => Item, string[]]>([
  ['护符', () => new Amulet(), ['DROP', 'THROW', 'END THE GAME']],
  ['护甲工具包', () => new ArmorKit(), ['DROP', 'THROW', 'APPLY']],
  ['蜂蜜罐', () => new Honeypot(), ['DROP', 'THROW', 'SHATTER']],
  ['精通之书', () => new TomeOfMastery(), ['DROP', 'THROW', 'READ']],
  ['火把', () => new Torch(), ['DROP', 'THROW', 'LIGHT']],
  ['磨刀石', () => new Weightstone(), ['DROP', 'THROW', 'APPLY']],
  ['卷轴', () => new ScrollOfIdentify(), ['DROP', 'THROW', 'READ']],
  ['空的露水瓶', () => new DewVial(), ['DROP', 'THROW']],
  ['没设过位置的信标', () => new LloydsBeacon(), ['DROP', 'THROW', 'SET']],
])('%s 的菜单，丢下时和普通物品一样', (_name, make, actions) => {
  const item = make();
  item.collect(world.hero.belongings.backpack);
  expect(item.actions(world.hero)).toEqual(actions);
  const drop = vi.spyOn(world.level, 'drop');
  item.execute(world.hero, 'DROP');
  expect(world.hero.belongings.backpack.items).toEqual([]);
  expect(drop).toHaveBeenCalledWith(item, HERO_CELL);
});

test('捡起精通之书时检查徽章', () => {
  const validate = vi.spyOn(Badges, 'validateMastery');
  expect(new TomeOfMastery().doPickUp(world.hero)).toBe(true);
  expect(validate).toHaveBeenCalled();
});

test('药水在看得见的格子碎开时说颜色并溅出水花，看不见时什么也没有', () => {
  const potion = new PotionOfHealing();
  const splashes = () => world.view.events.filter((e) => e.kind === 'splash');
  Dungeon.visible[HERO_CELL + 2] = false;
  const log: string[] = [];
  GLog.update.add({
    onSignal: (message) => {
      log.push(message.text);
    },
  });
  const crashes = () =>
    world.view.events.filter((e) => e.kind === 'sound' && e.name === 'snd_shatter.mp3');
  Potion.prototype.shatter.call(potion, HERO_CELL + 2);
  expect(splashes()).toEqual([]);
  expect([log, crashes()]).toEqual([[], []]);
  Potion.prototype.shatter.call(potion, HERO_CELL + 1);
  expect(splashes()).toEqual([
    {
      kind: 'splash',
      at: { cell: HERO_CELL + 1, part: 'center' },
      count: 5,
      color: { itemImage: potion.image() },
    },
  ]);
  // 没认出的药水叫 "颜色 potion"。
  const color = potion.name().replace(/ potion$/, '');
  expect(log).toEqual([`The flask shatters and ${color} liquid splashes harmlessly`]);
  expect(crashes()).toHaveLength(1);
});

describe('法杖的说明', () => {
  const DESC =
    'This wand will allow you to teleport in the chosen direction. ' +
    'Creatures and inanimate obstructions will block the teleportation.';

  test('没认出时只说木头；法师还看得到当武器用的话', () => {
    const wand = new WandOfBlink();
    world.hero.heroClass = HeroClass.WARRIOR;
    const wood = wand.name().replace(/ wand$/, '');
    const unknown = `This thin ${wood} wand is warm to the touch. Who knows what it will do when used?`;
    expect(wand.info()).toBe(unknown);
    world.hero.heroClass = HeroClass.MAGE;
    expect(wand.info()).toBe(`${unknown}\n\nYou can use this wand as a melee weapon.`);
  });

  // 原版 tier = 1 + 等级 / 3，最小是 tier，最大是 (tier² - tier + 10) / 2 + 等级。
  test.each<[number, number, number, number]>([
    [0, 1, 5, 3],
    [1, 1, 6, 3],
    [3, 2, 9, 5],
    [6, 3, 14, 8],
  ])('%i 级的法杖当武器是 %i 到 %i，平均 %i', (level, min, max, average) => {
    world.hero.heroClass = HeroClass.MAGE;
    const wand = new WandOfBlink().identify();
    wand.setLevel(level);
    expect([wand.min(), wand.max()]).toEqual([min, max]);
    expect(wand.info()).toBe(
      `${DESC}\n\nWhen this wand is used as a melee weapon, its average damage is ${average} points per hit.`,
    );
  });

  test('名字后面是充能数，损坏时加 broken', () => {
    const wand = new WandOfBlink().identify();
    wand.curCharges = 1;
    expect(wand.toString()).toBe(`Wand of Blink (1/${wand.maxCharges})`);
    vi.spyOn(wand, 'isBroken').mockReturnValue(true);
    expect(wand.toString()).toBe(`broken Wand of Blink (1/${wand.maxCharges})`);
  });

  test('价格从 50 起算', () => {
    const wand = new WandOfBlink().identify();
    wand.setLevel(1);
    expect(wand.price()).toBe(100);
  });
});

test('卷轴没认出时只说符文，认出以后是它的说明', () => {
  const scroll = new ScrollOfIdentify();
  const rune = scroll.name().replace(/^scroll "|"$/g, '');
  expect(scroll.info()).toBe(
    `This parchment is covered with indecipherable writing, and bears a title of rune ${rune}. Who knows what it will do when read aloud?`,
  );
  scroll.setKnown();
  expect(scroll.info()).toBe(scroll.desc());
});

test('没有改写系数的武器命中和耗时都乘 1；投掷武器不随机变化', () => {
  const dagger = new Dagger();
  expect(KindOfWeapon.prototype.acuracyFactor.call(dagger, world.hero)).toBe(1);
  expect(KindOfWeapon.prototype.speedFactor.call(dagger, world.hero)).toBe(1);
  const dart = new Boomerang();
  const quantity = dart.quantity();
  expect(dart.random()).toBe(dart);
  expect([dart.quantity(), dart.level()]).toEqual([quantity, 0]);
});

test('刻印伤死英雄时记下来', () => {
  const glyph = new Bounce();
  const validate = vi.spyOn(Badges, 'validateDeathFromGlyph');
  expect(glyph).toBeInstanceOf(Glyph);
  expect(glyph.checkOwner(world.hero)).toBe(false);
  const rat = new Rat();
  rat.HP = 0;
  expect(glyph.checkOwner(rat)).toBe(false);
  world.hero.HP = 0;
  expect(glyph.checkOwner(world.hero)).toBe(true);
  expect(world.hero.killerGlyph).toBe(glyph);
  expect(validate).toHaveBeenCalledTimes(1);
});

test('存档里没有职业时是盗贼，不认识的职业抛错', () => {
  const bundle = new Bundle();
  expect(HeroClass.restoreInBundle(bundle)).toBe(HeroClass.ROGUE);
  bundle.put('class', 'BARD');
  expect(() => HeroClass.restoreInBundle(bundle)).toThrow(RangeError);
});

describe('精通之书', () => {
  function read(): TomeOfMastery {
    const tome = new TomeOfMastery();
    tome.collect(world.hero.belongings.backpack);
    tome.execute(world.hero, 'READ');
    return tome;
  }
  const question = () => present(world.view.questions.at(-1), '问题');

  test('失明时读不了', () => {
    Buff.affect(world.hero, Blindness);
    read();
    expect(world.view.questions).toEqual([]);
  });

  // 原版：走了 sc1 时只问要不要改走 sc2，走了 sc2 时只问要不要改走 sc1。
  test.each([
    [
      HeroSubClass.GLADIATOR,
      HeroSubClass.BERSERKER,
      'The more enemies surround the _Berserker_, the faster he performs his attacks. ' +
        'When severely wounded, the _Berserker_ enters a state of wild fury ' +
        'significantly increasing his damage output.\n\nDo you want to respec into a berserker?',
    ],
    [
      HeroSubClass.BERSERKER,
      HeroSubClass.GLADIATOR,
      'A successful attack with a melee weapon allows the _Gladiator_ to start a combo, ' +
        'in which every next successful hit inflicts more damage.\n\nDo you want to respec into a gladiator?',
    ],
  ])('已经走了 %s 时只问要不要改走 %s', (now, other, text) => {
    world.hero.heroClass = HeroClass.WARRIOR;
    world.hero.subClass = now;
    read();
    const asked = question();
    expect(asked).toMatchObject({
      text,
      options: [{ label: 'Yes, I want to respec' }, { label: 'Maybe later' }],
    });
    answerQuestion(asked.id, { option: 0 });
    expect(world.hero.subClass).toBe(other);
  });

  test.each<[number, boolean]>([
    [8, true],
    [9, false],
  ])('生命 %i/20 时选狂战士，马上狂怒：%s', (hp, furious) => {
    world.hero.heroClass = HeroClass.WARRIOR;
    world.hero.HP = hp;
    read();
    answerQuestion(question().id, { option: 1 });
    expect(world.hero.buff(Fury) !== null).toBe(furious);
  });

  // 原版在英文句子里把子职业名写成大写开头；别的语言按词条里的写法填进句中。
  test.each([
    ['en', 'You have chosen the way of the Berserker!'],
    ['ru', 'Теперь ты берсерк!'],
  ] as const)('选完子职业的日志：%s', (code, line) => {
    const say = vi.spyOn(GLog, 'w');
    setLanguage(code, { 'logic/items': { TomeOfMastery: { chosen: 'Теперь ты {way}!' } } });
    onTestFinished(() => {
      setLanguage('en');
    });
    if (code === 'ru') {
      vi.spyOn(HeroSubClass, 'title').mockReturnValue('берсерк');
    }
    world.hero.heroClass = HeroClass.WARRIOR;
    read().choose(HeroSubClass.BERSERKER);
    expect(say.mock.calls.map(([write]) => write())).toEqual([line]);
  });
});

test.each([
  ['磨刀石', () => new Weightstone()],
  ['护甲工具包', () => new ArmorKit()],
])('%s：选物品时取消，东西留着，不花时间', (_name, make) => {
  const item = make();
  item.collect(world.hero.belongings.backpack);
  const spend = vi.spyOn(world.hero, 'spend');
  item.execute(world.hero, 'APPLY');
  answerQuestion(present(world.view.questions.at(-1), '问题').id, null);
  expect(world.hero.belongings.backpack.items).toEqual([item]);
  expect(spend).not.toHaveBeenCalled();
});

test('背包满时护符捡不起来，也不算拿到', () => {
  const { backpack } = world.hero.belongings;
  while (backpack.items.length < backpack.size) {
    backpack.items.push(new Food());
  }
  expect(new Amulet().doPickUp(world.hero)).toBe(false);
  expect(world.view.events.filter((e) => e.kind === 'leave')).toEqual([]);
});

test('背包满时挖出来的矿石掉在脚下', () => {
  Dungeon.depth = 12;
  const { backpack } = world.hero.belongings;
  while (backpack.items.length < backpack.size) {
    backpack.items.push(new Food());
  }
  world.level.map[HERO_CELL + 1] = Terrain.WALL_DECO;
  vi.spyOn(world.hero.sprite, 'attack').mockImplementation((_cell, done) => {
    done?.();
  });
  const drop = vi.spyOn(world.level, 'drop');
  new Pickaxe().execute(world.hero, Pickaxe.AC_MINE);
  expect(drop.mock.calls[0]?.[0]).toBeInstanceOf(DarkGold);
  expect(drop.mock.calls[0]?.[1]).toBe(HERO_CELL);
});

test('法杖套收进背包时里面的法杖开始充能；装不下时返回假', () => {
  const holster = new WandHolster();
  const wand = new WandOfBlink();
  holster.items.push(wand);
  const charge = vi.spyOn(wand, 'charge');
  expect(holster.collect(world.hero.belongings.backpack)).toBe(true);
  expect(charge).toHaveBeenCalledWith(world.hero);

  const { backpack } = world.hero.belongings;
  while (backpack.items.length < backpack.size) {
    backpack.items.push(new SeedPouch());
  }
  expect(new WandHolster().collect(backpack)).toBe(false);
});

test('认出过的卷轴和药水能列出来', () => {
  expect([Scroll.getKnown().size, Potion.getKnown().size]).toEqual([0, 0]);
  new ScrollOfIdentify().setKnown();
  new PotionOfHealing().setKnown();
  expect([...Scroll.getKnown()]).toEqual([ScrollOfIdentify]);
  expect([...Potion.getKnown()]).toEqual([PotionOfHealing]);
});

test('和羊说话，它叫一声', () => {
  const sheep = new Sheep();
  const yell = vi.spyOn(sheep, 'yell').mockImplementation(() => {});
  useRolls(world.view, [pick(1, 4)]);
  sheep.interact();
  expect(yell.mock.calls.map(([line]) => line())).toEqual(['Baa?']);
});
