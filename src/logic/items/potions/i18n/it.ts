// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Pozione dannosa!',
    beneficialTitle: 'Pozione benefica',
    yes: 'Sì, so quel che sto facendo',
    no: 'No, ho cambiato idea',
    sureDrink: 'Vuoi davvero berla? Di solito conviene lanciare queste pozioni sui nemici.',
    sureThrow:
      'Sei sicuro di volerla lanciare? Nella maggior parte dei casi avrebbe più senso berla.',
    shatter: 'La boccetta va in frantumi e un liquido {color} si sparge senza fare danni',
    unknownName: 'pozione {color}',
    unknownInfo:
      'Questa boccetta contiene un vorticoso liquido {color}. Chissà cosa farà se bevuto o lanciato?',
    colors: {
      turquoise: 'turchese',
      crimson: 'cremisi',
      azure: 'blu cielo',
      jade: 'giada',
      golden: 'oro',
      magenta: 'magenta',
      charcoal: 'antracite',
      ivory: 'avorio',
      amber: 'ambra',
      bistre: 'bistro',
      indigo: 'indaco',
      silver: 'argento',
    },
  },
  PotionOfExperience: {
    name: "Pozione dell'esperienza",
    desc: 'La leggendaria esperienza di una moltitudine di battaglie ridotta in forma liquida. Questo distillato incrementerà istantaneamente il tuo livello di esperienza.',
  },
  PotionOfFrost: {
    name: 'Pozione del congelamento',
    desc: "A contatto con l'aria, questa sostanza evapora in una nube gelida che congela sul posto ogni creatura che tocca, impedendole di agire e muoversi.",
  },
  PotionOfHealing: {
    name: 'Pozione della guarigione',
    desc: 'Un elisir che ti fa tornare in piena salute e cura il veleno.',
    apply: 'Le ferite guariscono completamente.',
  },
  PotionOfInvisibility: {
    name: "Pozione dell'invisibilità",
    desc: "Bere questa pozione ti renderà temporaneamente invisibile, e i nemici non potranno vederti. Attaccare un nemico, o usare una bacchetta o una pergamena sotto i suoi occhi, annulla l'effetto.",
    apply: 'Vedi le tue mani diventare invisibili!',
  },
  PotionOfLevitation: {
    name: 'Pozione della levitazione',
    desc: "Bere questo curioso liquido ti farà librare in aria, così da passare senza sforzo sopra le trappole. Fiamme e gas però riempiono l'aria e non si possono evitare volando.",
    apply: 'Ti libri in aria!',
  },
  PotionOfLiquidFlame: {
    name: 'Pozione della fiamma liquida',
    desc: "La boccetta contiene un componente instabile che arderà con vampate violente se esposta all'aria.",
  },
  PotionOfMight: {
    name: 'Pozione del vigore',
    apply: 'Una nuova forza scorre attraverso il tuo corpo.',
    desc: 'Questo potente liquido scorrerà nei tuoi muscoli, aumentando permanentemente la tua forza di un punto e la tua salute di cinque punti.',
    status: '+1 forza, +5 salute',
  },
  PotionOfMindVision: {
    name: 'Pozione della visione mentale',
    desc: 'Dopo aver bevuto questa pozione, la tua mente si sintonizzerà sulla frequenza psichica di creature lontane, permettendoti di sentirne la presenza biologica attraverso le pareti. Ti permetterà anche di vedere attraverso muri e porte vicine.',
    others: 'Riesci in un qualche modo a sentire la presenza delle menti delle altre creature!',
    alone: "In qualche modo senti che al momento su questo piano non c'è nessun altro.",
  },
  PotionOfParalyticGas: {
    name: 'Pozione del gas paralizzante',
    desc: "A contatto con l'aria, il liquido di questa boccetta evapora in una foschia gialla che intorpidisce. Chiunque la inali resta paralizzato all'istante, incapace di muoversi per un po' anche dopo che la nube si è dissolta. Puoi lanciarla su nemici lontani per coglierli nell'effetto del gas.",
  },
  PotionOfPurity: {
    name: 'Pozione della purificazione',
    desc: "Questo reagente neutralizza rapidamente tutti i gas nocivi nell'area d'effetto. Berlo ti rende temporaneamente immune a quei gas.",
    freshness: "Avverti un'inconsueta freschezza nell'aria.",
    noSmell: 'Non senti più nessun odore!',
  },
  PotionOfStrength: {
    name: 'Pozione della forza',
    desc: 'Questo potente liquido scorrerà nei tuoi muscoli, aumentando permanentemente la tua forza di un punto.',
    apply: 'Una nuova forza scorre attraverso il tuo corpo.',
    status: '+1 forza',
  },
  PotionOfToxicGas: {
    name: 'Pozione del gas tossico',
    desc: "Stappare o frantumare questa ampolla pressurizzata provocherà un'esplosione, creando una nube letale di gas tossico verde. Potresti scegliere di scagliare questa pozione verso nemici distanti invece di stapparla a mano.",
  },
} satisfies Translation<typeof en, 'it'>;
