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
  'AmuletScene.amulet': {
    own: '自译，未经母语者审校',
  },
  'AmuletScene.text': ['remixed', 'AmuletScene_Txt'],
  'AmuletScene.exit': ['shattered', 'scenes.amuletscene.exit'],
  'AmuletScene.stay': {
    from: ['shattered', 'scenes.amuletscene.stay'],
    edits: [['skończyłem!', 'koniec']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'BadgesScene.title': {
    own: '自译，未经母语者审校',
  },
  'BadgesScene.locked': {
    own: '自译，未经母语者审校',
  },
  'ExitButton.back': ['shattered', 'windows.wndkeybindings.back'],
  'InterlevelScene.descending': {
    own: '自译，未经母语者审校',
  },
  'InterlevelScene.ascending': {
    own: '自译，未经母语者审校',
  },
  'InterlevelScene.loading': {
    own: '自译，未经母语者审校',
  },
  'InterlevelScene.resurrecting': {
    own: '自译，未经母语者审校',
  },
  'InterlevelScene.returning': {
    own: '自译，未经母语者审校',
  },
  'InterlevelScene.falling': {
    own: '自译，未经母语者审校',
  },
  'InterlevelScene.fileNotFound': {
    own: '自译，未经母语者审校',
  },
  'InterlevelScene.error': {
    own: '自译，未经母语者审校',
  },
  'RankingsScene.title': {
    own: '自译，未经母语者审校',
  },
  'RankingsScene.noGames': ['shattered', 'scenes.rankingsscene.no_games'],
  'RankingsScene.total': {
    own: '自译，未经母语者审校',
  },
  'RankingsScene.noInfo': ['shattered', 'scenes.rankingsscene.no_info'],
  'RankingsScene.unreadable': {
    own: '自译，未经母语者审校',
  },
  'StartScene.selectHero': {
    own: '自译，未经母语者审校',
  },
  'StartScene.challenges': ['shattered', 'windows.wndchallenges.title'],
  'StartScene.unlock': {
    own: '自译，未经母语者审校',
  },
  'StartScene.load': {
    from: ['remixed', 'StartScene_Load'],
    edits: [['Grę', 'grę']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'StartScene.newGame': {
    from: ['shattered', 'scenes.startscene.new'],
    edits: [['Gra', 'gra']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'StartScene.erase': {
    own: '自译，未经母语者审校',
  },
  'StartScene.depthLevel': {
    own: '自译，未经母语者审校',
  },
  'StartScene.really': ['remixed', 'StartScene_Really'],
  'StartScene.warning': ['remixed', 'StartScene_Warning'],
  'StartScene.yes': ['remixed', 'StartScene_Yes'],
  'StartScene.no': ['remixed', 'StartScene_No'],
  'StartScene.winTheGame': {
    from: ['remixed', 'StartScene_WinGame'],
    edits: [['"Wyzwania", ', '„Wyzwania”, ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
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
