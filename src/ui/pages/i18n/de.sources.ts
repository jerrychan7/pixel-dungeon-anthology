// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'AboutScene.title': ['shattered', 'scenes.titlescene.about'],
  'AmuletScene.amulet': ['shattered', 'items.amulet.name'],
  'AmuletScene.text': ['remixed', 'AmuletScene_Txt'],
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
  'StartScene.erase': ['remixed', 'StartScene_Erase'],
  'StartScene.really': ['remixed', 'StartScene_Really'],
  'StartScene.warning': ['remixed', 'StartScene_Warning'],
  'StartScene.yes': ['remixed', 'StartScene_Yes'],
  'StartScene.no': ['remixed', 'StartScene_No'],
  'StartScene.winTheGame': ['remixed', 'StartScene_WinGame'],
  'SurfaceScene.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'TitleScene.play': ['shattered', 'scenes.titlescene.play'],
  'TitleScene.rankings': ['shattered', 'scenes.rankingsscene.title'],
  'TitleScene.badges': {
    from: ['remixed', 'TitleScene_Badges'],
    reason: '改取 remixed:TitleScene_Badges：shattered 的「Abz.」是排行榜标签页的缩写',
  },
  'TitleScene.about': ['shattered', 'scenes.titlescene.about'],
  'TitleScene.settings': ['shattered', 'scenes.titlescene.settings'],
} satisfies TranslationSources<typeof en>;
