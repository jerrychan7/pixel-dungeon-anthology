// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'AboutScene.title': ['shattered', 'scenes.titlescene.about'],
  'AmuletScene.amulet': ['shattered', 'items.amulet.name'],
  'AmuletScene.text': {
    from: ['remixed', 'AmuletScene_Txt'],
    edits: [
      ['尼德羅', 'Yendor'],
      ['，揭開真正的陰謀', ''],
      [
        '你終於把Yendor護符握在手中。通過它的“力量”，你可以征服世界，也可以為人們帶來“和平”，或是其他任何事。無論如何，你的命運將永遠改變，遊戲也將要終結。或者，你也可以作為一個凡人再在這裏逗留一會。',
        '你終於把Yendor護符握在手中。藉由它的力量，你可以征服世界，也可以為人們帶來和平與繁榮，或是做任何事。無論如何，你的命運將永遠改變，這場遊戲也將在此終結。或者，你也可以作為一個凡人再多逗留一會。',
      ],
    ],
    reason:
      '改自 remixed:AmuletScene_Txt：按译名表换护符名，删掉原版英文里没有的一句；对着英文复读后改正，统一用字、标点和术语',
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
  'InterlevelScene.falling': {
    from: ['shattered', 'scenes.interlevelscene$mode.fall'],
    edits: [
      ['墬', '墜'],
      ['下墜', '墜'],
      ['墜中', '墜落中'],
      ['!!!', '！'],
    ],
    reason:
      '改自 shattered:scenes.interlevelscene$mode.fall：像素字体里没有「墬」，换成「墜」；对着英文复读后改正，统一用字、标点和术语',
  },
  'InterlevelScene.fileNotFound': ['remixed', 'InterLevelScene_FileNotFound'],
  'InterlevelScene.error': ['remixed', 'InterLevelScene_ErrorGeneric'],
  'RankingsScene.title': ['remixed', 'RankingsScene_Title'],
  'RankingsScene.noGames': ['shattered', 'scenes.rankingsscene.no_games'],
  'RankingsScene.total': {
    from: ['shattered', 'scenes.rankingsscene.total'],
    edits: [['數:', '數：']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'RankingsScene.noInfo': ['shattered', 'scenes.rankingsscene.no_info'],
  'StartScene.load': ['remixed', 'StartScene_Load'],
  'StartScene.newGame': ['shattered', 'scenes.startscene.new'],
  'StartScene.erase': ['remixed', 'StartScene_Erase'],
  'StartScene.really': ['remixed', 'StartScene_Really'],
  'StartScene.warning': {
    from: ['remixed', 'StartScene_Warning'],
    edits: [['您當', '你當']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'StartScene.yes': ['remixed', 'StartScene_Yes'],
  'StartScene.no': ['remixed', 'StartScene_No'],
  'StartScene.winTheGame': ['remixed', 'StartScene_WinGame'],
  'SurfaceScene.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'TitleScene.play': ['shattered', 'scenes.titlescene.play'],
  'TitleScene.rankings': ['shattered', 'scenes.rankingsscene.title'],
  'TitleScene.badges': ['shattered', 'windows.wndjournal$badgestab.title'],
  'TitleScene.about': ['shattered', 'scenes.titlescene.about'],
  'TitleScene.settings': ['shattered', 'scenes.titlescene.settings'],
  'AboutScene.text': { own: '自译，未经母语者审校' },
  'AboutScene.portedFrom': { own: '自译，未经母语者审校' },
  'AboutScene.edition': { own: '自译，未经母语者审校' },
  'AboutScene.translations': { own: '自译，未经母语者审校' },
  'BadgesScene.locked': { own: '自译，未经母语者审校' },
  'RankingsScene.unreadable': { own: '自译，未经母语者审校' },
  'StartScene.selectHero': { own: '自译，未经母语者审校' },
  'StartScene.challenges': ['shattered', 'windows.wndchallenges.title'],
  'StartScene.unlock': { own: '自译，未经母语者审校' },
  'StartScene.depthLevel': { own: '自译，未经母语者审校' },
  'StartScene.damagedSave': { own: '自译，未经母语者审校' },
  'SurfaceScene.pet': { own: '自译，未经母语者审校' },
  'TitleScene.name': { own: '自译，未经母语者审校' },
  'TitleScene.exit': ['shattered', 'windows.wndgame.exit'],
  'TitleScene.stay': { own: '自译，未经母语者审校' },
  'TitleScene.leaveAnyway': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
