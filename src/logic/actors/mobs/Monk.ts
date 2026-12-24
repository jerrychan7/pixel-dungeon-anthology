// 对应 [Monk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Monk.java#Monk,TXT_DISARM,damageRoll,attackSkill,attackDelay,dr,defenseVerb,die,attackProc,description,IMMUNITIES,immunities)。

import { t } from '@logic/actors/mobs/i18n';
import type { Char } from '@logic/actors/Char';
import { Mob } from '@logic/actors/mobs/Mob';
import { classOf, classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Food } from '@logic/items/food/Food';
import { Random } from '@logic/outside';

const IMMUNITIES = classSet(() => [classOf('Amok'), classOf('Terror')]);

const NAME = () => t('Monk.name');

export class Monk extends Mob {
  constructor() {
    super();
    this.nameText = NAME;
    this.spriteId = 'MonkSprite';

    this.HP = this.HT = 70;
    this.defenseSkillValue = 30;

    this.EXP = 11;
    this.maxLvl = 21;

    this.loot = new Food();
    this.lootChance = 0.083;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(12, 16);
  }

  override attackSkill(_target: Char | null): number {
    return 30;
  }

  override attackDelay(): number {
    return 0.5;
  }

  override dr(): number {
    return 2;
  }

  override defenseVerb(): string {
    return t('Monk.defenseVerb');
  }

  override die(cause: object | null): void {
    classOf('ImpQuest').process(this);

    super.die(cause);
  }

  override attackProc(enemy: Char, damage: number): number {
    // 先取随机数，再看是不是英雄。
    if (Random.Int(6) === 0 && enemy === Dungeon.hero) {
      const hero = Dungeon.hero;
      const weapon = hero.belongings.weapon;

      if (weapon !== null && !(weapon instanceof classOf('Knuckles')) && !weapon.cursed) {
        hero.belongings.weapon = null;
        Dungeon.level.drop(weapon, hero.pos).dropped();
        GLog.w(() => t('Monk.disarm', { name: this.name, weapon: weapon.name() }));
      }
    }

    return damage;
  }

  override description(): string {
    return t('Monk.desc');
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
