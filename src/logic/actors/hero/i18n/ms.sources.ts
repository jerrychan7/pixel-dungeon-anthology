// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Hero.name': ['remixed', 'Hero_Name'],
  'Hero.levelUp': ['remixed', 'Hero_LevelUp'],
  'Hero.catchFire': ['remixed', 'Hero_StaBurning'],
  'Hero.paralysed': ['remixed', 'Hero_StaParalysis'],
  'Hero.poisoned': ['remixed', 'Hero_StaPoison'],
  'Hero.ooze': {
    from: ['remixed', 'Hero_StaOoze'],
    edits: [['mengakis badan anda. Basuh sekarang juga!', 'menghakis daging anda. Basuhlah!']],
    reason: '腐蚀黏液和状态名 Lendir Kaustik 统一，并订正 mengakis',
  },
  'Hero.cantMove': ['remixed', 'Hero_StaRoots'],
  'Hero.weakened': ['remixed', 'Hero_StaWeakness'],
  'Hero.blinded': {
    from: ['remixed', 'Hero_StaBlindness'],
    edits: [['Anda', 'Mata anda']],
    reason: '英文说的是眼睛失明',
  },
  'Hero.furious': {
    from: ['remixed', 'Hero_StaFury'],
    edits: [['marah!', 'berang!']],
    reason: 'marah 是生气，状态名是 Berang',
  },
  'Hero.furiousStatus': ['remixed', 'Hero_StaFurious'],
  'Hero.charmed': ['remixed', 'Hero_StaCharm'],
  'Hero.crippled': {
    from: ['remixed', 'Hero_StaCripple'],
    edits: [['telah dilumpukan!', 'menjadi tempang!']],
    reason: 'dilumpukan 拼错，且和麻痹重名',
  },
  'Hero.bleeding': ['remixed', 'Hero_StaBleeding'],
  'Hero.spinning': {
    from: ['remixed', 'Hero_StaVertigo'],
    edits: [
      [
        'Anda menjadi keliru dan seolah-olah sekeliling anda berpusing!',
        'Semuanya berpusing di sekeliling anda!',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Hero.leave': {
    from: ['remixed', 'Hero_Leave'],
    edits: [
      [
        'Anda tidak sepatutnya tinggalkan Dungeon Remixed',
        'Orang tidak boleh meninggalkan Pixel Dungeon',
      ],
    ],
    reason: '来源写的是它自己的游戏名',
  },
  'Hero.somethingElse': {
    from: ['remixed', 'Hero_SomethingElse'],
    edits: [['di', 'yang lain di']],
    reason: '来源漏了 else（别的东西）',
  },
  'Hero.lockedChest': ['remixed', 'Hero_LockedChest'],
  'Hero.lockedDoor': ['remixed', 'Hero_LockedDoor'],
  'Hero.noticed': ['remixed', 'Hero_NoticedSmth'],
  'Hero.search': ['remixed', 'Hero_Search'],
  'Hero.newLevel': {
    from: ['remixed', 'Hero_NewLevel'],
    edits: [
      [
        'aras %d! Sekarang anda lebih sihat dan lebih fokus. Lebih mudah anda menyerang pihak',
        'tahap {level}! Kini anda lebih sihat dan lebih fokus. Lebih mudah untuk anda memukul',
      ],
    ],
    reason: '来源把角色升级说成进入第几层',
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
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'WndResurrect.yes': {
    from: ['remixed', 'WndResurrect_Yes'],
    edits: [['Saya', 'saya']],
    reason: '句中不大写',
  },
  'WndResurrect.no': ['remixed', 'WndResurrect_No'],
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
    reason: '升级统一叫 naik taraf',
  },
  'HeroClass.warriorPerk3': {
    from: ['remixed', 'HeroClass_WarPerks_2'],
    edits: [['mengendalikan senjata bermisil.', 'menggunakan senjata lontar.']],
    reason: '武器叫 senjata lontar，misil 指导弹',
  },
  'HeroClass.warriorPerk4': {
    from: ['remixed', 'HeroClass_WarPerks_3'],
    edits: [
      [
        'jenis makanan dapat memulihkan tenaga hayat bila',
        'makanan memulihkan sedikit hayat apabila',
      ],
    ],
    reason: '来源句子不通顺，改顺并和“生命”叫法统一',
  },
  'HeroClass.warriorPerk5': {
    from: ['remixed', 'HeroClass_WarPerks_4'],
    edits: [['dapat dikenal pasti pada awal pengembaraan.', 'dikenal pasti sejak awal.']],
    reason: '来源说冒险开始时“可以被鉴定”，英文是一开始就已鉴定',
  },
  'HeroClass.mage': ['remixed', 'HeroClass_Mag'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [
      [
        'Ajaib. Tongkat sakti ini boleh "dinyahsihirkan" supaya dapat ditatar menjadi tongkat sakti',
        'Magik yang unik. Tongkat sakti ini kemudiannya boleh "dinyahsihir" untuk menaik taraf tongkat sakti yang',
      ],
    ],
    reason: '升级统一叫 naik taraf',
  },
  'HeroClass.magePerk2': ['remixed', 'HeroClass_MagPerks_1'],
  'HeroClass.magePerk3': {
    from: ['remixed', 'HeroClass_MagPerks_2'],
    edits: [
      [
        'Bila makan, apa jua makanan dapat memulihkan 1 cas untuk semua jenis tongkat sakti di dalam simpanan.',
        'Apabila dimakan, apa jua makanan memulihkan 1 cas untuk semua tongkat sakti dalam beg.',
      ],
    ],
    reason: '来源句子不通顺，改顺并和“生命”叫法统一',
  },
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [
      [
        'oleh gunakan tongkat sakti sebagai senjata tempur.',
        'boleh menggunakan tongkat sakti sebagai senjata jarak dekat.',
      ],
    ],
    reason: 'oleh 应是 boleh，近战说 jarak dekat',
  },
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [
      [
        'pengecaman dapat dikenal pasti pada awal pengembaraan.',
        'Pengecaman sudah dikenal pasti sejak awal.',
      ],
    ],
    reason: '来源说冒险开始时“可以被鉴定”，英文是一开始就已鉴定',
  },
  'HeroClass.rogue': {
    from: ['remixed', 'HeroClass_Rog'],
    edits: [['gasar', 'pengembara']],
    reason: 'penyamun 是强盗，填进称呼会骂人，职业名用 pengembara',
  },
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [['Gasar', 'Pengembara']],
    reason: 'penyamun 是强盗，填进称呼会骂人，职业名用 pengembara',
  },
  'HeroClass.roguePerk2': {
    from: ['remixed', 'HeroClass_RogPerks_1'],
    edits: [
      [
        'Gasar boleh mengenal pasti jenis cincin setelah disarung ke jari.',
        'Pengembara mengenal pasti jenis cincin sebaik memakainya.',
      ],
    ],
    reason: 'penyamun 是强盗，填进称呼会骂人，职业名用 pengembara',
  },
  'HeroClass.roguePerk3': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk4': {
    from: ['remixed', 'HeroClass_RogPerks_3'],
    edits: [['Gasar cekap', 'Pengembara mahir']],
    reason: 'penyamun 是强盗，填进称呼会骂人，职业名用 pengembara',
  },
  'HeroClass.roguePerk5': {
    from: ['remixed', 'HeroClass_RogPerks_4'],
    edits: [['Gasar dapat', 'Pengembara boleh']],
    reason: 'penyamun 是强盗，填进称呼会骂人，职业名用 pengembara',
  },
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [['boleh dikenal pasti pada awal pengembaraan.', 'sudah dikenal pasti sejak awal.']],
    reason: '来源说冒险开始时“可以被鉴定”，英文是一开始就已鉴定',
  },
  'HeroClass.huntress': ['remixed', 'HeroClass_Hun'],
  'HeroClass.huntressPerk1': ['remixed', 'HeroClass_HunPerks_0'],
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [['boleh ditatar yang unik.', 'unik yang boleh dinaik taraf.']],
    reason: '升级统一叫 naik taraf',
  },
  'HeroClass.huntressPerk3': {
    from: ['remixed', 'HeroClass_HunPerks_2'],
    edits: [
      [
        'cekap mengendalikan senjata misil dan mendapat bonus kecederaan atas kekuatan luar biasa ketika',
        'mahir menggunakan senjata lontar dan mendapat bonus kecederaan daripada lebihan Kekuatan apabila',
      ],
    ],
    reason: '武器叫 senjata lontar，misil 指导弹',
  },
  'HeroClass.huntressPerk4': {
    from: ['remixed', 'HeroClass_HunPerks_3'],
    edits: [['tenaga', 'banyak']],
    reason: '来源句子不通顺，改顺并和“生命”叫法统一',
  },
  'HeroClass.huntressPerk5': {
    from: ['remixed', 'HeroClass_HunPerks_4'],
    edits: [
      [
        'kehadiran raksaksa berhampiran walaupun ia tersembunyi disebalik',
        'raksasa berhampiran walaupun ia tersembunyi di sebalik',
      ],
    ],
    reason: 'raksasa 拼成了 raksaksa；介词 di 应分写',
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
    reason: '介词 di 应分写',
  },
  'HeroSubClass.berserker': ['remixed', 'HeroSubClass_NameBers'],
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [
      [
        'Jika mendapat cedera parah, _Berserker_ menjadi marah gila yang dapat meningkatkan output kecederaan yang dikenakan kepada pihak musuh.',
        'Apabila cedera parah, _Berserker_ memasuki keadaan berang yang meningkatkan kecederaan serangannya dengan ketara.',
      ],
      [
        'Apabila ',
        'Semakin ramai musuh yang mengepung _Berserker_, semakin pantas dia menyerang. Apabila ',
      ],
    ],
    reason:
      '来源的 output kecederaan 是生造说法；1.9.2a 在前面加了一句，这一句自译，未经母语者审校',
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
    reason: 'nafsu laparnya 指食欲，这里是消除饥饿',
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
    reason: '介词 di 应分写',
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
    reason: 'melakkan 拼错',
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
    reason: 'raksasa 拼成了 raksaksa',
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
    reason: '护甲叫 zirah，perisai 是盾',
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
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'Backpack.name': ['remixed', 'Belongings_Name'],
} satisfies TranslationSources<typeof en>;
