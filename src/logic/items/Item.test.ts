// 覆盖：[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#L56-L70,AC_DROP,AC_THROW,defaultAction,name,image,stackable,quantity,level,durability,levelKnown,cursed,cursedKnown,unique,itemComparator,actions,doPickUp,doDrop,doThrow,execute,onThrow,collect,detach,detachAll,onDetach,effectiveLevel,upgrade,degrade,use,isBroken,getBroken,fix,polish,maxDurability,visiblyUpgraded,visiblyCursed,visiblyBroken,isUpgradable,isIdentified,isEquipped,identify,evoke,toString,trueName,glowing,info,desc,price,considerState,virtual,random,status,updateQuickslot,QUANTITY,LEVEL,LEVEL_KNOWN,CURSED,CURSED_KNOWN,DURABILITY,storeInBundle,restoreFromBundle,cast,curUser,curItem,thrower)。

import { Actor } from '@logic/actors/Actor';
import { GameScene } from '@logic/GameScene';
import { Rat } from '@logic/actors/mobs/Rat';
import { Badges } from '@logic/Badges';
import type { DegradationKind } from '@logic/items/Item';
import type { ItemWorld } from '@logic/testing/item-world';
import { ItemCategory } from '@content/ItemCategory';
import { GLog } from '@logic/GLog';
import { Bag } from '@logic/items/bags/Bag';
import { Item } from '@logic/items/Item';
import { files } from '@logic/outside';
import { answerQuestion, cancelCellQuestion } from '@logic/questions';
import { QuickSlot } from '@logic/QuickSlot';
import { HERO_CELL, newItemWorld } from '@logic/testing/item-world';
import { finishWait } from '@logic/waits';
import { beforeEach, describe, expect, test, vi } from 'vitest';

class Stone extends Item {
  detached = 0;

  constructor() {
    super();
    this.nameValue = 'stone';
    this.imageValue = 3;
    this.stackable = true;
  }

  override onDetach(): void {
    this.detached += 1;
  }
}

class BigStone extends Stone {}

class Blade extends Item {
  brokenTimes = 0;
  kind: DegradationKind | null = 'weapon';

  constructor() {
    super();
    this.nameValue = 'blade';
  }

  override category(): ItemCategory {
    return ItemCategory.WEAPON;
  }

  override maxDurabilityAt(lvl: number): number {
    return 20 - lvl;
  }

  override getBroken(): void {
    this.brokenTimes += 1;
  }

  protected override degradationKind(): DegradationKind | null {
    return this.kind;
  }
}

class StoneBag extends Bag {
  constructor() {
    super();
    this.size = 1;
  }

  override grab(item: Item): boolean {
    return item instanceof Stone;
  }
}

let world: ItemWorld;
let log: string[];
beforeEach(() => {
  world = newItemWorld();
  log = [];
  GLog.update.removeAll();
  GLog.update.add({
    onSignal: ({ kind, text }) => {
      log.push(`${kind} ${text}`);
    },
  });
});

const kinds = (): string[] => world.view.events.map(({ kind }) => kind);

function many(item: Item, quantity: number): Item {
  item.setQuantity(quantity);
  return item;
}

