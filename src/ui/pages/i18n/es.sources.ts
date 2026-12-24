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
    edits: [
      [
        'le gente o lo que sea. En cualquier caso, tu vida cambiará para siempre y este juego acabará aquí. O puedes seguir siendo un simple',
        'la gente o lo que sea. En cualquier caso, tu vida cambiará para siempre y este juego acabará aquí. O puedes seguir con tu vida',
      ],
    ],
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
  'InterlevelScene.resurrecting': ['shattered', 'scenes.interlevelscene$mode.resurrect'],
  'InterlevelScene.returning': ['shattered', 'scenes.interlevelscene$mode.return'],
  'InterlevelScene.falling': ['shattered', 'scenes.interlevelscene$mode.fall'],
  'InterlevelScene.fileNotFound': ['remixed', 'InterLevelScene_FileNotFound'],
  'InterlevelScene.error': ['remixed', 'InterLevelScene_ErrorGeneric'],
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
    own: '自译，未经母语者审校',
  },
  'StartScene.load': ['remixed', 'StartScene_Load'],
  'StartScene.newGame': ['shattered', 'scenes.startscene.new'],
  'StartScene.erase': ['remixed', 'StartScene_Erase'],
  'StartScene.depthLevel': {
    own: '自译，未经母语者审校',
  },
  'StartScene.really': ['remixed', 'StartScene_Really'],
  'StartScene.warning': ['remixed', 'StartScene_Warning'],
  'StartScene.yes': {
    from: ['remixed', 'StartScene_Yes'],
    edits: [['Si,', 'Sí,']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'StartScene.no': ['remixed', 'StartScene_No'],
  'StartScene.winTheGame': {
    from: ['remixed', 'StartScene_WinGame'],
    reason: '改自 remixed:StartScene_WinGame：只整理了文件里转义的引号或多余的空格',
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
  'TitleScene.rankings': {
    own: '自译，未经母语者审校',
  },
  'TitleScene.badges': ['shattered', 'windows.wndjournal$badgestab.title'],
  'TitleScene.about': ['shattered', 'scenes.titlescene.about'],
  'TitleScene.settings': ['shattered', 'scenes.titlescene.settings'],
  'TitleScene.exit': ['shattered', 'windows.wndgame.exit'],
  'TitleScene.stay': { own: '自译，未经母语者审校' },
  'TitleScene.leaveAnyway': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
