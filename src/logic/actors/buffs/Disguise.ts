// 1.9.2a 的改动见 [Disguise.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Disguise.java#Disguise,COSTUME,DURATION,costume,choose,storeInBundle,restoreFromBundle,attachTo,detach,icon,toString) 和 [HeroSprite.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#updateTexture)。
// 1.9.2a 新增的状态，只改英雄的外观，不改任何按职业判断的规则。
// 原版的 HeroSprite.updateTexture 读英雄的状态决定用哪张图，画面不读状态，这一步在这里叫 heroSpritesheet。

import { t } from '@logic/actors/buffs/i18n';
import type { Bundle } from '@logic/Bundlable';
import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import { BuffIcon } from '@content/BuffIcon';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Dungeon } from '@logic/Dungeon';
import { notify, Random } from '@logic/outside';

const COSTUME = 'costume';

export class Disguise extends FlavourBuff {
  static readonly DURATION = 100;

  // 刚挂上、还没有 choose 时是 null。
  costume: HeroClass | null = null;

  // 反复抽，直到两个都不是；随机数取几次不固定。
  choose(notThis: HeroClass, notThat: HeroClass | null): void {
    const costumes = [HeroClass.WARRIOR, HeroClass.MAGE, HeroClass.ROGUE, HeroClass.HUNTRESS];
    do {
      this.costume = Random.element(costumes);
    } while (this.costume === notThis || this.costume === notThat);
  }

  // 英雄现在该用哪张图：装扮着的时候按装扮的职业。
  static heroSpritesheet(hero: Hero): string {
    return HeroClass.spritesheet(hero.buff(Disguise)?.costume ?? hero.heroClass);
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    if (this.costume !== null) {
      bundle.put(COSTUME, this.costume);
    }
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.costume = bundle.getEnum(COSTUME, HeroClass.values);
  }

  override attachTo(target: Char): boolean {
    if (super.attachTo(target)) {
      // 读存档时角色还没有 sprite，不冒粒子。
      if (target.spriteOrNull !== null) {
        wool(target.pos);
      }
      return true;
    }
    return false;
  }

  override detach(): void {
    wool(this.target.pos);
    super.detach();
    // 先摘掉状态再取图，取到的就是本来的职业。
    this.target.spriteOrNull?.updateTexture(Disguise.heroSpritesheet(Dungeon.hero));
  }

  override icon(): number {
    return BuffIcon.DISGUISE;
  }

  override toString(): string {
    switch (this.costume) {
      case HeroClass.WARRIOR:
        return t('Disguise.warrior');
      case HeroClass.MAGE:
        return t('Disguise.mage');
      case HeroClass.ROGUE:
        return t('Disguise.rogue');
      case HeroClass.HUNTRESS:
        return t('Disguise.huntress');
      case null:
        return '';
    }
  }
}

function wool(cell: number): void {
  notify({ kind: 'particles', at: { cell, part: 'area' }, name: 'wool', count: 6, interval: 0 });
}
