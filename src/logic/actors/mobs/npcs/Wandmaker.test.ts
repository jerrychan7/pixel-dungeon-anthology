// 覆盖：[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#interact,tell,act,defenseSkill,defenseVerb,damage,add,reset,type,spawned,given,wand1,wand2,SPAWNED,TYPE,GIVEN,WAND1,WAND2,NODE,ILLEGAL,ALTERNATIVE,storeInBundle,restoreFromBundle,spawn,complete,txtQuest1,txtQuest2,checkItem,placeItem)、
// [WndWandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndWandmaker.java#TXT_MESSAGE,TXT_BATTLE,TXT_NON_BATTLE,TXT_FARAWELL,onSelect)。

import type { WandmakerQuestType } from '@logic/actors/mobs/npcs/Wandmaker';
import type { ItemScene } from '@logic/testing/item-scene';
import { CharSprite } from '@logic/actors/CharSprite';
import { Wandmaker, WandmakerQuest } from '@logic/actors/mobs/npcs/Wandmaker';
import { Dungeon } from '@logic/Dungeon';
import { HeapType } from '@logic/items/HeapType';
import { CorpseDust } from '@logic/items/quest/CorpseDust';
import { PhantomFish } from '@logic/items/quest/PhantomFish';
import { Wand } from '@logic/items/wands/Wand';
import { Journal, JournalFeature } from '@logic/Journal';
import { PrisonLevel } from '@logic/levels/PrisonLevel';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Room } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { RotberrySeed } from '@logic/plants/Rotberry';
import { answerQuestion } from '@logic/questions';
import { close, dialogText, lastQuestion, openNpcScene, reload } from '@logic/testing/npc-scene';
import { present } from '@shared/at';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

let scene: ItemScene;
let maker: Wandmaker;

afterEach(() => {
  vi.restoreAllMocks();
});

beforeEach(() => {
  scene = openNpcScene();
  Dungeon.depth = 9;
  writableGrid.water.fill(false);
});

function room(): Room {
  const result = new Room();
  result.left = result.top = 2;
  result.right = result.bottom = 8;
  return result;
}

// 让法杖匠按固定的任务种类出现。
// 只用它的地图和怪物表，和当前层共用同一份。
function prison(): PrisonLevel {
  const level = new PrisonLevel();
  level.map = scene.level.map;
  level.mobs = scene.level.mobs;
  return level;
}

function spawn(type: WandmakerQuestType): void {
  WandmakerQuest.spawn(prison(), room());
  const found = [...scene.level.mobs].find((mob) => mob instanceof Wandmaker);
  if (found === undefined) {
    throw new Error('法杖匠没有出现。');
  }
  maker = found;
  maker.spriteOrNull = new CharSprite(maker);
  WandmakerQuest.type = type;
}

const rewards = () => [WandmakerQuest.wand1, WandmakerQuest.wand2];

describe('出现', () => {
  test('九层一定出现，站在入口房间里不是入口和告示牌的格子', () => {
    spawn('BERRY');
    expect(WandmakerQuest.spawned).toBe(true);
    expect(WandmakerQuest.given).toBe(false);
    expect(scene.level.mobs.has(maker)).toBe(true);
    const x = maker.pos % LevelGrid.WIDTH;
    const y = Math.trunc(maker.pos / LevelGrid.WIDTH);
    expect(x > 2 && x < 8 && y > 2 && y < 8).toBe(true);
    for (const wand of rewards()) {
      expect(wand).toBeInstanceOf(Wand);
      expect(wand?.level()).toBeGreaterThanOrEqual(1);
    }

    const before = scene.level.mobs.size;
    WandmakerQuest.spawn(prison(), room());
    expect(scene.level.mobs.size).toBe(before);
  });

  test('入口和告示牌上不站人', () => {
    for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
      scene.level.map[cell] = cell % 2 === 0 ? Terrain.ENTRANCE : Terrain.SIGN;
    }
    const free = 5 * LevelGrid.WIDTH + 5;
    scene.level.map[free] = Terrain.EMPTY;
    spawn('BERRY');
    expect(maker.pos).toBe(free);
  });

  test('六层不出现', () => {
    Dungeon.depth = 6;
    // 出现与否要掷骰子，多试几次。
    for (let i = 0; i < 40; i += 1) {
      WandmakerQuest.spawn(prison(), room());
    }
    expect(WandmakerQuest.spawned).toBe(false);
  });

  test('水太多时不会是找鱼', () => {
    const seen = (water: boolean): Set<unknown> => {
      writableGrid.water.fill(water);
      const types = new Set<unknown>();
      for (let i = 0; i < 60; i += 1) {
        WandmakerQuest.reset();
        WandmakerQuest.spawn(prison(), room());
        types.add(WandmakerQuest.type);
        for (const mob of scene.level.mobs) {
          mob.destroy();
        }
      }
      return types;
    };
    expect([...seen(false)].toSorted((a, b) => String(a).localeCompare(String(b)))).toEqual([
      'BERRY',
      'DUST',
      'FISH',
    ]);
    expect([...seen(true)].toSorted((a, b) => String(a).localeCompare(String(b)))).toEqual([
      'BERRY',
      'DUST',
    ]);
  });
});

