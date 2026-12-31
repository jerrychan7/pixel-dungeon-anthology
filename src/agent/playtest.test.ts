// 试玩发现的问题的场面。

import { beforeEach, describe, expect, test } from 'vitest';
import { Wand } from '@logic/items/wands/Wand';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { PotionOfFrost } from '@logic/items/potions/PotionOfFrost';
import { Statue } from '@logic/actors/mobs/Statue';
import { Piranha } from '@logic/actors/mobs/Piranha';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import type { Mob } from '@logic/actors/mobs/Mob';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { HeapType } from '@logic/items/HeapType';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { formatAct } from './index';
import {
  at,
  agent,
  hook,
  arena,
  wall,
  rat,
  give,
  numberOf,
  start,
  act,
  reason,
} from './testing/scene';

beforeEach(() => {
  start();
  arena();
});

describe('第二轮试玩', () => {
  /** 清空的一层会刷出新怪，刷出来就拿掉，只留 keep */
  function alone(keep: Mob | null = null): void {
    hook.frame = () => {
      for (const mob of Dungeon.level.mobs) {
        if (mob !== keep) {
          Actor.remove(mob);
          Dungeon.level.mobs.delete(mob);
        }
      }
    };
  }

  test('见过食人鱼以后一格一格走，不踩路上的楼梯', async () => {
    arena(false);
    Dungeon.level.set(at(28, 28), Terrain.EMPTY);
    // 只有第 3 行一条通道，下楼口在通道中间；英雄身边一格水里有食人鱼
    for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
      if (Math.floor(cell / LevelGrid.WIDTH) !== 3) {
        Dungeon.level.set(cell, Terrain.WALL);
      }
    }
    Dungeon.level.set(at(3, 2), Terrain.WATER);
    Dungeon.level.exit = at(7, 3);
    Dungeon.level.set(at(7, 3), Terrain.EXIT);
    Dungeon.observe();
    const fish = new Piranha();
    fish.pos = at(3, 2);
    Buff.prolong(fish, Paralysis, 1000);
    GameScene.addMob(fish);
    Dungeon.observe();
    agent.look();
    alone(fish);
    for (let call = 0; call < 4; call += 1) {
      await act('explore until none');
    }
    expect(Dungeon.depth).toBe(1);
    expect(Dungeon.hero.pos).toBeGreaterThan(at(7, 3));
  });

  test('explore X Y 不能指到楼梯上', async () => {
    const result = await act('explore 28 28');
    expect(result.rejected).toBe('invalid');
    expect(result.message).toContain('stairs');
  });

  test('没被惊动的活雕像不算醒着的敌人，惊动以后算新情况', async () => {
    arena(false);
    const statue = new Statue();
    statue.pos = at(6, 3);
    GameScene.addMob(statue);
    Dungeon.observe();
    alone(statue);
    const look = agent.look();
    expect(look.view === 'status' && look.enemies[0]?.state).toBe('passive');
    const calm = await act('wait');
    expect(formatAct(calm)).toContain('passive');
    expect(reason(await act('explore until only hp<1, new'))).not.toBe('enemies');
  });

  test('走过去打时敌人看不见了，接着走到最后位置，回报那个位置', async () => {
    const mob = rat(at(10, 3));
    await act('wait');
    alone(mob);
    let frames = 0;
    const clear = hook.frame;
    hook.frame = () => {
      clear();
      frames += 1;
      if (frames === 2) {
        mob.pos = at(25, 25);
        Dungeon.observe();
      }
    };
    const result = await act('attack a until none');
    expect(reason(result)).toBe('gone');
    expect(result.message).toContain('last seen at @10,3');
    expect(Dungeon.hero.pos).toBeGreaterThanOrEqual(at(9, 3));
  });

  test('一条 attack 里累计掉血超过开始时一半就停', async () => {
    const mob = rat(at(4, 3), { hp: 8 });
    mob.HP = mob.HT = 1000;
    agent.look();
    let frames = 0;
    hook.frame = () => {
      frames += 1;
      if (frames === 2 || frames === 4) {
        Dungeon.hero.HP -= 6;
      }
    };
    const result = await act('attack a until only lost>50%');
    expect(reason(result)).toBe('lost');
    expect(Dungeon.hero.HP).toBeLessThanOrEqual(8);
  });

  test('打完写打中几次、伤害和对方还剩多少', async () => {
    const mob = rat(at(4, 3), { hp: 8 });
    mob.HP = mob.HT = 1000;
    agent.look();
    const result = await act('attack a x4');
    expect(result.message).toMatch(/a now \d+%/);
  });

  test('箱子打开以后把里面的东西顺手捡起来', async () => {
    Dungeon.level.drop(new ScrollOfUpgrade(), at(5, 3)).type = HeapType.CHEST;
    Dungeon.observe();
    const result = await act('go 5 3');
    expect(result.message).toContain('picked it up');
    expect(Dungeon.level.heaps.get(at(5, 3))).toBeNull();
  });

  test('喝下药水认出是什么', async () => {
    const potion = give(new PotionOfHealing());
    Dungeon.hero.HP = 5;
    const fresh = new PotionOfFrost();
    fresh.collect(Dungeon.hero.belongings.backpack);
    const result = await act(`use ${numberOf(fresh)} DRINK`);
    expect(result.message).toMatch(/potion = .+Frost|Potion of Frost/i);
    expect(potion.quantity()).toBe(1);
  });

  test('隔着锁门时说出原因', async () => {
    for (let y = 1; y < 31; y += 1) {
      wall(at(8, y));
    }
    Dungeon.level.set(at(8, 3), Terrain.LOCKED_DOOR);
    Dungeon.observe();
    const result = await act('go 12 3');
    expect(result.message).toContain('locked door');
  });

  test('换层的返回不再写欢迎词', async () => {
    Dungeon.hero.pos = at(25, 28);
    Dungeon.observe();
    const result = await act('go 28 28');
    expect(reason(result)).toBe('level');
    expect(result.log.join()).not.toContain('Welcome');
    expect(result.map).toBeDefined();
  });

  test('死后只有状态、死因', async () => {
    Dungeon.hero.HP = 1;
    rat(at(4, 3), { paralysed: false, awake: true }).HP = 1000;
    const result = await act('wait 100 until none');
    expect(reason(result)).toBe('dead');
    expect(result.enemies).toEqual([]);
    expect(result.items).toEqual([]);
    expect(formatAct(result)).not.toContain('note:');
  });
});

