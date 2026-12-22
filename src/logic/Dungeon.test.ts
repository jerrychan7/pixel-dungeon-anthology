// 覆盖：[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#isChallenged,shopOnLevel,bossLevel,dropToChasm,posNeeded,souNeeded,soeNeeded,chance,fail,win,observe,findPath,flee)。

/* oxlint-disable typescript/no-unsafe-type-assertion, typescript/consistent-type-assertions, eslint-js/no-restricted-syntax -- 这个文件用只带所需成员的假对象代替英雄、物品、关卡，类型上只能强转。 */
import type { Hero } from '@logic/actors/hero/Hero';
import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { Actor } from './actors/Actor';
import { Badges } from './Badges';
import { fillClasses } from './classes';
import { Dungeon } from './Dungeon';
import { GameScene } from './GameScene';
import { LevelGrid, writableGrid } from './levels/LevelGrid';
import { Random } from './outside';
import { PathFinder } from './PathFinder';
import { FakeView } from './testing/FakeView';
import { resetLogic } from './testing/reset-logic';

class Ankh {}
class Amok {}
class Rage {}

const submit = vi.fn<(win: boolean) => void>();
let view: FakeView;

beforeEach(() => {
  vi.restoreAllMocks();
  submit.mockReset();
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  fillClasses({ Ankh, Amok, Rage, Rankings: { submit } } as unknown as Parameters<
    typeof fillClasses
  >[0]);
  Badges.loadGlobal();
});

test('层数上的几个判断', () => {
  const depths = Array.from({ length: 27 }, (_, depth) => depth);
  expect(depths.filter((depth) => Dungeon.bossLevel(depth))).toEqual([5, 10, 15, 20, 25]);
  Dungeon.depth = 10;
  expect(Dungeon.bossLevel()).toBe(true);
  expect(
    depths.filter((depth) => {
      Dungeon.depth = depth;
      return Dungeon.shopOnLevel();
    }),
  ).toEqual([6, 11, 16]);
  Dungeon.challenges = 5;
  expect([1, 2, 4].map((mask) => Dungeon.isChallenged(mask))).toEqual([true, false, true]);
});

describe('定额', () => {
  // [层数, 已经放过的个数, 这一次的概率]
  test.each([
    ['posNeeded', 1, 0, 2 / 4],
    ['posNeeded', 4, 1, 1],
    ['posNeeded', 4, 2, 0],
    ['posNeeded', 5, 2, 2 / 5],
    ['posNeeded', 24, 8, 1],
    ['souNeeded', 5, 2, 1],
    ['souNeeded', 6, 3, 3 / 5],
    ['souNeeded', 23, 12, 1 / 3],
  ] as const)('%s：第 %i 层，放过 %i 个', (method, depth, count, chance) => {
    Dungeon.depth = depth;
    Dungeon.potionOfStrength = count;
    Dungeon.scrollsOfUpgrade = count;
    const float = vi.spyOn(Random, 'Float') as unknown as ReturnType<typeof vi.fn<() => number>>;
    float.mockReturnValue(Math.max(chance - 0.001, 0));
    expect(Dungeon[method]()).toBe(chance > 0);
    float.mockReturnValue(chance);
    expect(Dungeon[method]()).toBe(false);
  });

  test('超过最后一档的层数不放，也不取随机数', () => {
    const float = vi.spyOn(Random, 'Float');
    Dungeon.depth = 26;
    expect(Dungeon.posNeeded()).toBe(false);
    expect(Dungeon.souNeeded()).toBe(false);
    expect(float).not.toHaveBeenCalled();
  });

  test('附魔卷轴', () => {
    const int = vi.spyOn(Random, 'Int') as unknown as ReturnType<
      typeof vi.fn<(max: number) => number>
    >;
    Dungeon.depth = 7;
    Dungeon.scrollsOfEnchantment = 2;
    int.mockReturnValue(6);
    expect(Dungeon.soeNeeded()).toBe(true);
    expect(int).toHaveBeenCalledWith(36);
    int.mockReturnValue(7);
    expect(Dungeon.soeNeeded()).toBe(false);
  });
});

test('掉进坑里的物品记到下一层，按掉下去的先后', () => {
  const [first, second] = [{} as Item, {} as Item];
  Dungeon.depth = 3;
  Dungeon.dropToChasm(first);
  Dungeon.dropToChasm(second);
  expect(Dungeon.droppedItems.keyArray()).toEqual([4]);
  expect(Dungeon.droppedItems.get(4)).toEqual([first, second]);
});

