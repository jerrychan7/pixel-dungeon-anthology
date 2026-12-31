import { beforeEach, describe, expect, test } from 'vitest';
import { Shaman } from '@logic/actors/mobs/Shaman';
import { Sign } from '@logic/levels/features/Sign';
import { Sword } from '@logic/items/weapon/melee/Sword';
import { Piranha } from '@logic/actors/mobs/Piranha';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Blob } from '@logic/actors/blobs/Blob';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { Roots } from '@logic/actors/buffs/Roots';
import type { Mob } from '@logic/actors/mobs/Mob';
import { Ghost } from '@logic/actors/mobs/npcs/Ghost';
import { Dungeon } from '@logic/Dungeon';
import { GameInput } from '@logic/GameInput';
import { GameScene } from '@logic/GameScene';
import { Ankh } from '@logic/items/Ankh';
import { Food } from '@logic/items/food/Food';
import { HeapType } from '@logic/items/HeapType';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { askToSell } from '@logic/items/trade';
import { Shuriken } from '@logic/items/weapon/missiles/Shuriken';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { createAgent, formatAct } from './index';
import type { ActResult, Port } from './types';
import {
  at,
  game,
  agent,
  hook,
  errors,
  arena,
  wall,
  rat,
  give,
  numberOf,
  start,
  rev,
  act,
  reason,
} from './testing/scene';

beforeEach(() => {
  start();
  arena();
});

describe('走路', () => {
  test('空地上一次走到，步数和回合数照实给', async () => {
    const result = await act('go 13 3');
    expect(result.rejected).toBeUndefined();
    expect(result.stop).toBeNull();
    expect(Dungeon.hero.pos).toBe(at(13, 3));
    expect(result.steps).toBe(10);
    expect(result.turns).toBeGreaterThan(0);
  });

  test('路上看见敌人就停下，后面的命令不执行', async () => {
    rat(at(22, 3));
    const result = await act('go 18 3', 'wait 5');
    expect(result.stop).toEqual({ reason: 'new', command: 0 });
    expect(result.enemies).toHaveLength(1);
    expect(Dungeon.hero.pos).toBeLessThan(at(18, 3));
    expect(Dungeon.hero.ready).toBe(true);
  });

  test('中毒时不会一步一停', async () => {
    Buff.affect(Dungeon.hero, Poison).set(6);
    const result = await act('go 13 3');
    expect(result.stop).toBeNull();
    expect(result.steps).toBe(10);
    expect(result.hpChange).toBeLessThan(0);
  });

  test('被缠住时 no effect', async () => {
    Buff.prolong(Dungeon.hero, Roots, 10);
    const result = await act('go 13 3');
    expect(reason(result)).toBe('no effect');
    expect(result.steps).toBe(0);
  });

  test('点墙是 no path', async () => {
    wall(at(9, 1), at(9, 2), at(9, 3), at(9, 4));
    const result = await act('go 9 3');
    expect(reason(result)).toBe('no path');
  });

  test('走到下楼口换层，附地图', async () => {
    Dungeon.hero.pos = at(25, 28);
    Dungeon.observe();
    const result = await act('go 28 28', 'wait');
    expect(result.stop).toEqual({ reason: 'level', command: 0 });
    expect(result.status?.depth).toBe(2);
    expect(result.map?.rows.length).toBeGreaterThan(0);
  });
});

