import { beforeEach, describe, expect, it } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { Dungeon } from '@logic/Dungeon';
import { parseDebug, runDebug, type DebugOutcome } from '@logic/debug';
import { isLeaving } from '@logic/leaving';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { at } from '@shared/at';
import { Play } from '@logic/testing/play';

let play: Play;

beforeEach(() => {
  play = new Play(3);
  play.start('WARRIOR');
});

function run(...words: string[]): DebugOutcome {
  const parsed = parseDebug(words);
  if (!parsed.ok) {
    return { ok: false, reason: parsed.reason };
  }
  return runDebug(parsed.command);
}

// 换层要走好几次：每次照界面的做法完成换层，再执行同一条命令。
function goTo(depth: number): number {
  let floors = 0;
  for (;;) {
    const outcome = run('depth', String(depth));
    expect(outcome.ok).toBe(true);
    if (!outcome.ok || outcome.done) {
      return floors;
    }
    expect(isLeaving()).toBe(true);
    play.change();
    floors += 1;
  }
}

function freeNeighbour(): number {
  const cell = [-1, 1, -LevelGrid.WIDTH, LevelGrid.WIDTH]
    .map((step) => Dungeon.hero.pos + step)
    .find((next) => at(LevelGrid.passable, next) && Actor.findChar(next) === null);
  if (cell === undefined) {
    throw new Error('英雄四周没有空地');
  }
  return cell;
}

describe('parseDebug', () => {
  it.each([
    [[], '没有'],
    [['heal'], '没有「heal」'],
    [['hp'], '参数个数'],
    [['hp', '0'], '正整数'],
    [['hp', '1.5'], '正整数'],
    [['give', 'PotionOfHealing', '0'], '数量'],
    [['give', 'PotionOfHealing', '100'], '数量'],
    [['spawn', 'Rat', '1', 'a'], '坐标'],
    [['depth', '27'], '1 到 26'],
    [['reveal', 'x'], '参数个数'],
  ])('%j 写错时说明原因', (words, reason) => {
    const parsed = parseDebug(words);
    expect(parsed.ok ? '' : parsed.reason).toContain(reason);
  });
});

describe('runDebug', () => {
  it('改生命，超过上限时拒绝且不改', () => {
    expect(run('hp', '5').ok).toBe(true);
    expect(Dungeon.hero.HP).toBe(5);
    expect(run('hp', '999')).toMatchObject({ ok: false });
    expect(Dungeon.hero.HP).toBe(5);
  });

  it('给物品：按类名不分大小写，能叠放的叠在一起', () => {
    const before = Dungeon.hero.belongings.backpack.items.length;
    expect(run('give', 'potionofhealing', '3').ok).toBe(true);
    const { items } = Dungeon.hero.belongings.backpack;
    expect(items.length).toBe(before + 1);
    const potion = items.find((item) => item.constructor.name === 'PotionOfHealing');
    expect(potion?.quantity()).toBe(3);
  });

  it('给不能叠放的物品是一件一件给，背包满了说明给了几件', () => {
    const outcome = run('give', 'Sword', '99');
    expect(outcome.ok ? '' : outcome.reason).toMatch(/只给了 \d+ 件/);
  });

  it('不存在的类名、不是怪物的类名说明原因', () => {
    expect(run('give', 'Nothing')).toEqual({ ok: false, reason: '没有叫「Nothing」的类' });
    expect(run('give', 'Rat')).toMatchObject({ ok: false });
    expect(run('spawn', 'Sword', '1', '1')).toMatchObject({ ok: false });
  });

  it('在空地上放怪；墙上、地图外、有角色的格子拒绝', () => {
    const cell = freeNeighbour();
    const x = String(cell % LevelGrid.WIDTH);
    const y = String(Math.floor(cell / LevelGrid.WIDTH));
    expect(run('spawn', 'Rat', x, y).ok).toBe(true);
    expect(Actor.findChar(cell)).not.toBeNull();
    expect(run('spawn', 'Rat', x, y)).toMatchObject({ reason: `(${x},${y}) 已经有角色` });
    expect(run('spawn', 'Rat', '0', '0')).toMatchObject({ reason: '(0,0) 不是能站的格子' });
    expect(run('spawn', 'Rat', '32', '0')).toMatchObject({ reason: '(32,0) 在地图外面' });
  });

  it('换层一层一层走，下去以后能再回来', () => {
    expect(goTo(3)).toBe(2);
    expect(Dungeon.depth).toBe(3);
    expect(goTo(1)).toBe(2);
    expect(Dungeon.depth).toBe(1);
  });

  it('能走到最后一层', () => {
    goTo(26);
    expect(Dungeon.depth).toBe(26);
  });

  it('显示整张地图', () => {
    const count = () => Dungeon.level.mapped.filter(Boolean).length;
    expect(count()).toBe(0);
    expect(run('reveal').ok).toBe(true);
    expect(count()).toBeGreaterThan(100);
  });
});
