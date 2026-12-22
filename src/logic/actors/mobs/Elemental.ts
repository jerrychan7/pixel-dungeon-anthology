// 对应 [Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#Elemental,damageRoll,attackSkill,dr,attackProc,add,description,IMMUNITIES,immunities)。

import type { Char } from '@logic/actors/Char';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Frost } from '@logic/actors/buffs/Frost';
import { Mob } from '@logic/actors/mobs/Mob';
import { classSet } from '@logic/classes';
import { PotionOfLiquidFlame } from '@logic/items/potions/PotionOfLiquidFlame';
import { ScrollOfPsionicBlast } from '@logic/items/scrolls/ScrollOfPsionicBlast';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { Fire as FireEnchantment } from '@logic/items/weapon/enchantments/Fire';
import { Random } from '@logic/outside';

const IMMUNITIES = classSet(() => [Burning, FireEnchantment, WandOfFirebolt, ScrollOfPsionicBlast]);

export class Elemental extends Mob {
  constructor() {
    super();
    this.name = 'fire elemental';
    this.spriteId = 'ElementalSprite';

    this.HP = this.HT = 65;
    this.defenseSkillValue = 20;

    this.EXP = 10;
    this.maxLvl = 20;

    this.flying = true;

    this.loot = new PotionOfLiquidFlame();
    this.lootChance = 0.1;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(16, 20);
  }

  override attackSkill(_target: Char | null): number {
    return 25;
  }

  override dr(): number {
    return 5;
  }

  override attackProc(enemy: Char, damage: number): number {
    if (Random.Int(2) === 0) {
      Buff.affect(enemy, Burning).reignite(enemy);
    }

    return damage;
  }

  // 它免疫燃烧，Buff.attachTo 不会调用到这里，所以燃烧那一支和原版一样不会执行。
  override add(buff: Buff): void {
    if (buff instanceof Burning) {
      if (this.HP < this.HT) {
        this.HP += 1;
        this.sprite.burst('healing', 1);
      }
    } else {
      if (buff instanceof Frost) {
        this.damage(Random.NormalIntRange(1, Math.trunc((this.HT * 2) / 3)), buff);
      }
      super.add(buff);
    }
  }

  override description(): string {
    return (
      'Wandering fire elementals are a byproduct of summoning greater entities. ' +
      'They are too chaotic in their nature to be controlled by even the most powerful demonologist.'
    );
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
