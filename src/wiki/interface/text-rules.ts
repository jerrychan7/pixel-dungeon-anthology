// 本目录词条里讲规则的句子依据哪些规则文件（从 src/ 起的路径），以及这些文件的内容摘要。文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import type { RuleGroup } from '../core/draft-format';

export const textRules: readonly RuleGroup[] = [
  {
    files: ['ui/hud/StatusPane.tsx', 'ui/hud/hud-data.ts'],
    digest: '49290859008c',
    keys: ['part.hero'],
  },
  {
    files: ['ui/hud/Compass.tsx', 'ui/hud/hud-data.ts', 'logic/queries/hud.ts'],
    digest: 'a18f6d053e42',
    keys: ['part.compass'],
  },
  {
    files: ['ui/hud/StatusPane.tsx'],
    digest: 'f9297c6088eb',
    keys: [
      'part.level',
      'part.experience',
      'part.health',
      'part.depth',
      'how.menuButton',
      'how.clickMenuButton',
    ],
  },
  {
    files: ['ui/hud/BuffIndicator.tsx', 'ui/windows/WndHero.tsx'],
    digest: '4b32f8d30cc5',
    keys: ['part.statusIcons'],
  },
  {
    files: ['logic/queries/hud.ts'],
    digest: '35d39ad57af7',
    keys: ['part.keys'],
  },
  {
    files: ['ui/windows/WndGame.tsx', 'ui/hud/StatusPane.tsx'],
    digest: '3ef840fc7d76',
    keys: ['part.menu'],
  },
  {
    files: ['ui/hud/DangerIndicator.tsx', 'ui/hud/hud-state.ts', 'logic/actors/hero/Hero.ts'],
    digest: 'f70ff16a96c1',
    keys: ['part.enemies'],
  },
  {
    files: ['ui/hud/LootIndicator.tsx', 'ui/hud/hud-state.ts', 'logic/queries/hud.ts'],
    digest: '2161abc8e5e6',
    keys: ['part.pickup'],
  },
  {
    files: ['ui/hud/ResumeButton.tsx', 'logic/actors/hero/Hero.ts', 'logic/queries/hud.ts'],
    digest: '9b0234a688de',
    keys: ['part.resume'],
  },
  {
    files: ['ui/hud/AttackIndicator.tsx', 'ui/hud/hud-data.ts', 'ui/hud/hud-state.ts'],
    digest: '1c4b67c652c4',
    keys: ['part.attack'],
  },
  {
    files: ['ui/hud/GameLog.tsx', 'ui/hud/log-lines.ts'],
    digest: 'd87cc1356b2f',
    keys: ['part.messages'],
  },
  {
    files: ['ui/hud/Toolbar.tsx', 'logic/actors/hero/Hero.ts'],
    digest: '11aa53af2730',
    keys: ['part.wait'],
  },
  {
    files: ['ui/hud/Toolbar.tsx', 'logic/actors/hero/HeroSearch.ts'],
    digest: 'ea143dd36865',
    keys: ['part.search'],
  },
  {
    files: ['ui/hud/Toolbar.tsx', 'ui/cell-selection.ts', 'logic/queries/describe-cell.ts'],
    digest: '32cbf6ea9770',
    keys: ['part.examine'],
  },
  {
    files: ['ui/hud/Toolbar.tsx'],
    digest: '6956cad30d9e',
    keys: ['part.backpack', 'how.bagButton', 'how.clickBagButton', 'no.tooltips'],
  },
  {
    files: ['logic/QuickSlot.ts', 'ui/windows/WndSettings.tsx'],
    digest: '1ec9b9e000db',
    keys: ['part.secondQuickslot'],
  },
  {
    files: ['ui/hud/QuickSlot.tsx', 'logic/items/bag-mode.ts', 'logic/GameInput.ts'],
    digest: '225660d5a294',
    keys: ['part.quickslot'],
  },
  {
    files: ['ui/hud/BusyIndicator.tsx', 'ui/hud/hud-data.ts'],
    digest: 'e58f71b9857d',
    keys: ['part.busy'],
  },
  {
    files: ['ui/hud/Toast.tsx', 'ui/cell-selection.ts'],
    digest: '54d817384f29',
    keys: ['part.prompt'],
  },
  {
    files: ['ui/hud/GoldIndicator.tsx', 'ui/hud/PickedUpItem.tsx'],
    digest: '90670f3c25c1',
    keys: ['part.gold'],
  },
  {
    files: [
      'ui/hud/Banner.tsx',
      'ui/hud/BadgeBanner.tsx',
      'ui/hud/Hud.tsx',
      'ui/BottomNotices.tsx',
    ],
    digest: '490ee5e0dd14',
    keys: ['part.banners'],
  },
  {
    files: ['render/sprites/MobSprite.ts', 'render/sprites/HeroSprite.ts'],
    digest: '48738688f567',
    keys: ['mark.asleep'],
  },
  {
    files: ['logic/actors/mobs/Mob.ts'],
    digest: 'f55532e0aeee',
    keys: ['mark.alert'],
  },
  {
    files: ['render/HealthIndicator.ts', 'ui/hud/hud-state.ts'],
    digest: 'e6af67afe9da',
    keys: ['mark.targetHealth'],
  },
  {
    files: ['logic/QuickSlot.ts', 'render/scenes/GameScene.ts'],
    digest: 'bd07e96f98b1',
    keys: ['mark.crosshair'],
  },
  {
    files: ['render/effects/CheckedCell.ts'],
    digest: '7ac5420a63c3',
    keys: ['mark.searched'],
  },
  {
    files: ['render/FogOfWar.ts'],
    digest: 'eb4500ced745',
    keys: ['mark.fog'],
  },
  {
    files: ['logic/actors/mobs/AiState.ts', 'logic/queries/describe-cell.ts'],
    digest: 'bb653e59bfb8',
    keys: ['mark.noLost'],
  },
  {
    files: ['logic/actors/Char.ts', 'logic/actors/hero/HeroSearch.ts', 'logic/actors/hero/Hero.ts'],
    digest: 'f9cd389b5b16',
    keys: ['floating.default'],
  },
  {
    files: ['content/interface-values.ts'],
    digest: '7de9bab70de8',
    keys: ['floating.positive'],
  },
  {
    files: ['logic/actors/Char.ts', 'content/interface-values.ts'],
    digest: 'b2284adcd64d',
    keys: ['floating.neutral'],
  },
  {
    files: ['logic/actors/Char.ts'],
    digest: '168acf9659e9',
    keys: ['floating.warning', 'floating.negative'],
  },
  {
    files: ['logic/GLog.ts', 'ui/hud/hud.css'],
    digest: 'f3f940c0ea5b',
    keys: ['log.info', 'log.positive', 'log.warning', 'log.negative', 'log.highlight'],
  },
  {
    files: ['logic/actors/hero/HeroActions.ts'],
    digest: 'c796bcedcde5',
    keys: ['tap.intro', 'tap.pot', 'tap.char', 'tap.heap', 'tap.door', 'tap.stairs'],
  },
  {
    files: ['logic/actors/hero/HeroActions.ts', 'logic/actors/hero/Hero.ts'],
    digest: '5ee5fcf803cd',
    keys: ['tap.else'],
  },
  {
    files: ['logic/GameInput.ts'],
    digest: '0d6dc1f5c6cb',
    keys: ['tap.busy', 'how.tapAnywhere', 'how.clickAnywhere'],
  },
  {
    files: ['render/scenes/CellSelector.ts'],
    digest: 'c18b1a6f4196',
    keys: ['how.tapCell', 'how.clickCell', 'how.dragFinger', 'how.dragMouse', 'how.pinch'],
  },
  {
    files: ['ui/game-session.ts', 'platform/browser-input.ts'],
    digest: 'de919ddc7d69',
    keys: ['how.noKeys'],
  },
  {
    files: ['ui/windows/WndSettings.tsx'],
    digest: '76e40c4a3d92',
    keys: [
      'how.zoomButtons',
      'set.zoomOut',
      'set.defaultZoom',
      'set.zoomIn',
      'set.scaleUp',
      'set.immersive',
      'set.music',
      'set.sound',
      'set.brightness',
      'set.quickslot',
      'set.language',
    ],
  },
  {
    files: ['content/interface-values.ts', 'ui/widgets/long-press.ts'],
    digest: 'e2a6bf5ad91d',
    keys: ['how.holdFinger'],
  },
  {
    files: ['content/interface-values.ts', 'ui/widgets/press-handlers.ts'],
    digest: '01eb84c3f8ee',
    keys: ['how.holdMouse'],
  },
  {
    files: ['ui/widgets/key-action.ts'],
    digest: '7255a2fb6363',
    keys: ['how.shiftEnter'],
  },
  {
    files: ['platform/browser-input.ts', 'ui/game-session.ts'],
    digest: 'de919ddc7d69',
    keys: ['how.esc', 'how.menuKey', 'no.keys'],
  },
  {
    files: ['ui/windows/WindowHost.tsx'],
    digest: 'be8b273fc92f',
    keys: ['how.tapOutside', 'how.clickOutside'],
  },
  {
    files: ['ui/game-session.ts', 'ui/cell-selection.ts'],
    digest: 'dce30c0a0b02',
    keys: ['how.escMenu'],
  },
  {
    files: ['ui/widgets/tab-keys.ts'],
    digest: '9492152dd93e',
    keys: ['how.tab'],
  },
  {
    files: ['platform/browser-input.ts', 'ui/back-gesture.ts'],
    digest: 'f9fafd27f134',
    keys: ['android'],
  },
  {
    files: ['logic/actors/hero/HeroDeath.ts', 'logic/items/scrolls/InventoryScroll.ts'],
    digest: '2989fd402c5c',
    keys: ['closableWhere'],
  },
  {
    files: ['ui/hud/Toolbar.tsx', 'ui/hud/QuickSlot.tsx', 'ui/windows/WndBag.tsx'],
    digest: '7475edcb1321',
    keys: ['longPressWhere'],
  },
  {
    files: ['logic/QuickSlot.ts', 'ui/hud/QuickSlot.tsx'],
    digest: 'dab2034ec427',
    keys: ['aiming.first'],
  },
  {
    files: ['logic/GameInput.ts', 'logic/QuickSlot.ts'],
    digest: 'a9760a45bc9a',
    keys: ['aiming.second'],
  },
  {
    files: ['logic/QuickSlot.ts'],
    digest: 'b6c463fadd1f',
    keys: ['aiming.which'],
  },
  {
    files: ['ui/cell-selection.ts', 'ui/hud/Toast.tsx'],
    digest: '54d817384f29',
    keys: ['aiming.cancel'],
  },
  {
    files: ['logic/actors/hero/Hero.ts', 'logic/GameInput.ts'],
    digest: '2331417fc6d6',
    keys: ['stopping.text'],
  },
  {
    files: ['logic/actors/hero/Hero.ts', 'render/sprites/HeroSprite.ts'],
    digest: '2fc1426eaccf',
    keys: ['stopping.rest'],
  },
  {
    files: ['ui/game-session.ts', 'ui/info-windows.ts'],
    digest: '16808f055556',
    keys: ['stopping.windows'],
  },
  {
    files: ['render/scenes/CellSelector.ts', 'ui/windows/WndSettings.tsx'],
    digest: '12d1f8c448f7',
    keys: ['camera.text'],
  },
  {
    files: ['render/HealthIndicator.ts', 'ui/hud/Hud.tsx'],
    digest: 'cdd18cb7b981',
    keys: ['no.bossBar'],
  },
  {
    files: ['ui/hud/BuffIndicator.tsx'],
    digest: 'acac11b9b997',
    keys: ['no.turns'],
  },
  {
    files: ['ui/hud/Hud.tsx'],
    digest: 'f0fcaf1c1ef5',
    keys: ['no.minimap'],
  },
  {
    files: ['ui/hud/GameLog.tsx'],
    digest: '1ea2b63a34b4',
    keys: ['no.scrollback'],
  },
  {
    files: ['ui/windows/bag-layout.ts', 'ui/windows/WndBag.tsx'],
    digest: 'ea3c035ea0fc',
    keys: ['bag.text'],
  },
  {
    files: ['ui/game-session.ts', 'logic/items/bag-mode.ts'],
    digest: 'c63f1c29ccda',
    keys: ['bag.hold'],
  },
  {
    files: [
      'logic/queries/item-view.ts',
      'logic/items/wands/Wand.ts',
      'logic/items/keys/Key.ts',
      'logic/items/DewVial.ts',
    ],
    digest: '6a440f2b010a',
    keys: ['slot.quantity'],
  },
  {
    files: ['logic/queries/item-view.ts'],
    digest: 'fb67d3760438',
    keys: ['slot.strength', 'slot.level'],
  },
  {
    files: ['ui/widgets/ItemSlot.tsx', 'logic/queries/item-view.ts'],
    digest: 'e4ab5a968f34',
    keys: ['slot.durability'],
  },
  {
    files: ['ui/widgets/widgets.css'],
    digest: 'c8452dc0ab61',
    keys: ['slot.equipped'],
  },
  {
    files: ['ui/widgets/widgets.css', 'logic/queries/item-view.ts'],
    digest: '26c7225553f4',
    keys: ['slot.unidentified', 'slot.cursed'],
  },
  {
    files: ['ui/widgets/widgets.css', 'ui/windows/WndBag.tsx'],
    digest: '0922d7ab90c4',
    keys: ['slot.faded'],
  },
  {
    files: ['ui/windows/WndItem.tsx'],
    digest: '287f3f518a29',
    keys: ['item.text'],
  },
  {
    files: ['ui/windows/WndHero.tsx', 'ui/windows/info-layout.ts'],
    digest: '29731f65aeba',
    keys: ['hero.text'],
  },
  {
    files: ['ui/windows/WndCatalogus.tsx', 'logic/queries/windows.ts'],
    digest: '0bf78762fad7',
    keys: ['catalogue.text'],
  },
  {
    files: ['ui/info-windows.ts'],
    digest: 'b1b0575d6004',
    keys: ['catalogue.busy'],
  },
  {
    files: ['ui/windows/WndJournal.tsx', 'logic/Journal.ts'],
    digest: 'e850f751a492',
    keys: ['journal.text'],
  },
  {
    files: ['logic/queries/describe-cell.ts', 'ui/info-windows.ts', 'ui/windows/WndInfoMob.tsx'],
    digest: '07d348100978',
    keys: ['examine.text'],
  },
  {
    files: ['ui/widgets/IconTitle.tsx', 'ui/widgets/WikiLink.tsx', 'logic/queries/subject.ts'],
    digest: 'e41c7d9fe9b6',
    keys: ['wikiLink.text'],
  },
  {
    files: ['logic/queries/subject.ts', 'logic/queries/describe-cell.ts'],
    digest: '6d7a181c6f2a',
    keys: ['wikiLink.unknown'],
  },
  {
    files: ['ui/windows/WndGame.tsx'],
    digest: '8948b97b2c05',
    keys: ['menu.settings', 'menu.challenges', 'menu.start', 'menu.rankings', 'menu.return'],
  },
  {
    files: ['ui/windows/WndGame.tsx', 'ui/widgets/WikiLink.tsx'],
    digest: 'b014dca6b98a',
    keys: ['menu.wiki'],
  },
  {
    files: ['ui/windows/WndGame.tsx', 'ui/game-session.ts'],
    digest: '9056b202d4a1',
    keys: ['menu.mainMenu'],
  },
  {
    files: ['ui/pages/TitleScene.tsx', 'ui/pages/TitleExit.tsx'],
    digest: '2434df6af37c',
    keys: ['title.text'],
  },
  {
    files: ['ui/pages/StartScene.tsx', 'ui/pages/start-state.ts', 'ui/pages/IntroScene.tsx'],
    digest: 'e4b4ab974c6d',
    keys: ['choose.text'],
  },
  {
    files: ['ui/pages/RankingsScene.tsx', 'ui/windows/WndRanking.tsx', 'logic/Rankings.ts'],
    digest: 'be92f9febf13',
    keys: ['rankings.text'],
  },
  {
    files: ['ui/pages/BadgesScene.tsx'],
    digest: '3cc12f5ce1e9',
    keys: ['badges.text'],
  },
  {
    files: ['ui/pages/ExitButton.tsx', 'ui/pages/page-frame.ts', 'ui/pages/TitleScene.tsx'],
    digest: '6bad5e3cb333',
    keys: ['pages.back'],
  },
];
