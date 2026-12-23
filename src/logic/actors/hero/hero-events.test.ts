// 覆盖：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#earnExp,updateAwareness,add,remove,move,onAttackComplete,onOperateComplete)、[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#identify,observe,charge,discharge)。

import type { SmallScene } from '@logic/testing/small-level';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Buff } from '@logic/actors/buffs/Buff';
import { Fury } from '@logic/actors/buffs/Fury';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Light } from '@logic/actors/buffs/Light';
import { Regeneration } from '@logic/actors/buffs/Regeneration';
import { Char } from '@logic/actors/Char';
import { Hero } from '@logic/actors/hero/Hero';
import { HeroActionOpenChest, HeroActionUnlock } from '@logic/actors/hero/HeroAction';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Rat } from '@logic/actors/mobs/Rat';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Food } from '@logic/items/food/Food';
import { HeapType } from '@logic/items/HeapType';
import { IronKey } from '@logic/items/keys/IronKey';
import { Wand } from '@logic/items/wands/Wand';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { registerAll } from '@logic/register-all';
import { eventsOf, HERO_POS, place, setScene } from '@logic/testing/small-level';
import { setAt } from '@shared/at';

const NEXT = HERO_POS + 1;

let scene: SmallScene;
let hero: Hero;

beforeEach(() => {
  scene = setScene();
  registerAll();
  Badges.loadGlobal();
  Wand.initWoods();
  hero = scene.hero;
  Buff.affect(hero, Regeneration);
  Buff.affect(hero, Hunger);
});

afterEach(() => {
  vi.restoreAllMocks();
});

const sounds = (call: () => void) =>
  eventsOf(scene.view, call).filter((event) => event.kind === 'sound');

describe('经验', () => {
  test('没升级时什么特效也没有', () => {
    const status = vi.spyOn(hero.sprite, 'showStatus');
    expect(
      sounds(() => {
        hero.earnExp(1);
      }),
    ).toEqual([]);
    expect(status).not.toHaveBeenCalled();
  });

  test('升级：头顶文字、声音、检查徽章、察觉重算', () => {
    const status = vi.spyOn(hero.sprite, 'showStatus');
    const badge = vi.spyOn(Badges, 'validateLevelReached');
    const played = sounds(() => {
      hero.earnExp(hero.maxExp());
    });
    expect(status).toHaveBeenCalledWith('positive', 'level up!');
    expect(played).toEqual([{ kind: 'sound', name: 'snd_levelup.mp3' }]);
    expect(badge).toHaveBeenCalled();
    expect(hero.awareness).toBeCloseTo(1 - 0.9 ** 1.5, 10);
  });

  // 原版只在新等级小于 10 时重算，公式里的等级最多按 9 算。
  test('升到 10 级不重算察觉', () => {
    hero.lvl = 9;
    hero.awareness = 0;
    hero.earnExp(hero.maxExp());
    expect([hero.lvl, hero.awareness]).toEqual([10, 0]);
    hero.lvl = 20;
    hero.updateAwareness();
    expect(hero.awareness).toBeCloseTo(1 - 0.9 ** 5, 10);
  });

  // 回的生命是 1 + (层数 - 1) / 5，不超过缺的血。
  test.each<[number, number, number]>([
    [5, 10, 1],
    [6, 10, 2],
    [6, 1, 1],
    [6, 0, 0],
  ])('术士在第 %i 层缺 %i 点血时吸魂回 %i 点', (depth, missing, healed) => {
    hero.subClass = HeroSubClass.WARLOCK;
    Dungeon.depth = depth;
    hero.HP = hero.HT - missing;
    const burst = vi.spyOn(hero.sprite, 'burst');
    const satisfy = vi.spyOn(Hunger.prototype, 'satisfy');
    hero.earnExp(1);
    expect(hero.HP).toBe(hero.HT - missing + healed);
    expect(burst.mock.calls).toEqual(healed > 0 ? [['healing', 1]] : []);
    expect(satisfy).toHaveBeenCalledWith(10);
  });
});

