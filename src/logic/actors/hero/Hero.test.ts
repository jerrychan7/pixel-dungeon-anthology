// 覆盖：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#act,handle,actMove,actInteract,actBuy,actCook,actPickUp,actOpenChest,actUnlock,actDescend,actAscend,actAttack,rest,search,interrupt,resume,damage,defenseSkill,attackSkill,dr,damageRoll,speed,attackProc,add,earnExp,die,reallyDie,resurrect,checkVisibleMobs,getCloser,onOperateComplete,onAttackComplete,storeInBundle,restoreFromBundle)和 [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initHero)。
// 1.9.2a 的改动见 [Hero.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackDelay,attackProc)。期望值按官方安装包。

import type { GameEvent } from '@logic/GameEvent';
import type { SmallScene } from '@logic/testing/small-level';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { Marked } from '@logic/actors/blobs/SacrificialFire';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Fury } from '@logic/actors/buffs/Fury';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Regeneration } from '@logic/actors/buffs/Regeneration';
import { Roots } from '@logic/actors/buffs/Roots';
import { Hero } from '@logic/actors/hero/Hero';
import {
  HeroActionAscend,
  HeroActionAttack,
  HeroActionBuy,
  HeroActionDescend,
  HeroActionInteract,
  HeroActionMove,
  HeroActionOpenChest,
  HeroActionPickUp,
  HeroActionUnlock,
} from '@logic/actors/hero/HeroAction';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { abandonResurrect } from '@logic/actors/hero/HeroDeath';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { initHero } from '@logic/actors/hero/init-hero';
import { NPC } from '@logic/actors/mobs/npcs/NPC';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { Amulet } from '@logic/items/Amulet';
import { Ankh } from '@logic/items/Ankh';
import { Food } from '@logic/items/food/Food';
import { HeapType } from '@logic/items/HeapType';
import { GoldenKey } from '@logic/items/keys/GoldenKey';
import { IronKey } from '@logic/items/keys/IronKey';
import { Potion } from '@logic/items/potions/Potion';
import { Ring } from '@logic/items/rings/Ring';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { Wand } from '@logic/items/wands/Wand';
import { Boomerang } from '@logic/items/weapon/missiles/Boomerang';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { takeChange } from '@logic/leaving';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { answerQuestion } from '@logic/questions';
import { QuickSlot } from '@logic/QuickSlot';
import { registerAll, storedClasses } from '@logic/register-all';
import { Statistics } from '@logic/Statistics';
import { registerStored } from '@logic/testing/register-stored';
import { Dweller, eventsOf, HERO_POS, place, setScene } from '@logic/testing/small-level';
import { Bundle } from '@platform/Bundle';

let scene: SmallScene;
let hero: Hero;

beforeEach(() => {
  scene = setScene();
  hero = scene.hero;
  registerAll();
  registerStored(storedClasses());
  Scroll.initLabels();
  Potion.initColors();
  Wand.initWoods();
  Ring.initGems();
  writableGrid.fieldOfView.fill(true);
  writableGrid.discoverable.fill(true);
  hero.live();
  // 寻路只走看过的格子。
  scene.level.visited.fill(true);
  Badges.loadGlobal();
  scene.view.events.length = 0;
});

class Friend extends NPC {
  talked = 0;
  constructor() {
    super();
    this.name = 'friend';
    this.spriteId = 'RatSprite';
  }
  interact(): void {
    this.talked += 1;
  }
}

function events<K extends GameEvent['kind']>(
  list: readonly GameEvent[],
  kind: K,
): Extract<GameEvent, { kind: K }>[] {
  return list.filter((e): e is Extract<GameEvent, { kind: K }> => e.kind === kind);
}

// 让英雄先看到场上的怪物，否则第一次行动会因为发现新敌人而打断。
function lookAround(): void {
  hero.act();
  scene.view.events.length = 0;
}

function logs(): string[] {
  return scene.log.map((m) => m.text);
}

