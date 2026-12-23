// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Scroll.blinded': {
    from: ['remixed', 'Scroll_Blinded'],
    edits: [['kerana tidak nampak', 'semasa buta']],
    reason: 'kerana tidak nampak 改成 semasa buta',
  },
  'Scroll.unknownName': ['remixed', 'Scroll_Name'],
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    edits: [
      [
        'kekulit ini dipenuhi dengan tulis yang sukar dibaca, dan terdapat tajuk rune %s. Siapa tahu apa yang ia lakukan jika',
        'kulit ini dipenuhi tulisan yang tidak dapat difahami, dan bertajuk rune {rune}. Siapa tahu apa jadinya jika ia',
      ],
    ],
    reason: 'kekulit、tulis 写错',
  },
  'InventoryScroll.warning': {
    from: ['remixed', 'InventoryScroll_Warning'],
    edits: [
      [
        'batalkan penggunaan skrol ini? Malangnya ia tetap',
        'membatalkan penggunaan skrol ini? Ia tetap akan habis',
      ],
    ],
    reason: 'Malangnya 多余，漏了“仍会用掉”',
  },
  'InventoryScroll.yes': {
    from: ['remixed', 'InventoryScroll_Yes'],
    edits: [['Saya', 'saya']],
    reason: '句中 Saya 不大写',
  },
  'InventoryScroll.no': {
    from: ['remixed', 'Chasm_No'],
    edits: [['Saya ubah pendirian saya', 'saya ubah fikiran']],
    reason: '句中 Saya 不大写',
  },
  'InventoryScroll.title': ['remixed', 'Carcass_SelectItem'],
  'ScrollOfChallenge.name': ['remixed', 'ScrollOfChallenge_Name'],
  'ScrollOfChallenge.roar': ['remixed', 'ScrollOfChallenge_Info1'],
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    edits: [
      [
        'Ketika membacanya dengan kuat, skrol ini melepaskan tempikan cabaran yang membangunkan semua raksaksa dan beritahu',
        'Apabila dibaca dengan kuat, skrol ini melepaskan tempikan cabaran yang membangunkan semua raksasa dan memberitahu',
      ],
    ],
    reason: 'raksasa 拼成了 raksaksa',
  },
  'ScrollOfEnchantment.glows': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.name': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.title': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.info': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.name': ['remixed', 'ScrollOfIdentify_Name'],
  'ScrollOfIdentify.title': ['remixed', 'ScrollOfIdentify_InvTitle'],
  'ScrollOfIdentify.itIs': ['remixed', 'ScrollOfIdentify_Info1'],
  'ScrollOfIdentify.info': {
    from: ['remixed', 'ScrollOfIdentify_Info'],
    edits: [['Dedahkan', 'Mendedahkan']],
    reason: '描述句用 meN- 动词',
  },
  'ScrollOfLullaby.name': ['remixed', 'ScrollOfLullaby_Name'],
  'ScrollOfLullaby.melody': {
    from: ['remixed', 'ScrollOfLullaby_Info1'],
    edits: [['yang mendodoikan melodi', 'itu mendendangkan melodi yang']],
    reason: 'mendodoikan 作谓语不通',
  },
  'ScrollOfLullaby.one': {
    from: ['remixed', 'ScrollOfLullaby_Info2'],
    edits: [
      [
        'yang mendodoikan melodi menenangkan dan %s terus tidur nyenyak!',
        'itu mendendangkan melodi yang menenangkan dan {name} tertidur!',
      ],
    ],
    reason: 'mendodoikan 作谓语不通',
  },
  'ScrollOfLullaby.many': {
    from: ['remixed', 'ScrollOfLullaby_Info3'],
    edits: [
      [
        'yang mendodoikan melodi menenangkan dan raksaksa terus tidur nyenyak!',
        'itu mendendangkan melodi yang menenangkan dan raksasa-raksasa tertidur!',
      ],
    ],
    reason: 'raksasa 拼成了 raksaksa',
  },
  'ScrollOfLullaby.info': {
    from: ['remixed', 'ScrollOfLullaby_Info'],
    edits: [
      [
        'menenangkan akan menyebabkan semua makhluk dalam jangkauan penglihatan anda tidur nyenyak, membolehkan anda lari atau membuat serangan hendap kepada',
        'yang menenangkan akan membuat semua makhluk dalam medan pandangan anda tidur lena, memberi anda peluang untuk lari atau menyerang hendap',
      ],
    ],
    reason: 'mendodoikan 作谓语不通',
  },
  'ScrollOfMagicMapping.layout': {
    from: ['remixed', 'ScrollOfMagicMapping_Layout'],
    edits: [['selok-belok bentangan', 'susun atur']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'ScrollOfMagicMapping.name': ['remixed', 'ScrollOfMagicMapping_Name'],
  'ScrollOfMagicMapping.info': {
    from: ['remixed', 'ScrollOfMagicMapping_Info'],
    edits: [
      [
        'Ketika skrol ini dibacakan, satu imej jelas berkenaan bentangan aras dan mendedahkan semua rahsia yang tersembunyi ke dalam ingatan anda. Lokasi item dan mahkluk masih',
        'Apabila skrol ini dibaca, imej sejernih kristal terpahat dalam ingatan anda, memberitahu anda susun atur aras dengan tepat dan mendedahkan semua rahsia tersembunyi. Lokasi item dan makhluk',
      ],
    ],
    reason: '来源漏意思或译反',
  },
  'ScrollOfMirrorImage.name': ['remixed', 'ScrollOfMirrorImage_Name'],
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [
      [
        'Setelah membaca skrol ini akan wujud satu lagi kembar ilusi sipembaca, yang akan dikejar oleh pihak musuh.',
        'Jampi pada skrol ini mewujudkan kembar khayalan si pembaca, yang akan mengejar musuh-musuhnya.',
      ],
    ],
    reason: '来源漏意思或译反',
  },
  'ScrollOfPsionicBlast.name': ['remixed', 'ScrollOfPsionicBlast_Name'],
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    edits: [
      [
        'pemusnahan, yang boleh disalur secara psionik untuk memberikan kecederaan teruk kepada semua makhluk dalam medan penglihatannya. Satu denyar cahaya yang muncul bersama-sama akan membutakan buat sementara semua orang dalam lingkungan termasuklah',
        'pemusnah yang boleh disalurkan melalui batin untuk memberikan kecederaan teruk kepada semua makhluk dalam medan pandangan. Pancaran cahaya yang mengiringinya membutakan buat sementara semua yang berada dalam kawasan kesan, termasuk',
      ],
    ],
    reason: 'psionik 改用通行说法',
  },
  'ScrollOfRecharging.name': ['remixed', 'ScrollOfRecharging_Name'],
  'ScrollOfRecharging.nothing': {
    from: ['remixed', 'ScrollOfRecharging_Info2'],
    edits: [['satu pusuan tenaga mengalir masuk ke beg', 'pusuan tenaga mengalir dalam beg galas']],
    reason: '来源语序不通',
  },
  'ScrollOfRecharging.info': {
    from: ['remixed', 'ScrollOfRecharging_Info'],
    edits: [
      [
        'ajaib mentah yang diikat dalam kertas kekulit ini, bila dilepaskan, akan mengecas semula semua tongkat sakti pembaca menjadi penuh.',
        'sihir mentah yang terikat dalam kertas kulit ini, apabila dilepaskan, akan mengecas penuh semua tongkat sakti pembaca.',
      ],
    ],
    reason: '来源语序不通',
  },
  'ScrollOfRecharging.charged.other': {
    from: ['remixed', 'ScrollOfRecharging_Info1b'],
    edits: [
      [
        'satu pusuan tenaga mengalir masuk ke beg anda, dan mengecas tongkat sakti di dalamnya',
        'pusuan tenaga mengalir dalam beg galas anda, mengecas tongkat sakti anda',
      ],
    ],
    reason: '来源语序不通',
  },
  'ScrollOfRemoveCurse.cleansed': ['remixed', 'ScrollOfRemoveCurse_Proced'],
  'ScrollOfRemoveCurse.notCleansed': ['remixed', 'ScrollOfRemoveCurse_NoProced'],
  'ScrollOfRemoveCurse.name': ['remixed', 'ScrollOfRemoveCurse_Name'],
  'ScrollOfRemoveCurse.info': {
    from: ['remixed', 'ScrollOfRemoveCurse_Info'],
    edits: [
      [
        'Setelah skrol ini dibaca, serta-merta apa jua sihir jahat yang disumpah masuk pada senjata, perisai, cincin dan item dibawa akan ditawarkan supaya pemakai dapat',
        'Jampi pada skrol ini serta-merta menanggalkan daripada senjata, zirah, cincin dan barang bawaan pembaca sebarang sihir jahat yang mungkin menghalang pemakainya daripada',
      ],
    ],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'ScrollOfTeleportation.teleported': {
    from: ['remixed', 'ScrollOfTeleportation_Teleport'],
    edits: [['beralih ke lokasi lain dalam', 'dipindahkan ke lokasi lain di']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'ScrollOfTeleportation.noTeleport': {
    from: ['remixed', 'ScrollOfTeleportation_NoTeleport'],
    edits: [
      [
        'tenaga ajaib yang kuat dalam tempat ini menghalang anda beralih lokasi!',
        'sihir kuat di tempat ini menghalang anda daripada berteleport!',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'ScrollOfTeleportation.name': ['remixed', 'ScrollOfTeleportation_Name'],
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [
      [
        'Mantera dalam kertas kekulit ini mengalih pembaca serta-merta ke lokasi lain secara rawak dalam aras kurungan bawah tanah. Ia boleh digunakan untuk lari dari situasi merbahaya, tetapi pembaca malang mungkin beralih ke tempat yang lebih bahaya.',
        'Jampi pada kertas kulit ini serta-merta memindahkan pembacanya ke lokasi rawak di aras kurungan bawah tanah ini. Ia boleh digunakan untuk lari daripada bahaya, tetapi pembaca yang malang mungkin tiba di tempat yang lebih berbahaya.',
      ],
    ],
    reason: 'berbahaya 拼成了 merbahaya',
  },
  'ScrollOfTerror.name': ['remixed', 'ScrollOfTerror_Name'],
  'ScrollOfTerror.flash': {
    from: ['remixed', 'ScrollOfTerror_Info1'],
    edits: [['memancarkan', 'itu memancarkan']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'ScrollOfTerror.one': {
    from: ['remixed', 'ScrollOfTerror_Info2'],
    edits: [
      [
        'memancarkan denyar cahaya merah yang terang dan %s terus',
        'itu memancarkan denyar cahaya merah yang terang dan {name}',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'ScrollOfTerror.many': {
    from: ['remixed', 'ScrollOfTerror_Info3'],
    edits: [
      [
        'memancarkan denyar cahaya merah yang terang dan raksaksa terus',
        'itu memancarkan denyar cahaya merah yang terang dan raksasa-raksasa',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'ScrollOfTerror.info': {
    from: ['remixed', 'ScrollOfTerror_Info'],
    edits: [
      [
        'Satu denyar cahaya merah yang menyelubungi semua makhluk dalam pandangan anda menyebabkan mereka ketakutan, berpatah balik dan lari ketakutan. Jika menyerang musuh yang melarikan diri akan membatalkan kesan ini.',
        'Denyar cahaya merah akan menguasai semua makhluk dalam medan pandangan anda dengan ketakutan, lalu mereka berpaling dan lari. Menyerang musuh yang sedang lari akan menghilangkan kesannya.',
      ],
    ],
    reason: '来源两次重复“害怕地跑”',
  },
  'ScrollOfUpgrade.looksBetter': ['remixed', 'Blacksmith_LooksBetter'],
  'ScrollOfUpgrade.name': {
    from: ['remixed', 'ScrollOfUpgrade_Name'],
    edits: [['Penataran', 'Naik Taraf']],
    reason: '升级统一叫 naik taraf',
  },
  'ScrollOfUpgrade.title': {
    from: ['remixed', 'ScrollOfUpgrade_InvTitle'],
    edits: [['satu item untuk ditatarkan', 'item untuk dinaik taraf']],
    reason: '升级统一叫 naik taraf',
  },
  'ScrollOfUpgrade.info': {
    from: ['remixed', 'ScrollOfUpgrade_Info'],
    edits: [
      [
        'menatar satu item sahaja, menambahbaik kualitinya. Tongkat sakti akan bertambah kuasa dan bilangan casnya; senjata akan memberikan lebih banyak kecederaan atau sasaran lebih tepat; suit perisai dapat menempis lebih banyak pukulan; kesan cincin pada pemakainya akan bertambah kekuatannya. Senjata dan perisai juga mudah digunakan iaitu kurang tenaga kekuatan, dan mana-mana sumpahan pada item akan ditawarkan.',
        'menaik taraf satu item dan meningkatkan mutunya. Tongkat sakti bertambah kuasa dan bilangan casnya; senjata memberikan lebih banyak kecederaan atau lebih kerap mengena sasaran; sut zirah menangkis lebih banyak pukulan; kesan cincin pada pemakainya menjadi lebih kuat. Senjata dan zirah juga memerlukan Kekuatan yang lebih sedikit, dan sebarang sumpahan pada item akan diangkat.',
      ],
    ],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'ScrollOfWipeOut.blinded': {
    from: ['remixed', 'Scroll_Blinded'],
    edits: [['kerana tidak nampak', 'semasa buta']],
    reason: 'kerana tidak nampak 改成 semasa buta',
  },
  'ScrollOfWipeOut.name': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
