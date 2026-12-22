// 对应 [SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#SacrificialFire,TXT_WORTHY,TXT_UNWORTHY,TXT_REWARD,pos,restoreFromBundle,evolve,seed,sacrifice,tileDesc,Marked,DURATION,icon,toString,detach)。
// 原版的 use 只设定粒子，归画面，不在这里。

import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import { Assets } from '@content/Assets';
import { BuffIcon } from '@content/BuffIcon';
import { Actor } from '@logic/actors/Actor';
import { Blob } from '@logic/actors/blobs/Blob';
import { Buff } from '@logic/actors/buffs/Buff';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';
import { Journal } from '@logic/Journal';
import { notify, Random } from '@logic/outside';
import { at, setAt } from '@shared/at';

const TXT_WORTHY = '"Your sacrifice is worthy..." ';
const TXT_UNWORTHY = '"Your sacrifice is unworthy..." ';
const TXT_REWARD = '"Your sacrifice is worthy and so you are!" ';

function worth(ch: Char): number {
  if (ch.isMob()) {
    // 经验是 0 时也取随机数。
    return ch.exp() * Random.IntRange(1, 3);
  }
  return ch.isHero() ? ch.maxExp() : 0;
}

// 浓度是还要献祭多少经验。
export class SacrificialFire extends Blob {
  protected pos = 0;

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);

    // pos 不存档，取第一个有浓度的格子。全是 0 时保持原来的值。
    const found = this.cur.findIndex((value) => value > 0);
    if (found !== -1) {
      this.pos = found;
    }
  }

  protected override evolve(): void {
    const amount = at(this.cur, this.pos);
    setAt(this.off, this.pos, amount);
    this.volume = amount;

    const visible = at(Dungeon.visible, this.pos);
    const ch = Actor.findChar(this.pos);
    if (ch !== null) {
      if (visible && ch.buff(Marked) === null) {
        ch.sprite.burst('sacrificial', 20);
        notify({ kind: 'sound', name: Assets.SND_BURNING });
      }
      Buff.prolong(ch, Marked, Marked.DURATION);
    }
    if (visible) {
      Journal.add('SACRIFICIAL_FIRE');
    }
  }

  // 只有一个格子，换到新的格子。
  override seed(cell: number, amount: number): void {
    setAt(this.cur, this.pos, 0);
    this.pos = cell;
    setAt(this.cur, cell, amount);
    this.volume = amount;
  }

  static sacrifice(ch: Char): void {
    notify({ kind: 'wound', cell: ch.pos });

    const fire = Dungeon.level.blobOf(SacrificialFire);
    if (fire !== null) {
      const exp = worth(ch);

      if (exp > 0) {
        const volume = fire.volume - exp;
        if (volume > 0) {
          fire.seed(fire.pos, volume);
          GLog.w(TXT_WORTHY);
        } else {
          fire.seed(fire.pos, 0);
          Journal.remove('SACRIFICIAL_FIRE');

          GLog.w(TXT_REWARD);
          notify({
            kind: 'rays',
            at: { cell: fire.pos, part: 'center' },
            count: 7,
            color: 0x66ffff,
            additive: true,
          });
          Dungeon.level.drop(new ScrollOfWipeOut(), fire.pos).dropped();
        }
      } else {
        GLog.w(TXT_UNWORTHY);
      }
    }
  }

  override tileDesc(): string {
    return (
      'Sacrificial fire burns here. Every creature touched by this fire is marked as an offering ' +
      'for the spirits of the dungeon.'
    );
  }
}

export class Marked extends FlavourBuff {
  static readonly DURATION = 5;

  override icon(): number {
    return BuffIcon.SACRIFICE;
  }

  override toString(): string {
    return 'Marked for sacrifice';
  }

  // 角色死时先把血量设成 0，再去掉状态，所以带着标记死掉就算献祭。
  override detach(): void {
    if (!this.target.isAlive()) {
      SacrificialFire.sacrifice(this.target);
    }
    super.detach();
  }
}
