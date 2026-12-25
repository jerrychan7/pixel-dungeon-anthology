// oxlint-disable typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion -- 假的查询结果只给用到的字段
import { Dungeon } from '@logic/Dungeon';
import { GameInput } from '@logic/GameInput';
import { GameQueries } from '@logic/GameQueries';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import type { ItemView } from '@logic/queries/item-view';
import { QuickSlot } from '@logic/QuickSlot';
import { Play } from '@logic/testing/play';
import type { BagKind, BagsView } from '@logic/queries/windows';
import type { Question } from '@logic/questions';
import { Key, Keys } from '@platform/Keys';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { createSession, type Session, type WindowData } from './game-session';

const item = (ref: number) => ({ ref }) as ItemView;

const view = (kinds: readonly BagKind[]) => {
  const bags = {
    bags: kinds.map((kind, index) => ({ kind, ref: 100 + index })),
    goldDetails: { title: 'Gold' },
  };
  // oxlint-disable-next-line eslint-js/no-restricted-syntax -- 只给用到的字段
  return bags as unknown as BagsView;
};

let session: Session<WindowData>;
const exit = vi.fn();
let ready = true;
let game = { heroClass: 'MAGE' as const, challenges: 0, alive: true };

function make(
  kinds: readonly BagKind[] = ['backpack'],
  defaultAction: string | null = 'EAT',
  isSelectable: () => boolean = () => true,
) {
  const input = {
    answer: vi.fn(),
    cancel: vi.fn(() => false),
    tapCell: vi.fn(),
    useItem: vi.fn(),
    setQuickslot: vi.fn(),
  };
  session = createSession<WindowData>({
    queries: {
      bags: () => view(kinds),
      itemDetails: () =>
        ({ title: 'Ration', defaultAction }) as ReturnType<
          Parameters<typeof createSession>[0]['queries']['itemDetails']
        >,
      isSelectable,
      verifyReforge: () => 'no',
      hud: () => ({ ready }) as never,
      currentGame: () => ({ ...game, nightMode: false }),
      heroChar: () => 1,
      describeCell: (cell) =>
        cell === 0 ? { kind: 'hero' } : { kind: 'unknown', text: 'unknown' },
      heroSheet: () => ({}) as never,
      heroBuffs: () => [],
      catalogue: () => [],
      journal: () => [],
    },
    exit,
    input,
    content: (data) => data,
    wide: () => false,
  });
  return input;
}

function top<K extends WindowData['kind']>(kind: K): Extract<WindowData, { kind: K }> {
  const data = session.stack.top?.content;
  if (data?.kind !== kind) {
    throw new Error(`最上面不是 ${kind}`);
  }
  return data as Extract<WindowData, { kind: K }>;
}

const count = () => session.stack.entries.length;

afterEach(() => {
  ready = true;
  session.stack.clear();
});

describe('背包', () => {
  test('点物品开详情，点动作按钮先收起两个窗口再用', () => {
    const input = make();
    session.openBag();
    top('bag').onItem(item(3));
    input.useItem.mockImplementation(() => {
      expect(count()).toBe(0);
    });
    top('item').onAction?.('DROP');
    expect(input.useItem).toHaveBeenCalledWith(3, 'DROP');
  });

  test('长按把物品放进第一格快捷栏并关窗口，不用掉它', () => {
    const input = make();
    session.openBag();
    top('bag').onLongPress?.(item(3));
    expect(input.setQuickslot).toHaveBeenCalledWith(1, 3);
    expect(input.useItem).not.toHaveBeenCalled();
    expect(count()).toBe(0);
  });

  test('没有默认动作时长按不做事', () => {
    const input = make(['backpack'], null);
    session.openBag();
    top('bag').onLongPress?.(item(3));
    expect(input.setQuickslot).not.toHaveBeenCalled();
    expect(input.useItem).not.toHaveBeenCalled();
    expect(count()).toBe(1);
  });

  test('bagOpened 打开对应的小包，选种子时先看种子袋', async () => {
    make(['backpack', 'seedPouch']);
    session.handle({ kind: 'bagOpened', bag: 101 });
    await Promise.resolve();
    expect(top('bag').initialBag).toBe('seedPouch');
    session.stack.clear();
    session.ask({ kind: 'item', id: 1, mode: 'seed', title: 't' });
    expect(top('bag').initialBag).toBe('seedPouch');
  });

  test('快捷栏选物品', () => {
    const input = make();
    session.selectQuickslot(2);
    top('bag').onItem(item(5));
    expect(input.setQuickslot).toHaveBeenCalledWith(2, 5);
    expect(count()).toBe(0);
  });
});

