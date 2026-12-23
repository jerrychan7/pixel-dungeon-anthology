// 用简体中文跑整局：走完各层，查看每一格，用掉各种物品，读各个窗口的内容。玩家看到的文字里不该再有
// 英文单词。用真的译文而不是带记号的测试语言，填进句子里的英文名字也查得出来。新写的。

import type { Mob } from '@logic/actors/mobs/Mob';
import { afterEach, expect, test } from 'vitest';
import { Dungeon } from './Dungeon';
import { GameInput } from './GameInput';
import { GLog } from './GLog';
import { isLeaving } from './leaving';
import { LevelGrid } from './levels/LevelGrid';
import { Terrain } from './levels/Terrain';
import { Item } from './items/Item';
import { answerQuestion } from './questions';
import { storedClasses } from './register-all';
import { describeCell } from './queries/describe-cell';
import { hud } from './queries/hud';
import { detailsOf, viewOf } from './queries/item-view';
import { badges, classInfo } from './queries/records';
import { bags, catalogue, currentGame, heroSheet, journal } from './queries/windows';
import { Play } from './testing/play';
import { useTestLanguage } from './testing/use-language';
import { setLanguage } from '@shared/i18n';
import { present } from '@shared/at';

afterEach(() => {
  setLanguage('en');
});

// 放进画面的文字用这些名字；别的字段是标识。
const TEXT_KEYS = new Set([
  'name',
  'title',
  'text',
  'label',
  'prompt',
  'desc',
  'info',
  'description',
  'details',
  'className',
  'perks',
  'mastery',
]);

// 事件里的 name 是声音和粒子的标识。
const EVENT_KEYS = new Set(['title', 'text', 'label', 'prompt']);

function gather(value: unknown, into: Set<string>, keys = TEXT_KEYS, shown = false): void {
  if (typeof value === 'string') {
    if (shown) {
      into.add(value);
    }
  } else if (Array.isArray(value)) {
    for (const one of value) {
      gather(one, into, keys, shown);
    }
  } else if (typeof value === 'object' && value !== null) {
    for (const [key, one] of Object.entries(value)) {
      gather(one, into, keys, keys.has(key));
    }
  }
}

/** 型号、专名和没鉴定卷轴的符文照原样。 */
function leaked(text: string): boolean {
  const rest = text.replaceAll(
    /DM-\d+|Yog-Dzewa|KAUNAN|SOWILO|LAGUZ|YNGVI|GYFU|RAIDO|ISAZ|MANNAZ|NAUDIZ|BERKANAN|ODAL|TIWAZ/g,
    '',
  );
  return /[A-Za-z]{2,}/.test(rest);
}

function canInteract(mob: Mob): mob is Mob & { interact(): void } {
  return 'interact' in mob && typeof mob.interact === 'function';
}

function prepare(): void {
  const { hero, level } = Dungeon;
  hero.HP = hero.HT = 100_000;
  hero.STRValue = 30;
  level.mapped.fill(true);
  level.visited.fill(true);
}

/** 提问记下文字以后关掉；关不掉的选第一项。 */
function drain(play: Play, seen: Set<string>, from: number): number {
  for (const question of play.view.questions.slice(from)) {
    gather(question, seen);
    try {
      answerQuestion(question.id, null);
    } catch {
      answerQuestion(question.id, { option: 0 });
    }
  }
  return play.view.questions.length;
}

function everyItem(): Item[] {
  return storedClasses().flatMap((entry) => {
    if (!entry.restorable || !/^(items|plants)\./.test(entry.id)) {
      return [];
    }
    const made: unknown = new entry.cl();
    return made instanceof Item && entry.id !== 'items.bags.Bag' ? [made] : [];
  });
}

/** 有画面的动作逐个做一遍。 */
function useEverything(play: Play): void {
  for (const item of everyItem()) {
    const { hero } = Dungeon;
    hero.belongings.backpack.items.length = 0;
    item.collect(hero.belongings.backpack);
    for (const action of item.actions(hero)) {
      if (!hero.isAlive()) {
        return;
      }
      prepare();
      if (hero.belongings.backpack.items.includes(item)) {
        item.execute(hero, action);
        play.settle();
        GameInput.cancel();
        play.settle();
      }
    }
  }
}

test.each([
  ['WARRIOR', 1],
  ['MAGE', 2],
  ['ROGUE', 3],
  ['HUNTRESS', 4],
] as const)('%s 用中文走完各层，种子 %i', (heroClass, seed) => {
  const play = new Play(seed);
  useTestLanguage('zh-Hans');
  const seen = new Set<string>();
  GLog.update.add({
    onSignal: (message) => {
      seen.add(message.text);
    },
  });
  let asked = 0;
  play.start(heroClass);

  for (let depth = 1; depth <= 24; depth += 1) {
    prepare();
    Dungeon.visible.fill(true);
    for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
      gather(describeCell(cell), seen);
    }
    Dungeon.observe();
    for (const mob of Array.from(Dungeon.level.mobs)) {
      gather([{ name: mob.name, desc: mob.description(), text: mob.state.status() }], seen);
      if (!mob.hostile && canInteract(mob)) {
        mob.interact();
        asked = drain(play, seen, asked);
      } else {
        prepare();
        mob.attack(Dungeon.hero);
        Dungeon.hero.attack(mob);
      }
    }
    play.settle();
    asked = drain(play, seen, asked);

    if (depth % 6 === 2) {
      useEverything(play);
      asked = drain(play, seen, asked);
    }
    gather([hud(), heroSheet(), bags(), journal(), currentGame(), classInfo(heroClass)], seen);
    gather([catalogue('potions'), catalogue('scrolls'), badges('global')], seen);
    for (const item of Dungeon.hero.belongings.backpack.items) {
      gather([viewOf(item), detailsOf(item)], seen);
    }

    if (depth === 24) {
      break;
    }
    if (Dungeon.bossLevel()) {
      Dungeon.level.set(Dungeon.level.exit, Terrain.EXIT);
    }
    prepare();
    GameInput.cancel();
    play.settle();
    if (!isLeaving()) {
      Dungeon.hero.pos = Dungeon.level.exit;
      Dungeon.hero.sprite.place(Dungeon.hero.pos);
      Dungeon.observe();
      for (let i = 0; i < 20 && !isLeaving(); i += 1) {
        GameInput.tapCell(Dungeon.level.exit);
        play.settle();
      }
    }
    expect([depth, isLeaving()]).toEqual([depth, true]);
    play.change();
  }

  for (const event of play.view.events) {
    gather(event, seen, EVENT_KEYS);
  }
  expect(present(seen, '文字').size).toBeGreaterThan(300);
  expect([...seen].filter(leaked)).toEqual([]);
});
