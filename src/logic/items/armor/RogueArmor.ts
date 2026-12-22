// 对应 [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#RogueArmor,TXT_FOV,TXT_NOT_ROGUE,AC_SPECIAL,special,doSpecial,doEquip,desc,teleporter)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Actor } from '@logic/actors/Actor';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Buff } from '@logic/actors/buffs/Buff';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { ClassArmor } from '@logic/items/armor/ClassArmor';
import { Item } from '@logic/items/Item';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify } from '@logic/outside';
import { ask } from '@logic/questions';
import { at } from '@shared/at';

const TXT_FOV = 'You can only jump to an empty location in your field of view';

const AC_SPECIAL = 'SMOKE BOMB';

const TXT_NOT_ROGUE = 'Only rogues can use this armor!';

export class RogueArmor extends ClassArmor {
  constructor() {
    super();
    this.nameValue = 'rogue garb';
    this.imageValue = ItemSpriteSheet.ARMOR_ROGUE;
  }

  override special(): string {
    return AC_SPECIAL;
  }

  override doSpecial(): void {
    ask({ kind: 'cell', prompt: 'Choose a location to jump to' }, (answer) => {
      if (answer === null) {
        return;
      }
      if (!('cell' in answer)) {
        throw new TypeError('选格子的问题，回答里没有格子。');
      }
      RogueArmor.teleport(answer.cell);
    });
  }

  // 原版的 teleporter：选好格子以后瞬移过去。
  private static teleport(target: number): void {
    const hero = Item.curUser;

    if (
      !at(LevelGrid.fieldOfView, target) ||
      !(at(LevelGrid.passable, target) || at(LevelGrid.avoid, target)) ||
      Actor.findChar(target) !== null
    ) {
      GLog.w(TXT_FOV);
      return;
    }

    hero.HP -= Math.trunc(hero.HP / 3);

    // 店主被加上状态会逃走，从 mobs 里删掉自己，先复制。
    const mobs = [...Dungeon.level.mobs];
    for (const mob of mobs) {
      if (at(LevelGrid.fieldOfView, mob.pos)) {
        Buff.prolong(mob, Blindness, 2);
        mob.state = mob.WANDERING;
        mob.sprite.burst('light', 4);
      }
    }

    WandOfBlink.appear(hero, target);
    notify({
      kind: 'particles',
      at: { cell: target, part: 'area' },
      name: 'wool',
      count: 10,
      interval: 0,
    });
    notify({ kind: 'sound', name: Assets.SND_PUFF });
    Dungeon.level.press(target, hero);
    Dungeon.observe();

    hero.spendAndNext(Actor.TICK);
  }

  override doEquip(hero: Hero): boolean {
    if (hero.heroClass === HeroClass.ROGUE) {
      return super.doEquip(hero);
    }
    GLog.w(TXT_NOT_ROGUE);
    return false;
  }

  override desc(): string {
    return (
      'Wearing this dark garb, a rogue can perform a trick, that is called "smoke bomb" ' +
      '(though no real explosives are used): he blinds enemies who could see him and jumps aside.'
    );
  }
}
