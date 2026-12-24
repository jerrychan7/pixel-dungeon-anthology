// 卷轴和药水的测试共用的场面：一层空地，四周是墙，英雄站在中间，全部格子都看得见。

import type { Char } from '@logic/actors/Char';
import type { AnyClass } from '@logic/classes';
import type { GameEvent } from '@logic/GameEvent';
import type { LogMessage } from '@logic/GLog';
import type { Item } from '@logic/items/Item';
import { Actor } from '@logic/actors/Actor';
import { CharSprite } from '@logic/actors/CharSprite';
import { Hero } from '@logic/actors/hero/Hero';
import { Mob } from '@logic/actors/mobs/Mob';
import { fillClassIds } from '@logic/class-ids';
import { fillClasses } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { Potion } from '@logic/items/potions/Potion';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { Heap } from '@logic/items/Heap';
import { Level } from '@logic/levels/Level';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { PathFinder } from '@logic/PathFinder';
import { actorsBlobs } from '@logic/register/actors-blobs';
import { itemsBags } from '@logic/register/items-bags';
import { actorsBuffs } from '@logic/register/actors-buffs';
import { itemsPotions } from '@logic/register/items-potions';
import { itemsScrolls } from '@logic/register/items-scrolls';
import { forbidRandomInLogs, requireRewrite } from '@logic/testing/check-log-writers';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';

export class OpenLevel extends Level {
  // randomRespawnCell 依次返回这里的格子，用完以后返回 -1。
  readonly respawnCells: number[] = [];
  respawnCalls = 0;
  readonly pressed: { readonly cell: number; readonly ch: Char | null }[] = [];

  protected override build(): boolean {
    return true;
  }

  protected override decorate(): void {
    // 空地不用装饰。
  }

  protected override createMobs(): void {
    // 由测试自己放。
  }

  protected override createItems(): void {
    // 由测试自己放。
  }

  override randomRespawnCell(): number {
    this.respawnCalls += 1;
    return this.respawnCells.shift() ?? -1;
  }

  override press(cell: number, ch: Char | null): void {
    this.pressed.push({ cell, ch });
    super.press(cell, ch);
  }
}

export class TestMob extends Mob {
  private readonly immune: ReadonlySet<unknown>;
  readonly beckoned: number[] = [];
  readonly hits: { readonly damage: number; readonly source: object }[] = [];
  readonly deathCauses: (object | null)[] = [];

  constructor(name = 'dummy', HT = 30, immune: readonly AnyClass[] = []) {
    super();
    this.name = name;
    this.spriteId = 'RatSprite';
    this.HP = this.HT = HT;
    this.EXP = 0;
    this.immune = new Set(immune);
  }

  override immunities(): ReadonlySet<unknown> {
    return this.immune;
  }

  override beckon(cell: number): void {
    this.beckoned.push(cell);
    super.beckon(cell);
  }

  override damage(damage: number, source: object): void {
    this.hits.push({ damage, source });
    super.damage(damage, source);
  }

  override die(cause: object | null): void {
    this.deathCauses.push(cause);
    super.die(cause);
  }
}

export interface ItemScene {
  readonly view: FakeView;
  readonly level: OpenLevel;
  readonly hero: Hero;
  readonly logs: LogMessage[];
  // 英雄的格子
  readonly center: number;
}

export function openItemScene(seed = 1): ItemScene {
  const view = new FakeView();
  resetLogic({ seed, output: view });
  forbidRandomInLogs();

  fillClasses({
    ...actorsBlobs.classes(),
    ...actorsBuffs.classes(),
    ...itemsBags.classes(),
    ...itemsScrolls.classes(),
    ...itemsPotions.classes(),
    Heap,
  });
  fillClassIds([...actorsBlobs.stored(), ...itemsScrolls.stored(), ...itemsPotions.stored()]);
  itemsScrolls.register();
  itemsPotions.register();
  Scroll.initLabels();
  Potion.initColors();
  PathFinder.setMapSize(LevelGrid.WIDTH, LevelGrid.HEIGHT);

  const level = new OpenLevel();
  const { WIDTH, HEIGHT, LENGTH } = LevelGrid;
  level.map = Array.from({ length: LENGTH }, () => Terrain.EMPTY);
  level.visited = Array.from({ length: LENGTH }, () => false);
  level.mapped = Array.from({ length: LENGTH }, () => false);
  Dungeon.depth = 1;
  Dungeon.level = level;
  for (let i = 0; i < LENGTH; i += 1) {
    const x = i % WIDTH;
    const y = Math.trunc(i / WIDTH);
    const edge = x === 0 || y === 0 || x === WIDTH - 1 || y === HEIGHT - 1;
    level.set(i, edge ? Terrain.WALL : Terrain.EMPTY);
  }
  writableGrid.fieldOfView.fill(true);
  writableGrid.discoverable.fill(true);
  Dungeon.visible.fill(true);

  const hero = new Hero();
  const center = (HEIGHT / 2) * WIDTH + WIDTH / 2;
  hero.pos = center;
  hero.spriteOrNull = new CharSprite(hero);
  Dungeon.hero = hero;
  Actor.add(hero);
  GameScene.isOpen = true;

  const logs: LogMessage[] = [];
  GLog.update.add({
    onSignal: (message) => {
      requireRewrite(message);
      const { kind, text } = message;
      logs.push({ kind, text });
    },
  });
  view.events.length = 0;

  return { view, level, hero, logs, center };
}

export function putMob<T extends Mob>(mob: T, pos: number): T {
  mob.pos = pos;
  GameScene.addMob(mob);
  return mob;
}

// 放进背包再使用，和玩家操作一样。
export function use(hero: Hero, item: Item, action: 'READ' | 'DRINK'): void {
  item.collect(hero.belongings.backpack);
  item.execute(hero, action);
}

// 按发生的先后列出声音。
export function sounds(events: readonly GameEvent[]): string[] {
  return events.flatMap((event) => (event.kind === 'sound' ? [event.name] : []));
}