describe('胜负', () => {
  function setHero(ankh: object | null): { identify: ReturnType<typeof vi.fn> } {
    const belongings = {
      getItem: (cl: unknown) => (cl === Ankh ? ankh : null),
      identify: vi.fn(),
    };
    Dungeon.hero = { heroClass: 'MAGE', belongings } as unknown as Hero;
    return belongings;
  }

  test('死的时候身上没有十字章才记进排行榜', () => {
    setHero(null);
    Dungeon.fail('bad');
    expect(Dungeon.resultDescription).toBe('bad');
    expect(submit.mock.calls).toEqual([[false]]);
    submit.mockReset();
    setHero({});
    Dungeon.fail('again');
    expect(Dungeon.resultDescription).toBe('again');
    expect(submit).not.toHaveBeenCalled();
  });

  test('胜利时鉴定物品，开了挑战给徽章', () => {
    const belongings = setHero(null);
    Dungeon.win('good');
    expect(belongings.identify).toHaveBeenCalledOnce();
    expect(Badges.isUnlocked('CHAMPION')).toBe(false);
    Dungeon.challenges = 1;
    Dungeon.win('good');
    expect(Badges.isUnlocked('CHAMPION')).toBe(true);
    expect(submit.mock.calls).toEqual([[true], [true]]);
    expect(Dungeon.resultDescription).toBe('good');
  });
});

describe('视野', () => {
  test('没有关卡时什么也不做', () => {
    Dungeon.observe();
    expect(view.events).toEqual([]);
  });

  test('复制视野，并进去过的格子；画面开着才发事件', () => {
    const visited = Array.from({ length: LevelGrid.LENGTH }, (_, i) => i === 1);
    Dungeon.level = {
      visited,
      updateFieldOfView: () => {
        writableGrid.fieldOfView.fill(false);
        writableGrid.fieldOfView[2] = true;
      },
    } as unknown as Level;
    Dungeon.hero = {} as Hero;
    Dungeon.observe();
    expect(Dungeon.visible[2]).toBe(true);
    expect(Dungeon.visible[1]).toBe(false);
    expect([visited[0], visited[1], visited[2]]).toEqual([false, true, true]);
    expect(view.events).toEqual([]);
    GameScene.isOpen = true;
    Dungeon.observe();
    expect(view.events).toEqual([{ kind: 'observed' }]);
  });
});

describe('寻路', () => {
  const width = LevelGrid.WIDTH;
  const from = 5 * width + 5;
  let pass: boolean[];
  let seen: boolean[];

  class Walker extends Actor {
    flying = false;
    buffed: unknown = null;
    constructor(public pos: number) {
      super();
    }
    override isChar(): this is never {
      return true;
    }
    buffs(): [] {
      return [];
    }
    buff(cl: unknown): object | null {
      return cl === this.buffed ? {} : null;
    }
    override act(): boolean {
      return false;
    }
  }

  const asChar = (walker: Walker) => walker as unknown as Parameters<typeof Dungeon.findPath>[0];

  beforeEach(() => {
    PathFinder.setMapSize(LevelGrid.WIDTH, LevelGrid.HEIGHT);
    // 只有从 from 往右的一条直路能走。
    pass = Array.from({ length: LevelGrid.LENGTH }, (_, i) => i >= from && i <= from + 4);
    seen = pass.map(() => true);
    writableGrid.avoid.fill(false);
  });

  function path(walker: Walker, to: number): number {
    return Dungeon.findPath(asChar(walker), walker.pos, to, pass, seen);
  }

  test('就在旁边：能走或者要避开的空格子才去', () => {
    const me = new Walker(from);
    expect(path(me, from + 1)).toBe(from + 1);
    expect(path(me, from + width)).toBe(-1);
    writableGrid.avoid[from + width] = true;
    expect(path(me, from + width)).toBe(from + width);
    Actor.add(new Walker(from + 1));
    expect(path(me, from + 1)).toBe(-1);
  });

  test('看得见的角色挡路，看不见的不挡', () => {
    const me = new Walker(from);
    Actor.add(me);
    expect(path(me, from + 4)).toBe(from + 1);
    Actor.add(new Walker(from + 2));
    expect(path(me, from + 4)).toBe(-1);
    seen[from + 2] = false;
    expect(path(me, from + 4)).toBe(from + 1);
  });

  test.each(['flying', 'amok', 'rage'])('要避开的格子：%s 可以走', (kind) => {
    const me = new Walker(from);
    pass[from + 2] = false;
    writableGrid.avoid[from + 2] = true;
    expect(path(me, from + 4)).toBe(-1);
    me.flying = kind === 'flying';
    me.buffed = kind === 'amok' ? Amok : kind === 'rage' ? Rage : null;
    expect(path(me, from + 4)).toBe(from + 1);
  });

  test('逃跑：自己那格算能走，只有会飞的能走要避开的格子', () => {
    const me = new Walker(from + 1);
    Actor.add(me);
    const flee = (): number => Dungeon.flee(asChar(me), me.pos, from, pass, seen);
    expect(flee()).toBe(from + 2);
    pass[from + 2] = false;
    writableGrid.avoid[from + 2] = true;
    expect(flee()).toBe(-1);
    me.buffed = Amok;
    expect(flee()).toBe(-1);
    me.flying = true;
    expect(flee()).toBe(from + 2);
  });
});
