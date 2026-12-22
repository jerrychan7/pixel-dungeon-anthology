// 对应 [Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#Thief,TXT_STOLE,TXT_CARRIES,item,ITEM,storeInBundle,restoreFromBundle,damageRoll,attackDelay,die,attackSkill,dr,attackProc,defenseProc,steal,description,Fleeing,nowhereToRun)。

import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundle } from '@logic/Bundlable';
import { Fleeing } from '@logic/actors/mobs/AiState';
import { Mob } from '@logic/actors/mobs/Mob';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { Random } from '@logic/outside';
import { Utils } from '@shared/Utils';

const ITEM = 'item';

export class Thief extends Mob {
  protected static readonly TXT_STOLE = '%s stole %s from you!';
  protected static readonly TXT_CARRIES = '\n\n%s is carrying a _%s_. Stolen obviously.';

  // 燃烧会读它，烧掉以后设成 null。
  item: Item | null = null;

  constructor() {
    super();
    this.name = 'crazy thief';
    this.spriteId = 'ThiefSprite';

    this.HP = this.HT = 20;
    this.defenseSkillValue = 12;

    this.EXP = 5;
    this.maxLvl = 10;

    this.loot = classOf('RingOfHaggler');
    this.lootChance = 0.01;

    this.FLEEING = new ThiefFleeing(this);
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(ITEM, this.item);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    const item = bundle.get(ITEM);
    if (item !== null && !(item instanceof Item)) {
      throw new TypeError('存档里小偷的 item 不是物品。');
    }
    this.item = item;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(1, 7);
  }

  override attackDelay(): number {
    return 0.5;
  }

  override die(cause: object | null): void {
    super.die(cause);

    if (this.item !== null) {
      Dungeon.level.drop(this.item, this.pos).dropped();
    }
  }

  override attackSkill(_target: Char | null): number {
    return 12;
  }

  override dr(): number {
    return 3;
  }

  override attackProc(enemy: Char, damage: number): number {
    if (this.item === null && enemy.isHero() && this.steal(enemy)) {
      this.state = this.FLEEING;
    }

    return damage;
  }

  // 和原版一样不调用父类，所以刺客偷袭它没有加成。
  override defenseProc(_enemy: Char, damage: number): number {
    if (this.state === this.FLEEING) {
      Dungeon.level.drop(new (classOf('Gold'))(), this.pos).dropped();
    }

    return damage;
  }

  protected steal(hero: Hero): boolean {
    const item = hero.belongings.randomUnequipped();
    if (item === null) {
      return false;
    }

    GLog.w(Thief.TXT_STOLE, this.name, item.name());

    item.detachAll(hero.belongings.backpack);
    this.item = item;

    return true;
  }

  override description(): string {
    let desc =
      'Deeper levels of the dungeon have always been a hiding place for all kinds of criminals. ' +
      'Not all of them could keep a clear mind during their extended periods so far from daylight. Long ago, ' +
      'these crazy thieves and bandits have forgotten who they are and why they steal.';

    if (this.item !== null) {
      desc += Utils.format(Thief.TXT_CARRIES, Utils.capitalize(this.name), this.item.name());
    }

    return desc;
  }
}

export class ThiefFleeing extends Fleeing {
  protected override nowhereToRun(): void {
    if (this.mob.buff(classOf('Terror')) === null) {
      this.mob.sprite.showStatus('negative', Mob.TXT_RAGE);
      this.mob.state = this.mob.HUNTING;
    } else {
      super.nowhereToRun();
    }
  }
}
