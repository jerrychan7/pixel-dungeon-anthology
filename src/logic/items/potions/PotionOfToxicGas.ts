// 对应 [PotionOfToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfToxicGas.java#PotionOfToxicGas,shatter,desc,price)。

import { t } from '@logic/items/potions/i18n';
import { Assets } from '@content/Assets';
import { Blob } from '@logic/actors/blobs/Blob';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Potion } from '@logic/items/potions/Potion';
import { notify } from '@logic/outside';
import { at } from '@shared/at';

// 放在模块里，同一种药水的两个对象拿到同一个函数，逐字段比较时才相等。
const NAME = () => t('PotionOfToxicGas.name');

export class PotionOfToxicGas extends Potion {
  constructor() {
    super();
    this.nameText = NAME;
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
    return t('PotionOfToxicGas.desc');
  }

  override price(): number {
    return this.isKnown() ? 40 * this.quantityValue : super.price();
  }
}
