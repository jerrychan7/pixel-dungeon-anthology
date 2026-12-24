// 覆盖：[ParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ParalyticGas.java#evolve,tileDesc)、[ConfusionGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ConfusionGas.java#evolve,tileDesc)、[ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#evolve,tileDesc,onDeath)、[Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#evolve)、[Web.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Web.java#evolve,seed,tileDesc)、[Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#evolve,tileDesc)、[Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#pos,restoreFromBundle,evolve,seed,transmute)、[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#TXT_WORTHY,TXT_UNWORTHY,TXT_REWARD,pos,restoreFromBundle,evolve,seed,sacrifice,tileDesc,DURATION,icon,toString,detach)、[Freezing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Freezing.java#affect)。
// 具体的气体放在一个文件里测，因为准备工作相同。预期值从 Java 推出来，不取实现里的常量。
// 1.9.2a 的改动见 [SacrificialFire.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#evolve)。期望值按官方安装包。

import type { SmallScene } from '@logic/testing/small-level';
import { Assets } from '@content/Assets';
import { Actor } from '@logic/actors/Actor';
import { Alchemy } from '@logic/actors/blobs/Alchemy';
import { Blob } from '@logic/actors/blobs/Blob';
import { ConfusionGas } from '@logic/actors/blobs/ConfusionGas';
import { Fire } from '@logic/actors/blobs/Fire';
import { Foliage } from '@logic/actors/blobs/Foliage';
import { Freezing } from '@logic/actors/blobs/Freezing';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { Regrowth } from '@logic/actors/blobs/Regrowth';
import { Marked, SacrificialFire } from '@logic/actors/blobs/SacrificialFire';
import { Goo } from '@logic/actors/mobs/Goo';
import { Shopkeeper } from '@logic/actors/mobs/npcs/Shopkeeper';
import { Rat } from '@logic/actors/mobs/Rat';
import { Statue } from '@logic/actors/mobs/Statue';
import { Yog } from '@logic/actors/mobs/Yog';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Web } from '@logic/actors/blobs/Web';
import { Buff } from '@logic/actors/buffs/Buff';
import { Frost } from '@logic/actors/buffs/Frost';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Roots } from '@logic/actors/buffs/Roots';
import { Shadows } from '@logic/actors/buffs/Shadows';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Dewdrop } from '@logic/items/Dewdrop';
import { Generator } from '@logic/items/Generator';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';
import { Journal } from '@logic/Journal';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { registerAll } from '@logic/register-all';
import { Terrain } from '@logic/levels/Terrain';
import { files } from '@logic/outside';
import { pick, useRolls } from '@logic/testing/rolls';
import { Dweller, eventsOf, HERO_POS, place, setScene } from '@logic/testing/small-level';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const CELL = 330;

let scene: SmallScene;

beforeEach(() => {
  vi.restoreAllMocks();
  scene = setScene();
});

function put<T extends Blob>(type: new () => T, amount: number, cell = CELL): T {
  const blob = Blob.seed(cell, amount, type);
  Actor.add(blob);
  return blob;
}

describe('麻痹气和眩晕气', () => {
  test.each<[new () => Blob, typeof Paralysis | typeof Vertigo]>([
    [ParalyticGas, Paralysis],
    [ConfusionGas, Vertigo],
  ])('%o 按扩散前的浓度起作用，补满而不累加', (gasClass, buffClass) => {
    const inside = place(new Dweller(), CELL);
    const near = place(new Dweller(), CELL + 1);
    const gas = put(gasClass, 1000);

    gas.act();
    expect(inside.buff(buffClass)?.cooldown()).toBe(10);
    // 刚扩散到的格子，下一回合才起作用。
    expect(gas.cur[CELL + 1]).toBeGreaterThan(0);
    expect(near.buff(buffClass)).toBeNull();

    gas.act();
    expect(inside.buff(buffClass)?.cooldown()).toBe(10);
    expect(near.buff(buffClass)?.cooldown()).toBe(10);
  });

  test('说明', () => {
    expect(new ParalyticGas().tileDesc()).toBe('A cloud of paralytic gas is swirling here.');
    expect(new ConfusionGas().tileDesc()).toBe('A cloud of confusion gas is swirling here.');
  });
});

