// 覆盖：[ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#TXT_LAYOUT,doRead,discover)、[ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#NIMAGES,doRead)、[ScrollOfRecharging.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRecharging.java#doRead,charge)、[ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#TXT_TELEPORTED,TXT_NO_TELEPORT,doRead,teleportHero)。
// 1.9.2a 的改动见 [ScrollOfMirrorImage.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead,Mirroring,effect)。期望值按官方安装包。

import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { ItemScene } from '@logic/testing/item-scene';
import { Assets } from '@content/Assets';
import { Actor } from '@logic/actors/Actor';
import { present } from '@shared/at';
import { eventsOf } from '@logic/testing/small-level';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { Dungeon } from '@logic/Dungeon';
import { ScrollOfMagicMapping } from '@logic/items/scrolls/ScrollOfMagicMapping';
import { Mirroring, ScrollOfMirrorImage } from '@logic/items/scrolls/ScrollOfMirrorImage';
import { ScrollOfRecharging } from '@logic/items/scrolls/ScrollOfRecharging';
import { ScrollOfTeleportation } from '@logic/items/scrolls/ScrollOfTeleportation';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { openItemScene, putMob, sounds, TestMob, use } from '@logic/testing/item-scene';

let scene: ItemScene;

beforeEach(() => {
  scene = openItemScene();
});

describe('魔法地图卷轴', () => {
  test('显露隐藏的门和陷阱，看得见的才有动画；探不到的格子不变', () => {
    const { level, center, view } = scene;
    const seen = center + 2;
    const unseen = center + 4;
    const unreachable = center + 6;
    level.set(seen, Terrain.SECRET_FIRE_TRAP);
    level.set(unseen, Terrain.SECRET_DOOR);
    level.set(unreachable, Terrain.SECRET_FIRE_TRAP);
    writableGrid.discoverable[unreachable] = false;
    Dungeon.visible[unseen] = false;
    view.events.length = 0;

    const scroll = new ScrollOfMagicMapping();
    use(scene.hero, scroll, 'READ');

    expect(level.map[seen]).toBe(Terrain.FIRE_TRAP);
    expect(level.map[unseen]).toBe(Terrain.DOOR);
    expect(level.map[unreachable]).toBe(Terrain.SECRET_FIRE_TRAP);
    expect(LevelGrid.secret[seen]).toBe(false);
    expect(level.mapped[center + 1]).toBe(true);
    expect(level.mapped[0]).toBe(true);
    expect(level.mapped[LevelGrid.LENGTH - 1]).toBe(true);
    expect(level.mapped[unreachable]).toBe(false);

    expect(view.events.filter((event) => event.kind === 'mapChanged')).toEqual([
      { kind: 'mapChanged', cell: seen },
      { kind: 'mapChanged', cell: unseen },
    ]);
    expect(view.events.filter((event) => event.kind === 'tileDiscovered')).toEqual([
      { kind: 'tileDiscovered', cell: seen, oldTile: Terrain.SECRET_FIRE_TRAP },
    ]);
    expect(view.events.filter((event) => event.kind === 'particles')).toEqual([
      {
        kind: 'particles',
        at: { cell: seen, part: 'area' },
        name: 'discover',
        count: 4,
        interval: 0.1,
      },
    ]);
    expect(view.events.some((event) => event.kind === 'observed')).toBe(true);
    expect(view.events).toContainEqual({
      kind: 'spellIcon',
      char: scene.hero.sprite.ref,
      icon: 'map',
    });
    expect(sounds(view.events)).toEqual([Assets.SND_SECRET, Assets.SND_READ]);
    expect(scene.logs.map((log) => log.text)).toEqual(['You are now aware of the level layout.']);
    expect(scroll.isKnown()).toBe(true);
    expect(view.events.at(-1)).toMatchObject({ kind: 'act', pose: 'read' });
  });

  test('没有看见东西显露时，没有发现的声音', () => {
    use(scene.hero, new ScrollOfMagicMapping(), 'READ');
    expect(sounds(scene.view.events)).toEqual([Assets.SND_READ]);
  });
});

