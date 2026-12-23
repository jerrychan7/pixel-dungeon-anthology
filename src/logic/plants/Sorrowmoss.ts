// 对应 [Sorrowmoss.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sorrowmoss.java#Sorrowmoss,TXT_DESC,activate,desc,Seed)。

import { t } from '@logic/plants/i18n';
import type { Char } from '@logic/actors/Char';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Buff } from '@logic/actors/buffs/Buff';
import { Poison } from '@logic/actors/buffs/Poison';
import { Dungeon } from '@logic/Dungeon';
import { PotionOfToxicGas } from '@logic/items/potions/PotionOfToxicGas';
import { notify } from '@logic/outside';
import { Plant, PlantSeed } from '@logic/plants/Plant';
import { at } from '@shared/at';

const NAME = () => t('Sorrowmoss.name');
const SEED_NAME = () => t('Plant.seedOf', { plant: NAME() });

export class Sorrowmoss extends Plant {
  constructor() {
    super();
    this.image = 2;
    this.plantNameText = NAME;
  }

  override activate(ch: Char | null): void {
    super.activate(ch);

    if (ch !== null) {
      Buff.affect(ch, Poison).set(Poison.durationFactor(ch) * (4 + Math.trunc(Dungeon.depth / 2)));
    }

    if (at(Dungeon.visible, this.pos)) {
      notify({
        kind: 'particles',
        at: { cell: this.pos, part: 'center' },
        name: 'poisonSplash',
        count: 3,
        interval: 0,
      });
    }
  }

  override desc(): string {
    return t('Sorrowmoss.desc');
  }
}

export class SorrowmossSeed extends PlantSeed {
  constructor() {
    super();
    this.plantNameText = NAME;

    this.nameText = SEED_NAME;
    this.imageValue = ItemSpriteSheet.SEED_SORROWMOSS;

    this.plantClass = Sorrowmoss;
    this.alchemyClass = PotionOfToxicGas;
  }

  override desc(): string {
    return t('Sorrowmoss.desc');
  }
}
