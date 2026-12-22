// 对应 [IncendiaryDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/IncendiaryDart.java#IncendiaryDart,min,max,onThrow,proc,desc,random,price)。

import type { Char } from '@logic/actors/Char';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Actor } from '@logic/actors/Actor';
import { Blob } from '@logic/actors/blobs/Blob';
import { Fire } from '@logic/actors/blobs/Fire';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Item } from '@logic/items/Item';
import { MissileWeapon } from '@logic/items/weapon/missiles/MissileWeapon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

export class IncendiaryDart extends MissileWeapon {
  constructor(number = 1) {
    super();
    this.nameValue = 'incendiary dart';
    this.imageValue = ItemSpriteSheet.INCENDIARY_DART;

    this.STR = 12;

    this.quantityValue = number;
  }

  override min(): number {
    return 1;
  }

  override max(): number {
    return 2;
  }

  override onThrow(cell: number): void {
    const enemy = Actor.findChar(cell);
    if (enemy === null || enemy === Item.curUser) {
      if (at(LevelGrid.flamable, cell)) {
        GameScene.addBlob(Blob.seed(cell, 4, Fire));
      } else {
        super.onThrow(cell);
      }
    } else if (!Item.curUser.shoot(enemy, this)) {
      Dungeon.level.drop(this, cell).dropped();
    }
  }

  override proc(attacker: Char, defender: Char, damage: number): void {
    Buff.affect(defender, Burning).reignite(defender);
    super.proc(attacker, defender, damage);
  }

  override desc(): string {
    return (
      'The spike on each of these darts is designed to pin it to its target while the unstable ' +
      'compounds strapped to its length burst into brilliant flames.'
    );
  }

  override random(): this {
    this.quantityValue = Random.Int(3, 6);
    return this;
  }

  override price(): number {
    return 10 * this.quantityValue;
  }
}
