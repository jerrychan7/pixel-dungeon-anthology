// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Wand.wood': {
    from: ['remixed', 'Wand_Wood'],
    edits: [
      [
        'Ez a vékony %s varázsbot melegszik érintésre. Ki tudja, mi történik ha használják?',
        'Ez a vékony pálca, amelynek az anyaga {wood}, érintésre meleg. Ki tudja, mi történik, ha használják?',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.damage': {
    from: ['remixed', 'Wand_Damage'],
    edits: [
      [
        'Amikor ezta varázsbotot közelharci fegyverként használod, %d pontot sebez találatonként',
        'Ha ezt a pálcát közelharci fegyverként használod, átlagosan {damage} pontot sebez ütésenként.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.weapon': {
    from: ['remixed', 'Wand_Weapon'],
    edits: [
      [
        'Ez a varázsbot használható közelharci fegyverként is.',
        'Ezt a pálcát közelharci fegyverként is használhatod.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.fizzles': {
    from: ['remixed', 'Wand_Fizzles'],
    edits: [
      [
        'Pezseg a varázsbotod. Biztosan kifogyott a töltésekből mostanra.',
        'a pálcád csak sistereg; úgy látszik, egyelőre kifogytak a töltetei',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.selfTarget': ['shattered', 'items.wands.wand.self_target'],
  'Wand.identify': { own: '自译，未经母语者审校' },
  'Wand.merged': { own: '自译，未经母语者审校' },
  'Wand.selectToMerge': { own: '自译，未经母语者审校' },
  'Wand.prompt': {
    from: ['remixed', 'Wand_Prompt'],
    edits: [['Válassz egy irányt amerre irányítod a varázslatot', 'Válaszd ki, merre suhintasz']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.broken': { own: '自译，未经母语者审校' },
  'Wand.unknownName': ['remixed', 'Wand_Name'],
  'Wand.woods.holly': {
    from: ['remixed', 'Wand_Wood_Types_0'],
    edits: [['Szent', 'magyalfa']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.woods.yew': ['remixed', 'Wand_Wood_Types_1'],
  'Wand.woods.ebony': ['remixed', 'Wand_Wood_Types_2'],
  'Wand.woods.cherry': {
    from: ['remixed', 'Wand_Wood_Types_3'],
    edits: [['cseresznye', 'cseresznyefa']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.woods.teak': ['remixed', 'Wand_Wood_Types_4'],
  'Wand.woods.rowan': ['remixed', 'Wand_Wood_Types_5'],
  'Wand.woods.willow': ['remixed', 'Wand_Wood_Types_6'],
  'Wand.woods.mahogany': ['remixed', 'Wand_Wood_Types_7'],
  'Wand.woods.bamboo': ['remixed', 'Wand_Wood_Types_8'],
  'Wand.woods.purpleheart': {
    from: ['remixed', 'Wand_Wood_Types_9'],
    edits: [['bíborfa', 'bíborszívfa']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.woods.oak': {
    from: ['remixed', 'Wand_Wood_Types_10'],
    edits: [['tölgy', 'tölgyfa']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wand.woods.birch': {
    from: ['remixed', 'Wand_Wood_Types_11'],
    edits: [['nyír', 'nyírfa']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfAmok.name': {
    from: ['remixed', 'WandOfAmok_Name'],
    edits: [['Amok varázsbot', 'ámok pálcája']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfAmok.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfAmok.info': { own: '自译，未经母语者审校' },
  'WandOfAvalanche.name': {
    from: ['remixed', 'WandOfAvalanche_Name'],
    edits: [['Lavina Varázsbot', 'lavina pálcája']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfAvalanche.killed': { own: '自译，未经母语者审校' },
  'WandOfAvalanche.info': {
    from: ['remixed', 'WandOfAvalanche_Info'],
    edits: [
      [
        'Amikor a varázsbot eltalál egy falat (vagy bármilyen szilárd akadályt) kőlavinát indít meg, amivel sebez és kábít minden közelben lévő lényt.',
        'Ha a pálca kisülése falnak (vagy más szilárd akadálynak) ütközik, kőlavinát indít el, amely megsebzi és elkábítja a területen lévő összes lényt.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfBlink.name': {
    from: ['remixed', 'WandOfBlink_Name'],
    edits: [['Pillantás Varázsbotja', 'villanás pálcája']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfBlink.info': {
    from: ['remixed', 'WandOfBlink_Info'],
    edits: [
      [
        'Ezzel a pálcával a kiválasztott irányba teleportálhatsz. Lények és élettelen akadályok blokkolják a teleportálást.',
        'Ezzel a pálcával a kiválasztott irányba teleportálhatsz. A lények és élettelen akadályok megállítják a teleportálást.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfDisintegration.name': {
    from: ['shattered', 'items.wands.wandofdisintegration.name'],
    edits: [['porlasztó varázspálca', 'porlasztás pálcája']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfDisintegration.info': {
    from: ['remixed', 'WandOfDisintegration_Info'],
    edits: [
      [
        'Ez a varázsbot egy romboló energiát küld ki, mely áthatol minden lényen ami útjába áll. Minnél több lényt talál el, annál nagyobb sebzést okoz minden lénynek.',
        'Ez a pálca romboló energiasugarat bocsát ki, amely átüt minden útjába kerülő lényt. Minél több célpontot talál el, annál nagyobb sebzést okoz mindegyiknek.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfFirebolt.name': {
    from: ['remixed', 'WandOfFirebolt_Name'],
    edits: [['Lángcsóva Varázsbot', 'lángcsóva pálcája']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfFirebolt.killed': { own: '自译，未经母语者审校' },
  'WandOfFirebolt.info': {
    from: ['remixed', 'WandOfFirebolt_Info'],
    edits: [
      [
        'Ez a varázsbot egy varázslatos lángcsóvát indít útnak. Meggyújtja az éghető anyagot, sebez és meggyújt bárkit akit csak ér.',
        'Ez a pálca mágikus tűznyalábokat szabadít el. Lángra lobbantja a gyúlékony terepet, az eltalált lényt pedig megsebzi és felgyújtja.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfFlock.baa1': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa!'],
    edits: [['Bee!', 'Beee!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfFlock.baa2': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa?'],
    edits: [['Bee?', 'Beee?']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfFlock.baa3': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa.'],
    edits: [['Bee.', 'Beee.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfFlock.baa4': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa...'],
    edits: [['Bee...', 'Beee...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfFlock.name': {
    from: ['remixed', 'WandOfFlock_Name'],
    edits: [['Birkapálca', 'nyáj pálcája']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfFlock.info': { own: '自译，未经母语者审校' },
  'WandOfFlock.sheep': ['shattered', 'actors.mobs.npcs.sheep.name'],
  'WandOfFlock.sheepInfo': { own: '自译，未经母语者审校' },
  'WandOfLightning.name': {
    from: ['shattered', 'items.wands.wandoflightning.name'],
    edits: [['villámló varázspálca', 'villámlás pálcája']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfLightning.killed': {
    from: ['shattered', 'items.wands.wandoflightning.ondeath'],
    edits: [
      [
        'Megölted magad a saját villámló varázspálcáddal...',
        'Megölted magad a saját villámláspálcáddal...',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfLightning.info': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.selectWand': {
    from: ['remixed', 'WandOfMagicMissile_SelectWand'],
    edits: [['Válassz ki egy pálcát amit fejleszteni akarsz', 'Válassz egy fejlesztendő pálcát']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfMagicMissile.disenchanted': {
    from: ['remixed', 'WandOfMagicMissile_Desinchanted'],
    edits: [
      [
        'varázstalanítottad a Mágikus Lövedék Pálcát, és esszenciájával fejlesztetted ezt: %s',
        'kivontad a varázslövedék pálcájának mágiáját, és az esszenciájával fejlesztetted ezt: {item}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfMagicMissile.name': {
    from: ['shattered', 'items.wands.wandofmagicmissile.name'],
    edits: [['varázslövedék-pálca', 'varázslövedék pálcája']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfMagicMissile.killed': {
    from: ['remixed', 'WandOfMagicMissile_Info1'],
    edits: [
      [
        'Megölted magad a saját Mágikus Lövedék Pálcájával...',
        'Megölted magad a saját varázslövedék-pálcáddal...',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfMagicMissile.info': { own: '自译，未经母语者审校' },
  'WandOfPoison.name': {
    from: ['remixed', 'WandOfPoison_Name'],
    edits: [['Méreg Varázsbot', 'méreg pálcája']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfPoison.nothing': ['remixed', 'WandOfPoison_Info1'],
  'WandOfPoison.info': { own: '自译，未经母语者审校' },
  'WandOfReach.transported': {
    from: ['remixed', 'WandOfTelekinesis_YouNowHave'],
    edits: [
      [
        'Mágikusan transztortáltad a hátizsákodba ezt: %s',
        'mágikusan a hátizsákodba hoztad: {item}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfReach.name': { own: '自译，未经母语者审校' },
  'WandOfReach.info': { own: '自译，未经母语者审校' },
  'WandOfRegrowth.name': {
    from: ['shattered', 'items.wands.wandofregrowth.name'],
    edits: [['kertész varázspálca', 'újranövés pálcája']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfRegrowth.nothing': ['remixed', 'WandOfRegrowth_Info1'],
  'WandOfRegrowth.info': {
    from: ['remixed', 'WandOfRegrowth_Info'],
    edits: [
      [
        '"Az élet megszűnésekor új élet sarjad... Az örök ciklus sosem szakad meg!"',
        '„Az élet megszűnésekor új élet sarjad... Az örök ciklus sosem szakad meg!”',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfSlowness.name': {
    from: ['remixed', 'WandOfSlowness_Name'],
    edits: [['A Lassúság Pálcája', 'lassúság pálcája']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfSlowness.nothing': ['remixed', 'WandOfSlowness_Info1'],
  'WandOfSlowness.info': {
    from: ['remixed', 'WandOfSlowness_Info'],
    edits: [
      [
        'Ez a pálca úgy hat a lényekre, hogy felére csökken haladási és támadási sebességük, a míg a varázs tart.',
        'Ennek a pálcának a hatására egy lény a hatás végéig a szokásos sebessége felével mozog és támad.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfTeleportation.name': {
    from: ['remixed', 'WandOfTeleportation_Name'],
    edits: [['A Teleportáció Pálcája', 'teleportáció pálcája']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfTeleportation.teleported': {
    from: ['remixed', 'WandOfTeleportation_Info1'],
    edits: [
      ['%1$s elteleportálta %2$s -t valahová', '{name} valahová elteleportálta ezt: {target}'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandOfTeleportation.nothing': ['remixed', 'WandOfTeleportation_Info2'],
  'WandOfTeleportation.info': {
    from: ['remixed', 'WandOfTeleportation_Info'],
    edits: [
      [
        'A pálca robbanása véletlenszerű helyre teleportálja a lényeket akaratuk ellenére, az adott szinten.',
        'A pálca lövése akarata ellenére az emelet egy véletlenszerű helyére teleportálja a lényt.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
