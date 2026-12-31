// 游戏菜单和两种设置窗口里有什么。手写的列表，浏览器里的检查打开真的窗口核对名字。新写的。

import { WIKI_LABEL } from '@shared/wiki-path';

// 每一项是 [按钮上的字在窗口词条里的键, 说明句子的键]。到 wiki 的链接上各种语言都写 WIKI_LABEL，没有词条。

export const GAME_MENU = [
  ['WndGame.settings', 'menu.settings'],
  ['WndGame.challenges', 'menu.challenges'],
  [WIKI_LABEL, 'menu.wiki'],
  ['WndGame.start', 'menu.start'],
  ['WndGame.rankings', 'menu.rankings'],
  ['WndGame.mainMenu', 'menu.mainMenu'],
  ['WndGame.return', 'menu.return'],
] as const;

/** 这两个按钮上写的字。 */
export const ZOOM_SYMBOLS: Readonly<Partial<Record<string, string>>> = {
  'WndSettings.zoomOut': '-',
  'WndSettings.zoomIn': '+',
};

const SOUND = [
  ['WndSettings.music', 'set.music'],
  ['WndSettings.sound', 'set.sound'],
] as const;

const AGENT = ['WndSettings.agent', 'set.agent'] as const;

export const SETTINGS_IN_GAME = [
  ['WndSettings.zoomOut', 'set.zoomOut'],
  ['WndSettings.defaultZoom', 'set.defaultZoom'],
  ['WndSettings.zoomIn', 'set.zoomIn'],
  ...SOUND,
  ['WndSettings.brightness', 'set.brightness'],
  ['WndSettings.quickslot', 'set.quickslot'],
  AGENT,
  ['Language.label', 'set.language'],
] as const;

export const SETTINGS_TITLE = [
  ['WndSettings.scaleUp', 'set.scaleUp'],
  ['WndSettings.immersive', 'set.immersive'],
  ...SOUND,
  AGENT,
  ['Language.label', 'set.language'],
] as const;

export type Option = (typeof GAME_MENU | typeof SETTINGS_IN_GAME | typeof SETTINGS_TITLE)[number];
