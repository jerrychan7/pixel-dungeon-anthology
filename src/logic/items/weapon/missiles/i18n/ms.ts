// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'bumerang',
    info: 'Apabila dilontar ke arah musuh, senjata kayu leper melengkung ini akan kembali ke tangan pelontarnya.',
  },
  CurareDart: {
    name: 'damak kurare',
    info: 'Damak kecil yang jahat ini tidak memberikan banyak kecederaan, tetapi boleh melumpuhkan sasaran sehingga tidak berdaya dan tidak bergerak buat seketika.',
  },
  Dart: {
    name: 'damak',
    info: 'Pancang logam ringkas ini diberatkan supaya terbang lurus dan menyengat mangsanya dengan sekali petikan pergelangan tangan.',
  },
  IncendiaryDart: {
    name: 'damak pembakar',
    info: 'Pancang pada setiap damak ini direka untuk melekat pada sasaran, sementara sebatian tidak stabil yang diikat sepanjang batangnya meletus menjadi nyalaan terang.',
  },
  Javelin: {
    name: 'lembing',
    info: 'Batang logam ini diberatkan supaya pancang di hujungnya kekal di hadapan semasa melayang di udara.',
  },
  MissileWeapon: {
    title: 'Senjata lontar',
    yes: 'Ya, saya tahu apa yang saya buat',
    no: 'Tidak, saya ubah fikiran',
    sure: 'Anda pasti mahu memakainya sebagai senjata jarak dekat?',
    average: '\n\nPurata kecederaan senjata ini ialah {damage} mata bagi setiap pukulan. ',
    encumbered:
      'Oleh sebab Kekuatan anda tidak mencukupi, ketepatan dan kelajuan serangan anda dengan {name} ini berkurangan.',
    strong:
      'Oleh sebab Kekuatan anda berlebihan, kecederaan serangan anda dengan {name} ini bertambah.',
    held: '\n\nAnda menggenggam {name}, sedia digunakan.',
  },
  Shuriken: {
    name: 'shuriken',
    info: 'Kepingan logam berbentuk bintang dengan bilah setajam pisau cukur ini memberikan kecederaan teruk apabila mengena sasaran. Ia boleh dilontar dengan sangat pantas.',
  },
  Tamahawk: {
    name: 'tomahawk',
    info: 'Kapak lontar ini tidaklah begitu berat, tetapi masih memerlukan Kekuatan yang tinggi untuk digunakan dengan berkesan.',
  },
} satisfies Translation<typeof en, 'ms'>;
