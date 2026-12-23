// 对应 [Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#Earthroot,TXT_DESC,activate,desc,Seed,Armor,STEP,pos,level,attachTo,act,absorb,icon,toString,POS,LEVEL,storeInBundle,restoreFromBundle)。

import { t } from '@logic/plants/i18n';
import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import { BuffIcon } from '@content/BuffIcon';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Buff } from '@logic/actors/buffs/Buff';
import { Dungeon } from '@logic/Dungeon';
import { PotionOfParalyticGas } from '@logic/items/potions/PotionOfParalyticGas';
import { notify } from '@logic/outside';
import { Plant, PlantSeed } from '@logic/plants/Plant';
import { at } from '@shared/at';

const NAME = () => t('Earthroot.name');
const SEED_NAME = () => t('Plant.seedOf', { plant: NAME() });

export class Earthroot extends Plant {
  constructor() {
    super();
    this.image = 5;
    this.plantNameText = NAME;
  }

  override activate(ch: Char | null): void {
    super.activate(ch);

    if (ch !== null) {
      // 直接赋值，不是取较大的。
      Buff.affect(ch, EarthrootArmor).levelValue = ch.HT;
    }

    if (at(Dungeon.visible, this.pos)) {
      notify({
        kind: 'particles',
        at: { cell: this.pos, part: 'bottom' },
        name: 'earth',
        count: 8,
        interval: 0.05,
      });
      notify({ kind: 'shake', strength: 1, seconds: 0.4 });
    }
  }

  override desc(): string {
    return t('Earthroot.desc');
  }
}

export class EarthrootSeed extends PlantSeed {
  constructor() {
    super();
    this.plantNameText = NAME;

    this.nameText = SEED_NAME;
    this.imageValue = ItemSpriteSheet.SEED_EARTHROOT;

    this.plantClass = Earthroot;
    this.alchemyClass = PotionOfParalyticGas;
  }

  override desc(): string {
    return t('Earthroot.desc');
  }
}

const STEP = 1;
const POS = 'pos';
const LEVEL = 'level';

export class EarthrootArmor extends Buff {
  private pos = 0;
  // 还能挡多少伤害。
  levelValue = 0;

  // 恢复时角色也会调用它，存档里的 pos 被改成角色当时的位置，和原版一样。
  override attachTo(target: Char): boolean {
    this.pos = target.pos;
    return super.attachTo(target);
  }

  override act(): boolean {
    if (this.target.pos !== this.pos) {
      this.detach();
    }
    this.spend(STEP);
    return true;
  }

  // 返回没有挡住的伤害。
  absorb(damage: number): number {
    if (damage >= this.levelValue) {
      this.detach();
      return damage - this.levelValue;
    }
    this.levelValue -= damage;
    return 0;
  }

  // 原版的 level( int )：新值更大时才改。
  raiseLevel(value: number): void {
    if (this.levelValue < value) {
      this.levelValue = value;
    }
  }

  override icon(): number {
    return BuffIcon.ARMOR;
  }

  override toString(): string {
    return t('EarthrootArmor.name');
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(POS, this.pos);
    bundle.put(LEVEL, this.levelValue);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.pos = bundle.getInt(POS);
    this.levelValue = bundle.getInt(LEVEL);
  }
}
