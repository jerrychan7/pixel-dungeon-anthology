// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'AboutScene.title': ['shattered', 'scenes.titlescene.about'],
  'AboutScene.text': {
    own: '自译，未经母语者审校',
  },
  'AboutScene.portedFrom': { own: '自译，未经母语者审校' },
  'AboutScene.edition': {
    own: '自译，未经母语者审校',
  },
  'AboutScene.translations': {
    own: '自译，未经母语者审校',
  },
  'AmuletScene.amulet': ['shattered', 'items.amulet.name'],
  'AmuletScene.text': {
    from: ['remixed', 'AmuletScene_Txt'],
    edits: [['ein gewöhnlicher Sterblicher bleiben.', 'dein sterbliches Leben weiterführen.']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'AmuletScene.exit': ['shattered', 'scenes.amuletscene.exit'],
  'AmuletScene.stay': ['shattered', 'scenes.amuletscene.stay'],
  'BadgesScene.title': ['shattered', 'windows.wndjournal$badgestab.title_main_menu'],
  'BadgesScene.locked': {
    own: '自译，未经母语者审校',
  },
  'ExitButton.back': ['shattered', 'windows.wndkeybindings.back'],
  'InterlevelScene.descending': ['shattered', 'scenes.interlevelscene$mode.descend'],
  'InterlevelScene.ascending': ['shattered', 'scenes.interlevelscene$mode.ascend'],
  'InterlevelScene.loading': ['shattered', 'scenes.interlevelscene$mode.continue'],
  'InterlevelScene.resurrecting': {
    from: ['shattered', 'scenes.interlevelscene$mode.resurrect'],
    edits: [['Belebe wieder', 'Wiederbelebung...']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'InterlevelScene.returning': ['shattered', 'scenes.interlevelscene$mode.return'],
  'InterlevelScene.falling': ['shattered', 'scenes.interlevelscene$mode.fall'],
  'InterlevelScene.fileNotFound': {
    from: ['remixed', 'InterLevelScene_FileNotFound'],
    edits: [['nicht gefunden, aus irgendeinem Grund ..', 'aus irgendeinem Grund nicht gefunden']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'InterlevelScene.error': {
    from: ['remixed', 'InterLevelScene_ErrorGeneric'],
    edits: [['Irgendwas ist schief gelaufen ', 'Etwas ist schiefgelaufen']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'RankingsScene.title': ['remixed', 'RankingsScene_Title'],
  'RankingsScene.noGames': ['shattered', 'scenes.rankingsscene.no_games'],
  'RankingsScene.total': {
    from: ['shattered', 'scenes.rankingsscene.total'],
    edits: [[':', ': ']],
    reason: '对照英文核对后改正',
  },
  'RankingsScene.noInfo': ['shattered', 'scenes.rankingsscene.no_info'],
  'RankingsScene.unreadable': {
    own: '自译，未经母语者审校',
  },
  'StartScene.selectHero': {
    own: '自译，未经母语者审校',
  },
  'StartScene.challenges': ['shattered', 'scenes.heroselectscene.randomize_chals_title'],
  'StartScene.unlock': {
    from: ['remixed', 'StartScene_UnlockElf'],
    edits: [
      [
        'n Charakter freizuschalten, besiege den König-Boss mit einer anderen Klasse.',
        ' Klasse freizuschalten, besiege mit einer anderen Klasse den 3. Boss',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'StartScene.load': ['remixed', 'StartScene_Load'],
  'StartScene.newGame': ['shattered', 'scenes.startscene.new'],
  'StartScene.erase': ['remixed', 'StartScene_Erase'],
  'StartScene.depthLevel': {
    own: '自译，未经母语者审校',
  },
  'StartScene.really': ['remixed', 'StartScene_Really'],
  'StartScene.warning': ['remixed', 'StartScene_Warning'],
  'StartScene.yes': ['remixed', 'StartScene_Yes'],
  'StartScene.no': {
    from: ['remixed', 'StartScene_No'],
    edits: [['kehr zum Hauptmenü zurück', 'zurück zum Hauptmenü']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'StartScene.winTheGame': {
    from: ['remixed', 'StartScene_WinGame'],
    edits: [['»Herausforderungen«', '„Herausforderungen“']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'StartScene.damagedSave': {
    own: '自译，未经母语者审校',
  },
  'SurfaceScene.pet': {
    own: '自译，未经母语者审校',
  },
  'SurfaceScene.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'TitleScene.name': {
    own: '自译，未经母语者审校',
  },
  'TitleScene.play': ['shattered', 'scenes.titlescene.play'],
  'TitleScene.rankings': ['shattered', 'scenes.rankingsscene.title'],
  'TitleScene.badges': {
    from: ['remixed', 'TitleScene_Badges'],
    reason: '改取 remixed:TitleScene_Badges：shattered 的「Abz.」是排行榜标签页的缩写',
  },
  'TitleScene.about': ['shattered', 'scenes.titlescene.about'],
  'TitleScene.settings': ['shattered', 'scenes.titlescene.settings'],
  'TitleScene.exit': ['shattered', 'windows.wndgame.exit'],
  'TitleScene.stay': { own: '自译，未经母语者审校' },
  'TitleScene.leaveAnyway': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