describe('毒气', () => {
  test.each([
    // 深度 3：血量上限加 20，除以 40。
    [40, 19, 2],
    [40, 20, 1],
    [20, 0, 1],
    [100, 0, 3],
  ])('血量上限 %i、随机数 %i 时伤害是 %i，每个角色总取一次', (ht, roll, expected) => {
    const ch = place(new Dweller(), CELL);
    ch.HT = ht;
    const damage = vi.spyOn(ch, 'damage').mockImplementation(() => {});
    const gas = put(ToxicGas, 1000);
    const rolls = useRolls(scene.view, [pick(roll, 40)]);

    gas.act();
    expect(damage).toHaveBeenCalledExactlyOnceWith(expected, gas);
    expect(rolls.rest()).toEqual([]);
  });

  test('麻痹气不比它少时，只减总和，浓度不变，总和不大于 0 以后停住', () => {
    const toxic = put(ToxicGas, 100);
    const paralytic = put(ParalyticGas, 100);

    toxic.act();
    // 5 格各剩 19，总和 95，再减去旧的 100。
    expect(toxic.cur[CELL]).toBe(19);
    expect(toxic.volume).toBe(-5);
    expect(paralytic.cur[CELL]).toBe(100);
    expect(paralytic.volume).toBe(100);

    toxic.act();
    expect(toxic.cur[CELL]).toBe(19);
  });

  test('麻痹气比它少时，麻痹气真的被清掉', () => {
    const toxic = put(ToxicGas, 100);
    const paralytic = put(ParalyticGas, 99);

    toxic.act();
    expect(toxic.volume).toBe(95);
    expect(paralytic.cur[CELL]).toBe(0);
    expect(paralytic.volume).toBe(0);
  });

  test('毒死英雄时先判徽章，再记死因，最后写日志', () => {
    const order: string[] = [];
    vi.spyOn(Badges, 'validateDeathFromGas').mockImplementation(() => {
      order.push('badge');
    });
    vi.spyOn(Dungeon, 'fail').mockImplementation((text) => {
      order.push(text);
    });
    new ToxicGas().onDeath();
    expect(order).toEqual(['badge', 'Died from toxic gas on level 3']);
    expect(scene.log).toEqual([{ kind: 'negative', text: 'You died from a toxic gas..' }]);
  });

  test('说明', () => {
    expect(new ToxicGas().tileDesc()).toBe('A greenish cloud of toxic gas is swirling here.');
  });
});

describe('再生', () => {
  test('空地、灰烬一定变成高草，草地只在浓度大于 9 时变', () => {
    const { level } = scene;
    level.set(CELL, Terrain.GRASS);
    level.set(CELL + 1, Terrain.GRASS);
    level.set(CELL + 2, Terrain.EMPTY_DECO);
    level.set(CELL - 1, Terrain.EMBERS);
    level.set(CELL - LevelGrid.WIDTH, Terrain.PEDESTAL);
    const observe = vi.spyOn(Dungeon, 'observe').mockImplementation(() => {});
    GameScene.isOpen = true;
    const blob = put(Regrowth, 100);

    const events = eventsOf(scene.view, () => blob.act());

    expect(level.map[CELL]).toBe(Terrain.HIGH_GRASS);
    expect(level.map[CELL + 1]).toBe(Terrain.GRASS);
    expect(level.map[CELL - 1]).toBe(Terrain.HIGH_GRASS);
    expect(level.map[CELL + LevelGrid.WIDTH]).toBe(Terrain.HIGH_GRASS);
    expect(level.map[CELL - LevelGrid.WIDTH]).toBe(Terrain.PEDESTAL);
    // 气体还没有到这里。
    expect(level.map[CELL + 2]).toBe(Terrain.EMPTY_DECO);
    expect(observe).toHaveBeenCalledOnce();
    expect(events).toContainEqual({ kind: 'mapChanged', cell: CELL });
    expect(events).toContainEqual({
      kind: 'tileDiscovered',
      cell: CELL,
      oldTile: Terrain.GRASS,
    });
  });

  test.each([
    [9, Terrain.GRASS],
    [10, Terrain.HIGH_GRASS],
  ])('草地的浓度是 %i', (amount, expected) => {
    const { level } = scene;
    level.set(CELL, Terrain.GRASS);
    const blob = put(Regrowth, amount);
    // 四周都有，扩散后这一格才有剩。
    for (const near of LevelGrid.NEIGHBOURS4) {
      blob.seed(CELL + near, 9);
    }
    blob.act();
    expect(level.map[CELL]).toBe(expected);
  });

  test('缠住扩散后还有浓度的格子上的角色', () => {
    const near = place(new Dweller(), CELL + 1);
    const far = place(new Dweller(), CELL + 2);
    put(Regrowth, 100).act();
    expect(near.buff(Roots)?.cooldown()).toBe(1);
    expect(far.buff(Roots)).toBeNull();
  });

  test('没有剩余时什么也不做', () => {
    const observe = vi.spyOn(Dungeon, 'observe').mockImplementation(() => {});
    put(Regrowth, 5).act();
    expect(scene.level.map[CELL]).toBe(Terrain.EMPTY);
    expect(observe).not.toHaveBeenCalled();
  });
});

