// 对应 [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#Chasm,TXT_CHASM,TXT_YES,TXT_NO,TXT_JUMP,jumpConfirmed,heroJump,heroFall,heroLand,mobFall)。

import { t } from '@logic/levels/features/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Doom } from '@logic/actors/hero/HeroDeath';
import type { Mob } from '@logic/actors/mobs/Mob';
import { Assets } from '@content/Assets';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Buff } from '@logic/actors/buffs/Buff';
import { Badges } from '@logic/Badges';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { leaveByFall } from '@logic/leaving';
import { notify, Random } from '@logic/outside';
import { ask } from '@logic/questions';
import { onReset } from '@logic/reset';
import { Utils } from '@shared/Utils';

export class Chasm {
  // 玩家同意跳了。只有 heroFall 会清掉它，开新局也不清，和原版一样。
  static jumpConfirmed = false;

  static heroJump(hero: Hero): void {
    ask(
      {
        kind: 'dialog',
        icon: null,
        title: t('Chasm.title'),
        text: t('Chasm.jump'),
        options: [
          { label: t('Chasm.yes'), enabled: true },
          { label: t('Chasm.no'), enabled: true },
        ],
        closable: true,
      },
      (answer) => {
        if (answer !== null && 'option' in answer && answer.option === 0) {
          Chasm.jumpConfirmed = true;
          hero.resume();
        }
      },
    );
  }

  static heroFall(pos: number): void {
    Chasm.jumpConfirmed = false;

    notify({ kind: 'sound', name: Assets.SND_FALLING });

    if (Dungeon.hero.isAlive()) {
      Dungeon.hero.interrupt();
      // 从地板薄弱的房间掉下去时，下一层落在专门接人的房间里。
      const room = Dungeon.level.room(pos);
      leaveByFall(room !== null && room.type === 'WEAK_FLOOR');
    } else {
      Dungeon.hero.sprite.show(false);
    }
  }

  // 由进入下一层的代码调用。
  static heroLand(): void {
    const hero = Dungeon.hero;

    hero.sprite.splash({ bloodOf: hero.sprite.ref }, 10);
    notify({ kind: 'shake', strength: 4, seconds: 0.2 });

    const Cripple = classOf('Cripple');
    Buff.prolong(hero, Cripple, Cripple.DURATION);
    const fall: Doom = {
      onDeath() {
        Badges.validateDeathFromFalling();

        Dungeon.fail(Utils.format(ResultDescriptions.FALL, Dungeon.depth));
        GLog.n(() => t('Chasm.onDeath'));
      },
    };
    hero.damage(Random.IntRange(Math.trunc(hero.HT / 3), Math.trunc(hero.HT / 2)), fall);
  }

  // 只移除，不算杀死，所以不掉东西。
  static mobFall(mob: Mob): void {
    mob.destroy();
    mob.sprite.fall();
  }
}

onReset(() => {
  Chasm.jumpConfirmed = false;
});
