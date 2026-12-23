// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify:
      'már eléggé kiismerted ezt a tárgyat ahhoz, hogy azonosítsd: {item}. Ez nem más, mint: {result}.',
    unequipTitle: 'Vegyél le egy gyűrűt',
    unequipMessage: 'Egyszerre csak két gyűrűt viselhetsz. Vedd le az egyik viselt gyűrűdet.',
    known: 'Ez nem más, mint: {item}',
    tightens: 'fájdalmasan szorul az ujjadra: {item}',
    broken: 'törött {item}',
    unknownName: '{gem} gyűrű',
    unknownInfo:
      'Ezt a fémkarikát egy nagy, a sötétben csillogó drágakő díszíti, amelynek a fajtája: {gem}. Ki tudja, milyen hatása van, ha felveszed?',
    onFinger: '{desc}\n\nAz ujjadon van: {name}.',
    onFingerCursed: '{desc}\n\nAz ujjadon van: {name}. Mivel átkozott, nem tudod levenni.',
    lurking: '{desc}\n\nÉrzed, hogy rosszindulatú mágia lappang benne: {name}.',
    gems: {
      diamond: 'gyémánt',
      opal: 'opál',
      garnet: 'gránát',
      ruby: 'rubin',
      amethyst: 'ametiszt',
      topaz: 'topáz',
      onyx: 'ónix',
      tourmaline: 'turmalin',
      emerald: 'smaragd',
      sapphire: 'zafír',
      quartz: 'kvarc',
      agate: 'agát',
    },
  },
  RingOfAccuracy: {
    name: 'pontossággyűrű',
    info: 'Ez a gyűrű növeli az esélyedet az ellenség eltalálására.',
  },
  RingOfDetection: {
    name: 'érzékelés gyűrűje',
    info: 'E gyűrű viselője keresgélés nélkül észreveszi a rejtett titkokat – csapdákat és titkos ajtókat. Az érzékelés megromlott gyűrűi ellenben eltompítják az érzékeket, így még célzott kereséssel is nehezebb észrevenni a titkokat.',
  },
  RingOfElements: {
    name: 'elemek gyűrűje',
    info: 'Ez a gyűrű ellenállást ad a különféle elemekkel, például a tűzzel, villámmal, gázokkal szemben. A negatív hatások időtartamát is csökkenti.',
  },
  RingOfEvasion: {
    name: 'kijátszás gyűrűje',
    info: 'Ez a gyűrű növeli az esélyedet az ellenség támadásának kikerülésére.',
  },
  RingOfHaggler: {
    name: 'alkudozó gyűrűje',
    info: 'Valójában ennek a gyűrűnek nincs semmilyen mágikus hatása, de jelzi a boltosoknak és árusoknak, hogy a viselője a Tolvajok Céhének tagja. Rendszerint örömmel adnak kedvezményt az ideiglenes bántatlanság ígéretéért cserébe. A gyűrű fejlesztése nem ad további előnyt.',
  },
  RingOfHaste: {
    name: 'sietséggyűrű',
    info: 'Ez a gyűrű felgyorsítja viselője számára az idő folyását, így minden cselekvést kicsit gyorsabban végezhet el.',
  },
  RingOfHerbalism: {
    name: 'gyógynövények gyűrűje',
    info: 'Ez a gyűrű növeli az esélyedet, hogy a letaposott fűből harmatot és magokat gyűjts.',
  },
  RingOfMending: {
    name: 'gyógyulás gyűrűje',
    info: 'Ez a gyűrű fokozza a test regeneráló képességét, így az elvesztett életerő gyorsabban tér vissza. A megromlott gyűrűk lassítják vagy akár le is állítják a természetes regenerációt.',
  },
  RingOfPower: {
    name: 'hatalom gyűrűje',
    info: 'A gyűrűből áradó erőtérben a pálcáid erősebbé válnak. A hatalom megromlott gyűrűi ellenben gyengítik a pálcáidat.',
  },
  RingOfSatiety: {
    name: 'jóllakottság gyűrűje',
    info: 'E gyűrűt viselve tovább bírod élelem nélkül. A jóllakottság megromlott gyűrűi ennek az ellenkezőjét okozzák.',
  },
  RingOfShadows: {
    name: 'árnyak gyűrűje',
    info: 'Ha ezt a gyűrűt viseled, az ellenségek kisebb eséllyel vesznek észre. Az árnyak megromlott gyűrűi viszont riasztják azokat, akik egyébként talán észre sem vettek volna.',
  },
  RingOfThorns: {
    name: 'tüskék gyűrűje',
    info: 'Bár ez a gyűrű nem ad valódi tüskéket, a téged támadó ellenség maga is megsebesül az általa okozott sebzés egy részével. A gyűrű fejlesztése nem ad további előnyt.',
  },
} satisfies Translation<typeof en, 'hu'>;
