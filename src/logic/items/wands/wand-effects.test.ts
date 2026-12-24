// 覆盖：[WandOfAmok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAmok.java#onZap)、[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap)、[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#onZap,appear)、[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#onZap,distance,fx)、[WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap)、[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap,act,damage)、[WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#onZap,hit,fx)、[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#onZap)、[WandOfPoison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfPoison.java#onZap)、[WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap,transport)、[WandOfRegrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfRegrowth.java#onZap)、[WandOfSlowness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#onZap)、[WandOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfTeleportation.java#onZap)。
// 1.9.2a 的部分对照 [WandOfSlowness.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#onZap)、[WandOfFlock.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap,destroy)。

import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { ItemScene } from '@logic/testing/item-scene';
import { Actor } from '@logic/actors/Actor';
import { Fire } from '@logic/actors/blobs/Fire';
import { Regrowth } from '@logic/actors/blobs/Regrowth';
import { Amok } from '@logic/actors/buffs/Amok';
import { Burning } from '@logic/actors/buffs/Burning';
import { Poison } from '@logic/actors/buffs/Poison';
import { Dungeon } from '@logic/Dungeon';
import { Slow } from '@logic/actors/buffs/Slow';
import { WandOfAmok } from '@logic/items/wands/WandOfAmok';
import { RingOfElements } from '@logic/items/rings/RingOfElements';
import { WandOfAvalanche } from '@logic/items/wands/WandOfAvalanche';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { WandOfDisintegration } from '@logic/items/wands/WandOfDisintegration';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { Sheep, WandOfFlock } from '@logic/items/wands/WandOfFlock';
import { WandOfLightning } from '@logic/items/wands/WandOfLightning';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { WandOfPoison } from '@logic/items/wands/WandOfPoison';
import { WandOfReach } from '@logic/items/wands/WandOfReach';
import { WandOfRegrowth } from '@logic/items/wands/WandOfRegrowth';
import { WandOfSlowness } from '@logic/items/wands/WandOfSlowness';
import { WandOfTeleportation } from '@logic/items/wands/WandOfTeleportation';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { putMob, TestMob } from '@logic/testing/item-scene';
import { aim, openMagicScene, zap } from '@logic/testing/magic-scene';

const W = LevelGrid.WIDTH;

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
});

const mob = (offset: number, HT = 100): TestMob =>
  putMob(new TestMob('dummy', HT), scene.center + offset);

const texts = (): string[] => scene.logs.map((log) => log.text);

const sheep = (): Sheep[] => [...scene.level.mobs].filter((m) => m instanceof Sheep);

describe('打到角色的法杖', () => {
  test('魔弹：伤害 1 到 5，来源是法杖自己', () => {
    const target = mob(3);
    const wand = new WandOfMagicMissile();
    zap(scene, wand, target.pos);
    expect(target.hits).toHaveLength(1);
    expect(target.hits[0]?.source).toBe(wand);
    expect(target.hits[0]?.damage).toBeGreaterThanOrEqual(1);
    expect(target.hits[0]?.damage).toBeLessThan(6);
  });

  test('弹道停在第一个角色上', () => {
    const near = mob(2);
    const far = mob(4);
    zap(scene, new WandOfMagicMissile(), far.pos);
    expect([near.hits.length, far.hits.length]).toEqual([1, 0]);
  });

  test('火焰：路上可燃的和落点起火，目标受伤并燃烧', () => {
    const target = mob(3);
    writableGrid.flamable[scene.center + 1] = true;
    zap(scene, new WandOfFirebolt(), target.pos);
    const fire = scene.level.blobs.get(Fire);
    expect(fire?.cur[scene.center + 1]).toBe(1);
    expect(fire?.cur[scene.center + 2]).toBe(0);
    expect(fire?.cur[target.pos]).toBe(1);
    expect(target.buff(Burning)).not.toBeNull();
    expect(target.hits[0]?.damage).toBeLessThan(8);
  });

  test('中毒', () => {
    const target = mob(3);
    zap(scene, new WandOfPoison(), target.pos);
    expect(target.buff(Poison)).not.toBeNull();
  });

  test.each([
    ['没有元素戒指', null, 5],
    ['元素戒指 +2', 2, 3.75],
  ])('减速：时长是（强度 + 4）乘折扣，%s', (_name, level, turns) => {
    const target = mob(3);
    if (level !== null) {
      new RingOfElements().upgradeBy(level).activate(target);
    }
    const wand = new WandOfSlowness();
    wand.upgrade();
    zap(scene, wand, target.pos);
    expect(target.buff(Slow)?.cooldown()).toBeCloseTo(turns);
  });

  test('狂乱：3 加强度', () => {
    const target = mob(3);
    zap(scene, new WandOfAmok(), target.pos);
    expect(target.buff(Amok)?.cooldown()).toBe(3);
  });

  test.each([WandOfPoison, WandOfSlowness, WandOfAmok, WandOfTeleportation])(
    '%o 打在空地上只说什么也没发生，照样扣充能',
    (WandClass) => {
      const wand = new WandClass();
      zap(scene, wand, scene.center + 3);
      expect(texts()).toContain('nothing happened');
      expect(wand.curCharges).toBe(wand.maxCharges - 1);
    },
  );
});