describe('接受', () => {
  test('说完话马上算接下，记进日志', () => {
    spawn('BERRY');
    scene.level.respawnCells.push(scene.center + 3);
    maker.interact();
    expect(dialogText(scene)).toContain('Rotberry seed');
    expect(WandmakerQuest.given).toBe(true);
    expect(Journal.records.some((r) => r.feature === JournalFeature.WANDMAKER)).toBe(true);
    expect(scene.level.plants.get(scene.center + 3)).not.toBeNull();
  });

  test('种子不种在有物品堆的格子上', () => {
    spawn('BERRY');
    scene.level.drop(new CorpseDust(), scene.center + 3);
    scene.level.respawnCells.push(scene.center + 3, scene.center + 4);
    maker.interact();
    expect(scene.level.plants.get(scene.center + 3)).toBeNull();
    expect(scene.level.plants.get(scene.center + 4)).not.toBeNull();
  });

  test('骨灰放进看不见的骸骨堆', () => {
    spawn('DUST');
    const seenHeap = scene.level.drop(new RotberrySeed(), scene.center + 3);
    const hidden = scene.level.drop(new RotberrySeed(), scene.center + 4);
    seenHeap.type = hidden.type = HeapType.SKELETON;
    Dungeon.visible[scene.center + 4] = false;
    maker.interact();
    expect(hidden.peek()).toBeInstanceOf(CorpseDust);
    expect(seenHeap.peek()).toBeInstanceOf(RotberrySeed);
  });

  test('看得见的骸骨堆不放，另造一个', () => {
    spawn('DUST');
    const seenHeap = scene.level.drop(new RotberrySeed(), scene.center + 3);
    seenHeap.type = HeapType.SKELETON;
    scene.level.respawnCells.push(scene.center + 4);
    maker.interact();
    expect(seenHeap.peek()).toBeInstanceOf(RotberrySeed);
    expect(scene.level.heaps.get(scene.center + 4)?.peek()).toBeInstanceOf(CorpseDust);
  });

  test('没有骸骨堆时新造一个', () => {
    spawn('DUST');
    scene.level.respawnCells.push(scene.center + 3);
    maker.interact();
    const heap = scene.level.heaps.get(scene.center + 3);
    expect(heap?.type).toBe(HeapType.SKELETON);
    expect(heap?.peek()).toBeInstanceOf(CorpseDust);
  });

  test('鱼藏在水里，没有水时直接放在地上', () => {
    spawn('FISH');
    writableGrid.water.fill(true);
    maker.interact();
    const [hidden] = scene.level.heaps.values();
    expect(hidden?.type).toBe(HeapType.HIDDEN);
    expect(hidden?.peek()).toBeInstanceOf(PhantomFish);

    hidden?.destroy();
    writableGrid.water.fill(false);
    WandmakerQuest.given = false;
    scene.level.respawnCells.push(scene.center + 3);
    maker.interact();
    const heap = scene.level.heaps.get(scene.center + 3);
    expect(heap?.peek()).toBeInstanceOf(PhantomFish);
    expect(heap?.type).toBe(HeapType.HEAP);
  });
});

