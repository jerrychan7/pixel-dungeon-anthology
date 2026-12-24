// 测试用的一小块地方：全是空地、全都看得见的一层，和站在里面的英雄。准备工作相同的测试共用它。

import type { Char } from '@logic/actors/Char';
import type { GameEvent } from '@logic/GameEvent';
import type { LogMessage } from '@logic/GLog';
import { Actor } from '@logic/actors/Actor';
import { CharSprite } from '@logic/actors/CharSprite';
import { Hero } from '@logic/actors/hero/Hero';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Mob } from '@logic/actors/mobs/Mob';
import { fillClassIds } from '@logic/class-ids';
import { fillClasses } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Dewdrop } from '@logic/items/Dewdrop';
import { Heap } from '@logic/items/Heap';
import { Herbalism } from '@logic/items/rings/RingOfHerbalism';
import { Level } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { actorsBlobs } from '@logic/register/actors-blobs';
import { actorsBuffs } from '@logic/register/actors-buffs';
import { levelsTraps } from '@logic/register/levels-traps';
import { PathFinder } from '@logic/PathFinder';
import { forbidRandomInLogs, requireRewrite } from '@logic/testing/check-log-writers';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';

export class SmallLevel extends Level {
  protected build(): boolean {
    return true;
  }
  protected decorate(): void {}
  protected createMobs(): void {}
  protected createItems(): void {}
}

export class Dweller extends Mob {
  constructor() {
    super();
    this.name = 'dweller';
    this.spriteId = 'RatSprite';
    this.HP = this.HT = 40;
  }
}

export const HERO_POS = 500;

export interface SmallScene {
  readonly view: FakeView;
  readonly level: SmallLevel;
  readonly hero: Hero;
  readonly log: LogMessage[];
}

export function place<T extends Char>(ch: T, pos: number): T {
  ch.pos = pos;
  ch.spriteOrNull ??= new CharSprite(ch);
  if (ch.isMob()) {
    Dungeon.level.mobs.add(ch);
  }
  Actor.add(ch);
  Actor.occupyCell(ch);
  return ch;
}

export function eventsOf(view: FakeView, call: () => void): GameEvent[] {
  const before = view.events.length;
  call();
  return view.events.slice(before);
}

export function setScene(): SmallScene {
  const view = new FakeView();
  resetLogic({ seed: 1, output: view });
  forbidRandomInLogs();
  fillClasses({
    ...actorsBuffs.classes(),
    ...actorsBlobs.classes(),
    ...levelsTraps.classes(),
    Dewdrop,
    Heap,
    Herbalism,
  });
  fillClassIds(actorsBlobs.stored());

  PathFinder.setMapSize(LevelGrid.WIDTH, LevelGrid.HEIGHT);

  Dungeon.depth = 3;
  const level = new SmallLevel();
  level.map = Array.from({ length: LevelGrid.LENGTH }, () => Terrain.EMPTY);
  level.visited = level.map.map(() => false);
  level.mapped = level.map.map(() => false);
  Dungeon.level = level;
  for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
    level.set(cell, Terrain.EMPTY);
  }
  Dungeon.visible.fill(true);

  const hero = new Hero();
  hero.heroClass = HeroClass.WARRIOR;
  hero.HP = hero.HT = 30;
  Dungeon.hero = hero;
  place(hero, HERO_POS);

  const log: LogMessage[] = [];
  GLog.update.add({
    onSignal: (message) => {
      requireRewrite(message);
      const { kind, text } = message;
      log.push({ kind, text });
    },
  });
  return { view, level, hero, log };
}