describe('闪电', () => {
  test('传给旁边的角色，伤害在交还之前就算完', () => {
    const first = mob(3);
    const second = mob(4);
    aim(scene, new WandOfLightning(), first.pos);
    expect(first.hits).toHaveLength(1);
    expect(second.hits).toHaveLength(1);
    const damage = first.hits[0]?.damage ?? 0;
    expect(damage).toBeGreaterThanOrEqual(5);
    expect(damage).toBeLessThan(10);
    expect(second.hits[0]?.damage).toBeLessThan(damage);
    expect(scene.view.events).toContainEqual(
      expect.objectContaining({
        kind: 'lightning',
        cells: [scene.center, first.pos, second.pos],
      }),
    );
  });

  test('站在水里加倍', () => {
    const target = mob(3);
    writableGrid.water[target.pos] = true;
    aim(scene, new WandOfLightning(), target.pos);
    expect(target.hits[0]?.damage).toBeGreaterThanOrEqual(10);
  });
});

describe('解离射线', () => {
  test('穿过路上的角色，射程是法杖等级加 4，当场生效', () => {
    const near = mob(1);
    const edge = mob(3);
    const out = mob(4);
    const wand = new WandOfDisintegration();
    aim(scene, wand, scene.center + 6);
    expect([near.hits.length, edge.hits.length, out.hits.length]).toEqual([1, 1, 0]);
    expect(wand.curCharges).toBe(1);
  });

  test('打碎挡在路上的门', () => {
    scene.level.set(scene.center + 2, Terrain.DOOR);
    zap(scene, new WandOfDisintegration(), scene.center + 6);
    expect(scene.level.map[scene.center + 2]).toBe(Terrain.EMBERS);
  });

  test('铲掉高草', () => {
    scene.level.set(scene.center + 2, Terrain.HIGH_GRASS);
    zap(scene, new WandOfDisintegration(), scene.center + 6);
    expect(scene.level.map[scene.center + 2]).toBe(Terrain.GRASS);
  });
});

describe('闪现', () => {
  test('没有挡住时走强度加 3 格', () => {
    zap(scene, new WandOfBlink(), scene.center + 8);
    expect(scene.hero.pos).toBe(scene.center + 3);
  });

  test('墙挡住时停在墙前', () => {
    scene.level.set(scene.center + 3, Terrain.WALL);
    zap(scene, new WandOfBlink(), scene.center + 8);
    expect(scene.hero.pos).toBe(scene.center + 2);
  });

  test('弹道停在角色身上时，落在它前面一格', () => {
    const target = mob(3);
    zap(scene, new WandOfBlink(), target.pos);
    expect(scene.hero.pos).toBe(scene.center + 2);
  });
});

describe('传送', () => {
  test('把目标送到随机的格子', () => {
    const target = mob(3);
    scene.level.respawnCells.push(-1, scene.center + 5 * W);
    zap(scene, new WandOfTeleportation(), target.pos);
    expect(target.pos).toBe(scene.center + 5 * W);
    expect(scene.level.respawnCalls).toBe(2);
  });

  test('找不到格子时最多试 11 次', () => {
    const target = mob(3);
    zap(scene, new WandOfTeleportation(), target.pos);
    expect(scene.level.respawnCalls).toBe(11);
    expect(target.pos).toBe(scene.center + 3);
  });
});

