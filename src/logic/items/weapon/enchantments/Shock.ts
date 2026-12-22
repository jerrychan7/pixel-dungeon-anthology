// 对应 [Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#Shock,TXT_SHOCKING,proc,name,affected,points,nPoints,hit)。

import type { Char } from '@logic/actors/Char';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { Actor } from '@logic/actors/Actor';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { LightningTrap } from '@logic/levels/traps/LightningTrap';
import { Random, notify } from '@logic/outside';
import { at, present, setAt } from '@shared/at';
import { Utils } from '@shared/Utils';

const TXT_SHOCKING = 'shocking %s';

export class Shock extends Enchantment {
  // 三个字段只在一次触发里有用，每次开头重置，不进存档。
  private affected: Char[] = [];

  private readonly points = Array.from({ length: 20 }, () => 0);
  private nPoints = 0;

  override proc(weapon: Weapon, attacker: Char, defender: Char, damage: number): boolean {
    const level = Math.max(0, weapon.effectiveLevel());

    if (Random.Int(level + 4) >= 3) {
      setAt(this.points, 0, attacker.pos);
      this.nPoints = 1;

      this.affected = [attacker];

      // 上限可能比下限小，这时结果是 1，见 Random.Int。
      this.hit(defender, Random.Int(1, Math.trunc(damage / 2)));

      notify({ kind: 'lightning', cells: this.points.slice(0, this.nPoints) });

      return true;
    }
    return false;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_SHOCKING, weaponName);
  }

  private hit(ch: Char, damage: number): void {
    if (damage < 1) {
      return;
    }

    this.affected.push(ch);
    ch.damage(
      at(LevelGrid.water, ch.pos) && !ch.flying ? damage * 2 : damage,
      LightningTrap.LIGHTNING,
    );

    ch.sprite.burst('spark', 3, 'center');
    ch.sprite.flash();

    // 原版的数组长度固定，电到的角色太多时越界抛异常。
    setAt(this.points, this.nPoints, ch.pos);
    this.nPoints += 1;

    const ns = new Set<Char>();
    for (const offset of LevelGrid.NEIGHBOURS8) {
      const n = Actor.findChar(ch.pos + offset);
      if (n !== null && !this.affected.includes(n)) {
        ns.add(n);
      }
    }

    if (ns.size > 0) {
      const next = present(Random.elementOfCollection(ns), '下一个挨电的角色');
      this.hit(next, Random.Int(Math.trunc(damage / 2), damage));
    }
  }
}