describe('蛛网', () => {
  test('放的时候取较大的，总和只加差额', () => {
    const web = put(Web, 5);
    web.seed(CELL, 3);
    expect([web.cur[CELL], web.volume]).toEqual([5, 5]);
    web.seed(CELL, 7);
    expect([web.cur[CELL], web.volume]).toEqual([7, 7]);
  });

  test('不扩散，每回合减一，减完还有才缠人', () => {
    const ch = place(new Dweller(), CELL);
    const web = put(Web, 2);
    web.act();
    expect([web.cur[CELL], web.cur[CELL + 1], web.volume]).toEqual([1, 0, 1]);
    expect(ch.buff(Roots)?.cooldown()).toBe(1);

    ch.buff(Roots)?.detach();
    web.act();
    expect([web.cur[CELL], web.volume]).toEqual([0, 0]);
    expect(ch.buff(Roots)).toBeNull();
  });

  test('说明', () => {
    expect(new Web().tileDesc()).toBe('Everything is covered with a thick web here.');
  });
});

describe('花园的光', () => {
  test('不扩散也不减少；灰烬变成草，但没有更新标志；通知整张地图变了', () => {
    const { level } = scene;
    vi.spyOn(Dungeon, 'observe').mockImplementation(() => {});
    level.set(CELL, Terrain.EMBERS);
    level.set(CELL + 1, Terrain.EMBERS);
    const add = vi.spyOn(Journal, 'add').mockImplementation(() => {});
    GameScene.isOpen = true;
    const light = put(Foliage, 1);

    const events = eventsOf(scene.view, () => light.act());

    expect([light.cur[CELL], light.cur[CELL + 1], light.volume]).toEqual([1, 0, 1]);
    expect(level.map[CELL]).toBe(Terrain.GRASS);
    expect(LevelGrid.flamable[CELL]).toBe(false);
    expect(level.map[CELL + 1]).toBe(Terrain.EMBERS);
    expect(events).toContainEqual({ kind: 'mapChanged' });
    expect(add).toHaveBeenCalledExactlyOnceWith('GARDEN');
  });

  test('看不见时不记进日志，没有变化时不通知地图', () => {
    Dungeon.visible.fill(false);
    const add = vi.spyOn(Journal, 'add').mockImplementation(() => {});
    GameScene.isOpen = true;
    const light = put(Foliage, 1);
    expect(eventsOf(scene.view, () => light.act())).toEqual([]);
    expect(add).not.toHaveBeenCalled();
  });

  test.each([
    [0, HERO_POS, true],
    [1, HERO_POS, false],
    [0, HERO_POS + 1, false],
  ])('看得见 %i 个敌人、光在 %i 时，英雄隐蔽是 %s', (enemies, cell, expected) => {
    vi.spyOn(Dungeon, 'observe').mockImplementation(() => {});
    vi.spyOn(Journal, 'add').mockImplementation(() => {});
    vi.spyOn(scene.hero, 'visibleEnemies').mockReturnValue(enemies);
    const prolong = vi.spyOn(Shadows.prototype, 'prolong');
    put(Foliage, 1, cell).act();
    expect(scene.hero.buff(Shadows) !== null).toBe(expected);
    expect(prolong).toHaveBeenCalledTimes(expected ? 1 : 0);
  });

  test('说明', () => {
    expect(new Foliage().tileDesc()).toBe(
      'Shafts of light pierce the gloom of the underground garden.',
    );
  });
});

