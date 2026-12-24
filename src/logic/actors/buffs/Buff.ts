// 对应 [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#Buff,target,attachTo,detach,act,icon,append,affect,prolong)。
// 原版的 append 出任何异常都返回 null，这里不捕获：没有无参构造的类由参数类型挡住，别的错误照常抛出。
// 1.9.2a 的改动见 [Buff.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#durationFactor)。

import type { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import type { Char } from '@logic/actors/Char';
import { BuffIcon } from '@content/BuffIcon';
import { Actor } from '@logic/actors/Actor';
import { classOf } from '@logic/classes';
import { present } from '@shared/at';

export class Buff extends Actor {
  // null 表示还没有挂到角色身上。
  targetOrNull: Char | null = null;

  get target(): Char {
    return present(this.targetOrNull, '状态的 target');
  }

  // 目标免疫时返回 false。
  attachTo(target: Char): boolean {
    if (target.immunities().has(this.constructor)) {
      return false;
    }

    this.targetOrNull = target;
    target.add(this);

    return true;
  }

  detach(): void {
    this.target.remove(this);
  }

  override act(): boolean {
    this.diactivate();
    return true;
  }

  icon(): number {
    return BuffIcon.NONE;
  }

  // 元素戒指让减速的时长打的折扣，没有戴时是 1。戒指的类从登记表取，直接 import 会循环。
  static durationFactor(ch: Char): number {
    const r = ch.buff(classOf('Resistance'));
    return r !== null ? r.durationFactor() : 1;
  }

  // 目标免疫时，返回的是没有挂上的状态，不是 null。
  static append<T extends Buff>(target: Char, c: new () => T): T;
  static append<T extends FlavourBuff>(target: Char, c: new () => T, duration: number): T;
  static append<T extends Buff>(target: Char, c: new () => T, duration?: number): T {
    const buff = new c();
    buff.attachTo(target);
    if (duration !== undefined) {
      buff.spend(duration);
    }
    return buff;
  }

  // 已有时返回已有的；写了时长就在剩余时间上再加这么长。
  static affect<T extends Buff>(target: Char, c: new () => T): T;
  static affect<T extends FlavourBuff>(target: Char, c: new () => T, duration: number): T;
  static affect<T extends Buff>(target: Char, c: new () => T, duration?: number): T {
    const buff = target.buff(c) ?? Buff.append(target, c);
    if (duration !== undefined) {
      buff.spend(duration);
    }
    return buff;
  }

  // 剩余时间不足 duration 时才补到这么长。
  static prolong<T extends FlavourBuff>(target: Char, c: new () => T, duration: number): T {
    const buff = Buff.affect(target, c);
    buff.postpone(duration);
    return buff;
  }

  static detach(buff: Buff | null): void;
  static detach(target: Char, c: abstract new (...args: never[]) => Buff): void;
  static detach(from: Buff | Char | null, c?: abstract new (...args: never[]) => Buff): void {
    if (from instanceof Buff) {
      from.detach();
    } else if (from !== null && c !== undefined) {
      from.buff(c)?.detach();
    }
  }
}