describe('镜像卷轴', () => {
  function images(): MirrorImage[] {
    return [...scene.level.mobs].filter((mob) => mob instanceof MirrorImage);
  }

  test('在周围造三个，格子不重复', () => {
    const scroll = new ScrollOfMirrorImage();
    use(scene.hero, scroll, 'READ');

    const cells = images().map((image) => image.pos);
    expect(new Set(cells).size).toBe(3);
    expect(cells.every((cell) => LevelGrid.adjacent(cell, scene.center))).toBe(true);
    expect(scroll.isKnown()).toBe(true);
    expect(sounds(scene.view.events).at(-1)).toBe(Assets.SND_READ);
    expect(scene.view.events.at(-1)).toMatchObject({ kind: 'act', pose: 'read' });
  });

  test('镜像先放到格子上再走过去，全透明、朝向同英雄，读的时候不放传送的声音', () => {
    const order: string[] = [];
    vi.spyOn(MirrorImage.prototype, 'move').mockImplementation(function (
      this: MirrorImage,
      cell: number,
    ) {
      order.push(scene.view.events.at(-1)?.kind ?? '');
      this.pos = cell;
    });
    use(scene.hero, new ScrollOfMirrorImage(), 'READ');

    expect(order).toEqual(['place', 'place', 'place']);
    const { events } = scene.view;
    expect(events.filter((event) => event.kind === 'place')).toEqual(
      images().map((image) => ({ kind: 'place', char: image.sprite.ref, cell: image.pos })),
    );
    expect(events.filter((event) => event.kind === 'mirror')).toEqual(
      images().map((image) => ({
        kind: 'mirror',
        char: image.sprite.ref,
        of: scene.hero.sprite.ref,
      })),
    );
    expect(sounds(events)).toEqual([Assets.SND_READ]);
    expect(events.filter((event) => event.kind === 'slide')).toEqual([]);
  });

  test('镜像排在英雄前面，一个一个从英雄脚下滑出来，带光点和传送的声音', () => {
    use(scene.hero, new ScrollOfMirrorImage(), 'READ');
    const mirrorings = [...Actor.all()].filter((actor) => actor instanceof Mirroring);
    expect(mirrorings).toHaveLength(3);
    for (const actor of mirrorings) {
      expect(actor['time']).toBe(Actor['now'] - 1);
    }

    const [first] = images();
    const image = present(first, '第一个镜像');
    const events = eventsOf(scene.view, () => {
      expect(present(mirrorings[0], '第一个动画').act()).toBe(false);
    });
    expect(events).toEqual([
      {
        kind: 'particles',
        at: { char: image.sprite.ref, part: 'area' },
        name: 'light',
        count: 3,
        interval: 0.2,
      },
      { kind: 'sound', name: Assets.SND_TELEPORT },
      {
        kind: 'slide',
        char: image.sprite.ref,
        from: scene.center,
        to: image.pos,
        seconds: 0.15,
        fadesIn: true,
        wait: expect.any(Number) as unknown,
      },
    ]);
  });

  test('按下标取格子、按下标去掉', () => {
    const index = vi.spyOn(Random, 'index').mockReturnValue(1);
    use(scene.hero, new ScrollOfMirrorImage(), 'READ');
    index.mockRestore();
    // 候选依次是右、左、下、上……，每次取第二个。
    const { WIDTH } = LevelGrid;
    expect(images().map((image) => image.pos - scene.center)).toEqual([-1, WIDTH, -WIDTH]);
  });

  test('每个先取格子，再掷伤害', () => {
    const order: string[] = [];
    const index = vi.spyOn(Random, 'index').mockImplementation(() => {
      order.push('格子');
      return 0;
    });
    vi.spyOn(scene.hero, 'damageRoll').mockImplementation(() => {
      order.push('伤害');
      return 1;
    });
    use(scene.hero, new ScrollOfMirrorImage(), 'READ');
    index.mockRestore();
    expect(order).toEqual(['格子', '伤害', '格子', '伤害', '格子', '伤害']);
  });

  test('有角色的、不能走的格子不用；能避开的格子可以用', () => {
    const { center, level } = scene;
    const { NEIGHBOURS8 } = LevelGrid;
    putMob(new TestMob(), center + 1);
    for (const offset of NEIGHBOURS8.slice(1, 7)) {
      level.set(center + offset, Terrain.WALL);
    }
    // 井不能走，属于「避开」，踩上去也没有陷阱那样的效果。
    const last = center - 1 - LevelGrid.WIDTH;
    level.set(last, Terrain.TOXIC_TRAP);
    vi.spyOn(level, 'mobPress').mockImplementation(() => undefined);

    const scroll = new ScrollOfMirrorImage();
    use(scene.hero, scroll, 'READ');

    expect(images().map((image) => image.pos)).toEqual([last]);
    expect(scroll.isKnown()).toBe(true);
  });

  test('没有空格子时用掉卷轴，但不认识它，也不取随机数', () => {
    for (const offset of LevelGrid.NEIGHBOURS8) {
      scene.level.set(scene.center + offset, Terrain.WALL);
    }
    const index = vi.spyOn(Random, 'index');
    const scroll = new ScrollOfMirrorImage();
    use(scene.hero, scroll, 'READ');
    expect(images()).toEqual([]);
    expect(index).not.toHaveBeenCalled();
    index.mockRestore();
    expect(scroll.isKnown()).toBe(false);
    expect(scene.hero.belongings.backpack.contains(scroll)).toBe(false);
    expect(scene.logs).toEqual([]);
  });
});