describe('探索', () => {
  beforeEach(() => {
    arena(false);
  });

  test('探完了停 explored', async () => {
    for (let i = 1; i <= 5; i += 1) {
      wall(at(5, i), at(i, 5));
    }
    const result = await act('explore');
    expect(reason(result)).toBe('explored');
  });

  test('有醒着的敌人时，去掉了 new 才走', async () => {
    rat(at(6, 3), { awake: true });
    expect((await act('explore until hp<5')).steps).toBe(0);
    const refused = await act('explore');
    expect(refused.message).toContain('until only');
    expect((await act('explore until only hp<5')).stop?.reason).not.toBe('enemies');
  });

  test('有醒着的敌人时不走', async () => {
    rat(at(6, 3), { awake: true });
    const result = await act('explore');
    expect(reason(result)).toBe('enemies');
    expect(result.steps).toBe(0);
  });

  test('顺手把普通物品捡起来', async () => {
    const food = new Food();
    Dungeon.level.drop(food, at(6, 6));
    const before = Dungeon.hero.belongings.backpack.items.length;
    const result = await act('explore');
    expect(Dungeon.level.heaps.get(at(6, 6))).toBeNull();
    expect(Dungeon.hero.belongings.backpack.items.length).toBeGreaterThanOrEqual(before);
    expect(result.log.length).toBeGreaterThan(0);
  });

  test('停下看别的东西以前先把脚下的捡起来，并写明因为什么停', async () => {
    start(3, 'WARRIOR');
    const stops: ActResult[] = [];
    for (let call = 0; call < 8; call += 1) {
      const result = await act('explore until none');
      stops.push(result);
      if (result.stop?.reason === 'item') {
        break;
      }
    }
    const last = stops.at(-1);
    expect(last?.stop?.reason).toBe('item');
    expect(last?.message).toMatch(/^item: .+ @\d+,\d+/);
    const here = Dungeon.level.heaps.get(Dungeon.hero.pos);
    expect(here === null || here.type !== HeapType.HEAP).toBe(true);
    expect(Dungeon.gold).toBeGreaterThan(0);
  });

  test('看到箱子停下', async () => {
    Dungeon.level.drop(new Food(), at(16, 3)).type = HeapType.CHEST;
    const result = await act('explore');
    expect(reason(result)).toBe('item');
    expect(Dungeon.level.heaps.get(at(16, 3))).not.toBeNull();
  });

  test('整层能探完，看到下楼口时停一次', async () => {
    start(1);
    for (const mob of Dungeon.level.mobs) {
      Actor.remove(mob);
      Dungeon.level.mobs.delete(mob);
    }
    Dungeon.hero.HP = Dungeon.hero.HT = 1000;
    const reasons: (string | null)[] = [];
    for (let call = 0; call < 40 && !reasons.includes('explored'); call += 1) {
      const result = await act('explore until none');
      reasons.push(reason(result));
      // 通道里的怪挡着路时先打掉它
      if (result.stop?.by !== undefined) {
        await act(`attack ${result.stop.by}`);
      }
    }
    expect(reasons).toContain('stairs found');
    expect(reasons.at(-1)).toBe('explored');
  });
});

describe('战斗', () => {
  test('残血照样能出手，打死了停 target dead，后面的命令接着做', async () => {
    Dungeon.hero.HP = 1;
    rat(at(4, 3), { hp: 1 });
    agent.look();
    const result = await act('attack a until none', 'wait');
    expect(result.stop).toEqual({ reason: 'target dead', command: 0 });
    expect(result.enemies).toHaveLength(0);
    expect(result.turns).toBeGreaterThanOrEqual(2);
  });

  test('xN 限次数', async () => {
    const mob = rat(at(4, 3), { hp: 8 });
    mob.HP = mob.HT = 1000;
    agent.look();
    const result = await act('attack a x3');
    expect(result.stop).toBeNull();
    expect(result.turns).toBe(3);
  });

  test('走过去打', async () => {
    rat(at(9, 3), { hp: 1 });
    agent.look();
    const result = await act('attack a');
    expect(reason(result)).toBe('target dead');
    expect(result.steps).toBeGreaterThan(0);
  });

  test('没有这个字母的敌人', async () => {
    const result = await act('attack q');
    expect(result.rejected).toBe('invalid');
    expect(result.message).toContain('"q"');
  });

  test('投掷一次，人不动', async () => {
    const mob = rat(at(7, 3));
    mob.HP = mob.HT = 1000;
    const stars = give(new Shuriken(3));
    agent.look();
    const result = await act(`attack a with ${numberOf(stars)}`);
    expect(result.rejected).toBeUndefined();
    expect(result.stop).toBeNull();
    expect(Dungeon.hero.pos).toBe(at(3, 3));
    expect(stars.quantity()).toBe(2);
  });

  test('扔完了停 no ammo', async () => {
    const mob = rat(at(7, 3));
    mob.HP = mob.HT = 1000;
    const stars = give(new Shuriken(2));
    agent.look();
    const result = await act(`attack a with ${numberOf(stars)} x5`);
    expect(reason(result)).toBe('no ammo');
  });

  test('被别的敌人挡住时 blocked by', async () => {
    rat(at(5, 3));
    rat(at(7, 3));
    const stars = give(new Shuriken(3));
    agent.look();
    const result = await act(`attack b with ${numberOf(stars)}`);
    expect(result.stop).toEqual({ reason: 'blocked', command: 0, by: 'a' });
    expect(stars.quantity()).toBe(3);
  });

  test('默认动作不是扔或施法的物品被拒绝', async () => {
    rat(at(7, 3));
    const food = give(new Food());
    agent.look();
    const result = await act(`attack a with ${numberOf(food)}`);
    expect(result.rejected).toBe('invalid');
  });

  test('死亡', async () => {
    Dungeon.hero.HP = 1;
    rat(at(4, 3), { paralysed: false, awake: true }).HP = 1000;
    const result = await act('wait 100 until none', 'wait');
    expect(result.stop).toEqual({ reason: 'dead', command: 0 });
    expect((await act('wait')).stop?.reason).toBe('dead');
  });
});

