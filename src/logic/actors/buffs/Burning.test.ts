// 覆盖：[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#TXT_BURNS_UP,TXT_BURNED_TO_DEATH,DURATION,left,LEFT,storeInBundle,restoreFromBundle,act,reignite,icon,toString,duration,onDeath)、[Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#DURATION,attachTo,detach,icon,toString,duration)。
// 1.9.2a 的改动见 [Burning.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act)。期望值按官方安装包。

import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { Item } from '@logic/items/Item';
import { BuffIcon } from '@content/BuffIcon';
import { Fire } from '@logic/actors/blobs/Fire';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Frost } from '@logic/actors/buffs/Frost';
import { Light } from '@logic/actors/buffs/Light';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Char } from '@logic/actors/Char';
import { CharSprite } from '@logic/actors/CharSprite';
import { Hero } from '@logic/actors/hero/Hero';
import { Thief } from '@logic/actors/mobs/Thief';
import { Badges } from '@logic/Badges';
import { fillClasses } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { ChargrilledMeat } from '@logic/items/food/ChargrilledMeat';
import { FrozenCarpaccio } from '@logic/items/food/FrozenCarpaccio';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { Resistance, RingOfElements } from '@logic/items/rings/RingOfElements';
import { Ring } from '@logic/items/rings/Ring';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { itemsRings } from '@logic/register/items-rings';
import { itemsScrolls } from '@logic/register/items-scrolls';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';
import { writableGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { fillCharClasses, OpenLevel } from '@logic/testing/actors';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { Bundle } from '@platform/Bundle';

class Target extends Char {
  constructor() {
    super();
    this.pos = 100;
    this.HP = 100;
    this.HT = 100;
    this.spriteOrNull = new CharSprite(this);
  }
}

let view: FakeView;
let messages: string[] = [];

beforeEach(() => {
  vi.restoreAllMocks();
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  fillCharClasses();
  itemsRings.register();
  Ring.initGems();
  itemsScrolls.register();
  Scroll.initLabels();
  Dungeon.level = new OpenLevel();
  const hero = new Hero();
  hero.pos = 200;
  hero.HP = 100;
  hero.HT = 100;
  hero.spriteOrNull = new CharSprite(hero);
  Dungeon.hero = hero;
  messages = [];
  GLog.update.removeAll();
  GLog.update.add({
    onSignal: ({ text }) => {
      messages.push(text);
    },
  });
});

function ignite(ch: Char): Burning {
  const burning = Buff.affect(ch, Burning);
  burning.reignite(ch);
  return burning;
}

// 背包收不下时返回 false 的东西，和随机取到的物品。
function pick(item: Item): void {
  item.collect(Dungeon.hero.belongings.backpack);
  vi.spyOn(Dungeon.hero.belongings, 'randomUnequipped').mockReturnValue(item);
}

describe('燃烧', () => {
  test('每个回合受 1 到 4 点伤害，最多烧八个回合', () => {
    const ch = new Target();
    const burning = ignite(ch);
    const int = vi.spyOn(Random, 'Int').mockReturnValue(4);
    vi.spyOn(Random, 'Float').mockReturnValue(0);
    for (let turn = 1; turn <= 7; turn += 1) {
      expect(burning.act()).toBe(true);
      expect(ch.buff(Burning)).toBe(burning);
      expect(burning.cooldown()).toBe(turn);
    }
    expect(int).toHaveBeenCalledWith(1, 5);
    burning.act();
    expect(ch.buff(Burning)).toBeNull();
    expect(ch.HP).toBe(68);
  });

  test('没有 reignite 时只烧一次，而且不取熄灭的随机数', () => {
    const ch = new Target();
    const burning = Buff.affect(ch, Burning);
    const float = vi.spyOn(Random, 'Float');
    burning.act();
    expect(ch.buff(Burning)).toBeNull();
    expect(float).not.toHaveBeenCalled();
  });

  test('血量比例越低越容易熄灭，正好相等不熄', () => {
    const ch = new Target();
    const burning = ignite(ch);
    vi.spyOn(Random, 'Int').mockReturnValue(1);
    const float = vi.spyOn(Random, 'Float');
    ch.HP = 51;
    float.mockReturnValue(2.5 / 3);
    burning.act();
    expect(ch.buff(Burning)).toBe(burning);
    burning.act();
    expect(ch.buff(Burning)).toBeNull();
  });

  test('站在水里熄灭，飞着不熄', () => {
    const ch = new Target();
    vi.spyOn(Random, 'Float').mockReturnValue(0);
    writableGrid.water[100] = true;
    ch.flying = true;
    const burning = ignite(ch);
    burning.act();
    expect(ch.buff(Burning)).toBe(burning);
    ch.flying = false;
    burning.act();
    expect(ch.buff(Burning)).toBeNull();
  });

  test('脚下能烧就放火', () => {
    const ch = new Target();
    const burning = ignite(ch);
    burning.act();
    expect(Dungeon.level.blobOf(Fire)).toBeNull();
    writableGrid.flamable[100] = true;
    burning.act();
    expect(Dungeon.level.blobOf(Fire)?.cur[100]).toBe(4);
  });

  test('目标烧死以后，剩下的步骤照样做完', () => {
    const ch = new Target();
    ch.HP = 1;
    writableGrid.flamable[100] = true;
    const burning = ignite(ch);
    expect(burning.act()).toBe(true);
    expect(ch.isAlive()).toBe(false);
    expect(ch.buffs().size).toBe(0);
    expect(Dungeon.level.blobOf(Fire)?.cur[100]).toBe(4);
  });

  test('目标已经死了就不再受伤', () => {
    const ch = new Target();
    const burning = ignite(ch);
    ch.HP = 0;
    const damage = vi.spyOn(ch, 'damage');
    burning.act();
    expect(damage).not.toHaveBeenCalled();
    expect(ch.buff(Burning)).toBeNull();
  });

  test('英雄得到略长于一个回合的照明', () => {
    ignite(Dungeon.hero).act();
    expect(Dungeon.hero.buff(Light)?.cooldown()).toBe(1.01);
  });

  test('英雄背包里的卷轴烧掉', () => {
    const { hero } = Dungeon;
    const scroll = new ScrollOfIdentify();
    pick(scroll);
    ignite(hero).act();
    expect(hero.belongings.backpack.items).not.toContain(scroll);
    expect(messages).toEqual(['You catch fire!', `${scroll.toString()} burns up!`]);
    expect(view.events).toContainEqual({ kind: 'sound', name: 'snd_burning.mp3' });
  });

  test.each([
    [0.49, false],
    [0.5, true],
  ])('灭绝卷轴有一半机会烧掉：随机数 %f 时还在=%s', (roll, kept) => {
    const { hero } = Dungeon;
    const scroll = new ScrollOfWipeOut();
    pick(scroll);
    // 没有 reignite，熄灭不取随机数，这一次就是挑中灭绝卷轴时取的。
    const float = vi.spyOn(Random, 'Float').mockReturnValue(roll);
    Buff.affect(hero, Burning).act();
    expect(float.mock.calls).toEqual([[]]);
    expect(hero.belongings.backpack.items.includes(scroll)).toBe(kept);
  });

  test('挑到别的东西时，不为灭绝卷轴取随机数', () => {
    const { hero } = Dungeon;
    const float = vi.spyOn(Random, 'Float');
    for (const item of [new ScrollOfIdentify(), new MysteryMeat()]) {
      pick(item);
      Buff.affect(hero, Burning).act();
    }
    expect(float).not.toHaveBeenCalled();
  });

  test('神秘的肉烤熟，背包放不下就掉在脚下', () => {
    const { hero } = Dungeon;
    pick(new MysteryMeat());
    const burning = ignite(hero);
    burning.act();
    const cooked = hero.belongings.backpack.items.filter((item) => item instanceof ChargrilledMeat);
    expect(cooked).toHaveLength(1);
    expect(messages).toHaveLength(2);

    pick(new MysteryMeat());
    vi.spyOn(ChargrilledMeat.prototype, 'collect').mockReturnValue(false);
    burning.act();
    expect(Dungeon.level.heaps.get(200)?.peek()).toBeInstanceOf(ChargrilledMeat);
  });

  test('小偷偷到的卷轴烧掉', () => {
    fillClasses({ RingOfHaggler });
    const thief = new Thief();
    thief.pos = 100;
    thief.HP = 20;
    thief.spriteOrNull = new CharSprite(thief);
    thief.item = new ScrollOfIdentify();
    ignite(thief).act();
    expect(thief.item).toBeNull();
    expect(view.events).toContainEqual(expect.objectContaining({ count: 6 }));
  });

  test('元素戒指缩短时长', () => {
    const ch = new Target();
    expect(Burning.duration(ch)).toBe(8);
    expect(Frost.duration(ch)).toBe(5);
    const buff = vi.spyOn(ch, 'buff');
    buff.mockImplementation((c) => {
      expect(c).toBe(Resistance);
      return null;
    });
    Burning.duration(ch);
    Frost.duration(ch);
    expect(buff).toHaveBeenCalledTimes(2);
    buff.mockRestore();
    const ring = new Resistance(new RingOfElements());
    ring.level = 1;
    ring.attachTo(ch);
    expect(Burning.duration(ch)).toBe(8 * ring.durationFactor());
    expect(Burning.duration(ch)).toBeLessThan(8);
  });

  test('烧死英雄时记徽章、死因和日志', () => {
    const badge = vi.spyOn(Badges, 'validateDeathFromFire').mockImplementation(() => {});
    const fail = vi.spyOn(Dungeon, 'fail').mockImplementation(() => {});
    Dungeon.depth = 4;
    new Burning().onDeath();
    expect(badge).toHaveBeenCalledTimes(1);
    expect(fail).toHaveBeenCalledWith('Burned to death on level 4');
    expect(messages).toEqual(['You burned to death...']);
  });

  test('存下剩余的时长', () => {
    const ch = new Target();
    const burning = ignite(ch);
    const bundle = new Bundle();
    burning.storeInBundle(bundle);
    expect(bundle.getFloat('left')).toBe(8);
    const restored = new Burning();
    restored.restoreFromBundle(bundle);
    const again = new Bundle();
    restored.storeInBundle(again);
    expect(again.getFloat('left')).toBe(8);
  });

  test('图标和名字', () => {
    expect(new Burning().icon()).toBe(BuffIcon.FIRE);
    expect(new Burning().toString()).toBe('Burning');
    expect(new Frost().icon()).toBe(BuffIcon.FROST);
    expect(new Frost().toString()).toBe('Frozen');
  });
});

describe('冰冻', () => {
  test('不能行动，去掉燃烧；去掉时恢复，还麻痹着就不恢复', () => {
    const ch = new Target();
    ignite(ch);
    Buff.affect(ch, Frost, 5);
    expect(ch.paralysed).toBe(true);
    expect(ch.buff(Burning)).toBeNull();
    Buff.affect(ch, Paralysis, 5);
    Buff.detach(ch, Frost);
    expect(ch.paralysed).toBe(true);
    Buff.detach(ch, Paralysis);
    expect(ch.paralysed).toBe(false);
  });

  test('只有冰冻时，去掉以后恢复行动', () => {
    const ch = new Target();
    Buff.affect(ch, Frost, 5);
    Buff.detach(ch, Frost);
    expect(ch.paralysed).toBe(false);
  });

  test('免疫时什么也不改', () => {
    const ch = new Target();
    ignite(ch);
    vi.spyOn(ch, 'immunities').mockReturnValue(new Set([Frost]));
    expect(new Frost().attachTo(ch)).toBe(false);
    expect(ch.paralysed).toBe(false);
    expect(ch.buff(Burning)).not.toBeNull();
  });

  test('add 什么也不做的目标，照样不能行动', () => {
    const ch = new Target();
    vi.spyOn(ch, 'add').mockImplementation(() => {});
    expect(new Frost().attachTo(ch)).toBe(true);
    expect(ch.paralysed).toBe(true);
    expect(ch.buffs().size).toBe(0);
  });

  test('英雄的神秘的肉冻成肉片，背包放不下就掉在脚下', () => {
    const { hero } = Dungeon;
    pick(new MysteryMeat());
    Buff.affect(hero, Frost, 5);
    const { items } = hero.belongings.backpack;
    expect(items.filter((item) => item instanceof FrozenCarpaccio)).toHaveLength(1);
    expect(items.filter((item) => item.constructor === MysteryMeat)).toHaveLength(0);

    Buff.detach(hero, Frost);
    pick(new MysteryMeat());
    vi.spyOn(FrozenCarpaccio.prototype, 'collect').mockReturnValue(false);
    Buff.affect(hero, Frost, 5);
    expect(Dungeon.level.heaps.get(200)?.peek()).toBeInstanceOf(FrozenCarpaccio);
  });
});