test('用真的游戏：长按药水，药水不减少，快捷栏变成它，窗口关掉', () => {
  const play = new Play();
  play.start();
  const potion = new PotionOfHealing();
  potion.collect(Dungeon.hero.belongings.backpack);
  const real = createSession<WindowData>({
    queries: GameQueries,
    exit,
    input: GameInput,
    content: (data) => data,
    wide: () => false,
  });
  real.openBag();
  const bag = real.stack.top?.content;
  if (bag?.kind !== 'bag') {
    throw new Error('背包没有打开');
  }
  const found = GameQueries.bags()
    .bags.flatMap((one) => one.items)
    .find((one) => one.name === potion.name());
  if (found === undefined) {
    throw new Error('背包里没有这瓶药水');
  }
  bag.onLongPress?.(found);
  play.settle();
  expect(potion.quantity()).toBe(1);
  expect(Dungeon.hero.belongings.backpack.contains(potion)).toBe(true);
  expect(QuickSlot.primaryValue).toBe(PotionOfHealing);
  expect(real.stack.entries).toHaveLength(0);
});

test('选法杖时先看法杖套，不接着看上次的包；没有法杖套时看背包', () => {
  const isSelectable = vi.fn(() => true);
  const open = (kinds: readonly BagKind[]) => {
    make(kinds, 'ZAP', isSelectable);
    session.ask({ kind: 'item', id: 1, mode: 'wand', wandClass: 'wand-id', title: 't' });
    return top('bag');
  };
  const first = open(['backpack', 'wandHolster']);
  expect(first.initialBag).toBe('wandHolster');
  first.isSelectable(3);
  expect(isSelectable).toHaveBeenLastCalledWith(3, 'wand', 'wand-id');
  first.onBagChange('backpack');
  session.stack.clear();
  session.ask({ kind: 'item', id: 2, mode: 'wand', title: 't' });
  expect(top('bag').initialBag).toBe('wandHolster');
  session.stack.clear();
  expect(open(['backpack']).initialBag).toBe('backpack');
});

test('背包按钮固定打开主背包，菜单键打开上次看的包', () => {
  make(['backpack', 'seedPouch']);
  session.openBag();
  top('bag').onBagChange('seedPouch');
  session.stack.clear();
  session.key({ code: Keys.MENU, pressed: true });
  expect(top('bag').initialBag).toBe('seedPouch');
  session.stack.clear();
  // 地牢界面层的背包按钮传 'backpack'。
  session.openBag('backpack');
  expect(top('bag').initialBag).toBe('backpack');
});

