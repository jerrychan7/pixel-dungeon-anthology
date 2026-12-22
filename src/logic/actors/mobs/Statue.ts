// 对应 [Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#Statue,weapon,WEAPON,storeInBundle,restoreFromBundle,act,damageRoll,attackSkill,attackDelay,dr,damage,attackProc,beckon,die,destroy,reset,description,RESISTANCES,IMMUNITIES,resistances,immunities)。

import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Poison } from '@logic/actors/buffs/Poison';
import { Mob } from '@logic/actors/mobs/Mob';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { Generator } from '@logic/items/Generator';
import { ScrollOfPsionicBlast } from '@logic/items/scrolls/ScrollOfPsionicBlast';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { Leech } from '@logic/items/weapon/enchantments/Leech';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { Weapon } from '@logic/items/weapon/Weapon';
import { Journal } from '@logic/Journal';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

const WEAPON = 'weapon';

const RESISTANCES = classSet(() => [ToxicGas, Poison, Death, ScrollOfPsionicBlast]);
const IMMUNITIES = classSet(() => [Leech]);

export class Statue extends Mob {
  private weapon: Weapon;

  // 从存档恢复时也会执行，造出来的武器随后被换掉，随机数照样用掉。
  constructor() {
    super();
    this.name = 'animated statue';
    this.spriteId = 'StatueSprite';

    this.EXP = 0;
    this.state = this.PASSIVE;

    let weapon: Weapon;
    do {
      weapon = Generator.randomOf('WEAPON');
    } while (!(weapon instanceof MeleeWeapon) || weapon.level() < 0);
    this.weapon = weapon;

    this.weapon.identify();
    this.weapon.enchant();

    this.HP = this.HT = 15 + Dungeon.depth * 5;
    this.defenseSkillValue = 4 + Dungeon.depth;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(WEAPON, this.weapon);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    const weapon = bundle.get(WEAPON);
    if (!(weapon instanceof Weapon)) {
      throw new TypeError('存档里雕像的 weapon 不是武器。');
    }
    this.weapon = weapon;
  }

  override act(): boolean {
    if (at(Dungeon.visible, this.pos)) {
      Journal.add('STATUE');
    }
    return super.act();
  }

  override damageRoll(): number {
    return Random.NormalIntRange(this.weapon.min(), this.weapon.max());
  }

  override attackSkill(_target: Char | null): number {
    return Math.trunc((9 + Dungeon.depth) * this.weapon.ACU);
  }

  override attackDelay(): number {
    return this.weapon.DLY;
  }

  override dr(): number {
    return Dungeon.depth;
  }

  override damage(dmg: number, src: object): void {
    if (this.state === this.PASSIVE) {
      this.state = this.HUNTING;
    }

    super.damage(dmg, src);
  }

  override attackProc(enemy: Char, damage: number): number {
    this.weapon.proc(this, enemy, damage);
    return damage;
  }

  override beckon(_cell: number): void {
    // 不理会召唤。
  }

  override die(cause: object | null): void {
    Dungeon.level.drop(this.weapon, this.pos).dropped();
    super.die(cause);
  }

  override destroy(): void {
    Journal.remove('STATUE');
    super.destroy();
  }

  override reset(): boolean {
    this.state = this.PASSIVE;
    return true;
  }

  override description(): string {
    return (
      "You would think that it's just another ugly statue of this dungeon, but its red glowing eyes give itself away. " +
      `While the statue itself is made of stone, the _${this.weapon.name()}_, it's wielding, looks real.`
    );
  }

  override resistances(): ReadonlySet<unknown> {
    return RESISTANCES();
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