describe('雪崩', () => {
  test('落点周围的角色受伤，范围外的不受伤', () => {
    scene.level.set(scene.center + 7, Terrain.WALL);
    const inside = mob(5);
    const outside = mob(3);
    zap(scene, new WandOfAvalanche(), scene.center + 6);
    expect(inside.hits).toHaveLength(1);
    expect(outside.hits).toHaveLength(0);
    expect(scene.view.events.filter((e) => e.kind === 'shake')).toHaveLength(1);
  });
});

describe('羊群', () => {
  test('放出（强度 + 5）除以 2 只羊；羊打不死，第二次行动时消失', () => {
    scene.level.set(scene.center + 5, Terrain.WALL);
    zap(scene, new WandOfFlock(), scene.center + 4);
    expect(sheep().map((s) => s.pos)).toEqual([scene.center + 4, scene.center + 3 - W]);
    const one = sheep()[0];
    if (one === undefined) {
      throw new Error('没有羊。');
    }
    expect(one.lifespan).toBe(4);
    expect(one.losBlocking).toBe(true);
    one.damage(100, scene.hero);
    expect(one.isAlive()).toBe(true);
    one.act();
    expect(Actor.findChar(one.pos)).toBe(one);
    const observe = vi.spyOn(Dungeon, 'observe');
    one.act();
    expect(sheep()).toHaveLength(1);
    expect(observe).toHaveBeenCalledTimes(1);
  });

  test('羊背后的格子看不见，这只羊消失以后又看得见', () => {
    // 羊停在墙前一格，墙就是它背后的格子。
    const behind = scene.center + 5;
    scene.level.set(behind, Terrain.WALL);
    Dungeon.observe();
    expect(Dungeon.visible[behind]).toBe(true);

    zap(scene, new WandOfFlock(), scene.center + 4);
    const one = sheep().find((s) => s.pos === scene.center + 4);
    expect(one).toBeDefined();
    expect(Dungeon.visible[behind]).toBe(false);

    // 第一次行动定下存在时间，第二次消失。别的羊还在，看的是这一只消失时重新观察的结果。
    one?.act();
    one?.act();
    expect(sheep()).not.toContain(one);
    expect(Dungeon.visible[behind]).toBe(true);
  });

  test('羊放完以后重新看一遍', () => {
    const observe = vi.spyOn(Dungeon, 'observe');
    zap(scene, new WandOfFlock(), scene.center + 4);
    expect(observe).toHaveBeenCalled();
  });

  test('目标处有角色时，羊围在它前面一格的周围', () => {
    const target = mob(4);
    zap(scene, new WandOfFlock(), target.pos);
    expect(sheep().map((s) => s.pos)).toContain(scene.center + 3);
  });
});

describe('隔空取物', () => {
  test('两边都滑到以后和角色换位置', () => {
    const target = mob(3);
    zap(scene, new WandOfReach(), target.pos);
    expect([scene.hero.pos, target.pos]).toEqual([scene.center + 3, scene.center]);
    expect(scene.view.events.filter((e) => e.kind === 'slide')).toHaveLength(2);
  });

  test('打开着的门关上', () => {
    scene.level.set(scene.center + 1, Terrain.OPEN_DOOR);
    zap(scene, new WandOfReach(), scene.center + 3);
    expect(scene.level.map[scene.center + 1]).toBe(Terrain.DOOR);
  });
});

describe('再生', () => {
  test('路上的空地长草，落点放再生气体', () => {
    scene.level.set(scene.center + 4, Terrain.WALL);
    zap(scene, new WandOfRegrowth(), scene.center + 3);
    expect(scene.level.map[scene.center + 1]).toBe(Terrain.GRASS);
    expect(scene.level.map[scene.center + 2]).toBe(Terrain.GRASS);
    expect(scene.level.blobs.get(Regrowth)?.cur[scene.center + 3]).toBe(40);
  });
});