describe('窗口和选格子', () => {
  test('开背包前先回答正在问的格子；bagOpened 不在 notify 途中回答', async () => {
    const input = make(['backpack', 'seedPouch']);
    session.ask({ kind: 'cell', id: 1, prompt: 'p' });
    session.openBag();
    expect(input.answer).toHaveBeenLastCalledWith(1, null);
    session.stack.clear();
    session.ask({ kind: 'cell', id: 2, prompt: 'p' });
    session.selectQuickslot(1);
    expect(input.answer).toHaveBeenLastCalledWith(2, null);
    session.stack.clear();
    session.ask({ kind: 'cell', id: 3, prompt: 'p' });
    session.handle({ kind: 'bagOpened', bag: 101 });
    expect(input.answer).toHaveBeenCalledTimes(2);
    await Promise.resolve();
    expect(input.answer).toHaveBeenLastCalledWith(3, null);
  });

  test('有窗口时点格子不算，菜单键收起自己打开的背包', () => {
    const input = make();
    session.openBag();
    session.cell(3);
    expect(input.tapCell).not.toHaveBeenCalled();
    session.stack.menu();
    expect(count()).toBe(0);
  });

  test('背包已经收起时不用物品', () => {
    const input = make();
    session.openBag();
    const bag = top('bag');
    session.stack.clear();
    bag.onLongPress?.(item(3));
    expect(input.useItem).not.toHaveBeenCalled();
    expect(input.setQuickslot).not.toHaveBeenCalled();
  });

  test('章节故事开窗口，关掉就没了', () => {
    make();
    session.handle({ kind: 'story', chapter: 0 });
    top('story').onClose();
    expect(count()).toBe(0);
  });
});

describe('提问', () => {
  const dialog: Question = {
    kind: 'dialog',
    id: 1,
    icon: null,
    title: '',
    text: 'x',
    options: [{ label: 'a', enabled: true }],
    closable: true,
  };

  test('选项和关窗口都回答，withdraw 只收窗口', () => {
    const input = make();
    session.ask(dialog);
    top('dialog').onOption(0);
    session.ask({ ...dialog, id: 2 });
    session.stack.back();
    session.ask({ ...dialog, id: 3 });
    session.withdraw(3);
    expect(input.answer.mock.calls).toEqual([
      [1, { option: 0 }],
      [2, null],
    ]);
    expect(count()).toBe(0);
  });

  test('选格子不开窗口，点到的格子回答它', () => {
    const input = make();
    const prompts: (string | null)[] = [];
    session.subscribePrompt((prompt) => prompts.push(prompt));
    session.ask({ kind: 'cell', id: 4, prompt: 'where' });
    session.cell(7);
    session.ask({ kind: 'cell', id: 5, prompt: 'again' });
    session.cell(-1);
    session.cell(8);
    expect(input.answer.mock.calls).toEqual([
      [4, { cell: 7 }],
      [5, null],
    ]);
    expect(input.tapCell).toHaveBeenCalledWith(8);
    expect(prompts).toEqual([null, 'where', null, 'again', null]);
  });

  test('重铸：不能重铸时弹出原因', () => {
    const input = make();
    session.ask({ kind: 'reforge', id: 6, char: { kind: 'x' } });
    const data = top('blacksmith');
    expect(data.verify(1, 2)).toBe(false);
    expect(top('message').text).toBe('no');
    data.reforge(1, 2);
    expect(input.answer).toHaveBeenCalledWith(6, { items: [1, 2] });
  });

  test('换层时收起全部窗口和提示，不回答', () => {
    const input = make();
    session.ask(dialog);
    session.openBag();
    session.handle({ kind: 'leave', to: 'descend' });
    expect(count()).toBe(0);
    expect(input.answer).not.toHaveBeenCalled();
  });
});

describe('按键', () => {
  test('没有窗口时返回键取消、菜单键开背包；有窗口时不管', () => {
    const input = make();
    input.cancel.mockReturnValue(true);
    session.key(new Key(Keys.BACK, true));
    session.key(new Key(Keys.MENU, true));
    session.key(new Key(Keys.BACK, true));
    expect(input.cancel).toHaveBeenCalledTimes(1);
    expect(top('bag').initialBag).toBe('backpack');
  });
});

// oxlint-disable-next-line typescript/consistent-type-assertions -- 只给用到的字段
const cellQuestion = (id: number) => ({ id, kind: 'cell', prompt: 'x' }) as Question;