describe('点一格决定做什么', () => {
  test('-1 什么也不做', () => {
    expect(hero.handle(-1)).toBe(false);
    expect(hero.curAction).toBeNull();
  });

  test('空地是走过去，走一步花时间', () => {
    hero.lastAction = new HeroActionMove(3);
    expect(hero.handle(HERO_POS + 3)).toBe(true);
    expect(hero.curAction).toBeInstanceOf(HeroActionMove);
    expect(hero.pos).toBe(HERO_POS + 1);
    expect(hero.lastAction).toBeNull();
    expect(hero.cooldown()).toBeCloseTo(1);
  });

  test('友好的角色是交谈，其余怪物是攻击', () => {
    place(new Friend(), HERO_POS + 3);
    hero.handle(HERO_POS + 3);
    expect(hero.curAction).toBeInstanceOf(HeroActionInteract);
    place(new Dweller(), HERO_POS - 3);
    lookAround();
    hero.handle(HERO_POS - 3);
    expect(hero.curAction).toBeInstanceOf(HeroActionAttack);
  });

  test('上锁的门、上下楼梯、炼金锅', () => {
    const { level } = scene;
    level.set(HERO_POS + 5, Terrain.LOCKED_DOOR);
    hero.handle(HERO_POS + 5);
    expect(hero.curAction).toBeInstanceOf(HeroActionUnlock);
    level.exit = HERO_POS + 6;
    hero.handle(HERO_POS + 6);
    expect(hero.curAction).toBeInstanceOf(HeroActionDescend);
    level.entrance = HERO_POS - 6;
    hero.handle(HERO_POS - 6);
    expect(hero.curAction).toBeInstanceOf(HeroActionAscend);
    level.set(HERO_POS - 5, Terrain.ALCHEMY);
    // 看得见锅时马上就操作，动作不留下。
    hero.curAction = null;
    writableGrid.passable[HERO_POS - 5] = false;
    expect(hero.handle(HERO_POS - 5)).toBe(false);
    expect(scene.view.questions).toHaveLength(1);
  });

  test('物品堆按种类决定捡、买还是开', () => {
    const { level } = scene;
    level.drop(new Food(), HERO_POS + 4);
    hero.handle(HERO_POS + 4);
    expect(hero.curAction).toBeInstanceOf(HeroActionPickUp);
    const shop = level.drop(new Food(), HERO_POS + 5);
    shop.type = HeapType.FOR_SALE;
    hero.handle(HERO_POS + 5);
    expect(hero.curAction).toBeInstanceOf(HeroActionBuy);
    level.drop(new Food(), HERO_POS + 6).type = HeapType.CHEST;
    hero.handle(HERO_POS + 6);
    expect(hero.curAction).toBeInstanceOf(HeroActionOpenChest);
  });
});

