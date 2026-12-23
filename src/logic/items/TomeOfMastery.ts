// 对应 [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#TomeOfMastery,TXT_BLINDED,TIME_TO_READ,AC_READ,actions,execute,doPickUp,isUpgradable,isIdentified,info,read,choose)。
// 对应 [WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#createCommonStuff)。

import { indefinite, capitalizeShown, language } from '@shared/i18n';
import { LANGUAGES } from '@shared/languages';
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
import { t } from '@logic/items/i18n';

// 原版的 [WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#WndChooseWay) 里的文字和选项写在这里。

type Way = Exclude<HeroSubClass, 'NONE'>;

// 加载时就要用，写字面量：HeroClass 和 HeroSubClass 的文件 import 了词条。
const WAYS: Readonly<Record<HeroClass, readonly [Way, Way]>> = {
  WARRIOR: ['GLADIATOR', 'BERSERKER'],
  MAGE: ['BATTLEMAGE', 'WARLOCK'],
  ROGUE: ['ASSASSIN', 'FREERUNNER'],
  HUNTRESS: ['SNIPER', 'WARDEN'],
};

const NAME = () => t('TomeOfMastery.name');
const REMASTERY_NAME = () => t('TomeOfMastery.remasteryName');

function showsEnglish(): boolean {
  const code = language();
  return code === 'test' || code === 'en' || !LANGUAGES[code].complete;
}

export class TomeOfMastery extends Item {
  static readonly TIME_TO_READ = 10;

  static readonly AC_READ: string = 'READ';

  constructor() {
    super();
    this.stackable = false;
    // 名字在造对象时决定，不进存档。
    const hero = Dungeon.heroOrNull;
    this.nameText = hero !== null && hero.subClass !== HeroSubClass.NONE ? REMASTERY_NAME : NAME;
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
      GLog.w(t('TomeOfMastery.blinded'));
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
    return t('TomeOfMastery.info');
  }

  private read(hero: Hero, first: Way, second: Way): void {
    if (hero.subClass === first) {
      this.askRespec(second);
    } else if (hero.subClass === second) {
      this.askRespec(first);
    } else {
      this.askWay(
        `${HeroSubClass.desc(first)}\n\n${HeroSubClass.desc(second)}\n\n${t('TomeOfMastery.mastery')}`,
        [first, second],
        [first, second].map((way) => capitalizeShown(HeroSubClass.title(way))),
        t('TomeOfMastery.decideLater'),
      );
    }
  }

  private askRespec(way: Way): void {
    const question = t('TomeOfMastery.remastery', { way: indefinite(HeroSubClass.title(way)) });
    this.askWay(
      `${HeroSubClass.desc(way)}\n\n${question}`,
      [way],
      [t('TomeOfMastery.ok')],
      t('TomeOfMastery.maybeLater'),
    );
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
        title: capitalizeShown(this.name()),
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
    // 原版在英文句子里把子职业名写成大写开头。别的语言按词条里的写法填进句中，再给整句转首字母
    // 大写；没译完的语言显示的是英文句子。
    const title = HeroSubClass.title(way);
    const chosen = t('TomeOfMastery.chosen', {
      way: showsEnglish() ? capitalizeShown(title) : title,
    });
    GLog.w(capitalizeShown(chosen));

    if (way === HeroSubClass.BERSERKER && hero.HP <= hero.HT * Fury.LEVEL) {
      Buff.affect(hero, Fury);
    }
  }
}
