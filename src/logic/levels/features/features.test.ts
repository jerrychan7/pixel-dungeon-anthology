// 覆盖：[Door.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Door.java#enter,leave)、[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#TXT_CHASM,TXT_YES,TXT_NO,TXT_JUMP,jumpConfirmed,heroJump,heroFall,heroLand,mobFall)、[HighGrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/HighGrass.java#trample)、[Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#TXT_DEAD_END,TIPS,TXT_BURN,read)、[AlchemyPot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/AlchemyPot.java#TXT_SELECT_SEED,hero,pos,operate,itemSelector)。
// 五种地物放在一个文件里测，因为准备工作相同。预期值从 Java 推出来，不取实现里的常量。

import type { SmallScene } from '@logic/testing/small-level';
import { Assets } from '@content/Assets';
import { Challenges } from '@content/Challenges';
import { isDoom } from '@logic/actors/hero/HeroDeath';
import { Barkskin } from '@logic/actors/buffs/Barkskin';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { itemRef } from '@logic/item-refs';
import { Dewdrop } from '@logic/items/Dewdrop';
import { Generator } from '@logic/items/Generator';
import { Ring } from '@logic/items/rings/Ring';
import { Herbalism, RingOfHerbalism } from '@logic/items/rings/RingOfHerbalism';
import { isLeaving, takeChange } from '@logic/leaving';
import { DeadEndLevel } from '@logic/levels/DeadEndLevel';
import { AlchemyPot } from '@logic/levels/features/AlchemyPot';
import { Chasm } from '@logic/levels/features/Chasm';
import { Door } from '@logic/levels/features/Door';
import { HighGrass } from '@logic/levels/features/HighGrass';
import { Sign } from '@logic/levels/features/Sign';
import { Room } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { FirebloomSeed } from '@logic/plants/Firebloom';
import { answerQuestion } from '@logic/questions';
import { itemsRings } from '@logic/register/items-rings';
import { pick, useRolls } from '@logic/testing/rolls';
import { Dweller, eventsOf, place, setScene } from '@logic/testing/small-level';
import { at } from '@shared/at';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const CELL = 330;

let scene: SmallScene;
let order: string[];

beforeEach(() => {
  vi.restoreAllMocks();
  scene = setScene();
  GameScene.isOpen = true;
  order = [];
  vi.spyOn(Dungeon, 'observe').mockImplementation(() => {
    order.push(`observe ${at(scene.level.map, CELL)}`);
  });
});

describe('门', () => {
  test('进门时打开，更新视野以后再看要不要放声音', () => {
    scene.level.set(CELL, Terrain.DOOR);
    Dungeon.visible[CELL] = false;
    vi.spyOn(Dungeon, 'observe').mockImplementation(() => {
      Dungeon.visible[CELL] = true;
    });
    expect(
      eventsOf(scene.view, () => {
        Door.enter(CELL);
      }),
    ).toEqual([
      { kind: 'mapChanged', cell: CELL },
      { kind: 'sound', name: Assets.SND_OPEN },
    ]);
    expect(scene.level.map[CELL]).toBe(Terrain.OPEN_DOOR);

    vi.spyOn(Dungeon, 'observe').mockImplementation(() => {});
    Dungeon.visible[CELL] = false;
    expect(
      eventsOf(scene.view, () => {
        Door.enter(CELL);
      }),
    ).toHaveLength(1);
  });

  test('离开时关上，有东西挡着就不关', () => {
    scene.level.set(CELL, Terrain.OPEN_DOOR);
    expect(
      eventsOf(scene.view, () => {
        Door.leave(CELL);
      }),
    ).toEqual([{ kind: 'mapChanged', cell: CELL }]);
    expect(scene.level.map[CELL]).toBe(Terrain.DOOR);
    expect(order).toEqual([`observe ${Terrain.DOOR}`]);

    scene.level.set(CELL, Terrain.OPEN_DOOR);
    scene.level.drop(new Dewdrop(), CELL);
    expect(
      eventsOf(scene.view, () => {
        Door.leave(CELL);
      }),
    ).toEqual([]);
    expect(scene.level.map[CELL]).toBe(Terrain.OPEN_DOOR);
  });
});