describe('炼金锅', () => {
  test('浓度不变，看得见时记进日志，放到别处时清掉原来的', () => {
    const add = vi.spyOn(Journal, 'add').mockImplementation(() => {});
    const pot = put(Alchemy, 1);
    pot.act();
    pot.act();
    expect([pot.cur[CELL], pot.volume]).toEqual([1, 1]);
    expect(add).toHaveBeenCalledTimes(2);
    expect(add).toHaveBeenLastCalledWith('ALCHEMY');

    pot.seed(CELL + 5, 3);
    expect([pot.cur[CELL], pot.cur[CELL + 5], pot.volume]).toEqual([0, 3, 3]);

    Dungeon.visible[CELL + 5] = false;
    pot.act();
    expect(add).toHaveBeenCalledTimes(2);
  });

  test('读档以后找回格子', () => {
    vi.spyOn(Journal, 'add').mockImplementation(() => {});
    const bundle = files.newBundle();
    put(Alchemy, 1).storeInBundle(bundle);
    const pot = new Alchemy();
    pot.restoreFromBundle(bundle);
    pot.seed(CELL + 1, 1);
    expect(pot.cur[CELL]).toBe(0);
  });

  test('炼出来的东西放回锅里，动画从锅里开始', () => {
    const heap = scene.level.drop(new Dewdrop(), CELL);
    const result = new Dewdrop();
    const transmute = vi.spyOn(heap, 'transmute').mockReturnValue(result);
    const dropped = vi.fn<(from?: number) => void>();
    const drop = vi.spyOn(scene.level, 'drop').mockImplementation(() => {
      vi.spyOn(heap, 'dropped').mockImplementation(dropped);
      return heap;
    });
    Alchemy.transmute(CELL);
    expect(drop).toHaveBeenCalledExactlyOnceWith(result, CELL);
    expect(dropped).toHaveBeenCalledExactlyOnceWith(CELL);

    transmute.mockReturnValue(null);
    Alchemy.transmute(CELL);
    Alchemy.transmute(CELL + 1);
    expect(drop).toHaveBeenCalledOnce();
  });
});

