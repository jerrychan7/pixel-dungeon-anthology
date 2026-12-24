// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
    edits: [['tấm bùa yendor', 'Bùa Yendor']],
    reason: '对照英文改正，未经母语者审校',
  },
  'AmuletScene.text': ['remixed', 'AmuletScene_Txt'],
  'AmuletScene.exit': ['shattered', 'scenes.amuletscene.exit'],
  'AmuletScene.stay': ['shattered', 'scenes.amuletscene.stay'],
  'BadgesScene.title': {
    from: ['shattered', 'windows.wndjournal$badgestab.title_main_menu'],
    edits: [['Huy chương của bạn', 'Huy hiệu của bạn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'BadgesScene.locked': { own: '自译，未经母语者审校' },
  'ExitButton.back': ['shattered', 'windows.wndkeybindings.back'],
  'InterlevelScene.descending': {
    from: ['shattered', 'scenes.interlevelscene$mode.descend'],
    edits: [['Đang đi xuống', 'Đang đi xuống...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'InterlevelScene.ascending': {
    from: ['shattered', 'scenes.interlevelscene$mode.ascend'],
    edits: [['Đang đi lên', 'Đang đi lên...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'InterlevelScene.loading': {
    from: ['shattered', 'scenes.interlevelscene$mode.continue'],
    edits: [['Đang tải', 'Đang tải...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'InterlevelScene.resurrecting': {
    from: ['shattered', 'scenes.interlevelscene$mode.resurrect'],
    edits: [['Đang hồi sinh', 'Đang hồi sinh...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'InterlevelScene.returning': {
    from: ['shattered', 'scenes.interlevelscene$mode.return'],
    edits: [['Đang trở lại', 'Đang quay lại...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'InterlevelScene.falling': {
    from: ['shattered', 'scenes.interlevelscene$mode.fall'],
    edits: [['Đang rơi!', 'Đang rơi...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'InterlevelScene.fileNotFound': {
    from: ['remixed', 'InterLevelScene_FileNotFound'],
    edits: [
      ['Không tìm thấy tập tin. Với một số lý do...', 'Không tìm thấy tập tin. Vì lý do nào đó.'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'InterlevelScene.error': ['remixed', 'InterLevelScene_ErrorGeneric'],
  'RankingsScene.title': {
    from: ['remixed', 'RankingsScene_Title'],
    edits: [['Bảng Xếp Hạng Cao Nhất', 'Bảng xếp hạng']],
    reason: '对照英文改正，未经母语者审校',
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
  'StartScene.newGame': {
    from: ['shattered', 'scenes.startscene.new'],
    edits: [['Màn chơi mới', 'Trò chơi mới']],
    reason: '对照英文改正，未经母语者审校',
  },
  'StartScene.erase': ['remixed', 'StartScene_Erase'],
  'StartScene.depthLevel': { own: '自译，未经母语者审校' },
  'StartScene.really': ['remixed', 'StartScene_Really'],
  'StartScene.warning': ['remixed', 'StartScene_Warning'],
  'StartScene.yes': ['remixed', 'StartScene_Yes'],
  'StartScene.no': ['remixed', 'StartScene_No'],
  'StartScene.winTheGame': ['remixed', 'StartScene_WinGame'],
  'StartScene.damagedSave': { own: '自译，未经母语者审校' },
  'SurfaceScene.pet': { own: '自译，未经母语者审校' },
  'SurfaceScene.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'TitleScene.name': { own: '自译，未经母语者审校' },
  'TitleScene.play': ['shattered', 'scenes.titlescene.play'],
  'TitleScene.rankings': ['shattered', 'scenes.titlescene.rankings'],
  'TitleScene.badges': {
    from: ['shattered', 'windows.wndjournal$badgestab.title'],
    edits: [['Các huy chương', 'Huy hiệu']],
    reason: '对照英文改正，未经母语者审校',
  },
  'TitleScene.about': ['shattered', 'scenes.titlescene.about'],
  'TitleScene.settings': ['shattered', 'scenes.titlescene.settings'],
} satisfies TranslationSources<typeof en>;
