// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Language.label': {
    own: '自译，未经母语者审校',
  },
  'Language.saveFailed': {
    own: '自译，未经母语者审校',
  },
  'Language.cancel': {
    own: '自译，未经母语者审校',
  },
  'Language.keep': {
    own: '自译，未经母语者审校',
  },
  'Language.reload': {
    own: '自译，未经母语者审校',
  },
  'Language.unreviewed': {
    own: '自译，未经母语者审校',
  },
  'WndItem.durability': ['shattered', 'windows.wndupgrade.durability'],
  'WndHero.catalogus': {
    own: '自译，未经母语者审校',
  },
  'WndHero.hero': {
    own: '自译，未经母语者审校',
  },
  'WndHero.stats': ['shattered', 'windows.wndhero.stats'],
  'WndHero.buffs': ['shattered', 'windows.wndhero.buffs'],
  'WndHero.journal': ['shattered', 'scenes.journalscene.title'],
  'WndHero.strength': ['shattered', 'journal.document.adventurers_guide.strength.title'],
  'WndHero.health': {
    own: '自译，未经母语者审校',
  },
  'WndHero.experience': ['shattered', 'windows.wndgameinprogress.exp'],
  'WndHero.goldCollected': ['shattered', 'windows.wndgameinprogress.gold'],
  'WndHero.maximumDepth': {
    own: '自译，未经母语者审校',
  },
  'WndCatalogus.title': {
    own: '自译，未经母语者审校',
  },
  'WndCatalogus.potions': {
    own: '自译，未经母语者审校',
  },
  'WndCatalogus.scrolls': {
    own: '自译，未经母语者审校',
  },
  'BadgesList.title': ['shattered', 'windows.wndjournal$badgestab.title'],
  'WndBag.bags': {
    own: '自译，未经母语者审校',
  },
  'WndBag.backpack': {
    own: '自译，未经母语者审校',
  },
  'WndBag.noWeapon': {
    own: '自译，未经母语者审校',
  },
  'WndBag.noArmor': {
    own: '自译，未经母语者审校',
  },
  'WndBag.noRing': {
    own: '自译，未经母语者审校',
  },
  'WndBlacksmith.name': {
    own: '自译，未经母语者审校',
  },
  'WndBlacksmith.prompt': {
    from: ['remixed', 'WndBlacksmith_Prompt'],
    edits: [
      ['oto ', 'oto, '],
      ['Mogę przekuć ', 'przekuję '],
      ['znacznie ', ''],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'WndBlacksmith.select': ['remixed', 'WndBlacksmith_Select'],
  'WndBlacksmith.firstItem': {
    own: '自译，未经母语者审校',
  },
  'WndBlacksmith.secondItem': {
    own: '自译，未经母语者审校',
  },
  'WndBlacksmith.reforge': ['shattered', 'windows.wndblacksmith$wndreforge.reforge'],
  'WndChallenges.title': ['shattered', 'windows.wndchallenges.title'],
  'WndClass.mastery': {
    own: '自译，未经母语者审校',
  },
  'WndError.title': ['shattered', 'windows.wnderror.title'],
  'WndGame.menuLabel': ['shattered', 'windows.wndkeybindings.menu'],
  'WndGame.settings': ['shattered', 'windows.wndgame.settings'],
  'WndGame.challenges': ['shattered', 'windows.wndgame.challenges'],
  'WndGame.start': {
    from: ['shattered', 'windows.wndgame.start'],
    edits: [['Nową Grę', 'nową grę']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'WndGame.rankings': {
    own: '自译，未经母语者审校',
  },
  'WndGame.mainMenu': {
    own: '自译，未经母语者审校',
  },
  'WndGame.return': {
    from: ['shattered', 'windows.wndgame.return'],
    edits: [['Gry', 'gry']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'WndJournal.title': ['shattered', 'scenes.journalscene.title'],
  'WndStory.label': {
    own: '自译，未经母语者审校',
  },
  'WndRanking.label': {
    own: '自译，未经母语者审校',
  },
  'WndRanking.stats': {
    own: '上游的写法在排行榜窗口的标签上放不下，换了短的说法；自译，未经母语者审校',
  },
  'WndRanking.items': {
    own: '上游的写法在排行榜窗口的标签上放不下，换了短的说法；自译，未经母语者审校',
  },
  'WndRanking.badges': ['shattered', 'windows.wndranking.badges'],
  'WndRanking.levelTitle': {
    own: '自译，未经母语者审校',
  },
  'WndRanking.challenges': ['shattered', 'windows.wndchallenges.title'],
  'WndRanking.strength': ['shattered', 'journal.document.adventurers_guide.strength.title'],
  'WndRanking.health': {
    own: '自译，未经母语者审校',
  },
  'WndRanking.gameDuration': ['shattered', 'windows.wndranking$statstab.duration'],
  'WndRanking.maximumDepth': {
    own: '自译，未经母语者审校',
  },
  'WndRanking.mobsKilled': ['shattered', 'windows.wndranking$statstab.enemies'],
  'WndRanking.goldCollected': ['shattered', 'windows.wndgameinprogress.gold'],
  'WndRanking.foodEaten': ['shattered', 'windows.wndranking$statstab.food'],
  'WndRanking.potionsCooked': {
    from: ['remixed', 'WndRanking_StaAlchemy'],
    edits: [['Eliksiry', 'mikstury']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'WndRanking.ankhsUsed': {
    own: '自译，未经母语者审校',
  },
  'WndRanking.error': ['shattered', 'windows.wndranking.error'],
  'WndSettings.label': ['shattered', 'scenes.titlescene.settings'],
  'WndSettings.zoomOut': {
    own: '自译，未经母语者审校',
  },
  'WndSettings.defaultZoom': ['remixed', 'WndSettings_ZoomDef'],
  'WndSettings.zoomIn': {
    own: '自译，未经母语者审校',
  },
  'WndSettings.scaleUp': {
    own: '自译，未经母语者审校',
  },
  'WndSettings.immersive': {
    from: ['remixed', 'WndSettings_Immersive'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'WndSettings.brightness': ['shattered', 'windows.wndsettings$displaytab.brightness'],
  'WndSettings.quickslot': {
    own: '自译，未经母语者审校',
  },
  'WndSettings.music': ['remixed', 'WndSettings_Music'],
  'WndSettings.sound': ['remixed', 'WndSettings_Sound'],
  'WndSettings.agent': { own: '自译，未经母语者审校' },
  'WndLicenses.originalGame': { own: '自译，未经母语者审校' },
  'WndLicenses.translations': { own: '自译，未经母语者审校' },
  'WndLicenses.languageIcon': { own: '自译，未经母语者审校' },
  'WndLicenses.fonts': { own: '自译，未经母语者审校' },
  'WndLicenses.libraries': { own: '自译，未经母语者审校' },
  'WndLicenses.fullRecord': { own: '自译，未经母语者审校' },
  'WndLicenses.loading': { own: '自译，未经母语者审校' },
  'WndLicenses.loadFailed': { own: '自译，未经母语者审校' },
  'WndLicenses.openFile': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
