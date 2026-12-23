// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: '{name}: arma da mischia di grado {tier}. ',
      upgraded: '{name}: arma da mischia migliorata di grado {tier}. ',
      degraded: '{name}: arma da mischia deteriorata di grado {tier}. ',
      broken: '{name}: arma da mischia rotta di grado {tier}. ',
    },
    damage: 'Il suo danno medio è di {damage} punti per colpo. ',
    typicalDamage:
      'Di norma il suo danno medio è di {damage} punti per colpo e richiede {str} punti di forza. ',
    tooHeavy: "Probabilmente quest'arma è troppo pesante per te. ",
    balance: {
      fast: "Quest'arma è piuttosto veloce. ",
      slow: "Quest'arma è piuttosto lenta. ",
      accurate: "Quest'arma è piuttosto precisa. ",
      inaccurate: "Quest'arma è piuttosto imprecisa. ",
      fastAccurate: "Quest'arma è piuttosto veloce e precisa. ",
      fastInaccurate: "Quest'arma è piuttosto veloce ma imprecisa. ",
      slowAccurate: "Quest'arma è piuttosto lenta ma precisa. ",
      slowInaccurate: "Quest'arma è piuttosto lenta e imprecisa. ",
    },
    balancedSpeed: 'È stata bilanciata per renderla più veloce. ',
    balancedAccuracy: 'È stata bilanciata per renderla più precisa. ',
    enchanted: 'È incantata.',
    encumbered:
      "\n\nPoiché non hai abbastanza forza, la precisione e la velocità dei tuoi attacchi con quest'arma ({name}) sono ridotte.",
    strong:
      "\n\nPoiché hai forza in eccesso, il danno dei tuoi attacchi con quest'arma ({name}) è aumentato.",
    held: "\n\nImpugni l'arma: {name}.",
    heldCursed: "\n\nImpugni l'arma: {name}. È maledetta e non riesci a lasciarla.",
    lurking: "\n\nSenti una magia malevola in agguato in quest'arma: {name}.",
  },
  BattleAxe: {
    name: 'Ascia da battaglia',
    info: "L'enorme testa d'acciaio di quest'ascia da battaglia dà un peso considerevole a ogni colpo.",
  },
  Dagger: {
    name: 'pugnale',
    info: 'Un semplice pugnale di ferro con un manico di legno consumato.',
  },
  Glaive: {
    name: 'falcione',
    info: "Un'arma in asta formata da una lama di spada in cima a un palo.",
  },
  Knuckles: {
    name: 'tirapugni',
    info: 'Un pezzo di ferro lavorato per calzare intorno alle nocche.',
  },
  Longsword: {
    name: 'spadone',
    info: 'Questa lama imponente infligge danni pesanti scaricando tutto il suo peso in ogni fendente. !traduzione troncata a una parola',
  },
  Mace: {
    name: 'mazza',
    info: "La testa di ferro di quest'arma infligge danni sostanziali.",
  },
  Quarterstaff: {
    name: 'bastone ferrato',
    info: 'Un bastone di legno duro, le sue estremità sono ferrate.',
  },
  ShortSword: {
    selectWeapon: "Scegli un'arma da migliorare",
    reforged: 'hai riforgiato la spada corta per migliorare: {item}',
    notBoomerang: 'non puoi migliorare un boomerang in questo modo',
    name: 'spada corta',
    info: 'È davvero piuttosto corta, solo pochi pollici più lunga di un pugnale.',
  },
  Spear: {
    name: 'lancia',
    info: 'Una sottile asta di legno con una punta di ferro affilata.',
  },
  Sword: {
    name: 'spada',
    info: "La lama d'acciaio affilata come un rasoio brilla in modo rassicurante.",
  },
  WarHammer: {
    name: 'martello da guerra',
    info: 'Poche creature resistono al colpo devastante di questa imponente massa di piombo e acciaio, ma solo gli avventurieri più forti sanno usarla con efficacia.',
  },
} satisfies Translation<typeof en, 'it'>;