describe('深坑', () => {
  test('问要不要跳，只有选第一个才同意并继续', () => {
    const { hero, view } = scene;
    const resume = vi.spyOn(hero, 'resume').mockImplementation(() => {
      expect(Chasm.jumpConfirmed).toBe(true);
    });
    const jump = (): number => {
      Chasm.heroJump(hero);
      return view.questions.at(-1)?.id ?? 0;
    };

    const first = jump();
    expect(view.questions[0]).toEqual({
      kind: 'dialog',
      id: first,
      icon: null,
      title: 'Chasm',
      text: 'Do you really want to jump into the chasm? You can probably die.',
      options: [
        { label: "Yes, I know what I'm doing", enabled: true },
        { label: 'No, I changed my mind', enabled: true },
      ],
      closable: true,
    });
    answerQuestion(first, { option: 1 });
    answerQuestion(jump(), null);
    expect(resume).not.toHaveBeenCalled();
    expect(Chasm.jumpConfirmed).toBe(false);

    answerQuestion(jump(), { option: 0 });
    expect(resume).toHaveBeenCalledOnce();
  });

  test.each([
    ['WEAK_FLOOR', true],
    ['STANDARD', false],
    [null, false],
  ] as const)('掉下去的房间是 %s 时', (type, intoPit) => {
    Chasm.jumpConfirmed = true;
    const interrupt = vi.spyOn(scene.hero, 'interrupt');
    vi.spyOn(scene.level, 'room').mockImplementation((pos) => {
      expect(pos).toBe(CELL);
      if (type === null) {
        return null;
      }
      const room = new Room();
      room.type = type;
      return room;
    });
    expect(
      eventsOf(scene.view, () => {
        Chasm.heroFall(CELL);
      }),
    ).toEqual([
      { kind: 'sound', name: Assets.SND_FALLING },
      { kind: 'leave', to: 'fall' },
    ]);
    expect(takeChange()).toEqual({ kind: 'fall', intoPit });
    expect(Chasm.jumpConfirmed).toBe(false);
    expect(interrupt).toHaveBeenCalledOnce();
  });

  test('死了以后掉下去只藏起来', () => {
    Chasm.jumpConfirmed = true;
    scene.hero.HP = 0;
    expect(
      eventsOf(scene.view, () => {
        Chasm.heroFall(CELL);
      }),
    ).toEqual([
      { kind: 'sound', name: Assets.SND_FALLING },
      { kind: 'shown', char: scene.hero.sprite.ref, on: false },
    ]);
    expect(isLeaving()).toBe(false);
    expect(Chasm.jumpConfirmed).toBe(false);
  });

  test.each([
    [0, 10],
    [6, 16],
  ])('落地先残废，再受血量上限三分之一到二分之一的伤害', (roll, expected) => {
    const { hero } = scene;
    hero.HT = 32;
    let source = null as object | null;
    vi.spyOn(hero, 'damage').mockImplementation((dmg, src) => {
      expect(dmg).toBe(expected);
      expect(hero.buff(Cripple)?.cooldown()).toBe(10);
      source = src;
    });
    useRolls(scene.view, [pick(roll, 7)]);
    const events = eventsOf(scene.view, () => {
      Chasm.heroLand();
    });
    const ref = hero.sprite.ref;
    expect(events.slice(0, 2)).toEqual([
      {
        kind: 'splash',
        at: { char: ref, part: 'center' },
        count: 10,
        color: { bloodOf: ref },
      },
      { kind: 'shake', strength: 4, seconds: 0.2 },
    ]);

    vi.spyOn(Badges, 'validateDeathFromFalling').mockImplementation(() => {
      order.push('badge');
    });
    vi.spyOn(Dungeon, 'fail').mockImplementation((text) => {
      order.push(text);
    });
    if (isDoom(source)) {
      source.onDeath();
    }
    expect(order).toEqual(['badge', 'Fell to death on level 3']);
    expect(scene.log).toEqual([
      { kind: 'warning', text: 'You are crippled!' },
      { kind: 'negative', text: 'You fell to death...' },
    ]);
  });

  test('怪物掉下去只移除，不算死', () => {
    const ch = place(new Dweller(), CELL);
    const destroy = vi.spyOn(ch, 'destroy').mockImplementation(() => {});
    const die = vi.spyOn(ch, 'die');
    expect(
      eventsOf(scene.view, () => {
        Chasm.mobFall(ch);
      }),
    ).toEqual([{ kind: 'charRemoved', char: ch.sprite.ref, how: 'fall' }]);
    expect(destroy).toHaveBeenCalledOnce();
    expect(die).not.toHaveBeenCalled();
  });
});

