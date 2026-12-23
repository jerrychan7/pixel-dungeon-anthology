// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Level.hiddenPlate': {
    from: ['remixed', 'Level_HiddenPlate'],
    edits: [['Satu plat tekanan tersembunyi berklik!', 'Plat tekanan tersembunyi berbunyi klik!']],
    reason: '改顺，berklik 不是词',
  },
  'Level.chasmName': ['remixed', 'Chasm_Chasm'],
  'Level.floorName': ['remixed', 'Level_TileFloor'],
  'Level.grassName': ['remixed', 'Level_TileGrass'],
  'Level.waterName': ['remixed', 'Level_TileWater'],
  'Level.wallName': ['remixed', 'Level_TileWall'],
  'Level.closedDoorName': ['remixed', 'Level_TileClosedDoor'],
  'Level.openDoorName': {
    from: ['remixed', 'Level_TileOpenDoor'],
    edits: [['terbuk', 'terbuka']],
    reason: 'terbuk 漏字母',
  },
  'Level.entranceName': {
    from: ['remixed', 'Level_TileEntrance'],
    edits: [['Jalan masuk kedalaman', 'Pintu masuk aras']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
  'Level.exitName': {
    from: ['remixed', 'Level_TileExit'],
    edits: [['Jalan keluar kedalaman', 'Pintu keluar aras']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
  'Level.embersName': ['remixed', 'Level_TileEmbers'],
  'Level.lockedDoorName': ['remixed', 'Level_TileLockedDoor'],
  'Level.pedestalName': ['remixed', 'Level_TilePedestal'],
  'Level.barricadeName': ['remixed', 'Level_TileBarricade'],
  'Level.highGrassName': ['remixed', 'Level_TileHighGrass'],
  'Level.lockedExitName': {
    from: ['remixed', 'Level_TileLockedExit'],
    edits: [['Jalan keluar kedalaman', 'Pintu keluar aras']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
  'Level.unlockedExitName': {
    from: ['remixed', 'Level_TileUnlockedExit'],
    edits: [['Jalan keluar kedalaman', 'Pintu keluar aras']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
  'Level.signName': ['remixed', 'Level_TileSign'],
  'Level.wellName': ['remixed', 'Level_TileWell'],
  'Level.emptyWellName': ['remixed', 'Level_TileEmptyWell'],
  'Level.statueName': ['remixed', 'Level_TileStatue'],
  'Level.toxicTrapName': {
    from: ['remixed', 'Level_TileToxicTrap'],
    edits: [['beracun', 'toksik']],
    reason: '毒气用 gas toksik，和中毒 racun 分开',
  },
  'Level.fireTrapName': ['remixed', 'Level_TileFireTrap'],
  'Level.paralyticTrapName': ['remixed', 'Level_TileParalyticTrap'],
  'Level.poisonTrapName': ['remixed', 'Level_TilePoisonTrap'],
  'Level.alarmTrapName': ['remixed', 'Level_TileAlarmTrap'],
  'Level.lightningTrapName': ['remixed', 'Level_TileLightningTrap'],
  'Level.grippingTrapName': ['remixed', 'Level_TileGrippingTrap'],
  'Level.summoningTrapName': ['remixed', 'Level_TileSummoningTrap'],
  'Level.inactiveTrapName': {
    from: ['remixed', 'Level_TileInactiveTrap'],
    edits: [['berpicu', 'yang sudah dicetuskan']],
    reason: 'berpicu 是“带扳机的”，不是已触发',
  },
  'Level.bookshelfName': ['remixed', 'Level_TileBookshelf'],
  'Level.alchemyName': ['remixed', 'Journal_Alchemy'],
  'Level.chasmDesc': {
    from: ['remixed', 'Level_TileDescChasm'],
    edits: [['Anda tidak nampak apa-apa di dasarnya.', 'Dasarnya tidak kelihatan.']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Level.waterDesc': {
    from: ['remixed', 'Level_TileDescWater'],
    edits: [
      [
        'terbakar lompat ke dalam air untuk padamkan',
        'anda terbakar, masuklah ke dalam air untuk memadamkan',
      ],
    ],
    reason: '来源的 lompat 改为走进，并补主语',
  },
  'Level.entranceDesc': {
    from: ['remixed', 'Level_TileDescEntrance'],
    edits: [['menuju ke bahagian atas kedalaman.', 'naik ke aras atas.']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
  'Level.exitDesc': {
    from: ['remixed', 'Level_TileDescExit'],
    edits: [['menuju ke bahagian bawah kedalaman.', 'turun ke aras bawah.']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
  'Level.embersDesc': ['remixed', 'Level_TileDescEmbers'],
  'Level.highGrassDesc': ['remixed', 'Level_TileDescHighGrass'],
  'Level.lockedDoorDesc': ['remixed', 'Level_TileDescLockedDoor'],
  'Level.lockedExitDesc': {
    from: ['remixed', 'Level_TileDescLockedExit'],
    edits: [['berat menutup lalui tangga ke arah', 'besi yang berat menghalang tangga ke']],
    reason: 'lalui、jerangkap 等写错',
  },
  'Level.barricadeDesc': {
    from: ['remixed', 'Level_TileDescBarricade'],
    edits: [
      [
        'telah dipalang dengan kukuh tetapi telah lama kering. Mahu membakanya?',
        'ini terpasang kukuh tetapi sudah kering selepas bertahun-tahun. Agaknya boleh terbakar?',
      ],
    ],
    reason: '来源把“会不会烧得着”说成要不要烧或烧过的痕迹',
  },
  'Level.signDesc': { own: '自译，未经母语者审校' },
  'Level.trapDesc': {
    from: ['remixed', 'Level_TileDescTrap'],
    edits: [
      [
        'pada salah satu plat tekanan tersembunyi akan aktifkan jerangkap.',
        'plat tekanan tersembunyi akan mengaktifkan perangkap.',
      ],
    ],
    reason: 'lalui、jerangkap 等写错',
  },
  'Level.inactiveTrapDesc': {
    from: ['remixed', 'Level_TileDescInactiveTrap'],
    edits: [
      [
        'telah dirungkai sebelum ini dan tidak lagi merbahaya.',
        'ini sudah tercetus sebelum ini dan tidak lagi berbahaya.',
      ],
    ],
    reason: 'berbahaya 拼成了 merbahaya',
  },
  'Level.statueDesc': {
    from: ['remixed', 'Level_TileDescStatue'],
    edits: [
      [
        'Ada orang mahu hias tempat ini, tetapi gagal melakukannya.',
        'Jelas ada orang yang mahu menghias tempat ini, tetapi gagal.',
      ],
    ],
    reason: 'lalui、jerangkap 等写错',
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
    reason: '来源把“会不会烧得着”说成要不要烧或烧过的痕迹',
  },
  'SewerBossLevel.waterName': ['remixed', 'Sewer_TileWater'],
  'SewerBossLevel.emptyDecoDesc': ['remixed', 'Sewer_TileDescDeco'],
  'PrisonLevel.waterName': ['remixed', 'Prison_TileWater'],
  'PrisonLevel.emptyDecoDesc': {
    from: ['remixed', 'Prison_TileDescDeco'],
    edits: [['titisan darah lama di atas', 'kesan darah lama di']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'PrisonLevel.bookshelfDesc': {
    from: ['remixed', 'Prison_TileDescBookshelf'],
    edits: [
      [
        'Ia berkemungkinan sisa-sisa perpustakaan penjara. Ada kesan',
        'Ini mungkin sisa perpustakaan penjara. Agaknya boleh',
      ],
    ],
    reason: '来源把“会不会烧得着”说成要不要烧或烧过的痕迹',
  },
  'PrisonBossLevel.waterName': ['remixed', 'Prison_TileWater'],
  'PrisonBossLevel.emptyDecoDesc': {
    from: ['remixed', 'Prison_TileDescDeco'],
    edits: [['titisan darah lama di atas', 'kesan darah lama di']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'CavesLevel.grassName': {
    from: ['remixed', 'Caves_TileGrass'],
    edits: [['berpendarflour', 'berpendar']],
    reason: 'berpendar 后面多写了 flour',
  },
  'CavesLevel.highGrassName': {
    from: ['remixed', 'Caves_TileHighGrass'],
    edits: [['berpendarflour', 'berpendar']],
    reason: 'berpendar 后面多写了 flour',
  },
  'CavesLevel.waterName': {
    from: ['remixed', 'Caves_TileWater'],
    edits: [['sejuk membeku', 'yang sejuk membeku.']],
    reason: '补句号',
  },
  'CavesLevel.entranceDesc': {
    from: ['remixed', 'Caves_TileDescEntrance'],
    edits: [['menuju ke bahagian atas kedalaman.', 'panjat naik ke aras atas.']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
  'CavesLevel.exitDesc': {
    from: ['remixed', 'Caves_TileDescExit'],
    edits: [['menuju ke bahagian bawah kedalaman.', 'panjat turun ke aras bawah.']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
  'CavesLevel.highGrassDesc': ['remixed', 'Caves_TileDescHighGrass'],
  'CavesLevel.wallDecoDesc': {
    from: ['remixed', 'Caves_TileDescDeco'],
    edits: [
      [
        'Ada telerang bijih yang kelihatan menonjol di atas dinding. Adakah ia Emas?',
        'Kelihatan telerang bijih di dinding. Emaskah itu?',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'CavesLevel.bookshelfDesc': ['remixed', 'Caves_TileDescBookshelf'],
  'CavesBossLevel.grassName': {
    from: ['remixed', 'Caves_TileGrass'],
    edits: [['berpendarflour', 'berpendar']],
    reason: 'berpendar 后面多写了 flour',
  },
  'CavesBossLevel.highGrassName': {
    from: ['remixed', 'Caves_TileHighGrass'],
    edits: [['berpendarflour', 'berpendar']],
    reason: 'berpendar 后面多写了 flour',
  },
  'CavesBossLevel.waterName': {
    from: ['remixed', 'Caves_TileWater'],
    edits: [['sejuk membeku', 'yang sejuk membeku.']],
    reason: '补句号',
  },
  'CavesBossLevel.entranceDesc': {
    from: ['remixed', 'Caves_TileDescEntrance'],
    edits: [['menuju ke bahagian atas kedalaman.', 'panjat naik ke aras atas.']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
  'CavesBossLevel.exitDesc': {
    from: ['remixed', 'Caves_TileDescExit'],
    edits: [['menuju ke bahagian bawah kedalaman.', 'panjat turun ke aras bawah.']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
  'CavesBossLevel.highGrassDesc': ['remixed', 'Caves_TileDescHighGrass'],
  'CavesBossLevel.wallDecoDesc': {
    from: ['remixed', 'Caves_TileDescDeco'],
    edits: [
      [
        'Ada telerang bijih yang kelihatan menonjol di atas dinding. Adakah ia Emas?',
        'Kelihatan telerang bijih di dinding. Emaskah itu?',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'CityLevel.waterName': ['remixed', 'City_TileWater'],
  'CityLevel.highGrassName': ['remixed', 'City_TileHighGrass'],
  'CityLevel.entranceDesc': {
    from: ['remixed', 'City_TileDescEntrance'],
    edits: [['menuju ke bahagian atas kedalaman.', 'naik ke aras atas.']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
  'CityLevel.exitDesc': {
    from: ['remixed', 'City_TileDescExit'],
    edits: [['Tangga menuju ke bahagian atas kedalaman.', 'Tanjakan turun ke aras bawah.']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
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
    reason: 'orang kenit 和种族名 orang kerdil 不一',
  },
  'CityLevel.bookshelfDesc': ['remixed', 'City_TileDescBookshelf'],
  'CityBossLevel.waterName': ['remixed', 'City_TileWater'],
  'CityBossLevel.highGrassName': ['remixed', 'City_TileHighGrass'],
  'CityBossLevel.entranceDesc': {
    from: ['remixed', 'City_TileDescEntrance'],
    edits: [['menuju ke bahagian atas kedalaman.', 'naik ke aras atas.']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
  'CityBossLevel.exitDesc': {
    from: ['remixed', 'City_TileDescExit'],
    edits: [['Tangga menuju ke bahagian atas kedalaman.', 'Tanjakan turun ke aras bawah.']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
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
    reason: 'orang kenit 和种族名 orang kerdil 不一',
  },
  'CityBossLevel.bookshelfDesc': ['remixed', 'City_TileDescBookshelf'],
  'LastShopLevel.waterName': ['remixed', 'City_TileWater'],
  'LastShopLevel.highGrassName': ['remixed', 'City_TileHighGrass'],
  'LastShopLevel.entranceDesc': {
    from: ['remixed', 'City_TileDescEntrance'],
    edits: [['menuju ke bahagian atas kedalaman.', 'naik ke aras atas.']],
    reason: '来源把上层、下层说成这一层的上部、下部',
  },
  'LastShopLevel.exitDesc': ['remixed', 'LastShopLevel_TileDescExit'],
  'LastShopLevel.decoDesc': ['remixed', 'City_TileDescDeco'],
  'LastShopLevel.carpetDesc': ['remixed', 'City_TileDescEmptySP'],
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
    reason: 'humanoid 被译成人类',
  },
  'HallsLevel.bookshelfDesc': {
    from: ['remixed', 'Halls_TileDescBookshelf'],
    edits: [
      [
        'Buku dalam bahasa purba kelihatan ada bekas terbakar',
        'Buku-buku berbahasa purba membara perlahan',
      ],
    ],
    reason: '正在闷烧被说成有烧过的痕迹',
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
    reason: 'humanoid 被译成人类',
  },
  'LastLevel.waterName': ['remixed', 'Halls_TileWater'],
  'LastLevel.grassName': ['remixed', 'Halls_TileGrass'],
  'LastLevel.highGrassName': ['remixed', 'Halls_TileHighGrass'],
  'LastLevel.statueName': ['remixed', 'Halls_TileStatue'],
  'LastLevel.waterDesc': ['remixed', 'Halls_TileDescWater'],
  'LastLevel.statueDesc': {
    from: ['remixed', 'Halls_TileDescStatue'],
    edits: [
      [
        'dari tengkorak manusia. Mengerikan tetapi hebat.',
        'daripada tengkorak makhluk humanoid sebenar. Hebat.',
      ],
    ],
    reason: 'humanoid 被译成人类',
  },
} satisfies TranslationSources<typeof en>;
