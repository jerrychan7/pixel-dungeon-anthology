// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Level.hiddenPlate': { own: '自译，未经母语者审校' },
  'Level.chasmName': ['shattered', 'levels.level.chasm_name'],
  'Level.floorName': ['shattered', 'levels.level.floor_name'],
  'Level.grassName': ['shattered', 'levels.level.grass_name'],
  'Level.waterName': ['shattered', 'levels.level.water_name'],
  'Level.wallName': ['shattered', 'levels.level.wall_name'],
  'Level.closedDoorName': ['shattered', 'levels.level.closed_door_name'],
  'Level.openDoorName': ['shattered', 'levels.level.open_door_name'],
  'Level.entranceName': {
    from: ['shattered', 'levels.level.entrace_name'],
    edits: [['masuk', 'masuk lantai']],
    reason: '对照英文订正并统一术语',
  },
  'Level.exitName': {
    from: ['shattered', 'levels.level.exit_name'],
    edits: [['keluar', 'keluar lantai']],
    reason: '对照英文订正并统一术语',
  },
  'Level.embersName': ['shattered', 'levels.level.embers_name'],
  'Level.lockedDoorName': ['shattered', 'levels.level.locked_door_name'],
  'Level.pedestalName': ['shattered', 'levels.level.pedestal_name'],
  'Level.barricadeName': ['shattered', 'levels.level.barricade_name'],
  'Level.highGrassName': ['shattered', 'levels.level.high_grass_name'],
  'Level.lockedExitName': {
    from: ['shattered', 'levels.level.locked_exit_name'],
    edits: [['yang terkunci', 'terkunci']],
    reason: '对照英文订正并统一术语',
  },
  'Level.unlockedExitName': {
    from: ['shattered', 'levels.level.unlocked_exit_name'],
    edits: [['yang tidak terkunci', 'terbuka']],
    reason: '对照英文订正并统一术语',
  },
  'Level.signName': { own: '自译，未经母语者审校' },
  'Level.wellName': ['shattered', 'levels.level.well_name'],
  'Level.emptyWellName': ['shattered', 'levels.level.empty_well_name'],
  'Level.statueName': ['shattered', 'levels.level.statue_name'],
  'Level.toxicTrapName': {
    from: ['shattered', 'levels.traps.toxictrap.name'],
    edits: [['jebakan', 'Jebakan']],
    reason: '对照英文订正并统一术语',
  },
  'Level.fireTrapName': ['remixed', 'Level_TileFireTrap'],
  'Level.paralyticTrapName': ['remixed', 'Level_TileParalyticTrap'],
  'Level.poisonTrapName': {
    from: ['shattered', 'levels.traps.poisondarttrap.name'],
    edits: [['jebakan anak panah racun', 'Jebakan dart beracun']],
    reason: '对照英文订正并统一术语',
  },
  'Level.alarmTrapName': {
    from: ['shattered', 'levels.traps.alarmtrap.name'],
    edits: [['jebakan', 'Jebakan']],
    reason: '对照英文订正并统一术语',
  },
  'Level.lightningTrapName': {
    from: ['remixed', 'LightningTrap_Name'],
    edits: [['jebakan', 'Jebakan']],
    reason: '对照英文订正并统一术语',
  },
  'Level.grippingTrapName': {
    from: ['shattered', 'levels.traps.grippingtrap.name'],
    edits: [['jebakan pengait', 'Jebakan penjepit']],
    reason: '对照英文订正并统一术语',
  },
  'Level.summoningTrapName': {
    from: ['shattered', 'levels.traps.summoningtrap.name'],
    edits: [['jebakan', 'Jebakan']],
    reason: '对照英文订正并统一术语',
  },
  'Level.inactiveTrapName': {
    from: ['shattered', 'levels.level.inactive_trap_name'],
    edits: [['diinjak', 'terpicu']],
    reason: '对照英文订正并统一术语',
  },
  'Level.bookshelfName': ['shattered', 'levels.level.bookshelf_name'],
  'Level.alchemyName': { own: '自译，未经母语者审校' },
  'Level.chasmDesc': {
    from: ['shattered', 'levels.level.chasm_desc'],
    edits: [['Kau tak', 'Kamu tidak']],
    reason: '对照英文订正并统一术语',
  },
  'Level.waterDesc': {
    from: ['shattered', 'levels.level.water_desc'],
    edits: [['Saat terbakar, berjalanlah', 'Jika terbakar, masuklah']],
    reason: '对照英文订正并统一术语',
  },
  'Level.entranceDesc': {
    from: ['shattered', 'levels.level.entrance_desc'],
    edits: [['menuju lantai', 'naik ke lantai di']],
    reason: '对照英文订正并统一术语',
  },
  'Level.exitDesc': {
    from: ['shattered', 'levels.level.exit_desc'],
    edits: [['menuju lantai', 'ke lantai di']],
    reason: '对照英文订正并统一术语',
  },
  'Level.embersDesc': ['shattered', 'levels.level.embers_desc'],
  'Level.highGrassDesc': ['shattered', 'levels.level.high_grass_desc'],
  'Level.lockedDoorDesc': {
    from: ['shattered', 'levels.level.locked_door_desc'],
    edits: [['kau', 'kamu']],
    reason: '对照英文订正并统一术语',
  },
  'Level.lockedExitDesc': ['shattered', 'levels.level.locked_exit_desc'],
  'Level.barricadeDesc': {
    from: ['shattered', 'levels.level.barricade_desc'],
    edits: [
      [
        'dipasang dengan apik namun telah rapuh karena usia. Bisakah dibakar api?',
        'terpasang kokoh, tetapi sudah kering setelah bertahun-tahun. Mungkinkah bisa terbakar?',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Level.signDesc': { own: '自译，未经母语者审校' },
  'Level.trapDesc': {
    from: ['remixed', 'Level_TileDescTrap'],
    edits: [
      ['tombol tidak terlihat akan mengaktivasi', 'pelat tekan tersembunyi akan mengaktifkan'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Level.inactiveTrapDesc': ['shattered', 'levels.level.inactive_trap_desc'],
  'Level.statueDesc': {
    from: ['shattered', 'levels.level.statue_desc'],
    edits: [
      [
        'Seseorang ingin memperindah tempat ini, tapi gagal, pastinya.',
        'Jelas ada yang ingin menghias tempat ini, tetapi gagal.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Level.alchemyDesc': {
    from: ['remixed', 'Level_TileDescAlchemy'],
    edits: [
      [
        'Letakkan beberapa biji di sini untuk membuat',
        'Jatuhkan beberapa benih di sini untuk meracik',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Level.emptyWellDesc': ['shattered', 'levels.level.empty_well_desc'],
  'SewerLevel.waterName': ['shattered', 'levels.sewerlevel.water_name'],
  'SewerLevel.emptyDecoDesc': ['shattered', 'levels.sewerlevel.empty_deco_desc'],
  'SewerLevel.bookshelfDesc': {
    from: ['shattered', 'levels.sewerlevel.bookshelf_desc'],
    edits: [
      [
        'terisi oleh buku-buku murahan tidak berguna. Bisakah dibakar api?',
        'penuh buku murahan yang tak berguna. Mungkinkah bisa terbakar?',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'SewerBossLevel.waterName': ['shattered', 'levels.sewerlevel.water_name'],
  'SewerBossLevel.emptyDecoDesc': ['shattered', 'levels.sewerlevel.empty_deco_desc'],
  'PrisonLevel.waterName': { own: '自译，未经母语者审校' },
  'PrisonLevel.emptyDecoDesc': ['shattered', 'levels.prisonlevel.empty_deco_desc'],
  'PrisonLevel.bookshelfDesc': {
    from: ['shattered', 'levels.prisonlevel.bookshelf_desc'],
    edits: [
      [
        'adalah bekas perpustakaan penjara. Bisakah dibakar api?',
        'sisa perpustakaan penjara. Mungkinkah bisa terbakar?',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PrisonBossLevel.waterName': { own: '自译，未经母语者审校' },
  'PrisonBossLevel.emptyDecoDesc': ['shattered', 'levels.prisonlevel.empty_deco_desc'],
  'CavesLevel.grassName': ['shattered', 'levels.caveslevel.grass_name'],
  'CavesLevel.highGrassName': ['shattered', 'levels.caveslevel.high_grass_name'],
  'CavesLevel.waterName': ['shattered', 'levels.caveslevel.water_name'],
  'CavesLevel.entranceDesc': {
    from: ['shattered', 'levels.caveslevel.entrance_desc'],
    edits: [['menuju lantai', 'panjat mengarah ke lantai di']],
    reason: '对照英文订正并统一术语',
  },
  'CavesLevel.exitDesc': {
    from: ['shattered', 'levels.caveslevel.exit_desc'],
    edits: [['menuju lantai', 'panjat mengarah ke lantai di']],
    reason: '对照英文订正并统一术语',
  },
  'CavesLevel.highGrassDesc': ['shattered', 'levels.caveslevel.high_grass_desc'],
  'CavesLevel.wallDecoDesc': { own: '自译，未经母语者审校' },
  'CavesLevel.bookshelfDesc': ['shattered', 'levels.caveslevel.bookshelf_desc'],
  'CavesBossLevel.grassName': ['shattered', 'levels.caveslevel.grass_name'],
  'CavesBossLevel.highGrassName': ['shattered', 'levels.caveslevel.high_grass_name'],
  'CavesBossLevel.waterName': ['shattered', 'levels.caveslevel.water_name'],
  'CavesBossLevel.entranceDesc': {
    from: ['shattered', 'levels.caveslevel.entrance_desc'],
    edits: [['menuju lantai', 'panjat mengarah ke lantai di']],
    reason: '对照英文订正并统一术语',
  },
  'CavesBossLevel.exitDesc': {
    from: ['shattered', 'levels.caveslevel.exit_desc'],
    edits: [['menuju lantai', 'panjat mengarah ke lantai di']],
    reason: '对照英文订正并统一术语',
  },
  'CavesBossLevel.highGrassDesc': ['shattered', 'levels.caveslevel.high_grass_desc'],
  'CavesBossLevel.wallDecoDesc': { own: '自译，未经母语者审校' },
  'CityLevel.waterName': ['shattered', 'levels.citylevel.water_name'],
  'CityLevel.highGrassName': { own: '自译，未经母语者审校' },
  'CityLevel.entranceDesc': {
    from: ['shattered', 'levels.citylevel.entrance_desc'],
    edits: [['menuju lantai', 'landai mengarah ke lantai di']],
    reason: '对照英文订正并统一术语',
  },
  'CityLevel.exitDesc': {
    from: ['shattered', 'levels.citylevel.exit_desc'],
    edits: [['menuju lantai', 'landai mengarah ke lantai di']],
    reason: '对照英文订正并统一术语',
  },
  'CityLevel.decoDesc': {
    from: ['shattered', 'levels.citylevel.deco_desc'],
    edits: [['petak menghilang di sini.', 'ubin di sini hilang.']],
    reason: '对照英文订正并统一术语',
  },
  'CityLevel.carpetDesc': ['remixed', 'City_TileDescEmptySP'],
  'CityLevel.statueDesc': {
    from: ['shattered', 'levels.citylevel.statue_desc'],
    edits: [['kurcaci yang berdiri', 'seorang kurcaci dalam pose']],
    reason: '对照英文订正并统一术语',
  },
  'CityLevel.bookshelfDesc': {
    from: ['shattered', 'levels.citylevel.bookshelf_desc'],
    edits: [
      [
        'Barisan buku yang agak berantakan mememuhi',
        'Deretan buku dari berbagai bidang ilmu memenuhi',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'CityBossLevel.waterName': ['shattered', 'levels.citylevel.water_name'],
  'CityBossLevel.highGrassName': { own: '自译，未经母语者审校' },
  'CityBossLevel.entranceDesc': {
    from: ['shattered', 'levels.citylevel.entrance_desc'],
    edits: [['menuju lantai', 'landai mengarah ke lantai di']],
    reason: '对照英文订正并统一术语',
  },
  'CityBossLevel.exitDesc': {
    from: ['shattered', 'levels.citylevel.exit_desc'],
    edits: [['menuju lantai', 'landai mengarah ke lantai di']],
    reason: '对照英文订正并统一术语',
  },
  'CityBossLevel.decoDesc': {
    from: ['shattered', 'levels.citylevel.deco_desc'],
    edits: [['petak menghilang di sini.', 'ubin di sini hilang.']],
    reason: '对照英文订正并统一术语',
  },
  'CityBossLevel.carpetDesc': ['remixed', 'City_TileDescEmptySP'],
  'CityBossLevel.statueDesc': {
    from: ['shattered', 'levels.citylevel.statue_desc'],
    edits: [['kurcaci yang berdiri', 'seorang kurcaci dalam pose']],
    reason: '对照英文订正并统一术语',
  },
  'CityBossLevel.bookshelfDesc': {
    from: ['shattered', 'levels.citylevel.bookshelf_desc'],
    edits: [
      [
        'Barisan buku yang agak berantakan mememuhi',
        'Deretan buku dari berbagai bidang ilmu memenuhi',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LastShopLevel.waterName': ['shattered', 'levels.citylevel.water_name'],
  'LastShopLevel.highGrassName': { own: '自译，未经母语者审校' },
  'LastShopLevel.entranceDesc': {
    from: ['shattered', 'levels.citylevel.entrance_desc'],
    edits: [['menuju lantai', 'landai mengarah ke lantai di']],
    reason: '对照英文订正并统一术语',
  },
  'LastShopLevel.exitDesc': { own: '自译，未经母语者审校' },
  'LastShopLevel.decoDesc': {
    from: ['shattered', 'levels.citylevel.deco_desc'],
    edits: [['petak menghilang di sini.', 'ubin di sini hilang.']],
    reason: '对照英文订正并统一术语',
  },
  'LastShopLevel.carpetDesc': ['remixed', 'LastShopLevel_TileDescEmptySP'],
  'HallsLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'HallsLevel.grassName': {
    from: ['shattered', 'levels.hallslevel.grass_name'],
    edits: [['Menyala', 'bara']],
    reason: '对照英文订正并统一术语',
  },
  'HallsLevel.highGrassName': {
    from: ['shattered', 'levels.hallslevel.high_grass_name'],
    edits: [['Menyala', 'bara']],
    reason: '对照英文订正并统一术语',
  },
  'HallsLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'HallsLevel.waterDesc': ['shattered', 'levels.hallslevel.water_desc'],
  'HallsLevel.statueDesc': { own: '自译，未经母语者审校' },
  'HallsLevel.bookshelfDesc': {
    from: ['shattered', 'levels.hallslevel.bookshelf_desc'],
    edits: [['Buku dalam bahasa kuno menumpuk', 'Buku-buku berbahasa kuno membara perlahan']],
    reason: '对照英文订正并统一术语',
  },
  'HallsBossLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'HallsBossLevel.grassName': {
    from: ['shattered', 'levels.hallslevel.grass_name'],
    edits: [['Menyala', 'bara']],
    reason: '对照英文订正并统一术语',
  },
  'HallsBossLevel.highGrassName': {
    from: ['shattered', 'levels.hallslevel.high_grass_name'],
    edits: [['Menyala', 'bara']],
    reason: '对照英文订正并统一术语',
  },
  'HallsBossLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'HallsBossLevel.waterDesc': ['shattered', 'levels.hallslevel.water_desc'],
  'HallsBossLevel.statueDesc': { own: '自译，未经母语者审校' },
  'LastLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'LastLevel.grassName': {
    from: ['shattered', 'levels.hallslevel.grass_name'],
    edits: [['Menyala', 'bara']],
    reason: '对照英文订正并统一术语',
  },
  'LastLevel.highGrassName': {
    from: ['shattered', 'levels.hallslevel.high_grass_name'],
    edits: [['Menyala', 'bara']],
    reason: '对照英文订正并统一术语',
  },
  'LastLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'LastLevel.waterDesc': ['shattered', 'levels.hallslevel.water_desc'],
  'LastLevel.statueDesc': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
