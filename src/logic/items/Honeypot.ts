// 对应 [Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#Honeypot,AC_SHATTER,actions,execute,onThrow,shatter,isUpgradable,isIdentified,price,info)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Actor } from '@logic/actors/Actor';
import { Bee } from '@logic/actors/mobs/npcs/Bee';
import { Dungeon } from '@logic/Dungeon';
import { Pushing } from '@logic/effects/Pushing';
import { GameScene } from '@logic/GameScene';
import { Item } from '@logic/items/Item';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify, Random } from '@logic/outside';
import { at } from '@shared/at';

export class Honeypot extends Item {
  static readonly AC_SHATTER: string = 'SHATTER';

  constructor() {
    super();
    this.nameValue = 'honeypot';
    this.imageValue = ItemSpriteSheet.HONEYPOT;
    this.defaultAction = Item.AC_THROW;
    this.stackable = true;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(Honeypot.AC_SHATTER);
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action !== Honeypot.AC_SHATTER) {
      super.execute(hero, action);
      return;
    }

    hero.sprite.zap(hero.pos);
    this.shatter(hero.pos);

    this.detach(hero.belongings.backpack);
    hero.spendAndNext(Item.TIME_TO_THROW);
  }

  override onThrow(cell: number): void {
    if (at(LevelGrid.pit, cell)) {
      super.onThrow(cell);
    } else {
      this.shatter(cell);
    }
  }

  private shatter(pos: number): void {
    notify({ kind: 'sound', name: Assets.SND_SHATTER });

    if (at(Dungeon.visible, pos)) {
      notify({ kind: 'splash', at: { cell: pos, part: 'center' }, count: 5, color: 0xffd500 });
    }

    let newPos: number | null = pos;
    if (Actor.findChar(pos) !== null) {
      // 只看上下左右四格。一格都没有时不出蜜蜂。
      const candidates = LevelGrid.NEIGHBOURS4.map((offset) => pos + offset).filter(
        (c) => at(LevelGrid.passable, c) && Actor.findChar(c) === null,
      );
      newPos = candidates.length > 0 ? Random.element(candidates) : null;
    }

    if (newPos === null) {
      return;
    }

    const bee = new Bee();
    bee.spawn(Dungeon.depth);
    bee.HP = bee.HT;
    bee.pos = newPos;

    GameScene.addMob(bee, 0, { fadeIn: 0.15 });
    Actor.addDelayed(new Pushing(bee, pos, newPos), -1);

    notify({ kind: 'sound', name: Assets.SND_BEE });
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override price(): number {
    return 50 * this.quantityValue;
  }

  override info(): string {
    return "There is not much honey in this small honeypot, but there is a golden bee there and it doesn't want to leave it.";
  }
}
