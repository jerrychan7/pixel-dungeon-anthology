// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Ez a vékony pálca, amelynek az anyaga {wood}, érintésre meleg. Ki tudja, mi történik, ha használják?',
    damage:
      'Ha ezt a pálcát közelharci fegyverként használod, átlagosan {damage} pontot sebez ütésenként.',
    weapon: 'Ezt a pálcát közelharci fegyverként is használhatod.',
    fizzles: 'a pálcád csak sistereg; úgy látszik, egyelőre kifogytak a töltetei',
    selfTarget: 'Magadat nem célozhatod!',
    identify: 'Már eléggé kiismerted ezt a tárgyat: {item}.',
    merged: 'két pálcádat eggyé olvasztottad: {item}',
    selectToMerge: 'Válassz egy egyesítendő pálcát',
    prompt: 'Válaszd ki, merre suhintasz',
    broken: 'törött {item}',
    unknownName: '{wood} pálca',
    woods: {
      holly: 'magyalfa',
      yew: 'tiszafa',
      ebony: 'ébenfa',
      cherry: 'cseresznyefa',
      teak: 'tíkfa',
      rowan: 'berkenye',
      willow: 'fűzfa',
      mahogany: 'mahagóni',
      bamboo: 'bambusz',
      purpleheart: 'bíborszívfa',
      oak: 'tölgyfa',
      birch: 'nyírfa',
    },
  },
  WandOfAmok: {
    name: 'ámok pálcája',
    nothing: 'semmi nem történt',
    info: 'A pálcából áradó lila fény hatására a célpont ámokfutásba kezd, és a közelében lévő lényeket támadja.',
  },
  WandOfAvalanche: {
    name: 'lavina pálcája',
    killed: 'Megölted magad a saját lavinapálcáddal...',
    info: 'Ha a pálca kisülése falnak (vagy más szilárd akadálynak) ütközik, kőlavinát indít el, amely megsebzi és elkábítja a területen lévő összes lényt.',
  },
  WandOfBlink: {
    name: 'villanás pálcája',
    info: 'Ezzel a pálcával a kiválasztott irányba teleportálhatsz. A lények és élettelen akadályok megállítják a teleportálást.',
  },
  WandOfDisintegration: {
    name: 'porlasztás pálcája',
    info: 'Ez a pálca romboló energiasugarat bocsát ki, amely átüt minden útjába kerülő lényt. Minél több célpontot talál el, annál nagyobb sebzést okoz mindegyiknek.',
  },
  WandOfFirebolt: {
    name: 'lángcsóva pálcája',
    killed: 'Megölted magad a saját lángcsóvapálcáddal...',
    info: 'Ez a pálca mágikus tűznyalábokat szabadít el. Lángra lobbantja a gyúlékony terepet, az eltalált lényt pedig megsebzi és felgyújtja.',
  },
  WandOfFlock: {
    baa1: 'Beee!',
    baa2: 'Beee?',
    baa3: 'Beee.',
    baa4: 'Beee...',
    name: 'nyáj pálcája',
    info: 'A pálca egy suhintása varázsbirkák nyáját idézi meg, amely ideiglenes, áthatolhatatlan akadályt alkot.',
    sheep: 'birka',
    sheepInfo:
      'Ez egy varázsbirka. Mi olyan varázslatos benne? Nem tudod megölni. Ott áll majd, amíg varázslatos módon el nem tűnik, és közben üres tekintettel kérődzik.',
  },
  WandOfLightning: {
    name: 'villámlás pálcája',
    killed: 'Megölted magad a saját villámláspálcáddal...',
    info: 'Ez a pálca halálos elektromos íveket idéz elő, amelyek több, egymás közelében álló lényt is megsebeznek.',
  },
  WandOfMagicMissile: {
    selectWand: 'Válassz egy fejlesztendő pálcát',
    disenchanted:
      'kivontad a varázslövedék pálcájának mágiáját, és az esszenciájával fejlesztetted ezt: {item}',
    name: 'varázslövedék pálcája',
    killed: 'Megölted magad a saját varázslövedék-pálcáddal...',
    info: 'Ez a pálca tiszta mágikus energiából álló lövedékeket lő ki, amelyek mérsékelt sebzést okoznak a célpontnak.',
  },
  WandOfPoison: {
    name: 'méreg pálcája',
    nothing: 'semmi nem történt',
    info: 'E görbe fadarab gonosz kitörése halálos méreggel itatja át a célpontot. A megmérgezett lény a hatás végéig időről időre sebződik. A hatás időtartama a pálca szintjével nő.',
  },
  WandOfReach: {
    transported: 'mágikusan a hátizsákodba hoztad: {item}',
    name: 'elérés pálcája',
    info: 'Ezzel a hasznos pálcával messziről megragadhatsz tárgyakat, és helyet cserélhetsz az ellenségekkel. A belőle áradó mágikus erőhullámok minden útjukba eső mezőre hatnak: csapdákat hoznak működésbe, letapossák a magas növényzetet, kinyitják a csukott ajtókat és becsukják a nyitottakat.',
  },
  WandOfRegrowth: {
    name: 'újranövés pálcája',
    nothing: 'semmi nem történt',
    info: '„Az élet megszűnésekor új élet sarjad... Az örök ciklus sosem szakad meg!”',
  },
  WandOfSlowness: {
    name: 'lassúság pálcája',
    nothing: 'Semmi nem történt.',
    info: 'Ennek a pálcának a hatására egy lény a hatás végéig a szokásos sebessége felével mozog és támad.',
  },
  WandOfTeleportation: {
    name: 'teleportáció pálcája',
    teleported: '{name} valahová elteleportálta ezt: {target}',
    nothing: 'semmi nem történt',
    info: 'A pálca lövése akarata ellenére az emelet egy véletlenszerű helyére teleportálja a lényt.',
  },
} satisfies Translation<typeof en, 'hu'>;