describe('各种动作', () => {
  test('走到了就准备好', () => {
    hero.curAction = new HeroActionMove(HERO_POS);
    expect(hero.act()).toBe(false);
    expect(hero.ready).toBe(true);
    expect(hero.curAction).toBeNull();
  });

  test('和旁边的角色交谈', () => {
    const friend = place(new Friend(), HERO_POS + 1);
    hero.handle(friend.pos);
    expect(friend.talked).toBe(1);
    expect(hero.ready).toBe(true);
  });

  test('看不见的交谈对象不去追', () => {
    const friend = place(new Friend(), HERO_POS + 4);
    hero.viewDistance = 1;
    hero.curAction = new HeroActionInteract(friend);
    hero.act();
    expect(hero.pos).toBe(HERO_POS);
    expect(hero.ready).toBe(true);
  });

  test('在旁边买东西会打开交易对话', () => {
    const heap = scene.level.drop(new Food(), HERO_POS + 1);
    heap.type = HeapType.FOR_SALE;
    hero.handle(HERO_POS + 1);
    expect(scene.view.questions).toHaveLength(1);
    expect(hero.ready).toBe(true);
  });

  test('捡脚下的东西并报告', () => {
    const heap = scene.level.drop(new Food(), HERO_POS);
    heap.drop(new Dart(2));
    hero.curAction = new HeroActionPickUp(HERO_POS);
    hero.act();
    expect(hero.belongings.backpack.items).toHaveLength(1);
    expect(logs()).toContain('There is something else here');
    expect(hero.curAction).toBeNull();
  });

  test('没有金钥匙打不开锁着的箱子', () => {
    scene.level.drop(new Food(), HERO_POS + 1).type = HeapType.LOCKED_CHEST;
    hero.handle(HERO_POS + 1);
    expect(logs()).toContain("This chest is locked and you don't have matching key");
    expect(hero.ready).toBe(true);
    expect(hero.cooldown()).toBe(0);
  });

  test('开箱放完动画以后消耗钥匙', () => {
    const key = new GoldenKey();
    key.depth = Dungeon.depth;
    key.collect(hero.belongings.backpack);
    const heap = scene.level.drop(new Food(), HERO_POS + 1);
    heap.type = HeapType.LOCKED_CHEST;
    hero.handle(HERO_POS + 1);
    expect(hero.cooldown()).toBeCloseTo(1);
    hero.onOperateComplete();
    expect(heap.type).toBe(HeapType.HEAP);
    expect(hero.belongings.getItem(GoldenKey)).toBeNull();
    expect(hero.curAction).toBeNull();
  });

  test('用铁钥匙开门', () => {
    scene.level.set(HERO_POS + 1, Terrain.LOCKED_DOOR);
    hero.handle(HERO_POS + 1);
    expect(logs()).toContain("You don't have a matching key");
    const key = new IronKey();
    key.depth = Dungeon.depth;
    key.collect(hero.belongings.backpack);
    hero.handle(HERO_POS + 1);
    hero.onOperateComplete();
    expect(scene.level.map[HERO_POS + 1]).toBe(Terrain.DOOR);
    expect(hero.belongings.getItem(IronKey)).toBeNull();
  });

  test('站在出口上下楼，多饿一点', () => {
    scene.level.exit = HERO_POS;
    hero.curAction = new HeroActionDescend(HERO_POS);
    hero.act();
    expect(takeChange()).toEqual({ kind: 'descend' });
    expect(hero.curAction).toBeNull();
    const hunger = hero.buff(Hunger);
    const bundle = new Bundle();
    hunger?.storeInBundle(bundle);
    expect(bundle.getFloat('level')).toBeCloseTo(Hunger.STARVING / 10);
  });

  test('第一层的上楼梯没有护身符走不了', () => {
    Dungeon.depth = 1;
    scene.level.entrance = HERO_POS;
    hero.curAction = new HeroActionAscend(HERO_POS);
    hero.act();
    expect(scene.view.questions[0]).toMatchObject({
      text: 'One does not simply leave Pixel Dungeon.',
    });
    expect(hero.ready).toBe(true);
  });

  test('带着护身符从第一层离开就通关', () => {
    Dungeon.depth = 1;
    scene.level.entrance = HERO_POS;
    new Amulet().collect(hero.belongings.backpack);
    hero.curAction = new HeroActionAscend(HERO_POS);
    scene.view.events.length = 0;
    hero.act();
    expect(events(scene.view.events, 'leave')).toEqual([{ kind: 'leave', to: 'surface' }]);
    expect(Dungeon.resultDescription).not.toBeNull();
  });

  test('其他层上楼', () => {
    scene.level.entrance = HERO_POS;
    hero.curAction = new HeroActionAscend(HERO_POS);
    hero.act();
    expect(takeChange()).toEqual({ kind: 'ascend' });
  });

  test('攻击旁边的怪物：放完动画才结算', () => {
    const mob = place(new Dweller(), HERO_POS + 1);
    lookAround();
    hero.handle(mob.pos);
    expect(hero.cooldown()).toBeCloseTo(1);
    expect(events(scene.view.events, 'act')).toMatchObject([{ pose: 'attack' }]);
    hero.onAttackComplete();
    expect(hero.curAction).toBeNull();
    expect(events(scene.view.events, 'target')).toMatchObject([{ by: 'attack' }]);
  });

  test('远处的怪物先走近', () => {
    const mob = place(new Dweller(), HERO_POS + 3);
    lookAround();
    hero.handle(mob.pos);
    expect(hero.pos).toBe(HERO_POS + 1);
  });

  test('缠住时走不动，画面抖一下', () => {
    Buff.affect(hero, Roots, 5);
    const got = eventsOf(scene.view, () => {
      hero.handle(HERO_POS + 3);
    });
    expect(hero.pos).toBe(HERO_POS);
    expect(events(got, 'shake')).toHaveLength(1);
  });

  test('只在看过的格子里找路', () => {
    scene.level.visited.fill(false);
    hero.handle(HERO_POS + 3);
    expect(hero.pos).toBe(HERO_POS);
    expect(hero.ready).toBe(true);
  });

  test('操作动画放完，没有动作时只结束回合', () => {
    hero.curAction = null;
    hero.onOperateComplete();
    expect(hero.curAction).toBeNull();
  });
});

