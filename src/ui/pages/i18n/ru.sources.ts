// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'AboutScene.title': ['shattered', 'scenes.titlescene.about'],
  'AboutScene.text': { own: '自译，未经母语者审校' },
  'AboutScene.portedFrom': { own: '自译，未经母语者审校' },
  'AboutScene.edition': { own: '自译，未经母语者审校' },
  'AboutScene.translations': { own: '自译，未经母语者审校' },
  'AmuletScene.amulet': ['shattered', 'items.amulet.name'],
  'AmuletScene.text': { own: '原译文不能直接用；自译，未经母语者审校' },
  'AmuletScene.exit': ['shattered', 'scenes.amuletscene.exit'],
  'AmuletScene.stay': { own: '原译文不能直接用；自译，未经母语者审校' },
  'BadgesScene.title': {
    from: ['shattered', 'windows.wndjournal$badgestab.title_main_menu'],
    edits: [['Ваши', 'Твои']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'BadgesScene.locked': { own: '自译，未经母语者审校' },
  'ExitButton.back': ['shattered', 'windows.wndkeybindings.back'],
  'InterlevelScene.descending': {
    from: ['shattered', 'scenes.interlevelscene$mode.descend'],
    edits: [['Вы спускаетесь', 'Ты спускаешься']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'InterlevelScene.ascending': {
    from: ['shattered', 'scenes.interlevelscene$mode.ascend'],
    edits: [['Вы поднимаетесь вверх', 'Ты поднимаешься наверх']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'InterlevelScene.loading': ['shattered', 'scenes.interlevelscene$mode.continue'],
  'InterlevelScene.resurrecting': {
    from: ['shattered', 'scenes.interlevelscene$mode.resurrect'],
    edits: [['Идет', 'Идёт']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'InterlevelScene.returning': {
    from: ['shattered', 'scenes.interlevelscene$mode.return'],
    edits: [['Идет', 'Идёт']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'InterlevelScene.falling': {
    from: ['shattered', 'scenes.interlevelscene$mode.fall'],
    edits: [['Вы упали', 'Ты падаешь']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'InterlevelScene.fileNotFound': ['remixed', 'InterLevelScene_FileNotFound'],
  'InterlevelScene.error': ['remixed', 'InterLevelScene_ErrorGeneric'],
  'RankingsScene.title': ['remixed', 'RankingsScene_Title'],
  'RankingsScene.noGames': ['shattered', 'scenes.rankingsscene.no_games'],
  'RankingsScene.total': {
    from: ['shattered', 'scenes.rankingsscene.total'],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'RankingsScene.noInfo': ['shattered', 'scenes.rankingsscene.no_info'],
  'RankingsScene.unreadable': { own: '自译，未经母语者审校' },
  'StartScene.selectHero': { own: '自译，未经母语者审校' },
  'StartScene.challenges': ['shattered', 'scenes.heroselectscene.randomize_chals_title'],
  'StartScene.unlock': { own: '自译，未经母语者审校' },
  'StartScene.load': ['remixed', 'StartScene_Load'],
  'StartScene.newGame': ['shattered', 'scenes.startscene.new'],
  'StartScene.erase': { from: ['remixed', 'StartScene_Erase'], edits: [], reason: '换行改成空格' },
  'StartScene.depthLevel': { own: '自译，未经母语者审校' },
  'StartScene.really': {
    from: ['remixed', 'StartScene_Really'],
    edits: [['Вы точно хотите', 'Точно']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'StartScene.warning': ['remixed', 'StartScene_Warning'],
  'StartScene.yes': ['remixed', 'StartScene_Yes'],
  'StartScene.no': ['remixed', 'StartScene_No'],
  'StartScene.winTheGame': {
    from: ['remixed', 'StartScene_WinGame'],
    edits: [['"Испытания", пройдите', '«Испытания», пройди']],
    reason:
      '改自 remixed:StartScene_WinGame：只整理了文件里转义的引号或多余的空格；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'StartScene.damagedSave': { own: '自译，未经母语者审校' },
  'SurfaceScene.pet': { own: '自译，未经母语者审校' },
  'SurfaceScene.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'TitleScene.name': { own: '自译，未经母语者审校' },
  'TitleScene.play': ['shattered', 'scenes.titlescene.play'],
  'TitleScene.rankings': ['shattered', 'scenes.rankingsscene.title'],
  'TitleScene.badges': ['shattered', 'windows.wndjournal$badgestab.title'],
  'TitleScene.about': ['shattered', 'scenes.titlescene.about'],
  'TitleScene.settings': ['shattered', 'scenes.titlescene.settings'],
  'TitleScene.exit': ['shattered', 'windows.wndgame.exit'],
  'TitleScene.stay': { own: '自译，未经母语者审校' },
  'TitleScene.leaveAnyway': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
