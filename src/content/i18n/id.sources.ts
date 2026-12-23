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
  'Badge.allPotionsIdentified': { own: '自译，未经母语者审校' },
  'Badge.allScrollsIdentified': { own: '自译，未经母语者审校' },
  'Badge.allRingsIdentified': ['remixed', 'Badges_AllRings'],
  'Badge.allWandsIdentified': ['remixed', 'Badges_AllWands'],
  'Badge.allItemsIdentified': {
    from: ['remixed', 'Badges_AllItems'],
    edits: [['&amp; tongkat diketahui', '& tongkat diidentifikasi']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.allBagsBought': ['remixed', 'Badges_AllBags'],
  'Badge.deathFromFire': ['remixed', 'Badges_DeathFire'],
  'Badge.deathFromPoison': {
    from: ['remixed', 'Badges_DeathPoison'],
    edits: [['ramuan', 'racun']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.deathFromGas': ['remixed', 'Badges_DeathGas'],
  'Badge.deathFromHunger': ['remixed', 'Badges_DeathHunger'],
  'Badge.deathFromGlyph': { own: '自译，未经母语者审校' },
  'Badge.deathFromFalling': ['remixed', 'Badges_DeathFalling'],
  'Badge.yasd': {
    from: ['remixed', 'Badges_Yasd'],
    edits: [['ramuan, gas beracun &amp;', 'racun, gas beracun &']],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'Badge.ringOfThorns': {
    from: ['remixed', 'Badges_RingThorns'],
    edits: [['Thorn', 'Duri']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.strengthAttained1': {
    from: ['remixed', 'Badges_StrengthAttained1'],
    edits: [['Mendapat 13 poin kekuatan', 'Mencapai 13 poin Kekuatan']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.strengthAttained2': {
    from: ['remixed', 'Badges_StrengthAttained2'],
    edits: [['Mendapat 15 poin kekuatan', 'Mencapai 15 poin Kekuatan']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.strengthAttained3': {
    from: ['remixed', 'Badges_StrengthAttained3'],
    edits: [['Mendapat 17 poin kekuatan', 'Mencapai 17 poin Kekuatan']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.strengthAttained4': {
    from: ['remixed', 'Badges_StrengthAttained4'],
    edits: [['Mendapat 19 poin kekuatan', 'Mencapai 19 poin Kekuatan']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.foodEaten1': ['remixed', 'Badges_FoodEaten1'],
  'Badge.foodEaten2': ['remixed', 'Badges_FoodEaten2'],
  'Badge.foodEaten3': ['remixed', 'Badges_FoodEaten3'],
  'Badge.foodEaten4': ['remixed', 'Badges_FoodEaten4'],
  'Badge.itemLevel1': {
    from: ['remixed', 'Badges_ItemLvl1'],
    edits: [['Item', 'Barang']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.itemLevel2': {
    from: ['remixed', 'Badges_ItemLvl2'],
    edits: [['Item', 'Barang']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.itemLevel3': {
    from: ['remixed', 'Badges_ItemLvl3'],
    edits: [['Item', 'Barang']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.itemLevel4': {
    from: ['remixed', 'Badges_ItemLvl4'],
    edits: [['Item', 'Barang']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.rare': ['remixed', 'Badges_RareAll'],
  'Badge.victory': ['remixed', 'Badges_Victory'],
  'Badge.victoryAllClasses': { own: '自译，未经母语者审校' },
  'Badge.masteryCombo': {
    from: ['remixed', 'Badges_MasteryCombo'],
    edits: [['Mendapat kombo 7-pukulan', 'Kombo 7 pukulan']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.potionsCooked1': ['remixed', 'Badges_PotionsCooked1'],
  'Badge.potionsCooked2': ['remixed', 'Badges_PotionsCooked2'],
  'Badge.potionsCooked3': ['remixed', 'Badges_PotionsCooked3'],
  'Badge.potionsCooked4': ['remixed', 'Badges_PotionsCooked4'],
  'Badge.noMonstersSlain': {
    from: ['remixed', 'Badges_NoMonsterSlain'],
    edits: [['level', 'lantai']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.grimWeapon': {
    from: ['remixed', 'Badges_GrimWepon'],
    edits: [['Grim', 'Maut']],
    reason: '对照英文订正并统一术语',
  },
  'Badge.piranhas': ['remixed', 'Badges_Piranhas'],
  'Badge.nightHunter': {
    from: ['remixed', 'Badges_NightHunter'],
    edits: [['5', '15']],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'Challenges.noFood': ['shattered', 'challenges.no_food'],
  'Challenges.noArmor': {
    from: ['shattered', 'challenges.no_armor'],
    edits: [['armorku', 'zirahku']],
    reason: '对照英文订正并统一术语',
  },
  'Challenges.noHealing': ['shattered', 'challenges.no_healing'],
  'Challenges.noHerbalism': ['shattered', 'challenges.no_herbalism'],
  'Challenges.swarmIntelligence': ['shattered', 'challenges.swarm_intelligence'],
  'Challenges.darkness': ['shattered', 'challenges.darkness'],
  'Challenges.noScrolls': {
    from: ['shattered', 'challenges.no_scrolls'],
    edits: [['Tulisan', 'Rune']],
    reason: '对照英文订正并统一术语',
  },
  'ResultDescriptions.mob': { own: '自译，未经母语者审校' },
  'ResultDescriptions.boss': { own: '自译，未经母语者审校' },
  'ResultDescriptions.wand': { own: '自译，未经母语者审校' },
  'ResultDescriptions.glyph': { own: '自译，未经母语者审校' },
  'ResultDescriptions.bomb': { own: '自译，未经母语者审校' },
  'ResultDescriptions.trap': {
    from: ['remixed', 'ResultDescriptions_Trap'],
    edits: [['%1$s di level %2$d', '{trap} di lantai {depth}']],
    reason: '对照英文订正并统一术语',
  },
  'ResultDescriptions.burning': {
    from: ['remixed', 'ResultDescriptions_Burning'],
    edits: [['pada level %d', 'di lantai {depth}']],
    reason: '对照英文订正并统一术语',
  },
  'ResultDescriptions.hunger': {
    from: ['remixed', 'ResultDescriptions_Hunger'],
    edits: [['pada level %d', 'di lantai {depth}']],
    reason: '对照英文订正并统一术语',
  },
  'ResultDescriptions.poison': {
    from: ['remixed', 'ResultDescriptions_Poison'],
    edits: [['pada level %d', 'di lantai {depth}']],
    reason: '对照英文订正并统一术语',
  },
  'ResultDescriptions.gas': {
    from: ['remixed', 'ResultDescriptions_Gas'],
    edits: [['pada level %d', 'di lantai {depth}']],
    reason: '对照英文订正并统一术语',
  },
  'ResultDescriptions.bleeding': {
    from: ['remixed', 'ResultDescriptions_Bleeding'],
    edits: [['pada level %d', 'di lantai {depth}']],
    reason: '对照英文订正并统一术语',
  },
  'ResultDescriptions.ooze': { own: '自译，未经母语者审校' },
  'ResultDescriptions.fall': {
    from: ['remixed', 'ResultDescriptions_Fall'],
    edits: [['pada level %d', 'di lantai {depth}']],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'WndStory.prison': {
    from: ['remixed', 'WndStory_Prision'],
    edits: [
      [
        'yang lalu sebuah penjara bawah tanah dibangun di sini untuk penjahat paling berbahaya. Pada saat itu sepertinya ide yang sangat cerdas, karena tempat ini memang sangat sulit untuk melarikan diri. Tapi segera racun gelap mulai merembes dari bawah, membuat para tahanan dan penjaga menjadi gila. Pada akhirnya',
        'lalu, sebuah penjara bawah tanah dibangun di sini untuk para penjahat paling berbahaya. Saat itu idenya tampak sangat cerdas, karena tempat ini memang sangat sulit ditinggalkan. Namun tak lama kemudian, hawa gelap mulai merembes dari bawah dan membuat para tahanan serta penjaga menjadi gila. Akhirnya',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WndStory.caves': {
    from: ['remixed', 'WndStory_Caves'],
    edits: [
      [
        'Gua-gua, yang membentang di bawah penjara yang ditinggalkan, berpenduduk jarang. Mereka terletak terlalu dalam untuk dieksploitasi oleh Kota dan mereka terlalu miskin mineral untuk menarik minat para kurcaci. Di masa lalu ada pos perdagangan di suatu tempat di sini di rute antara kedua negara bagian ini, tetapi telah musnah sejak penurunan Metropolis Kurcaci. Hanya gnoll dan hewan bawah tanah yang ada di mana-mana yang tinggal di sini sekarang.',
        'Gua-gua yang membentang di bawah penjara terbengkalai ini hampir tak berpenghuni. Letaknya terlalu dalam untuk dimanfaatkan Kota, dan kandungan mineralnya terlalu sedikit untuk menarik minat para kurcaci. Dulu ada pos dagang di suatu tempat di jalur antara kedua negara itu, tetapi sudah lenyap sejak Metropolis Kurcaci merosot. Kini hanya gnoll yang ada di mana-mana dan hewan bawah tanah yang tinggal di sini.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WndStory.metropolis': {
    from: ['remixed', 'WndStory_Metropolis'],
    edits: [
      [
        'pernah menjadi negara kota kurcaci terbesar. Di masa kejayaannya, pasukan mekanik kurcaci telah berhasil mengusir invasi dewa tua dan pasukan iblisnya. Tetapi dikatakan, bahwa para pejuang yang kembali telah membawa benih-benih korupsi bersama mereka, dan kemenangan itu adalah awal dari akhir kerajaan bawah tanah.',
        'dulunya adalah negara-kota kurcaci terbesar. Di masa jayanya, pasukan mekanis para kurcaci berhasil memukul mundur serbuan dewa tua dan pasukan iblisnya. Namun konon para prajurit yang pulang membawa serta benih-benih kebusukan, dan kemenangan itu menjadi awal kehancuran kerajaan bawah tanah tersebut.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WndStory.halls': {
    from: ['remixed', 'WndStory_Halls'],
    edits: [
      [
        'Di masa lalu tingkat ini adalah pinggiran Metropolis. Setelah kemenangan mahal dalam perang dengan dewa tua, para kurcaci terlalu lemah untuk membersihkan mereka dari iblis yang tersisa. Perlahan-lahan para iblis mempererat cengkeraman mereka di tempat ini dan sekarang disebut',
        'Dulu lantai-lantai ini adalah pinggiran Metropolis. Setelah kemenangan yang mahal dalam perang melawan dewa tua, para kurcaci terlalu lemah untuk membersihkannya dari iblis yang tersisa. Sedikit demi sedikit para iblis mempererat cengkeraman mereka di tempat ini, dan kini namanya',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'IntroScene.text': {
    from: ['remixed', 'IntroScene_Txt'],
    edits: [
      [
        'semua jenis berkelana ke Dungeon sebelum Anda. Beberapa dari mereka telah kembali dengan harta karun dan artefak magis, sebagian besar tidak pernah terdengar lagi sejak itu. Tapi tidak ada yang berhasil mengambil Jimat Yendor, yang diceritakan tersembunyi di kedalaman Dungeon. Anda menganggap diri Anda siap untuk tantangan, tetapi yang paling penting, Anda merasa keberuntungan tersenyum pada Anda. Saatnya untuk memulai petualangan Anda',
        'segala jenis telah memasuki Dungeon sebelum kamu. Sebagian pulang membawa harta dan artefak sihir, sebagian besar tak pernah terdengar lagi kabarnya. Tetapi tak seorang pun berhasil membawa pulang Jimat Yendor, yang konon tersembunyi di kedalaman Dungeon. Kamu merasa siap menghadapi tantangan ini, dan yang terpenting, kamu merasa keberuntungan tersenyum padamu. Saatnya memulai petualanganmu',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
