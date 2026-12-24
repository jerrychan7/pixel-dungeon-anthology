// 对应 [ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#ScrollOfMirrorImage,NIMAGES,doRead,desc)。
// 1.9.2a 的改动见 [ScrollOfMirrorImage.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead,Mirroring,effect,Effect,update)。

import type { CharSprite } from '@logic/actors/CharSprite';
import { Assets } from '@content/Assets';
import { Actor } from '@logic/actors/Actor';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { Pushing } from '@logic/effects/Pushing';
import { GameScene } from '@logic/GameScene';
import { Item } from '@logic/items/Item';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random, notify } from '@logic/outside';
import { at } from '@shared/at';
import { t } from '@logic/items/scrolls/i18n';

const NAME = () => t('ScrollOfMirrorImage.name');

const NIMAGES = 3;

export class ScrollOfMirrorImage extends Scroll {
  constructor() {
    super();
    this.nameText = NAME;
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
      const pos = at(respawnPoints, index);
      mob.sprite.place(pos);
      mob.move(pos);
      // 轮到滑出来以前就要看不见：几个镜像是一个接一个滑出来的。
      mob.sprite.mirror(Item.curUser.sprite);
      Actor.addDelayed(new Mirroring(mob, Item.curUser.pos, pos), -1);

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
    return t('ScrollOfMirrorImage.info');
  }
}

/** 镜像从英雄的格子滑到自己的格子，同时从透明渐渐显出来。 */
export class Mirroring extends Pushing {
  protected override effect(sprite: CharSprite): void {
    sprite.start('light', 0.2, 3);
    notify({ kind: 'sound', name: Assets.SND_TELEPORT });
    this.slide(sprite, true);
  }
}