describe('休息、搜索和打断', () => {
  test('瘫痪时丢掉动作', () => {
    Buff.affect(hero, Paralysis, 3);
    hero.curAction = new HeroActionMove(HERO_POS + 3);
    hero.act();
    expect(hero.curAction).toBeNull();
    expect(hero.pos).toBe(HERO_POS);
  });

  test('休息一回合说 ...', () => {
    hero.rest(false);
    expect(hero.restoreHealth).toBe(false);
    expect(events(scene.view.events, 'text')).toMatchObject([{ text: '...' }]);
  });

  test('休息到回满：满血后准备好', () => {
    hero.HP = 10;
    hero.rest(true);
    hero.act();
    expect(hero.restoreHealth).toBe(true);
    expect(hero.ready).toBe(false);
    hero.HP = hero.HT;
    hero.act();
    expect(hero.restoreHealth).toBe(false);
    expect(hero.ready).toBe(true);
  });

  test('看到新的敌人时打断动作和休息', () => {
    place(new Dweller(), HERO_POS + 5);
    hero.restoreHealth = true;
    hero.curAction = new HeroActionMove(HERO_POS + 10);
    hero.act();
    expect(hero.restoreHealth).toBe(false);
    expect(hero.lastAction).toBeInstanceOf(HeroActionMove);
    expect(hero.visibleEnemies()).toBe(1);
    expect(hero.visibleEnemy(3).name).toBe('dweller');
  });

  test('打断后可以接着做', () => {
    hero.curAction = new HeroActionMove(HERO_POS + 3);
    hero.interrupt();
    hero.resume();
    expect(hero.pos).toBe(HERO_POS + 1);
    expect(hero.lastAction).toBeNull();
  });

  test('目的地就是脚下时不记下来', () => {
    hero.curAction = new HeroActionMove(HERO_POS);
    hero.interrupt();
    expect(hero.lastAction).toBeNull();
  });

  test('主动搜索找出暗门，花两回合或四回合', () => {
    scene.level.set(HERO_POS + 1, Terrain.SECRET_DOOR);
    writableGrid.secret[HERO_POS + 1] = true;
    hero.curAction = new HeroActionMove(HERO_POS + 9);
    expect(hero.search(true)).toBe(true);
    expect(scene.level.map[HERO_POS + 1]).toBe(Terrain.DOOR);
    expect([2, 4]).toContain(hero.cooldown());
    expect(logs()).toContain('You noticed something');
    expect(hero.curAction).toBeNull();
    expect(events(scene.view.events, 'searched')).toHaveLength(9);
  });

  test('主动搜索什么也没有时花两回合', () => {
    expect(hero.search(true)).toBe(false);
    expect(hero.cooldown()).toBe(2);
  });

  test('顺便搜索不花时间也不找隐藏的物品堆', () => {
    scene.level.drop(new Food(), HERO_POS + 1).type = HeapType.HIDDEN;
    expect(hero.search(false)).toBe(false);
    expect(hero.cooldown()).toBe(0);
    expect(hero.search(true)).toBe(true);
  });
});

