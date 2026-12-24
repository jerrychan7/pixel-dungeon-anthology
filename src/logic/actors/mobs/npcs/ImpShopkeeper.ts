// 对应 [ImpShopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/ImpShopkeeper.java#ImpShopkeeper,TXT_GREETINGS,seenBefore,act,flee,description)。

import { t } from '@logic/actors/mobs/npcs/i18n';
import { Shopkeeper } from '@logic/actors/mobs/npcs/Shopkeeper';
import { Dungeon } from '@logic/Dungeon';
import { at } from '@shared/at';

const NAME = () => t('ImpShopkeeper.name');

export class ImpShopkeeper extends Shopkeeper {
  // 不进存档，读档以后会再打一次招呼。
  private seenBefore = false;

  constructor() {
    super();
    this.nameText = NAME;
    this.spriteId = 'ImpSprite';
  }

  override act(): boolean {
    if (!this.seenBefore && at(Dungeon.visible, this.pos)) {
      this.yell(() => t('ImpShopkeeper.greetings'));
      this.seenBefore = true;
    }

    return super.act();
  }

  // 不调用父类的 flee，那样会多放一次粒子。
  protected override flee(): void {
    this.destroyGoods();
    this.destroy();

    this.sprite.burst('wool', 15);
    this.sprite.vanish();
  }

  override description(): string {
    return t('ImpShopkeeper.desc');
  }
}
