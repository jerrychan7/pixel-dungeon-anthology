// 对应 [Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#Fadeleaf,TXT_DESC,activate,desc,Seed)。

import { t } from '@logic/plants/i18n';
import type { Char } from '@logic/actors/Char';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Dungeon } from '@logic/Dungeon';
import { PotionOfMindVision } from '@logic/items/potions/PotionOfMindVision';
import { ScrollOfTeleportation } from '@logic/items/scrolls/ScrollOfTeleportation';
import { notify } from '@logic/outside';
import { Plant, PlantSeed } from '@logic/plants/Plant';
import { at } from '@shared/at';

const NAME = () => t('Fadeleaf.name');
const SEED_NAME = () => t('Plant.seedOf', { plant: NAME() });

export class Fadeleaf extends Plant {
  constructor() {
    super();
    this.image = 6;
    this.plantNameText = NAME;
  }

  override activate(ch: Char | null): void {
    super.activate(ch);

    if (ch !== null && ch.isHero()) {
      ScrollOfTeleportation.teleportHero(ch);
      ch.curAction = null;
    } else if (ch !== null && ch.isMob()) {
      const newPos = randomCell();
      if (newPos !== -1) {
        // 不经过 move，所以不触发新格子上的东西。
        ch.pos = newPos;
        ch.sprite.place(newPos);
      }
    }

    if (at(Dungeon.visible, this.pos)) {
      notify({
        kind: 'particles',
        at: { cell: this.pos, part: 'area' },
        name: 'light',
        count: 3,
        interval: 0.2,
      });
    }
  }

  override desc(): string {
    return t('Fadeleaf.desc');
  }
}

export class FadeleafSeed extends PlantSeed {
  constructor() {
    super();
    this.plantNameText = NAME;

    this.nameText = SEED_NAME;
    this.imageValue = ItemSpriteSheet.SEED_FADELEAF;

    this.plantClass = Fadeleaf;
    this.alchemyClass = PotionOfMindVision;
  }

  override desc(): string {
    return t('Fadeleaf.desc');
  }
}

// 最多取 11 次，都取不到时是 -1。
function randomCell(): number {
  let count = 10;
  let newPos: number;
  do {
    newPos = Dungeon.level.randomRespawnCell();
    count -= 1;
  } while (newPos === -1 && count >= 0);
  return newPos;
}