describe('显示', () => {
  test('默认值', () => {
    const item = new Item();
    expect(item.name()).toBe('smth');
    expect(item.trueName()).toBe('smth');
    expect(item.image()).toBe(0);
    expect(item.quantity()).toBe(1);
    expect(item.level()).toBe(0);
    expect(item.durability()).toBe(1);
    expect(item.defaultAction).toBeNull();
    expect([item.stackable, item.levelKnown, item.cursed, item.cursedKnown, item.unique]).toEqual([
      false,
      false,
      false,
      false,
      false,
    ]);
    expect(item.isUpgradable()).toBe(true);
    expect(item.isEquipped(world.hero)).toBe(false);
    expect(item.isBag()).toBe(false);
    expect(item.category()).toBe('MISC');
    expect(item.glowing()).toBeNull();
    expect(item.info()).toBe('');
    expect(item.price()).toBe(0);
    expect(item.random()).toBe(item);
    expect(item.look()).toEqual({ image: 0, glowing: null });
  });

  test('info 默认就是 desc', () => {
    class Described extends Item {
      override desc(): string {
        return 'text';
      }
    }
    expect(new Described().info()).toBe('text');
  });

  test('actions 每次给出新的列表', () => {
    const item = new Item();
    expect(item.actions(world.hero)).toEqual(['DROP', 'THROW']);
    item.actions(world.hero).pop();
    expect(item.actions(world.hero)).toEqual(['DROP', 'THROW']);
  });

  test('全名带上知道的等级和数量', () => {
    const item = new Stone();
    expect(String(item)).toBe('stone');
    item.setLevel(2);
    expect(String(item)).toBe('stone');
    item.levelKnown = true;
    expect(String(item)).toBe('stone+2');
    item.setQuantity(3);
    expect(String(item)).toBe('stone+2 x3');
    item.setLevel(-1);
    expect(String(item)).toBe('stone-1 x3');
    item.setLevel(0);
    expect(String(item)).toBe('stone x3');
  });

  test('数量不是 1 时才显示数量，0 也显示', () => {
    expect(new Stone().status()).toBeNull();
    expect(many(new Stone(), 5).status()).toBe('5');
    expect(Item.virtual(Stone).status()).toBe('0');
  });

  test('virtual 造出数量是 0 的同类物品', () => {
    const item = Item.virtual(Stone);
    expect(item).toBeInstanceOf(Stone);
    expect(item.quantity()).toBe(0);
  });

  test('evoke 在英雄身上放特效', () => {
    Item.evoke(world.hero);
    expect(world.view.events).toEqual([
      expect.objectContaining({ kind: 'particles', name: 'evoke', count: 5 }),
    ]);
  });
});

