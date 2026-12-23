// 要载入项目字体才量得准的界面问题。怎样加界面测试见 docs/conventions/ui-testing.md。新写的。

import { expect, test } from 'vitest';
import { GameInput } from '@logic/GameInput';
import { appSettings } from './app-settings';
import { StartScene } from './pages/StartScene';
import { textProblems } from './testing/checks';
import { setUp, settle, show, startGame } from './testing/env';
import { loadRealFonts } from './testing/real-fonts';

const none = () => {};

test('德语的选职业页两个按钮上的字不伸出、不叠在一起', async () => {
  await loadRealFonts('de');
  appSettings.setLastClass('WARRIOR');
  startGame();
  GameInput.save();
  GameInput.closeLevel();
  setUp({ width: 320, height: 568, density: 2 }, 'de');
  show(() => <StartScene settings={appSettings} error={null} onLaunch={none} onBack={none} />);
  await settle();
  expect(document.querySelectorAll('.pd-start-actions button'), '前提：有存档').toHaveLength(2);
  expect(textProblems().map((p) => `${p.element} ${p.detail}`)).toEqual([]);
});
