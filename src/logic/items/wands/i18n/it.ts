// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Questa sottile bacchetta di {wood} è calda al tatto. Chissà cosa farà quando la userai?',
    damage:
      'Quando questa bacchetta viene usata come arma da mischia, il suo danno medio è di {damage} punti per colpo.',
    weapon: 'Puoi usare questa bacchetta come arma da mischia.',
    fizzles: "la bacchetta fa cilecca; per ora dev'essere scarica",
    selfTarget: 'Non puoi mirare a te',
    identify: 'Ora conosci abbastanza questa bacchetta: {item}.',
    merged: 'hai unito due delle tue bacchette in una sola: {item}',
    selectToMerge: 'Seleziona una bacchetta da unire',
    prompt: 'Scegli la direzione del colpo',
    broken: '{item} fuori uso',
    unknownName: 'bacchetta di {wood}',
    woods: {
      holly: 'agrifoglio',
      yew: 'tasso',
      ebony: 'ebano',
      cherry: 'ciliegio',
      teak: 'teak',
      rowan: 'sorbo',
      willow: 'salice',
      mahogany: 'mogano',
      bamboo: 'bambù',
      purpleheart: 'amaranto',
      oak: 'quercia',
      birch: 'betulla',
    },
  },
  WandOfAmok: {
    name: 'Bacchetta della frenesia',
    nothing: 'non succede niente',
    info: 'La luce viola di questa bacchetta fa perdere il senno al bersaglio, che attaccherà creature a caso nei paraggi.',
  },
  WandOfAvalanche: {
    name: 'Bacchetta della valanga',
    killed: 'La tua stessa bacchetta della valanga ti ha ucciso...',
    info: "Quando una scarica di questa bacchetta colpisce un muro (o un altro ostacolo solido) provoca una frana di pietre che ferisce e stordisce tutte le creature nell'area.",
  },
  WandOfBlink: {
    name: 'Bacchetta del balzo',
    info: 'Questa bacchetta ti permette di teletrasportarti nella direzione scelta. Creature e ostacoli inanimati bloccano il teletrasporto.',
  },
  WandOfDisintegration: {
    name: 'Bacchetta della disintegrazione',
    info: 'Questa bacchetta emette un raggio di energia distruttiva che trapassa tutte le creature sulla sua strada. Più bersagli colpisce, più danni infligge a ciascuno.',
  },
  WandOfFirebolt: {
    name: 'Bacchetta del dardo di fuoco',
    killed: 'La tua stessa bacchetta del dardo di fuoco ti ha ucciso...',
    info: 'Questa bacchetta scatena vampate di fuoco magico. Incendia il terreno infiammabile e ferisce e brucia la creatura colpita.',
  },
  WandOfFlock: {
    baa1: 'Bee!',
    baa2: 'Bee?',
    baa3: 'Bee.',
    baa4: 'Bee...',
    name: 'Bacchetta del gregge',
    info: 'Un colpo di questa bacchetta evoca un gregge di pecore magiche, creando un ostacolo temporaneo e invalicabile.',
    sheep: 'pecora',
    sheepInfo:
      "È una pecora magica. Cos'ha di tanto magico? Non puoi ucciderla. Starà lì finché non svanirà per magia, ruminando con lo sguardo perso.",
  },
  WandOfLightning: {
    name: 'Bacchetta del fulmine',
    killed: 'La tua stessa bacchetta del fulmine ti ha ucciso...',
    info: 'Questa bacchetta evoca micidiali archi elettrici che feriscono diverse creature vicine tra loro.',
  },
  WandOfMagicMissile: {
    selectWand: 'Seleziona una bacchetta da migliorare',
    disenchanted:
      'hai disincantato la bacchetta del missile magico e usato la sua essenza per migliorare: {item}',
    name: 'Bacchetta del missile magico',
    killed: 'La tua stessa bacchetta del missile magico ti ha ucciso...',
    info: 'Questa bacchetta lancia missili di pura energia magica che infliggono danni moderati alla creatura bersaglio.',
  },
  WandOfPoison: {
    name: 'Bacchetta del veleno',
    nothing: 'non è successo nulla',
    info: "La scarica immonda di questo pezzo di legno contorto infonde nel bersaglio un veleno mortale. Una creatura avvelenata subisce danni periodici finché l'effetto non finisce. La durata dell'effetto aumenta con il livello della bacchetta.",
  },
  WandOfReach: {
    transported: 'Hai trasportato per magia nello zaino: {item}',
    name: 'Bacchetta della presa',
    info: 'Questa bacchetta tuttofare serve ad afferrare oggetti a distanza e a scambiarsi di posto con i nemici. Le onde di forza magica che irradia agiscono su tutte le caselle che attraversano: fanno scattare trappole, calpestano la vegetazione alta, aprono le porte chiuse e chiudono quelle aperte.',
  },
  WandOfRegrowth: {
    name: 'Bacchetta della ricrescita',
    nothing: 'non è successo nulla',
    info: '"Quando la vita cessa, una nuova vita comincia sempre a crescere... Il ciclo eterno rimane per sempre!"',
  },
  WandOfSlowness: {
    name: 'Bacchetta della lentezza',
    nothing: 'non è successo nulla',
    info: "Questa bacchetta fa muovere e attaccare una creatura a metà della sua velocità normale fino al termine dell'effetto",
  },
  WandOfTeleportation: {
    name: 'Bacchetta del teletrasporto',
    teleported: '{name} ha teletrasportato {target} chissà dove',
    nothing: 'non è successo nulla',
    info: 'La scarica di questa bacchetta teletrasporta una creatura, contro la sua volontà, in un punto casuale del piano.',
  },
} satisfies Translation<typeof en, 'it'>;
