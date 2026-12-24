// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AboutScene.title': ['shattered', 'scenes.titlescene.about'],
  'AboutScene.text': { own: '自译，未经母语者审校' },
  'AboutScene.portedFrom': { own: '自译，未经母语者审校' },
  'AboutScene.edition': { own: '自译，未经母语者审校' },
  'AboutScene.translations': { own: '自译，未经母语者审校' },
  'AmuletScene.amulet': {
    from: ['shattered', 'items.amulet.name'],
    edits: [['yendor amulettje', 'Yendor amulettje']],
    reason: '对照英文改正，未经母语者审校',
  },
  'AmuletScene.text': ['remixed', 'AmuletScene_Txt'],
  'AmuletScene.exit': ['shattered', 'scenes.amuletscene.exit'],
  'AmuletScene.stay': ['shattered', 'scenes.amuletscene.stay'],
  'BadgesScene.title': ['shattered', 'windows.wndjournal$badgestab.title_main_menu'],
  'BadgesScene.locked': { own: '自译，未经母语者审校' },
  'ExitButton.back': ['shattered', 'windows.wndkeybindings.back'],
  'InterlevelScene.descending': {
    from: ['shattered', 'scenes.interlevelscene$mode.descend'],
    edits: [['Lemész', 'Lemenetel...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'InterlevelScene.ascending': {
    from: ['shattered', 'scenes.interlevelscene$mode.ascend'],
    edits: [['Felmész', 'Felmenetel...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'InterlevelScene.loading': {
    from: ['shattered', 'scenes.interlevelscene$mode.continue'],
    edits: [['Betöltés', 'Betöltés...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'InterlevelScene.resurrecting': {
    from: ['shattered', 'scenes.interlevelscene$mode.resurrect'],
    edits: [['Feltámadsz', 'Feltámadás...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'InterlevelScene.returning': {
    from: ['shattered', 'scenes.interlevelscene$mode.return'],
    edits: [['Visszatérés', 'Visszatérés...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'InterlevelScene.falling': {
    from: ['shattered', 'scenes.interlevelscene$mode.fall'],
    edits: [['Zuhansz!', 'Zuhanás...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'InterlevelScene.fileNotFound': ['remixed', 'InterLevelScene_FileNotFound'],
  'InterlevelScene.error': ['remixed', 'InterLevelScene_ErrorGeneric'],
  'RankingsScene.title': {
    own: '和匈牙利语标题页的排行榜叫法统一；自译，未经母语者审校',
  },
  'RankingsScene.noGames': ['shattered', 'scenes.rankingsscene.no_games'],
  'RankingsScene.total': {
    from: ['shattered', 'scenes.rankingsscene.total'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'RankingsScene.noInfo': ['shattered', 'scenes.rankingsscene.no_info'],
  'RankingsScene.unreadable': { own: '自译，未经母语者审校' },
  'StartScene.selectHero': { own: '自译，未经母语者审校' },
  'StartScene.challenges': ['shattered', 'scenes.heroselectscene.randomize_chals_title'],
  'StartScene.unlock': { own: '自译，未经母语者审校' },
  'StartScene.load': ['remixed', 'StartScene_Load'],
  'StartScene.newGame': ['shattered', 'scenes.startscene.new'],
  'StartScene.erase': {
    from: ['remixed', 'StartScene_Erase'],
    edits: [['Törli az aktuális játékmenetet', 'Jelenlegi játék törlése']],
    reason: '对照英文改正，未经母语者审校',
  },
  'StartScene.depthLevel': { own: '自译，未经母语者审校' },
  'StartScene.really': ['remixed', 'StartScene_Really'],
  'StartScene.warning': ['remixed', 'StartScene_Warning'],
  'StartScene.yes': ['remixed', 'StartScene_Yes'],
  'StartScene.no': ['remixed', 'StartScene_No'],
  'StartScene.winTheGame': {
    from: ['remixed', 'StartScene_WinGame'],
    edits: [
      [
        'A "Kihívások" eléréséhez nyerj meg egy játékot bármely karakterosztállyal!',
        'A „Kihívások” feloldásához nyerd meg a játékot bármelyik kaszttal.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'StartScene.damagedSave': { own: '自译，未经母语者审校' },
  'SurfaceScene.pet': { own: '自译，未经母语者审校' },
  'SurfaceScene.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'TitleScene.name': { own: '自译，未经母语者审校' },
  'TitleScene.play': ['shattered', 'scenes.titlescene.play'],
  'TitleScene.rankings': {
    own: '上游的写法比标题页的图标宽，换了短的说法；自译，未经母语者审校',
  },
  'TitleScene.badges': ['shattered', 'windows.wndjournal$badgestab.title'],
  'TitleScene.about': ['shattered', 'scenes.titlescene.about'],
  'TitleScene.settings': ['shattered', 'scenes.titlescene.settings'],
  'TitleScene.exit': ['shattered', 'windows.wndgame.exit'],
  'TitleScene.stay': { own: '自译，未经母语者审校' },
  'TitleScene.leaveAnyway': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
