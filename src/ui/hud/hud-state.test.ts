// 桩对象只给用到的部分。
/* oxlint-disable typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion, typescript/no-unnecessary-type-assertion */
import { Dungeon } from '@logic/Dungeon';
import { GameInput } from '@logic/GameInput';
import { GameQueries } from '@logic/GameQueries';
import { GLog } from '@logic/GLog';
import { WarriorArmor } from '@logic/items/armor/WarriorArmor';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { Boomerang } from '@logic/items/weapon/missiles/Boomerang';
import type { HudView } from '@logic/queries/hud';
import { Play } from '@logic/testing/play';
import { flush } from 'solid-js';
import { describe, expect, it } from 'vitest';
import { createHud, type HudDeps } from './hud-state';
import { listenToLog, logEntries, newLogLine, wipeLog } from './log-store';

const enemy = (char: number) => ({ char, look: { kind: 'rat' as const }, cell: char });

describe('攻击目标', () => {
  it('没有相邻敌人以后忘掉旧目标，再出现时随机挑', () => {
    let adjacent = [enemy(1)];
    const hud = createHud({
      queries: {
        hud: () => ({ exit: { known: false, cell: 0 } }) as HudView,
        heroBuffs: () => [],
        quickslots: () => ({}) as ReturnType<HudDeps['queries']['quickslots']>,
        adjacentEnemies: () => adjacent,
        visibleEnemy: () => null,
      },
      input: {} as HudDeps['input'],
      scene: {} as HudDeps['scene'],
      random: () => 0.9,
    });
    const turn = () => {
      hud.handle({ kind: 'heroTurn' } as Parameters<typeof hud.handle>[0]);
      flush();
      return hud.attack().target?.char;
    };
    expect(turn()).toBe(1);
    adjacent = [];
    expect(turn()).toBeUndefined();
    adjacent = [enemy(1), enemy(2)];
    expect(turn()).toBe(2);
  });
});

describe('日志跨画面保留', () => {
  const say = (text: string) => {
    GLog.update.dispatch({ kind: 'info', text });
    flush();
  };
  const texts = () => logEntries().map((entry) => entry.text);

  it('换层后接在上一段后面，wipeLog 以后从头开始', () => {
    wipeLog();
    const stop = listenToLog();
    say('a');
    newLogLine();
    stop();
    const stopNext = listenToLog();
    say('b');
    expect(texts()).toEqual(['A. B.']);
    wipeLog();
    say('c');
    expect(texts()).toEqual(['C.']);
    stopNext();
  });
});

// 用真的游戏，每一帧走 game-view.ts 用的 hud.frame()。
function realHud() {
  const play = new Play();
  play.start();
  const hud = createHud({
    queries: GameQueries,
    input: GameInput,
    scene: {
      targetChar: null,
      focusHeroIfHidden: () => {},
      focusOnChar: () => {},
      setTargetChar: () => {},
      cameraCenter: () => ({ x: 0, y: 0 }),
      cellCenter: () => ({ x: 0, y: 0 }),
    },
    random: () => 0,
  });
  // 和应用里一样：发事件的当场就让界面处理，这时逻辑可能还改到一半。
  const record = play.view.notify.bind(play.view);
  play.view.notify = (event) => {
    record(event);
    hud.handle(event);
  };
  let seen = play.view.events.length;
  // 和点按钮一样：操作在两帧之间生效。之后像画面那样，每帧先交还动画编号再推进逻辑。
  const act = (operate: () => void) => {
    operate();
    for (let count = 0; count < 200; count += 1) {
      hud.frame(() => {
        for (const event of play.view.events.slice(seen)) {
          seen += 1;
          if ('wait' in event && event.wait !== undefined) {
            GameInput.finish(event.wait);
          }
        }
        GameInput.process();
      });
    }
    flush();
  };
  const ref = (name: string) => {
    const views = GameQueries.bags();
    const found = [...views.equipped, ...views.bags.flatMap((bag) => bag.items)].find(
      (item) => item?.name === name,
    );
    if (!found) {
      throw new Error(`身上没有 ${name}`);
    }
    return found.ref;
  };
  return { hud, act, ref };
}

describe('快捷栏能不能用在英雄重新准备好时重读', () => {
  it('职业护甲脱下再穿上，格子可用', () => {
    const { hud, act, ref } = realHud();
    const armor = new WarriorArmor();
    armor.identify();
    armor.collect(Dungeon.hero.belongings.backpack);
    const name = armor.toString();
    act(() => {
      GameInput.useItem(ref(name), 'EQUIP');
    });
    act(() => {
      GameInput.setQuickslot(1, ref(name));
    });
    act(() => {
      GameInput.useItem(ref(name), 'UNEQUIP');
    });
    act(() => {
      GameInput.useItem(ref(name), 'EQUIP');
    });
    expect(armor.isEquipped(Dungeon.hero)).toBe(true);
    expect(hud.quickslots().first.usable).toBe(true);
  });

  it.each([
    ['回旋镖', Boomerang],
    ['法杖', WandOfMagicMissile],
  ])('丢掉装备着的%s，格子变灰', (_, Weapon) => {
    const { hud, act, ref } = realHud();
    const weapon = new Weapon();
    weapon.identify();
    weapon.collect(Dungeon.hero.belongings.backpack);
    const name = weapon.toString();
    act(() => {
      GameInput.useItem(ref(name), 'EQUIP');
    });
    act(() => {
      GameInput.setQuickslot(1, ref(name));
    });
    expect(hud.quickslots().first.usable).toBe(true);
    act(() => {
      GameInput.useItem(ref(name), 'DROP');
    });
    expect(Dungeon.hero.belongings.weapon).not.toBe(weapon);
    expect(hud.quickslots().first.usable).toBe(false);
  });
});

describe('换语言', () => {
  it('首领横幅不再放，游戏结束的横幅留着', () => {
    const hud = createHud({
      queries: {
        hud: () => ({ exit: { known: false, cell: 0 } }) as HudView,
        heroBuffs: () => [],
        quickslots: () => ({}) as ReturnType<HudDeps['queries']['quickslots']>,
        adjacentEnemies: () => [],
        visibleEnemy: () => null,
      },
      input: {} as HudDeps['input'],
      scene: {} as HudDeps['scene'],
      random: () => 0,
    });
    const after = (kind: 'bossSlain' | 'gameOver') => {
      hud.handle({ kind });
      hud.retranslate();
      flush();
      return hud.banner()?.kind;
    };
    expect(after('bossSlain')).toBeUndefined();
    expect(after('gameOver')).toBe('gameOver');
  });
});
