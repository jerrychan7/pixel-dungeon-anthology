// 对应 [Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#Succubus,BLINK_DELAY,delay,damageRoll,attackProc,getCloser,blink,attackSkill,dr,description,RESISTANCES,resistances,IMMUNITIES,immunities)。

import type { Char } from '@logic/actors/Char';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Charm } from '@logic/actors/buffs/Charm';
import { Light } from '@logic/actors/buffs/Light';
import { Sleep } from '@logic/actors/buffs/Sleep';
import { Mob } from '@logic/actors/mobs/Mob';
import { Assets } from '@content/Assets';
import { classSet } from '@logic/classes';
import { ScrollOfLullaby } from '@logic/items/scrolls/ScrollOfLullaby';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { Leech } from '@logic/items/weapon/enchantments/Leech';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify, Random } from '@logic/outside';
import { at } from '@shared/at';

const BLINK_DELAY = 5;

const RESISTANCES = classSet(() => [Leech]);
const IMMUNITIES = classSet(() => [Sleep]);

export class Succubus extends Mob {
  private delay = 0;

  constructor() {
    super();
    this.name = 'succubus';
    this.spriteId = 'SuccubusSprite';

    this.HP = this.HT = 80;
    this.defenseSkillValue = 25;
    this.viewDistance = Light.DISTANCE;

    this.EXP = 12;
    this.maxLvl = 25;

    this.loot = new ScrollOfLullaby();
    this.lootChance = 0.05;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(15, 25);
  }

  override attackProc(enemy: Char, damage: number): number {
    if (Random.Int(3) === 0) {
      Buff.affect(enemy, Charm, Charm.durationFactor(enemy) * Random.IntRange(3, 7)).object =
        this.id();
      enemy.sprite.start('heart', 0.2, 5, 'center');
      notify({ kind: 'sound', name: Assets.SND_CHARMS });
    }

    return damage;
  }

  override getCloser(target: number): boolean {
    if (
      at(LevelGrid.fieldOfView, target) &&
      LevelGrid.distance(this.pos, target) > 2 &&
      this.delay <= 0
    ) {
      this.blink(target);
      // 状态的代码接着会花掉一步的时间，先还回去。
      this.spend(-1 / this.speed());
      return true;
    }

    this.delay -= 1;
    return super.getCloser(target);
  }

  private blink(target: number): void {
    let cell = Ballistica.cast(this.pos, target, true, true);

    if (Actor.findChar(cell) !== null && Ballistica.distance > 1) {
      cell = at(Ballistica.trace, Ballistica.distance - 2);
    }

    WandOfBlink.appear(this, cell);

    this.delay = BLINK_DELAY;
  }

  override attackSkill(_target: Char | null): number {
    return 40;
  }

  override dr(): number {
    return 10;
  }

  override description(): string {
    return (
      'The succubi are demons that look like seductive (in a slightly gothic way) girls. Using its magic, the succubus ' +
      'can charm a hero, who will become unable to attack anything until the charm wears off.'
    );
  }

  override resistances(): ReadonlySet<unknown> {
    return RESISTANCES();
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
