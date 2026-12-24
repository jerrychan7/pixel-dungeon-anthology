// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Tato tenká {wood} hůlka je na dotek teplá. Kdo ví, co způsobí, když se použije?',
    damage:
      'Použiješ-li tuto hůlku jako zbraň na blízko, průměrně způsobí {damage} bodů poškození za zásah.',
    weapon: 'Tuto hůlku můžeš použít jako zbraň na blízko.',
    fizzles: 'tvoje hůlka jen zaprská; nejspíš jí došlo nabití',
    selfTarget: 'Na sebe mířit nemůžeš',
    identify: 'Svůj předmět ({item}) teď už znáš dost dobře.',
    merged: 'slučuješ dvě své hůlky v jednu: {item}',
    selectToMerge: 'Vyber hůlku ke sloučení',
    prompt: 'Vyber směr výboje',
    broken: 'rozbitá {item}',
    unknownName: '{wood} hůlka',
    woods: {
      holly: 'cesmínová',
      yew: 'tisová',
      ebony: 'ebenová',
      cherry: 'třešňová',
      teak: 'teaková',
      rowan: 'jeřabinová',
      willow: 'vrbová',
      mahogany: 'mahagonová',
      bamboo: 'bambusová',
      purpleheart: 'amarantová',
      oak: 'dubová',
      birch: 'březová',
    },
  },
  WandOfAmok: {
    name: 'Hůlka šílenství',
    nothing: 'nic se neděje',
    info: 'Fialové světlo z této hůlky přiměje cíl řádit a útočit na náhodné tvory v jeho okolí.',
  },
  WandOfAvalanche: {
    name: 'Hůlka laviny',
    killed: 'Zabíjí tě tvá vlastní Hůlka laviny...',
    info: 'Když výboj z této hůlky zasáhne zeď (nebo jinou pevnou překážku), spustí kamennou lavinu, která poraní a omráčí všechny tvory v zasaženém prostoru.',
  },
  WandOfBlink: {
    name: 'Hůlka přeskoku',
    info: 'Tato hůlka ti umožní teleportovat se zvoleným směrem. Tvorové a neživé překážky teleportaci zastaví.',
  },
  WandOfDisintegration: {
    name: 'Hůlka ničivých paprsků',
    info: 'Tato hůlka vysílá paprsek ničivé energie, který prochází všemi tvory v cestě. Čím více cílů zasáhne, tím větší poškození každému z nich způsobí.',
  },
  WandOfFirebolt: {
    name: 'Hůlka ohnivé střely',
    killed: 'Zabíjíš se svou vlastní Hůlkou ohnivé střely...',
    info: 'Tato hůlka vysílá výšlehy magického ohně. Zapálí hořlavý terén a zasaženého tvora zraní a popálí.',
  },
  WandOfFlock: {
    baa1: 'Bee!',
    baa2: 'Bee?',
    baa3: 'Bee.',
    baa4: 'Bee...',
    name: 'Hůlka stáda',
    info: 'Mávnutím této hůlky přivoláš stádo magických ovcí, které vytvoří dočasnou neprůchodnou překážku.',
    sheep: 'Ovce',
    sheepInfo:
      'Tohle je magická ovce. Co je na ní tak magického? Nemůžeš ji zabít. Bude tu stát, dokud se kouzlem nerozplyne, a celou dobu bude s prázdným pohledem přežvykovat.',
  },
  WandOfLightning: {
    name: 'Hůlka blesků',
    killed: 'Zabíjíš se svou vlastní Hůlkou blesků...',
    info: 'Tato hůlka vyvolává smrtící elektrické výboje, které zraní několik tvorů stojících blízko sebe.',
  },
  WandOfMagicMissile: {
    selectWand: 'Vyber hůlku k vylepšení',
    disenchanted: 'odčarováváš Hůlku magických střel a její esencí vylepšuješ předmět: {item}',
    name: 'Hůlka magických střel',
    killed: 'Zabíjíš se svou vlastní Hůlkou magických střel...',
    info: 'Tato hůlka vysílá střely čisté magické energie, které cílovému tvorovi způsobí mírné poškození.',
  },
  WandOfPoison: {
    name: 'Hůlka jedu',
    nothing: 'nic se neděje',
    info: 'Odporný zášleh z tohoto pokrouceného kousku dřeva napustí cíl smrtícím jedem. Otrávený tvor utrpí opakované poškození, dokud účinek neskončí. Doba účinku roste s úrovní hůlky.',
  },
  WandOfReach: {
    transported: '{item}: magicky se přenáší do tvého batohu',
    name: 'Hůlka dosahu',
    info: 'Tato praktická hůlka umí na dálku brát předměty a vyměňovat si místo s nepřáteli. Vlny magické síly, které z ní vycházejí, působí na všechna políčka v cestě: spouštějí pasti, sešlapávají vysoké rostliny, otevírají zavřené dveře a zavírají otevřené.',
  },
  WandOfRegrowth: {
    name: 'Hůlka růstu',
    nothing: 'nic se neděje',
    info: '„Když život končí, vždy začíná klíčit nový... Věčný koloběh trvá!“',
  },
  WandOfSlowness: {
    name: 'Hůlka zpomalení',
    nothing: 'nic se neděje',
    info: 'Tato hůlka způsobí, že se tvor bude pohybovat a útočit poloviční rychlostí, dokud účinek neskončí',
  },
  WandOfTeleportation: {
    name: 'Hůlka teleportace',
    teleported: '{name} teleportuje cíl ({target}) kamsi pryč',
    nothing: 'nic se neděje',
    info: 'Výboj z této hůlky teleportuje tvora proti jeho vůli na náhodné místo na aktuálním podlaží.',
  },
} satisfies Translation<typeof en, 'cs'>;
