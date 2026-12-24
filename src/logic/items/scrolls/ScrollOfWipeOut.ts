// 对应 [ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#ScrollOfWipeOut,AC_READ,TIME_TO_READ,TXT_BLINDED,actions,execute,doRead,isUpgradable,isIdentified,desc,price)。
// 1.9.2a 的改动见 [ScrollOfWipeOut.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { HeapType } from '@logic/items/HeapType';
import { Item } from '@logic/items/Item';
import { notify } from '@logic/outside';
import { at } from '@shared/at';
import { t } from '@logic/items/scrolls/i18n';

const NAME = () => t('ScrollOfWipeOut.name');

export class ScrollOfWipeOut extends Item {
  static readonly AC_READ = 'READ';

  protected static readonly TIME_TO_READ = 1;

  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.SCROLL_WIPE_OUT;

    this.stackable = true;
    this.defaultAction = ScrollOfWipeOut.AC_READ;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(ScrollOfWipeOut.AC_READ);
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action === ScrollOfWipeOut.AC_READ) {
      if (hero.buff(Blindness) !== null) {
        GLog.w(() => t('ScrollOfWipeOut.blinded'));
      } else {
        Item.curUser = hero;
        Item.curItemOrNull = this.detach(hero.belongings.backpack);
        this.doRead();
      }
    } else {
      super.execute(hero, action);
    }
  }

  private doRead(): void {
    notify({ kind: 'screenFlash', color: 0x224477 });
    Item.curUser.sprite.start('wrath', 0.01, 30, 'center');

    Invisibility.dispel();

    // 遍历途中会有怪物从 mobs 里消失，先复制。
    const mobs = [...Dungeon.level.mobs];
    for (const mob of mobs) {
      if (!mob.isBoss()) {
        ScrollOfWipeOut.playCursed();
        mob.die(this);
      }
    }

    // 怪物死后再取，刚掉下来的也算。
    for (const heap of Dungeon.level.heaps.values()) {
      if (heap.type === HeapType.FOR_SALE) {
        heap.type = HeapType.HEAP;
        if (at(Dungeon.visible, heap.pos)) {
          notify({
            kind: 'particles',
            at: { cell: heap.pos, part: 'center' },
            name: 'coin',
            count: 2,
            interval: 0,
          });
        }
      } else if (heap.type === HeapType.MIMIC) {
        heap.type = HeapType.HEAP;
        heap.changed();
        ScrollOfWipeOut.playCursed();
      }
    }

    Item.curUser.spend(ScrollOfWipeOut.TIME_TO_READ);
    Item.curUser.busy();
    Item.curUser.sprite.read();
  }

  private static playCursed(): void {
    notify({
      kind: 'sound',
      name: Assets.SND_CURSED,
      volume: 0.3,
      rate: { min: 0.6, max: 0.9 },
    });
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override desc(): string {
    return t('ScrollOfWipeOut.info');
  }

  override price(): number {
    return 100 * this.quantityValue;
  }
}
