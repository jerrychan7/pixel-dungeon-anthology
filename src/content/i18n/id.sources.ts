// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badge.monstersSlain1': ['remixed', 'Badges_MonsterSlain1'],
  'Badge.monstersSlain2': ['remixed', 'Badges_MonsterSlain2'],
  'Badge.monstersSlain3': ['remixed', 'Badges_MonsterSlain3'],
  'Badge.monstersSlain4': ['remixed', 'Badges_MonsterSlain4'],
  'Badge.goldCollected1': ['remixed', 'Badges_GoldColleted1'],
  'Badge.goldCollected2': ['remixed', 'Badges_GoldColleted2'],
  'Badge.goldCollected3': ['remixed', 'Badges_GoldColleted3'],
  'Badge.goldCollected4': ['remixed', 'Badges_GoldColleted4'],
  'Badge.levelReached1': ['remixed', 'Badges_LevelReached1'],
  'Badge.levelReached2': ['remixed', 'Badges_LevelReached2'],
  'Badge.levelReached3': ['remixed', 'Badges_LevelReached3'],
  'Badge.levelReached4': ['remixed', 'Badges_LevelReached4'],
  'Badge.allPotionsIdentified': ['remixed', 'Badges_AllPotions'],
  'Badge.allScrollsIdentified': ['remixed', 'Badges_AllScrolls'],
  'Badge.allRingsIdentified': ['remixed', 'Badges_AllRings'],
  'Badge.allWandsIdentified': ['remixed', 'Badges_AllWands'],
  'Badge.allItemsIdentified': {
    from: ['remixed', 'Badges_AllItems'],
    edits: [['&amp; tongkat diketahui', '& tongkat diidentifikasi']],
    reason: '来源里残留 HTML 转义 &amp;',
  },
  'Badge.allBagsBought': ['remixed', 'Badges_AllBags'],
  'Badge.deathFromFire': ['remixed', 'Badges_DeathFire'],
  'Badge.deathFromPoison': {
    from: ['remixed', 'Badges_DeathPoison'],
    edits: [['ramuan', 'racun']],
    reason: '英文是 poison（中毒），来源说成药水',
  },
  'Badge.deathFromGas': ['remixed', 'Badges_DeathGas'],
  'Badge.deathFromHunger': ['remixed', 'Badges_DeathHunger'],
  'Badge.deathFromGlyph': { own: '自译，未经母语者审校' },
  'Badge.deathFromFalling': ['remixed', 'Badges_DeathFalling'],
  'Badge.yasd': {
    from: ['remixed', 'Badges_Yasd'],
    edits: [['ramuan, gas beracun &amp;', 'racun, gas beracun &']],
    reason: '来源里残留 HTML 转义 &amp;',
  },
  'Badge.bossSlain1': { own: '自译，未经母语者审校' },
  'Badge.bossSlain2': { own: '自译，未经母语者审校' },
  'Badge.bossSlain3': { own: '自译，未经母语者审校' },
  'Badge.bossSlain4': { own: '自译，未经母语者审校' },
  'Badge.bossSlain1AllClasses': { own: '自译，未经母语者审校' },
  'Badge.bossSlain3AllSubclasses': { own: '自译，未经母语者审校' },
  'Badge.ringOfHaggler': {
    from: ['remixed', 'Badges_RingHaggler'],
    edits: [['Haggler', 'Tawar-Menawar']],
    reason: '戒指名里的英文词改成印尼语',
  },
  'Badge.ringOfThorns': {
    from: ['remixed', 'Badges_RingThorns'],
    edits: [['Thorn', 'Duri']],
    reason: '戒指名里的英文词改成印尼语',
  },
  'Badge.strengthAttained1': {
    from: ['remixed', 'Badges_StrengthAttained1'],
    edits: [['Mendapat 13 poin kekuatan', 'Mencapai 13 poin Kekuatan']],
    reason: 'attained 是达到，Kekuatan 是属性名',
  },
  'Badge.strengthAttained2': {
    from: ['remixed', 'Badges_StrengthAttained2'],
    edits: [['Mendapat 15 poin kekuatan', 'Mencapai 15 poin Kekuatan']],
    reason: 'attained 是达到，Kekuatan 是属性名',
  },
  'Badge.strengthAttained3': {
    from: ['remixed', 'Badges_StrengthAttained3'],
    edits: [['Mendapat 17 poin kekuatan', 'Mencapai 17 poin Kekuatan']],
    reason: 'attained 是达到，Kekuatan 是属性名',
  },
  'Badge.strengthAttained4': {
    from: ['remixed', 'Badges_StrengthAttained4'],
    edits: [['Mendapat 19 poin kekuatan', 'Mencapai 19 poin Kekuatan']],
    reason: 'attained 是达到，Kekuatan 是属性名',
  },
  'Badge.foodEaten1': ['remixed', 'Badges_FoodEaten1'],
  'Badge.foodEaten2': ['remixed', 'Badges_FoodEaten2'],
  'Badge.foodEaten3': ['remixed', 'Badges_FoodEaten3'],
  'Badge.foodEaten4': ['remixed', 'Badges_FoodEaten4'],
  'Badge.itemLevel1': {
    from: ['remixed', 'Badges_ItemLvl1'],
    edits: [['Item', 'Barang']],
    reason: 'item 全书叫 barang',
  },
  'Badge.itemLevel2': {
    from: ['remixed', 'Badges_ItemLvl2'],
    edits: [['Item', 'Barang']],
    reason: 'item 全书叫 barang',
  },
  'Badge.itemLevel3': {
    from: ['remixed', 'Badges_ItemLvl3'],
    edits: [['Item', 'Barang']],
    reason: 'item 全书叫 barang',
  },
  'Badge.itemLevel4': {
    from: ['remixed', 'Badges_ItemLvl4'],
    edits: [['Item', 'Barang']],
    reason: 'item 全书叫 barang',
  },
  'Badge.rare': ['remixed', 'Badges_RareAll'],
  'Badge.victory': ['remixed', 'Badges_Victory'],
  'Badge.victoryAllClasses': { own: '自译，未经母语者审校' },
  'Badge.masteryCombo': {
    from: ['remixed', 'Badges_MasteryCombo'],
    edits: [['Mendapat kombo 7-pukulan', 'Kombo 7 pukulan']],
    reason: '去掉连字符写法和多余的 Mendapat',
  },
  'Badge.potionsCooked1': ['remixed', 'Badges_PotionsCooked1'],
  'Badge.potionsCooked2': ['remixed', 'Badges_PotionsCooked2'],
  'Badge.potionsCooked3': ['remixed', 'Badges_PotionsCooked3'],
  'Badge.potionsCooked4': ['remixed', 'Badges_PotionsCooked4'],
  'Badge.noMonstersSlain': {
    from: ['remixed', 'Badges_NoMonsterSlain'],
    edits: [['level', 'lantai']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'Badge.grimWeapon': {
    from: ['remixed', 'Badges_GrimWepon'],
    edits: [['Grim', 'Maut']],
    reason: '附魔名 Grim 改成全书用的 Maut',
  },
  'Badge.piranhas': ['remixed', 'Badges_Piranhas'],
  'Badge.nightHunter': {
    from: ['remixed', 'Badges_NightHunter'],
    edits: [['5', '15']],
    reason: '本项目的条件是 15 只',
  },
  'Badge.gamesPlayed1': ['remixed', 'Badges_GamesPlayed1'],
  'Badge.gamesPlayed2': ['remixed', 'Badges_GamesPlayed2'],
  'Badge.gamesPlayed3': ['remixed', 'Badges_GamesPlayed3'],
  'Badge.gamesPlayed4': ['remixed', 'Badges_GamesPlayed4'],
  'Badge.happyEnd': ['remixed', 'Badges_HappyEnd'],
  'Badge.champion': ['remixed', 'Badges_Champion'],
  'Badge.supporter': {
    from: ['remixed', 'Badges_Supporter'],
    edits: [['bantuan anda!', 'dukunganmu!']],
    reason: '称呼统一成 kamu、aku',
  },
  'Challenges.noFood': ['shattered', 'challenges.no_food'],
  'Challenges.noArmor': {
    from: ['shattered', 'challenges.no_armor'],
    edits: [['armorku', 'zirahku']],
    reason: '护甲统一叫 zirah',
  },
  'Challenges.noHealing': ['shattered', 'challenges.no_healing'],
  'Challenges.noHerbalism': ['shattered', 'challenges.no_herbalism'],
  'Challenges.swarmIntelligence': ['shattered', 'challenges.swarm_intelligence'],
  'Challenges.darkness': ['shattered', 'challenges.darkness'],
  'Challenges.noScrolls': {
    from: ['remixed', 'Challenges_Names_6'],
    edits: [['Terlarang', 'terlarang']],
    reason: '大小写、标点照英文',
  },
  'ResultDescriptions.mob': {
    from: ['remixed', 'ResultDescriptions_Mob'],
    edits: [['%1$s pada level %2$d', '{mob} pada lantai {depth}']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ResultDescriptions.boss': {
    from: ['remixed', 'ResultDescriptions_Glyph'],
    edits: [['%1$s pada level %2$d', '{boss} pada lantai {depth}']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ResultDescriptions.wand': {
    from: ['remixed', 'ResultDescriptions_Wand'],
    edits: [['%1$s Anda pada level %2$d', '{wand} milikmu sendiri pada lantai {depth}']],
    reason: '称呼统一成 kamu、aku；地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ResultDescriptions.glyph': {
    from: ['remixed', 'ResultDescriptions_Glyph'],
    edits: [['%1$s pada level %2$d', '{glyph} pada lantai {depth}']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ResultDescriptions.bomb': { own: '自译，未经母语者审校' },
  'ResultDescriptions.trap': {
    from: ['remixed', 'ResultDescriptions_Trap'],
    edits: [['%1$s di level %2$d', '{trap} di lantai {depth}']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ResultDescriptions.burning': {
    from: ['remixed', 'ResultDescriptions_Burning'],
    edits: [['pada level %d', 'di lantai {depth}']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ResultDescriptions.hunger': {
    from: ['remixed', 'ResultDescriptions_Hunger'],
    edits: [['pada level %d', 'di lantai {depth}']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ResultDescriptions.poison': {
    from: ['remixed', 'ResultDescriptions_Poison'],
    edits: [['pada level %d', 'di lantai {depth}']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ResultDescriptions.gas': {
    from: ['remixed', 'ResultDescriptions_Gas'],
    edits: [['pada level %d', 'di lantai {depth}']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ResultDescriptions.bleeding': {
    from: ['remixed', 'ResultDescriptions_Bleeding'],
    edits: [['pada level %d', 'di lantai {depth}']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ResultDescriptions.ooze': {
    from: ['remixed', 'ResultDescriptions_Ooze'],
    edits: [['lumpur membakar pada level %d', 'cairan kaustik pada lantai {depth}']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ResultDescriptions.fall': {
    from: ['remixed', 'ResultDescriptions_Fall'],
    edits: [['pada level %d', 'di lantai {depth}']],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ResultDescriptions.win': ['shattered', 'rankings$record.won'],
  'ResultDescriptions.viscosity': { own: '自译，未经母语者审校' },
  'WndStory.sewers': {
    from: ['remixed', 'WndStory_Sewers'],
    edits: [
      [
        'tingkat atasnya sebenarnya merupakan sistem saluran pembuangan Kota. Menjadi bagian dari Kota, level ini tidak terlalu berbahaya. Tidak ada yang akan menyebutnya tempat yang aman, tapi setidaknya Anda tidak perlu berurusan dengan banyak',
        'dan lantai-lantai atasnya sebenarnya adalah saluran pembuangan Kota. Karena secara resmi masih bagian dari Kota, lantai-lantai ini tidak terlalu berbahaya. Tidak ada yang akan menyebutnya tempat aman, tapi setidaknya kamu tidak perlu berurusan dengan',
      ],
    ],
    reason: '称呼统一成 kamu、aku；地城层叫 lantai，角色和物品的等级叫 level',
  },
  'WndStory.prison': {
    from: ['remixed', 'WndStory_Prision'],
    edits: [
      [
        'yang lalu sebuah penjara bawah tanah dibangun di sini untuk penjahat paling berbahaya. Pada saat itu sepertinya ide yang sangat cerdas, karena tempat ini memang sangat sulit untuk melarikan diri. Tapi segera racun gelap mulai merembes dari bawah, membuat para tahanan dan penjaga menjadi gila. Pada akhirnya',
        'lalu, sebuah penjara bawah tanah dibangun di sini untuk para penjahat paling berbahaya. Saat itu idenya tampak sangat cerdas, karena tempat ini memang sangat sulit ditinggalkan. Namun tak lama kemudian, hawa gelap mulai merembes dari bawah dan membuat para tahanan serta penjaga menjadi gila. Akhirnya',
      ],
    ],
    reason: '机器直译的长句改顺，“hawa gelap”“几乎无人居住”“据说”等按英文订正',
  },
  'WndStory.caves': {
    from: ['remixed', 'WndStory_Caves'],
    edits: [
      [
        'Gua-gua, yang membentang di bawah penjara yang ditinggalkan, berpenduduk jarang. Mereka terletak terlalu dalam untuk dieksploitasi oleh Kota dan mereka terlalu miskin mineral untuk menarik minat para kurcaci. Di masa lalu ada pos perdagangan di suatu tempat di sini di rute antara kedua negara bagian ini, tetapi telah musnah sejak penurunan Metropolis Kurcaci. Hanya gnoll dan hewan bawah tanah yang ada di mana-mana yang tinggal di sini sekarang.',
        'Gua-gua yang membentang di bawah penjara terbengkalai ini hampir tak berpenghuni. Letaknya terlalu dalam untuk dimanfaatkan Kota, dan kandungan mineralnya terlalu sedikit untuk menarik minat para kurcaci. Dulu ada pos dagang di suatu tempat di jalur antara kedua negara itu, tetapi sudah lenyap sejak Metropolis Kurcaci merosot. Kini hanya gnoll yang ada di mana-mana dan hewan bawah tanah yang tinggal di sini.',
      ],
    ],
    reason: '机器直译的长句改顺，“hawa gelap”“几乎无人居住”“据说”等按英文订正',
  },
  'WndStory.metropolis': {
    from: ['remixed', 'WndStory_Metropolis'],
    edits: [
      [
        'pernah menjadi negara kota kurcaci terbesar. Di masa kejayaannya, pasukan mekanik kurcaci telah berhasil mengusir invasi dewa tua dan pasukan iblisnya. Tetapi dikatakan, bahwa para pejuang yang kembali telah membawa benih-benih korupsi bersama mereka, dan kemenangan itu adalah awal dari akhir kerajaan bawah tanah.',
        'dulunya adalah negara-kota kurcaci terbesar. Di masa jayanya, pasukan mekanis para kurcaci berhasil memukul mundur serbuan dewa tua dan pasukan iblisnya. Namun konon para prajurit yang pulang membawa serta benih-benih kebusukan, dan kemenangan itu menjadi awal kehancuran kerajaan bawah tanah tersebut.',
      ],
    ],
    reason: '机器直译的长句改顺，“hawa gelap”“几乎无人居住”“据说”等按英文订正',
  },
  'WndStory.halls': {
    from: ['remixed', 'WndStory_Halls'],
    edits: [
      [
        'Di masa lalu tingkat ini adalah pinggiran Metropolis. Setelah kemenangan mahal dalam perang dengan dewa tua, para kurcaci terlalu lemah untuk membersihkan mereka dari iblis yang tersisa. Perlahan-lahan para iblis mempererat cengkeraman mereka di tempat ini dan sekarang disebut',
        'Dulu lantai-lantai ini adalah pinggiran Metropolis. Setelah kemenangan yang mahal dalam perang melawan dewa tua, para kurcaci terlalu lemah untuk membersihkannya dari iblis yang tersisa. Sedikit demi sedikit para iblis mempererat cengkeraman mereka di tempat ini, dan kini namanya',
      ],
    ],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'IntroScene.text': {
    from: ['remixed', 'IntroScene_Txt'],
    edits: [
      [
        'semua jenis berkelana ke Dungeon sebelum Anda. Beberapa dari mereka telah kembali dengan harta karun dan artefak magis, sebagian besar tidak pernah terdengar lagi sejak itu. Tapi tidak ada yang berhasil mengambil Jimat Yendor, yang diceritakan tersembunyi di kedalaman Dungeon. Anda menganggap diri Anda siap untuk tantangan, tetapi yang paling penting, Anda merasa keberuntungan tersenyum pada Anda. Saatnya untuk memulai petualangan Anda',
        'segala jenis telah memasuki Dungeon sebelum kamu. Sebagian pulang membawa harta dan artefak sihir, sebagian besar tak pernah terdengar lagi kabarnya. Tetapi tak seorang pun berhasil membawa pulang Jimat Yendor, yang konon tersembunyi di kedalaman Dungeon. Kamu merasa siap menghadapi tantangan ini, dan yang terpenting, kamu merasa keberuntungan tersenyum padamu. Saatnya memulai petualanganmu',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
} satisfies TranslationSources<typeof en>;
