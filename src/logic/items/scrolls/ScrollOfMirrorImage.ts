// 对应 [ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#ScrollOfMirrorImage,NIMAGES,doRead,desc)。

import { Assets } from '@content/Assets';
import { Actor } from '@logic/actors/Actor';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { GameScene } from '@logic/GameScene';
import { Item } from '@logic/items/Item';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random, notify } from '@logic/outside';
import { at } from '@shared/at';

const NIMAGES = 3;

export class ScrollOfMirrorImage extends Scroll {
  constructor() {
    super();
    this.nameValue = 'Scroll of Mirror Image';
  }

  protected override doRead(): void {
    const respawnPoints: number[] = [];

    for (const offset of LevelGrid.NEIGHBOURS8) {
      const p = Item.curUser.pos + offset;
      if (Actor.findChar(p) === null && (at(LevelGrid.passable, p) || at(LevelGrid.avoid, p))) {
        respawnPoints.push(p);
      }
    }

    let nImages = NIMAGES;
    while (nImages > 0 && respawnPoints.length > 0) {
      const index = Random.index(respawnPoints);

      const mob = new MirrorImage();
      mob.duplicate(Item.curUser);
      GameScene.addMob(mob);
      WandOfBlink.appear(mob, at(respawnPoints, index));

      respawnPoints.splice(index, 1);
      nImages -= 1;
    }

    if (nImages < NIMAGES) {
      this.setKnown();
    }

    notify({ kind: 'sound', name: Assets.SND_READ });
    Invisibility.dispel();

    this.readAnimation();
  }

  override desc(): string {
    return 'The incantation on this scroll will create illusionary twins of the reader, which will chase his enemies.';
  }
}