describe('等级、耐久、鉴定', () => {
  test('升级去掉诅咒、补满耐久', () => {
    const item = new Blade();
    item.cursed = true;
    item.levelKnown = true;
    item.setLevel(1);
    item.use();
    expect(item.upgrade()).toBe(item);
    expect([item.level(), item.cursed, item.cursedKnown, item.durability()]).toEqual([
      2,
      false,
      true,
      18,
    ]);
  });

  test('降级不改诅咒，可以是负数', () => {
    const item = new Blade();
    item.cursed = true;
    expect(item.degradeBy(2)).toBe(item);
    expect([item.level(), item.cursed, item.cursedKnown, item.durability()]).toEqual([
      -2,
      true,
      false,
      22,
    ]);
  });

  test('多次升级逐次调用子类的 upgrade，0 次什么也不做', () => {
    const item = new Blade();
    const upgrade = vi.spyOn(item, 'upgrade');
    item.upgradeBy(3);
    expect(upgrade).toHaveBeenCalledTimes(3);
    expect(item.level()).toBe(3);
    item.upgradeBy(0).degradeBy(0);
    expect(item.level()).toBe(3);
  });

  test('等级不大于 0 时不消耗耐久', () => {
    const item = new Blade();
    item.use();
    expect(item.durability()).toBe(20);
  });

  test('掉到警告线以下的那一次发警告，不知道等级时不发', () => {
    // 上限 19，警告线是 19 / 6 截断得到的 3。
    const use = (known: boolean): string[] => {
      log = [];
      const item = new Blade();
      item.setLevel(1);
      item.fix();
      item.levelKnown = known;
      for (let left = 19; left > 3; left -= 1) {
        item.use();
      }
      expect(item.durability()).toBe(3);
      expect(log).toEqual([]);
      item.use();
      expect(item.durability()).toBe(2);
      const first = log;
      log = [];
      item.use();
      expect(log).toEqual([]);
      return first;
    };
    expect(use(true)).toEqual([
      'warning Because of frequent use, your blade is going to break soon.',
    ]);
    expect(use(false)).toEqual([]);
  });

  function wearOut(item: Blade): void {
    item.setLevel(1);
    item.fix();
    for (let i = 0; i < 18; i += 1) {
      item.use();
    }
    log = [];
    world.view.events.length = 0;
    item.use();
  }

  test('损坏时打断英雄、写日志、放特效，以后不再消耗', () => {
    const item = new Blade();
    item.levelKnown = true;
    const interrupt = vi.spyOn(world.hero, 'interrupt');
    wearOut(item);
    expect(item.isBroken()).toBe(true);
    expect(item.brokenTimes).toBe(1);
    expect(item.effectiveLevel()).toBe(0);
    expect(item.level()).toBe(1);
    expect(interrupt).toHaveBeenCalledTimes(1);
    expect(log).toEqual(['negative Because of frequent use, your blade has broken.']);
    expect(world.view.events).toEqual([
      {
        kind: 'broken',
        at: { char: world.hero.sprite.ref, part: 'above' },
        shape: 'weapon',
      },
      { kind: 'sound', name: 'snd_degrade.mp3' },
    ]);
    item.use();
    expect(item.durability()).toBe(0);
    expect(item.brokenTimes).toBe(1);
  });

  test('不知道等级时损坏，只调用 getBroken', () => {
    const item = new Blade();
    wearOut(item);
    expect(item.brokenTimes).toBe(1);
    expect(log).toEqual([]);
    expect(world.view.events).toEqual([]);
  });

  test('没有对应特效的物品损坏时只有声音', () => {
    const item = new Blade();
    item.kind = null;
    item.levelKnown = true;
    wearOut(item);
    expect(kinds()).toEqual(['sound']);
  });

  test('polish 加一点，不超过上限；fix 补满', () => {
    const item = new Blade();
    item.setLevel(1);
    item.fix();
    item.polish();
    expect(item.durability()).toBe(19);
    item.use();
    item.use();
    item.polish();
    expect(item.durability()).toBe(18);
    item.fix();
    expect(item.durability()).toBe(19);
    expect(item.effectiveLevel()).toBe(1);
  });

  test('看得到的等级、诅咒、损坏', () => {
    const item = new Blade();
    item.cursed = true;
    item.setLevel(2);
    expect([item.visiblyUpgraded(), item.visiblyCursed()]).toEqual([0, false]);
    expect(item.isIdentified()).toBe(false);
    item.levelKnown = true;
    expect(item.isIdentified()).toBe(false);
    expect(item.identify()).toBe(item);
    expect(item.isIdentified()).toBe(true);
    expect([item.visiblyUpgraded(), item.visiblyCursed(), item.visiblyBroken()]).toEqual([
      2,
      true,
      false,
    ]);
    const broken = new Blade();
    wearOut(broken);
    expect(broken.visiblyBroken()).toBe(false);
    broken.levelKnown = true;
    expect(broken.visiblyBroken()).toBe(true);
  });

  test('considerState 每一步都截断，最少是 1', () => {
    const item = new Blade();
    expect(item.considerState(15)).toBe(15);
    item.cursed = true;
    expect(item.considerState(15)).toBe(15);
    item.cursedKnown = true;
    expect(item.considerState(15)).toBe(7);
    item.setLevel(2);
    expect(item.considerState(15)).toBe(7);
    item.levelKnown = true;
    expect(item.considerState(15)).toBe(21);
    item.setLevel(-1);
    expect(item.considerState(15)).toBe(3);
    expect(item.considerState(1)).toBe(1);
    const broken = new Blade();
    broken.levelKnown = true;
    wearOut(broken);
    // 15 * 2 / 2 是整除，用 0 级以上的奇数结果验证截断：等级 2，15 * 3 / 2。
    broken.setLevel(2);
    expect(broken.considerState(15)).toBe(22);
  });
});

