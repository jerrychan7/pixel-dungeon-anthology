// 每条波兰语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Level.hiddenPlate': {
    own: '自译，未经母语者审校',
  },
  'Level.chasmName': {
    own: '自译，未经母语者审校',
  },
  'Level.floorName': ['shattered', 'levels.level.floor_name'],
  'Level.grassName': ['shattered', 'levels.level.grass_name'],
  'Level.waterName': ['shattered', 'levels.level.water_name'],
  'Level.wallName': ['shattered', 'levels.level.wall_name'],
  'Level.closedDoorName': ['shattered', 'levels.level.closed_door_name'],
  'Level.openDoorName': ['shattered', 'levels.level.open_door_name'],
  'Level.entranceName': {
    own: '自译，未经母语者审校',
  },
  'Level.exitName': {
    own: '自译，未经母语者审校',
  },
  'Level.embersName': ['shattered', 'levels.level.embers_name'],
  'Level.lockedDoorName': ['shattered', 'levels.level.locked_door_name'],
  'Level.pedestalName': ['shattered', 'levels.level.pedestal_name'],
  'Level.barricadeName': ['shattered', 'levels.level.barricade_name'],
  'Level.highGrassName': ['shattered', 'levels.level.high_grass_name'],
  'Level.lockedExitName': {
    own: '自译，未经母语者审校',
  },
  'Level.unlockedExitName': {
    own: '自译，未经母语者审校',
  },
  'Level.signName': ['remixed', 'Level_TileSign'],
  'Level.wellName': ['shattered', 'levels.level.well_name'],
  'Level.emptyWellName': ['shattered', 'levels.level.empty_well_name'],
  'Level.statueName': ['shattered', 'levels.level.statue_name'],
  'Level.toxicTrapName': {
    from: ['shattered', 'levels.traps.toxictrap.name'],
    edits: [['pułapka ', 'Pułapka ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Level.fireTrapName': ['remixed', 'Level_TileFireTrap'],
  'Level.paralyticTrapName': ['remixed', 'Level_TileParalyticTrap'],
  'Level.poisonTrapName': {
    from: ['shattered', 'levels.traps.poisondarttrap.name'],
    edits: [['strzałkowa ', 'Strzałkowa ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Level.alarmTrapName': {
    from: ['shattered', 'levels.traps.alarmtrap.name'],
    edits: [['pułapka ', 'Pułapka ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Level.lightningTrapName': {
    own: '自译，未经母语者审校',
  },
  'Level.grippingTrapName': {
    own: '自译，未经母语者审校',
  },
  'Level.summoningTrapName': {
    from: ['shattered', 'levels.traps.summoningtrap.name'],
    edits: [['pułapka ', 'Pułapka ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Level.inactiveTrapName': ['shattered', 'levels.level.inactive_trap_name'],
  'Level.bookshelfName': ['shattered', 'levels.level.bookshelf_name'],
  'Level.alchemyName': ['shattered', 'levels.level.alchemy_name'],
  'Level.chasmDesc': ['shattered', 'levels.level.chasm_desc'],
  'Level.waterDesc': ['shattered', 'levels.level.water_desc'],
  'Level.entranceDesc': {
    from: ['shattered', 'levels.level.entrance_desc'],
    edits: [
      ['na ', 'w '],
      ['piętra.', 'piętro.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Level.exitDesc': {
    from: ['shattered', 'levels.level.exit_desc'],
    edits: [
      ['na ', 'w '],
      ['piętra.', 'piętro.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Level.embersDesc': {
    own: '自译，未经母语者审校',
  },
  'Level.highGrassDesc': ['shattered', 'levels.level.high_grass_desc'],
  'Level.lockedDoorDesc': {
    from: ['shattered', 'levels.level.locked_door_desc'],
    edits: [['klucza ', 'klucza, ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Level.lockedExitDesc': ['shattered', 'levels.level.locked_exit_desc'],
  'Level.barricadeDesc': ['shattered', 'levels.level.barricade_desc'],
  'Level.signDesc': {
    own: '自译，未经母语者审校',
  },
  'Level.trapDesc': {
    own: '自译，未经母语者审校',
  },
  'Level.inactiveTrapDesc': {
    own: '自译，未经母语者审校',
  },
  'Level.statueDesc': ['shattered', 'levels.level.statue_desc'],
  'Level.alchemyDesc': {
    own: '自译，未经母语者审校',
  },
  'Level.emptyWellDesc': ['shattered', 'levels.level.empty_well_desc'],
  'SewerLevel.waterName': ['shattered', 'levels.sewerlevel.water_name'],
  'SewerLevel.emptyDecoDesc': ['shattered', 'levels.sewerlevel.empty_deco_desc'],
  'SewerLevel.bookshelfDesc': ['shattered', 'levels.sewerlevel.bookshelf_desc'],
  'SewerBossLevel.waterName': ['shattered', 'levels.sewerlevel.water_name'],
  'SewerBossLevel.emptyDecoDesc': ['shattered', 'levels.sewerlevel.empty_deco_desc'],
  'PrisonLevel.waterName': ['shattered', 'levels.prisonlevel.water_name'],
  'PrisonLevel.emptyDecoDesc': ['shattered', 'levels.prisonlevel.empty_deco_desc'],
  'PrisonLevel.bookshelfDesc': ['shattered', 'levels.prisonlevel.bookshelf_desc'],
  'PrisonBossLevel.waterName': ['shattered', 'levels.prisonlevel.water_name'],
  'PrisonBossLevel.emptyDecoDesc': ['shattered', 'levels.prisonlevel.empty_deco_desc'],
  'CavesLevel.grassName': ['shattered', 'levels.caveslevel.grass_name'],
  'CavesLevel.highGrassName': ['shattered', 'levels.caveslevel.high_grass_name'],
  'CavesLevel.waterName': ['shattered', 'levels.caveslevel.water_name'],
  'CavesLevel.entranceDesc': {
    from: ['shattered', 'levels.caveslevel.entrance_desc'],
    edits: [
      ['Ta drabina ', 'Drabina '],
      ['i ', 'i w górę, '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'CavesLevel.exitDesc': {
    from: ['shattered', 'levels.caveslevel.exit_desc'],
    edits: [
      ['Ta drabina ', 'Drabina '],
      ['i ', 'i w dół, '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'CavesLevel.highGrassDesc': ['shattered', 'levels.caveslevel.high_grass_desc'],
  'CavesLevel.wallDecoDesc': ['shattered', 'levels.caveslevel.wall_deco_desc'],
  'CavesLevel.bookshelfDesc': ['shattered', 'levels.caveslevel.bookshelf_desc'],
  'CavesBossLevel.grassName': ['shattered', 'levels.caveslevel.grass_name'],
  'CavesBossLevel.highGrassName': ['shattered', 'levels.caveslevel.high_grass_name'],
  'CavesBossLevel.waterName': ['shattered', 'levels.caveslevel.water_name'],
  'CavesBossLevel.entranceDesc': {
    from: ['shattered', 'levels.caveslevel.entrance_desc'],
    edits: [
      ['Ta drabina ', 'Drabina '],
      ['i ', 'i w górę, '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'CavesBossLevel.exitDesc': {
    from: ['shattered', 'levels.caveslevel.exit_desc'],
    edits: [
      ['Ta drabina ', 'Drabina '],
      ['i ', 'i w dół, '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'CavesBossLevel.highGrassDesc': ['shattered', 'levels.caveslevel.high_grass_desc'],
  'CavesBossLevel.wallDecoDesc': ['shattered', 'levels.caveslevel.wall_deco_desc'],
  'CityLevel.waterName': ['shattered', 'levels.citylevel.water_name'],
  'CityLevel.highGrassName': ['shattered', 'levels.citylevel.high_grass_name'],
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
  'CityBossLevel.highGrassName': ['shattered', 'levels.citylevel.high_grass_name'],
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
  'LastShopLevel.highGrassName': ['shattered', 'levels.citylevel.high_grass_name'],
  'LastShopLevel.entranceDesc': {
    own: '自译，未经母语者审校',
  },
  'LastShopLevel.exitDesc': {
    from: ['remixed', 'LastShopLevel_TileDescExit'],
    edits: [['wiodąca ', 'prowadzi w dół, ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'LastShopLevel.decoDesc': ['shattered', 'levels.citylevel.deco_desc'],
  'LastShopLevel.carpetDesc': ['remixed', 'LastShopLevel_TileDescEmptySP'],
  'HallsLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'HallsLevel.grassName': ['shattered', 'levels.hallslevel.grass_name'],
  'HallsLevel.highGrassName': ['shattered', 'levels.hallslevel.high_grass_name'],
  'HallsLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'HallsLevel.waterDesc': ['shattered', 'levels.hallslevel.water_desc'],
  'HallsLevel.statueDesc': ['shattered', 'levels.hallslevel.statue_desc'],
  'HallsLevel.bookshelfDesc': ['shattered', 'levels.hallslevel.bookshelf_desc'],
  'HallsBossLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'HallsBossLevel.grassName': ['shattered', 'levels.hallslevel.grass_name'],
  'HallsBossLevel.highGrassName': ['shattered', 'levels.hallslevel.high_grass_name'],
  'HallsBossLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'HallsBossLevel.waterDesc': ['shattered', 'levels.hallslevel.water_desc'],
  'HallsBossLevel.statueDesc': ['shattered', 'levels.hallslevel.statue_desc'],
  'LastLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'LastLevel.grassName': ['shattered', 'levels.hallslevel.grass_name'],
  'LastLevel.highGrassName': ['shattered', 'levels.hallslevel.high_grass_name'],
  'LastLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'LastLevel.waterDesc': ['shattered', 'levels.hallslevel.water_desc'],
  'LastLevel.statueDesc': ['shattered', 'levels.hallslevel.statue_desc'],
} satisfies TranslationSources<typeof en>;
