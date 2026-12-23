// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'AboutScene.title': ['shattered', 'scenes.titlescene.about'],
  'AmuletScene.amulet': ['shattered', 'items.amulet.name'],
  'AmuletScene.text': {
    from: ['remixed', 'AmuletScene_Txt'],
    edits: [['Э', 'И']],
    reason: '改自 remixed:AmuletScene_Txt：护符名按译名表写成和名字一致的「Амулет Индора」',
  },
  'AmuletScene.exit': ['shattered', 'scenes.amuletscene.exit'],
  'AmuletScene.stay': ['shattered', 'scenes.amuletscene.stay'],
  'BadgesScene.title': ['shattered', 'windows.wndjournal$badgestab.title_main_menu'],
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
  'RankingsScene.total': ['shattered', 'scenes.rankingsscene.total'],
  'RankingsScene.noInfo': ['shattered', 'scenes.rankingsscene.no_info'],
  'StartScene.challenges': ['shattered', 'scenes.heroselectscene.randomize_chals_title'],
  'StartScene.load': ['remixed', 'StartScene_Load'],
  'StartScene.newGame': ['shattered', 'scenes.startscene.new'],
  'StartScene.really': ['remixed', 'StartScene_Really'],
  'StartScene.warning': ['remixed', 'StartScene_Warning'],
  'StartScene.yes': ['remixed', 'StartScene_Yes'],
  'StartScene.no': ['remixed', 'StartScene_No'],
  'StartScene.winTheGame': {
    from: ['remixed', 'StartScene_WinGame'],
    reason: '改自 remixed:StartScene_WinGame：只整理了文件里转义的引号或多余的空格',
  },
  'SurfaceScene.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'TitleScene.play': ['shattered', 'scenes.titlescene.play'],
  'TitleScene.rankings': ['shattered', 'scenes.rankingsscene.title'],
  'TitleScene.badges': ['shattered', 'windows.wndjournal$badgestab.title'],
  'TitleScene.about': ['shattered', 'scenes.titlescene.about'],
  'TitleScene.settings': ['shattered', 'scenes.titlescene.settings'],
} satisfies TranslationSources<typeof en>;