describe('提问', () => {
  test('复活：先看提问再看就绪，不能取消的对话 choose 0 被拒绝', async () => {
    give(new Ankh());
    Dungeon.hero.HP = 1;
    rat(at(4, 3), { paralysed: false, awake: true }).HP = 1000;
    const asked = await act('wait 100 until none');
    expect(reason(asked)).toBe('question');
    expect(asked.question?.kind).toBe('dialog');

    const refused = await act('choose 0');
    expect(refused.rejected).toBe('invalid');
    expect(refused.question?.kind).toBe('dialog');
    expect((await act('go 5 5')).rejected).toBe('invalid');

    const revived = await act('choose 1');
    expect(reason(revived)).toBe('level');
    expect(revived.status?.hp).toBeGreaterThan(0);
    expect(revived.question).toBeNull();
  });

  test('卖东西时两个问题，只回答最后提出的', async () => {
    const food = give(new Food());
    askToSell();
    const selected = await act(`choose ${numberOf(food)}`);
    expect(reason(selected)).toBe('question');
    expect(selected.question?.kind).toBe('dialog');
    const closed = await act('choose 0');
    expect(closed.question?.kind).toBe('item');
    const done = await act('choose 0');
    expect(done.stop).toBeNull();
    expect(done.question).toBeNull();
  });

  test('升级卷轴选到不能选的物品', async () => {
    const scroll = give(new ScrollOfUpgrade());
    const food = give(new Food());
    const asked = await act(`use ${numberOf(scroll)}`);
    expect(asked.question?.kind).toBe('item');
    const refused = await act(`choose ${numberOf(food)}`);
    expect(refused.rejected).toBe('invalid');
    expect(refused.question?.kind).toBe('item');
  });

  test('没有的动作被拒绝', async () => {
    const food = give(new Food());
    const result = await act(`use ${numberOf(food)} zap`);
    expect(result.rejected).toBe('invalid');
    expect(result.message).toContain('EAT');
  });

  test('没有默认动作的物品不写动作时拒绝并列出动作', async () => {
    const food = give(new Food());
    const result = await act(`use ${numberOf(food)}`);
    expect(result.rejected).toBe('invalid');
    expect(result.message).toContain('DROP');
    expect(result.message).toContain('EAT');
    expect(Dungeon.level.heaps.get(Dungeon.hero.pos)).toBeNull();
  });

  test('没有问题时 choose 被拒绝', async () => {
    expect((await act('choose 1')).rejected).toBe('invalid');
  });
});

describe('开始前和中断', () => {
  test('没有英雄时回 no game，不抛错', async () => {
    const current = rev();
    const { hero } = Dungeon;
    Dungeon.heroOrNull = null;
    expect(agent.look()).toEqual({ view: 'error', message: 'no game' });
    const result = await agent.act({ rev: current, do: ['wait'] });
    expect(result).toMatchObject({ rejected: 'invalid', message: 'no game', status: null });
    Dungeon.heroOrNull = hero;
  });

  test('换层途中回 busy', async () => {
    const current = rev();
    Dungeon.hero.pos = Dungeon.level.exit;
    Dungeon.observe();
    game.port.input.tapCell(Dungeon.level.exit);
    expect(agent.look()).toEqual({ view: 'error', message: 'busy' });
    const result = await agent.act({ rev: current, do: ['wait'] });
    expect(result).toMatchObject({ rejected: 'busy', status: null });
    for (let frame = 0; frame < 10; frame += 1) {
      await game.port.step();
    }
    expect(agent.look().view).toBe('status');
  });

  test('退回标题页时回 no game', () => {
    GameInput.closeLevel();
    expect(agent.look()).toEqual({ view: 'error', message: 'no game' });
  });

  test('rev 对不上', async () => {
    const result = await agent.act({ rev: 999, do: ['wait'] });
    expect(result.rejected).toBe('stale');
    expect(result.status?.rev).toBe(1);
  });

  test('真人改变局面以后旧的 rev 失效', async () => {
    const old = rev();
    game.port.input.rest(false);
    for (let i = 0; i < 5; i += 1) {
      await game.port.step();
    }
    expect((await agent.act({ rev: old, do: ['wait'] })).rejected).toBe('stale');
  });

  test('写错的命令、还没做的命令整批不执行', async () => {
    for (const bad of ['fly', 'new mage', 'continue mage']) {
      const result = await act('wait', bad);
      expect(result.rejected, bad).toBe('invalid');
      expect(result.turns).toBe(0);
    }
  });

  test('暂停时不执行，look 照常', async () => {
    game.outside.interrupted = 'paused';
    expect((await act('wait')).rejected).toBe('paused');
    expect(agent.look().view).toBe('status');
  });

  test.each(['paused', 'human'] as const)('执行途中 %s 就停', async (why) => {
    let frames = 0;
    hook.frame = () => {
      frames += 1;
      if (frames === 3) {
        game.outside.interrupted = why;
      }
    };
    const result = await act('go 20 3');
    expect(reason(result)).toBe(why);
    expect(Dungeon.hero.pos).toBeLessThan(at(20, 3));
  });

  test('页面在后台', async () => {
    game.outside.hidden = true;
    const result = await act('wait');
    expect(reason(result)).toBe('hidden');
    expect(result.turns).toBe(0);
  });

  test('超过 30 秒停 limit', async () => {
    hook.frame = () => {
      game.outside.now += 5000;
    };
    const result = await act('go 20 3');
    expect(reason(result)).toBe('limit');
    expect(Dungeon.hero.ready).toBe(true);
  });

  test('一条命令最多 60 步', async () => {
    const result = await act('go 30 30 until none', 'wait');
    expect(result.steps).toBeLessThanOrEqual(61);
  });

  test('同时只能有一个在执行', async () => {
    const current = rev();
    const first = agent.act({ rev: current, do: ['go 13 3'] });
    const second = await agent.act({ rev: current, do: ['wait'] });
    expect(second.rejected).toBe('busy');
    expect((await first).stop).toBeNull();
  });

  test('执行中内部抛错只让这次调用失败，游戏照常', async () => {
    hook.frame = () => {
      throw new Error('boom');
    };
    const failed = await act('wait');
    expect(failed.message).toContain('boom');
    hook.frame = () => {};
    expect((await act('wait')).stop).toBeNull();
  });

  test('游戏通知里抛错时关掉工具，不传给游戏', () => {
    expect(() => {
      // 故意传进一个坏事件
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      agent.notify(null as never);
    }).not.toThrow();
    expect(errors).toHaveLength(1);
    expect(agent.look().view).toBe('error');
    expect(() => {
      agent.frame();
    }).not.toThrow();
  });
});

