// 覆盖：[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact,tell,verify,upgrade,TXT_GOLD_1,TXT_BLOOD_1,TXT2,TXT3,TXT4,TXT_COMPLETED,TXT_GET_LOST,TXT_LOOKS_BETTER,defenseSkill,damage,add,reset,spawned,alternative,given,completed,reforged,NODE,SPAWNED,ALTERNATIVE,GIVEN,COMPLETED,REFORGED,storeInBundle,restoreFromBundle,spawn)、[WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#WndBlacksmith:93-99)。

import type { ItemScene } from '@logic/testing/item-scene';
import { Burning } from '@logic/actors/buffs/Burning';
import { Blacksmith, BlacksmithQuest } from '@logic/actors/mobs/npcs/Blacksmith';
import { Dungeon } from '@logic/Dungeon';
import { itemRef } from '@logic/item-refs';
import { DarkGold } from '@logic/items/quest/DarkGold';
import { Pickaxe } from '@logic/items/quest/Pickaxe';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Spear } from '@logic/items/weapon/melee/Spear';
import { Journal, JournalFeature } from '@logic/Journal';
import { Room } from '@logic/levels/Room';
import { RoomType } from '@logic/levels/RoomType';
import { answerQuestion } from '@logic/questions';
import { putMob } from '@logic/testing/item-scene';
import { close, dialogText, lastQuestion, openNpcScene, reload } from '@logic/testing/npc-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

let scene: ItemScene;
let smith: Blacksmith;

afterEach(() => {
  vi.restoreAllMocks();
});

beforeEach(() => {
  scene = openNpcScene();
  Dungeon.depth = 12;
  smith = putMob(new Blacksmith(), scene.center + 1);
});

function room(size: number, type: RoomType = RoomType.STANDARD): Room {
  const result = new Room();
  result.left = result.top = 1;
  result.right = result.bottom = 1 + size;
  result.type = type;
  return result;
}

function accept(alternative: boolean): void {
  BlacksmithQuest.spawned = true;
  BlacksmithQuest.alternative = alternative;
  smith.interact();
  close(scene);
}

function gold(quantity: number): DarkGold {
  const item = new DarkGold();
  item.setQuantity(quantity);
  item.collect(scene.hero.belongings.backpack);
  return item;
}

function carried<T extends object>(kind: abstract new () => T): boolean {
  return scene.hero.belongings.backpack.items.some((item) => item instanceof kind);
}

function pickaxe(): Pickaxe {
  const found = scene.hero.belongings.getItem(Pickaxe);
  if (found === null) {
    throw new Error('背包里没有镐。');
  }
  return found;
}

describe('出现', () => {
  test('十二层以下才可能出现，换掉第一个够大的普通房间', () => {
    const rooms = [room(8, RoomType.ENTRANCE), room(4), room(8), room(8)];
    Dungeon.depth = 14;
    BlacksmithQuest.spawn(rooms);
    expect(rooms.map((r) => r.type)).toEqual(['ENTRANCE', 'STANDARD', 'BLACKSMITH', 'STANDARD']);
    expect(BlacksmithQuest.spawned).toBe(true);

    // 出现过以后不再出现。
    BlacksmithQuest.spawn(rooms);
    expect(rooms[3]?.type).toBe(RoomType.STANDARD);
  });

  test('十一层不出现，没有够大的房间也不算出现', () => {
    Dungeon.depth = 11;
    // 出现与否要掷骰子，多试几次。
    for (let i = 0; i < 40; i += 1) {
      BlacksmithQuest.spawn([room(8)]);
    }
    expect(BlacksmithQuest.spawned).toBe(false);

    Dungeon.depth = 14;
    BlacksmithQuest.spawn([room(4)]);
    expect(BlacksmithQuest.spawned).toBe(false);
  });

  test('两种任务都会出现', () => {
    Dungeon.depth = 14;
    const seen = new Set<boolean>();
    for (let i = 0; i < 40; i += 1) {
      BlacksmithQuest.reset();
      BlacksmithQuest.spawn([room(8)]);
      seen.add(BlacksmithQuest.alternative);
    }
    expect([...seen].toSorted((a, b) => Number(a) - Number(b))).toEqual([false, true]);
  });
});

