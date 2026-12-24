// 每种状态的时长和强度都读得到。

import { beforeEach, describe, expect, it } from 'vitest';
import { Barkskin } from '@logic/actors/buffs/Barkskin';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Buff } from '@logic/actors/buffs/Buff';
import { Combo } from '@logic/actors/buffs/Combo';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Shadows } from '@logic/actors/buffs/Shadows';
import type { Char } from '@logic/actors/Char';
import { DeferedDamage } from '@logic/items/armor/glyphs/Viscosity';
import { Burning } from '@logic/actors/buffs/Burning';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { classOfId } from '@logic/class-ids';
import { storedClasses } from '@logic/register-all';
import { ANCHORS } from './anchors';
import { BUFF_FIELDS, buffsOn, buffState, putTarget, type Target } from './measure';
import { objectOf } from './game';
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
    Buff.affect(target, Barkskin).raiseLevel(10);
    Buff.prolong(target, Paralysis, 3);
    expect(buffsOn(target)).toEqual([
      { id: 'actors.buffs.Poison', turns: 6, strength: 6 },
      { id: 'actors.buffs.Burning', turns: 8, strength: 8 },
      { id: 'actors.buffs.Bleeding', turns: null, strength: 5 },
      { id: 'actors.buffs.Barkskin', turns: 9, strength: 10 },
      { id: 'actors.buffs.Paralysis', turns: 3, strength: null },
    ]);
  });
});

// 挂上以后让它一回合一回合地行动，数到它从角色身上消失时过了多久。到上限还在的返回 null。
function lasted(ch: Char, buff: Buff): number | null {
  for (let i = 0; i < 100 && ch.buffs().has(buff); i += 1) {
    const now = buff.cooldown();
    buff.act();
    if (!ch.buffs().has(buff)) {
      return now;
    }
  }
  return null;
}

// 挂上以后还要调用一次方法才有时长的状态。
function start(buff: Buff, ch: Char): void {
  if (buff instanceof Barkskin) {
    buff.raiseLevel(10);
  } else if (buff instanceof Bleeding) {
    buff.set(5);
  } else if (buff instanceof Burning) {
    buff.reignite(ch);
  } else if (buff instanceof Combo) {
    buff.hit(ch, 10);
  } else if (buff instanceof Poison) {
    buff.set(6.5);
  } else if (buff instanceof Shadows) {
    buff.prolong();
  } else if (buff instanceof DeferedDamage) {
    buff.prolong(5);
  } else if (buff instanceof FlavourBuff) {
    buff.spend(3);
  }
}

// 每回合造成伤害的状态：时长是造成几次伤害。
function hurts(buff: Buff): boolean {
  return buff instanceof Burning || buff instanceof Poison || buff instanceof DeferedDamage;
}

// 让它行动到消失，数角色掉了几次血。
function damaged(ch: Char, buff: Buff): number {
  let times = 0;
  for (let i = 0; i < 100 && ch.buffs().has(buff); i += 1) {
    const before = ch.HP;
    buff.act();
    times += ch.HP < before ? 1 : 0;
  }
  return times;
}

// 参加列表要在收集测试时就有类表。
openScene();

describe('逐回合推进数出来的时长和伤害次数', () => {
  it.each(buffIds().filter((id) => id !== 'items.wands.Wand.Charger'))('%s', (id) => {
    const { hero } = openScene();
    const buff = objectOf(id);
    if (!(buff instanceof Buff)) {
      throw new TypeError(id);
    }
    // 血量很大：燃烧不会中途熄灭，也打不死。
    hero.HP = hero.HT = 1_000_000;
    expect(buff.attachTo(hero)).toBe(true);
    start(buff, hero);
    const { turns } = buffState(buff);
    // turns 是 null 的由血量、地形这些决定何时结束，不数。
    if (turns !== null) {
      expect(hurts(buff) ? damaged(hero, buff) : lasted(hero, buff)).toBeCloseTo(turns, 6);
    }
  });
});