describe('飘字', () => {
  test('只收画面上看得见的角色：看不见的怪掉血不写，写了也和没掉一样', async () => {
    const outputs: string[] = [];
    for (const damage of [0, 3]) {
      start();
      arena();
      const mob = rat(at(25, 25), { hp: 100 });
      agent.look();
      let frames = 0;
      hook.frame = () => {
        frames += 1;
        if (frames === 1 && damage > 0) {
          mob.damage(damage, Dungeon.hero);
        }
      };
      const result = await act('wait 3');
      expect(result.floating).toBeUndefined();
      outputs.push(formatAct(result));
    }
    expect(outputs[0]).toBe(outputs[1]);
  });

  test('看得见的角色掉血写出来', async () => {
    const mob = rat(at(8, 3), { hp: 100 });
    agent.look();
    let frames = 0;
    hook.frame = () => {
      frames += 1;
      if (frames === 1) {
        mob.damage(3, Dungeon.hero);
        Dungeon.hero.damage(2, mob);
      }
    };
    const text = formatAct(await act('wait 2 until none'));
    expect(text).toContain('a -3');
    expect(text).toContain('you -2');
  });

  test('法杖打完写格子上的次数', async () => {
    start(1, 'MAGE');
    arena();
    const mob = rat(at(7, 3), { hp: 100 });
    mob.HP = mob.HT = 1000;
    agent.look();
    const wand = Dungeon.hero.belongings.backpack.items.find((one) => one instanceof Wand);
    const weapon = Dungeon.hero.belongings.weapon;
    const staff = wand ?? weapon;
    expect(staff).toBeTruthy();
    const bag = agent.look({ view: 'bag' });
    const id = bag.view === 'bag' ? bag.items.find((one) => one.actions[0] === 'ZAP')?.id : 0;
    const result = await act(`attack a with ${id}`);
    expect(result.message).toMatch(/wand \(?\d\/\d\)?/);
    expect(formatAct(result)).toContain('seen: a -');
  });
});
