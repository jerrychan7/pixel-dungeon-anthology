// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Language.unreviewed': { own: '自译，未经母语者审校' },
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
  'WndItem.durability': {
    own: '自译，未经母语者审校',
  },
  'WndHero.catalogus': {
    own: '自译，未经母语者审校',
  },
  'WndHero.hero': {
    own: '自译，未经母语者审校',
  },
  'WndHero.stats': ['shattered', 'windows.wndhero.stats'],
  'WndHero.buffs': ['shattered', 'scenes.changesscene.buffs'],
  'WndHero.journal': ['shattered', 'scenes.journalscene.title'],
  'WndHero.strength': ['shattered', 'journal.document.adventurers_guide.strength.title'],
  'WndHero.health': ['shattered', 'windows.wndgameinprogress.health'],
  'WndHero.experience': ['shattered', 'windows.wndgameinprogress.exp'],
  'WndHero.goldCollected': {
    from: ['shattered', 'windows.wndgameinprogress.gold'],
    edits: [['C', 'c']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WndHero.maximumDepth': ['shattered', 'windows.wndgameinprogress.depth'],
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
  'WndBag.backpack': ['shattered', 'items.bags.bag.name'],
  'WndBag.noWeapon': {
    own: '自译，未经母语者审校',
  },
  'WndBag.noArmor': {
    own: '自译，未经母语者审校',
  },
  'WndBag.noRing': {
    own: '自译，未经母语者审校',
  },
  'WndBlacksmith.name': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'WndBlacksmith.prompt': {
    from: ['remixed', 'WndBlacksmith_Prompt'],
    edits: [[" : je peux te reforger 2 objets et t'", ' : je peux reforger 2 objets et vous ']],
    reason:
      '改自 remixed:WndBlacksmith_Prompt：只整理了文件里转义的引号或多余的空格；按评审意见订正拼写、标点、语法和误译',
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
  'WndClass.mastery': ['shattered', 'windows.wndclass.mastery'],
  'WndError.title': ['shattered', 'windows.wnderror.title'],
  'WndGame.menuLabel': ['shattered', 'windows.wndkeybindings.menu'],
  'WndGame.settings': ['shattered', 'windows.wndgame.settings'],
  'WndGame.challenges': ['shattered', 'windows.wndgame.challenges'],
  'WndGame.start': {
    from: ['shattered', 'windows.wndgame.start'],
    edits: [['Commencer une P', 'Nouvelle p']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WndGame.rankings': ['shattered', 'windows.wndgame.rankings'],
  'WndGame.mainMenu': ['shattered', 'windows.wndgame.menu'],
  'WndGame.return': ['shattered', 'windows.wndgame.return'],
  'WndJournal.title': ['shattered', 'scenes.journalscene.title'],
  'WndStory.label': {
    own: '自译，未经母语者审校',
  },
  'WndRanking.label': {
    own: '自译，未经母语者审校',
  },
  'WndRanking.stats': ['shattered', 'windows.wndranking.stats'],
  'WndRanking.items': ['shattered', 'windows.wndranking.items'],
  'WndRanking.badges': ['shattered', 'windows.wndjournal$badgestab.title'],
  'WndRanking.levelTitle': ['remixed', 'WndRanking_StaTitle'],
  'WndRanking.challenges': ['shattered', 'windows.wndranking$statstab.challenges'],
  'WndRanking.strength': ['shattered', 'journal.document.adventurers_guide.strength.title'],
  'WndRanking.health': ['shattered', 'windows.wndgameinprogress.health'],
  'WndRanking.gameDuration': ['shattered', 'windows.wndranking$statstab.duration'],
  'WndRanking.maximumDepth': ['shattered', 'windows.wndgameinprogress.depth'],
  'WndRanking.mobsKilled': ['shattered', 'windows.wndranking$statstab.enemies'],
  'WndRanking.goldCollected': {
    from: ['shattered', 'windows.wndgameinprogress.gold'],
    edits: [['C', 'c']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WndRanking.foodEaten': ['shattered', 'windows.wndranking$statstab.food'],
  'WndRanking.potionsCooked': ['remixed', 'WndRanking_StaAlchemy'],
  'WndRanking.ankhsUsed': ['remixed', 'WndRanking_StaAnkhs'],
  'WndRanking.error': ['shattered', 'windows.wndranking.error'],
  'WndSettings.label': ['shattered', 'scenes.titlescene.settings'],
  'WndSettings.zoomOut': {
    own: '自译，未经母语者审校',
  },
  'WndSettings.defaultZoom': ['remixed', 'WndSettings_ZoomDef'],
  'WndSettings.zoomIn': {
    own: '自译，未经母语者审校',
  },
  'WndSettings.scaleUp': ['remixed', 'WndSettings_ScaleUp'],
  'WndSettings.immersive': ['remixed', 'WndSettings_Immersive'],
  'WndSettings.brightness': ['shattered', 'windows.wndsettings$displaytab.brightness'],
  'WndSettings.quickslot': ['remixed', 'WndSettings_SecondQuickslot'],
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