describe('战斗数值和受伤', () => {
  test('力量超过 10 时空手伤害随力量', () => {
    hero.STRValue = 10;
    expect(hero.damageRoll()).toBe(1);
    hero.weakened = true;
    expect(hero.STR()).toBe(8);
  });

  test('受伤打断回满休息', () => {
    hero.restoreHealth = true;
    hero.damage(3, {});
    expect(hero.restoreHealth).toBe(false);
    expect(hero.HP).toBe(27);
  });

  test('狂战士血量低时狂怒', () => {
    hero.subClass = HeroSubClass.BERSERKER;
    hero.damage(5, {});
    expect(hero.buff(Fury)).toBeNull();
    hero.damage(20, {});
    expect(hero.buff(Fury)).not.toBeNull();
    expect(logs()).toContain('You become furious!');
  });

  test.each([
    [0, 1],
    [1, 1],
    [2, 14 / 16],
    [3, 13 / 16],
    [8, 8 / 16],
  ])('狂战士身边八格有 %i 个角色时，攻击耗时乘 %f', (count, factor) => {
    hero.subClass = HeroSubClass.BERSERKER;
    // 不分敌友：单数放怪，双数放不打人的 NPC。斜角也算。
    LevelGrid.NEIGHBOURS8.slice(0, count).forEach((offset, i) => {
      place(i % 2 === 0 ? new Dweller() : new Friend(), HERO_POS + offset);
    });
    // 两格以外的不算。
    place(new Dweller(), HERO_POS + 2);
    expect(hero.attackDelay()).toBe(factor);
  });

  test('减耗时乘在武器的耗时上，远程武器也算；不是狂战士时不减', () => {
    for (const offset of LevelGrid.NEIGHBOURS8.slice(0, 3)) {
      place(new Dweller(), HERO_POS + offset);
    }
    const dart = new Dart();
    vi.spyOn(dart, 'speedFactor').mockReturnValue(3);
    hero.rangedWeapon = dart;
    expect(hero.attackDelay()).toBe(3);
    hero.subClass = HeroSubClass.GLADIATOR;
    expect(hero.attackDelay()).toBe(3);
    hero.subClass = HeroSubClass.BERSERKER;
    expect(hero.attackDelay()).toBe((3 * 13) / 16);
  });

  test('带着献祭标记时，空手攻击也把目标标记 5 回合', () => {
    const plain = place(new Dweller(), HERO_POS + 1);
    hero.attackProc(plain, 1);
    expect(plain.buff(Marked)).toBeNull();
    Buff.prolong(hero, Marked, 2);
    hero.attackProc(plain, 1);
    expect(plain.buff(Marked)?.cooldown()).toBe(5);
  });

  test('加上状态时报告，燃烧还打断动作', () => {
    hero.curAction = new HeroActionMove(HERO_POS + 3);
    Buff.affect(hero, Burning);
    expect(logs()).toContain('You catch fire!');
    expect(hero.curAction).toBeNull();
    hero.curAction = new HeroActionMove(HERO_POS + 3);
    Buff.affect(hero, Roots, 1);
    expect(hero.curAction).not.toBeNull();
  });

  test('毫无装备时的防御', () => {
    expect(hero.defenseSkill(hero)).toBe(5);
    hero.paralysed = true;
    expect(hero.defenseSkill(hero)).toBe(2);
    expect(hero.dr()).toBe(0);
  });
});

describe('经验和升级', () => {
  test('升级加生命和命中闪避', () => {
    hero.earnExp(10 + 15 + 3);
    expect(hero.lvl).toBe(3);
    expect(hero.exp).toBe(3);
    expect(hero.HT).toBe(40);
    expect(hero.HP).toBe(40);
    expect(hero.attackSkill(null)).toBe(12);
    expect(hero.maxExp()).toBe(20);
    expect(logs()).toHaveLength(1);
  });

  test('术士得到经验时回血', () => {
    hero.subClass = HeroSubClass.WARLOCK;
    Dungeon.depth = 11;
    hero.HP = 10;
    hero.earnExp(1);
    expect(hero.HP).toBe(13);
  });
});