describe('中止', () => {
  test('执行途中中止，下一帧停下，后面的命令不执行', async () => {
    const controller = new AbortController();
    let frames = 0;
    hook.frame = () => {
      frames += 1;
      if (frames === 3) {
        controller.abort();
      }
    };
    const result = await agent.act(
      { rev: rev(), do: ['go 20 3', 'go 3 3'] },
      { signal: controller.signal },
    );
    expect(result.stop).toEqual({ reason: 'aborted', command: 0 });
    expect(Dungeon.hero.pos).toBeGreaterThan(at(3, 3));
    expect(Dungeon.hero.pos).toBeLessThan(at(20, 3));
    expect(Dungeon.hero.ready).toBe(true);
    expect(result.status?.rev).toBe(2);
  });

  test('开始前已经中止就不执行', async () => {
    const current = rev();
    const result = await agent.act({ rev: current, do: ['wait'] }, { signal: AbortSignal.abort() });
    expect(result.stop).toEqual({ reason: 'aborted', command: 0 });
    expect(result.turns).toBe(0);
    expect(rev()).toBe(current);
  });
});

describe('until 和探索指定的出口', () => {
  test('until hp<N 在生命掉到 N 以下时停', async () => {
    Buff.affect(Dungeon.hero, Poison).set(10);
    const result = await act('go 25 3 until hp<17');
    expect(reason(result)).toBe('hp');
    expect(Dungeon.hero.HP).toBeLessThan(17);
  });

  test('until dist<N', async () => {
    rat(at(10, 3));
    agent.look();
    const result = await act('go 20 3 until dist<3');
    expect(reason(result)).toBe('dist');
  });

  test('explore X Y 先走到那个出口，再按附近的方向决定停不停', async () => {
    arena(false);
    const before = agent.look();
    const exits = before.view === 'status' ? before.exits : [];
    const [exit] = exits;
    expect(exit).toBeDefined();
    const [x, y] = exit?.pos ?? [0, 0];
    const result = await act(`explore ${x} ${y}`);
    // 清空的一层过一会儿会刷出新怪，所以也可能是 new
    expect(['choice', 'explored', 'stairs found', 'limit', 'new']).toContain(reason(result));
    expect(result.steps).toBeGreaterThan(0);
  });
});

test('女猎手走动时一直感知着墙后的同一只怪，不当成新敌人', async () => {
  start(1, 'HUNTRESS');
  arena();
  for (let y = 1; y <= 8; y += 1) {
    wall(at(4, y));
  }
  rat(at(5, 3));
  Dungeon.observe();
  const before = agent.look();
  expect(before.view === 'status' && before.enemies.length).toBe(1);
  const result = await act('go 3 5');
  expect(result.stop).toBeNull();
  expect(result.enemies).toHaveLength(1);
});

describe('选格子', () => {
  test('use 提问以后用 target 回答', async () => {
    const stars = give(new Shuriken(3));
    const asked = await act(`use ${numberOf(stars)} throw`);
    expect(asked.question?.kind).toBe('cell');
    const done = await act('target 6 3');
    expect(done.stop).toBeNull();
    expect(stars.quantity()).toBe(2);
  });

  test('use 带坐标时一步做完', async () => {
    const stars = give(new Shuriken(3));
    const result = await act(`use ${numberOf(stars)} throw 6 3`);
    expect(result.stop).toBeNull();
    expect(result.question).toBeNull();
    expect(stars.quantity()).toBe(2);
  });
});

