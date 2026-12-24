// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Hero.name': ['shattered', 'actors.hero.hero.name'],
  'Hero.levelUp': {
    from: ['remixed', 'Hero_LevelUp'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Hero.catchFire': ['shattered', 'actors.buffs.burning.heromsg'],
  'Hero.paralysed': ['shattered', 'actors.buffs.paralysis.heromsg'],
  'Hero.poisoned': ['shattered', 'actors.buffs.poison.heromsg'],
  'Hero.ooze': { own: '自译，未经母语者审校' },
  'Hero.cantMove': ['shattered', 'actors.buffs.roots.heromsg'],
  'Hero.weakened': ['shattered', 'actors.buffs.weakness.heromsg'],
  'Hero.blinded': ['shattered', 'actors.buffs.blindness.heromsg'],
  'Hero.furious': ['shattered', 'actors.buffs.fury.heromsg'],
  'Hero.furiousStatus': ['shattered', 'actors.buffs.fury.name'],
  'Hero.charmed': ['shattered', 'actors.buffs.charm.heromsg'],
  'Hero.crippled': ['shattered', 'actors.buffs.cripple.heromsg'],
  'Hero.bleeding': ['shattered', 'actors.buffs.bleeding.heromsg'],
  'Hero.spinning': {
    from: ['remixed', 'Hero_StaVertigo'],
    edits: [['sekeliling Anda!', 'sekelilingmu!']],
    reason: '称呼统一成 kamu、aku',
  },
  'Hero.leave': {
    from: ['remixed', 'Hero_Leave'],
    edits: [
      [
        'Seseorang tidak begitu saja meninggalkan Remixed',
        'Orang tidak bisa begitu saja meninggalkan Pixel',
      ],
    ],
    reason: '来源写的是它自己的游戏名',
  },
  'Hero.somethingElse': {
    from: ['remixed', 'Hero_SomethingElse'],
    edits: [['lagi', 'yang lain']],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'Hero.lockedChest': {
    from: ['remixed', 'Hero_LockedChest'],
    edits: [['anda', 'kamu']],
    reason: '称呼统一成 kamu、aku',
  },
  'Hero.lockedDoor': {
    from: ['remixed', 'Hero_LockedDoor'],
    edits: [['Anda', 'Kamu']],
    reason: '称呼统一成 kamu、aku',
  },
  'Hero.noticed': {
    from: ['remixed', 'Hero_NoticedSmth'],
    edits: [['Anda', 'Kamu']],
    reason: '称呼统一成 kamu、aku',
  },
  'Hero.search': {
    from: ['remixed', 'Hero_Search'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Hero.newLevel': {
    from: ['remixed', 'Hero_NewLevel'],
    edits: [
      [
        '%d! Sekarang anda lebih segar dan fokus. Lebih mudah untuk anda',
        '{level}! Sekarang kamu lebih sehat dan lebih fokus. Kamu lebih mudah',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Hero.youNowHave': {
    from: ['remixed', 'Hero_YouNowHave'],
    edits: [['Anda punya %s', 'kamu punya {item}']],
    reason: '称呼统一成 kamu、aku',
  },
  'WndResurrect.message': {
    from: ['remixed', 'WndResurrect_Message'],
    edits: [
      [
        'Anda telah mati, tapi Anda diberikan kesempatan lain untuk mengalahkan dungeon ini. Apakah Anda akan',
        'Kamu mati, tetapi diberi kesempatan sekali lagi untuk menaklukkan dungeon ini. Mau',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'WndResurrect.yes': {
    from: ['remixed', 'WndResurrect_Yes'],
    edits: [['saya akan berjuang!', 'aku akan bertarung!']],
    reason: '称呼统一成 kamu、aku',
  },
  'WndResurrect.no': {
    from: ['remixed', 'WndResurrect_No'],
    edits: [['saya', 'aku']],
    reason: '称呼统一成 kamu、aku',
  },
  'HeroClass.warrior': {
    from: ['remixed', 'HeroClass_War'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'HeroClass.warriorPerk1': {
    from: ['remixed', 'HeroClass_WarPerks_0'],
    edits: [['mulai', 'memulai']],
    reason: '来源动词和“远程武器”的说法不准，dilebur 是熔化',
  },
  'HeroClass.warriorPerk2': {
    from: ['remixed', 'HeroClass_WarPerks_1'],
    edits: [
      [
        'mulai dengan pedang pendek unik. Pedang ini dapat "dilebur" nanti untuk memperbaharui senjata jarak pendek lain .',
        'memulai dengan pedang pendek unik. Pedang ini nantinya bisa "ditempa ulang" untuk meningkatkan senjata jarak dekat lain.',
      ],
    ],
    reason: '来源动词和“远程武器”的说法不准，dilebur 是熔化',
  },
  'HeroClass.warriorPerk3': {
    from: ['remixed', 'HeroClass_WarPerks_2'],
    edits: [['pandai menggunakan senjata jarak jauh .', 'mahir memakai senjata lempar.']],
    reason: '来源动词和“远程武器”的说法不准，dilebur 是熔化',
  },
  'HeroClass.warriorPerk4': {
    from: ['remixed', 'HeroClass_WarPerks_3'],
    edits: [['Jenis makanan apapun memulihkan nyawa', 'Makanan apa pun memulihkan sedikit HP']],
    reason: '生命值全书统一写 HP',
  },
  'HeroClass.warriorPerk5': {
    from: ['remixed', 'HeroClass_WarPerks_4'],
    edits: [['diketahui dari', 'teridentifikasi sejak']],
    reason: '来源说“一开始就知道”，改为统一的 teridentifikasi',
  },
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [
      [
        'mulai dengan Rudal Tongkat Sihir yang unik. Tongkat ini nantinya bisa "digunakan" untuk mengupgrade',
        'memulai dengan Tongkat Misil Sihir yang unik. Tongkat ini nantinya bisa "dilucuti sihirnya" untuk meningkatkan',
      ],
    ],
    reason: '法杖统一叫 tongkat',
  },
  'HeroClass.magePerk2': {
    from: ['remixed', 'HeroClass_MagPerks_1'],
    edits: [['mereka lebih', 'lebih']],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'HeroClass.magePerk3': {
    from: ['remixed', 'HeroClass_MagPerks_2'],
    edits: [
      [
        'setiap makanan mengembalikan 1 cas untuk semua tongkat di inventaris.',
        'makanan apa pun mengembalikan 1 muatan ke semua tongkat di tas.',
      ],
    ],
    reason: 'cas、inventaris 改为全书的 muatan、tas',
  },
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [['dapat menggunakan tongkat sihir', 'bisa memakai tongkat']],
    reason: '法杖统一叫 tongkat',
  },
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [['diidentifikasi dari', 'sudah teridentifikasi sejak']],
    reason: '来源说“一开始就知道”，改为统一的 teridentifikasi',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [
      ['Penjahat mulai dengan cincin kegelapan+1.', 'Pengembara memulai dengan Cincin Bayangan+1.'],
    ],
    reason: '来源的 penjahat 指罪犯，职业名用现成的 pengembara',
  },
  'HeroClass.roguePerk2': {
    from: ['remixed', 'HeroClass_RogPerks_1'],
    edits: [
      ['Penjahat dapat mengetahui cincin secara langsung', 'Pengembara mengenali jenis cincin'],
    ],
    reason: '来源的 penjahat 指罪犯，职业名用现成的 pengembara',
  },
  'HeroClass.roguePerk3': {
    from: ['remixed', 'HeroClass_RogPerks_2'],
    edits: [
      [
        'Penjahat handal saat menggunakan zirah ringan, menghindari lebih baik saat memakainya.',
        'Pengembara mahir memakai zirah ringan dan lebih gesit menghindar saat mengenakannya.',
      ],
    ],
    reason: '来源的 penjahat 指罪犯，职业名用现成的 pengembara',
  },
  'HeroClass.roguePerk4': {
    from: ['remixed', 'HeroClass_RogPerks_3'],
    edits: [['Penjahat handal dalam mendeteksi', 'Pengembara mahir menemukan']],
    reason: '来源的 penjahat 指罪犯，职业名用现成的 pengembara',
  },
  'HeroClass.roguePerk5': {
    from: ['remixed', 'HeroClass_RogPerks_4'],
    edits: [
      [
        'Penjahat dapat menahan lapar lebih lama.',
        'Pengembara bisa bertahan lebih lama tanpa makan.',
      ],
    ],
    reason: '来源的 penjahat 指罪犯，职业名用现成的 pengembara',
  },
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [['diketahui dari', 'teridentifikasi sejak']],
    reason: '来源说“一开始就知道”，改为统一的 teridentifikasi',
  },
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': {
    from: ['remixed', 'HeroClass_HunPerks_0'],
    edits: [['mulai dengan 15 poin Nyawa.', 'memulai dengan 15 poin HP.']],
    reason: '生命值全书统一写 HP',
  },
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [['mulai dengan bumerang unik yang dapat', 'memulai dengan bumerang unik yang bisa']],
    reason: '来源动词和“远程武器”的说法不准，dilebur 是熔化',
  },
  'HeroClass.huntressPerk3': {
    from: ['remixed', 'HeroClass_HunPerks_2'],
    edits: [
      [
        'handal menggunakan senjata jarak jauh dan mendapat bonus serangan untuk kekuatan yang berlebihan saat menggunakannya.',
        'mahir memakai senjata lempar dan mendapat bonus kerusakan dari kelebihan Kekuatan saat memakainya.',
      ],
    ],
    reason: '来源动词和“远程武器”的说法不准，dilebur 是熔化',
  },
  'HeroClass.huntressPerk4': {
    from: ['remixed', 'HeroClass_HunPerks_3'],
    edits: [['nyawa dari tetesan air.', 'HP dari tetesan embun.']],
    reason: '生命值全书统一写 HP',
  },
  'HeroClass.huntressPerk5': {
    from: ['remixed', 'HeroClass_HunPerks_4'],
    edits: [
      [
        'dapat merasakan monster di sekitar walaupun mereka ada di belakang ringtangan.',
        'bisa merasakan monster di sekitarnya walaupun mereka tersembunyi di balik rintangan.',
      ],
    ],
    reason: '来源动词和“远程武器”的说法不准，dilebur 是熔化',
  },
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    from: ['remixed', 'HeroSubClass_DescGlad'],
    edits: [
      [
        'berhasil dengan senjata jarak dekat memperbolehkan _Gladiator_ untuk memulai sebuah kombo, dengan setiap serangan berhasil mengakibatkan serangan lebih kuat.',
        'yang berhasil dengan senjata jarak dekat membuat _Gladiator_ bisa memulai kombo; setiap pukulan berikutnya yang kena menimbulkan kerusakan lebih besar.',
      ],
    ],
    reason: '天赋说明机器直译不通，按英文改写',
  },
  'HeroSubClass.berserker': ['shattered', 'actors.hero.herosubclass.berserker'],
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [
      [
        '_Pengamuk_ akan masuk ke status sangat marah yang akan meningkatkan',
        '_Berserker_ memasuki keadaan murka liar yang sangat menaikkan kerusakan',
      ],
      [
        'Saat ter',
        'Semakin banyak musuh yang mengepung _Berserker_, semakin cepat ia menyerang. Saat ter',
      ],
    ],
    reason: '天赋说明机器直译不通，按英文改写；1.9.2a 在前面加了一句，这一句自译，未经母语者审校',
  },
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': {
    from: ['remixed', 'HeroSubClass_DescWarL'],
    edits: [
      [
        'musuh _Dukun_ akan mengambil roh musuh tersebut. Roh itu akan menyembuhkan luka dukun dan memuaskan kelaparannya.',
        'musuh, _Dukun_ menyerap jiwanya. Jiwa itu menyembuhkan lukanya dan menghilangkan rasa laparnya.',
      ],
    ],
    reason: '天赋说明机器直译不通，按英文改写',
  },
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': {
    from: ['remixed', 'HeroSubClass_DescBatM'],
    edits: [
      [
        'tangannya, _Ahli sihir_ akan mengakibatkan serangan tambahan tergantung pada sisa energi tongkat. Setiap serangan yang berhasil mengecas 1 poin energi',
        'tangan, _Penyihir Tarung_ menimbulkan kerusakan tambahan sesuai jumlah muatan yang tersisa. Setiap pukulan yang kena mengembalikan 1 muatan',
      ],
    ],
    reason: '天赋说明机器直译不通，按英文改写',
  },
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': {
    from: ['remixed', 'HeroSubClass_DescAssa'],
    edits: [
      [
        'tiba-tiba, _Pembunuh_ akan mengakibatkan serangan lebih besar ke targetnya.',
        'mendadak, _Pembunuh_ menimbulkan kerusakan tambahan pada sasarannya.',
      ],
    ],
    reason: '天赋说明机器直译不通，按英文改写',
  },
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': {
    from: ['remixed', 'HeroSubClass_DescFreR'],
    edits: [
      [
        '_Pelari_ dapat bergerak hampir dua kali lipat lebih cepat daripada kebanyakan monster. Saat dia berlari, Pelari jadi lebih susah untuk dipukul. Untuk melakukan itu dia tidak boleh keberatan dan',
        '_Pelari Bebas_ bisa bergerak hampir dua kali lebih cepat daripada kebanyakan monster. Saat berlari, Pelari Bebas jauh lebih sulit dipukul. Syaratnya, ia tidak boleh terbebani dan tidak boleh',
      ],
    ],
    reason: '职业全名是 Pelari Bebas，并漏了“不能”',
  },
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.sniperDesc': {
    from: ['remixed', 'HeroSubClass_DescSnip'],
    edits: [
      [
        'jitu_ dapat mendeteksi titik kelemahan di zirah musuh, sangat efektif mengabaikan zirah musuh itu dengan senjata jarak jauh.',
        'Jitu_ mampu menemukan titik lemah pada zirah musuh, sehingga zirah itu diabaikan saat mereka memakai senjata lempar.',
      ],
    ],
    reason: '来源说得不清楚“无视护甲”',
  },
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [
      [
        'Memiliki hubungan kuat dengan kekuatan alam memberikan _Sipir_ keahlian untuk mengumpulkan tetesan air dan biji dari tanaman. Juga saat menginjak rumput tinggi memberikan mereka tambahan',
        'Ikatan kuat dengan kekuatan alam membuat _Penjaga_ mampu mengumpulkan tetesan embun dan benih dari tanaman. Selain itu, menginjak rumput tinggi memberi mereka buff',
      ],
    ],
    reason: '职业名改为 Penjaga，embun 是露水，benih 是种子',
  },
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