describe('祭坛的火', () => {
  beforeEach(() => {
    vi.spyOn(Journal, 'add').mockImplementation(() => {});
  });

  test('给站在火上的角色标记，只在没有标记时有粒子和声音', () => {
    const ch = place(new Dweller(), CELL);
    const fire = put(SacrificialFire, 20);
    const first = eventsOf(scene.view, () => fire.act());
    expect(first).toEqual([
      {
        kind: 'particles',
        at: { char: ch.sprite.ref, part: 'area' },
        name: 'sacrificial',
        count: 20,
        interval: 0,
      },
      { kind: 'sound', name: Assets.SND_BURNING },
    ]);
    expect(ch.buff(Marked)?.cooldown()).toBe(5);
    expect([fire.cur[CELL], fire.volume]).toEqual([20, 20]);
    expect(vi.spyOn(Journal, 'add')).toHaveBeenCalledExactlyOnceWith('SACRIFICIAL_FIRE');

    expect(eventsOf(scene.view, () => fire.act())).toEqual([]);
  });

  test.each([true, false])('火上有角色时，别的怪都朝火走来（看得见=%s）', (visible) => {
    Dungeon.visible.fill(visible);
    const onFire = place(new Dweller(), CELL);
    const others = [place(new Dweller(), CELL + 5), place(new Dweller(), CELL + 9)];
    const own = vi.spyOn(onFire, 'beckon');
    const spies = others.map((mob) => vi.spyOn(mob, 'beckon'));
    put(SacrificialFire, 20).act();
    expect(own).not.toHaveBeenCalled();
    expect(spies.map((spy) => spy.mock.calls)).toEqual([[[CELL]], [[CELL]]]);
  });

  test('站在火上的是英雄时，全部怪都朝火走来', () => {
    Dungeon.hero.pos = CELL;
    Actor.occupyCell(Dungeon.hero);
    const mob = place(new Dweller(), CELL + 5);
    const spy = vi.spyOn(mob, 'beckon');
    put(SacrificialFire, 20).act();
    expect(spy.mock.calls).toEqual([[CELL]]);
  });

  test('睡着的怪和首领被引醒走过来，NPC、雕像和 Yog 不理会', () => {
    registerAll();
    // 雕像造出来时要抽一把武器。
    Generator.reset();
    place(new Dweller(), CELL);
    const rat = place(new Rat(), CELL + 5);
    const goo = place(new Goo(), CELL + 9);
    const shopkeeper = place(new Shopkeeper(), CELL + 100);
    const statue = place(new Statue(), CELL + 105);
    const yog = place(new Yog(), CELL + 110);
    const ignoring = [shopkeeper, statue, yog];
    const before = ignoring.map((mob) => [mob.state, mob.target]);
    expect(rat.state).toBe(rat.SLEEPEING);
    expect(goo.state).toBe(goo.SLEEPEING);

    put(SacrificialFire, 20).act();

    for (const mob of [rat, goo]) {
      expect(mob.state).toBe(mob.WANDERING);
      expect(mob.target).toBe(CELL);
    }
    expect(ignoring.map((mob) => [mob.state, mob.target])).toEqual(before);
  });

  test('火上没有角色时不召怪', () => {
    const mob = place(new Dweller(), CELL + 5);
    const spy = vi.spyOn(mob, 'beckon');
    put(SacrificialFire, 20).act();
    expect(spy).not.toHaveBeenCalled();
  });

  test('看不见时照样标记，没有别的', () => {
    Dungeon.visible.fill(false);
    const ch = place(new Dweller(), CELL);
    const fire = put(SacrificialFire, 20);
    expect(eventsOf(scene.view, () => fire.act())).toEqual([]);
    expect(ch.buff(Marked)).not.toBeNull();
    expect(vi.spyOn(Journal, 'add')).not.toHaveBeenCalled();
  });

  test('怪物的经验乘以 1 到 3，减到大于 0 时继续', () => {
    const ch = place(new Dweller(), CELL + 9);
    vi.spyOn(ch, 'exp').mockReturnValue(5);
    const fire = put(SacrificialFire, 16);
    const rolls = useRolls(scene.view, [pick(2, 3)]);
    expect(
      eventsOf(scene.view, () => {
        SacrificialFire.sacrifice(ch);
      }),
    ).toEqual([{ kind: 'wound', cell: CELL + 9 }]);
    expect(rolls.rest()).toEqual([]);
    expect([fire.cur[CELL], fire.volume]).toEqual([1, 1]);
    expect(scene.log).toEqual([{ kind: 'warning', text: '"Your sacrifice is worthy..." ' }]);
  });

  test('正好减到 0 时给灭绝卷轴', () => {
    const ch = place(new Dweller(), CELL + 9);
    vi.spyOn(ch, 'exp').mockReturnValue(5);
    const remove = vi.spyOn(Journal, 'remove').mockImplementation(() => {});
    const fire = put(SacrificialFire, 15);
    useRolls(scene.view, [pick(2, 3)]);
    const events = eventsOf(scene.view, () => {
      SacrificialFire.sacrifice(ch);
    });
    expect(fire.volume).toBe(0);
    expect(fire.cur[CELL]).toBe(0);
    expect(remove).toHaveBeenCalledExactlyOnceWith('SACRIFICIAL_FIRE');
    expect(events).toContainEqual({
      kind: 'rays',
      at: { cell: CELL, part: 'center' },
      count: 7,
      color: 0x66ffff,
      additive: true,
    });
    expect(scene.level.heaps.get(CELL)?.peek()).toBeInstanceOf(ScrollOfWipeOut);
    expect(scene.log).toEqual([
      { kind: 'warning', text: '"Your sacrifice is worthy and so you are!" ' },
    ]);
  });

  test('经验是 0 时也取随机数，什么也不减', () => {
    const ch = place(new Dweller(), CELL + 9);
    vi.spyOn(ch, 'exp').mockReturnValue(0);
    const fire = put(SacrificialFire, 15);
    const rolls = useRolls(scene.view, [pick(2, 3)]);
    SacrificialFire.sacrifice(ch);
    expect(rolls.rest()).toEqual([]);
    expect(fire.volume).toBe(15);
    expect(scene.log).toEqual([{ kind: 'warning', text: '"Your sacrifice is unworthy..." ' }]);
  });

  test('英雄按升级需要的经验算，不取随机数', () => {
    vi.spyOn(scene.hero, 'maxExp').mockReturnValue(10);
    const fire = put(SacrificialFire, 15);
    useRolls(scene.view, []);
    SacrificialFire.sacrifice(scene.hero);
    expect(fire.volume).toBe(5);
  });

  test('这一层没有火时只有伤口', () => {
    useRolls(scene.view, []);
    const ch = place(new Dweller(), CELL);
    expect(
      eventsOf(scene.view, () => {
        SacrificialFire.sacrifice(ch);
      }),
    ).toHaveLength(1);
    expect(scene.log).toEqual([]);
  });

  test('带着标记死掉才算献祭，到时间消失不算', () => {
    const sacrifice = vi.spyOn(SacrificialFire, 'sacrifice').mockImplementation(() => {});
    const ch = place(new Dweller(), CELL);
    Buff.affect(ch, Marked).detach();
    expect(sacrifice).not.toHaveBeenCalled();
    expect(ch.buff(Marked)).toBeNull();

    sacrifice.mockImplementation(() => {
      // 先献祭，再去掉。
      expect(ch.buff(Marked)).not.toBeNull();
    });
    Buff.affect(ch, Marked);
    ch.destroy();
    expect(sacrifice).toHaveBeenCalledExactlyOnceWith(ch);
    expect(ch.buff(Marked)).toBeNull();
  });

  test('读档以后找回格子', () => {
    const bundle = files.newBundle();
    put(SacrificialFire, 20).storeInBundle(bundle);
    const fire = new SacrificialFire();
    fire.restoreFromBundle(bundle);
    fire.seed(CELL + 1, 7);
    expect([fire.cur[CELL], fire.cur[CELL + 1], fire.volume]).toEqual([0, 7, 7]);
  });

  test('说明、图标和名字', () => {
    expect(new SacrificialFire().tileDesc()).toBe(
      'Sacrificial fire burns here. Every creature touched by this fire is marked as an offering for the spirits of the dungeon.',
    );
    const marked = new Marked();
    expect(marked.icon()).toBe(31);
    expect(marked.toString()).toBe('Marked for sacrifice');
  });
});

