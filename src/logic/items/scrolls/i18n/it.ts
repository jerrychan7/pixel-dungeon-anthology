// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Non puoi leggere una pergamena mentre hai gli occhi accecati',
    unknownName: 'pergamena "{rune}"',
    unknownInfo:
      'Questa pergamena è coperta di una scrittura indecifrabile e porta come titolo la runa {rune}. Chissà cosa farà se letta ad alta voce?',
  },
  InventoryScroll: {
    warning: "Vuoi davvero annullare l'uso di questa pergamena? Sarà consumata comunque.",
    yes: 'Si, sono sicuro.',
    no: 'No, ho cambiato idea',
    title: 'Seleziona un oggetto',
  },
  ScrollOfChallenge: {
    name: 'Pergamena della sfida',
    roar: 'La pergamena emette un ruggito di sfida che riecheggia per tutto il dungeon!',
    info: "Letta ad alta voce, questa pergamena scatena un ruggito di sfida che risveglia tutti i mostri e li avverte di dove si trova chi l'ha letta.",
  },
  ScrollOfEnchantment: {
    glows: 'un bagliore si accende nel buio: {item}',
    name: "Pergamena dell'incantamento",
    title: 'Scegli un oggetto da incantare',
    info: "Questa pergamena può infondere in un'arma o in un'armatura un incantamento casuale che le dona un potere speciale.",
  },
  ScrollOfIdentify: {
    name: "Pergamena dell'identificazione",
    title: 'Scegli un oggetto da identificare',
    itIs: 'È: {item}',
    info: 'Svela per sempre tutti i segreti di un singolo oggetto.',
  },
  ScrollOfLullaby: {
    name: 'Pergamena della ninna nanna',
    melody: 'La pergamena intona una melodia rilassante.',
    one: 'La pergamena intona una melodia rilassante e {name} si addormenta!',
    many: 'La pergamena intona una melodia rilassante e i mostri si addormentano!',
    info: 'Una melodia rilassante farà sprofondare nel sonno tutte le creature nel tuo campo visivo, dandoti modo di fuggire o di attaccarle di sorpresa.',
  },
  ScrollOfMagicMapping: {
    layout: 'Ora conosci la struttura del piano.',
    name: 'Pergamena della mappatura magica',
    info: "Quando questa pergamena viene letta, un'immagine limpida si imprimerà nella tua memoria  rendendoti consapevole della struttura del piano, e rivelando tutti i segreti nascosti. La posizione di oggetti e creature rimarrà sconosciuta.",
  },
  ScrollOfMirrorImage: {
    name: "Pergamena dell'immagine speculare",
    info: 'La formula di questa pergamena crea gemelli illusori di chi la legge, che inseguiranno i suoi nemici.',
  },
  ScrollOfPsionicBlast: {
    name: "Pergamena dell'esplosione psionica",
    info: "Questa pergamena contiene un'energia distruttiva che può essere incanalata con la mente per infliggere danni enormi a tutte le creature nel campo visivo. Il lampo di luce che la accompagna acceca per un po' tutti quelli nell'area d'effetto, compreso chi legge. !sgrammaticato e incomprensibile",
  },
  ScrollOfRecharging: {
    name: 'Pergamena della ricarica',
    nothing:
      "un'ondata di energia attraversa il tuo zaino, ma non succede nulla !traduzione incomprensibile",
    info: 'Il puro potere magico racchiuso in questa pergamena, una volta liberato, ricarica completamente tutte le bacchette di chi legge. !sgrammaticato',
    charged: {
      one: "un'ondata di energia attraversa il tuo zaino e ricarica la bacchetta",
      other: "un'ondata di energia attraversa il tuo zaino e ricarica le bacchette",
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: "Il tuo zaino brilla di una luce purificatrice e un'energia malevola si disperde.",
    notCleansed: 'Il tuo zaino brilla di una luce purificatrice, ma non succede nulla.',
    name: 'Pergamena della rimozione delle maledizioni',
    info: "La formula di questa pergamena elimina all'istante da armi, armature, anelli e oggetti trasportati da chi la legge qualsiasi magia maligna che impedisca di toglierli.",
  },
  ScrollOfTeleportation: {
    teleported: "In un batter d'occhio ti ritrovi in un altro punto del piano.",
    noTeleport: 'La forte aura magica di questo luogo ti impedisce di teletrasportarti!',
    name: 'Pergamena del teletrasporto',
    info: "La magia di questa pergamena trasporta all'istante chi la legge in un punto casuale del piano. Può servire a sfuggire a un pericolo, ma un lettore sfortunato potrebbe ritrovarsi in un posto ancora peggiore.",
  },
  ScrollOfTerror: {
    name: 'Pergamena del terrore',
    flash: 'La pergamena emette un brillante lampo di luce rossa.',
    one: 'La pergamena emette un brillante lampo di luce rossa e {name} fugge!',
    many: 'La pergamena emette un brillante lampo di luce rossa e i mostri fuggono!',
    info: "Un lampo di luce rossa riempie di terrore tutte le creature nel tuo campo visivo, che si voltano e fuggono. Attaccare un nemico in fuga annulla l'effetto.",
  },
  ScrollOfUpgrade: {
    looksBetter: 'ora ha decisamente un aspetto migliore: {item}',
    name: 'Pergamena del miglioramento',
    title: 'Scegli un oggetto da migliorare',
    info: "Questa pergamena migliorerà un singolo oggetto, aumentando la sua qualità. Una bacchetta aumenterà in potenza e in numero di cariche; un'arma infliggerà più danno o colpirà più spesso; un'armatura parerà un maggiore numero di colpi; l'effetto di un anello su chi lo indossa diverrà più intenso. Inoltre le armi e le armature richiederanno meno forza per essere usate e ogni maledizione presente sull'oggetto svanirà.",
  },
  ScrollOfWipeOut: {
    blinded: 'Non puoi leggere una pergamena mentre hai gli occhi accecati',
    name: 'Pergamena dello sterminio',
    info: "Leggi questa pergamena per scatenare l'ira degli spiriti del dungeon, che uccidono tutto sul piano attuale. Quasi tutto, a dire il vero: alcune delle creature più potenti potrebbero restare illese.",
  },
} satisfies Translation<typeof en, 'it'>;
