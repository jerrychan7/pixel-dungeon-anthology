// 对应 [Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#Rotberry,TXT_DESC,activate,desc,Seed,collect)。

import type { Char } from '@logic/actors/Char';
import type { Bag } from '@logic/items/bags/Bag';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Actor } from '@logic/actors/Actor';
import { Blob } from '@logic/actors/blobs/Blob';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Buff } from '@logic/actors/buffs/Buff';
import { Roots } from '@logic/actors/buffs/Roots';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { notify } from '@logic/outside';
import { Plant, PlantSeed } from '@logic/plants/Plant';

const TXT_DESC = 'Berries of this shrub taste like sweet, sweet death.';

export class Rotberry extends Plant {
  constructor() {
    super();
    this.image = 7;
    this.plantName = 'Rotberry';
  }

  override activate(ch: Char | null): void {
    super.activate(ch);

    GameScene.addBlob(Blob.seed(this.pos, 100, ToxicGas));

    Dungeon.level.drop(new RotberrySeed(), this.pos).dropped();

    if (ch !== null) {
      Buff.prolong(ch, Roots, Actor.TICK * 3);
    }
  }

  override desc(): string {
    return TXT_DESC;
  }
}

export class RotberrySeed extends PlantSeed {
  constructor() {
    super();
    this.plantName = 'Rotberry';

    this.nameValue = `seed of ${this.plantName}`;
    this.imageValue = ItemSpriteSheet.SEED_ROTBERRY;

    this.plantClass = Rotberry;
    this.alchemyClass = PotionOfStrength;
  }

  // 有种子袋时，父类的 collect 会再调用一次这里，所以吼两次，和原版一样。
  override collect(container: Bag): boolean {
    if (!super.collect(container)) {
      return false;
    }

    if (Dungeon.levelOrNull !== null) {
      for (const mob of Dungeon.level.mobs) {
        mob.beckon(Dungeon.hero.pos);
      }

      GLog.w('The seed emits a roar that echoes throughout the dungeon!');
      notify({
        kind: 'particles',
        at: { cell: Dungeon.hero.pos, part: 'center' },
        name: 'scream',
        count: 3,
        interval: 0.3,
      });
      notify({ kind: 'sound', name: Assets.SND_CHALLENGE });
    }

    return true;
  }

  override desc(): string {
    return TXT_DESC;
  }
}
