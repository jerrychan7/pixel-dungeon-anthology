// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Level.hiddenPlate': {
    from: ['remixed', 'Level_HiddenPlate'],
    edits: [['Satu plat tekanan tersembunyi berklik!', 'Plat tekanan tersembunyi berbunyi klik!']],
    reason: '对照英文订正并统一术语',
  },
  'Level.chasmName': ['remixed', 'Level_TileChasm'],
  'Level.floorName': ['remixed', 'Level_TileFloor'],
  'Level.grassName': ['remixed', 'Level_TileGrass'],
  'Level.waterName': ['remixed', 'Level_TileWater'],
  'Level.wallName': ['remixed', 'Level_TileWall'],
  'Level.closedDoorName': ['remixed', 'Level_TileClosedDoor'],
  'Level.openDoorName': {
    from: ['remixed', 'Level_TileOpenDoor'],
    edits: [['terbuk', 'terbuka']],
    reason: '对照英文订正并统一术语',
  },
  'Level.entranceName': { own: '自译，未经母语者审校' },
  'Level.exitName': { own: '自译，未经母语者审校' },
  'Level.embersName': ['remixed', 'Level_TileEmbers'],
  'Level.lockedDoorName': ['remixed', 'Level_TileLockedDoor'],
  'Level.pedestalName': ['remixed', 'Level_TilePedestal'],
  'Level.barricadeName': ['remixed', 'Level_TileBarricade'],
  'Level.highGrassName': ['remixed', 'Level_TileHighGrass'],
  'Level.lockedExitName': {
    from: ['remixed', 'Level_TileLockedExit'],
    edits: [['Jalan keluar kedalaman', 'Pintu keluar aras']],
    reason: '对照英文订正并统一术语',
  },
  'Level.unlockedExitName': {
    from: ['remixed', 'Level_TileUnlockedExit'],
    edits: [['Jalan keluar kedalaman', 'Pintu keluar aras']],
    reason: '对照英文订正并统一术语',
  },
  'Level.signName': ['remixed', 'Level_TileSign'],
  'Level.wellName': ['remixed', 'Level_TileWell'],
  'Level.emptyWellName': ['remixed', 'Level_TileEmptyWell'],
  'Level.statueName': ['remixed', 'Level_TileStatue'],
  'Level.toxicTrapName': ['remixed', 'Level_TileToxicTrap'],
  'Level.fireTrapName': ['remixed', 'Level_TileFireTrap'],
  'Level.paralyticTrapName': ['remixed', 'Level_TileParalyticTrap'],
  'Level.poisonTrapName': ['remixed', 'Level_TilePoisonTrap'],
  'Level.alarmTrapName': ['remixed', 'Level_TileAlarmTrap'],
  'Level.lightningTrapName': {
    from: ['remixed', 'LightningTrap_Name'],
    edits: [['perangkap panahan', 'Perangkap']],
    reason: '对照英文订正并统一术语',
  },
  'Level.grippingTrapName': ['remixed', 'Level_TileGrippingTrap'],
  'Level.summoningTrapName': ['remixed', 'Level_TileSummoningTrap'],
  'Level.inactiveTrapName': { own: '自译，未经母语者审校' },
  'Level.bookshelfName': ['remixed', 'Level_TileBookshelf'],
  'Level.alchemyName': ['remixed', 'Level_TileAlchemy'],
  'Level.chasmDesc': { own: '自译，未经母语者审校' },
  'Level.waterDesc': {
    from: ['remixed', 'Level_TileDescWater'],
    edits: [
      [
        'terbakar lompat ke dalam air untuk padamkan',
        'anda terbakar, pijaklah ke dalam air untuk memadamkan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Level.entranceDesc': {
    from: ['remixed', 'Level_TileDescEntrance'],
    edits: [['menuju ke bahagian atas kedalaman.', 'naik ke aras atas.']],
    reason: '对照英文订正并统一术语',
  },
  'Level.exitDesc': {
    from: ['remixed', 'Level_TileDescExit'],
    edits: [['menuju ke bahagian bawah kedalaman.', 'turun ke aras bawah.']],
    reason: '对照英文订正并统一术语',
  },
  'Level.embersDesc': ['remixed', 'Level_TileDescEmbers'],
  'Level.highGrassDesc': ['remixed', 'Level_TileDescHighGrass'],
  'Level.lockedDoorDesc': ['remixed', 'Level_TileDescLockedDoor'],
  'Level.lockedExitDesc': {
    from: ['remixed', 'Level_TileDescLockedExit'],
    edits: [['berat menutup lalui tangga ke arah', 'besi yang berat menghalang tangga ke']],
    reason: '对照英文订正并统一术语',
  },
  'Level.barricadeDesc': { own: '自译，未经母语者审校' },
  'Level.signDesc': { own: '自译，未经母语者审校' },
  'Level.trapDesc': {
    from: ['remixed', 'Level_TileDescTrap'],
    edits: [
      [
        'pada salah satu plat tekanan tersembunyi akan aktifkan jerangkap.',
        'plat tekanan tersembunyi akan mengaktifkan perangkap.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Level.inactiveTrapDesc': {
    from: ['remixed', 'Level_TileDescInactiveTrap'],
    edits: [
      [
        'telah dirungkai sebelum ini dan tidak lagi merbahaya.',
        'ini sudah tercetus sebelum ini dan tidak lagi berbahaya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Level.statueDesc': {
    from: ['remixed', 'Level_TileDescStatue'],
    edits: [
      [
        'Ada orang mahu hias tempat ini, tetapi gagal melakukannya.',
        'Jelas ada orang yang mahu menghias tempat ini, tetapi gagal.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Level.alchemyDesc': ['remixed', 'Level_TileDescAlchemy'],
  'Level.emptyWellDesc': ['remixed', 'Level_TileDescEmptyWell'],
  'SewerLevel.waterName': ['remixed', 'Sewer_TileWater'],
  'SewerLevel.emptyDecoDesc': ['remixed', 'Sewer_TileDescDeco'],
  'SewerLevel.bookshelfDesc': {
    from: ['remixed', 'Sewer_TileDescBookshelf'],
    edits: [
      [
        'dipenuhi dengan buku murah yang tak berguna. Bolehkan ia dibakar?',
        'sarat dengan buku murahan yang tidak berguna. Agaknya boleh terbakar?',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'SewerBossLevel.waterName': ['remixed', 'Sewer_TileWater'],
  'SewerBossLevel.emptyDecoDesc': ['remixed', 'Sewer_TileDescDeco'],
  'PrisonLevel.waterName': ['remixed', 'Prison_TileWater'],
  'PrisonLevel.emptyDecoDesc': {
    from: ['remixed', 'Prison_TileDescDeco'],
    edits: [['titisan darah lama di atas', 'kesan darah lama di']],
    reason: '对照英文订正并统一术语',
  },
  'PrisonLevel.bookshelfDesc': {
    from: ['remixed', 'Prison_TileDescBookshelf'],
    edits: [
      [
        'Ia berkemungkinan sisa-sisa perpustakaan penjara. Ada kesan',
        'Ini mungkin sisa perpustakaan penjara. Agaknya boleh',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PrisonBossLevel.waterName': ['remixed', 'Prison_TileWater'],
  'PrisonBossLevel.emptyDecoDesc': {
    from: ['remixed', 'Prison_TileDescDeco'],
    edits: [['titisan darah lama di atas', 'kesan darah lama di']],
    reason: '对照英文订正并统一术语',
  },
  'CavesLevel.grassName': {
    from: ['remixed', 'Caves_TileGrass'],
    edits: [['berpendarflour', 'berpendar']],
    reason: '对照英文订正并统一术语',
  },
  'CavesLevel.highGrassName': {
    from: ['remixed', 'Caves_TileHighGrass'],
    edits: [['berpendarflour', 'berpendar']],
    reason: '对照英文订正并统一术语',
  },
  'CavesLevel.waterName': {
    from: ['remixed', 'Caves_TileWater'],
    edits: [['sejuk membeku', 'yang sejuk membeku.']],
    reason: '对照英文订正并统一术语',
  },
  'CavesLevel.entranceDesc': { own: '自译，未经母语者审校' },
  'CavesLevel.exitDesc': {
    from: ['remixed', 'Caves_TileDescExit'],
    edits: [['menuju ke bahagian bawah kedalaman.', 'panjat turun ke aras bawah.']],
    reason: '对照英文订正并统一术语',
  },
  'CavesLevel.highGrassDesc': ['remixed', 'Caves_TileDescHighGrass'],
  'CavesLevel.wallDecoDesc': { own: '自译，未经母语者审校' },
  'CavesLevel.bookshelfDesc': ['remixed', 'Caves_TileDescBookshelf'],
  'CavesBossLevel.grassName': {
    from: ['remixed', 'Caves_TileGrass'],
    edits: [['berpendarflour', 'berpendar']],
    reason: '对照英文订正并统一术语',
  },
  'CavesBossLevel.highGrassName': {
    from: ['remixed', 'Caves_TileHighGrass'],
    edits: [['berpendarflour', 'berpendar']],
    reason: '对照英文订正并统一术语',
  },
  'CavesBossLevel.waterName': {
    from: ['remixed', 'Caves_TileWater'],
    edits: [['sejuk membeku', 'yang sejuk membeku.']],
    reason: '对照英文订正并统一术语',
  },
  'CavesBossLevel.entranceDesc': { own: '自译，未经母语者审校' },
  'CavesBossLevel.exitDesc': {
    from: ['remixed', 'Caves_TileDescExit'],
    edits: [['menuju ke bahagian bawah kedalaman.', 'panjat turun ke aras bawah.']],
    reason: '对照英文订正并统一术语',
  },
  'CavesBossLevel.highGrassDesc': ['remixed', 'Caves_TileDescHighGrass'],
  'CavesBossLevel.wallDecoDesc': { own: '自译，未经母语者审校' },
  'CityLevel.waterName': ['remixed', 'City_TileWater'],
  'CityLevel.highGrassName': ['remixed', 'City_TileHighGrass'],
  'CityLevel.entranceDesc': {
    from: ['remixed', 'City_TileDescEntrance'],
    edits: [['menuju ke bahagian atas kedalaman.', 'naik ke aras atas.']],
    reason: '对照英文订正并统一术语',
  },
  'CityLevel.exitDesc': { own: '自译，未经母语者审校' },
  'CityLevel.decoDesc': ['remixed', 'City_TileDescDeco'],
  'CityLevel.carpetDesc': ['remixed', 'City_TileDescEmptySP'],
  'CityLevel.statueDesc': {
    from: ['remixed', 'City_TileDescStatue'],
    edits: [
      [
        'yang menyerupai orang kenit berdiri gagah seakan-akan seorang adiwira.',
        'ini menggambarkan seorang kerdil berdiri dalam gaya wira.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'CityLevel.bookshelfDesc': ['remixed', 'City_TileDescBookshelf'],
  'CityBossLevel.waterName': ['remixed', 'City_TileWater'],
  'CityBossLevel.highGrassName': ['remixed', 'City_TileHighGrass'],
  'CityBossLevel.entranceDesc': {
    from: ['remixed', 'City_TileDescEntrance'],
    edits: [['menuju ke bahagian atas kedalaman.', 'naik ke aras atas.']],
    reason: '对照英文订正并统一术语',
  },
  'CityBossLevel.exitDesc': { own: '自译，未经母语者审校' },
  'CityBossLevel.decoDesc': ['remixed', 'City_TileDescDeco'],
  'CityBossLevel.carpetDesc': ['remixed', 'City_TileDescEmptySP'],
  'CityBossLevel.statueDesc': {
    from: ['remixed', 'City_TileDescStatue'],
    edits: [
      [
        'yang menyerupai orang kenit berdiri gagah seakan-akan seorang adiwira.',
        'ini menggambarkan seorang kerdil berdiri dalam gaya wira.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'CityBossLevel.bookshelfDesc': ['remixed', 'City_TileDescBookshelf'],
  'LastShopLevel.waterName': ['remixed', 'LastShopLevel_TileWater'],
  'LastShopLevel.highGrassName': ['remixed', 'LastShopLevel_TileHighGrass'],
  'LastShopLevel.entranceDesc': {
    from: ['remixed', 'LastShopLevel_TileDescEntrance'],
    edits: [['menuju ke bahagian atas kedalaman.', 'naik ke aras atas.']],
    reason: '对照英文订正并统一术语',
  },
  'LastShopLevel.exitDesc': ['remixed', 'LastShopLevel_TileDescExit'],
  'LastShopLevel.decoDesc': ['remixed', 'LastShopLevel_TileDescDeco'],
  'LastShopLevel.carpetDesc': ['remixed', 'LastShopLevel_TileDescEmptySP'],
  'HallsLevel.waterName': ['remixed', 'Halls_TileWater'],
  'HallsLevel.grassName': ['remixed', 'Halls_TileGrass'],
  'HallsLevel.highGrassName': ['remixed', 'Halls_TileHighGrass'],
  'HallsLevel.statueName': ['remixed', 'Halls_TileStatue'],
  'HallsLevel.waterDesc': ['remixed', 'Halls_TileDescWater'],
  'HallsLevel.statueDesc': {
    from: ['remixed', 'Halls_TileDescStatue'],
    edits: [
      [
        'dari tengkorak manusia. Mengerikan tetapi hebat.',
        'daripada tengkorak makhluk humanoid sebenar. Hebat.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HallsLevel.bookshelfDesc': {
    from: ['remixed', 'Halls_TileDescBookshelf'],
    edits: [
      [
        'Buku dalam bahasa purba kelihatan ada bekas terbakar',
        'Buku-buku berbahasa purba membara perlahan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HallsBossLevel.waterName': ['remixed', 'Halls_TileWater'],
  'HallsBossLevel.grassName': ['remixed', 'Halls_TileGrass'],
  'HallsBossLevel.highGrassName': ['remixed', 'Halls_TileHighGrass'],
  'HallsBossLevel.statueName': ['remixed', 'Halls_TileStatue'],
  'HallsBossLevel.waterDesc': ['remixed', 'Halls_TileDescWater'],
  'HallsBossLevel.statueDesc': {
    from: ['remixed', 'Halls_TileDescStatue'],
    edits: [
      [
        'dari tengkorak manusia. Mengerikan tetapi hebat.',
        'daripada tengkorak makhluk humanoid sebenar. Hebat.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LastLevel.waterName': ['remixed', 'LastLevel_TileWater'],
  'LastLevel.grassName': ['remixed', 'LastLevel_TileGrass'],
  'LastLevel.highGrassName': ['remixed', 'LastLevel_TileHighGrass'],
  'LastLevel.statueName': ['remixed', 'LastLevel_TileStatue'],
  'LastLevel.waterDesc': ['remixed', 'LastLevel_TileDescWater'],
  'LastLevel.statueDesc': {
    from: ['remixed', 'LastLevel_TileDescStatue'],
    edits: [
      [
        'dari tengkorak manusia. Mengerikan tetapi hebat.',
        'daripada tengkorak makhluk humanoid sebenar. Hebat.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
