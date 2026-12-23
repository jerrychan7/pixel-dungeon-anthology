// 对应 [Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#Sungrass,TXT_DESC,activate,desc,Seed,Health,STEP,pos,attachTo,act,icon,toString,POS,storeInBundle,restoreFromBundle)。

import { t } from '@logic/plants/i18n';
import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import { BuffIcon } from '@content/BuffIcon';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Buff } from '@logic/actors/buffs/Buff';
import { Dungeon } from '@logic/Dungeon';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { notify } from '@logic/outside';
import { Plant, PlantSeed } from '@logic/plants/Plant';
import { at } from '@shared/at';

const NAME = () => t('Sungrass.name');
const SEED_NAME = () => t('Plant.seedOf', { plant: NAME() });

export class Sungrass extends Plant {
  constructor() {
    super();
    this.image = 4;
    this.plantNameText = NAME;
  }

  override activate(ch: Char | null): void {
    super.activate(ch);

    if (ch !== null) {
      Buff.affect(ch, SungrassHealth);
    }

    if (at(Dungeon.visible, this.pos)) {
      notify({
        kind: 'particles',
        at: { cell: this.pos, part: 'area' },
        name: 'shaft',
        count: 3,
        interval: 0.2,
      });
    }
  }

  override desc(): string {
    return t('Sungrass.desc');
  }
}

export class SungrassSeed extends PlantSeed {
  constructor() {
    super();
    this.plantNameText = NAME;

    this.nameText = SEED_NAME;
    this.imageValue = ItemSpriteSheet.SEED_SUNGRASS;

    this.plantClass = Sungrass;
    this.alchemyClass = PotionOfHealing;
  }

  override desc(): string {
    return t('Sungrass.desc');
  }
}

const STEP = 5;
const POS = 'pos';

export class SungrassHealth extends Buff {
  private pos = 0;

  // 恢复时角色也会调用它，存档里的 pos 被改成角色当时的位置，和原版一样。
  override attachTo(target: Char): boolean {
    this.pos = target.pos;
    return super.attachTo(target);
  }

  override act(): boolean {
    const target = this.target;
    if (target.pos !== this.pos || target.HP >= target.HT) {
      this.detach();
    } else {
      target.HP = Math.min(target.HT, target.HP + Math.trunc(target.HT / 10));
      target.sprite.burst('healing', 1);
    }
    this.spend(STEP);
    return true;
  }

  override icon(): number {
    return BuffIcon.HEALING;
  }

  override toString(): string {
    return t('SungrassHealth.name');
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(POS, this.pos);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.pos = bundle.getInt(POS);
  }
}
