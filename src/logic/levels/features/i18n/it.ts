// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Cosa ci fai qui?!',
    tip1: 'Non sopravvalutare la tua forza, usa armi e armature che riesci a maneggiare.',
    tip2: 'Non tutte le porte del dungeon si vedono al primo sguardo. Se non sai dove andare, cerca porte nascoste.',
    tip3: "Ricorda che aumentare la forza non è l'unico modo per usare un equipaggiamento migliore. Puoi fare il contrario e ridurne il requisito di forza con le pergamene del miglioramento.",
    tip4: 'Puoi spendere il tuo oro nei negozi dei piani più profondi del dungeon. Il primo è al 6º piano.',
    tip5: 'Occhio a Goo!',
    tip6: "Pixel-Mart - tutto il necessario per un'avventura di successo!",
    tip7: 'Identifica le pozioni e le pergamene non appena possibile. Non ridurti al momento nel quale ne avrai davvero bisogno.',
    tip8: 'Avere fame non fa male, morire di fame sì.',
    tip9: 'Un attacco a sorpresa ha più probabilità di andare a segno. Per esempio, puoi tendere un agguato al nemico dietro una porta chiusa, quando sai che si sta avvicinando.',
    tip10: 'Non lasciare uscire il Tengu!',
    tip11: 'Pixel-Mart. Spendi soldi, vivi più a lungo.',
    tip12: 'Quando sei sotto attacco da più mostri alla volta, prova a ritirarti dietro una porta.',
    tip13: 'Se stai bruciando, non puoi spegnere il fuoco in acqua mentre stai levitando.',
    tip14: 'Non ha senso avere più di un Ankh alla volta, perché li perderesti tutti resuscitando.',
    tip15:
      'PERICOLO! I macchinari pesanti possono causare infortuni, perdita di arti o addirittura morte!',
    tip16: 'Pixel-Mart. Una vita più tranquilla nel dungeon.',
    tip17:
      "Quando migliori un'arma incantata c'è la possibilità che l'incantamento venga distrutto.",
    tip18:
      'Armi e armature si deteriorano più in fretta di bacchette e anelli, ma ci sono più modi per ripararle.',
    tip19:
      "L'unico modo di ottenere una pergamena dello sterminio è riceverla in dono dagli spiriti del dungeon.",
    tip20: 'È vietato portare armi alla presenza di Sua Maestà!',
    tip21: 'Pixel-Mart. Offerte speciali per cacciatori di demoni!',
    burn: 'Mentre provi a leggere il cartello, questo va in fiamme verdognole.',
  },
  Chasm: {
    title: 'Baratro',
    yes: 'Sì, so quel che sto facendo',
    no: 'No, ho cambiato idea',
    jump: 'Vuoi davvero saltare nel baratro? Potresti perdere la vita.',
    onDeath: 'La caduta ti ha ucciso...',
  },
  AlchemyPot: {
    selectSeed: 'Seleziona un seme da lanciare',
  },
} satisfies Translation<typeof en, 'it'>;
