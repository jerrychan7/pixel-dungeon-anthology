// 取数用的场面：一层空地（四周是墙）、站在中间的英雄、记下事件和提问的假画面。
// 只改内存里的状态。每次 openScene 都把规则代码恢复成刚启动时的样子，前一个场面随之作废。
// 语言不在这里设：由调用方用 setLanguage 决定。

import type { Char } from '@logic/actors/Char';
import type { Bundle as StoredBundle } from '@logic/Bundlable';
import type { GameEvent, QuestionId } from '@logic/GameEvent';
import type { SaveFiles } from '@logic/outside';
import type { Question } from '@logic/questions';
import { Actor } from '@logic/actors/Actor';
import { CharSprite } from '@logic/actors/CharSprite';
import { Hero } from '@logic/actors/hero/Hero';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSetup } from '@logic/DungeonSetup';
import { GameScene } from '@logic/GameScene';
import { Generator } from '@logic/items/Generator';
import { Level } from '@logic/levels/Level';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { connect } from '@logic/outside';
import { registerAll } from '@logic/register-all';
import { resetAll } from '@logic/reset';
import { Statistics } from '@logic/Statistics';
import { finishWait } from '@logic/waits';
import { Bundle } from '@platform/Bundle';
import { isActing, seededRandom, switchRandom } from './random';

export class WikiLevel extends Level {
  protected build(): boolean {
    return true;
  }
  protected decorate(): void {}
  protected createMobs(): void {}
  protected createItems(): void {}
}

class MemoryFiles implements SaveFiles {
  private readonly texts = new Map<string, string>();

  newBundle(): StoredBundle {
    return new Bundle();
  }

  read(name: string): StoredBundle | null {
    const text = this.texts.get(name);
    return text === undefined ? null : Bundle.read(text);
  }

  write(name: string, bundle: StoredBundle): void {
    if (!(bundle instanceof Bundle)) {
      throw new TypeError(`写 ${name} 时传进来的不是 files.newBundle() 造的容器。`);
    }
    this.texts.set(name, Bundle.write(bundle));
  }

  delete(name: string): boolean {
    return this.texts.delete(name);
  }

  setAside(name: string): void {
    this.texts.delete(name);
  }
}

export interface SceneOptions {
  /** 场面准备阶段（开局、造对象）用的随机数种子。 */
  readonly seed?: number;
  readonly depth?: number;
  readonly heroClass?: HeroClass;
  /** 英雄等级。按规则代码的 earnExp 一级一级升上去。 */
  readonly heroLevel?: number;
  /** 地图是否在英雄视野里。看得见时攻击要先放动画，用 settle 交还。 */
  readonly visible?: boolean;
  /** 英雄带着开局的装备和力量（战士：短剑、布甲）。默认是空手、没有护甲的英雄。 */
  readonly equipped?: boolean;
  /** 设备当地时间是几点，默认中午。 */
  readonly hour?: number;
}

export interface Scene {
  readonly hero: Hero;
  readonly level: WikiLevel;
  /** 英雄的格子。 */
  readonly center: number;
  readonly events: GameEvent[];
  readonly questions: Question[];
}

// 规则代码对外的接口接上假的实现，只记下事件和提问。
function connectOutside(events: GameEvent[], questions: Question[], hour: number): void {
  connect({
    random: switchRandom,
    clock: { now: () => 0, hour: () => hour },
    files: new MemoryFiles(),
    output: {
      notify: (event: GameEvent) => {
        events.push(event);
      },
      ask: (question: Question) => {
        questions.push(question);
      },
      withdraw: (_question: QuestionId) => {},
    },
  });
}

// 一层四周是墙的空地，整层在视野里。设成当前层。
function emptyLevel(): WikiLevel {
  const { WIDTH, HEIGHT, LENGTH } = LevelGrid;
  const level = new WikiLevel();
  level.map = Array.from({ length: LENGTH }, () => Terrain.EMPTY);
  level.visited = Array.from({ length: LENGTH }, () => false);
  level.mapped = Array.from({ length: LENGTH }, () => false);
  Dungeon.level = level;
  for (let cell = 0; cell < LENGTH; cell += 1) {
    const x = cell % WIDTH;
    const y = Math.trunc(cell / WIDTH);
    const edge = x === 0 || y === 0 || x === WIDTH - 1 || y === HEIGHT - 1;
    level.set(cell, edge ? Terrain.WALL : Terrain.EMPTY);
  }
  writableGrid.fieldOfView.fill(true);
  writableGrid.discoverable.fill(true);
  return level;
}

export function openScene(options: SceneOptions = {}): Scene {
  const { seed = 1, depth = 1, heroClass = HeroClass.WARRIOR, heroLevel = 1 } = options;
  const { visible = true, equipped = false, hour = 12 } = options;
  const events: GameEvent[] = [];
  const questions: Question[] = [];

  if (isActing()) {
    throw new Error('openScene 不能在 act 里调用：它换掉随机数来源和全部状态。放到 prepare 里。');
  }
  resetAll();
  switchRandom.source = seededRandom(seed);
  connectOutside(events, questions, hour);
  registerAll();
  // 开一局：分配药剂颜色这类外观、重置任务和统计，造一个带开局装备的英雄。
  DungeonSetup.init(heroClass, 0);
  Generator.reset();
  Badges.loadGlobal();
  // 那个英雄带的状态已经在参加回合的列表里，清掉再放回来。
  Actor.clear();

  Dungeon.depth = depth;
  // 有些名字按「当前层是不是到过的最深层」分两种，取第一次遇到时的那个。
  Statistics.deepestFloor = depth;

  const { WIDTH, HEIGHT } = LevelGrid;
  const level = emptyLevel();
  Dungeon.visible.fill(visible);
  GameScene.isOpen = true;

  let { hero } = Dungeon;
  if (!equipped) {
    hero = new Hero();
    hero.heroClass = heroClass;
    Dungeon.hero = hero;
  }
  const center = Math.trunc(HEIGHT / 2) * WIDTH + Math.trunc(WIDTH / 2);
  place(hero, center);
  while (hero.lvl < heroLevel) {
    hero.earnExp(hero.maxExp());
  }
  events.length = 0;

  return { hero, level, center, events, questions };
}

/** 把角色放到格子上，让它参加回合。 */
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

/** 把画面没有交还的等待按先后都交还，包括交还以后又发出的。 */
export function settle(scene: Scene): void {
  for (let i = 0; i < scene.events.length; i += 1) {
    const event = scene.events[i];
    if (event !== undefined && 'wait' in event && event.wait !== undefined) {
      finishWait(event.wait);
    }
    if (i > 10_000) {
      throw new Error('settle：等待交还不完。');
    }
  }
  scene.events.length = 0;
}