describe('接受', () => {
  test('关掉第一段对话才接下任务并给镐，记录马上就有', () => {
    BlacksmithQuest.spawned = true;
    smith.interact();
    expect(dialogText(scene)).toContain('dark gold ore');
    expect(BlacksmithQuest.given).toBe(false);
    expect(carried(Pickaxe)).toBe(false);
    expect(Journal.records.some((r) => r.feature === JournalFeature.TROLL)).toBe(true);

    close(scene);
    expect(BlacksmithQuest.given).toBe(true);
    expect(carried(Pickaxe)).toBe(true);
  });

  test('蝙蝠血的任务说另一段话', () => {
    BlacksmithQuest.alternative = true;
    smith.interact();
    expect(dialogText(scene)).toContain('kill a bat');
  });

  test('背包放不下时镐掉在脚下', () => {
    vi.spyOn(Pickaxe.prototype, 'doPickUp').mockReturnValue(false);
    accept(false);
    expect(scene.level.heaps.get(scene.center)?.peek()).toBeInstanceOf(Pickaxe);
  });
});

describe('完成', () => {
  test('黑金任务：没有镐、不够十五块时只说话', () => {
    accept(false);
    gold(14);
    smith.interact();
    expect(dialogText(scene)).toContain('15 pieces');
    expect(BlacksmithQuest.completed).toBe(false);

    pickaxe().detach(scene.hero.belongings.backpack);
    smith.interact();
    expect(dialogText(scene)).toContain('Where is my pickaxe');
  });

  test('黑金任务：交镐和全部黑金', () => {
    accept(false);
    gold(17);
    smith.interact();
    expect(dialogText(scene)).toContain('Better late');
    expect(BlacksmithQuest.completed).toBe(true);
    expect(BlacksmithQuest.reforged).toBe(false);
    expect(carried(Pickaxe)).toBe(false);
    expect(carried(DarkGold)).toBe(false);
  });

  test('蝙蝠血任务：镐上没有血不收，有血才收', () => {
    accept(true);
    smith.interact();
    expect(dialogText(scene)).toContain('bat blood');
    expect(BlacksmithQuest.completed).toBe(false);

    pickaxe().bloodStained = true;
    smith.interact();
    expect(BlacksmithQuest.completed).toBe(true);
    expect(carried(Pickaxe)).toBe(false);
  });

  test('拿在手上的镐先脱下再收走', () => {
    accept(true);
    const pick = pickaxe();
    pick.bloodStained = true;
    pick.doEquip(scene.hero);
    smith.interact();
    expect(scene.hero.belongings.weapon).toBeNull();
    expect(carried(Pickaxe)).toBe(false);
  });
});

