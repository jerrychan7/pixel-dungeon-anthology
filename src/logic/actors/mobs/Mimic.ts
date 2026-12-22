// 对应 [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#Mimic,level,items,LEVEL,ITEMS,storeInBundle,restoreFromBundle,damageRoll,attackSkill,attackProc,adjustStats,die,reset,description,spawnAt,IMMUNITIES,immunities)。

import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import { Actor } from '@logic/actors/Actor';
import { Mob } from '@logic/actors/mobs/Mob';
import { Assets } from '@content/Assets';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { Pushing } from '@logic/effects/Pushing';
import { GameScene } from '@logic/GameScene';
import { Gold } from '@logic/items/Gold';
import { Item } from '@logic/items/Item';
import { ScrollOfPsionicBlast } from '@logic/items/scrolls/ScrollOfPsionicBlast';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify, Random } from '@logic/outside';
import { at, present } from '@shared/at';

const LEVEL = 'level';
const ITEMS = 'items';

const IMMUNITIES = classSet(() => [ScrollOfPsionicBlast]);

export class Mimic extends Mob {
  private level = 0;

  items: Item[] | null = null;

  constructor() {
    super();
    this.name = 'mimic';
    this.spriteId = 'MimicSprite';
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(ITEMS, present(this.items, '宝箱怪的 items'));
    bundle.put(LEVEL, this.level);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.items = bundle.getCollection(ITEMS).map((item) => {
      if (!(item instanceof Item)) {
        throw new TypeError('存档里宝箱怪的 items 有一项不是物品。');
      }
      return item;
    });
    this.adjustStats(bundle.getInt(LEVEL));
  }

  override damageRoll(): number {
    return Random.NormalIntRange(Math.trunc(this.HT / 10), Math.trunc(this.HT / 4));
  }

  // 不读参数，adjustStats 会传 null。
  override attackSkill(_target: Char | null): number {
    return 9 + this.level;
  }

  override attackProc(enemy: Char, damage: number): number {
    if (enemy === Dungeon.hero && Random.Int(3) === 0) {
      const gold = new Gold(
        Random.Int(Math.trunc(Dungeon.gold / 10), Math.trunc(Dungeon.gold / 2)),
      );
      if (gold.quantity() > 0) {
        Dungeon.gold -= gold.quantity();
        Dungeon.level.drop(gold, Dungeon.hero.pos).dropped();
      }
    }
    return super.attackProc(enemy, damage);
  }

  adjustStats(level: number): void {
    this.level = level;

    this.HT = (3 + level) * 4;
    this.EXP = 2 + Math.trunc((2 * (level - 1)) / 5);
    this.defenseSkillValue = Math.trunc(this.attackSkill(null) / 2);

    this.enemySeen = true;
  }

  override die(cause: object | null): void {
    super.die(cause);

    if (this.items !== null) {
      for (const item of this.items) {
        Dungeon.level.drop(item, this.pos).dropped();
      }
    }
  }

  override reset(): boolean {
    this.state = this.WANDERING;
    return true;
  }

  override description(): string {
    return (
      'Mimics are magical creatures which can take any shape they wish. In dungeons they almost always ' +
      'choose a shape of a treasure chest, because they know how to beckon an adventurer.'
    );
  }

  // 格子上有角色、又没有地方把它推开时，返回 null。
  static spawnAt(pos: number, items: readonly Item[]): Mimic | null {
    const ch = Actor.findChar(pos);
    if (ch !== null) {
      const candidates = LevelGrid.NEIGHBOURS8.map((n) => pos + n).filter(
        (cell) =>
          (at(LevelGrid.passable, cell) || at(LevelGrid.avoid, cell)) &&
          Actor.findChar(cell) === null,
      );
      const newPos = Random.elementOfCollection(candidates);
      if (newPos === null) {
        return null;
      }
      Actor.addDelayed(new Pushing(ch, ch.pos, newPos), -1);

      ch.pos = newPos;
      if (ch.isMob()) {
        Dungeon.level.mobPress(ch);
      } else {
        Dungeon.level.press(newPos, ch);
      }
    }

    const m = new Mimic();
    // 复制一份：调用方接着会清空自己的那一份。
    m.items = [...items];
    m.adjustStats(Dungeon.depth);
    m.HP = m.HT;
    m.pos = pos;
    m.state = m.HUNTING;
    GameScene.addMob(m, 1);

    m.sprite.turnTo(pos, Dungeon.hero.pos);

    if (at(Dungeon.visible, m.pos)) {
      notify({
        kind: 'particles',
        at: { cell: pos, part: 'area' },
        name: 'star',
        count: 10,
        interval: 0,
      });
      notify({ kind: 'sound', name: Assets.SND_MIMIC });
    }

    return m;
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
