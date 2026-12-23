// 对应 [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#TomeOfMastery,TXT_BLINDED,TIME_TO_READ,AC_READ,actions,execute,doPickUp,isUpgradable,isIdentified,info,read,choose)。
// 对应 [WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#createCommonStuff)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Buff } from '@logic/actors/buffs/Buff';
import { Fury } from '@logic/actors/buffs/Fury';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { notify } from '@logic/outside';
import { ask } from '@logic/questions';
import { at } from '@shared/at';
import { Utils } from '@shared/Utils';

// 原版的 [WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#WndChooseWay) 里的文字和选项写在这里。

const TXT_BLINDED = "You can't read while blinded";

const TXT_MASTERY = 'Which way will you follow?';
const TXT_DECIDE_LATER = "I'll decide later";
const TXT_REMASTERY = 'Do you want to respec into %s?';
const TXT_OK = 'Yes, I want to respec';
const TXT_MAYBE_LATER = 'Maybe later';

type Way = Exclude<HeroSubClass, 'NONE'>;

const WAYS: Readonly<Record<HeroClass, readonly [Way, Way]>> = {
  [HeroClass.WARRIOR]: [HeroSubClass.GLADIATOR, HeroSubClass.BERSERKER],
  [HeroClass.MAGE]: [HeroSubClass.BATTLEMAGE, HeroSubClass.WARLOCK],
  [HeroClass.ROGUE]: [HeroSubClass.ASSASSIN, HeroSubClass.FREERUNNER],
  [HeroClass.HUNTRESS]: [HeroSubClass.SNIPER, HeroSubClass.WARDEN],
};

export class TomeOfMastery extends Item {
  static readonly TIME_TO_READ = 10;

  static readonly AC_READ: string = 'READ';

  constructor() {
    super();
    this.stackable = false;
    // 名字在造对象时决定，不进存档。
    const hero = Dungeon.heroOrNull;
    this.nameValue =
      hero !== null && hero.subClass !== HeroSubClass.NONE
        ? 'Tome of Remastery'
        : 'Tome of Mastery';
    this.imageValue = ItemSpriteSheet.MASTERY;
    this.unique = true;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(TomeOfMastery.AC_READ);
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action !== TomeOfMastery.AC_READ) {
      super.execute(hero, action);
      return;
    }

    if (hero.buff(Blindness) !== null) {
      GLog.w(TXT_BLINDED);
      return;
    }

    Item.curUser = hero;
    this.read(hero, ...WAYS[hero.heroClass]);
  }

  override doPickUp(hero: Hero): boolean {
    Badges.validateMastery();
    return super.doPickUp(hero);
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override info(): string {
    return (
      'This worn leather book is not that thick, but you feel somehow, ' +
      'that you can gather a lot from it. Remember though that reading ' +
      'this tome may require some time.'
    );
  }

  private read(hero: Hero, first: Way, second: Way): void {
    if (hero.subClass === first) {
      this.askRespec(second);
    } else if (hero.subClass === second) {
      this.askRespec(first);
    } else {
      this.askWay(
        `${HeroSubClass.desc(first)}\n\n${HeroSubClass.desc(second)}\n\n${TXT_MASTERY}`,
        [first, second],
        [first, second].map((way) => Utils.capitalize(HeroSubClass.title(way))),
        TXT_DECIDE_LATER,
      );
    }
  }

  private askRespec(way: Way): void {
    const question = Utils.format(TXT_REMASTERY, Utils.indefinite(HeroSubClass.title(way)));
    this.askWay(`${HeroSubClass.desc(way)}\n\n${question}`, [way], [TXT_OK], TXT_MAYBE_LATER);
  }

  // 最后一项是取消，书留着。
  private askWay(
    text: string,
    ways: readonly Way[],
    labels: readonly string[],
    cancel: string,
  ): void {
    ask(
      {
        kind: 'dialog',
        icon: { item: { image: this.image(), glowing: null } },
        title: this.name(),
        text,
        options: [...labels, cancel].map((label) => ({ label, enabled: true })),
        closable: true,
      },
      (answer) => {
        if (answer === null) {
          return;
        }
        if (!('option' in answer)) {
          throw new TypeError('几个选项里选一个的问题，回答里没有选项。');
        }
        if (answer.option < ways.length) {
          this.choose(at(ways, answer.option));
        }
      },
    );
  }

  choose(way: Way): void {
    const hero = Item.curUser;
    this.detach(hero.belongings.backpack);

    hero.spend(TomeOfMastery.TIME_TO_READ);
    hero.busy();

    hero.subClass = way;

    hero.sprite.operate(hero.pos);
    notify({ kind: 'sound', name: Assets.SND_MASTERY });

    hero.sprite.spellIcon('mastery');
    hero.sprite.burst('mastery', 12);
    GLog.w('You have chosen the way of the %s!', Utils.capitalize(HeroSubClass.title(way)));

    if (way === HeroSubClass.BERSERKER && hero.HP <= hero.HT * Fury.LEVEL) {
      Buff.affect(hero, Fury);
    }
  }
}
