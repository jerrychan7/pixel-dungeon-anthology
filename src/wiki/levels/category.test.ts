import { describe, expect, it } from 'vitest';
import { Marked, SacrificialFire } from '@logic/actors/blobs/SacrificialFire';
import { Buff } from '@logic/actors/buffs/Buff';
import { Rat } from '@logic/actors/mobs/Rat';
import { storedClasses } from '@logic/register-all';
import { Bundle } from '@platform/Bundle';
import { openScene, place, type Scene, WikiLevel } from '../core/scene';
import { testCategory } from '../core/testing';
import { collect as potionsScrolls } from '../potions-scrolls/collect';
import { levels } from '.';
import { collectLevels } from './collect';

testCategory(levels);

describe('配额累计数', () => {
  // 原版 Dungeon.posNeeded、souNeeded 的配额；第 21 层不摆放。
  it('楼层页和药水卷轴页一致，整局升级卷轴 11 到 13 张', () => {
    const { placed } = collectLevels();
    expect(placed).toEqual(potionsScrolls().placed);
    expect(placed.upgrade.at(-1)?.outcomes).toEqual([
      { value: 11, p: 0.07488 },
      { value: 12, p: 0.54976 },
      { value: 13, p: 0.37536 },
    ]);
    expect(placed.strength.at(-1)?.outcomes).toEqual([
      { value: 8, p: 0.25 },
      { value: 9, p: 0.75 },
    ]);
  });
});

// 献祭室页上“给出奖励后”那句话。
describe('献祭之火给出奖励以后', () => {
  // 存档要用的编号，一个进程只能登记一次。
  for (const entry of storedClasses()) {
    if (entry.restorable) {
      Bundle.addClass(entry.cl, entry.id);
    } else {
      Bundle.addClassWithoutRestore(entry.cl, entry.id);
    }
  }

  function rewarded(): { scene: Scene; cell: number; die: (at: number) => void } {
    const scene = openScene({ depth: 2 });
    const cell = scene.center + 6;
    const fire = new SacrificialFire();
    fire.seed(cell, 1);
    scene.level.blobs.set(SacrificialFire, fire);
    const die = (at: number): void => {
      const rat = place(new Rat(), at);
      Buff.prolong(rat, Marked, Marked.DURATION);
      rat.die(null);
    };
    die(scene.center + 3);
    return { scene, cell, die };
  }

  const count = (scene: Scene, cell: number): number =>
    scene.level.heaps.get(cell)?.peek()?.quantity() ?? 0;

  it('带着标记死掉的怪物每个再给一张', () => {
    const { scene, cell, die } = rewarded();
    die(scene.center + 4);
    die(scene.center + 5);
    expect(count(scene, cell)).toBe(3);
  });

  // 原版 SacrificialFire 不存 pos，浓度为 0 时读档后是 0。
  it('读档以后给的卷轴落在第 0 格', () => {
    const { scene, die } = rewarded();
    const bundle = new Bundle();
    scene.level.storeInBundle(bundle);
    const restored = new WikiLevel();
    restored.restoreFromBundle(bundle);
    scene.level.blobs = restored.blobs;
    die(scene.center + 4);
    expect(count(scene, 0)).toBe(1);
  });
});
