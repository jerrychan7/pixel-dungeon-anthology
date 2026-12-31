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
  'WndHero.buffs': ['shattered', 'windows.wndhero.buffs'],
  'WndHero.journal': ['shattered', 'scenes.journalscene.title'],
  'WndHero.strength': {
    own: '自译，未经母语者审校',
  },
  'WndHero.health': ['shattered', 'windows.wndgameinprogress.health'],
  'WndHero.experience': ['shattered', 'windows.wndgameinprogress.exp'],
  'WndHero.goldCollected': ['shattered', 'windows.wndgameinprogress.gold'],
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
  'WndBlacksmith.name': ['remixed', 'Journal_Troll'],
  'WndBlacksmith.prompt': {
    from: ['remixed', 'WndBlacksmith_Prompt'],
    edits: [
      [
        'K, ein Deal ist ein Deal, das kann ich für dich tun: Ich kann dir aus 2 gleichen Gegenständen einen besserer Qualität schmied',
        'k, abgemacht ist abgemacht. Das kann ich für dich tun: Ich kann 2 Gegenstände umschmieden und daraus einen von besserer Qualität mach',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WndBlacksmith.select': {
    from: ['remixed', 'WndBlacksmith_Select'],
    edits: [['neu ', 'Um']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WndBlacksmith.firstItem': {
    own: '自译，未经母语者审校',
  },
  'WndBlacksmith.secondItem': {
    own: '自译，未经母语者审校',
  },
  'WndBlacksmith.reforge': {
    from: ['shattered', 'windows.wndblacksmith$wndreforge.reforge'],
    edits: [['Gegenstände erneuer', 'Umschmiede']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WndChallenges.title': ['shattered', 'windows.wndchallenges.title'],
  'WndClass.mastery': ['shattered', 'windows.wndclass.mastery'],
  'WndError.title': ['shattered', 'windows.wnderror.title'],
  'WndGame.menuLabel': ['shattered', 'windows.wndkeybindings.menu'],
  'WndGame.settings': ['shattered', 'windows.wndgame.settings'],
  'WndGame.challenges': ['shattered', 'windows.wndgame.challenges'],
  'WndGame.start': ['shattered', 'windows.wndgame.start'],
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
  'WndRanking.badges': ['shattered', 'windows.wndranking.badges'],
  'WndRanking.levelTitle': ['shattered', 'windows.wndgameinprogress.title'],
  'WndRanking.challenges': ['shattered', 'windows.wndranking$statstab.challenges'],
  'WndRanking.strength': {
    own: '自译，未经母语者审校',
  },
  'WndRanking.health': ['shattered', 'windows.wndgameinprogress.health'],
  'WndRanking.gameDuration': ['shattered', 'windows.wndranking$statstab.duration'],
  'WndRanking.maximumDepth': ['shattered', 'windows.wndgameinprogress.depth'],
  'WndRanking.mobsKilled': ['shattered', 'windows.wndranking$statstab.enemies'],
  'WndRanking.goldCollected': ['shattered', 'windows.wndgameinprogress.gold'],
  'WndRanking.foodEaten': ['shattered', 'windows.wndranking$statstab.food'],
  'WndRanking.potionsCooked': ['remixed', 'WndRanking_StaAlchemy'],
  'WndRanking.ankhsUsed': {
    from: ['remixed', 'WndRanking_StaAnkhs'],
    edits: [['k', 'c']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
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