describe('得上和去掉状态', () => {
  const changed = (call: () => void) =>
    eventsOf(scene.view, call).filter((event) => event.kind === 'heroBuffsChanged');

  test('狂怒时头顶冒字', () => {
    const status = vi.spyOn(hero.sprite, 'showStatus');
    hero.add(new Fury());
    expect(status).toHaveBeenCalledWith('positive', 'furious');
  });

  test('照明让造型发亮，去掉时熄灭，界面跟着刷新', () => {
    const add = vi.spyOn(hero.sprite, 'add');
    const remove = vi.spyOn(hero.sprite, 'remove');
    const light = new Light();
    expect(
      changed(() => {
        hero.add(light);
      }),
    ).not.toEqual([]);
    expect(add).toHaveBeenCalledWith('illuminated');
    expect(
      changed(() => {
        hero.remove(light);
      }),
    ).not.toEqual([]);
    expect(remove).toHaveBeenCalledWith('illuminated');
  });
});

describe('走一格', () => {
  test.each<[boolean, object]>([
    [true, { kind: 'sound', name: 'snd_water.mp3', volume: 1, rate: { min: 0.8, max: 1.25 } }],
    [false, { kind: 'sound', name: 'snd_step.mp3' }],
  ])('踩在水里 %s：放对应的声音，并且踩下这一格', (water, sound) => {
    setAt(writableGrid.water, NEXT, water);
    const press = vi.spyOn(scene.level, 'press');
    expect(
      sounds(() => {
        hero.move(NEXT);
      }),
    ).toEqual([sound]);
    expect(press).toHaveBeenCalledWith(NEXT, hero);
  });

  test('飞着时没有声音，也不踩', () => {
    hero.flying = true;
    const press = vi.spyOn(scene.level, 'press');
    expect(
      sounds(() => {
        hero.move(NEXT);
      }),
    ).toEqual([]);
    expect(press).not.toHaveBeenCalled();
  });
});

describe('动作放完', () => {
  test('攻击：打下去，解除隐形，照父类让出回合', () => {
    const rat = place(new Rat(), NEXT);
    hero.enemy = rat;
    const attack = vi.spyOn(hero, 'attack').mockReturnValue(true);
    const dispel = vi.spyOn(Invisibility, 'dispel');
    const done = vi.spyOn(Char.prototype, 'onAttackComplete');
    hero.onAttackComplete();
    expect(attack).toHaveBeenCalledWith(rat);
    expect(dispel).toHaveBeenCalled();
    expect(done).toHaveBeenCalled();
  });

  test('开锁：用掉钥匙，门开了，画面更新这一格', () => {
    const key = new IronKey();
    key.collect(hero.belongings.backpack);
    hero.theKey = key;
    hero.curAction = new HeroActionUnlock(NEXT);
    scene.level.map[NEXT] = Terrain.LOCKED_DOOR;
    const update = vi.spyOn(GameScene, 'updateMap');
    const done = vi.spyOn(Char.prototype, 'onOperateComplete');
    hero.onOperateComplete();
    expect([hero.theKey, hero.curAction, scene.level.map[NEXT]]).toEqual([
      null,
      null,
      Terrain.DOOR,
    ]);
    expect(hero.belongings.backpack.items).toEqual([]);
    expect(update).toHaveBeenCalledWith(NEXT);
    expect(done).toHaveBeenCalled();
  });

  test.each<[HeapType, boolean]>([
    [HeapType.SKELETON, true],
    [HeapType.CHEST, false],
  ])('打开 %s：有没有骨头声 %s', (type, rattles) => {
    scene.level.drop(new Food(), NEXT).type = type;
    hero.curAction = new HeroActionOpenChest(NEXT);
    const played = sounds(() => {
      hero.onOperateComplete();
    });
    expect(played.some((event) => event.name === 'snd_bones.mp3')).toBe(rattles);
  });
});

describe('背包整批处理', () => {
  test('鉴定：身上的全部认出来', () => {
    const dagger = new Dagger();
    dagger.collect(hero.belongings.backpack);
    hero.belongings.identify();
    expect(dagger.isIdentified()).toBe(true);
  });

  test('观察装备着的物品时检查徽章', () => {
    const dagger = new Dagger();
    hero.belongings.weapon = dagger;
    const badge = vi.spyOn(Badges, 'validateItemLevelAquired');
    hero.belongings.observe();
    expect(badge).toHaveBeenCalledWith(dagger);
  });

  test('充能和放电以后刷新快捷栏', () => {
    const wand = new WandOfBlink();
    wand.curCharges = 0;
    hero.belongings.weapon = wand;
    const update = vi.spyOn(wand, 'updateQuickslot');
    hero.belongings.charge(false);
    expect(update).toHaveBeenCalledTimes(1);
    hero.belongings.discharge();
    expect(update).toHaveBeenCalledTimes(2);
  });
});
