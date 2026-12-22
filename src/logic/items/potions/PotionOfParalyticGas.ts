// 对应 [PotionOfParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfParalyticGas.java#PotionOfParalyticGas,shatter,desc,price)。

import { Assets } from '@content/Assets';
import { Blob } from '@logic/actors/blobs/Blob';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Potion } from '@logic/items/potions/Potion';
import { notify } from '@logic/outside';
import { at } from '@shared/at';

export class PotionOfParalyticGas extends Potion {
  constructor() {
    super();
    this.nameValue = 'Potion of Paralytic Gas';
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

    GameScene.addBlob(Blob.seed(cell, 1000, ParalyticGas));
  }

  override desc(): string {
    return (
      'Upon exposure to open air, the liquid in this flask will vaporize ' +
      'into a numbing yellow haze. Anyone who inhales the cloud will be paralyzed ' +
      'instantly, unable to move for some time after the cloud dissipates. This ' +
      'item can be thrown at distant enemies to catch them within the effect of the gas.'
    );
  }

  override price(): number {
    return this.isKnown() ? 40 * this.quantityValue : super.price();
  }
}