describe('放进背包、取出', () => {
  test('已经在里面时什么也不做', () => {
    const { backpack } = world.hero.belongings;
    const item = many(new Stone(), 2);
    expect(item.collect(backpack)).toBe(true);
    expect(item.collect(backpack)).toBe(true);
    expect(backpack.items).toEqual([item]);
    expect(item.quantity()).toBe(2);
  });

  test('同一个类才合并，子类不算；合并以后自己不在背包里', () => {
    const { backpack } = world.hero.belongings;
    const first = many(new Stone(), 2);
    const big = new BigStone();
    const second = many(new Stone(), 3);
    for (const item of [first, big, second]) {
      expect(item.collect(backpack)).toBe(true);
    }
    expect(backpack.items).toEqual([first, big]);
    expect(first.quantity()).toBe(5);
    expect(backpack.items.includes(second)).toBe(false);
  });

  test('不能堆叠的不合并', () => {
    const { backpack } = world.hero.belongings;
    new Blade().collect(backpack);
    new Blade().collect(backpack);
    expect(backpack.items).toHaveLength(2);
  });

  test('按大类排序，同类里新来的在后面', () => {
    const { backpack } = world.hero.belongings;
    const misc = new Item();
    const blade = new Blade();
    const blade2 = new Blade();
    for (const item of [misc, blade, blade2]) {
      item.collect(backpack);
    }
    expect(backpack.items.map((item) => [misc, blade, blade2].indexOf(item))).toEqual([1, 2, 0]);
  });

  test('正好放满，再放就失败并写日志', () => {
    const { backpack } = world.hero.belongings;
    backpack.size = 2;
    expect(new Blade().collect(backpack)).toBe(true);
    expect(new Blade().collect(backpack)).toBe(true);
    expect(new Blade().collect(backpack)).toBe(false);
    expect(log).toEqual(['negative Your pack is too full for the blade']);
    // 能合并的不占位置。
    backpack.size = 3;
    new Stone().collect(backpack);
    expect(new Stone().collect(backpack)).toBe(true);
  });

  test('小包肯收就放进小包，collect 执行两次；小包满了不退回外层', () => {
    const { backpack } = world.hero.belongings;
    const bag = new StoneBag();
    bag.collect(backpack);
    const item = new Stone();
    const collect = vi.spyOn(item, 'collect');
    expect(item.collect(backpack)).toBe(true);
    expect(collect.mock.calls).toEqual([[backpack], [bag]]);
    expect(bag.items).toEqual([item]);
    expect(backpack.items).toEqual([bag]);

    expect(new BigStone().collect(backpack)).toBe(false);
    expect(backpack.items).toEqual([bag]);
  });

  test('collectToBackpack 放进当前英雄的背包', () => {
    const item = new Item();
    expect(item.collectToBackpack()).toBe(true);
    expect(world.hero.belongings.backpack.items).toEqual([item]);
  });

  test('取出一个：大于 1 时造一个新的，两边都调用 onDetach 的是新的', () => {
    const { backpack } = world.hero.belongings;
    const item = new Stone();
    item.setQuantity(2);
    item.setLevel(3);
    item.collect(backpack);
    world.view.events.length = 0;
    const one = item.detach(null);
    expect(one).not.toBe(item);
    expect(one).toBeInstanceOf(Stone);
    expect([one?.quantity(), one?.level(), one?.detached]).toEqual([1, 0, 1]);
    expect([item.quantity(), item.detached]).toEqual([1, 0]);

    expect(item.detach(backpack)).toBe(item);
    expect(item.detached).toBe(1);
    expect(backpack.items).toEqual([]);
    expect(kinds()).toEqual(['quickslotChanged']);
  });

  test('数量是 0 时取不出来，返回 null', () => {
    expect(Item.virtual(Stone).detach(world.hero.belongings.backpack)).toBeNull();
  });

  test('整堆取出会到小包里找；不在背包里时不调用 onDetach', () => {
    const { backpack } = world.hero.belongings;
    const bag = new StoneBag();
    bag.collect(backpack);
    const other = new Blade();
    other.collect(backpack);
    const item = new Stone();
    item.collect(backpack);
    expect(item.detachAll(backpack)).toBe(item);
    expect(bag.items).toEqual([]);
    expect(item.detached).toBe(1);
    expect(item.detachAll(backpack)).toBe(item);
    expect(item.detached).toBe(1);
    expect(backpack.items).toHaveLength(2);
  });
});