describe('重铸', () => {
  function identified(level = 0): Dagger {
    const item = new Dagger();
    if (level > 0) {
      item.upgradeBy(level);
    }
    item.identify();
    item.collect(scene.hero.belongings.backpack);
    return item;
  }

  test('不合格的两件物品各有原因', () => {
    const [a, b] = [identified(), identified()];
    expect(Blacksmith.verify(a, a)).toContain('2 different');
    const spear = new Spear();
    spear.identify();
    expect(Blacksmith.verify(a, spear)).toContain('same type');
    const unknown = new Dagger();
    expect(Blacksmith.verify(a, unknown)).toContain('identify');
    expect(Blacksmith.verify(unknown, a)).toContain('identify');
    b.cursed = true;
    expect(Blacksmith.verify(a, b)).toContain('cursed');
    expect(Blacksmith.verify(b, a)).toContain('cursed');
    b.cursed = false;
    b.degrade();
    expect(Blacksmith.verify(a, b)).toContain('junk');
    expect(Blacksmith.verify(b, a)).toContain('junk');
    b.upgrade();
    vi.spyOn(b, 'isUpgradable').mockReturnValue(false);
    expect(Blacksmith.verify(a, b)).toContain("can't reforge");
    expect(Blacksmith.verify(b, a)).toContain("can't reforge");
    vi.restoreAllMocks();
    expect(Blacksmith.verify(a, b)).toBeNull();
  });

  test('完成以后交出两件，等级高的升一级，另一件消失', () => {
    accept(false);
    gold(15);
    smith.interact();
    const low = identified();
    const high = identified(2);
    high.doEquip(scene.hero);

    smith.interact();
    expect(lastQuestion(scene).kind).toBe('reforge');
    const spend = vi.spyOn(scene.hero, 'spendAndNext');
    answerQuestion(lastQuestion(scene).id, { items: [itemRef(low), itemRef(high)] });

    expect(high.level()).toBe(3);
    // 脱下来留在背包里。
    expect(scene.hero.belongings.weapon).toBeNull();
    expect(scene.hero.belongings.backpack.items).toContain(high);
    expect(scene.hero.belongings.backpack.items).not.toContain(low);
    expect(spend).toHaveBeenCalledWith(2);
    expect(scene.logs.some((m) => m.text.includes('certainly looks better'))).toBe(true);
    expect(BlacksmithQuest.reforged).toBe(true);
    expect(Journal.records.some((r) => r.feature === JournalFeature.TROLL)).toBe(false);

    smith.interact();
    expect(dialogText(scene)).toContain('Get lost');
  });

  test('等级相同时留第一件', () => {
    const [a, b] = [identified(1), identified(1)];
    Blacksmith.upgrade(a, b);
    expect(a.level()).toBe(2);
    expect(scene.hero.belongings.backpack.items).not.toContain(b);
  });

  test('没有选就关掉时什么也不变', () => {
    BlacksmithQuest.given = BlacksmithQuest.completed = true;
    smith.interact();
    close(scene);
    expect(BlacksmithQuest.reforged).toBe(false);
  });
});

test('铁匠打不中、不受伤、加不上状态，复活时留下', () => {
  smith.damage(100, scene.hero);
  smith.add(new Burning());
  expect(smith.HP).toBe(1);
  expect(smith.buffs()).toHaveLength(0);
  expect(smith.defenseSkill(scene.hero)).toBe(1000);
  expect(smith.reset()).toBe(true);
});

describe('存档', () => {
  test('进度读回来和存的一样', () => {
    BlacksmithQuest.spawned = true;
    BlacksmithQuest.alternative = true;
    BlacksmithQuest.given = true;
    BlacksmithQuest.completed = true;
    BlacksmithQuest.reforged = true;
    const saved = reload((b) => {
      BlacksmithQuest.storeInBundle(b);
    });

    BlacksmithQuest.reset();
    BlacksmithQuest.alternative = false;
    BlacksmithQuest.restoreFromBundle(saved);
    expect([
      BlacksmithQuest.spawned,
      BlacksmithQuest.alternative,
      BlacksmithQuest.given,
      BlacksmithQuest.completed,
      BlacksmithQuest.reforged,
    ]).toEqual([true, true, true, true, true]);
  });

  test('没出现过的存档读回来清掉进度', () => {
    const saved = reload((b) => {
      BlacksmithQuest.storeInBundle(b);
    });
    BlacksmithQuest.spawned = BlacksmithQuest.given = true;
    BlacksmithQuest.completed = BlacksmithQuest.reforged = true;
    BlacksmithQuest.restoreFromBundle(saved);
    expect([
      BlacksmithQuest.spawned,
      BlacksmithQuest.given,
      BlacksmithQuest.completed,
      BlacksmithQuest.reforged,
    ]).toEqual([false, false, false, false]);
  });
});
