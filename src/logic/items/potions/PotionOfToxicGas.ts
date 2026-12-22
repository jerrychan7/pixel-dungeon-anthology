// 对应 [PotionOfToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfToxicGas.java#PotionOfToxicGas,shatter,desc,price)。

import { Assets } from '@content/Assets';
import { Blob } from '@logic/actors/blobs/Blob';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Potion } from '@logic/items/potions/Potion';
import { notify } from '@logic/outside';
import { at } from '@shared/at';

export class PotionOfToxicGas extends Potion {
  constructor() {
    super();
    this.nameValue = 'Potion of Toxic Gas';
  }

  protected override isHarmful(): boolean {
    return true;
  }

  override shatter(cell: number): void {
    if (at(Dungeon.visible, cell)) {
      this.setKnown();

      this.splash(cell);
      notify({ kind: 'sound', name: Assets.SND_SHATTER });
    }

    GameScene.addBlob(Blob.seed(cell, 1000, ToxicGas));
  }

  override desc(): string {
    return (
      'Uncorking or shattering this pressurized glass will cause ' +
      'its contents to explode into a deadly cloud of toxic green gas. ' +
      'You might choose to fling this potion at distant enemies ' +
      'instead of uncorking it by hand.'
    );
  }

  override price(): number {
    return this.isKnown() ? 40 * this.quantityValue : super.price();
  }
}
