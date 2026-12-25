// 页面上几条条件不是从返回值读得出来的，在这里照着玩一遍。

import { beforeEach, describe, expect, it } from 'vitest';
import { Badge } from '@content/Badge';
import { Buff } from '@logic/actors/buffs/Buff';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { Ankh } from '@logic/items/Ankh';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { DeferedDamage } from '@logic/items/armor/glyphs/Viscosity';
import { leaveByFall, leaveLevel } from '@logic/leaving';
import { clock } from '@logic/outside';
import { Statistics } from '@logic/Statistics';
import { Play } from '@logic/testing/play';

let play: Play;

beforeEach(() => {
  play = new Play();
});

const has = (badge: Badge) => Badges.filtered(false).includes(badge);

function start(): void {
  play.start();
  Dungeon.hero.HP = Dungeon.hero.HT = 100_000;
}

function go(leave: () => void): void {
  leave();
  play.change();
}

const down = () => {
  go(() => {
    leaveLevel('descend');
  });
};
const up = () => {
  go(() => {
    leaveLevel('ascend');
  });
};
const fall = () => {
  go(() => {
    leaveByFall(false);
  });
};

function kill(): void {
  const mob = [...Dungeon.level.mobs].find((one) => one.hostile);
  if (mob === undefined) {
    throw new Error('这一层没有敌对怪物了。');
  }
  mob.destroy();
}

describe('不杀怪徽章', () => {
  it('没杀过怪下楼就得到', () => {
    start();
    down();
    expect(has('NO_MONSTERS_SLAIN')).toBe(true);
  });

  it('杀过怪的那一层不给，下一层重新算', () => {
    start();
    kill();
    down();
    expect(has('NO_MONSTERS_SLAIN')).toBe(false);
    down();
    expect(has('NO_MONSTERS_SLAIN')).toBe(true);
  });

  it('掉下去当场不给，爬上去再走下来给', () => {
    start();
    fall();
    expect(has('NO_MONSTERS_SLAIN')).toBe(false);
    up();
    down();
    expect(has('NO_MONSTERS_SLAIN')).toBe(true);
  });

  it('到达更深一层以后在别的层杀怪也取消', () => {
    start();
    down();
    Statistics.completedWithNoKilling = false;
    Badges.reset();
    up();
    kill();
    down();
    down();
    expect(Statistics.completedWithNoKilling).toBe(false);
  });
});

it('带着护身灵药死于自己护甲的刻印，也得到徽章', () => {
  start();
  const { hero } = Dungeon;
  hero.belongings.armor = new ClothArmor();
  new Ankh().collect(hero.belongings.backpack);
  const damage = Buff.affect(hero, DeferedDamage);
  damage.prolong(10);
  hero.HP = 1;
  damage.act();
  expect(hero.isAlive()).toBe(false);
  expect(has('DEATH_FROM_GLYPH')).toBe(true);
});

it('夜间击杀连续计数，白天层里杀一个就清零', () => {
  play = new Play(1, 3);
  start();
  kill();
  kill();
  expect(Statistics.nightHunt).toBe(2);
  clock.hour = () => 12;
  down();
  kill();
  expect(Statistics.nightHunt).toBe(0);
});
