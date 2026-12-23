// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Ring.identify': {
    from: ['remixed', 'Ring_Identify'],
    edits: [
      [
        'Most már eléggé kiismerted a %1$s-t amit hordasz hogy azonosítani tudd. Ez egy %2$s.',
        'már eléggé kiismerted ezt a tárgyat ahhoz, hogy azonosítsd: {item}. Ez nem más, mint: {result}.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ring.unequipTitle': { own: '自译，未经母语者审校' },
  'Ring.unequipMessage': { own: '自译，未经母语者审校' },
  'Ring.known': {
    from: ['shattered', 'items.rings.ring.known'],
    edits: [['Ez egy %s', 'Ez nem más, mint: {item}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ring.tightens': {
    from: ['remixed', 'Ring_Info2'],
    edits: [
      [
        'A %s amit hordani kezdtél fájdalmasan szorult rá az ujjadra.',
        'fájdalmasan szorul az ujjadra: {item}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ring.broken': { own: '自译，未经母语者审校' },
  'Ring.unknownName': ['remixed', 'Ring_Name'],
  'Ring.unknownInfo': {
    from: ['remixed', 'Ring_Info'],
    edits: [
      [
        'A fém gyűrűt egy hatalmas %s ékkő ékesíti ami káprázatosan ragyog a sötétben. Ki tudja hogy mi történik ha felveszed?',
        'Ezt a fémkarikát egy nagy, a sötétben csillogó drágakő díszíti, amelynek a fajtája: {gem}. Ki tudja, milyen hatása van, ha felveszed?',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ring.onFinger': { own: '自译，未经母语者审校' },
  'Ring.onFingerCursed': { own: '自译，未经母语者审校' },
  'Ring.lurking': {
    from: ['remixed', 'Ring_Info4'],
    edits: [
      [
        '%1$s Úgy érzed valami féle rosszindulatú varázslat lakozik a(z) %2$sban/ben.',
        '{desc}\n\nÉrzed, hogy rosszindulatú mágia lappang benne: {name}.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ring.gems.diamond': ['remixed', 'Ring_Gems_0'],
  'Ring.gems.opal': ['remixed', 'Ring_Gems_1'],
  'Ring.gems.garnet': ['remixed', 'Ring_Gems_2'],
  'Ring.gems.ruby': ['remixed', 'Ring_Gems_3'],
  'Ring.gems.amethyst': ['remixed', 'Ring_Gems_4'],
  'Ring.gems.topaz': ['remixed', 'Ring_Gems_5'],
  'Ring.gems.onyx': ['remixed', 'Ring_Gems_6'],
  'Ring.gems.tourmaline': ['remixed', 'Ring_Gems_7'],
  'Ring.gems.emerald': ['remixed', 'Ring_Gems_8'],
  'Ring.gems.sapphire': ['remixed', 'Ring_Gems_9'],
  'Ring.gems.quartz': ['remixed', 'Ring_Gems_10'],
  'Ring.gems.agate': ['remixed', 'Ring_Gems_11'],
  'RingOfAccuracy.name': ['shattered', 'items.rings.ringofaccuracy.name'],
  'RingOfAccuracy.info': {
    from: ['remixed', 'RingOfAccuracy_Info'],
    edits: [
      [
        'Ez a gyűrű növeli az esélyét annak hogy eltaláld az ellenfeled.',
        'Ez a gyűrű növeli az esélyedet az ellenség eltalálására.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfDetection.name': {
    from: ['remixed', 'RingOfDetection_Name'],
    edits: [['Érzékelés Gyűrűje', 'érzékelés gyűrűje']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfDetection.info': {
    from: ['remixed', 'RingOfDetection_Info'],
    edits: [
      [
        'Ezt a gyűrűt hordva a viselő képessé válik rejtett titkok feltárására - csapdák és titkos ajtók - válnak láthatóvá anélkül hogy keresni kellene őket. A gyengített gyűrűk eltompítják az érzékelést és általuk sokkal nehezebb lesz feltárni a titkokat még a lázas keresés ellenére is.',
        'E gyűrű viselője keresgélés nélkül észreveszi a rejtett titkokat – csapdákat és titkos ajtókat. Az érzékelés megromlott gyűrűi ellenben eltompítják az érzékeket, így még célzott kereséssel is nehezebb észrevenni a titkokat.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfElements.name': ['shattered', 'items.rings.ringofelements.name'],
  'RingOfElements.info': {
    from: ['remixed', 'RingOfElements_Info'],
    edits: [
      [
        'Ez a gyűrű ellenállóvá tesz a különféle elemi csapásokkal szemben, mint a tűz, a villám, mérges gázok, és hasonlók. Ugyancsak csökkenti a negatív hatások időtartamát.',
        'Ez a gyűrű ellenállást ad a különféle elemekkel, például a tűzzel, villámmal, gázokkal szemben. A negatív hatások időtartamát is csökkenti.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfEvasion.name': ['shattered', 'items.rings.ringofevasion.name'],
  'RingOfEvasion.info': {
    from: ['remixed', 'RingOfEvasion_Info'],
    edits: [
      [
        'Az ellenfelek támadásait nagyobb eséllyel kerülöd ki ezzel a gyűrűvel.',
        'Ez a gyűrű növeli az esélyedet az ellenség támadásának kikerülésére.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfHaggler.name': {
    from: ['remixed', 'RingOfHaggler_Name'],
    edits: [['Haggler Gyűrűje', 'alkudozó gyűrűje']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [
      [
        'Ennek a gyűrűnek nincs semmilyen mágikus hatása, de ha a kereskedők meglátják az ujjadon, akkor tudni fogják hogy a viselője a Tolvajok Céhének tagja. Általában hálásak ha kedvezményt adhatnak cserébe az ideiglenes védelemért. A gyűrűt fejlesztve nem kapsz több kedvezményt.',
        'Valójában ennek a gyűrűnek nincs semmilyen mágikus hatása, de jelzi a boltosoknak és árusoknak, hogy a viselője a Tolvajok Céhének tagja. Rendszerint örömmel adnak kedvezményt az ideiglenes bántatlanság ígéretéért cserébe. A gyűrű fejlesztése nem ad további előnyt.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfHaste.name': ['shattered', 'items.rings.ringofhaste.name'],
  'RingOfHaste.info': {
    from: ['remixed', 'RingOfHaste_Info'],
    edits: [
      [
        'A gyűrű felgyorsítja a viselőjének a reakcióidejét, ami által az összes mozdulatot kicsit gyorsabban tudja végrehajtani.',
        'Ez a gyűrű felgyorsítja viselője számára az idő folyását, így minden cselekvést kicsit gyorsabban végezhet el.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfHerbalism.name': {
    from: ['remixed', 'RingOfHerbalism_Name'],
    edits: [['A Gyógynövények Gyűrűje', 'gyógynövények gyűrűje']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfHerbalism.info': {
    from: ['remixed', 'RingOfHerbalism_Info'],
    edits: [
      [
        'Ez a gyűrű növeli az esélyét annak hogy magokat és harmatcseppeket találj miközben a fűben gázolsz.',
        'Ez a gyűrű növeli az esélyedet, hogy a letaposott fűből harmatot és magokat gyűjts.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfMending.name': {
    from: ['remixed', 'RingOfMending_Name'],
    edits: [['A Gyógyítás Gyűrűje', 'gyógyulás gyűrűje']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfMending.info': {
    from: ['remixed', 'RingOfMending_Info'],
    edits: [
      [
        'Ez a gyűrű növeli a test regeneráló képességét, ezáltal a sérülések gyorsabban gyógyulnak. A gyengített gyűrűk csokkentik vagy akár teljesen megállítják a természetes regenerációt.',
        'Ez a gyűrű fokozza a test regeneráló képességét, így az elvesztett életerő gyorsabban tér vissza. A megromlott gyűrűk lassítják vagy akár le is állítják a természetes regenerációt.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfPower.name': {
    from: ['remixed', 'RingOfPower_Name'],
    edits: [['A Hatalom Gyűrűje', 'hatalom gyűrűje']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [
      [
        'A pálcáid még erősebbé válnak az erőtérben amit a gyűrű bocsájt ki magából. A gyengített gyűrűk gyengíteni fogják a pálcákat.',
        'A gyűrűből áradó erőtérben a pálcáid erősebbé válnak. A hatalom megromlott gyűrűi ellenben gyengítik a pálcáidat.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfSatiety.name': {
    from: ['remixed', 'RingOfSatiety_Name'],
    edits: [['A Jóllakottság Gyűrűje', 'jóllakottság gyűrűje']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfSatiety.info': {
    from: ['remixed', 'RingOfSatiety_Info'],
    edits: [
      [
        'Ha ezt a gyűrűt hordod később leszel éhes. A gyengített gyűrűk az ellenkezőjét fogják okozni.',
        'E gyűrűt viselve tovább bírod élelem nélkül. A jóllakottság megromlott gyűrűi ennek az ellenkezőjét okozzák.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfShadows.name': {
    from: ['remixed', 'RingOfShadows_Name'],
    edits: [['Az Árnyak Gyűrűje', 'árnyak gyűrűje']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfShadows.info': {
    from: ['remixed', 'RingOfShadows_Info'],
    edits: [
      [
        'Az ellenfelek sokkal nehezebben vesznek észre ha ezt a gyűrűt hordod. A gyengített gyűrűk jelezni fognak az ellenfeleknek akik máskülönben talán észre sem vettek volna.',
        'Ha ezt a gyűrűt viseled, az ellenségek kisebb eséllyel vesznek észre. Az árnyak megromlott gyűrűi viszont riasztják azokat, akik egyébként talán észre sem vettek volna.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfThorns.name': {
    from: ['remixed', 'RingOfThorns_Name'],
    edits: [['A Tüske Gyűrűje', 'tüskék gyűrűje']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RingOfThorns.info': {
    from: ['remixed', 'RingOfThorns_Info'],
    edits: [
      [
        'Ez a gyűrű nem ad fizikai tüskéket, azonban az ellenség a sebzése kis részét visszakapja és sérülésként szenvedi el. Fejleszteni ezt a gyűrűt nem érdemes, mert nem ad semmilyen bónuszt.',
        'Bár ez a gyűrű nem ad valódi tüskéket, a téged támadó ellenség maga is megsebesül az általa okozott sebzés egy részével. A gyűrű fejlesztése nem ad további előnyt.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
