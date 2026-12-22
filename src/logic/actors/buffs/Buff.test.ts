// 覆盖：[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#target,attachTo,detach,act,icon,append,affect,prolong)、[FlavourBuff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/FlavourBuff.java#act)。

import { beforeEach, expect, test, vi } from 'vitest';
import { BuffIcon } from '@content/BuffIcon';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Char } from '@logic/actors/Char';
import { fillCharClasses } from '@logic/testing/actors';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';

class Mark extends FlavourBuff {}
class SpecialMark extends Mark {}

class Target extends Char {
  immune = new Set<unknown>();

  override immunities(): ReadonlySet<unknown> {
    return this.immune;
  }
}

let ch: Target;

beforeEach(() => {
  resetLogic({ seed: 1, output: new FakeView() });
  fillCharClasses();
  ch = new Target();
});

test('挂上时记下目标，加进角色和回合；去掉时都移除', () => {
  const buff = new Mark();
  expect(() => buff.target).toThrow('target');
  expect(buff.attachTo(ch)).toBe(true);
  expect(buff.target).toBe(ch);
  expect(ch.buff(Mark)).toBe(buff);
  expect(Actor.all().has(buff)).toBe(true);
  buff.detach();
  expect(ch.buff(Mark)).toBeNull();
  expect(Actor.all().has(buff)).toBe(false);
});

test('免疫只看自己的类，免疫时返回没有挂上的状态', () => {
  ch.immune = new Set([Mark]);
  const buff = Buff.affect(ch, Mark, 3);
  expect(buff).toBeInstanceOf(Mark);
  expect(buff.targetOrNull).toBeNull();
  expect(buff.attachTo(ch)).toBe(false);
  expect(ch.buffs().size).toBe(0);
  expect(Actor.all().size).toBe(0);

  expect(new SpecialMark().attachTo(ch)).toBe(true);
});

test('append 每次都新建一个', () => {
  const first = Buff.append(ch, Mark);
  const second = Buff.append(ch, Mark, 2);
  expect(ch.buffs()).toEqual(new Set([first, second]));
  expect([first.cooldown(), second.cooldown()]).toEqual([0, 2]);
});

test('affect 已有时返回已有的，时长累加；子类也算已有', () => {
  const buff = Buff.affect(ch, SpecialMark, 3);
  expect(Buff.affect(ch, Mark, 2)).toBe(buff);
  expect(buff.cooldown()).toBe(5);
  expect(Buff.affect(ch, Mark)).toBe(buff);
  expect(buff.cooldown()).toBe(5);
  expect(ch.buffs().size).toBe(1);
});

test('prolong 只补到这么长', () => {
  const buff = Buff.prolong(ch, Mark, 3);
  expect(buff.cooldown()).toBe(3);
  expect(Buff.prolong(ch, Mark, 2)).toBe(buff);
  expect(buff.cooldown()).toBe(3);
  Buff.prolong(ch, Mark, 5);
  expect(buff.cooldown()).toBe(5);
});

test('静态的 detach：按类只去掉一个，没有或者是 null 时什么也不做', () => {
  const first = Buff.append(ch, Mark);
  const second = Buff.append(ch, Mark);
  const detach = vi.spyOn(first, 'detach');
  Buff.detach(ch, Mark);
  expect(detach).toHaveBeenCalledTimes(1);
  expect(ch.buffs()).toEqual(new Set([second]));
  Buff.detach(second);
  expect(ch.buffs().size).toBe(0);
  Buff.detach(ch, Mark);
  Buff.detach(null);
  expect(ch.buffs().size).toBe(0);
});

test('普通状态行动一次就停用，一直挂着，没有图标', () => {
  const buff = Buff.affect(ch, Buff);
  expect(buff.act()).toBe(true);
  expect(buff.cooldown()).toBe(Number.MAX_VALUE);
  expect(ch.buff(Buff)).toBe(buff);
  expect(buff.icon()).toBe(BuffIcon.NONE);
});

test('FlavourBuff 行动时去掉自己', () => {
  const buff = Buff.affect(ch, Mark, 3);
  expect(buff.act()).toBe(true);
  expect(ch.buffs().size).toBe(0);
});