describe('冰冻一格', () => {
  test('有角色时取一个系数，灭火，冻物品，看得见时放雪花', () => {
    const ch = place(new Dweller(), CELL);
    const fire = put(Fire, 4);
    const heap = scene.level.drop(new Dewdrop(), CELL);
    const freeze = vi.spyOn(heap, 'freeze').mockImplementation(() => {});
    const rolls = useRolls(scene.view, [0.5]);

    let seen = false;
    const events = eventsOf(scene.view, () => {
      seen = Freezing.affect(CELL, fire);
    });

    expect(seen).toBe(true);
    expect(rolls.rest()).toEqual([]);
    expect(ch.buff(Frost)?.cooldown()).toBeCloseTo(6.25);
    expect(fire.cur[CELL]).toBe(0);
    expect(freeze).toHaveBeenCalledOnce();
    expect(events).toContainEqual({
      kind: 'particles',
      at: { cell: CELL, part: 'area' },
      name: 'snow',
      count: 6,
      interval: 0.2,
    });
  });

  test('空的格子不取随机数，没有火也可以，看不见时返回假', () => {
    Dungeon.visible[CELL] = false;
    useRolls(scene.view, []);
    expect(
      eventsOf(scene.view, () => {
        expect(Freezing.affect(CELL, null)).toBe(false);
      }),
    ).toEqual([]);
  });
});