describe('菜单', () => {
  const back = () => {
    session.key(new Key(Keys.BACK, true));
  };

  test('返回键没有可取消的事时开菜单，能取消时不开', () => {
    const input = make();
    input.cancel.mockReturnValueOnce(true);
    back();
    expect(count()).toBe(0);
    back();
    expect(top('menu').alive).toBe(true);
  });

  test('打开菜单先回答没选格子', () => {
    const input = make();
    session.ask(cellQuestion(7));
    session.openMenu();
    expect(input.answer).toHaveBeenCalledWith(7, null);
  });

  test('reset 收起窗口和选格子的提示，不回答', () => {
    const input = make();
    const prompts: (string | null)[] = [];
    session.subscribePrompt((prompt) => {
      prompts.push(prompt);
    });
    session.openMenu();
    session.ask(cellQuestion(8));
    session.reset();
    expect(count()).toBe(0);
    expect(prompts.at(-1)).toBe(null);
    expect(input.answer).not.toHaveBeenCalled();
    session.cell(5);
    expect(input.tapCell).toHaveBeenCalledWith(5);
  });

  test('回主菜单和重新开始：先收起菜单，带上这一局的职业和挑战', () => {
    make();
    session.openMenu();
    top('menu').onMainMenu();
    expect(count()).toBe(0);
    expect(exit).toHaveBeenLastCalledWith({ kind: 'menu' });
    game = { heroClass: 'MAGE', challenges: 3, alive: false };
    session.openMenu();
    expect(top('menu').challenged).toBe(true);
    top('menu').onRestart();
    expect(exit).toHaveBeenLastCalledWith({ kind: 'restart', heroClass: 'MAGE', challenges: 3 });
  });

  test('挑战窗口是只读的这一局的挑战', () => {
    make();
    game = { heroClass: 'MAGE', challenges: 5, alive: true };
    session.openMenu();
    top('menu').onChallenges();
    expect(top('challenges').checked).toBe(5);
    expect(count()).toBe(1);
  });
});

describe('刚到的按键', () => {
  test('有窗口时当场交给最上面的窗口，没有窗口时照常排队', () => {
    make();
    expect(session.keyNow(new Key(Keys.BACK, true))).toBe(false);
    session.openBag();
    top('bag').onItem(item(3));
    expect(count()).toBe(2);
    expect(session.keyNow(new Key(Keys.BACK, true))).toBe(true);
    expect(count()).toBe(1);
  });
});

describe('查看和界面自己的窗口', () => {
  const prompts = () => {
    const seen: (string | null)[] = [];
    session.subscribePrompt((prompt) => seen.push(prompt));
    return () => seen.at(-1);
  };

  test('点一格开对应的窗口，不走过去', () => {
    const input = make();
    const prompt = prompts();
    session.examine();
    expect(prompt()).toBe('Select a cell to examine');
    session.cell(0);
    expect(prompt()).toBeNull();
    expect(top('hero')).toBeDefined();
    expect(input.tapCell).not.toHaveBeenCalled();
  });

  test('地图外、关闭按钮、返回键都只结束查看', () => {
    const input = make();
    const prompt = prompts();
    session.examine();
    session.cell(-1);
    session.examine();
    session.closePrompt();
    session.examine();
    session.key(new Key(Keys.BACK, true));
    expect(prompt()).toBeNull();
    expect(count()).toBe(0);
    expect(input.cancel).not.toHaveBeenCalled();
    expect(input.tapCell).not.toHaveBeenCalled();
  });

  test.each([
    [
      '点地图',
      () => {
        session.cell(0);
      },
    ],
    [
      '点地图外',
      () => {
        session.cell(-1);
      },
    ],
    [
      '返回键',
      () => {
        session.key(new Key(Keys.BACK, true));
      },
    ],
    [
      '关提示条',
      () => {
        session.closePrompt();
      },
    ],
  ])('英雄没准备好时%s：结束查看并取消，不开窗口', (_name, act) => {
    const input = make();
    const prompt = prompts();
    session.examine();
    ready = false;
    act();
    expect(prompt()).toBeNull();
    expect(count()).toBe(0);
    expect(input.cancel).toHaveBeenCalledTimes(1);
    expect(input.tapCell).not.toHaveBeenCalled();
  });

  test('开始查看和开窗口都先放弃正在问的格子', () => {
    const input = make();
    const question: Question = { kind: 'cell', id: 7, prompt: 'Choose' };
    session.ask(question);
    session.examine();
    expect(input.answer).toHaveBeenLastCalledWith(7, null);
    session.ask(question);
    session.openHero();
    expect(input.answer).toHaveBeenCalledTimes(2);
  });

  test('英雄准备好时放弃查看，别的角色不算', () => {
    make();
    const prompt = prompts();
    session.examine();
    session.handle({ kind: 'idle', char: 2 });
    expect(prompt()).toBe('Select a cell to examine');
    session.handle({ kind: 'idle', char: 1 });
    expect(prompt()).toBeNull();
  });

  test('英雄窗口里点图鉴先关自己', () => {
    make();
    session.openHero();
    top('hero').onCatalogue();
    expect(count()).toBe(1);
    expect(top('catalogue')).toBeDefined();
  });
});

