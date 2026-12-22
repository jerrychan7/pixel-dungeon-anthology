// 对应 [WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#WandOfBlink,onZap,fx,appear,desc)。

import type { Char } from '@logic/actors/Char';
import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { Actor } from '@logic/actors/Actor';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify } from '@logic/outside';
import { waitFor } from '@logic/waits';
import { at } from '@shared/at';

export class WandOfBlink extends Wand {
  constructor() {
    super();
    this.nameValue = 'Wand of Blink';
  }

  protected override onZap(cell: number): void {
    const level = this.power();

    let target = cell;
    if (Ballistica.distance > level + 4) {
      target = at(Ballistica.trace, level + 3);
    } else if (Actor.findChar(cell) !== null && Ballistica.distance > 1) {
      target = at(Ballistica.trace, Ballistica.distance - 2);
    }

    Item.curUser.sprite.show(true);
    WandOfBlink.appear(Dungeon.hero, target);
    Dungeon.observe();
  }

  protected override fx(cell: number, callback: () => void): void {
    const hero = Item.curUser;
    notify({
      kind: 'magic',
      name: 'whiteLight',
      from: hero.pos,
      to: cell,
      wait: waitFor(callback),
    });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
    hero.sprite.show(false);
  }

  // 让角色出现在 pos。move 会踩格子，所以可能触发陷阱、掉进深坑。
  static appear(ch: Char, pos: number): void {
    ch.sprite.interruptMotion();

    // 眩晕时 move 可能走到别的格子，精灵仍放在 pos，和原版一样。
    ch.move(pos);
    if (ch.invisible === 0) {
      ch.sprite.place(pos, 0.4);
    } else {
      ch.sprite.place(pos);
    }

    ch.sprite.start('light', 0.2, 3);
    notify({ kind: 'sound', name: Assets.SND_TELEPORT });
  }

  override desc(): string {
    return (
      'This wand will allow you to teleport in the chosen direction. ' +
      'Creatures and inanimate obstructions will block the teleportation.'
    );
  }
}
