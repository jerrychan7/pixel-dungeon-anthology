// 对应 [Bat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bat.java#Bat,damageRoll,attackSkill,dr,defenseVerb,attackProc,description,RESISTANCES,resistances)。

import type { Char } from '@logic/actors/Char';
import { Mob } from '@logic/actors/mobs/Mob';
import { classSet } from '@logic/classes';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { Leech } from '@logic/items/weapon/enchantments/Leech';
import { Random } from '@logic/outside';

const RESISTANCES = classSet(() => [Leech]);

export class Bat extends Mob {
  constructor() {
    super();
    this.name = 'vampire bat';
    this.spriteId = 'BatSprite';

    this.HP = this.HT = 30;
    this.defenseSkillValue = 15;
    this.baseSpeed = 2;

    this.EXP = 7;
    this.maxLvl = 15;

    this.flying = true;

    this.loot = new PotionOfHealing();
    this.lootChance = 0.125;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(6, 12);
  }

  override attackSkill(_target: Char | null): number {
    return 16;
  }

  override dr(): number {
    return 4;
  }

  override defenseVerb(): string {
    return 'evaded';
  }

  override attackProc(_enemy: Char, damage: number): number {
    const reg = Math.min(damage, this.HT - this.HP);

    if (reg > 0) {
      this.HP += reg;
      this.sprite.burst('healing', 1);
    }

    return damage;
  }

  override description(): string {
    return (
      'These brisk and tenacious inhabitants of cave domes may defeat much larger opponents by ' +
      'replenishing their health with each successful attack.'
    );
  }

  override resistances(): ReadonlySet<unknown> {
    return RESISTANCES();
  }
}
