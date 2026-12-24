// 对应 [WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#WandOfFlock,onZap,fx,Sheep,QUOTES,L111-L114,lifespan,initialized,act,damage,description,interact,desc)。
// 1.9.2a 的改动见 [WandOfFlock.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap,destroy,description)。

import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { PathFinder } from '@logic/PathFinder';
import { Actor } from '@logic/actors/Actor';
import { NPC } from '@logic/actors/mobs/npcs/NPC';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify, Random } from '@logic/outside';
import { waitFor } from '@logic/waits';
import { BArray } from '@shared/BArray';
import { at, setAt } from '@shared/at';
import { t } from '@logic/items/wands/i18n';

const NAME = () => t('WandOfFlock.name');

// 羊叫的几种，说的时候才取词。
const QUOTES = [
  'WandOfFlock.baa1',
  'WandOfFlock.baa2',
  'WandOfFlock.baa3',
  'WandOfFlock.baa4',
] as const;

const SHEEP_NAME = () => t('WandOfFlock.sheep');

export class WandOfFlock extends Wand {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override onZap(cell: number): void {
    const level = this.power();

    const n = Math.trunc((level + 5) / 2);

    let center = cell;
    if (Actor.findChar(cell) !== null && Ballistica.distance > 2) {
      center = at(Ballistica.trace, Ballistica.distance - 2);
    }

    const passable = BArray.or(LevelGrid.passable, LevelGrid.avoid, null);
    for (const actor of Actor.all()) {
      if (actor.isChar()) {
        setAt(passable, actor.pos, false);
      }
    }

    PathFinder.buildDistanceMap(center, passable, n);
    let dist = 0;

    if (Actor.findChar(center) !== null) {
      setAt(PathFinder.distance, center, PathFinder.UNREACHABLE);
      dist = 1;
    }

    const lifespan = level + 4;

    for (let i = 0; i < n; i++) {
      // 先找、后判断，而且 dist 在各只羊之间共用：加到 n 时这一只不放，下一只仍会先找一遍步数是 n 的格子。
      do {
        if (WandOfFlock.placeSheep(dist, lifespan)) {
          break;
        }
        dist++;
      } while (dist < n);
    }

    // 羊挡视线，放完以后重新观察。
    Dungeon.observe();
  }

  // 原版写在 onZap 的循环里：在编号最小的、步数等于 dist 的格子上放一只羊。没有这样的格子时返回假。
  private static placeSheep(dist: number, lifespan: number): boolean {
    for (let j = 0; j < LevelGrid.LENGTH; j++) {
      if (at(PathFinder.distance, j) === dist) {
        const sheep = new Sheep();
        sheep.lifespan = lifespan;
        sheep.pos = j;
        GameScene.addMob(sheep);
        Dungeon.level.mobPress(sheep);

        notify({
          kind: 'particles',
          at: { cell: j, part: 'area' },
          name: 'wool',
          count: 4,
          interval: 0,
        });

        // 羊踩到冰冠花时步数已经重算过，所以要写在后面。
        setAt(PathFinder.distance, j, PathFinder.UNREACHABLE);

        return true;
      }
    }
    return false;
  }

  protected override fx(cell: number, callback: () => void): void {
    const hero = Item.curUser;
    notify({ kind: 'magic', name: 'wool', from: hero.pos, to: cell, wait: waitFor(callback) });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
  }

  override desc(): string {
    return t('WandOfFlock.info');
  }
}

export class Sheep extends NPC {
  override losBlocking = true;

  // 这两个字段都不写进存档，和原版一样：读档以后再过一小会儿羊就消失。
  lifespan = 0;

  private initialized = false;

  constructor() {
    super();
    this.nameText = SHEEP_NAME;
    this.spriteId = 'SheepSprite';
  }

  override act(): boolean {
    if (this.initialized) {
      this.HP = 0;

      this.destroy();
      this.sprite.die();
    } else {
      this.initialized = true;
      this.spend(this.lifespan + Random.Float(2));
    }
    return true;
  }

  override damage(_dmg: number, _src: object): void {
    // 打不死。
  }

  override destroy(): void {
    super.destroy();
    Dungeon.observe();
  }

  override description(): string {
    return t('WandOfFlock.sheepInfo');
  }

  override interact(): void {
    // 随机挑哪句要在 yell 外面定下来：传进去的函数不止执行一次。
    const quote = Random.element(QUOTES);
    this.yell(() => t(quote));
  }
}
