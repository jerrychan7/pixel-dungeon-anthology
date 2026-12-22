// 对应 [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#WarriorArmor,LEAP_TIME,SHOCK_TIME,AC_SPECIAL,TXT_NOT_WARRIOR,special,doSpecial,doEquip,desc,leaper)。

import type { Hero } from '@logic/actors/hero/Hero';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Fury } from '@logic/actors/buffs/Fury';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { ClassArmor } from '@logic/items/armor/ClassArmor';
import { Item } from '@logic/items/Item';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify } from '@logic/outside';
import { ask } from '@logic/questions';
import { at } from '@shared/at';

const LEAP_TIME = 1;
const SHOCK_TIME = 3;

const AC_SPECIAL = 'HEROIC LEAP';

const TXT_NOT_WARRIOR = 'Only warriors can use this armor!';

export class WarriorArmor extends ClassArmor {
  constructor() {
    super();
    this.nameValue = 'warrior suit of armor';
    this.imageValue = ItemSpriteSheet.ARMOR_WARRIOR;
  }

  override special(): string {
    return AC_SPECIAL;
  }

  override doSpecial(): void {
    ask({ kind: 'cell', prompt: 'Choose direction to leap' }, (answer) => {
      if (answer === null) {
        return;
      }
      if (!('cell' in answer)) {
        throw new TypeError('选格子的问题，回答里没有格子。');
      }
      WarriorArmor.leap(answer.cell);
    });
  }

  // 原版的 leaper：选好格子以后跳过去。
  private static leap(target: number): void {
    const hero = Item.curUser;
    if (target === hero.pos) {
      return;
    }

    let cell = Ballistica.cast(hero.pos, target, false, true);
    if (Actor.findChar(cell) !== null && cell !== hero.pos) {
      cell = at(Ballistica.trace, Ballistica.distance - 2);
    }

    hero.HP -= Math.trunc(hero.HP / 3);
    if (hero.subClass === HeroSubClass.BERSERKER && hero.HP <= hero.HT * Fury.LEVEL) {
      Buff.affect(hero, Fury);
    }

    Invisibility.dispel();

    const dest = cell;
    hero.busy();
    hero.sprite.jump(hero.pos, dest, () => {
      WarriorArmor.land(dest);
    });
  }

  private static land(dest: number): void {
    const hero = Item.curUser;
    // 眩晕时，或者落点有传送叶时，move 以后英雄可能不在 dest。下面有的用 dest，有的用 hero.pos，不能合并。
    hero.move(dest);
    Dungeon.level.press(dest, hero);
    Dungeon.observe();

    for (const offset of LevelGrid.NEIGHBOURS8) {
      const mob = Actor.findChar(hero.pos + offset);
      if (mob !== null && mob !== hero) {
        Buff.prolong(mob, Paralysis, SHOCK_TIME);
      }
    }

    notify({
      kind: 'particles',
      at: { cell: dest, part: 'center' },
      name: 'dust',
      count: 10,
      interval: 0,
    });
    notify({ kind: 'shake', strength: 2, seconds: 0.5 });

    hero.spendAndNext(LEAP_TIME);
  }

  override doEquip(hero: Hero): boolean {
    if (hero.heroClass === HeroClass.WARRIOR) {
      return super.doEquip(hero);
    }
    GLog.w(TXT_NOT_WARRIOR);
    return false;
  }

  override desc(): string {
    return (
      'While this armor looks heavy, it allows a warrior to perform heroic leap towards ' +
      'a targeted location, slamming down to stun all neighbouring enemies.'
    );
  }
}
