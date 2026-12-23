// 对应 [FetidRat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/FetidRat.java#FetidRat,damageRoll,attackSkill,dr,defenseVerb,defenseProc,die,description,IMMUNITIES,immunities)。

import { t } from '@logic/actors/mobs/i18n';
import type { Char } from '@logic/actors/Char';
import { Blob } from '@logic/actors/blobs/Blob';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Mob } from '@logic/actors/mobs/Mob';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { RatSkull } from '@logic/items/quest/RatSkull';
import { Random } from '@logic/outside';

const IMMUNITIES = classSet(() => [Paralysis]);

const NAME = () => t('FetidRat.name');

export class FetidRat extends Mob {
  constructor() {
    super();
    this.nameText = NAME;
    this.spriteId = 'FetidRatSprite';

    this.HP = this.HT = 15;
    this.defenseSkillValue = 5;

    this.EXP = 3;
    this.maxLvl = 5;

    this.state = this.WANDERING;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(2, 6);
  }

  override attackSkill(_target: Char | null): number {
    return 12;
  }

  override dr(): number {
    return 2;
  }

  override defenseVerb(): string {
    return t('FetidRat.defenseVerb');
  }

  override defenseProc(enemy: Char, damage: number): number {
    GameScene.addBlob(Blob.seed(this.pos, 20, ParalyticGas));

    return super.defenseProc(enemy, damage);
  }

  override die(cause: object | null): void {
    super.die(cause);

    Dungeon.level.drop(new RatSkull(), this.pos).dropped();
  }

  override description(): string {
    return t('FetidRat.desc');
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
