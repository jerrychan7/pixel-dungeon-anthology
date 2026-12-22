// 覆盖：[PotionOfExperience.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfExperience.java#apply)、[PotionOfHealing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfHealing.java#apply,heal)、[PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#apply)、[PotionOfLevitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfLevitation.java#apply)、[PotionOfMindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMindVision.java#apply)、[PotionOfStrength.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfStrength.java#apply)、[PotionOfMight.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMight.java#apply)。

import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { Buff as BuffType } from '@logic/actors/buffs/Buff';
import type { Potion } from '@logic/items/potions/Potion';
import type { ItemScene } from '@logic/testing/item-scene';
import { Assets } from '@content/Assets';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Buff } from '@logic/actors/buffs/Buff';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Levitation } from '@logic/actors/buffs/Levitation';
import { MindVision } from '@logic/actors/buffs/MindVision';
import { Poison } from '@logic/actors/buffs/Poison';
import { Shadows } from '@logic/actors/buffs/Shadows';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { Badges } from '@logic/Badges';
import { PotionOfExperience } from '@logic/items/potions/PotionOfExperience';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { PotionOfInvisibility } from '@logic/items/potions/PotionOfInvisibility';
import { PotionOfLevitation } from '@logic/items/potions/PotionOfLevitation';
import { PotionOfMight } from '@logic/items/potions/PotionOfMight';
import { PotionOfMindVision } from '@logic/items/potions/PotionOfMindVision';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { openItemScene, putMob, sounds, TestMob, use } from '@logic/testing/item-scene';

let scene: ItemScene;

beforeEach(() => {
  scene = openItemScene();
});

function cooldown(c: new () => BuffType): number {
  return scene.hero.buff(c)?.cooldown() ?? -1;
}

function logged(): [string, string][] {
  return scene.logs.map((log) => [log.kind, log.text]);
}

test.each<[string, new () => Potion]>([
  ['经验', PotionOfExperience],
  ['治疗', PotionOfHealing],
  ['隐形', PotionOfInvisibility],
  ['飘浮', PotionOfLevitation],
  ['心灵视觉', PotionOfMindVision],
  ['力量', PotionOfStrength],
  ['神力', PotionOfMight],
])('%s药水喝了就认识；认识以后，扔之前要确认，喝不用', (_name, PotionClass) => {
  use(scene.hero, new PotionClass(), 'DRINK');
  const another = new PotionClass();
  expect(another.isKnown()).toBe(true);

  use(scene.hero, new PotionClass(), 'DRINK');
  expect(scene.view.questions).toEqual([]);

  another.doThrow(scene.hero);
  expect(scene.view.questions).toMatchObject([{ kind: 'dialog', title: 'Beneficial potion' }]);
});

test('经验药水正好升一级', () => {
  scene.hero.exp = 3;
  use(scene.hero, new PotionOfExperience(), 'DRINK');
  expect(scene.hero.lvl).toBe(2);
  expect(scene.hero.exp).toBe(0);
});

test('治疗药水补满生命，去掉四种状态', () => {
  const { hero } = scene;
  Buff.affect(hero, Poison);
  Buff.affect(hero, Cripple, 5);
  Buff.affect(hero, Weakness, 5);
  Buff.affect(hero, Bleeding);
  hero.HP = 1;
  scene.logs.length = 0;
  scene.view.events.length = 0;

  use(hero, new PotionOfHealing(), 'DRINK');

  expect(hero.HP).toBe(hero.HT);
  expect([Poison, Cripple, Weakness, Bleeding].map((c) => hero.buff(c))).toEqual([
    null,
    null,
    null,
    null,
  ]);
  expect(logged()).toEqual([['positive', 'Your wounds heal completely.']]);
  expect(scene.view.events).toContainEqual({
    kind: 'particles',
    at: { char: hero.sprite.ref, part: 'area' },
    name: 'healing',
    count: 4,
    interval: 0.4,
  });
});

describe('隐形药水', () => {
  test('重复喝时长累加', () => {
    use(scene.hero, new PotionOfInvisibility(), 'DRINK');
    expect(cooldown(Invisibility)).toBe(Invisibility.DURATION);
    expect(logged()).toEqual([['info', 'You see your hands turn invisible!']]);
    expect(sounds(scene.view.events)[0]).toBe(Assets.SND_MELD);

    use(scene.hero, new PotionOfInvisibility(), 'DRINK');
    expect(cooldown(Invisibility)).toBe(Invisibility.DURATION * 2);
    expect(scene.hero.invisible).toBe(1);
  });

  test('有 Shadows 时延长的是它', () => {
    const shadows = Buff.affect(scene.hero, Shadows);
    const before = shadows.cooldown();
    use(scene.hero, new PotionOfInvisibility(), 'DRINK');
    expect(shadows.cooldown()).toBe(before + Invisibility.DURATION);
    expect(scene.hero.buffsOf(Invisibility)).toEqual(new Set([shadows]));
  });
});

test('飘浮药水重复喝时长累加', () => {
  use(scene.hero, new PotionOfLevitation(), 'DRINK');
  expect(scene.hero.flying).toBe(true);
  expect(cooldown(Levitation)).toBe(Levitation.DURATION);
  expect(logged()).toEqual([['info', 'You float into the air!']]);
  use(scene.hero, new PotionOfLevitation(), 'DRINK');
  expect(cooldown(Levitation)).toBe(Levitation.DURATION * 2);
});

describe('心灵视觉药水', () => {
  test('这一层没有怪物', () => {
    use(scene.hero, new PotionOfMindVision(), 'DRINK');
    expect(cooldown(MindVision)).toBe(MindVision.DURATION);
    expect(logged()).toEqual([
      ['info', 'You can somehow tell that you are alone on this level at the moment.'],
    ]);
    use(scene.hero, new PotionOfMindVision(), 'DRINK');
    expect(cooldown(MindVision)).toBe(MindVision.DURATION * 2);
  });

  test('有怪物，并且马上看得见远处的', () => {
    const mob = putMob(new TestMob(), 2 * 32 + 2);
    use(scene.hero, new PotionOfMindVision(), 'DRINK');
    expect(logged()).toEqual([
      ['info', "You can somehow feel the presence of other creatures' minds!"],
    ]);
    expect(scene.level.visited[mob.pos]).toBe(true);
  });
});

test.each([
  ['力量', PotionOfStrength, '+1 str', 0],
  ['神力', PotionOfMight, '+1 str, +5 ht', 5],
])('%s药水', (_name, PotionClass, text, health) => {
  const { hero } = scene;
  const { STRValue, HP, HT } = hero;
  const badge = vi.spyOn(Badges, 'validateStrengthAttained');

  use(hero, new PotionClass(), 'DRINK');

  expect([hero.STRValue, hero.HP, hero.HT]).toEqual([STRValue + 1, HP + health, HT + health]);
  expect(scene.view.events.filter((event) => event.kind === 'text')).toEqual([
    { kind: 'text', char: hero.sprite.ref, text, tone: 'positive' },
  ]);
  expect(logged()).toEqual([['positive', 'Newfound strength surges through your body.']]);
  expect(badge).toHaveBeenCalledOnce();
  badge.mockRestore();
});

test('神力药水是力量药水的子类', () => {
  expect(new PotionOfMight()).toBeInstanceOf(PotionOfStrength);
});
