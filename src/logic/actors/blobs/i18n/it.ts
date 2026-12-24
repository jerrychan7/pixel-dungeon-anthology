// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Qui sta turbinando una nube di gas della confusione.',
  },
  Fire: {
    tileDesc: 'Qui sta infuriando un incendio.',
  },
  Foliage: {
    tileDesc: "Raggi di luce perforano l'oscurità del giardino sotterraneo.",
  },
  ParalyticGas: {
    tileDesc: 'Qui sta turbinando una nube di gas paralizzante.',
  },
  SacrificialFire: {
    worthy: '"Il tuo sacrificio è degno..." ',
    unworthy: '"Il tuo sacrificio è indegno..." ',
    reward: '"Il tuo sacrificio è degno, e lo sei anche tu!" ',
    tileDesc:
      'Qui arde il fuoco sacrificale. Ogni creatura toccata da questo fuoco viene segnata come offerta agli spiriti del dungeon.',
  },
  Marked: {
    name: 'destinato al sacrificio',
  },
  ToxicGas: {
    tileDesc: 'Qui sta turbinando una nube verdognola di gas tossico.',
    died: 'Il gas tossico ti ha ucciso...',
  },
  WaterOfAwareness: {
    procced:
      'Appena bevi un sorso, senti la conoscenza riversarsi nella tua mente. Ora sai tutto del tuo equipaggiamento. Percepisci anche tutti gli oggetti del piano e conosci tutti i suoi segreti.',
    tileDesc:
      "L'acqua di questo pozzo irradia il potere della conoscenza. Bevine un sorso per svelare tutti i segreti del tuo equipaggiamento.",
  },
  WaterOfHealth: {
    procced: 'Appena bevi un sorso, senti le tue ferite guarire completamente.',
    tileDesc:
      "L'acqua di questo pozzo irradia il potere della salute. Bevine un sorso per guarire le ferite e saziare la fame.",
  },
  WaterOfTransmutation: {
    procced: 'Appena bevi un sorso, senti che qualcosa cambia in te.',
    tileDesc:
      "L'acqua di questo pozzo irradia il potere del mutamento. Getta un oggetto nel pozzo per trasformarlo in qualcos'altro.",
  },
  Web: {
    tileDesc: 'Ogni cosa è coperta da una fitta ragnatela qui.',
  },
} satisfies Translation<typeof en, 'it'>;