describe('休息', () => {
  test('休息到满', async () => {
    Dungeon.hero.HP = 17;
    const result = await act('rest');
    expect(result.stop).toBeNull();
    expect(Dungeon.hero.HP).toBe(Dungeon.hero.HT);
  });
});

describe('物品编号', () => {
  test('按第一次出现在身上的顺序编，和看没看过背包无关；没有的编号列出现有物品', async () => {
    const missing = await act('use 99');
    expect(missing.rejected).toBe('invalid');
    expect(missing.message).toMatch(/^no item 99; you have: 1 .+; 2 /);
    const stars = give(new Shuriken(2));
    await act('wait');
    const before = numberOf(stars);
    // 扔光以后这个编号不再给别的物品
    await act(`use ${before} THROW 6 3`);
    await act(`use ${before} THROW 6 3`);
    const food = give(new ScrollOfUpgrade());
    expect(numberOf(food)).toBeGreaterThan(before);
    expect((await act(`use ${before}`)).message).toContain('no item');
  });
});

describe('审核发现的问题', () => {
  test('开始时睡着的敌人醒来就停', async () => {
    const mob = rat(at(8, 3), { hp: 8 });
    agent.look();
    let frames = 0;
    hook.frame = () => {
      frames += 1;
      if (frames === 2) {
        mob.state = mob.HUNTING;
      }
    };
    const result = await act('go 3 20');
    expect(reason(result)).toBe('new');
    expect(result.message).toBe('new: a woke up');
  });

  test('打睡着的敌人，它自己醒来不算', async () => {
    const mob = rat(at(4, 3), { paralysed: false });
    mob.HP = mob.HT = 1000;
    agent.look();
    const result = await act('attack a x3 until new');
    expect(result.stop).toBeNull();
  });

  test('一堆好几件东西不当成原地打转', async () => {
    arena(false);
    for (const item of [new Food(), new ScrollOfUpgrade(), new Shuriken(1), new Ankh()]) {
      Dungeon.level.drop(item, at(6, 3));
    }
    Dungeon.observe();
    // 清空的一层会刷出新怪打断探索，刷出来就拿掉
    hook.frame = () => {
      for (const mob of Dungeon.level.mobs) {
        Actor.remove(mob);
        Dungeon.level.mobs.delete(mob);
      }
    };
    expect(reason(await act('explore'))).not.toBe('loop');
    expect(Dungeon.level.heaps.get(at(6, 3))).toBeNull();
  });

  /** 一条横着的通道，只有第 3 行能走，(9,3) 以东没见过；NPC 堵在 (4,3) */
  function corridor(): void {
    arena(true);
    const { level } = Dungeon;
    for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
      if (Math.floor(cell / LevelGrid.WIDTH) !== 3) {
        level.set(cell, Terrain.WALL);
      }
      if (cell % LevelGrid.WIDTH >= 9) {
        level.visited[cell] = false;
      }
    }
    const ghost = new Ghost();
    ghost.pos = at(4, 3);
    Buff.prolong(ghost, Paralysis, 1000);
    GameScene.addMob(ghost);
    Dungeon.observe();
  }

  test('NPC 堵路时写明被谁挡住，不说探完了', async () => {
    corridor();
    for (const command of ['explore', 'explore', 'go 6 3']) {
      const result = await act(command);
      expect(result.stop?.reason).toBe('blocked');
      expect(result.stop?.by).toMatch(/^NPC /);
      expect(result.message).toContain('wait');
    }
  });

  test('act 里抛错以后英雄停下，返回里有状态和可用的 rev', async () => {
    let frames = 0;
    hook.frame = () => {
      frames += 1;
      if (frames === 3) {
        throw new Error('boom');
      }
    };
    const failed = await act('go 25 3');
    expect(failed.message).toContain('boom');
    expect(failed.status?.rev).toBe(2);
    expect(errors).toHaveLength(1);
    hook.frame = () => {};
    const stopped = Dungeon.hero.pos;
    for (let frame = 0; frame < 30; frame += 1) {
      await game.port.step();
    }
    expect(Dungeon.hero.pos - stopped).toBeLessThanOrEqual(1);
    expect((await agent.act({ rev: 2, do: ['wait'] })).stop).toBeNull();
  });

  test.each(['paused', 'human', 'hidden', 'aborted', 'limit'] as const)(
    '游戏一直停不下来时 %s 也能让调用返回',
    async (why) => {
      const controller = new AbortController();
      let frames = 0;
      let frozen = false;
      const port: Port = {
        ...game.port,
        frozen: () => frozen,
        step: async () => {
          await game.port.step();
          frames += 1;
          if (frames === 2) {
            frozen = true;
          }
          if (frames === 10) {
            game.outside.interrupted = why === 'paused' || why === 'human' ? why : null;
            game.outside.hidden = why === 'hidden';
            game.outside.now = why === 'limit' ? 31_000 : 0;
            if (why === 'aborted') {
              controller.abort();
            }
          }
        },
      };
      const other = createAgent(port, { rev: 1 });
      game.connect(other);
      const result = await other.act(
        { rev: 1, do: ['go 25 3', 'wait'] },
        { signal: controller.signal },
      );
      expect(result.stop?.reason).toBe(why);
      expect(frames).toBeLessThan(100);
      other.dispose();
    },
  );

  test('执行途中退回标题页时返回 ended', async () => {
    let frames = 0;
    hook.frame = () => {
      frames += 1;
      if (frames === 3) {
        GameInput.closeLevel();
      }
    };
    const result = await act('go 25 3');
    expect(reason(result)).toBe('ended');
  });
});

