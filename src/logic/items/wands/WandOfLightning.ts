// 对应 [WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#WandOfLightning,affected,points,nPoints,onZap,hit,fx,desc)。

import type { Char } from '@logic/actors/Char';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Actor } from '@logic/actors/Actor';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { LightningTrap } from '@logic/levels/traps/LightningTrap';
import { notify, Random } from '@logic/outside';
import { waitFor } from '@logic/waits';
import { Utils } from '@shared/Utils';
import { at, setAt } from '@shared/at';

export class WandOfLightning extends Wand {
  // 这一次已经打过的角色。
  private readonly affected = new Set<Char>();

  // 闪电依次经过的格子，前 nPoints 项有效。
  private readonly points = Array.from({ length: 20 }, () => 0);
  private nPoints = 0;

  constructor() {
    super();
    this.nameValue = 'Wand of Lightning';
  }

  // 伤害在 fx 里就算完了。
  protected override onZap(_cell: number): void {
    if (!Item.curUser.isAlive()) {
      Dungeon.fail(Utils.format(ResultDescriptions.WAND, this.nameValue, Dungeon.depth));
      GLog.n('You killed yourself with your own Wand of Lightning...');
    }
  }

  private hit(ch: Char, damage: number): void {
    if (damage < 1) {
      return;
    }

    if (ch === Dungeon.hero) {
      notify({ kind: 'shake', strength: 2, seconds: 0.3 });
    }

    this.affected.add(ch);
    ch.damage(
      at(LevelGrid.water, ch.pos) && !ch.flying ? damage * 2 : damage,
      LightningTrap.LIGHTNING,
    );

    ch.sprite.burst('spark', 3, 'center');
    ch.sprite.flash();

    this.addPoint(ch.pos);

    const ns = new Set<Char>();
    for (const offset of LevelGrid.NEIGHBOURS8) {
      const n = Actor.findChar(ch.pos + offset);
      if (n !== null && !this.affected.has(n)) {
        ns.add(n);
      }
    }

    // 先挑角色，再算伤害。
    const next = Random.elementOfCollection(ns);
    if (next !== null) {
      this.hit(next, Random.Int(Math.trunc(damage / 2), damage));
    }
  }

  private addPoint(cell: number): void {
    setAt(this.points, this.nPoints, cell);
    this.nPoints++;
  }

  protected override fx(cell: number, callback: () => void): void {
    this.nPoints = 0;
    this.addPoint(Dungeon.hero.pos);

    const ch = Actor.findChar(cell);
    if (ch !== null) {
      this.affected.clear();
      const lvl = this.power();
      this.hit(ch, Random.Int(5 + Math.trunc(lvl / 2), 10 + lvl));
    } else {
      this.addPoint(cell);
      notify({
        kind: 'particles',
        at: { cell, part: 'center' },
        name: 'spark',
        count: 3,
        interval: 0,
      });
    }
    notify({
      kind: 'lightning',
      cells: this.points.slice(0, this.nPoints),
      wait: waitFor(callback),
    });
  }

  override desc(): string {
    return (
      'This wand conjures forth deadly arcs of electricity, which deal damage ' +
      'to several creatures standing close to each other.'
    );
  }
}
