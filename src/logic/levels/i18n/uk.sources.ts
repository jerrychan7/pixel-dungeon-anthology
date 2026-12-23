// 每条乌克兰语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Level.hiddenPlate': {
    from: ['remixed', 'Level_HiddenPlate'],
    edits: [['натисна ', 'натискна ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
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
  'Level.signName': {
    own: '自译，未经母语者审校',
  },
  'Level.wellName': ['shattered', 'levels.level.well_name'],
  'Level.emptyWellName': ['shattered', 'levels.level.empty_well_name'],
  'Level.statueName': ['shattered', 'levels.level.statue_name'],
  'Level.toxicTrapName': {
    own: '自译，未经母语者审校',
  },
  'Level.fireTrapName': ['remixed', 'Level_TileFireTrap'],
  'Level.paralyticTrapName': ['remixed', 'Level_TileParalyticTrap'],
  'Level.poisonTrapName': {
    own: '自译，未经母语者审校',
  },
  'Level.alarmTrapName': {
    own: '自译，未经母语者审校',
  },
  'Level.lightningTrapName': {
    own: '自译，未经母语者审校',
  },
  'Level.grippingTrapName': {
    own: '自译，未经母语者审校',
  },
  'Level.summoningTrapName': {
    from: ['shattered', 'levels.traps.summoningtrap.name'],
    edits: [['пастка ', 'Пастка ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Level.inactiveTrapName': {
    own: '自译，未经母语者审校',
  },
  'Level.bookshelfName': ['shattered', 'levels.level.bookshelf_name'],
  'Level.alchemyName': ['shattered', 'levels.level.alchemy_name'],
  'Level.chasmDesc': ['shattered', 'levels.level.chasm_desc'],
  'Level.waterDesc': {
    own: '自译，未经母语者审校',
  },
  'Level.entranceDesc': ['shattered', 'levels.level.entrance_desc'],
  'Level.exitDesc': ['shattered', 'levels.level.exit_desc'],
  'Level.embersDesc': ['shattered', 'levels.level.embers_desc'],
  'Level.highGrassDesc': ['shattered', 'levels.level.high_grass_desc'],
  'Level.lockedDoorDesc': {
    from: ['shattered', 'levels.level.locked_door_desc'],
    edits: [['вам ', '']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Level.lockedExitDesc': {
    own: '自译，未经母语者审校',
  },
  'Level.barricadeDesc': {
    own: '自译，未经母语者审校',
  },
  'Level.signDesc': {
    own: '自译，未经母语者审校',
  },
  'Level.trapDesc': {
    from: ['remixed', 'Level_TileDescTrap'],
    edits: [['пружинну ', 'натискну ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Level.inactiveTrapDesc': {
    from: ['shattered', 'levels.level.inactive_trap_desc'],
    edits: [['раз і є безпечною.', 'й більше не небезпечна.']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Level.statueDesc': ['shattered', 'levels.level.statue_desc'],
  'Level.alchemyDesc': ['remixed', 'Level_TileDescAlchemy'],
  'Level.emptyWellDesc': ['shattered', 'levels.level.empty_well_desc'],
  'SewerLevel.waterName': ['shattered', 'levels.sewerlevel.water_name'],
  'SewerLevel.emptyDecoDesc': ['shattered', 'levels.sewerlevel.empty_deco_desc'],
  'SewerLevel.bookshelfDesc': {
    own: '自译，未经母语者审校',
  },
  'SewerBossLevel.waterName': ['shattered', 'levels.sewerlevel.water_name'],
  'SewerBossLevel.emptyDecoDesc': ['shattered', 'levels.sewerlevel.empty_deco_desc'],
  'PrisonLevel.waterName': ['shattered', 'levels.prisonlevel.water_name'],
  'PrisonLevel.emptyDecoDesc': ['shattered', 'levels.prisonlevel.empty_deco_desc'],
  'PrisonLevel.bookshelfDesc': {
    from: ['shattered', 'levels.prisonlevel.bookshelf_desc'],
    edits: [
      ['рештки ', 'залишки '],
      ['Може спалити?', 'Може, згорить?'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'PrisonBossLevel.waterName': ['shattered', 'levels.prisonlevel.water_name'],
  'PrisonBossLevel.emptyDecoDesc': ['shattered', 'levels.prisonlevel.empty_deco_desc'],
  'CavesLevel.grassName': ['shattered', 'levels.caveslevel.grass_name'],
  'CavesLevel.highGrassName': ['shattered', 'levels.caveslevel.high_grass_name'],
  'CavesLevel.waterName': ['shattered', 'levels.caveslevel.water_name'],
  'CavesLevel.entranceDesc': ['shattered', 'levels.caveslevel.entrance_desc'],
  'CavesLevel.exitDesc': ['shattered', 'levels.caveslevel.exit_desc'],
  'CavesLevel.highGrassDesc': {
    own: '自译，未经母语者审校',
  },
  'CavesLevel.wallDecoDesc': ['shattered', 'levels.caveslevel.wall_deco_desc'],
  'CavesLevel.bookshelfDesc': ['shattered', 'levels.caveslevel.bookshelf_desc'],
  'CavesBossLevel.grassName': ['shattered', 'levels.caveslevel.grass_name'],
  'CavesBossLevel.highGrassName': ['shattered', 'levels.caveslevel.high_grass_name'],
  'CavesBossLevel.waterName': ['shattered', 'levels.caveslevel.water_name'],
  'CavesBossLevel.entranceDesc': ['shattered', 'levels.caveslevel.entrance_desc'],
  'CavesBossLevel.exitDesc': ['shattered', 'levels.caveslevel.exit_desc'],
  'CavesBossLevel.highGrassDesc': {
    own: '自译，未经母语者审校',
  },
  'CavesBossLevel.wallDecoDesc': ['shattered', 'levels.caveslevel.wall_deco_desc'],
  'CityLevel.waterName': ['shattered', 'levels.citylevel.water_name'],
  'CityLevel.highGrassName': {
    from: ['shattered', 'levels.citylevel.high_grass_name'],
    edits: [['квіти', 'квітучі рослини']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'CityLevel.entranceDesc': {
    own: '自译，未经母语者审校',
  },
  'CityLevel.exitDesc': {
    own: '自译，未经母语者审校',
  },
  'CityLevel.decoDesc': ['shattered', 'levels.citylevel.deco_desc'],
  'CityLevel.carpetDesc': ['remixed', 'City_TileDescEmptySP'],
  'CityLevel.statueDesc': ['shattered', 'levels.citylevel.statue_desc'],
  'CityLevel.bookshelfDesc': ['shattered', 'levels.citylevel.bookshelf_desc'],
  'CityBossLevel.waterName': ['shattered', 'levels.citylevel.water_name'],
  'CityBossLevel.highGrassName': {
    from: ['shattered', 'levels.citylevel.high_grass_name'],
    edits: [['квіти', 'квітучі рослини']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'CityBossLevel.entranceDesc': {
    own: '自译，未经母语者审校',
  },
  'CityBossLevel.exitDesc': {
    own: '自译，未经母语者审校',
  },
  'CityBossLevel.decoDesc': ['shattered', 'levels.citylevel.deco_desc'],
  'CityBossLevel.carpetDesc': ['remixed', 'City_TileDescEmptySP'],
  'CityBossLevel.statueDesc': ['shattered', 'levels.citylevel.statue_desc'],
  'CityBossLevel.bookshelfDesc': ['shattered', 'levels.citylevel.bookshelf_desc'],
  'LastShopLevel.waterName': ['shattered', 'levels.citylevel.water_name'],
  'LastShopLevel.highGrassName': {
    from: ['shattered', 'levels.citylevel.high_grass_name'],
    edits: [['квіти', 'квітучі рослини']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'LastShopLevel.entranceDesc': {
    own: '自译，未经母语者审校',
  },
  'LastShopLevel.exitDesc': {
    own: '自译，未经母语者审校',
  },
  'LastShopLevel.decoDesc': ['shattered', 'levels.citylevel.deco_desc'],
  'LastShopLevel.carpetDesc': ['remixed', 'LastShopLevel_TileDescEmptySP'],
  'HallsLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'HallsLevel.grassName': ['shattered', 'levels.hallslevel.grass_name'],
  'HallsLevel.highGrassName': ['shattered', 'levels.hallslevel.high_grass_name'],
  'HallsLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'HallsLevel.waterDesc': {
    from: ['shattered', 'levels.hallslevel.water_desc'],
    edits: [['Виглядає, як лава, ', 'Схоже на лаву, ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'HallsLevel.statueDesc': {
    own: '自译，未经母语者审校',
  },
  'HallsLevel.bookshelfDesc': ['shattered', 'levels.hallslevel.bookshelf_desc'],
  'HallsBossLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'HallsBossLevel.grassName': ['shattered', 'levels.hallslevel.grass_name'],
  'HallsBossLevel.highGrassName': ['shattered', 'levels.hallslevel.high_grass_name'],
  'HallsBossLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'HallsBossLevel.waterDesc': {
    from: ['shattered', 'levels.hallslevel.water_desc'],
    edits: [['Виглядає, як лава, ', 'Схоже на лаву, ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'HallsBossLevel.statueDesc': {
    own: '自译，未经母语者审校',
  },
  'LastLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'LastLevel.grassName': ['shattered', 'levels.hallslevel.grass_name'],
  'LastLevel.highGrassName': ['shattered', 'levels.hallslevel.high_grass_name'],
  'LastLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'LastLevel.waterDesc': {
    from: ['shattered', 'levels.hallslevel.water_desc'],
    edits: [['Виглядає, як лава, ', 'Схоже на лаву, ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'LastLevel.statueDesc': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