describe('领奖', () => {
  const cases = [
    ['BERRY', () => new RotberrySeed(), 'Rotberry'],
    ['DUST', () => new CorpseDust(), 'corpse dust'],
    ['FISH', () => new PhantomFish(), 'phantom fish'],
  ] as const;

  test.each(cases)('%s：没有东西时催，带着东西时让选一根法杖', (type, make, word) => {
    spawn(type);
    WandmakerQuest.given = true;
    maker.interact();
    expect(dialogText(scene)).toContain(word);
    expect(dialogText(scene)).toContain('warrior');

    make().collect(scene.hero.belongings.backpack);
    maker.interact();
    const question = lastQuestion(scene);
    expect(question.kind === 'dialog' && question.options.map((o) => o.label)).toEqual([
      'Battle wand',
      'Non-battle wand',
    ]);
    expect(dialogText(scene)).toContain('succeeded');
  });

  function choose(option: number): Wand {
    spawn('DUST');
    WandmakerQuest.given = true;
    Journal.add(JournalFeature.WANDMAKER);
    new CorpseDust().collect(scene.hero.belongings.backpack);
    const reward = present(rewards()[option], '奖励法杖');
    maker.interact();
    answerQuestion(lastQuestion(scene).id, { option });
    return reward;
  }

  test.each([0, 1])('选第 %i 个拿到对应的法杖，任务结束，法杖匠离开', (option) => {
    const reward = choose(option);
    expect(scene.hero.belongings.backpack.items).toContain(reward);
    expect(reward.isIdentified()).toBe(true);
    expect(scene.hero.belongings.getItem(CorpseDust)).toBeNull();
    expect(scene.level.mobs.has(maker)).toBe(false);
    expect(rewards()).toEqual([null, null]);
    expect(Journal.records.some((r) => r.feature === JournalFeature.WANDMAKER)).toBe(false);
    expect(scene.logs.some((m) => m.text.includes('Good luck in your quest, warrior'))).toBe(true);
  });

  test('背包放不下时法杖掉在法杖匠脚下', () => {
    vi.spyOn(Wand.prototype, 'doPickUp').mockReturnValue(false);
    const reward = choose(0);
    expect(scene.level.heaps.get(maker.pos)?.peek()).toBe(reward);
  });

  test('没有选就关掉时什么也不变', () => {
    spawn('DUST');
    WandmakerQuest.given = true;
    new CorpseDust().collect(scene.hero.belongings.backpack);
    maker.interact();
    close(scene);
    expect(scene.hero.belongings.getItem(CorpseDust)).not.toBeNull();
    expect(scene.level.mobs.has(maker)).toBe(true);
  });
});

test('法杖匠把脚下的东西扔开，打不中、不受伤，复活时留下', () => {
  spawn('BERRY');
  scene.level.drop(new CorpseDust(), maker.pos);
  maker.act();
  expect(scene.level.heaps.get(maker.pos)).toBeNull();
  maker.damage(100, scene.hero);
  expect(maker.HP).toBe(1);
  expect(maker.defenseSkill(scene.hero)).toBe(1000);
  expect(maker.defenseVerb()).toBe('absorbed');
  expect(maker.reset()).toBe(true);
});

describe('存档', () => {
  test('任务读回来和存的一样', () => {
    spawn('FISH');
    WandmakerQuest.given = true;
    const kinds = rewards().map((wand) => wand?.constructor);
    const saved = reload((b) => {
      WandmakerQuest.storeInBundle(b);
    });
    WandmakerQuest.reset();
    WandmakerQuest.type = null;
    WandmakerQuest.given = false;
    WandmakerQuest.restoreFromBundle(saved);
    expect([WandmakerQuest.spawned, WandmakerQuest.type, WandmakerQuest.given]).toEqual([
      true,
      'FISH',
      true,
    ]);
    expect(rewards().map((wand) => wand?.constructor)).toEqual(kinds);
  });

  test.each([
    [true, 'DUST'],
    [false, 'BERRY'],
  ])('种类是 ILLEGAL 的旧存档按 alternative=%s 换成 %s', (alternative, type) => {
    spawn('ILLEGAL');
    const saved = reload((b) => {
      WandmakerQuest.storeInBundle(b);
      const node = b.getBundle('wandmaker');
      node.put('alternative', alternative);
      b.put('wandmaker', node);
    });
    WandmakerQuest.restoreFromBundle(saved);
    expect(WandmakerQuest.type).toBe(type);
  });

  test('没出现过的存档读回来清掉奖励', () => {
    const saved = reload((b) => {
      WandmakerQuest.storeInBundle(b);
    });
    spawn('BERRY');
    WandmakerQuest.restoreFromBundle(saved);
    expect(WandmakerQuest.spawned).toBe(false);
    expect(rewards()).toEqual([null, null]);
  });
});
