import { describe, expect, it } from 'vitest';
import { Marked, SacrificialFire } from '@logic/actors/blobs/SacrificialFire';
import { Buff } from '@logic/actors/buffs/Buff';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Rat } from '@logic/actors/mobs/Rat';
import { Dungeon } from '@logic/Dungeon';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { Terrain } from '@logic/levels/Terrain';
import { storedClasses } from '@logic/register-all';
import { Bundle } from '@platform/Bundle';
import { castWand } from '../core/measure';
import { openScene, place, type Scene, WikiLevel } from '../core/scene';
import { testCategory, NO_SHARED, TEST_ATLAS, entryOf, rowsOf, cellsOf } from '../core/testing';
import { collect as potionsScrolls } from '../potions-scrolls/collect';
import { levels } from '.';
import { collectLevels } from './collect';
import { setLanguage } from '@shared/i18n';
import { elementsOf } from '../core/body';
import { textOfMarkup } from '../core/markup';
import { createPageInfo } from '../core/page-info';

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
  function reload(scene: Scene): void {
    const bundle = new Bundle();
    scene.level.storeInBundle(bundle);
    const restored = new WikiLevel();
    restored.restoreFromBundle(bundle);
    scene.level.blobs = restored.blobs;
  }

  it('读档以后给的卷轴落在第 0 格', () => {
    const { scene, die } = rewarded();
    reload(scene);
    die(scene.center + 4);
    expect(count(scene, 0)).toBe(1);
  });

  it('第 0 格是深坑时，读档以后给的卷轴掉到下一层', () => {
    const { scene, die } = rewarded();
    reload(scene);
    scene.level.map[0] = Terrain.CHASM;
    die(scene.center + 4);
    expect(count(scene, 0)).toBe(0);
    const fallen = Dungeon.droppedItems.get(Dungeon.depth + 1) ?? [];
    expect(fallen.map((item) => item.constructor)).toEqual([ScrollOfWipeOut]);
  });

  it('火熄灭以后，站上去不再带标记', () => {
    const { scene, cell } = rewarded();
    const rat = place(new Rat(), cell);
    scene.level.blobOf(SacrificialFire)?.act();
    expect(rat.buff(Marked)).toBeNull();
  });
});

describe('带着标记的英雄怎样把标记传出去', () => {
  function mage() {
    const scene = openScene({ heroClass: HeroClass.MAGE, depth: 2 });
    const { hero } = scene;
    const wand = new WandOfMagicMissile();
    wand.identify();
    hero.belongings.weapon = wand;
    Buff.prolong(hero, Marked, Marked.DURATION);
    const rat = place(new Rat(), scene.center + 1);
    rat.HP = rat.HT = 1000;
    return { scene, hero, wand, rat };
  }

  // 原版 Hero.attackProc 先打标记，再看手里拿的是什么。
  it('拿法杖当近战武器打中，会传', () => {
    const { hero, rat } = mage();
    hero.attackProc(rat, 1);
    expect(rat.buff(Marked)).not.toBeNull();
  });

  it('施放法杖打中，不传', () => {
    const { scene, wand, rat } = mage();
    castWand(scene, wand, rat.pos);
    expect(rat.HP).toBeLessThan(rat.HT);
    expect(rat.buff(Marked)).toBeNull();
  });
});

describe('新怪物与夜晚', () => {
  it('补怪间隔、夜里的钟点和不补怪的层', () => {
    const data = collectLevels();
    expect(data.respawn).toEqual({ day: 50, night: 25, nightEnds: 7 });
    const without = Object.values(data.floors).filter((floor) => !floor.respawns);
    expect(without.map((floor) => floor.depth)).toEqual([5, 10, 15, 20, 21, 25, 26]);
  });
});

// 一个条目开头数值表的各行，每行是名称和值的文字。
function factsIn(anchor: string): string[][] {
  openScene();
  setLanguage('en');
  const info = createPageInfo({
    language: 'en',
    page: 'floors',
    shared: NO_SHARED,
    category: 'levels',
    drafts: new Map([['levels', levels.draft]]),
    atlas: TEST_ATLAS,
  });
  const html = levels.restore(collectLevels()).render('floors', info);
  const table = elementsOf(entryOf(html, anchor), 'table').find(({ tag }) =>
    tag.includes('class="facts"'),
  );
  return rowsOf(table?.inside ?? '').map((row) => cellsOf(row).map(textOfMarkup));
}

describe('楼层开头的数值表', () => {
  it('第 22 层的怪物数和视野', () => {
    expect(factsIn('floor-22')).toEqual([
      ['Monster count', '4–6'],
      ['View distance', '3 tiles'],
    ]);
  });
});