describe('死亡和复活', () => {
  test('没有护身灵药就真的死了', () => {
    new Food().collect(hero.belongings.backpack);
    hero.damage(100, {});
    expect(hero.isAlive()).toBe(false);
    expect(events(scene.view.events, 'gameOver')).toHaveLength(1);
    // 背包里的东西撒到旁边，背包本身不变。
    expect(hero.belongings.backpack.items).toHaveLength(1);
    expect(scene.level.heaps.size()).toBe(1);
  });

  test('死因实现了 onDeath 时调用它', () => {
    let called = 0;
    hero.HP = 0;
    hero.die({
      onDeath: () => {
        called += 1;
      },
    });
    expect(called).toBe(1);
  });

  test('有护身灵药时问要不要复活', () => {
    new Ankh().collect(hero.belongings.backpack);
    hero.damage(100, {});
    expect(events(scene.view.events, 'gameOver')).toHaveLength(0);
    const question = scene.view.questions[0];
    expect(question).toMatchObject({ kind: 'dialog', closable: false });
    answerQuestion(question?.id ?? -1, { option: 0 });
    expect(Statistics.ankhsUsed).toBe(1);
    expect(takeChange()).toEqual({ kind: 'resurrect' });
  });

  test('不接受复活就进排行榜并死去', () => {
    new Ankh().collect(hero.belongings.backpack);
    hero.damage(100, {});
    answerQuestion(scene.view.questions[0]?.id ?? -1, { option: 1 });
    expect(events(scene.view.events, 'gameOver')).toHaveLength(1);
  });

  test('放弃复活', () => {
    new Ankh().collect(hero.belongings.backpack);
    hero.damage(100, {});
    abandonResurrect();
    expect(scene.view.withdrawn).toHaveLength(1);
    expect(events(scene.view.events, 'gameOver')).toHaveLength(1);
  });

  test('复活时丢掉没装备的东西和本层的钥匙', () => {
    new Food().collect(hero.belongings.backpack);
    const here = new IronKey();
    here.depth = 3;
    here.collect(hero.belongings.backpack);
    const there = new IronKey();
    there.depth = 2;
    there.collect(hero.belongings.backpack);
    Dungeon.gold = 50;
    hero.exp = 4;
    hero.HP = 0;
    hero.resurrect(3);
    expect(hero.HP).toBe(hero.HT);
    expect(Dungeon.gold).toBe(0);
    expect(hero.exp).toBe(0);
    expect([...hero.belongings]).toEqual([there]);
    expect(hero.buff(Regeneration)).not.toBeNull();
    expect(hero.buff(Hunger)).not.toBeNull();
  });
});

describe('存档', () => {
  test('读回数值、职业和背包', () => {
    hero.heroClass = HeroClass.MAGE;
    hero.subClass = HeroSubClass.WARLOCK;
    hero.lvl = 4;
    hero.exp = 2;
    hero.STRValue = 13;
    new Food().collect(hero.belongings.backpack);
    const bundle = new Bundle();
    hero.storeInBundle(bundle);
    const copy = new Hero();
    copy.restoreFromBundle(bundle);
    expect([copy.heroClass, copy.subClass, copy.lvl, copy.exp, copy.STRValue]).toEqual([
      HeroClass.MAGE,
      HeroSubClass.WARLOCK,
      4,
      2,
      13,
    ]);
    expect(copy.belongings.backpack.items).toHaveLength(1);
    expect(copy.className()).toBe('warlock');
  });
});

describe('四种职业开局', () => {
  test.each([
    [HeroClass.WARRIOR, 11, 20],
    [HeroClass.MAGE, 10, 20],
    [HeroClass.ROGUE, 10, 20],
    [HeroClass.HUNTRESS, 10, 15],
  ])('%s', (cl, strength, ht) => {
    const fresh = new Hero();
    Dungeon.hero = fresh;
    initHero(cl, fresh);
    expect(fresh.STRValue).toBe(strength);
    expect(fresh.HT).toBe(ht);
    expect(fresh.belongings.weapon).not.toBeNull();
    expect(fresh.belongings.armor).not.toBeNull();
    const slot = QuickSlot.primaryValue;
    if (cl === HeroClass.WARRIOR || cl === HeroClass.ROGUE) {
      expect(slot).toBe(Dart);
    } else if (cl === HeroClass.HUNTRESS) {
      expect(slot).toBeInstanceOf(Boomerang);
    } else {
      expect(slot).toBeInstanceOf(Wand);
    }
  });
});
