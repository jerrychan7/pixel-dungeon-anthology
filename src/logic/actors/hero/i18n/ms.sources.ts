// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Hero.name': ['remixed', 'Hero_Name'],
  'Hero.levelUp': { own: '自译，未经母语者审校' },
  'Hero.catchFire': { own: '自译，未经母语者审校' },
  'Hero.paralysed': { own: '自译，未经母语者审校' },
  'Hero.poisoned': ['remixed', 'Hero_StaPoison'],
  'Hero.ooze': {
    from: ['remixed', 'Hero_StaOoze'],
    edits: [
      [
        'kaustik mengakis badan anda. Basuh sekarang juga!',
        'kakisan menghakis daging anda. Basuhlah!',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Hero.cantMove': ['remixed', 'Hero_StaRoots'],
  'Hero.weakened': ['remixed', 'Hero_StaWeakness'],
  'Hero.blinded': {
    from: ['remixed', 'Hero_StaBlindness'],
    edits: [['Anda', 'Mata anda']],
    reason: '对照英文订正并统一术语',
  },
  'Hero.furious': {
    from: ['remixed', 'Hero_StaFury'],
    edits: [['marah!', 'berang!']],
    reason: '对照英文订正并统一术语',
  },
  'Hero.furiousStatus': { own: '自译，未经母语者审校' },
  'Hero.charmed': ['remixed', 'Hero_StaCharm'],
  'Hero.crippled': {
    from: ['remixed', 'Hero_StaCripple'],
    edits: [['telah dilumpukan!', 'menjadi tempang!']],
    reason: '对照英文订正并统一术语',
  },
  'Hero.bleeding': ['remixed', 'Hero_StaBleeding'],
  'Hero.spinning': { own: '自译，未经母语者审校' },
  'Hero.leave': {
    from: ['remixed', 'Hero_Leave'],
    edits: [
      [
        'Anda tidak sepatutnya tinggalkan Dungeon Remixed',
        'Orang tidak boleh meninggalkan Pixel Dungeon',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Hero.somethingElse': {
    from: ['remixed', 'Hero_SomethingElse'],
    edits: [['di', 'yang lain di']],
    reason: '对照英文订正并统一术语',
  },
  'Hero.lockedChest': ['remixed', 'Hero_LockedChest'],
  'Hero.lockedDoor': ['remixed', 'Hero_LockedDoor'],
  'Hero.noticed': {
    from: ['remixed', 'Hero_NoticedSmth'],
    edits: [['terasa ada', 'perasan']],
    reason: '对照英文订正并统一术语',
  },
  'Hero.search': ['remixed', 'Hero_Search'],
  'Hero.newLevel': {
    from: ['remixed', 'Hero_NewLevel'],
    edits: [
      [
        'aras %d! Sekarang anda lebih sihat dan lebih fokus. Lebih mudah anda menyerang pihak',
        'tahap {level}! Kini anda lebih sihat dan lebih fokus. Lebih mudah untuk anda memukul',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Hero.youNowHave': ['remixed', 'Hero_YouNowHave'],
  'WndResurrect.message': {
    from: ['remixed', 'WndResurrect_Message'],
    edits: [
      [
        'peluang untuk kuasai kurungan bawah tanah ini. Mahu mencuba lagi?',
        'satu lagi peluang untuk menakluki kurungan bawah tanah ini. Mahu mengambilnya?',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WndResurrect.yes': {
    from: ['remixed', 'WndResurrect_Yes'],
    edits: [['Saya akan terus', 'saya akan']],
    reason: '对照英文订正并统一术语',
  },
  'WndResurrect.no': {
    from: ['remixed', 'WndResurrect_No'],
    edits: [['menarik diri', 'mengalah']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.warrior': ['remixed', 'HeroClass_War'],
  'HeroClass.warriorPerk1': ['remixed', 'HeroClass_WarPerks_0'],
  'HeroClass.warriorPerk2': {
    from: ['remixed', 'HeroClass_WarPerks_1'],
    edits: [
      [
        'boleh "ditempa semula" kemudian untuk ditatar menjadi senjata tempur',
        'kemudiannya boleh "ditempa semula" untuk menaik taraf senjata jarak dekat',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.warriorPerk3': {
    from: ['remixed', 'HeroClass_WarPerks_2'],
    edits: [['mengendalikan senjata bermisil.', 'menggunakan senjata lontar.']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.warriorPerk4': {
    from: ['remixed', 'HeroClass_WarPerks_3'],
    edits: [
      [
        'jenis makanan dapat memulihkan tenaga hayat bila',
        'makanan memulihkan sedikit hayat apabila',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.warriorPerk5': {
    from: ['remixed', 'HeroClass_WarPerks_4'],
    edits: [['dapat dikenal pasti pada awal pengembaraan.', 'dikenal pasti sejak awal.']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.mage': ['remixed', 'HeroClass_Mag'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [
      [
        'Ajaib. Tongkat sakti ini boleh "dinyahsihirkan" supaya dapat ditatar menjadi tongkat sakti',
        'Ajaib yang unik. Tongkat sakti ini kemudiannya boleh "dinyahsihir" untuk menaik taraf tongkat sakti yang',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.magePerk2': {
    from: ['remixed', 'HeroClass_MagPerks_1'],
    edits: [
      ['dapat mengecas semula tongkat sakti mereka', 'mengecas semula tongkat sakti mereka dengan'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.magePerk3': {
    from: ['remixed', 'HeroClass_MagPerks_2'],
    edits: [
      [
        'Bila makan, apa jua makanan dapat memulihkan 1 cas untuk semua jenis tongkat sakti di dalam simpanan.',
        'Apabila dimakan, apa jua makanan memulihkan 1 cas untuk semua tongkat sakti dalam beg.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [
      [
        'oleh gunakan tongkat sakti sebagai senjata tempur.',
        'boleh menggunakan tongkat sakti sebagai senjata jarak dekat.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [
      [
        'pengecaman dapat dikenal pasti pada awal pengembaraan.',
        'Pengecaman sudah dikenal pasti sejak awal.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.rogue': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [['Gasar', 'Penyamun']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.roguePerk2': {
    from: ['remixed', 'HeroClass_RogPerks_1'],
    edits: [
      [
        'Gasar boleh mengenal pasti jenis cincin setelah disarung ke jari.',
        'Penyamun mengenal pasti jenis cincin sebaik memakainya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.roguePerk3': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk4': {
    from: ['remixed', 'HeroClass_RogPerks_3'],
    edits: [['Gasar cekap', 'Penyamun mahir']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.roguePerk5': {
    from: ['remixed', 'HeroClass_RogPerks_4'],
    edits: [['Gasar dapat', 'Penyamun boleh']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [['boleh dikenal pasti pada awal pengembaraan.', 'sudah dikenal pasti sejak awal.']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.huntress': ['remixed', 'HeroClass_Hun'],
  'HeroClass.huntressPerk1': ['remixed', 'HeroClass_HunPerks_0'],
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [['boomerang boleh ditatar yang unik.', 'bumerang unik yang boleh dinaik taraf.']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.huntressPerk3': {
    from: ['remixed', 'HeroClass_HunPerks_2'],
    edits: [
      [
        'cekap mengendalikan senjata misil dan mendapat bonus kecederaan atas kekuatan luar biasa ketika',
        'mahir menggunakan senjata lontar dan mendapat bonus kecederaan daripada lebihan Kekuatan apabila',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.huntressPerk4': {
    from: ['remixed', 'HeroClass_HunPerks_3'],
    edits: [['tenaga', 'banyak']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.huntressPerk5': {
    from: ['remixed', 'HeroClass_HunPerks_4'],
    edits: [
      [
        'kehadiran raksaksa berhampiran walaupun ia tersembunyi disebalik',
        'raksasa berhampiran walaupun ia tersembunyi di sebalik',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.gladiator': ['remixed', 'HeroSubClass_NameGlad'],
  'HeroSubClass.gladiatorDesc': {
    from: ['remixed', 'HeroSubClass_DescGlad'],
    edits: [
      [
        'satu kombo, dimana bagi setiap pukulan yang berjaya dapat hasilkan',
        'kombo, di mana setiap pukulan berjaya yang seterusnya memberikan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.berserker': { own: '自译，未经母语者审校' },
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [
      [
        'Jika mendapat cedera parah, _Berserker_ menjadi marah gila yang dapat meningkatkan output kecederaan yang dikenakan kepada pihak musuh.',
        'Apabila cedera parah, _Pengamuk_ memasuki keadaan berang yang meningkatkan kecederaan serangannya dengan ketara.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.warlock': ['remixed', 'HeroSubClass_NameWarL'],
  'HeroSubClass.warlockDesc': {
    from: ['remixed', 'HeroSubClass_DescWarL'],
    edits: [
      [
        'musuh _Dukun_ memakan rohnya. Ia dapat menyembuhkan kecederaan dan memuaskan nafsu',
        'musuh, _Dukun_ memakan rohnya. Ia menyembuhkan lukanya dan menghilangkan rasa',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.battlemage': ['remixed', 'HeroSubClass_NameBatM'],
  'HeroSubClass.battlemageDesc': {
    from: ['remixed', 'HeroSubClass_DescBatM'],
    edits: [
      [
        'Bila berlawan dengan tongkat sakti ditangannya, _Ahli Sihir Perang_ menambah kecederaan tambahan tetapi bergantung pada bilangan cas semasa. Setiap pukulan yang berjaya dapat memulihkan 1 cas pada tongkat saktinya.',
        'Apabila berlawan dengan tongkat sakti di tangan, _Ahli Sihir Perang_ memberikan kecederaan tambahan bergantung pada bilangan cas semasa. Setiap pukulan yang kena memulihkan 1 cas pada tongkat sakti itu.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.assassin': ['remixed', 'HeroSubClass_NameAssa'],
  'HeroSubClass.assassinDesc': {
    from: ['remixed', 'HeroSubClass_DescAssa'],
    edits: [
      [
        'melakkan serangan mengejut, _Pembunuh_ menambah lagi',
        'melakukan serangan mengejut, _Pembunuh_ memberikan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.freerunner': ['remixed', 'HeroSubClass_NameFreR'],
  'HeroSubClass.freerunnerDesc': {
    from: ['remixed', 'HeroSubClass_DescFreR'],
    edits: [
      [
        'dapat bergerak dua kali ganda lebih cepat berbanding kebanyakan raksaksa. Ketika berlari, beliau lebih sukar dipukul. Untuk kelebihan ini beliau tidak boleh terlebih beban dan tidak berada dalam keadaan kelaparan.',
        'boleh bergerak hampir dua kali lebih pantas daripada kebanyakan raksasa. Ketika berlari, Pelari Bebas jauh lebih sukar dipukul. Syaratnya, dia tidak boleh terlebih beban dan tidak kebuluran.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.sniper': ['remixed', 'HeroSubClass_NameSnip'],
  'HeroSubClass.sniperDesc': {
    from: ['remixed', 'HeroSubClass_DescSnip'],
    edits: [
      [
        'mengenalpasti titik lemah pada perisai pihak musuh, dan dapat menembusi perisai jika menggunakan senjata bermisil.',
        'mengesan titik lemah pada zirah musuh, lalu mengabaikan zirah itu apabila menggunakan senjata lontar.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.warden': ['remixed', 'HeroSubClass_NameWard'],
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [
      [
        'Oleh kerana ada hubungan istimewa dengan alam membolehkan _Pelindung_ ada keupayaan mengumpul titisan embun dan benih tumbuhan. Kebolehan mengayam lalang, dapat menghasilkan perisai berwarna kuning buat',
        'Hubungan erat dengan kuasa alam memberi _Pelindung_ keupayaan mengumpul titisan embun dan benih daripada tumbuhan. Memijak lalang juga memberi mereka zirah',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Backpack.name': ['remixed', 'Belongings_Name'],
} satisfies TranslationSources<typeof en>;
