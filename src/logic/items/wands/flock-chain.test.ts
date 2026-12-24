// 覆盖：[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap,act)、[WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#hit,fx)、[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#execute)。
// 羊放在哪些格子、什么时候消失，闪电能传多远，魔弹法杖拆解以后的徽章和快捷栏。

import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Badges } from '@logic/Badges';
import { itemRef } from '@logic/item-refs';
import { Sheep, WandOfFlock } from '@logic/items/wands/WandOfFlock';
import { WandOfLightning } from '@logic/items/wands/WandOfLightning';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { WandOfSlowness } from '@logic/items/wands/WandOfSlowness';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { answerQuestion } from '@logic/questions';
import { putMob, TestMob } from '@logic/testing/item-scene';
import { openMagicScene, zap } from '@logic/testing/magic-scene';
import { present } from '@shared/at';

const W = LevelGrid.WIDTH;

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
});

afterEach(() => {
  vi.restoreAllMocks();
});

const at = (offset: number): number => scene.center + offset;
const mob = (offset: number): TestMob => putMob(new TestMob('dummy', 1000), at(offset));
const flock = (): Sheep[] => [...scene.level.mobs].filter((m) => m instanceof Sheep);

describe('羊群', () => {
  test('指着身边的角色时，羊围在那个角色周围', () => {
    mob(1);
    zap(scene, new WandOfFlock(), at(1));
    expect(flock()).toHaveLength(2);
    for (const sheep of flock()) {
      const dx = (sheep.pos % W) - (at(1) % W);
      const dy = Math.trunc(sheep.pos / W) - Math.trunc(at(1) / W);
      expect(Math.max(Math.abs(dx), Math.abs(dy))).toBe(1);
    }
  });

  test('落点旁边有角色时，羊不放到它身上', () => {
    const beside = mob(5 - W - 1);
    zap(scene, new WandOfFlock(), at(5));
    expect(flock()).toHaveLength(2);
    expect(flock().map((sheep) => sheep.pos)).not.toContain(beside.pos);
  });

  // 羊只往步数小于羊数的格子里放。这里在英雄右边留一条直路，靠英雄的一格站着角色，后面只剩两格。
  test('步数小于羊数的格子用完就不再放', () => {
    for (const offset of [0, 1, 2, 3, 4]) {
      scene.level.set(at(offset - W), Terrain.WALL);
      scene.level.set(at(offset + W), Terrain.WALL);
    }
    scene.level.set(at(4), Terrain.WALL);
    mob(1);
    zap(scene, new WandOfFlock(), at(1));
    expect(flock().map((sheep) => sheep.pos)).toEqual([at(2)]);
  });

  test.each([0, 2])('%i 级的羊先停留等级加 4 回合外加掷出的时间，再行动时死掉', (level) => {
    const wand = new WandOfFlock();
    wand.setLevel(level);
    zap(scene, wand, at(5));
    const sheep = present(flock()[0], '羊');
    vi.spyOn(Random, 'Float').mockReturnValue(1.5);
    const before = sheep.cooldown();
    expect(sheep.act()).toBe(true);
    expect(sheep.cooldown() - before).toBe(level + 5.5);
    expect(sheep.act()).toBe(true);
    expect(sheep.isAlive()).toBe(false);
    expect(flock()).not.toContain(sheep);
  });
});

describe('闪电连锁', () => {
  test('每传一个从上一个的一半掷起，掷到 0 就停', () => {
    const chain = [mob(3), mob(4), mob(5), mob(6)];
    vi.spyOn(Random, 'Int').mockImplementation((a: number, b?: number) =>
      b === undefined ? 0 : a,
    );
    zap(scene, new WandOfLightning(), at(3));
    expect(chain.map((target) => target.hits.map((hit) => hit.damage))).toEqual([
      [5],
      [2],
      [1],
      [],
    ]);
  });

  test('同一根法杖第二次照样传到旁边', () => {
    const first = mob(3);
    const second = mob(4);
    const wand = new WandOfLightning();
    zap(scene, wand, first.pos);
    zap(scene, wand, first.pos);
    expect(second.hits).toHaveLength(2);
  });

  test('没电到英雄时不震动画面', () => {
    zap(scene, new WandOfLightning(), mob(5).pos);
    expect(scene.view.events.map((e) => e.kind)).not.toContain('shake');
  });
});

describe('拆解魔弹法杖', () => {
  function disenchant(wand: WandOfMagicMissile): number {
    wand.execute(scene.hero, 'DISENCHANT');
    return present(scene.view.questions.at(-1), '问题').id;
  }

  test('升级别的法杖以后按它检查等级徽章', () => {
    const wand = new WandOfMagicMissile();
    wand.upgrade();
    wand.collect(scene.hero.belongings.backpack);
    const other = new WandOfSlowness();
    other.collect(scene.hero.belongings.backpack);
    const badge = vi.spyOn(Badges, 'validateItemLevelAquired');
    answerQuestion(disenchant(wand), { item: itemRef(other) });
    expect(badge).toHaveBeenCalledWith(other);
  });

  test('装备着时取消，快捷栏跟着刷新', () => {
    const wand = new WandOfMagicMissile();
    wand.upgrade();
    scene.hero.belongings.weapon = wand;
    const id = disenchant(wand);
    const update = vi.spyOn(wand, 'updateQuickslot');
    answerQuestion(id, null);
    expect(update).toHaveBeenCalled();
  });
});