describe('动作', () => {
  test('execute 记下使用者和物品，不认识的动作什么也不做', () => {
    const item = new Item();
    item.execute(world.hero, 'NOTHING');
    expect(Item.curUserOrNull).toBe(world.hero);
    expect(Item.curItemOrNull).toBe(item);
    expect(world.view.events).toEqual([]);
  });

  test('executeDefault 执行默认动作，没有默认动作时抛错', () => {
    const item = new Item();
    expect(() => {
      item.executeDefault(world.hero);
    }).toThrow();
    item.defaultAction = Item.AC_THROW;
    item.executeDefault(world.hero);
    expect(world.view.questions).toHaveLength(1);
  });

  test('捡起：放得进去才花时间', () => {
    const spend = vi.spyOn(world.hero, 'spendAndNext');
    const item = new Stone();
    expect(item.doPickUp(world.hero)).toBe(true);
    expect(spend.mock.calls).toEqual([[1]]);
    expect(world.view.events.slice(-2)).toEqual([
      { kind: 'pickedUp', look: { image: 3, glowing: null } },
      { kind: 'sound', name: 'snd_item.mp3' },
    ]);

    world.hero.belongings.backpack.size = 0;
    expect(new Blade().doPickUp(world.hero)).toBe(false);
    expect(spend).toHaveBeenCalledTimes(1);
  });

  test('丢下整堆', () => {
    const item = many(new Stone(), 4);
    item.collectToBackpack();
    const spend = vi.spyOn(world.hero, 'spendAndNext');
    item.execute(world.hero, 'DROP');
    expect(spend.mock.calls).toEqual([[0.5]]);
    expect(world.hero.belongings.backpack.items).toEqual([]);
    const heap = world.level.heaps.get(HERO_CELL);
    expect(heap?.items).toEqual([item]);
    expect(world.view.events).toContainEqual({
      kind: 'heapDropped',
      cell: HERO_CELL,
      from: HERO_CELL,
      gold: false,
    });
  });

  test('投掷：先问一格，飞到以后才取出、落地、花时间', () => {
    const item = many(new Stone(), 2);
    item.collectToBackpack();
    world.view.events.length = 0;
    const spend = vi.spyOn(world.hero, 'spendAndNext');

    item.execute(world.hero, 'THROW');
    expect(world.view.questions).toEqual([
      { kind: 'cell', id: 1, prompt: 'Choose direction of throw' },
    ]);
    const cell = HERO_CELL + 3;
    answerQuestion(1, { cell });

    const missile = world.view.events.find((event) => event.kind === 'missile');
    expect(world.view.events).toEqual([
      expect.objectContaining({ kind: 'act', pose: 'zap', cell }),
      { kind: 'sound', name: 'snd_miss.mp3', volume: 0.6, rate: 1.5 },
      { kind: 'target', char: null, by: 'item' },
      {
        kind: 'missile',
        from: HERO_CELL,
        to: cell,
        look: { image: 3, glowing: null },
        wait: missile?.wait,
      },
    ]);
    expect(world.hero.ready).toBe(false);
    expect(item.quantity()).toBe(2);
    expect(spend).not.toHaveBeenCalled();

    finishWait(missile?.wait ?? -1);
    expect(item.quantity()).toBe(1);
    expect(world.level.heaps.get(cell)?.peek()?.quantity()).toBe(1);
    expect(spend.mock.calls).toEqual([[1]]);
    expect(world.view.events).toContainEqual({
      kind: 'heapDropped',
      cell,
      from: cell,
      gold: false,
    });
  });

  test('取消选格子时什么也不发生', () => {
    const item = new Stone();
    item.collectToBackpack();
    world.view.events.length = 0;
    item.execute(world.hero, 'THROW');
    cancelCellQuestion();
    expect(world.view.events).toEqual([]);
  });

  test('没有使用者时读 curUser 抛错', () => {
    Item.curUserOrNull = null;
    const item = new Stone();
    item.doThrow(world.hero);
    expect(() => {
      answerQuestion(1, { cell: 5 });
    }).toThrow();
  });
});

