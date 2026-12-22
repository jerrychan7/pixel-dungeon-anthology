// 桩对象只给用到的部分。
/* oxlint-disable typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion, typescript/no-unnecessary-type-assertion */
import { GLog } from '@logic/GLog';
import type { HudView } from '@logic/queries/hud';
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