describe('高草', () => {
  function wear(level: number): void {
    const ring = new Herbalism(new RingOfHerbalism());
    ring.level = level;
    ring.attachTo(scene.hero);
  }

  beforeEach(() => {
    itemsRings.register();
    Ring.initGems();
    scene.level.set(CELL, Terrain.HIGH_GRASS);
    vi.spyOn(Generator, 'randomOf').mockImplementation((category) => {
      expect(category).toBe('SEED');
      throw new Error('取了一颗种子');
    });
  });

  test('变成草地，放叶子，最后更新视野', () => {
    useRolls(scene.view, [pick(1, 18), 0, pick(1, 6), 0]);
    expect(
      eventsOf(scene.view, () => {
        HighGrass.trample(scene.level, CELL, null);
      }),
    ).toEqual([
      { kind: 'mapChanged', cell: CELL },
      {
        kind: 'particles',
        at: { cell: CELL, part: 'area' },
        name: 'levelLeaf',
        count: 4,
        interval: 0,
      },
    ]);
    expect(order).toEqual([`observe ${Terrain.GRASS}`]);
    expect(scene.level.heaps.get(CELL)).toBeNull();
  });

  test('种子和露珠：左边的随机数不大于右边的就有', () => {
    useRolls(scene.view, [pick(0, 18), 0]);
    expect(() => {
      HighGrass.trample(scene.level, CELL, null);
    }).toThrow('取了一颗种子');

    useRolls(scene.view, [pick(1, 18), 0, pick(0, 6), 0]);
    HighGrass.trample(scene.level, CELL, null);
    expect(scene.level.heaps.get(CELL)?.peek()).toBeInstanceOf(Dewdrop);
  });

  test('草药戒指让右边的上限更大', () => {
    wear(2);
    useRolls(scene.view, [pick(3, 18), pick(2, 3), pick(2, 6), pick(2, 3)]);
    HighGrass.trample(scene.level, CELL, scene.hero);
    expect(scene.level.heaps.get(CELL)?.peek()).toBeInstanceOf(Dewdrop);
  });

  test('等级小于 0，或者开了挑战时，一个随机数也不取', () => {
    useRolls(scene.view, []);
    Dungeon.challenges = Challenges.NO_HERBALISM;
    HighGrass.trample(scene.level, CELL, null);
    Dungeon.challenges = 0;
    wear(-1);
    HighGrass.trample(scene.level, CELL, scene.hero);
    expect(scene.level.heaps.get(CELL)).toBeNull();
  });

  test('守望者得到树皮护甲，叶子更多，开了挑战也有', () => {
    const { hero } = scene;
    Dungeon.challenges = Challenges.NO_HERBALISM;
    hero.subClass = 'WARDEN';
    hero.HT = 32;
    const events = eventsOf(scene.view, () => {
      HighGrass.trample(scene.level, CELL, hero);
    });
    expect(hero.buff(Barkskin)?.level()).toBe(10);
    expect(events).toContainEqual(expect.objectContaining({ name: 'levelLeaf', count: 8 }));
  });
});

describe('告示牌', () => {
  function shown(): string | undefined {
    Sign.read(CELL);
    const question = scene.view.questions.at(-1);
    return question?.kind === 'dialog' ? question.text : undefined;
  }

  test('每层一条', () => {
    Dungeon.depth = 1;
    expect(shown()).toBe("Don't overestimate your strength, use weapons and armor you can handle.");
    Dungeon.depth = 3;
    expect(shown()).toBe(
      'Remember, that raising your strength is not the only way to access better equipment. You can go ' +
        'the other way, lowering its strength requirement with Scrolls of Upgrade.',
    );
    Dungeon.depth = 5;
    expect(shown()).toBe('Beware of Goo!');
    Dungeon.depth = 20;
    expect(shown()).toBe('No weapons allowed in the presence of His Majesty!');
    Dungeon.depth = 21;
    expect(shown()).toBe('Pixel-Mart. Special prices for demon hunters!');
    expect(scene.view.questions.at(-1)).toMatchObject({
      title: '',
      icon: null,
      options: [],
      closable: true,
    });
  });

  test('死路层总是同一句', () => {
    Dungeon.level = new DeadEndLevel();
    Dungeon.depth = 22;
    expect(shown()).toBe('What are you doing here?!');
  });

  test('比提示还深时烧掉', () => {
    Dungeon.depth = 22;
    scene.level.set(CELL, Terrain.SIGN);
    expect(
      eventsOf(scene.view, () => {
        Sign.read(CELL);
      }),
    ).toEqual([
      { kind: 'mapChanged', cell: CELL },
      { kind: 'tileDiscovered', cell: CELL, oldTile: Terrain.SIGN },
      { kind: 'particles', at: { cell: CELL, part: 'area' }, name: 'elmo', count: 6, interval: 0 },
      { kind: 'sound', name: Assets.SND_BURNING },
    ]);
    expect(scene.level.map[CELL]).toBe(Terrain.EMBERS);
    expect(scene.view.questions).toEqual([]);
    expect(order).toEqual([]);
    expect(scene.log).toEqual([
      { kind: 'warning', text: 'As you try to read the sign it bursts into greenish flames.' },
    ]);
  });
});

describe('打开炼金锅', () => {
  test('选一颗种子扔向锅，不选就什么也不做', () => {
    const { hero, view } = scene;
    const seed = new FirebloomSeed();
    hero.belongings.backpack.items.push(seed);
    const cast = vi.spyOn(seed, 'cast').mockImplementation(() => {});

    AlchemyPot.operate(hero, CELL);
    const id = view.questions[0]?.id ?? 0;
    expect(view.questions).toEqual([
      { kind: 'item', id, mode: 'seed', title: 'Select a seed to throw' },
    ]);
    answerQuestion(id, null);
    expect(cast).not.toHaveBeenCalled();

    AlchemyPot.operate(hero, CELL);
    answerQuestion(view.questions[1]?.id ?? 0, { item: itemRef(seed) });
    expect(cast).toHaveBeenCalledExactlyOnceWith(hero, CELL);
  });
});
