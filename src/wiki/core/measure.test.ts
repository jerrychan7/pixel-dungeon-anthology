// 每种状态的时长和强度都读得到。

import { beforeEach, describe, expect, it } from 'vitest';
import { Barkskin } from '@logic/actors/buffs/Barkskin';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { classOfId } from '@logic/class-ids';
import { storedClasses } from '@logic/register-all';
import { ANCHORS } from './anchors';
import { BUFF_FIELDS, buffsOn, buffState, putTarget, type Target } from './measure';
import { openScene } from './scene';

let target: Target;
beforeEach(() => {
  target = putTarget(openScene());
});

function buffIds(): string[] {
  return (
    storedClasses()
      .map(({ id }) => id)
      // 戒指的状态要有戒指才造得出来，它们没有时长，见 buffState。
      .filter((id) => classOfId(id)?.prototype instanceof Buff && !id.startsWith('items.rings.'))
  );
}

describe('buffsOn', () => {
  it('每一种状态都取得到，不认识的会抛错', () => {
    const states = buffIds().map((id) => {
      const made: unknown = Reflect.construct(classOfId(id) ?? Object, []);
      if (!(made instanceof Buff)) {
        throw new TypeError(id);
      }
      return buffState(made);
    });
    expect(states.length).toBeGreaterThan(35);
  });

  it('状态页上的状态和表里的编号都在类表里', () => {
    const known = new Set(buffIds());
    const effects = Object.entries(ANCHORS)
      .filter(([, [page]]) => page === 'effects')
      .map(([id]) => id);
    expect([...effects, ...Object.keys(BUFF_FIELDS)].filter((id) => !known.has(id))).toEqual([]);
  });

  it('时长和强度记在自己字段里的状态', () => {
    Buff.affect(target, Poison).set(6);
    Buff.affect(target, Burning).reignite(target);
    Buff.affect(target, Bleeding).set(5);
    Buff.affect(target, Barkskin).raiseLevel(4);
    Buff.prolong(target, Paralysis, 3);
    expect(buffsOn(target)).toEqual([
      { id: 'actors.buffs.Poison', turns: 6, strength: null },
      { id: 'actors.buffs.Burning', turns: 8, strength: null },
      { id: 'actors.buffs.Bleeding', turns: null, strength: 5 },
      { id: 'actors.buffs.Barkskin', turns: 4, strength: 4 },
      { id: 'actors.buffs.Paralysis', turns: 3, strength: null },
    ]);
  });
});
