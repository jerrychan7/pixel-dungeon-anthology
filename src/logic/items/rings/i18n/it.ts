// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify: "ora conosci abbastanza l'anello ({item}) da identificarlo. È: {result}.",
    unequipTitle: 'Togli un anello',
    unequipMessage: 'Puoi indossare solo due anelli alla volta. Togline uno.',
    known: 'Questo è un {item}',
    tightens: "l'anello si stringe dolorosamente attorno al tuo dito: {item}",
    broken: '{item} fuori uso',
    unknownName: "anello di {gem} !ordine delle parole all'inglese",
    unknownInfo:
      "Questa fascia di metallo è ornata da una grande gemma ({gem}) che brilla nell'oscurità. Chissà che effetto ha quando lo si indossa?",
    onFinger: '{desc}\n\nHai al dito: {name}.',
    onFingerCursed: "{desc}\n\nHai al dito: {name}. L'anello è maledetto e non riesci a toglierlo.",
    lurking:
      '{desc}\n\nSenti una magia malevola in agguato in questo anello: {name}. !inizio troncato e sgrammaticato',
    gems: {
      diamond: 'diamante',
      opal: 'opale',
      garnet: 'granato',
      ruby: 'rubino',
      amethyst: 'ametista',
      topaz: 'topazio',
      onyx: 'onice',
      tourmaline: 'tormalina',
      emerald: 'smeraldo',
      sapphire: 'zaffiro',
      quartz: 'quarzo',
      agate: 'agata',
    },
  },
  RingOfAccuracy: {
    name: 'Anello della precisione',
    info: 'Questo anello aumenta la possibilità di colpire il nemico.',
  },
  RingOfDetection: {
    name: 'Anello del rilevamento',
    info: 'Chi indossa questo anello nota i segreti nascosti, come trappole e porte segrete, senza perdere tempo a cercare. Gli anelli del rilevamento deteriorati intorpidiscono i sensi e rendono più difficile notare i segreti anche cercandoli. !significato stravolto',
  },
  RingOfElements: {
    name: 'Anello degli elementi',
    info: 'Questo anello fornisce la resistenza a diversi elementi, come il fuoco, elettricità, gas ecc...Inoltre diminuisce la durata degli effetti negativi.',
  },
  RingOfEvasion: {
    name: "Anello dell'evasione",
    info: "Questo anello aumenta la possibilità di schivare l'attacco nemico.",
  },
  RingOfHaggler: {
    name: 'Anello del mercanteggio !Haggler non tradotto',
    info: 'In realtà questo anello non ha alcun effetto magico, ma mostra a negozianti e venditori che il suo proprietario è un membro della Gilda dei Ladri. Di solito sono felici di fare uno sconto in cambio di una garanzia di immunità temporanea. Migliorare questo anello non dà alcun bonus aggiuntivo. !manca la Gilda dei Ladri',
  },
  RingOfHaste: {
    name: 'Anello della fretta',
    info: "Questo anello accelera lo scorrere del tempo per chi lo indossa, che può compiere tutte le azioni un po' più in fretta.",
  },
  RingOfHerbalism: {
    name: "Anello dell'erboristeria",
    info: "Questo anello aumenta la probabilità di raccogliere rugiada e semi dall'erba calpestata.",
  },
  RingOfMending: {
    name: 'Anello della rigenerazione !Mending non tradotto',
    info: 'Questo anello aumenta le capacità rigenerative del corpo, permettendo di recuperare più in fretta la salute perduta. Gli anelli deteriorati riducono o addirittura fermano la rigenerazione naturale.',
  },
  RingOfPower: {
    name: 'Anello del potere',
    info: 'Le tue bacchette diventano più potenti nel campo di energia irradiato da questo anello. Gli anelli del potere deteriorati invece le indeboliscono.',
  },
  RingOfSatiety: {
    name: 'Anello della sazietà',
    info: "Indossando questo anello puoi resistere più a lungo senza cibo. Gli anelli della sazietà deteriorati hanno l'effetto opposto.",
  },
  RingOfShadows: {
    name: "Anello dell'ombra",
    info: "Se indossi questo anello, i nemici ti notano meno facilmente. Gli anelli dell'ombra deteriorati mettono in allarme nemici che altrimenti non si sarebbero accorti di te.",
  },
  RingOfThorns: {
    name: 'Anello delle spine',
    info: 'Anche se questo anello non ha vere spine, un nemico che ti attacca viene ferito da una parte del danno che infligge. Migliorare questo anello non dà alcun bonus aggiuntivo.',
  },
} satisfies Translation<typeof en, 'it'>;
