// 首页的文字。出处写 own 的几条是首页自己写的；其余和游戏界面里的同一条一样（site-terms.test.ts 核对），
// 见 sources.ts。新写的。

export const en = {
  Hub: {
    title: 'Pixel Dungeon Anthology: Web Edition',
    pageTitle: 'Pixel Dungeon Anthology: Web Edition',
    description:
      'Play Pixel Dungeon free in the browser, with a full wiki in several languages. An unofficial web collection of Pixel Dungeon and its variants.',
    language: 'Language',
    unreviewed: 'Partly not reviewed by a native speaker',
    close: 'Close',
    sourceCode: 'Source code of this edition',
    licenses: 'Licenses',
    unofficial:
      'An unofficial fan project, not affiliated with Watabou or the authors of any variant.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Play',
    wiki: 'Wiki',
    portedFrom: 'Ported from {game}',
  },
} as const;