describe('快捷栏和存档', () => {
  test('能堆叠的按类判断，不能堆叠的按对象判断', () => {
    const stone = new Stone();
    const blade = new Blade();
    const changes = (item: Item): number => {
      world.view.events.length = 0;
      item.updateQuickslot();
      return world.view.events.length;
    };
    expect([changes(stone), changes(blade)]).toEqual([0, 0]);
    QuickSlot.primaryValue = Stone;
    QuickSlot.secondaryValue = blade;
    expect([changes(new Stone()), changes(new BigStone())]).toEqual([1, 0]);
    expect([changes(blade), changes(new Blade())]).toEqual([1, 0]);
  });

  function copy(item: Item, into: Item): Item {
    const bundle = files.newBundle();
    item.storeInBundle(bundle);
    into.restoreFromBundle(bundle);
    return into;
  }

  test('存取全部数据，等级逐级升上去', () => {
    const item = new Blade();
    item.upgradeBy(2);
    item.levelKnown = true;
    item.cursed = true;
    item.setQuantity(7);
    item.use();
    const into = new Blade();
    const upgrade = vi.spyOn(into, 'upgrade');
    copy(item, into);
    expect(upgrade).toHaveBeenCalledTimes(2);
    expect([into.level(), into.levelKnown, into.cursed, into.cursedKnown]).toEqual([
      2,
      true,
      true,
      true,
    ]);
    expect([into.quantity(), into.durability()]).toEqual([7, 17]);
  });

  test.each([1, 0, -1])('%i 级读回来还是这个级别，知道有没有诅咒也带着', (level) => {
    const item = new Blade();
    if (level > 0) {
      item.upgradeBy(level);
    } else {
      item.degradeBy(-level);
    }
    item.cursedKnown = true;
    const into = copy(item, new Blade());
    expect([into.level(), into.cursedKnown]).toEqual([level, true]);
  });

  test('负的等级用降级恢复，知不知道诅咒照旧', () => {
    const item = new Blade();
    item.degradeBy(2);
    item.cursed = true;
    const into = copy(item, new Blade());
    expect([into.level(), into.cursed, into.cursedKnown, into.levelKnown]).toEqual([
      -2,
      true,
      false,
      false,
    ]);
  });

  test('键名和原版相同；不能升级的不写耐久', () => {
    class Plain extends Item {
      override isUpgradable(): boolean {
        return false;
      }
    }
    const bundle = files.newBundle();
    new Item().storeInBundle(bundle);
    expect(bundle.fields()).toEqual([
      'quantity',
      'level',
      'levelKnown',
      'cursed',
      'cursedKnown',
      'durability',
    ]);
    const plain = files.newBundle();
    new Plain().storeInBundle(plain);
    expect(plain.contains('durability')).toBe(false);
    const into = new Plain();
    into.restoreFromBundle(plain);
    expect(into.durability()).toBe(1);
  });

  test('记下自己在不在快捷栏里', () => {
    const item = new Blade();
    QuickSlot.primaryValue = item;
    const bundle = files.newBundle();
    item.storeInBundle(bundle);
    QuickSlot.primaryValue = null;
    const into = new Blade();
    into.restoreFromBundle(bundle);
    expect(QuickSlot.primaryValue).toBe(into);
  });
});

// 原版 collect 和 detach 里顺带做的事。
describe('放进和取出时顺带做的事', () => {
  test('新放进去时检查徽章、刷新快捷栏；合并时刷新原来那件', () => {
    const badge = vi.spyOn(Badges, 'validateItemLevelAquired');
    const refresh = vi.spyOn(QuickSlot, 'refresh');
    const first = new Stone();
    first.collectToBackpack();
    expect(badge).toHaveBeenCalledWith(first);
    expect(refresh).toHaveBeenCalled();
    const update = vi.spyOn(first, 'updateQuickslot');
    new Stone().collectToBackpack();
    expect(update).toHaveBeenCalled();
  });

  test('英雄死了就不检查徽章', () => {
    world.hero.HP = 0;
    const badge = vi.spyOn(Badges, 'validateItemLevelAquired');
    new Stone().collectToBackpack();
    expect(badge).not.toHaveBeenCalled();
  });

  test('整件取出只拿走自己', () => {
    const { backpack } = world.hero.belongings;
    const [a, b] = [new Blade(), new Blade()];
    a.collectToBackpack();
    b.collectToBackpack();
    a.detachAll(backpack);
    expect(backpack.items).toEqual([b]);
  });

  test('从一叠里取一个时刷新快捷栏', () => {
    const item = many(new Stone(), 3);
    item.collectToBackpack();
    const update = vi.spyOn(item, 'updateQuickslot');
    item.detach(world.hero.belongings.backpack);
    expect(update).toHaveBeenCalled();
  });

  test('两个时名字带数量', () => {
    expect(String(many(new Stone(), 2))).toBe('stone x2');
    const upgraded = many(new Stone(), 2);
    upgraded.upgrade();
    upgraded.levelKnown = true;
    expect(String(upgraded)).toBe('stone+1 x2');
  });

  // 原版 Ballistica.cast(…, false, true)：投出去的东西停在第一个角色身上。
  test('投掷停在路上的角色身上', () => {
    const rat = new Rat();
    rat.pos = HERO_CELL + 2;
    GameScene.addMob(rat);
    Actor.occupyCell(rat);
    const zap = vi.spyOn(world.hero.sprite, 'zap');
    new Stone().cast(world.hero, HERO_CELL + 4);
    expect(zap).toHaveBeenCalledWith(HERO_CELL + 2);
  });
});
