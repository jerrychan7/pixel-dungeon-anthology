// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badge.monstersSlain1': {
    from: ['remixed', 'Badges_MonsterSlain1'],
    edits: [['pihak musuh', 'musuh']],
    reason: 'pihak musuh 指敌对阵营，数个数时用 musuh',
  },
  'Badge.monstersSlain2': {
    from: ['remixed', 'Badges_MonsterSlain2'],
    edits: [['pihak musuh', 'musuh']],
    reason: 'pihak musuh 指敌对阵营，数个数时用 musuh',
  },
  'Badge.monstersSlain3': {
    from: ['remixed', 'Badges_MonsterSlain3'],
    edits: [['pihak musuh', 'musuh']],
    reason: 'pihak musuh 指敌对阵营，数个数时用 musuh',
  },
  'Badge.monstersSlain4': {
    from: ['remixed', 'Badges_MonsterSlain4'],
    edits: [['pihak musuh', 'musuh']],
    reason: 'pihak musuh 指敌对阵营，数个数时用 musuh',
  },
  'Badge.goldCollected1': ['remixed', 'Badges_GoldColleted1'],
  'Badge.goldCollected2': ['remixed', 'Badges_GoldColleted2'],
  'Badge.goldCollected3': ['remixed', 'Badges_GoldColleted3'],
  'Badge.goldCollected4': ['remixed', 'Badges_GoldColleted4'],
  'Badge.levelReached1': {
    from: ['remixed', 'Badges_LevelReached1'],
    edits: [['Aras', 'Tahap']],
    reason: 'Aras 指地城层，角色和物品的等级用 tahap',
  },
  'Badge.levelReached2': {
    from: ['remixed', 'Badges_LevelReached2'],
    edits: [['Aras', 'Tahap']],
    reason: 'Aras 指地城层，角色和物品的等级用 tahap',
  },
  'Badge.levelReached3': {
    from: ['remixed', 'Badges_LevelReached3'],
    edits: [['Aras', 'Tahap']],
    reason: 'Aras 指地城层，角色和物品的等级用 tahap',
  },
  'Badge.levelReached4': {
    from: ['remixed', 'Badges_LevelReached4'],
    edits: [['Aras', 'Tahap']],
    reason: 'Aras 指地城层，角色和物品的等级用 tahap',
  },
  'Badge.allPotionsIdentified': {
    from: ['remixed', 'Badges_AllPotions'],
    edits: [['dikenalpasti', 'dikenal pasti']],
    reason: '大小写、标点照英文',
  },
  'Badge.allScrollsIdentified': {
    from: ['remixed', 'Badges_AllScrolls'],
    edits: [['dikenalpasti', 'dikenal pasti']],
    reason: '大小写、标点照英文',
  },
  'Badge.allRingsIdentified': {
    from: ['remixed', 'Badges_AllRings'],
    edits: [['dikenalpasti', 'dikenal pasti']],
    reason: '大小写、标点照英文',
  },
  'Badge.allWandsIdentified': {
    from: ['remixed', 'Badges_AllWands'],
    edits: [['dikenalpasti', 'dikenal pasti']],
    reason: '大小写、标点照英文',
  },
  'Badge.allItemsIdentified': {
    from: ['remixed', 'Badges_AllItems'],
    edits: [['&amp; tongkat sakti dikenalpasti', '& tongkat sakti dikenal pasti']],
    reason: 'dikenal pasti 应分写；来源里残留 HTML 转义 &amp;',
  },
  'Badge.allBagsBought': ['remixed', 'Badges_AllBags'],
  'Badge.deathFromFire': ['remixed', 'Badges_DeathFire'],
  'Badge.deathFromPoison': ['remixed', 'Badges_DeathPoison'],
  'Badge.deathFromGas': {
    from: ['remixed', 'Badges_DeathGas'],
    edits: [['beracun', 'toksik']],
    reason: '毒气用 gas toksik，和中毒 racun 分开',
  },
  'Badge.deathFromHunger': ['remixed', 'Badges_DeathHunger'],
  'Badge.deathFromGlyph': { own: '自译，未经母语者审校' },
  'Badge.deathFromFalling': ['remixed', 'Badges_DeathFalling'],
  'Badge.yasd': {
    from: ['remixed', 'Badges_Yasd'],
    edits: [['beracun &amp;', 'toksik &']],
    reason: '毒气用 gas toksik，和中毒 racun 分开',
  },
  'Badge.bossSlain1': { own: '自译，未经母语者审校' },
  'Badge.bossSlain2': { own: '自译，未经母语者审校' },
  'Badge.bossSlain3': { own: '自译，未经母语者审校' },
  'Badge.bossSlain4': { own: '自译，未经母语者审校' },
  'Badge.bossSlain1AllClasses': { own: '自译，未经母语者审校' },
  'Badge.bossSlain3AllSubclasses': { own: '自译，未经母语者审校' },
  'Badge.ringOfHaggler': ['remixed', 'Badges_RingHaggler'],
  'Badge.ringOfThorns': ['remixed', 'Badges_RingThorns'],
  'Badge.strengthAttained1': ['remixed', 'Badges_StrengthAttained1'],
  'Badge.strengthAttained2': ['remixed', 'Badges_StrengthAttained2'],
  'Badge.strengthAttained3': ['remixed', 'Badges_StrengthAttained3'],
  'Badge.strengthAttained4': ['remixed', 'Badges_StrengthAttained4'],
  'Badge.foodEaten1': {
    from: ['remixed', 'Badges_FoodEaten1'],
    edits: [['unit', 'bahagian']],
    reason: 'unit 是计量单位，说一份食物用 bahagian',
  },
  'Badge.foodEaten2': {
    from: ['remixed', 'Badges_FoodEaten2'],
    edits: [['unit', 'bahagian']],
    reason: 'unit 是计量单位，说一份食物用 bahagian',
  },
  'Badge.foodEaten3': {
    from: ['remixed', 'Badges_FoodEaten3'],
    edits: [['unit', 'bahagian']],
    reason: 'unit 是计量单位，说一份食物用 bahagian',
  },
  'Badge.foodEaten4': {
    from: ['remixed', 'Badges_FoodEaten4'],
    edits: [['unit', 'bahagian']],
    reason: 'unit 是计量单位，说一份食物用 bahagian',
  },
  'Badge.itemLevel1': {
    from: ['remixed', 'Badges_ItemLvl1'],
    edits: [['aras', 'tahap']],
    reason: 'Aras 指地城层，角色和物品的等级用 tahap',
  },
  'Badge.itemLevel2': {
    from: ['remixed', 'Badges_ItemLvl2'],
    edits: [['aras', 'tahap']],
    reason: 'Aras 指地城层，角色和物品的等级用 tahap',
  },
  'Badge.itemLevel3': {
    from: ['remixed', 'Badges_ItemLvl3'],
    edits: [['aras', 'tahap']],
    reason: 'Aras 指地城层，角色和物品的等级用 tahap',
  },
  'Badge.itemLevel4': {
    from: ['remixed', 'Badges_ItemLvl4'],
    edits: [['aras', 'tahap']],
    reason: 'Aras 指地城层，角色和物品的等级用 tahap',
  },
  'Badge.rare': {
    from: ['remixed', 'Badges_RareAll'],
    edits: [['raksaksa', 'raksasa yang']],
    reason: 'raksasa 拼成了 raksaksa',
  },
  'Badge.victory': ['remixed', 'Badges_Victory'],
  'Badge.victoryAllClasses': { own: '自译，未经母语者审校' },
  'Badge.masteryCombo': {
    from: ['remixed', 'Badges_MasteryCombo'],
    edits: [['7-pukulan', '7 pukulan']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Badge.potionsCooked1': ['remixed', 'Badges_PotionsCooked1'],
  'Badge.potionsCooked2': ['remixed', 'Badges_PotionsCooked2'],
  'Badge.potionsCooked3': ['remixed', 'Badges_PotionsCooked3'],
  'Badge.potionsCooked4': {
    from: ['remixed', 'Badges_PotionsCooked4'],
    edits: [['potion', 'posyen']],
    reason: 'potion 漏译',
  },
  'Badge.noMonstersSlain': {
    from: ['remixed', 'Badges_NoMonsterSlain'],
    edits: [['apa-apa raksaksa', 'sebarang raksasa']],
    reason: 'raksasa 拼成了 raksaksa',
  },
  'Badge.grimWeapon': {
    from: ['remixed', 'Badges_GrimWepon'],
    edits: [
      ['Raksaksa dibunuh dengan senjata Menggerunkan', 'Raksasa dibunuh dengan senjata Maut'],
    ],
    reason: 'raksasa 拼成了 raksaksa',
  },
  'Badge.piranhas': ['remixed', 'Badges_Piranhas'],
  'Badge.nightHunter': {
    from: ['remixed', 'Badges_NightHunter'],
    edits: [['5 ekor raksaksa', '15 ekor raksasa']],
    reason: 'raksasa 拼成了 raksaksa',
  },
  'Badge.gamesPlayed1': ['remixed', 'Badges_GamesPlayed1'],
  'Badge.gamesPlayed2': ['remixed', 'Badges_GamesPlayed2'],
  'Badge.gamesPlayed3': ['remixed', 'Badges_GamesPlayed3'],
  'Badge.gamesPlayed4': ['remixed', 'Badges_GamesPlayed4'],
  'Badge.happyEnd': {
    from: ['remixed', 'Badges_HappyEnd'],
    edits: [['Tamat dengan kegembiraan', 'Pengakhiran bahagia']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Badge.champion': ['remixed', 'Badges_Champion'],
  'Badge.supporter': ['remixed', 'Badges_Supporter'],
  'Challenges.noFood': {
    from: ['remixed', 'Challenges_Names_0'],
    edits: [['Menjaga pemakanan', 'Sedang berdiet']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Challenges.noArmor': {
    from: ['remixed', 'Challenges_Names_1'],
    edits: [['Kepercayaan ialah perisai', 'Iman ialah zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'Challenges.noHealing': ['remixed', 'Challenges_Names_2'],
  'Challenges.noHerbalism': ['remixed', 'Challenges_Names_3'],
  'Challenges.swarmIntelligence': ['remixed', 'Challenges_Names_4'],
  'Challenges.darkness': ['remixed', 'Challenges_Names_5'],
  'Challenges.noScrolls': ['remixed', 'Challenges_Names_6'],
  'ResultDescriptions.mob': ['remixed', 'ResultDescriptions_Mob'],
  'ResultDescriptions.boss': ['remixed', 'ResultDescriptions_Boss'],
  'ResultDescriptions.wand': {
    from: ['remixed', 'ResultDescriptions_Wand'],
    edits: [['%1$s anda sendiri pada aras %2$d', '{wand} milik anda sendiri pada aras {depth}']],
    reason: '来源把法杖名占位符直接接 anda，补成“你自己的法杖”',
  },
  'ResultDescriptions.glyph': ['remixed', 'ResultDescriptions_Boss'],
  'ResultDescriptions.bomb': { own: '自译，未经母语者审校' },
  'ResultDescriptions.trap': ['remixed', 'ResultDescriptions_Trap'],
  'ResultDescriptions.burning': {
    from: ['remixed', 'ResultDescriptions_Burning'],
    edits: [['Dibakar sehingga mati pada aras %d', 'Mati terbakar pada aras {depth}']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'ResultDescriptions.hunger': {
    from: ['remixed', 'ResultDescriptions_Hunger'],
    edits: [['Kebuluran sehingga mati pada aras %d', 'Mati kebuluran pada aras {depth}']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'ResultDescriptions.poison': ['remixed', 'ResultDescriptions_Poison'],
  'ResultDescriptions.gas': {
    from: ['remixed', 'ResultDescriptions_Gas'],
    edits: [['beracun pada aras %d', 'toksik pada aras {depth}']],
    reason: '毒气用 gas toksik，和中毒 racun 分开',
  },
  'ResultDescriptions.bleeding': ['remixed', 'ResultDescriptions_Bleeding'],
  'ResultDescriptions.ooze': {
    from: ['remixed', 'ResultDescriptions_Ooze'],
    edits: [['lelehan kaustik pada aras %d', 'lendir kaustik pada aras {depth}']],
    reason: '腐蚀黏液和状态名 Lendir Kaustik 统一，并订正 mengakis',
  },
  'ResultDescriptions.fall': ['remixed', 'ResultDescriptions_Fall'],
  'ResultDescriptions.win': ['remixed', 'ResultDescriptions_Win'],
  'ResultDescriptions.viscosity': { own: '自译，未经母语者审校' },
  'WndStory.sewers': {
    from: ['remixed', 'WndStory_Sewers'],
    edits: [
      [
        'betul-betul berada di bawah Pekan ini, bahagian paling atas merupakan sistem pembentungan Pekan. Walaupun ia merupakan sebahagian dari Pekan, aras ini tidaklah begitu merbahaya. Walau bagaimanapun, tidak semestinya ianya sepenuhnya selemat, sekurang-kurangnya anda tidak perlu risau dengan sihir kejahatan',
        'terletak betul-betul di bawah Pekan, dan aras-aras atasnya sebenarnya ialah sistem pembetungan Pekan. Oleh sebab secara rasminya masih sebahagian daripada Pekan, aras-aras ini tidaklah begitu berbahaya. Tiada siapa akan menyebutnya tempat yang selamat, tetapi sekurang-kurangnya anda tidak perlu berdepan dengan sihir jahat',
      ],
    ],
    reason: 'berbahaya 拼成了 merbahaya',
  },
  'WndStory.prison': {
    from: ['remixed', 'WndStory_Prision'],
    edits: [
      [
        'dahulu sebuah penjara bawah tanah telah dibina khas untuk penjenayah paling bahaya. Pada ketika itu, ia adalah ide yang terbaik, kerana sukar melarikan diri. Tetapi semenjak kehadiran miasma yang muncul dari bawah tanah, para warden dan penghuni penjara menjadi gila. Akhirnya penjara ini telah diabaikan, walaupun masih ada tahanan yang terkurung di dalamnya.',
        'dahulu, sebuah penjara bawah tanah telah dibina di sini untuk penjenayah yang paling berbahaya. Pada ketika itu, ia kelihatan seperti idea yang sangat bijak, kerana memang sukar untuk melepaskan diri dari tempat ini. Namun tidak lama kemudian, miasma gelap mula meresap dari bawah, menyebabkan banduan dan pengawal menjadi gila. Akhirnya penjara ini ditinggalkan, walaupun beberapa banduan dibiarkan terkurung di sini.',
      ],
    ],
    reason: '来源漏了“当时看起来是好主意”的语气，ide、warden 不是马来语说法',
  },
  'WndStory.caves': {
    from: ['remixed', 'WndStory_Caves'],
    edits: [
      [
        'Jaringan gua, yang wujud di bawah penjara terbiar itu berpenghuni. Mereka berada terlalu bawah untuk diusahakan oleh penduduk dan sumber galiannya tidak mendapat perhatian dari pihak orang kerdil. Sebelum ini ada perhubungan dagangan antara dua negara, tetapi telah terhenti semenjak kejatuhan Metropolis Orang Kerdil. Hanya dihuni oleh gnoll dan haiwan bawah tanah sekarang ini.',
        'Gua-gua yang terbentang di bawah penjara terbiar ini hampir tidak berpenghuni. Ia terletak terlalu dalam untuk diusahakan oleh Pekan, dan galiannya terlalu sedikit untuk menarik minat orang kerdil. Dahulu ada sebuah pos perdagangan di laluan antara kedua-dua negara itu, tetapi ia telah lenyap sejak kemerosotan Metropolis Orang Kerdil. Kini hanya gnoll yang ada di mana-mana dan haiwan bawah tanah yang tinggal di sini.',
      ],
    ],
    reason: '来源说洞穴有人住，英文是几乎无人居住',
  },
  'WndStory.metropolis': {
    from: ['remixed', 'WndStory_Metropolis'],
    edits: [
      [
        'merupakan negara orang kerdil yang terhebat. Pada waktu kegemilangannya tentera orang kerdil berjaya menghalang serangan dewa purba dengan tentera setannya. Tetapi, kepulangan tentera telah membawa bibit-bibit kemusnahan kerana kemenangan tersebut adalah permulaan kejatuhan kerajaan orang kerdil.',
        'pernah menjadi negara kota orang kerdil yang terhebat. Pada zaman kegemilangannya, tentera mekanikal orang kerdil berjaya menangkis serangan dewa purba dan bala tentera setannya. Namun dikatakan bahawa pahlawan yang pulang membawa bersama benih-benih kerosakan, dan kemenangan itu menjadi permulaan kejatuhan kerajaan bawah tanah tersebut.',
      ],
    ],
    reason: '来源把“据说归来的战士带回腐败的种子”说成确定的事实',
  },
  'WndStory.halls': {
    from: ['remixed', 'WndStory_Halls'],
    edits: [
      [
        'Pada zaman dahulu aras ini merupakan pinggiran Metropolis. Selepas kemenangan terhadap dewa purba, orang kerdil terlalu lemah untuk membersihkan setan-setan yang masih ada. Sedikit demi sedikit setan-setan ini telah menguasai tempat ini dan kini dikenali sebagai Balai Setan. Sangat sedikit pengembara yang berjaya turun ke aras ini.',
        'Dahulu aras-aras ini merupakan pinggiran Metropolis. Selepas kemenangan yang mahal dalam peperangan dengan dewa purba, orang kerdil terlalu lemah untuk membersihkannya daripada saki-baki setan. Sedikit demi sedikit setan-setan memperkukuh cengkaman mereka di tempat ini, dan kini ia digelar Balai Setan. Sangat sedikit pengembara yang pernah turun sejauh ini...',
      ],
    ],
    reason: '来源漏了“代价惨重”，只说战胜',
  },
  'IntroScene.text': {
    from: ['remixed', 'IntroScene_Txt'],
    edits: [
      [
        'bangsa dan keturunan telah memasuki Kurungan Bawah Tanah sebelum ini. Sebahagian daripada mereka berjaya memperoleh harta karun dan artifak ajaib, tetapi ramai yang tidak pernah kembali. Walaubagaimanapun, tiada siapa yang berjaya memperoleh Azimat Yendor, yang diketahui tersembunyi jauh di dalam Kurungan Bawah Tanah ini. Dengan semangat waja dan mahu mengatasi cabaran ini, anda yakin tuah sentiasa bersama anda. Sekarang mari mulakan pengembaraan ini!',
        'jenis telah memasuki Kurungan Bawah Tanah sebelum anda. Sebahagian daripada mereka pulang membawa harta karun dan artifak ajaib, tetapi kebanyakannya tidak pernah didengar lagi. Namun tiada seorang pun berjaya membawa pulang Azimat Yendor, yang dikatakan tersembunyi jauh di dalam Kurungan Bawah Tanah. Anda rasa diri anda sudah bersedia untuk cabaran ini, dan yang paling penting, anda rasa tuah sedang menyebelahi anda. Tiba masanya untuk memulakan pengembaraan anda sendiri!',
      ],
    ],
    reason: '来源把“从此再无音讯”说成没回来，结尾也走样',
  },
} satisfies TranslationSources<typeof en>;
