// 1.9.2a 新增的变装状态和喝嬗变之井。原版 1.9.1 里没有对应的 Java，期望的行为见 [变装和嬗变之井](/docs/research/original/version-1-9-2a.md#变装和嬗变之井)。

import { beforeEach, expect, test, vi } from 'vitest';
import type { GameEvent } from '@logic/GameEvent';
import type { SmallScene } from '@logic/testing/small-level';
import { Assets } from '@content/Assets';
import { BuffIcon } from '@content/BuffIcon';
import { Actor } from '@logic/actors/Actor';
import { WaterOfTransmutation } from '@logic/actors/blobs/WaterOfTransmutation';
import { WellWater } from '@logic/actors/blobs/WellWater';
import { Buff } from '@logic/actors/buffs/Buff';
import { Disguise } from '@logic/actors/buffs/Disguise';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSaves } from '@logic/DungeonSaves';
import { GameScene } from '@logic/GameScene';
import { Journal, JournalFeature } from '@logic/Journal';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { Play } from '@logic/testing/play';
import { eventsOf, HERO_POS, setScene } from '@logic/testing/small-level';
import { present } from '@shared/at';

const WELL = 10 * LevelGrid.WIDTH + 10;

let scene: SmallScene;

beforeEach(() => {
  vi.restoreAllMocks();
  scene = setScene();
});

const worn = (): Disguise => present(scene.hero.buff(Disguise), '变装');

const textures = (events: readonly GameEvent[]): string[] =>
  events.flatMap((event) => (event.kind === 'texture' ? [event.sheet] : []));

const wool = (cell: number): GameEvent => ({
  kind: 'particles',
  at: { cell, part: 'area' },
  name: 'wool',
  count: 6,
  interval: 0,
});

function drink(): GameEvent[] {
  const well = new WaterOfTransmutation();
  well.seed(WELL, 1);
  scene.level.blobs.set(WaterOfTransmutation, well);
  scene.level.set(WELL, Terrain.WELL);
  scene.hero.pos = WELL;
  return eventsOf(scene.view, () => {
    WellWater.affectCell(WELL);
  });
}

test('抽装扮时反复抽，直到既不是自己的职业也不是身上这一套', () => {
  const element = vi
    .spyOn(Random, 'element')
    .mockReturnValueOnce('WARRIOR')
    .mockReturnValueOnce('ROGUE')
    .mockReturnValueOnce('WARRIOR')
    .mockReturnValueOnce('HUNTRESS');
  const disguise = new Disguise();
  disguise.choose('WARRIOR', 'ROGUE');
  expect(disguise.costume).toBe('HUNTRESS');
  expect(element).toHaveBeenCalledTimes(4);
  expect(element).toHaveBeenCalledWith(['WARRIOR', 'MAGE', 'ROGUE', 'HUNTRESS']);
});

test('喝嬗变之井：出声、变装 100 回合、换图、打断动作、井和日志簿的记录用掉', () => {
  GameScene.isOpen = true;
  Journal.add(JournalFeature.WELL_OF_TRANSMUTATION);
  const interrupt = vi.spyOn(scene.hero, 'interrupt');

  const events = drink();

  const { costume } = worn();
  expect(costume).not.toBe('WARRIOR');
  expect(worn().cooldown()).toBe(100);
  expect(events).toContainEqual({ kind: 'sound', name: Assets.SND_DRINK });
  expect(events).toContainEqual(wool(WELL));
  expect(textures(events)).toEqual([HeroClass.spritesheet(present(costume, '装扮'))]);
  expect(interrupt).toHaveBeenCalled();
  expect(scene.log.map((message) => message.text)).toContain(
    'As you take a sip, you feel something changes in you.',
  );
  expect(Journal.records).toEqual([]);
  expect(scene.level.map[WELL]).toBe(Terrain.EMPTY_WELL);
});

test('装扮着再喝一口：时长累加，换成另一套', () => {
  drink();
  const first = worn().costume;
  drink();
  expect(worn().cooldown()).toBe(200);
  expect(worn().costume).not.toBe(first);
  expect(worn().costume).not.toBe('WARRIOR');
});

test('到时间解除：冒羊毛，换回自己职业的图', () => {
  Buff.affect(scene.hero, Disguise, Disguise.DURATION).choose('WARRIOR', null);
  const events = eventsOf(scene.view, () => {
    worn().act();
  });
  expect(scene.hero.buff(Disguise)).toBeNull();
  expect(events).toContainEqual(wool(HERO_POS));
  expect(textures(events)).toEqual([Assets.WARRIOR]);
});

test('挂上 100 回合后，由回合调度自己解除', () => {
  Buff.affect(scene.hero, Disguise, Disguise.DURATION).choose('WARRIOR', null);
  let turns = 0;
  const events = eventsOf(scene.view, () => {
    Actor.process();
    // 每次轮到英雄就原地等一回合。
    while (scene.hero.buff(Disguise) !== null && turns < 200) {
      scene.hero.rest(false);
      turns += 1;
      scene.hero.next();
      Actor.process();
    }
  });
  // 时间到 100 时英雄和状态同时轮到，先加入的英雄先行动，所以第 101 次等待才解除。
  expect(turns).toBe(101);
  expect(textures(events)).toEqual([Assets.WARRIOR]);
});

test.each<[HeroClass, string, string]>([
  ['WARRIOR', Assets.WARRIOR, 'Disguised as a warrior'],
  ['MAGE', Assets.MAGE, 'Disguised as a mage'],
  ['ROGUE', Assets.ROGUE, 'Disguised as a rogue'],
  ['HUNTRESS', Assets.HUNTRESS, 'Disguised as a huntress'],
])('装扮成 %s 时用那个职业的图和名字，图标是 32 号', (costume, sheet, name) => {
  const disguise = Buff.affect(scene.hero, Disguise, Disguise.DURATION);
  disguise.costume = costume;
  expect(Disguise.heroSpritesheet(scene.hero)).toBe(sheet);
  expect(disguise.toString()).toBe(name);
  expect(disguise.icon()).toBe(BuffIcon.DISGUISE);
  expect(BuffIcon.DISGUISE).toBe(32);
});

test('装扮和剩下的时间写进存档，读回来一样', () => {
  const play = new Play();
  play.start();
  const disguise = Buff.affect(Dungeon.hero, Disguise, Disguise.DURATION);
  // 读不到键时会取第一个职业，所以存一个别的。
  disguise.costume = 'HUNTRESS';
  const left = disguise.cooldown();

  DungeonSaves.saveGame('warrior.dat');
  Buff.detach(Dungeon.hero, Disguise);
  DungeonSaves.loadGame('WARRIOR');

  const restored = present(Dungeon.hero.buff(Disguise), '读回来的变装');
  expect(restored.costume).toBe('HUNTRESS');
  expect(restored.cooldown()).toBe(left);
});
