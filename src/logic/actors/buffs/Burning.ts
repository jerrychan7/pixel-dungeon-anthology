// 对应 [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#Burning,TXT_BURNS_UP,TXT_BURNED_TO_DEATH,DURATION,left,LEFT,storeInBundle,restoreFromBundle,act,reignite,icon,toString,duration,onDeath)。
// act 里烧掉背包物品的部分单独写成 burnItem。
// 1.9.2a 的改动见 [Burning.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Doom } from '@logic/actors/hero/HeroDeath';
import type { Bundle } from '@logic/Bundlable';
import { BuffIcon } from '@content/BuffIcon';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Blob } from '@logic/actors/blobs/Blob';
import { Fire } from '@logic/actors/blobs/Fire';
import { Buff } from '@logic/actors/buffs/Buff';
import { Light } from '@logic/actors/buffs/Light';
import { Thief } from '@logic/actors/mobs/Thief';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { ChargrilledMeat } from '@logic/items/food/ChargrilledMeat';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { Heap } from '@logic/items/Heap';
import { Resistance } from '@logic/items/rings/RingOfElements';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { at, present } from '@shared/at';
import { Utils } from '@shared/Utils';

const DURATION = 8;

const LEFT = 'left';

export class Burning extends Buff implements Doom {
  // 还能烧多久。
  private left = 0;

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(LEFT, this.left);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.left = bundle.getFloat(LEFT);
  }

  override act(): boolean {
    const target = this.target;

    if (target.isAlive()) {
      if (target.isHero()) {
        Buff.prolong(target, Light, Burning.TICK * 1.01);
      }

      target.damage(Random.Int(1, 5), this);

      // 目标可能刚被烧死，和原版一样，下面照样做完。
      if (target.isHero()) {
        Burning.burnItem(target);
      } else if (target instanceof Thief && target.item instanceof Scroll) {
        target.item = null;
        target.sprite.burst('elmo', 6);
      }
    } else {
      this.detach();
    }

    if (at(LevelGrid.flamable, target.pos)) {
      GameScene.addBlob(Blob.seed(target.pos, 4, Fire));
    }

    this.spend(Burning.TICK);
    this.left -= Burning.TICK;

    if (
      this.left <= 0 ||
      Random.Float() > (2 + target.HP / target.HT) / 3 ||
      (at(LevelGrid.water, target.pos) && !target.flying)
    ) {
      this.detach();
    }

    return true;
  }

  private static burnItem(hero: Hero): void {
    const backpack = hero.belongings.backpack;
    const item = hero.belongings.randomUnequipped();
    // 只有挑到灭绝卷轴时才多取一次随机数。
    if (item instanceof Scroll || (item instanceof ScrollOfWipeOut && Random.Float() < 0.5)) {
      const burnt = present(item.detach(backpack), '烧掉的卷轴');
      GLog.w(() => t('Burning.burnsUp', { item: burnt.toString() }));

      Heap.burnFX(hero.pos);
    } else if (item instanceof MysteryMeat) {
      const burnt = present(item.detach(backpack), '烤熟的肉');
      const steak = new ChargrilledMeat();
      if (!steak.collect(backpack)) {
        Dungeon.level.drop(steak, hero.pos).dropped();
      }
      GLog.w(() => t('Burning.burnsUp', { item: burnt.toString() }));

      Heap.burnFX(hero.pos);
    }
  }

  // 挂上以后都要接着调用，否则只烧一次。
  reignite(ch: Char): void {
    this.left = Burning.duration(ch);
  }

  override icon(): number {
    return BuffIcon.FIRE;
  }

  override toString(): string {
    return t('Burning.name');
  }

  static duration(ch: Char): number {
    const resistance = ch.buff(Resistance);
    return resistance !== null ? resistance.durationFactor() * DURATION : DURATION;
  }

  onDeath(): void {
    Badges.validateDeathFromFire();

    Dungeon.fail(Utils.format(ResultDescriptions.BURNING, Dungeon.depth));
    GLog.n(() => t('Burning.death'));
  }
}
