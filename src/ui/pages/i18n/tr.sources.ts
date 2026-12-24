// 每条土耳其语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
    edits: [["yendor'un m", "Yendor'un M"]],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'AmuletScene.text': {
    from: ['remixed', 'AmuletScene_Txt'],
    edits: [
      [
        "ellerinde tutuyorsun, Yendor'un Tılsımı. Bu tılsımın gücüyle dünyayı ele geçirebilir veya insanlara falan barış ve refah getirebilirsin. Her neyse, hayatın sonsuza kadar değişecek ve oyun burada bitecek. Veya önemsiz bir ölümlü olarak biraz daha buralarda",
        "o ellerinde: Yendor'un Muskası. Gücüyle dünyayı ele geçirebilir, insanlara barış ve refah getirebilir ya da her neyse, onu yapabilirsin. Ne olursa olsun, hayatın sonsuza dek değişecek ve bu oyun burada bitecek. Ya da biraz daha sıradan bir ölümlü olarak",
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'AmuletScene.exit': ['shattered', 'scenes.amuletscene.exit'],
  'AmuletScene.stay': ['shattered', 'scenes.amuletscene.stay'],
  'BadgesScene.title': ['shattered', 'windows.wndjournal$badgestab.title_main_menu'],
  'BadgesScene.locked': { own: '自译，未经母语者审校' },
  'ExitButton.back': ['shattered', 'windows.wndkeybindings.back'],
  'InterlevelScene.descending': {
    from: ['shattered', 'scenes.interlevelscene$mode.descend'],
    edits: [['r', 'r...']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'InterlevelScene.ascending': {
    from: ['shattered', 'scenes.interlevelscene$mode.ascend'],
    edits: [['r', 'r...']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'InterlevelScene.loading': {
    from: ['shattered', 'scenes.interlevelscene$mode.continue'],
    edits: [['r', 'r...']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'InterlevelScene.resurrecting': {
    from: ['shattered', 'scenes.interlevelscene$mode.resurrect'],
    edits: [['sun', '...']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'InterlevelScene.returning': ['shattered', 'scenes.interlevelscene$mode.return'],
  'InterlevelScene.falling': {
    from: ['shattered', 'scenes.interlevelscene$mode.fall'],
    edits: [['!', '...']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'InterlevelScene.fileNotFound': ['remixed', 'InterLevelScene_FileNotFound'],
  'InterlevelScene.error': {
    from: ['remixed', 'InterLevelScene_ErrorGeneric'],
    edits: [['r', 'r ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RankingsScene.title': ['remixed', 'RankingsScene_Title'],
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
  'StartScene.erase': ['remixed', 'StartScene_Erase'],
  'StartScene.depthLevel': { own: '自译，未经母语者审校' },
  'StartScene.really': {
    from: ['remixed', 'StartScene_Really'],
    edits: [
      [
        'Yeni oyun başlatmak istediğinizden emin misiniz',
        'Gerçekten yeni oyuna başlamak istiyor musun',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'StartScene.warning': {
    from: ['remixed', 'StartScene_Warning'],
    edits: [['ilerlemeniz silinecektir', 'oyun ilerlemen silinecek']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'StartScene.yes': ['remixed', 'StartScene_Yes'],
  'StartScene.no': ['remixed', 'StartScene_No'],
  'StartScene.winTheGame': {
    from: ['remixed', 'StartScene_WinGame'],
    edits: [
      [
        'Düellolar"ı açmak için herhangi bir karakter türü ile oyunu bitir',
        'Meydan Okumalar"ı açmak için oyunu herhangi bir kahraman sınıfıyla kazan',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'StartScene.damagedSave': { own: '自译，未经母语者审校' },
  'SurfaceScene.pet': { own: '自译，未经母语者审校' },
  'SurfaceScene.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'TitleScene.name': { own: '自译，未经母语者审校' },
  'TitleScene.play': ['shattered', 'scenes.titlescene.play'],
  'TitleScene.rankings': {
    from: ['shattered', 'scenes.titlescene.rankings'],
    edits: [['lar', '']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'TitleScene.badges': ['shattered', 'windows.wndjournal$badgestab.title'],
  'TitleScene.about': ['shattered', 'scenes.titlescene.about'],
  'TitleScene.settings': ['shattered', 'scenes.titlescene.settings'],
  'TitleScene.exit': ['shattered', 'windows.wndgame.exit'],
  'TitleScene.stay': { own: '自译，未经母语者审校' },
  'TitleScene.leaveAnyway': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
