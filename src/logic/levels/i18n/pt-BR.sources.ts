// 每条巴西葡萄牙语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Level.hiddenPlate': {
    from: ['remixed', 'Level_HiddenPlate'],
    edits: [['click!', 'clique!']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Level.chasmName': ['shattered', 'levels.level.chasm_name'],
  'Level.floorName': ['shattered', 'levels.level.floor_name'],
  'Level.grassName': ['shattered', 'levels.level.grass_name'],
  'Level.waterName': ['shattered', 'levels.level.water_name'],
  'Level.wallName': ['shattered', 'levels.level.wall_name'],
  'Level.closedDoorName': ['shattered', 'levels.level.closed_door_name'],
  'Level.openDoorName': ['shattered', 'levels.level.open_door_name'],
  'Level.entranceName': ['shattered', 'levels.level.entrace_name'],
  'Level.exitName': ['shattered', 'levels.level.exit_name'],
  'Level.embersName': ['shattered', 'levels.level.embers_name'],
  'Level.lockedDoorName': ['shattered', 'levels.level.locked_door_name'],
  'Level.pedestalName': {
    own: '自译，未经母语者审校',
  },
  'Level.barricadeName': ['shattered', 'levels.level.barricade_name'],
  'Level.highGrassName': ['shattered', 'levels.level.high_grass_name'],
  'Level.lockedExitName': ['shattered', 'levels.level.locked_exit_name'],
  'Level.unlockedExitName': ['shattered', 'levels.level.unlocked_exit_name'],
  'Level.signName': ['remixed', 'Level_TileSign'],
  'Level.wellName': ['shattered', 'levels.level.well_name'],
  'Level.emptyWellName': ['shattered', 'levels.level.empty_well_name'],
  'Level.statueName': ['shattered', 'levels.level.statue_name'],
  'Level.toxicTrapName': {
    own: '按译名表（remixed:Level_TileToxicTrap），未经母语者审校',
  },
  'Level.fireTrapName': ['remixed', 'Level_TileFireTrap'],
  'Level.paralyticTrapName': {
    from: ['remixed', 'Level_TileParalyticTrap'],
    edits: [['Armadílha', 'Armadilha']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Level.poisonTrapName': {
    own: '按译名表（remixed:Level_TilePoisonTrap），未经母语者审校',
  },
  'Level.alarmTrapName': {
    own: '按译名表（remixed:Level_TileAlarmTrap），未经母语者审校',
  },
  'Level.lightningTrapName': ['remixed', 'LightningTrap_Name'],
  'Level.grippingTrapName': {
    from: ['shattered', 'levels.traps.grippingtrap.name'],
    edits: [['armadilha', 'Armadilha']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Level.summoningTrapName': {
    own: '按译名表（remixed:Level_TileSummoningTrap），未经母语者审校',
  },
  'Level.inactiveTrapName': ['shattered', 'levels.level.inactive_trap_name'],
  'Level.bookshelfName': ['shattered', 'levels.level.bookshelf_name'],
  'Level.alchemyName': ['shattered', 'levels.level.alchemy_name'],
  'Level.chasmDesc': ['shattered', 'levels.level.chasm_desc'],
  'Level.waterDesc': ['shattered', 'levels.level.water_desc'],
  'Level.entranceDesc': ['shattered', 'levels.level.entrance_desc'],
  'Level.exitDesc': ['shattered', 'levels.level.exit_desc'],
  'Level.embersDesc': ['shattered', 'levels.level.embers_desc'],
  'Level.highGrassDesc': ['shattered', 'levels.level.high_grass_desc'],
  'Level.lockedDoorDesc': ['shattered', 'levels.level.locked_door_desc'],
  'Level.lockedExitDesc': {
    from: ['shattered', 'levels.level.locked_exit_desc'],
    edits: [['ao nível inferior', 'ao andar inferior']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'Level.barricadeDesc': ['shattered', 'levels.level.barricade_desc'],
  'Level.signDesc': {
    own: '自译，未经母语者审校',
  },
  'Level.trapDesc': ['remixed', 'Level_TileDescTrap'],
  'Level.inactiveTrapDesc': ['shattered', 'levels.level.inactive_trap_desc'],
  'Level.statueDesc': ['shattered', 'levels.level.statue_desc'],
  'Level.alchemyDesc': ['remixed', 'Level_TileDescAlchemy'],
  'Level.emptyWellDesc': ['shattered', 'levels.level.empty_well_desc'],
  'SewerLevel.waterName': ['shattered', 'levels.sewerlevel.water_name'],
  'SewerLevel.emptyDecoDesc': ['shattered', 'levels.sewerlevel.empty_deco_desc'],
  'SewerLevel.bookshelfDesc': {
    from: ['shattered', 'levels.sewerlevel.bookshelf_desc'],
    edits: [['está', 'de livros está']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'SewerBossLevel.waterName': ['shattered', 'levels.sewerlevel.water_name'],
  'SewerBossLevel.emptyDecoDesc': ['shattered', 'levels.sewerlevel.empty_deco_desc'],
  'PrisonLevel.waterName': {
    from: ['shattered', 'levels.prisonlevel.water_name'],
    edits: [['fria escura', 'escura e fria']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PrisonLevel.emptyDecoDesc': ['shattered', 'levels.prisonlevel.empty_deco_desc'],
  'PrisonLevel.bookshelfDesc': ['shattered', 'levels.prisonlevel.bookshelf_desc'],
  'PrisonBossLevel.waterName': {
    from: ['shattered', 'levels.prisonlevel.water_name'],
    edits: [['fria escura', 'escura e fria']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PrisonBossLevel.emptyDecoDesc': ['shattered', 'levels.prisonlevel.empty_deco_desc'],
  'CavesLevel.grassName': {
    from: ['shattered', 'levels.caveslevel.grass_name'],
    edits: [['fluorecente', 'fluorescente']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'CavesLevel.highGrassName': {
    from: ['shattered', 'levels.caveslevel.high_grass_name'],
    edits: [['fluorecentes.', 'fluorescentes']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'CavesLevel.waterName': ['shattered', 'levels.caveslevel.water_name'],
  'CavesLevel.entranceDesc': ['shattered', 'levels.caveslevel.entrance_desc'],
  'CavesLevel.exitDesc': ['shattered', 'levels.caveslevel.exit_desc'],
  'CavesLevel.highGrassDesc': ['shattered', 'levels.caveslevel.high_grass_desc'],
  'CavesLevel.wallDecoDesc': {
    from: ['shattered', 'levels.caveslevel.wall_deco_desc'],
    edits: [['Um mineral está', 'Há um veio de algum minério']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'CavesLevel.bookshelfDesc': ['shattered', 'levels.caveslevel.bookshelf_desc'],
  'CavesBossLevel.grassName': {
    from: ['shattered', 'levels.caveslevel.grass_name'],
    edits: [['fluorecente', 'fluorescente']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'CavesBossLevel.highGrassName': {
    from: ['shattered', 'levels.caveslevel.high_grass_name'],
    edits: [['fluorecentes.', 'fluorescentes']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'CavesBossLevel.waterName': ['shattered', 'levels.caveslevel.water_name'],
  'CavesBossLevel.entranceDesc': ['shattered', 'levels.caveslevel.entrance_desc'],
  'CavesBossLevel.exitDesc': ['shattered', 'levels.caveslevel.exit_desc'],
  'CavesBossLevel.highGrassDesc': ['shattered', 'levels.caveslevel.high_grass_desc'],
  'CavesBossLevel.wallDecoDesc': {
    from: ['shattered', 'levels.caveslevel.wall_deco_desc'],
    edits: [['Um mineral está', 'Há um veio de algum minério']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'CityLevel.waterName': ['shattered', 'levels.citylevel.water_name'],
  'CityLevel.highGrassName': ['shattered', 'levels.citylevel.high_grass_name'],
  'CityLevel.entranceDesc': ['shattered', 'levels.citylevel.entrance_desc'],
  'CityLevel.exitDesc': {
    from: ['shattered', 'levels.citylevel.exit_desc'],
    edits: [['ao nível inferior', 'ao andar inferior']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'CityLevel.decoDesc': ['shattered', 'levels.citylevel.deco_desc'],
  'CityLevel.carpetDesc': ['remixed', 'City_TileDescEmptySP'],
  'CityLevel.statueDesc': ['shattered', 'levels.citylevel.statue_desc'],
  'CityLevel.bookshelfDesc': {
    from: ['shattered', 'levels.citylevel.bookshelf_desc'],
    edits: [
      ['estante.', 'estante de livros.'],
      ['estante de livros.', 'estante.'],
    ],
    reason:
      '按术语对照表统一，顺带改错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'CityBossLevel.waterName': ['shattered', 'levels.citylevel.water_name'],
  'CityBossLevel.highGrassName': ['shattered', 'levels.citylevel.high_grass_name'],
  'CityBossLevel.entranceDesc': ['shattered', 'levels.citylevel.entrance_desc'],
  'CityBossLevel.exitDesc': {
    from: ['shattered', 'levels.citylevel.exit_desc'],
    edits: [['ao nível inferior', 'ao andar inferior']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'CityBossLevel.decoDesc': ['shattered', 'levels.citylevel.deco_desc'],
  'CityBossLevel.carpetDesc': ['remixed', 'City_TileDescEmptySP'],
  'CityBossLevel.statueDesc': ['shattered', 'levels.citylevel.statue_desc'],
  'CityBossLevel.bookshelfDesc': {
    from: ['shattered', 'levels.citylevel.bookshelf_desc'],
    edits: [
      ['estante.', 'estante de livros.'],
      ['estante de livros.', 'estante.'],
    ],
    reason:
      '按术语对照表统一，顺带改错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'LastShopLevel.waterName': ['shattered', 'levels.citylevel.water_name'],
  'LastShopLevel.highGrassName': ['shattered', 'levels.citylevel.high_grass_name'],
  'LastShopLevel.entranceDesc': {
    own: '自译，未经母语者审校',
  },
  'LastShopLevel.exitDesc': {
    own: '自译，未经母语者审校',
  },
  'LastShopLevel.decoDesc': {
    own: '取自 remixed 的 LastShopLevel_TileDescDeco，去掉仓库译文首尾的空格，未经母语者审校',
  },
  'LastShopLevel.carpetDesc': {
    own: '取自 remixed 的 LastShopLevel_TileDescEmptySP，去掉仓库译文首尾的空格，未经母语者审校',
  },
  'HallsLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'HallsLevel.grassName': ['shattered', 'levels.hallslevel.grass_name'],
  'HallsLevel.highGrassName': ['shattered', 'levels.hallslevel.high_grass_name'],
  'HallsLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'HallsLevel.waterDesc': {
    from: ['shattered', 'levels.hallslevel.water_desc'],
    edits: [['frio', 'fria']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HallsLevel.statueDesc': {
    from: ['shattered', 'levels.hallslevel.statue_desc'],
    edits: [['reais de humanos. Ótimo.', 'humanoides de verdade. Impressionante.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HallsLevel.bookshelfDesc': {
    from: ['shattered', 'levels.hallslevel.bookshelf_desc'],
    edits: [
      ['estante.', 'estante de livros.'],
      ['estante de livros.', 'estante.'],
    ],
    reason:
      '按术语对照表统一，顺带改错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HallsBossLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'HallsBossLevel.grassName': ['shattered', 'levels.hallslevel.grass_name'],
  'HallsBossLevel.highGrassName': ['shattered', 'levels.hallslevel.high_grass_name'],
  'HallsBossLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'HallsBossLevel.waterDesc': {
    from: ['shattered', 'levels.hallslevel.water_desc'],
    edits: [['frio', 'fria']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HallsBossLevel.statueDesc': {
    from: ['shattered', 'levels.hallslevel.statue_desc'],
    edits: [['reais de humanos. Ótimo.', 'humanoides de verdade. Impressionante.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'LastLevel.waterName': {
    from: ['shattered', 'levels.hallslevel.water_name'],
    reason: '取自 remixed 的 LastLevel_TileWater，去掉仓库译文首尾的空格',
  },
  'LastLevel.grassName': ['shattered', 'levels.hallslevel.grass_name'],
  'LastLevel.highGrassName': ['shattered', 'levels.hallslevel.high_grass_name'],
  'LastLevel.statueName': {
    from: ['shattered', 'levels.hallslevel.statue_name'],
    reason: '取自 remixed 的 LastLevel_TileStatue，去掉仓库译文首尾的空格',
  },
  'LastLevel.waterDesc': {
    own: '取自 remixed 的 LastLevel_TileDescWater，去掉仓库译文首尾的空格，未经母语者审校',
  },
  'LastLevel.statueDesc': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
