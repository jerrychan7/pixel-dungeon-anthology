// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'TRINKI',
    drop: 'FALIGI',
    throw: 'ĴETI',
    endTheGame: 'FINI LA LUDON',
    apply: 'APLIKI',
    equip: 'SURMETI',
    unequip: 'DEMETI',
    shatter: 'DISBATI',
    set: 'LOKI',
    return: 'REVENI',
    read: 'LEGI',
    light: 'EKLUMIGI',
    spectralBlades: 'FANTOMAJ KLINGOJ',
    moltenEarth: 'FANDITA TERO',
    smokeBomb: 'FUMBOMBO',
    heroicLeap: 'HEROA SALTO',
    open: 'MALFERMI',
    eat: 'MANĜI',
    mine: 'MINI',
    zap: 'PAFI',
    merge: 'KUNFANDI',
    disenchant: 'MALSORĈI',
    reforge: 'REFORĜI',
    plant: 'PLANTI',
  },
  About: {
    sourceCode: 'Fontkodo de ĉi tiu eldono',
    licenses: 'Permesiloj',
  },
  Language: {
    loadFailed: 'Ne eblis ŝargi la lingvon {name}. Montriĝas la angla.',
    retry: 'Reprovi',
    retrying: 'Reprovado…',
    connectionFailed: 'Ne eblis ŝargi la lingvon {name}. Kontrolu vian konekton.',
    refresh: 'La ludo estis ĝisdatigita. Bonvolu reŝargi la paĝon.',
    close: 'Fermi',
  },
  App: {
    newVersion: 'Nova versio estas preta.',
    update: 'Ĝisdatigi',
    pageTitle: 'Antologio de Pixel Dungeon: TTT-eldono',
    readingSaves: 'Legado de konservitaj ludoj…',
    loadingImages: 'Ŝargado de bildoj',
    imageProgress: 'Progreso de la ŝargado de bildoj',
    retry: 'Reprovi',
    slow: 'Tio daŭras longe. Vi povas plu atendi aŭ reŝargi la paĝon.',
    saveFailed: 'Ne eblis konservi la ludon. Se vi nun fermos la paĝon, vi perdos la progreson.',
    saveFull:
      'Ne eblis konservi: la memoro de la retumilo estas plena. Liberigu iom da spaco. Ne forviŝu la datumojn de ĉi tiu retejo, alie viaj konservitaj ludoj perdiĝos.',
    close: 'Fermi',
    pageFailed: 'La paĝo ne ŝargiĝis. Kontrolu vian konekton kaj reprovu.',
    newerSave:
      'Ĉi tiun konservon skribis pli nova versio de la ludo. Reŝargu la paĝon por ricevi la plej novan version. Via konservo ne estis ŝanĝita. Se vi ankoraŭ vidas ĉi tion post reŝargo, reprovu poste.',
    refresh: 'Reŝargi',
  },
  Failure: {
    openSavesDetail: 'La retumilo ne povis malfermi la datumbazon de konservitaj ludoj.',
    saveSlowDetail: 'La konservado de la ludo daŭras tro longe.',
    seeConsole: 'La detaloj estas en la konzolo de la retumilo.',
    startFailed: 'La ludo ne povis starti. Bonvolu reŝargi la paĝon.',
    unsupported: 'Ĉi tiu retumilo ne povas ruli la ludon.',
    unsupportedDetail:
      'Al la retumilo mankas funkcioj, kiujn la konservado bezonas (navigator.locks kaj IndexedDB). Tio okazas, kiam la retumilo estas tro malnova, aŭ kiam la ludo estas malfermita de http-adreso en loka reto: uzu https aŭ localhost.',
    tooOldDetail:
      'Ĉi tiu retumilo estas tro malnova. Bonvolu ĝisdatigi ĝin aŭ uzi alian retumilon.',
    readSaves: 'Ne eblis legi la konservitajn ludojn.',
    openElsewhere: 'La ludo jam estas malfermita en alia langeto. Fermu tiun kaj premu “Reprovi”.',
    images: 'Ne eblis ŝargi la bildojn. Se reprovado ne helpas, bonvolu reŝargi la paĝon.',
    imagesDetail: 'Bildoj, kiuj ne ŝargiĝis: {count} ({names}).',
    crashed: 'Io misiris en la ludo. Bonvolu reŝargi la paĝon.',
    screen: 'Io misiris sur la ekrano. Bonvolu reŝargi la paĝon.',
    screenStart: 'Ne eblis startigi la ekranon.',
    webgl2:
      'Ĉi tiu retumilo ne povas malfermi WebGL2, do la labirinto ne povas esti desegnita. Uzu pli novan retumilon aŭ ŝaltu aparataran akceladon en la agordoj de la retumilo.',
    endRun: 'Io misiris dum la finado de ĉi tiu ludo. Bonvolu reŝargi la paĝon.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'eo'>;
