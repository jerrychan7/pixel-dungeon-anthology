// 对应 [LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#LightningTrap,name,trigger,LIGHTNING,Electricity)。

import type { Char } from '@logic/actors/Char';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify, Random } from '@logic/outside';
import { Utils } from '@shared/Utils';

const NAME = 'lightning trap';

// 只用来按类判断免疫和抗性。
export class Electricity {}

let lightning: Electricity | null = null;

export class LightningTrap {
  // 闪电类伤害共用的来源。模块加载时不能造对象，所以第一次用到时再造。
  static get LIGHTNING(): Electricity {
    lightning ??= new Electricity();
    return lightning;
  }

  static trigger(pos: number, ch: Char | null): void {
    if (ch !== null) {
      const damage = Random.Int(Math.trunc(ch.HP / 3), Math.trunc((2 * ch.HP) / 3));
      ch.damage(Math.max(1, damage), LightningTrap.LIGHTNING);
      if (ch.isHero()) {
        notify({ kind: 'shake', strength: 2, seconds: 0.3 });

        if (!ch.isAlive()) {
          Dungeon.fail(Utils.format(ResultDescriptions.TRAP, NAME, Dungeon.depth));
          GLog.n('You were killed by a discharge of a lightning trap...');
        } else {
          ch.belongings.charge(false);
        }
      }

      notify({ kind: 'lightning', cells: [pos - LevelGrid.WIDTH, pos + LevelGrid.WIDTH] });
      notify({ kind: 'lightning', cells: [pos - 1, pos + 1] });
    }

    // 个数只影响画面，由画面自己取随机数。
    notify({
      kind: 'particles',
      at: { cell: pos, part: 'center' },
      name: 'spark',
      count: { min: 3, max: 4 },
      interval: 0,
    });
  }
}
