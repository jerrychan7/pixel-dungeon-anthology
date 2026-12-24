// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Tongkat sakti {wood} yang nipis ini terasa hangat apabila disentuh. Siapa tahu apa jadinya jika digunakan?',
    damage:
      'Apabila tongkat sakti ini digunakan sebagai senjata jarak dekat, purata kecederaannya ialah {damage} mata bagi setiap pukulan.',
    weapon: 'Anda boleh menggunakan tongkat sakti ini sebagai senjata jarak dekat.',
    fizzles: 'tongkat sakti anda hanya berdesis; mungkin casnya sudah habis',
    selfTarget: 'Anda tidak boleh sasar diri anda sendiri',
    identify: 'Anda kini sudah cukup biasa dengan {item} anda.',
    merged: 'anda menggabungkan dua tongkat sakti anda untuk menghasilkan {item}',
    selectToMerge: 'Pilih tongkat sakti untuk digabungkan',
    prompt: 'Pilih arah tembakan',
    broken: '{item} rosak',
    unknownName: 'tongkat sakti {wood}',
    woods: {
      holly: 'holi',
      yew: 'cemara',
      ebony: 'hitam',
      cherry: 'ceri',
      teak: 'jati',
      rowan: 'rowan',
      willow: 'willow',
      mahogany: 'mahogani',
      bamboo: 'buluh',
      purpleheart: 'purpleheart',
      oak: 'oak',
      birch: 'birch',
    },
  },
  WandOfAmok: {
    name: 'Tongkat Sakti Amuk',
    nothing: 'tiada apa-apa berlaku',
    info: 'Cahaya ungu daripada tongkat sakti ini akan membuat sasaran mengamuk dan menyerang makhluk rawak di sekitarnya.',
  },
  WandOfAvalanche: {
    name: 'Tongkat Sakti Runtuhan',
    killed: 'Anda membunuh diri sendiri dengan Tongkat Sakti Runtuhan milik anda...',
    info: 'Apabila tembakan tongkat sakti ini mengena dinding (atau halangan pepejal lain), ia menyebabkan runtuhan batu yang mencederakan dan memegunkan semua makhluk dalam kawasan terjejas.',
  },
  WandOfBlink: {
    name: 'Tongkat Sakti Kerdipan',
    info: 'Tongkat sakti ini membolehkan anda berteleport ke arah yang dipilih. Makhluk dan halangan tidak bernyawa akan menyekat teleportasi itu.',
  },
  WandOfDisintegration: {
    name: 'Tongkat Sakti Penguraian',
    info: 'Tongkat sakti ini memancarkan sinar tenaga pemusnah yang menembusi semua makhluk di laluannya. Semakin banyak sasaran yang kena, semakin besar kecederaan pada setiap satunya.',
  },
  WandOfFirebolt: {
    name: 'Tongkat Sakti Bebola Api',
    killed: 'Anda membunuh diri sendiri dengan Tongkat Sakti Bebola Api milik anda...',
    info: 'Tongkat sakti ini melepaskan semburan api ajaib. Ia akan menyalakan rupa bumi yang mudah terbakar, serta mencederakan dan membakar makhluk yang terkena.',
  },
  WandOfFlock: {
    baa1: 'Baa!',
    baa2: 'Baa?',
    baa3: 'Baa.',
    baa4: 'Baa...',
    name: 'Tongkat Sakti Kawanan',
    info: 'Sekali libasan tongkat sakti ini memanggil sekawan kambing biri-biri ajaib, yang membentuk halangan sementara yang tidak dapat ditembusi.',
    sheep: 'kambing biri-biri',
    sheepInfo:
      'Ini kambing biri-biri ajaib. Apa yang ajaib sangat? Anda tidak boleh membunuhnya. Ia akan berdiri di situ sehingga lenyap secara ajaib, sambil asyik memamah biak dengan pandangan kosong.',
  },
  WandOfLightning: {
    name: 'Tongkat Sakti Kilat',
    killed: 'Anda membunuh diri sendiri dengan Tongkat Sakti Kilat milik anda...',
    info: 'Tongkat sakti ini menghasilkan lengkung elektrik maut yang mencederakan beberapa makhluk yang berdiri berdekatan.',
  },
  WandOfMagicMissile: {
    selectWand: 'Pilih tongkat sakti untuk dinaik taraf',
    disenchanted:
      'anda menyahsihir Tongkat Sakti Misil Magik dan menggunakan patinya untuk menaik taraf {item} anda',
    name: 'Tongkat Sakti Misil Magik',
    killed: 'Anda membunuh diri sendiri dengan Tongkat Sakti Misil Magik milik anda...',
    info: 'Tongkat sakti ini melancarkan misil tenaga sihir tulen yang memberikan kecederaan sederhana kepada sasaran.',
  },
  WandOfPoison: {
    name: 'Tongkat Sakti Beracun',
    nothing: 'tiada apa-apa berlaku',
    info: 'Letusan keji daripada sebatang kayu terpiuh ini menyaluti sasarannya dengan bisa yang membawa maut. Makhluk yang keracunan akan cedera secara berkala sehingga kesannya tamat. Tempoh kesannya bertambah mengikut tahap tongkat sakti ini.',
  },
  WandOfReach: {
    transported: 'Anda telah memindahkan {item} secara magik ke dalam beg galas anda',
    name: 'Tongkat Sakti Jangkauan',
    info: 'Tongkat sakti serba guna ini boleh digunakan untuk mencapai objek dari jauh dan bertukar tempat dengan musuh. Gelombang daya sihirnya akan mempengaruhi semua petak yang dilaluinya: mencetuskan perangkap, memijak tumbuhan tinggi, membuka pintu yang tertutup dan menutup pintu yang terbuka.',
  },
  WandOfRegrowth: {
    name: 'Tongkat Sakti Pertumbuhan Semula',
    nothing: 'tiada apa-apa berlaku',
    info: '"Apabila kehidupan berakhir, kehidupan baharu sentiasa mula tumbuh... Kitaran abadi itu sentiasa kekal!"',
  },
  WandOfSlowness: {
    name: 'Tongkat Sakti Kelembapan',
    nothing: 'tiada apa-apa berlaku',
    info: 'Tongkat sakti ini akan menyebabkan makhluk bergerak dan menyerang pada separuh kelajuan biasanya sehingga kesannya tamat',
  },
  WandOfTeleportation: {
    name: 'Tongkat Sakti Teleportasi',
    teleported: '{name} telah memindahkan {target} ke suatu tempat',
    nothing: 'tiada apa-apa berlaku',
    info: 'Tembakan tongkat sakti ini akan memindahkan makhluk, di luar kehendaknya, ke lokasi rawak di aras semasa.',
  },
} satisfies Translation<typeof en, 'ms'>;
