// 对应 [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#LloydsBeacon,TXT_PREVENTING,TXT_CREATURES,TXT_RETURN,TXT_INFO,TXT_SET,TIME_TO_USE,AC_SET,AC_RETURN,returnDepth,returnPos,DEPTH,POS,storeInBundle,restoreFromBundle,actions,execute,reset,isUpgradable,isIdentified,WHITE,glowing,info)。

import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundle } from '@logic/Bundlable';
import type { Glowing } from '@logic/items/Item';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Actor } from '@logic/actors/Actor';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { leaveByReturning } from '@logic/leaving';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify } from '@logic/outside';
import { t } from '@logic/items/i18n';

const NAME = () => t('LloydsBeacon.name');

const TIME_TO_USE = 1;

const DEPTH = 'depth';
const POS = 'pos';

const WHITE: Glowing = { color: 0xffffff, period: 1 };

export class LloydsBeacon extends Item {
  static readonly AC_SET: string = 'SET';
  static readonly AC_RETURN: string = 'RETURN';

  // -1 表示没有设置。
  private returnDepth = -1;
  private returnPos = 0;

  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.BEACON;
    this.unique = true;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(DEPTH, this.returnDepth);
    if (this.returnDepth !== -1) {
      bundle.put(POS, this.returnPos);
    }
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.returnDepth = bundle.getInt(DEPTH);
    this.returnPos = bundle.getInt(POS);
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(LloydsBeacon.AC_SET);
    if (this.returnDepth !== -1) {
      actions.push(LloydsBeacon.AC_RETURN);
    }
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action !== LloydsBeacon.AC_SET && action !== LloydsBeacon.AC_RETURN) {
      super.execute(hero, action);
      return;
    }

    if (Dungeon.bossLevel()) {
      // 花了时间但没有交出回合。
      hero.spend(TIME_TO_USE);
      GLog.w(() => t('LloydsBeacon.preventing'));
      return;
    }

    if (LevelGrid.NEIGHBOURS8.some((offset) => Actor.findChar(hero.pos + offset) !== null)) {
      GLog.w(() => t('LloydsBeacon.creatures'));
      return;
    }

    if (action === LloydsBeacon.AC_SET) {
      this.returnDepth = Dungeon.depth;
      this.returnPos = hero.pos;

      hero.spend(TIME_TO_USE);
      hero.busy();

      hero.sprite.operate(hero.pos);
      notify({ kind: 'sound', name: Assets.SND_BEACON });

      GLog.i(() => t('LloydsBeacon.set'));
    } else if (this.returnDepth === Dungeon.depth) {
      this.reset();
      WandOfBlink.appear(hero, this.returnPos);
      Dungeon.level.press(this.returnPos, hero);
      Dungeon.observe();
    } else {
      // 先交出层数和位置，再清掉。
      leaveByReturning(this.returnDepth, this.returnPos);
      this.reset();
    }
  }

  // 只清层数。
  reset(): void {
    this.returnDepth = -1;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override glowing(): Glowing | null {
    return this.returnDepth !== -1 ? WHITE : null;
  }

  override info(): string {
    return (
      t('LloydsBeacon.info') +
      (this.returnDepth === -1 ? '' : t('LloydsBeacon.setAt', { depth: this.returnDepth }))
    );
  }
}