describe('充能卷轴', () => {
  test.each([
    [0, 'a surge of energy courses through your pack, but nothing happens'],
    [1, 'a surge of energy courses through your pack, recharging your wand'],
    [2, 'a surge of energy courses through your pack, recharging your wands'],
  ])('充了 %i 根', (count, text) => {
    const charge = vi.spyOn(scene.hero.belongings, 'charge').mockReturnValue(count);
    const scroll = new ScrollOfRecharging();
    use(scene.hero, scroll, 'READ');

    expect(charge.mock.calls).toEqual([[true]]);
    expect(scene.logs.map((log) => log.text)).toEqual([text]);
    expect(scene.view.events.some((event) => event.kind === 'spellIcon')).toBe(count > 0);
    expect(scroll.isKnown()).toBe(true);
    expect(sounds(scene.view.events)).toEqual([Assets.SND_READ]);
    expect(scene.view.events.at(-1)).toMatchObject({ kind: 'act', pose: 'read' });
  });

  test('charge 只放粒子', () => {
    const charge = vi.spyOn(scene.hero.belongings, 'charge');
    ScrollOfRecharging.charge(scene.hero);
    expect(charge).not.toHaveBeenCalled();
    expect(scene.view.events).toEqual([
      {
        kind: 'particles',
        at: { char: scene.hero.sprite.ref, part: 'center' },
        name: 'energy',
        count: 15,
        interval: 0,
      },
    ]);
  });
});

describe('传送卷轴', () => {
  test('得到格子就传过去，踩两次', () => {
    const { level, hero, center } = scene;
    level.respawnCells.push(-1, center + 5);

    const scroll = new ScrollOfTeleportation();
    use(hero, scroll, 'READ');

    expect(hero.pos).toBe(center + 5);
    expect(level.respawnCalls).toBe(2);
    expect(level.pressed).toEqual([
      { cell: center + 5, ch: hero },
      { cell: center + 5, ch: hero },
    ]);
    expect(scene.view.events.some((event) => event.kind === 'observed')).toBe(true);
    expect(scene.logs.map((log) => [log.kind, log.text])).toEqual([
      ['info', 'In a blink of an eye you were teleported to another location of the level.'],
    ]);
    expect(scroll.isKnown()).toBe(true);
    expect(sounds(scene.view.events)[0]).toBe(Assets.SND_READ);
    expect(scene.view.events.at(-1)).toMatchObject({ kind: 'act', pose: 'read' });
  });

  test('飘浮时也会踩一次', () => {
    scene.hero.flying = true;
    scene.level.respawnCells.push(scene.center + 5);
    use(scene.hero, new ScrollOfTeleportation(), 'READ');
    expect(scene.level.pressed).toEqual([{ cell: scene.center + 5, ch: scene.hero }]);
  });

  test('第十一次才得到也算', () => {
    scene.level.respawnCells.push(...Array.from({ length: 10 }, () => -1), scene.center + 5);
    use(scene.hero, new ScrollOfTeleportation(), 'READ');
    expect(scene.hero.pos).toBe(scene.center + 5);
  });

  test('取了 11 次都没有，就不传，但认识了', () => {
    const scroll = new ScrollOfTeleportation();
    use(scene.hero, scroll, 'READ');
    expect(scene.level.respawnCalls).toBe(11);
    expect(scene.hero.pos).toBe(scene.center);
    expect(scene.level.pressed).toEqual([]);
    expect(scene.logs.map((log) => [log.kind, log.text])).toEqual([
      ['warning', 'Strong magic aura of this place prevents you from teleporting!'],
    ]);
    expect(scroll.isKnown()).toBe(true);
  });
});
