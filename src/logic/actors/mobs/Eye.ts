// 对应 [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#Eye,TXT_DEATHGAZE_KILLED,dr,hitCell,canAttack,attackSkill,attackDelay,doAttack,attack,description,RESISTANCES,resistances,IMMUNITIES,immunities)。

import { t } from '@logic/actors/mobs/i18n';
import { Actor } from '@logic/actors/Actor';
import { Light } from '@logic/actors/buffs/Light';
import { Terror } from '@logic/actors/buffs/Terror';
import { Char } from '@logic/actors/Char';
import { Mob } from '@logic/actors/mobs/Mob';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Dewdrop } from '@logic/items/Dewdrop';
import { WandOfDisintegration } from '@logic/items/wands/WandOfDisintegration';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { Leech } from '@logic/items/weapon/enchantments/Leech';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify, Random } from '@logic/outside';
import { at } from '@shared/at';
import { Utils } from '@shared/Utils';

const RESISTANCES = classSet(() => [WandOfDisintegration, Death, Leech]);
const IMMUNITIES = classSet(() => [Terror]);

const NAME = () => t('Eye.name');

export class Eye extends Mob {
  private hitCell = 0;

  constructor() {
    super();
    this.nameText = NAME;
    this.spriteId = 'EyeSprite';

    this.HP = this.HT = 100;
    this.defenseSkillValue = 20;
    this.viewDistance = Light.DISTANCE;

    this.EXP = 13;
    this.maxLvl = 25;

    this.flying = true;

    this.loot = new Dewdrop();
    this.lootChance = 0.5;
  }

  override dr(): number {
    return 10;
  }

  override canAttack(enemy: Char): boolean {
    this.hitCell = Ballistica.cast(this.pos, enemy.pos, true, false);

    for (let i = 1; i < Ballistica.distance; i += 1) {
      if (at(Ballistica.trace, i) === enemy.pos) {
        return true;
      }
    }
    return false;
  }

  override attackSkill(_target: Char | null): number {
    return 30;
  }

  override attackDelay(): number {
    return 1.6;
  }

  override doAttack(enemy: Char): boolean {
    this.spend(this.attackDelay());

    let rayVisible = false;

    for (let i = 0; i < Ballistica.distance; i += 1) {
      if (at(Dungeon.visible, at(Ballistica.trace, i))) {
        rayVisible = true;
      }
    }

    if (rayVisible) {
      this.sprite.attack(this.hitCell);
      return false;
    }
    this.attack(enemy);
    return true;
  }

  // 读的是 canAttack 算好的弹道，中间可能隔着整段动画。
  override attack(_enemy: Char): boolean {
    for (let i = 1; i < Ballistica.distance; i += 1) {
      const pos = at(Ballistica.trace, i);

      const ch = Actor.findChar(pos);
      if (ch === null) {
        continue;
      }

      if (Char.hit(this, ch, true)) {
        ch.damage(Random.NormalIntRange(14, 20), this);

        if (at(Dungeon.visible, pos)) {
          ch.sprite.flash();
          notify({
            kind: 'particles',
            at: { cell: pos, part: 'center' },
            name: 'purpleBurst',
            count: { min: 1, max: 2 },
            interval: 0,
          });
        }

        if (!ch.isAlive() && ch === Dungeon.hero) {
          Dungeon.fail(
            Utils.format(ResultDescriptions.MOB, Utils.indefinite(this.name), Dungeon.depth),
          );
          GLog.n(t('Eye.deathgaze', { name: this.name }));
        }
      } else {
        ch.sprite.showStatus('neutral', ch.defenseVerb());
      }
    }

    return true;
  }

  override description(): string {
    return t('Eye.desc');
  }

  override resistances(): ReadonlySet<unknown> {
    return RESISTANCES();
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
