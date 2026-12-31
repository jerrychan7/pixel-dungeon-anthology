// 命令执行测试共用的场面：清出一片空地、放怪和物品、开一局、发命令。全新编写。

import { expect } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { Mob } from '@logic/actors/mobs/Mob';
import { Rat } from '@logic/actors/mobs/Rat';
import { Dungeon } from '@logic/Dungeon';
import { GameQueries } from '@logic/GameQueries';
import { GameScene } from '@logic/GameScene';
import { itemRef } from '@logic/item-refs';
import type { Item } from '@logic/items/Item';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { createAgent } from '../index';
import { startFakeGame, type FakeGame } from './fake-game';
import type { ActResult, Agent, Port } from '../types';

export const at = (x: number, y: number): number => x + y * LevelGrid.WIDTH;

export let game: FakeGame;
export let agent: Agent;
/** frame 在每推进一帧以后调用，测试用它在执行途中改外面的事 */
export const hook: { frame: () => void } = { frame: () => {} };
export const errors: unknown[] = [];

/** 把这一层清成一大片空地，英雄站在 (3,3)，下楼口在 (28,28)。explored 时整层都走过 */
export function arena(explored = true): void {
  const { level, hero } = Dungeon;
  for (const mob of level.mobs) {
    Actor.remove(mob);
    level.mobs.delete(mob);
  }
  // destroy 会从表里删掉这一堆，先抄一份
  for (const heap of Array.from(level.heaps.values())) {
    heap.destroy();
  }
  for (const blob of level.blobs.values()) {
    Actor.remove(blob);
  }
  level.blobs.clear();
  level.plants.clear();
  for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
    const x = cell % LevelGrid.WIDTH;
    const y = Math.floor(cell / LevelGrid.WIDTH);
    const edge = x === 0 || y === 0 || x === LevelGrid.WIDTH - 1 || y === LevelGrid.HEIGHT - 1;
    level.set(cell, edge ? Terrain.WALL : Terrain.EMPTY);
  }
  level.entrance = at(1, 1);
  level.set(level.entrance, Terrain.ENTRANCE);
  level.exit = at(28, 28);
  level.set(level.exit, Terrain.EXIT);
  level.visited.fill(explored);
  level.mapped.fill(false);
  hero.pos = at(3, 3);
  Dungeon.observe();
}

export function wall(...cells: number[]): void {
  for (const cell of cells) {
    Dungeon.level.set(cell, Terrain.WALL);
  }
  Dungeon.observe();
}

/** 一只定在原地、不会动手的老鼠 */
export function rat(cell: number, { paralysed = true, awake = false, hp = 8 } = {}): Mob {
  const mob = new Rat();
  mob.pos = cell;
  mob.state = awake ? mob.HUNTING : mob.SLEEPEING;
  GameScene.addMob(mob);
  if (paralysed) {
    Buff.prolong(mob, Paralysis, 1000);
  }
  mob.HP = hp;
  return mob;
}

/** 放进背包；能叠放的会并进已有的那一堆，返回背包里实际的那个对象 */
export function give(item: Item): Item {
  item.identify();
  const { backpack } = Dungeon.hero.belongings;
  expect(item.collect(backpack)).toBe(true);
  const held = backpack.items.find((one) => one.constructor === item.constructor);
  return held ?? item;
}

/** AI 看到的物品编号，按名字在背包视图里找 */
export function numberOf(item: Item): number {
  const name = GameQueries.itemDetails(itemRef(item))?.item.name;
  const bag = agent.look({ view: 'bag' });
  const found = bag.view === 'bag' ? bag.items.find((one) => one.name === name) : undefined;
  if (found === undefined) {
    throw new Error(`背包里没有 ${name}`);
  }
  return found.id;
}

export function start(seed = 1, heroClass: HeroClass = 'WARRIOR'): void {
  game = startFakeGame({ seed, heroClass });
  hook.frame = () => {};
  errors.length = 0;
  const port: Port = {
    ...game.port,
    step: async () => {
      await game.port.step();
      hook.frame();
    },
  };
  agent = createAgent(port, { rev: 1, onError: (error) => errors.push(error) });
  game.connect(agent);
}

export function rev(): number {
  const result = agent.look({ view: 'status' });
  if (result.view !== 'status') {
    throw new Error(JSON.stringify(result));
  }
  return result.status.rev;
}

export const act = (...commands: string[]): Promise<ActResult> =>
  agent.act({ rev: rev(), do: commands });

export const reason = (result: ActResult): string | null => result.stop?.reason ?? null;