test('图鉴里点身上有的种类开物品窗口，点动作收起物品窗口和图鉴再用；没有的开说明', () => {
  const input = make();
  const entry = {
    known: true,
    image: 0,
    name: 'potion',
    details: { title: 'Potion', info: 'info', subject: 'potions' },
  };
  session.openCatalogue();
  top('catalogue').onSelect({ ...entry, held: null });
  expect(top('itemInfo').title).toBe('Potion');
  session.stack.clear();
  session.openCatalogue();
  top('catalogue').onSelect({ ...entry, held: { ref: 7, quantity: 2 } });
  input.useItem.mockImplementation(() => {
    expect(count()).toBe(0);
  });
  top('item').onAction?.('DRINK');
  expect(input.useItem).toHaveBeenCalledWith(7, 'DRINK');
});

test('英雄没准备好时，从图鉴打开的物品窗口点动作什么也不做，两个窗口都留着', () => {
  const input = make();
  session.openCatalogue();
  top('catalogue').onSelect({
    known: true,
    image: 0,
    name: 'potion',
    details: { title: 'Potion', info: 'info', subject: 'potions' },
    held: { ref: 7, quantity: 2 },
  });
  ready = false;
  top('item').onAction?.('DRINK');
  expect(input.useItem).not.toHaveBeenCalled();
  expect(count()).toBe(2);
  ready = true;
  top('item').onAction?.('DRINK');
  expect(input.useItem).toHaveBeenCalledWith(7, 'DRINK');
  expect(count()).toBe(0);
});

test('用真的游戏：从图鉴读鉴定卷轴，选物品的窗口弹出来并一直开着', () => {
  const play = new Play();
  play.start();
  const scroll = new ScrollOfIdentify();
  scroll.setKnown();
  scroll.collect(Dungeon.hero.belongings.backpack);
  const real = createSession<WindowData>({
    queries: GameQueries,
    exit,
    input: GameInput,
    content: (data) => data,
    wide: () => false,
  });
  // 和应用里一样，问题在 useItem 途中就交给会话。
  const record = play.view.ask.bind(play.view);
  play.view.ask = (question) => {
    record(question);
    real.ask(question);
  };
  const shown = <K extends WindowData['kind']>(kind: K) => {
    const data = real.stack.top?.content;
    if (data?.kind !== kind) {
      throw new Error(`最上面不是 ${kind}`);
    }
    return data as Extract<WindowData, { kind: K }>;
  };

  real.openCatalogue();
  const catalogue = shown('catalogue');
  const entry = catalogue.scrolls.find((one) => one.held !== null);
  if (entry === undefined) {
    throw new Error('图鉴里没有身上的卷轴');
  }
  catalogue.onSelect(entry);
  shown('item').onAction?.('READ');
  play.settle();

  expect(real.stack.entries).toHaveLength(1);
  expect(shown('bag').title).toBe('Select an item to identify');
});

test('菜单里点排行榜：收起菜单，离开地牢', () => {
  make();
  session.openMenu();
  top('menu').onRankings();
  expect(count()).toBe(0);
  expect(exit).toHaveBeenLastCalledWith({ kind: 'rankings' });
});