describe('审核建议和试玩问题', () => {
  test('血已经少时挨打就停，只掉持续伤害不停', async () => {
    Dungeon.hero.HP = 5;
    Buff.affect(Dungeon.hero, Poison).set(3);
    expect((await act('go 13 3 until hurt')).stop).toBeNull();
    Dungeon.hero.HP = 5;
    rat(at(14, 4), { paralysed: false, awake: true, hp: 1000 });
    agent.look();
    const result = await act('wait 50 until only hurt');
    expect(reason(result)).toBe('hurt');
  });

  test('替换掉 hp 条件而血少时提醒', async () => {
    Dungeon.hero.HP = 3;
    expect((await act('go 4 3 until new')).message ?? '').not.toContain('no hp stop');
    const result = await act('go 5 3 until only new');
    expect(result.message).toContain('no hp stop in effect');
  });

  test('批量命令写明每条做到哪', async () => {
    const result = await act('go 5 3', 'go 9 3');
    expect(formatAct(result)).toContain('done: 1 go 5 3: done, 2 steps; 2 go 9 3: done, 4 steps');
  });

  test('批量中途不能做的命令停 invalid，第一条就不能做时拒绝', async () => {
    const result = await act('wait', 'choose 1');
    expect(result.stop).toEqual({ reason: 'invalid', command: 1 });
    expect(result.message).toContain('no question');
  });

  test('被拒绝时只回原因和状态行', async () => {
    rat(at(8, 3));
    const result = await agent.act({ rev: 999, do: ['wait'] });
    expect(formatAct(result).split('\n')).toHaveLength(2);
  });

  test('走的路挨着醒着的敌人时先提醒', async () => {
    rat(at(8, 4), { awake: true, hp: 1000 });
    agent.look();
    const result = await act('go 12 3 until none');
    expect(formatAct(result)).toMatch(/^warning: passes next to a\n/);
  });

  test('点敌人它走开了，不说做完', async () => {
    const mob = rat(at(10, 3), { awake: true, hp: 1000 });
    agent.look();
    let frames = 0;
    hook.frame = () => {
      frames += 1;
      if (frames === 2) {
        mob.pos = at(25, 25);
        Dungeon.observe();
      }
    };
    const result = await act('go 10 3 until none');
    expect(reason(result)).toBe('gone');
  });

  test('开箱子写明开了什么', async () => {
    Dungeon.level.drop(new Food(), at(5, 3)).type = HeapType.CHEST;
    Dungeon.observe();
    const result = await act('go 5 3');
    expect(result.message).toMatch(/^opened .+ @5,3: /);
  });

  test('不要选格子的动作给了坐标时拒绝，不执行', async () => {
    const food = give(new Food());
    const before = food.quantity();
    const result = await act(`use ${numberOf(food)} EAT 5 5`);
    expect(result.rejected).toBe('invalid');
    expect(food.quantity()).toBe(before);
  });

  test('满血时 rest 写明', async () => {
    const result = await act('rest');
    expect(result.message).toBe('hp is already full');
    expect(formatAct(result)).toContain('done');
  });

  test('rest until none 不因新敌人停', async () => {
    Dungeon.hero.HP = Dungeon.hero.HT - 3;
    let frames = 0;
    hook.frame = () => {
      frames += 1;
      if (frames === 2) {
        rat(at(8, 3), { awake: true });
      }
    };
    const result = await act('rest until none');
    expect(result.stop).toBeNull();
  });

  test('探完时附上锁门和楼梯', async () => {
    arena(false);
    for (let i = 1; i <= 5; i += 1) {
      wall(at(5, i), at(i, 5));
    }
    Dungeon.level.set(at(5, 3), Terrain.LOCKED_DOOR);
    Dungeon.observe();
    const result = await act('explore');
    expect(reason(result)).toBe('explored');
    expect(result.message).toContain('locked @5,3');
    expect(result.message).toContain('search');
  });

  test('打过架以后，打中打空的句子换成头顶飘过的数字', async () => {
    const mob = rat(at(4, 3), { hp: 8 });
    mob.HP = mob.HT = 1000;
    agent.look();
    const result = await act('attack a x5');
    expect(result.log).toEqual([]);
    expect(result.floating?.map((one) => one.who)).toEqual(['a']);
    expect(formatAct(result)).toMatch(/seen: a (-\d+|0 \(armor\)|dodged)/);
  });

  test('打敌人时它走出视野以后死掉，只说不见了', async () => {
    const mob = rat(at(8, 3));
    // 经验涨了就看得出它死了，这里让它不给经验
    Object.assign(mob, { EXP: 0 });
    await act('wait');
    let frames = 0;
    hook.frame = () => {
      frames += 1;
      if (frames === 2) {
        mob.pos = at(25, 25);
        for (let y = 1; y < 31; y += 1) {
          Dungeon.level.set(at(15, y), Terrain.WALL);
        }
        Dungeon.observe();
        mob.die(null);
      }
    };
    expect(reason(await act('attack a'))).toBe('gone');
  });
});

