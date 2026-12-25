// wiki 讲地牢画面的那张图上的编号，是按截图时量出的位置放的。这里把同一个场面摆出来重新量，
// 界面挪了地方就失败。新写的。

import { GameInput } from '@logic/GameInput';
import { GameQueries } from '@logic/GameQueries';
import { commands } from 'vitest/browser';
import { expect, test } from 'vitest';
import { setUp, settle, showHud, startGame } from './env';
import { createHud } from '../hud/hud-state';
import { wipeLog } from '../hud/log-store';
import { interruptScene, measureParts, type Rect, stageScene } from './interface-scene';

interface Stored {
  readonly width: number;
  readonly height: number;
  readonly parts: Readonly<Record<'ltr' | 'rtl', Readonly<Record<string, Rect>>>>;
}

test.each([
  ['ltr', 'en'],
  ['rtl', 'ar'],
] as const)('%s 图里各部分的位置和现在的界面一样', async (direction, language) => {
  // 别的部分不能引用 src/wiki/，数据按文件读。
  // 这个文件由截图脚本写。
  // oxlint-disable-next-line typescript/no-unsafe-assignment
  const stored: Stored = JSON.parse(await commands.readFile('src/wiki/interface/screen.json'));
  // 和截图脚本一样：摆好，存档，读档。
  const { play } = startGame();
  stageScene();
  GameInput.save();
  GameInput.closeLevel();
  GameInput.loadGame('WARRIOR');
  play.enter();
  interruptScene();
  // 图里不画消息。
  wipeLog();
  // 读档以后建界面层，和游戏里一样。指南针要指向正下方：出口在英雄正下方。
  const hud = createHud({
    queries: GameQueries,
    input: GameInput,
    random: () => 0,
    scene: {
      focusHeroIfHidden() {},
      focusOnChar() {},
      targetChar: null,
      setTargetChar() {},
      cameraCenter: () => ({ x: 0, y: 0 }),
      cellCenter: () => ({ x: 0, y: 100 }),
    },
  });
  await setUp({ width: stored.width, height: stored.height, density: 1 }, language);
  showHud(hud);
  hud.handle({ kind: 'heroTurn' });
  hud.frame(() => {});
  await settle();
  const measured = measureParts();
  expect(Object.keys(measured)).toEqual(Object.keys(stored.parts[direction]));
  for (const [name, rect] of Object.entries(stored.parts[direction])) {
    rect.forEach((value, index) => {
      expect(
        Math.abs((measured[name]?.[index] ?? Number.NaN) - value),
        `${name} 挪了地方，重跑 node scripts/wiki/interface-picture.ts`,
      ).toBeLessThanOrEqual(1);
    });
  }
});
