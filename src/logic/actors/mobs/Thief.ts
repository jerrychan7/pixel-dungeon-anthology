// 对应 [Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#Thief,TXT_STOLE,TXT_CARRIES,item,ITEM,storeInBundle,restoreFromBundle,damageRoll,attackDelay,die,attackSkill,dr,attackProc,defenseProc,steal,description,Fleeing,nowhereToRun)。

import { capitalizeShown } from '@shared/i18n';
import { t } from '@logic/actors/mobs/i18n';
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

const ITEM = 'item';

const NAME = () => t('Thief.name');

export class Thief extends Mob {
  // 燃烧会读它，烧掉以后设成 null。
  item: Item | null = null;

  constructor() {
    super();
    this.nameText = NAME;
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

    GLog.w(() => t('Thief.stole', { name: this.name, item: item.name() }));

    item.detachAll(hero.belongings.backpack);
    this.item = item;

    return true;
  }

  override description(): string {
    let desc = t('Thief.desc');

    if (this.item !== null) {
      // 原版把名字首字母大写后填在句首。有的语言把名字放在句中，这里改成给整句（开头两个换行之后）
      // 转首字母大写，英文结果相同。
      const carries = t('Thief.carries', { name: this.name, item: this.item.name() });
      desc += carries.replace(/\S[\s\S]*/, (sentence) => capitalizeShown(sentence));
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