describe('调用时英雄还在忙', () => {
  test.each(['paused', 'human', 'hidden', 'aborted', 'left'] as const)(
    '等它停下的途中 %s，命令不发出去',
    async (why) => {
      const controller = new AbortController();
      const food = give(new Food());
      const number = numberOf(food);
      const current = rev();
      // 真人点了远处，英雄走着的时候调 act
      game.port.input.tapCell(at(20, 3));
      let frames = 0;
      hook.frame = () => {
        frames += 1;
        if (frames !== 2) {
          return;
        }
        if (why === 'paused' || why === 'human') {
          game.outside.interrupted = why;
        }
        game.outside.hidden = why === 'hidden';
        if (why === 'aborted') {
          controller.abort();
        }
        if (why === 'left') {
          GameInput.closeLevel();
        }
      };
      const before = food.quantity();
      const result = await agent.act(
        { rev: current, do: [`use ${number} EAT`] },
        { signal: controller.signal },
      );
      expect(result.stop?.reason).toBe(why === 'left' ? 'ended' : why);
      expect(food.quantity()).toBe(before);
      expect(frames).toBeLessThan(100);
    },
  );

  test('第二个参数不对时回 rejected，不抛错', async () => {
    for (const options of [null, 1, { signal: 'x' }]) {
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      const result = await agent.act({ rev: rev(), do: ['wait'] }, options as never);
      expect(result.rejected, JSON.stringify(options)).toBe('invalid');
    }
  });
});

