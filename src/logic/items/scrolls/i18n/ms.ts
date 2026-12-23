// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Anda tidak boleh membaca skrol semasa buta',
    unknownName: 'skrol "{rune}"',
    unknownInfo:
      'Kertas kulit ini dipenuhi tulisan yang tidak dapat difahami, dan bertajuk rune {rune}. Siapa tahu apa jadinya jika ia dibaca dengan kuat?',
  },
  InventoryScroll: {
    warning: 'Anda pasti mahu membatalkan penggunaan skrol ini? Ia tetap akan habis digunakan.',
    yes: 'Ya, saya pasti',
    no: 'Tidak, saya ubah fikiran',
    title: 'Pilih satu item',
  },
  ScrollOfChallenge: {
    name: 'Skrol Cabaran',
    roar: 'Skrol ini mengeluarkan tempikan cabaran yang bergema di serata kurungan bawah tanah!',
    info: 'Apabila dibaca dengan kuat, skrol ini melepaskan tempikan cabaran yang membangunkan semua raksasa dan memberitahu mereka lokasi pembaca.',
  },
  ScrollOfEnchantment: {
    glows: '{item} anda bersinar dalam gelap',
    name: 'Skrol Sihir',
    title: 'Pilih item yang boleh disihir',
    info: 'Skrol ini mampu meresapkan sihir rawak ke dalam senjata atau zirah, memberinya kuasa istimewa.',
  },
  ScrollOfIdentify: {
    name: 'Skrol Pengecaman',
    title: 'Pilih satu item untuk dikenal pasti',
    itIs: 'Ini ialah {item}',
    info: 'Mendedahkan semua rahsia satu item secara kekal.',
  },
  ScrollOfLullaby: {
    name: 'Skrol Dodoi',
    melody: 'Skrol itu mendendangkan melodi yang menenangkan.',
    one: 'Skrol itu mendendangkan melodi yang menenangkan dan {name} tertidur!',
    many: 'Skrol itu mendendangkan melodi yang menenangkan dan raksasa-raksasa tertidur!',
    info: 'Melodi yang menenangkan akan membuat semua makhluk dalam medan pandangan anda tidur lena, memberi anda peluang untuk lari atau menyerang hendap mereka.',
  },
  ScrollOfMagicMapping: {
    layout: 'Anda kini tahu selok-belok bentangan aras ini.',
    name: 'Skrol Pemetaan Ajaib',
    info: 'Apabila skrol ini dibaca, imej sejernih kristal terpahat dalam ingatan anda, memberitahu anda susun atur aras dengan tepat dan mendedahkan semua rahsia tersembunyi. Lokasi item dan makhluk kekal tidak diketahui.',
  },
  ScrollOfMirrorImage: {
    name: 'Skrol Imej Cermin',
    info: 'Jampi pada skrol ini mewujudkan kembar khayalan si pembaca, yang akan mengejar musuh-musuhnya.',
  },
  ScrollOfPsionicBlast: {
    name: 'Skrol Ledakan Psionik',
    info: 'Skrol ini mengandungi tenaga pemusnah yang boleh disalurkan melalui batin untuk memberikan kecederaan teruk kepada semua makhluk dalam medan pandangan. Pancaran cahaya yang mengiringinya membutakan buat sementara semua yang berada dalam kawasan kesan, termasuk pembaca skrol.',
  },
  ScrollOfRecharging: {
    name: 'Skrol Pengecasan Semula',
    nothing: 'pusuan tenaga mengalir dalam beg galas anda, tetapi tiada apa-apa berlaku',
    info: 'Kuasa sihir mentah yang terikat dalam kertas kulit ini, apabila dilepaskan, akan mengecas penuh semua tongkat sakti pembaca.',
    charged: {
      other: 'pusuan tenaga mengalir dalam beg galas anda, mengecas tongkat sakti anda',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed:
      'Beg galas anda bersinar-sinar dengan cahaya pembersihan, dan tenaga kejahatan telah menghilang.',
    notCleansed:
      'Beg galas anda bersinar-sinar dengan cahaya pembersihan, tetapi tiada apa yang berlaku.',
    name: 'Skrol Pembatalan Sumpahan',
    info: 'Jampi pada skrol ini serta-merta menanggalkan daripada senjata, zirah, cincin dan barang bawaan pembaca sebarang sihir jahat yang mungkin menghalang pemakainya daripada menanggalkannya.',
  },
  ScrollOfTeleportation: {
    teleported: 'Dalam sekelip mata anda beralih ke lokasi lain dalam aras ini.',
    noTeleport: 'Aura tenaga ajaib yang kuat dalam tempat ini menghalang anda beralih lokasi!',
    name: 'Skrol Teleportasi',
    info: 'Jampi pada kertas kulit ini serta-merta memindahkan pembacanya ke lokasi rawak di aras kurungan bawah tanah ini. Ia boleh digunakan untuk lari daripada bahaya, tetapi pembaca yang malang mungkin tiba di tempat yang lebih berbahaya.',
  },
  ScrollOfTerror: {
    name: 'Skrol Ketakutan',
    flash: 'Skrol memancarkan denyar cahaya merah yang terang',
    one: 'Skrol memancarkan denyar cahaya merah yang terang dan {name} terus melarikan diri!',
    many: 'Skrol memancarkan denyar cahaya merah yang terang dan raksasa terus melarikan diri!',
    info: 'Denyar cahaya merah akan menguasai semua makhluk dalam medan pandangan anda dengan ketakutan, lalu mereka berpaling dan lari. Menyerang musuh yang sedang lari akan menghilangkan kesannya.',
  },
  ScrollOfUpgrade: {
    looksBetter: '{item} anda nampaknya lebih baik berbanding dahulu',
    name: 'Skrol Naik Taraf',
    title: 'Pilih item untuk dinaik taraf',
    info: 'Skrol ini menaik taraf satu item dan meningkatkan mutunya. Tongkat sakti bertambah kuasa dan bilangan casnya; senjata memberikan lebih banyak kecederaan atau lebih kerap mengena sasaran; sut zirah menangkis lebih banyak pukulan; kesan cincin pada pemakainya menjadi lebih kuat. Senjata dan zirah juga memerlukan Kekuatan yang lebih sedikit, dan sebarang sumpahan pada item akan diangkat.',
  },
  ScrollOfWipeOut: {
    blinded: 'Anda tidak boleh membaca skrol semasa buta',
    name: 'Skrol Pemusnahan',
    info: 'Bacalah skrol ini untuk melepaskan kemurkaan roh kurungan bawah tanah yang membunuh segala-galanya di aras ini. Baiklah, hampir segala-galanya. Sesetengah makhluk yang lebih berkuasa mungkin tidak terjejas.',
  },
} satisfies Translation<typeof en, 'ms'>;
