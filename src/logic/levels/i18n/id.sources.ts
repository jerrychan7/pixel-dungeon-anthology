// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Level.hiddenPlate': {
    from: ['remixed', 'Level_HiddenPlate'],
    edits: [['Tombol tak terlihat terpencet!', 'Pelat tekan tersembunyi berbunyi klik!']],
    reason: '来源说按钮，英文是压力板',
  },
  'Level.chasmName': ['shattered', 'levels.features.chasm.chasm'],
  'Level.floorName': ['shattered', 'levels.level.floor_name'],
  'Level.grassName': ['shattered', 'levels.level.grass_name'],
  'Level.waterName': ['shattered', 'levels.level.water_name'],
  'Level.wallName': ['shattered', 'levels.level.wall_name'],
  'Level.closedDoorName': ['shattered', 'levels.level.closed_door_name'],
  'Level.openDoorName': ['shattered', 'levels.level.open_door_name'],
  'Level.entranceName': {
    from: ['shattered', 'levels.level.entrace_name'],
    edits: [['masuk', 'masuk lantai']],
    reason: '按全书 lantai 写法改顺',
  },
  'Level.exitName': {
    from: ['shattered', 'levels.level.exit_name'],
    edits: [['keluar', 'keluar lantai']],
    reason: '按全书 lantai 写法改顺',
  },
  'Level.embersName': ['shattered', 'levels.level.embers_name'],
  'Level.lockedDoorName': ['shattered', 'levels.level.locked_door_name'],
  'Level.pedestalName': ['shattered', 'levels.level.pedestal_name'],
  'Level.barricadeName': ['shattered', 'levels.level.barricade_name'],
  'Level.highGrassName': ['shattered', 'levels.level.high_grass_name'],
  'Level.lockedExitName': {
    from: ['shattered', 'levels.level.locked_exit_name'],
    edits: [['yang terkunci', 'terkunci']],
    reason: '按全书 lantai 写法改顺',
  },
  'Level.unlockedExitName': {
    from: ['remixed', 'Level_TileUnlockedExit'],
    edits: [['tingkat terbuka', 'terbuka']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'Level.signName': {
    from: ['remixed', 'Level_TileSign'],
    edits: [['Tanda', 'Papan petunjuk']],
    reason: '单说 Tanda 或 Papan 看不出是告示牌',
  },
  'Level.wellName': ['shattered', 'levels.level.well_name'],
  'Level.emptyWellName': ['shattered', 'levels.level.empty_well_name'],
  'Level.statueName': ['shattered', 'levels.level.statue_name'],
  'Level.toxicTrapName': {
    from: ['remixed', 'Level_TileToxicTrap'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Level.fireTrapName': ['remixed', 'Level_TileFireTrap'],
  'Level.paralyticTrapName': ['remixed', 'Level_TileParalyticTrap'],
  'Level.poisonTrapName': {
    from: ['shattered', 'levels.traps.poisondarttrap.name'],
    edits: [['jebakan anak panah racun', 'Jebakan anak panah beracun']],
    reason: '陷阱名大小写和 beracun',
  },
  'Level.alarmTrapName': {
    from: ['remixed', 'Level_TileAlarmTrap'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Level.lightningTrapName': ['remixed', 'Level_TileLightningTrap'],
  'Level.grippingTrapName': {
    from: ['shattered', 'levels.traps.grippingtrap.name'],
    edits: [['jebakan', 'Jebakan']],
    reason: '大小写、标点照英文',
  },
  'Level.summoningTrapName': {
    from: ['shattered', 'levels.traps.summoningtrap.name'],
    edits: [['jebakan', 'Jebakan']],
    reason: '陷阱名大小写和 beracun',
  },
  'Level.inactiveTrapName': {
    from: ['remixed', 'Level_TileInactiveTrap'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Level.bookshelfName': ['shattered', 'levels.level.bookshelf_name'],
  'Level.alchemyName': ['shattered', 'levels.level.alchemy_name'],
  'Level.chasmDesc': {
    from: ['shattered', 'levels.level.chasm_desc'],
    edits: [['Kau tak', 'Kamu tidak']],
    reason: '称呼统一成 kamu',
  },
  'Level.waterDesc': {
    from: ['shattered', 'levels.level.water_desc'],
    edits: [['Saat terbakar, berjalanlah', 'Jika terbakar, masuklah']],
    reason: '地块描述改顺',
  },
  'Level.entranceDesc': {
    from: ['shattered', 'levels.level.entrance_desc'],
    edits: [['menuju lantai', 'naik ke lantai di']],
    reason: '地块描述改顺',
  },
  'Level.exitDesc': {
    from: ['shattered', 'levels.level.exit_desc'],
    edits: [['menuju lantai', 'ke lantai di']],
    reason: '地块描述改顺',
  },
  'Level.embersDesc': ['shattered', 'levels.level.embers_desc'],
  'Level.highGrassDesc': ['shattered', 'levels.level.high_grass_desc'],
  'Level.lockedDoorDesc': {
    from: ['shattered', 'levels.level.locked_door_desc'],
    edits: [['kau', 'kamu']],
    reason: '称呼统一成 kamu',
  },
  'Level.lockedExitDesc': ['shattered', 'levels.level.locked_exit_desc'],
  'Level.barricadeDesc': {
    from: ['remixed', 'Level_TileDescBarricade'],
    edits: [
      [
        'Penghalang kayu ini dipasang dengan kuat tapi telah kering selama berjalan waktu. Mungkinkah',
        'Barikade kayu ini terpasang kokoh, tetapi sudah kering setelah bertahun-tahun. Mungkinkah bisa',
      ],
    ],
    reason: '地块描述改顺',
  },
  'Level.signDesc': { own: '自译，未经母语者审校' },
  'Level.trapDesc': {
    from: ['remixed', 'Level_TileDescTrap'],
    edits: [
      ['tombol tidak terlihat akan mengaktivasi', 'pelat tekan tersembunyi akan mengaktifkan'],
    ],
    reason: '地块描述改顺',
  },
  'Level.inactiveTrapDesc': ['shattered', 'levels.level.inactive_trap_desc'],
  'Level.statueDesc': {
    from: ['remixed', 'Level_TileDescStatue'],
    edits: [
      [
        'Seseorang ingin menghias tempat ini, tapi gagal, yang pastinya.',
        'Jelas ada yang ingin menghias tempat ini, tetapi gagal.',
      ],
    ],
    reason: '地块描述改顺',
  },
  'Level.alchemyDesc': {
    from: ['remixed', 'Level_TileDescAlchemy'],
    edits: [
      [
        'Letakkan beberapa biji di sini untuk membuat',
        'Jatuhkan beberapa benih di sini untuk meracik',
      ],
    ],
    reason: '地块描述改顺',
  },
  'Level.emptyWellDesc': ['shattered', 'levels.level.empty_well_desc'],
  'SewerLevel.waterName': ['shattered', 'levels.sewerlevel.water_name'],
  'SewerLevel.emptyDecoDesc': ['shattered', 'levels.sewerlevel.empty_deco_desc'],
  'SewerLevel.bookshelfDesc': {
    from: ['remixed', 'Sewer_TileDescBookshelf'],
    edits: [
      [
        'menyimpan buku murah tidak berguna. Mungkinkah',
        'penuh buku murahan yang tak berguna. Mungkinkah bisa',
      ],
    ],
    reason: '地块描述改顺',
  },
  'SewerBossLevel.waterName': ['shattered', 'levels.sewerlevel.water_name'],
  'SewerBossLevel.emptyDecoDesc': ['shattered', 'levels.sewerlevel.empty_deco_desc'],
  'PrisonLevel.waterName': {
    from: ['remixed', 'Prison_TileWater'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'PrisonLevel.emptyDecoDesc': ['shattered', 'levels.prisonlevel.empty_deco_desc'],
  'PrisonLevel.bookshelfDesc': {
    from: ['remixed', 'Prison_TileDescBookshelf'],
    edits: [
      [
        'Ini mungkin sisa-sisa perpustakaan penjara. Mungkinkah itu',
        'Mungkin ini sisa perpustakaan penjara. Mungkinkah bisa',
      ],
    ],
    reason: '地块描述改顺',
  },
  'PrisonBossLevel.waterName': {
    from: ['remixed', 'Prison_TileWater'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'PrisonBossLevel.emptyDecoDesc': ['shattered', 'levels.prisonlevel.empty_deco_desc'],
  'CavesLevel.grassName': ['shattered', 'levels.caveslevel.grass_name'],
  'CavesLevel.highGrassName': ['shattered', 'levels.caveslevel.high_grass_name'],
  'CavesLevel.waterName': {
    from: ['shattered', 'levels.caveslevel.water_name'],
    edits: [['dingin yang membeku', 'sedingin es']],
    reason: '意思译成了“已经结冰的冷水”',
  },
  'CavesLevel.entranceDesc': {
    from: ['shattered', 'levels.caveslevel.entrance_desc'],
    edits: [['menuju lantai', 'panjat mengarah ke lantai di']],
    reason: '梯子和楼梯区分开',
  },
  'CavesLevel.exitDesc': {
    from: ['shattered', 'levels.caveslevel.exit_desc'],
    edits: [['menuju lantai', 'panjat mengarah ke lantai di']],
    reason: '梯子和楼梯区分开',
  },
  'CavesLevel.highGrassDesc': ['shattered', 'levels.caveslevel.high_grass_desc'],
  'CavesLevel.wallDecoDesc': {
    from: ['shattered', 'levels.caveslevel.wall_deco_desc'],
    edits: [
      [
        'Lapisan sejenis bijih bahan tambang terlihat di tembok. Emas?',
        'Urat bijih tampak di dinding. Emaskah itu?',
      ],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'CavesLevel.bookshelfDesc': ['shattered', 'levels.caveslevel.bookshelf_desc'],
  'CavesBossLevel.grassName': ['shattered', 'levels.caveslevel.grass_name'],
  'CavesBossLevel.highGrassName': ['shattered', 'levels.caveslevel.high_grass_name'],
  'CavesBossLevel.waterName': {
    from: ['shattered', 'levels.caveslevel.water_name'],
    edits: [['dingin yang membeku', 'sedingin es']],
    reason: '意思译成了“已经结冰的冷水”',
  },
  'CavesBossLevel.entranceDesc': {
    from: ['shattered', 'levels.caveslevel.entrance_desc'],
    edits: [['menuju lantai', 'panjat mengarah ke lantai di']],
    reason: '梯子和楼梯区分开',
  },
  'CavesBossLevel.exitDesc': {
    from: ['shattered', 'levels.caveslevel.exit_desc'],
    edits: [['menuju lantai', 'panjat mengarah ke lantai di']],
    reason: '梯子和楼梯区分开',
  },
  'CavesBossLevel.highGrassDesc': ['shattered', 'levels.caveslevel.high_grass_desc'],
  'CavesBossLevel.wallDecoDesc': {
    from: ['shattered', 'levels.caveslevel.wall_deco_desc'],
    edits: [
      [
        'Lapisan sejenis bijih bahan tambang terlihat di tembok. Emas?',
        'Urat bijih tampak di dinding. Emaskah itu?',
      ],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'CityLevel.waterName': ['shattered', 'levels.citylevel.water_name'],
  'CityLevel.highGrassName': {
    from: ['remixed', 'City_TileHighGrass'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'CityLevel.entranceDesc': {
    from: ['shattered', 'levels.citylevel.entrance_desc'],
    edits: [['menuju lantai', 'landai mengarah ke lantai di']],
    reason: 'ramp 是坡道',
  },
  'CityLevel.exitDesc': {
    from: ['shattered', 'levels.citylevel.exit_desc'],
    edits: [['menuju lantai', 'landai mengarah ke lantai di']],
    reason: 'ramp 是坡道',
  },
  'CityLevel.decoDesc': {
    from: ['remixed', 'City_TileDescDeco'],
    edits: [['copot di sini.', 'di sini hilang.']],
    reason: 'copot 一句改顺',
  },
  'CityLevel.carpetDesc': ['remixed', 'City_TileDescEmptySP'],
  'CityLevel.statueDesc': {
    from: ['remixed', 'City_TileDescStatue'],
    edits: [['berdiri dengan', 'dalam']],
    reason: '改顺',
  },
  'CityLevel.bookshelfDesc': {
    from: ['shattered', 'levels.citylevel.bookshelf_desc'],
    edits: [
      [
        'Barisan buku yang agak berantakan mememuhi',
        'Deretan buku dari berbagai bidang ilmu memenuhi',
      ],
    ],
    reason: '来源说“杂乱的书”，英文是各门学科的书',
  },
  'CityBossLevel.waterName': ['shattered', 'levels.citylevel.water_name'],
  'CityBossLevel.highGrassName': {
    from: ['remixed', 'City_TileHighGrass'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'CityBossLevel.entranceDesc': {
    from: ['shattered', 'levels.citylevel.entrance_desc'],
    edits: [['menuju lantai', 'landai mengarah ke lantai di']],
    reason: 'ramp 是坡道',
  },
  'CityBossLevel.exitDesc': {
    from: ['shattered', 'levels.citylevel.exit_desc'],
    edits: [['menuju lantai', 'landai mengarah ke lantai di']],
    reason: 'ramp 是坡道',
  },
  'CityBossLevel.decoDesc': {
    from: ['remixed', 'City_TileDescDeco'],
    edits: [['copot di sini.', 'di sini hilang.']],
    reason: 'copot 一句改顺',
  },
  'CityBossLevel.carpetDesc': ['remixed', 'City_TileDescEmptySP'],
  'CityBossLevel.statueDesc': {
    from: ['remixed', 'City_TileDescStatue'],
    edits: [['berdiri dengan', 'dalam']],
    reason: '改顺',
  },
  'CityBossLevel.bookshelfDesc': {
    from: ['shattered', 'levels.citylevel.bookshelf_desc'],
    edits: [
      [
        'Barisan buku yang agak berantakan mememuhi',
        'Deretan buku dari berbagai bidang ilmu memenuhi',
      ],
    ],
    reason: '来源说“杂乱的书”，英文是各门学科的书',
  },
  'LastShopLevel.waterName': ['shattered', 'levels.citylevel.water_name'],
  'LastShopLevel.highGrassName': {
    from: ['remixed', 'City_TileHighGrass'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'LastShopLevel.entranceDesc': {
    from: ['shattered', 'levels.citylevel.entrance_desc'],
    edits: [['menuju lantai', 'landai mengarah ke lantai di']],
    reason: 'ramp 是坡道',
  },
  'LastShopLevel.exitDesc': {
    from: ['remixed', 'LastShopLevel_TileDescExit'],
    edits: [
      [
        'Tanjakan yang membawa ke tempat yang lebih dalam.',
        'Jalan landai mengarah turun ke Neraka.',
      ],
    ],
    reason: '来源漏了 Inferno',
  },
  'LastShopLevel.decoDesc': {
    from: ['remixed', 'City_TileDescDeco'],
    edits: [['copot di sini.', 'di sini hilang.']],
    reason: 'copot 一句改顺',
  },
  'LastShopLevel.carpetDesc': ['remixed', 'City_TileDescEmptySP'],
  'HallsLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'HallsLevel.grassName': {
    from: ['remixed', 'Halls_TileGrass'],
    edits: [['berbara', 'bara']],
    reason: 'berbara 改为 bara',
  },
  'HallsLevel.highGrassName': {
    from: ['remixed', 'Halls_TileHighGrass'],
    edits: [['berbara', 'bara']],
    reason: 'berbara 改为 bara',
  },
  'HallsLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'HallsLevel.waterDesc': ['shattered', 'levels.hallslevel.water_desc'],
  'HallsLevel.statueDesc': {
    from: ['remixed', 'Halls_TileDescStatue'],
    edits: [
      [
        'Tiang ini dibuat dari tengkorak manusia sungguhan. Menakjubkan.',
        'Pilar ini tersusun dari tengkorak humanoid sungguhan. Keren.',
      ],
    ],
    reason: 'humanoid 被译成人类',
  },
  'HallsLevel.bookshelfDesc': {
    from: ['remixed', 'Halls_TileDescBookshelf'],
    edits: [
      ['Buku dengan bahasa kuno membara di dalam', 'Buku-buku berbahasa kuno membara perlahan di'],
    ],
    reason: '改顺',
  },
  'HallsBossLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'HallsBossLevel.grassName': {
    from: ['remixed', 'Halls_TileGrass'],
    edits: [['berbara', 'bara']],
    reason: 'berbara 改为 bara',
  },
  'HallsBossLevel.highGrassName': {
    from: ['remixed', 'Halls_TileHighGrass'],
    edits: [['berbara', 'bara']],
    reason: 'berbara 改为 bara',
  },
  'HallsBossLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'HallsBossLevel.waterDesc': ['shattered', 'levels.hallslevel.water_desc'],
  'HallsBossLevel.statueDesc': {
    from: ['remixed', 'Halls_TileDescStatue'],
    edits: [
      [
        'Tiang ini dibuat dari tengkorak manusia sungguhan. Menakjubkan.',
        'Pilar ini tersusun dari tengkorak humanoid sungguhan. Keren.',
      ],
    ],
    reason: 'humanoid 被译成人类',
  },
  'LastLevel.waterName': ['shattered', 'levels.hallslevel.water_name'],
  'LastLevel.grassName': {
    from: ['remixed', 'Halls_TileGrass'],
    edits: [['berbara', 'bara']],
    reason: 'berbara 改为 bara',
  },
  'LastLevel.highGrassName': {
    from: ['remixed', 'Halls_TileHighGrass'],
    edits: [['berbara', 'bara']],
    reason: 'berbara 改为 bara',
  },
  'LastLevel.statueName': ['shattered', 'levels.hallslevel.statue_name'],
  'LastLevel.waterDesc': ['shattered', 'levels.hallslevel.water_desc'],
  'LastLevel.statueDesc': {
    from: ['remixed', 'Halls_TileDescStatue'],
    edits: [
      [
        'Tiang ini dibuat dari tengkorak manusia sungguhan. Menakjubkan.',
        'Pilar ini tersusun dari tengkorak humanoid sungguhan. Keren.',
      ],
    ],
    reason: 'humanoid 被译成人类',
  },
} satisfies TranslationSources<typeof en>;