describe('更多场面', () => {
  test('开始时站在毒气里，算已有的持续伤害', async () => {
    GameScene.addBlob(Blob.seed(at(3, 3), 3000, ToxicGas));
    const result = await act('wait');
    expect(result.stop).toBeNull();
  });

  test('关掉提示窗口以后命令不合法，返回的 rev 还能用', async () => {
    Dungeon.level.set(at(3, 3), Terrain.SIGN);
    Sign.read(at(3, 3));
    const refused = await act('choose 1');
    expect(refused.rejected).toBe('invalid');
    expect(refused.log.join()).not.toBe('');
    await game.port.step();
    const next = await agent.act({ rev: refused.status?.rev, do: ['wait'] });
    expect(next.rejected).toBeUndefined();
  });

  test('背包腾出地方以后 explore 再去捡', async () => {
    arena(false);
    const { backpack } = Dungeon.hero.belongings;
    while (backpack.items.length < backpack.size) {
      new Sword().collect(backpack);
    }
    Dungeon.level.drop(new Sword(), at(6, 3));
    Dungeon.observe();
    expect((await act('explore')).message).toContain('cannot pick up');
    backpack.items.pop();
    await act('explore');
    expect(Dungeon.level.heaps.get(at(6, 3))).toBeNull();
  });

  test('饿着时休息写明原因', async () => {
    Dungeon.hero.HP = 5;
    Dungeon.hero.buff(Hunger)?.satisfy(-1000);
    const result = await act('rest until none');
    expect(formatAct(result)).toContain('hungry: resting uses food');
    expect(result.message).toContain('eat before resting');
  });

  test('持续掉血的状态后面写最近一回合掉了多少', async () => {
    Buff.affect(Dungeon.hero, Poison).set(6);
    const result = await act('wait 2 until none');
    expect(result.status?.buffs.join()).toMatch(/\(-\d+ last turn\)/);
  });

  test('地点和出口没变化时不再写', async () => {
    arena(false);
    await act('wait');
    const text = formatAct(await act('wait'));
    expect(text).not.toContain('exits:');
    expect(text).not.toContain('places:');
  });

  test('踩到陷阱写明位置', async () => {
    Dungeon.level.set(at(5, 3), Terrain.FIRE_TRAP);
    Dungeon.observe();
    const result = await act('go 5 3 until none');
    expect(result.message).toMatch(/trap triggered @5,3 \(.+\)/);
  });

  /** 清空的一层过一会儿会刷出新怪，不想要它时刷出来就拿掉 */
  function noMobs(): void {
    hook.frame = () => {
      for (const mob of Dungeon.level.mobs) {
        Actor.remove(mob);
        Dungeon.level.mobs.delete(mob);
      }
    };
  }

  test('岔路停 fork 并写出方向', async () => {
    arena(false);
    noMobs();
    const result = await act('explore 4 3');
    expect(reason(result)).toBe('fork');
    expect(result.message).toMatch(/@\d+,\d+/);
  });

  /** 一间屋子，右边是一池水，里面有食人鱼 */
  function pond(): Mob {
    for (let y = 1; y <= 8; y += 1) {
      for (let x = 8; x <= 12; x += 1) {
        Dungeon.level.set(at(x, y), Terrain.WATER);
      }
    }
    // 食人鱼离了水就死，让它离开视野时也待在水里
    Dungeon.level.set(at(30, 30), Terrain.WATER);
    const fish = new Piranha();
    fish.pos = at(9, 3);
    Buff.prolong(fish, Paralysis, 1000);
    GameScene.addMob(fish);
    Dungeon.observe();
    return fish;
  }

  /** 怪先露面、走开，走路途中又回到原处 */
  async function reappear(mob: Mob): Promise<ActResult> {
    mob.pos = at(30, 30);
    Dungeon.observe();
    await act('wait');
    let frames = 0;
    hook.frame = () => {
      frames += 1;
      if (frames === 2) {
        mob.pos = at(9, 3);
        Dungeon.observe();
      }
    };
    return act('go 3 8');
  }

  test('见过的食人鱼再次看见不算新情况，字母不变', async () => {
    const fish = pond();
    const first = agent.look();
    const letter = first.view === 'status' ? first.enemies[0]?.id : undefined;
    const result = await reappear(fish);
    expect(result.stop).toBeNull();
    expect(result.enemies[0]?.id).toBe(letter);
  });

  test('别的怪再次看见算新情况，写又出现', async () => {
    const mob = rat(at(9, 3), { hp: 100 });
    agent.look();
    const result = await reappear(mob);
    expect(reason(result)).toBe('new');
    expect(result.message).toBe('new: a reappeared');
  });

  test('explore 不穿过食人鱼的水', async () => {
    arena(false);
    pond();
    // 记下看见过食人鱼
    agent.look();
    const wet: number[] = [];
    hook.frame = () => {
      if (Dungeon.level.map[Dungeon.hero.pos] === Terrain.WATER) {
        wet.push(Dungeon.hero.pos);
      }
    };
    for (let call = 0; call < 6; call += 1) {
      await act('explore until none');
    }
    expect(wet).toEqual([]);
  });
});

describe('停下的时机', () => {
  /** 清空的一层会刷出新怪，刷出来就拿掉，只留 keep */
  function only(keep: Mob | null, then: () => void = () => {}): void {
    hook.frame = () => {
      for (const mob of Dungeon.level.mobs) {
        if (mob !== keep) {
          Actor.remove(mob);
          Dungeon.level.mobs.delete(mob);
        }
      }
      then();
    };
  }

  test('收住的途中死了，报 dead', async () => {
    let frames = 0;
    only(null, () => {
      frames += 1;
      if (frames === 3) {
        game.outside.interrupted = 'paused';
      }
      if (frames === 4) {
        Dungeon.hero.damage(1000, Dungeon.hero);
      }
    });
    const result = await act('go 20 3');
    expect(reason(result)).toBe('dead');
  });

  test('因为新敌人停下以后，游戏里的继续还能接着走', async () => {
    const mob = rat(at(22, 3));
    only(mob);
    expect(reason(await act('go 18 3'))).toBe('new');
    expect(Dungeon.hero.lastAction).not.toBeNull();
    hook.frame = () => {};
    Actor.remove(mob);
    Dungeon.level.mobs.delete(mob);
    GameInput.resume();
    for (let frame = 0; frame < 60; frame += 1) {
      await game.port.step();
    }
    expect(Dungeon.hero.pos).toBe(at(18, 3));
  });

  test('萨满从远处打中要停', async () => {
    const shaman = new Shaman();
    shaman.pos = at(8, 3);
    shaman.state = shaman.HUNTING;
    GameScene.addMob(shaman);
    Dungeon.hero.HP = Dungeon.hero.HT = 1000;
    only(shaman);
    agent.look();
    const result = await act('wait 60 until hurt');
    expect(reason(result)).toBe('hurt');
  });

  test('只是饿了不停，饿坏了才停', async () => {
    const hunger = Dungeon.hero.buff(Hunger);
    only(null);
    hunger?.satisfy(-259);
    expect((await act('wait 5')).stop).toBeNull();
    hunger?.satisfy(-60);
    const result = await act('wait 100 until status');
    expect(reason(result)).toBe('status');
  });
});
