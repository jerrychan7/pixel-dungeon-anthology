// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: "la maledizione ti stringe dolorosamente addosso l'armatura: {item}",
    identify: "ora conosci abbastanza l'armatura ({item}) da identificarla. È: {result}.",
    broken: '{item} fuori uso :{str}',
    incompatible:
      "L'interazione tra diversi tipi di magia ha cancellato il glifo su quest'armatura!",
    enchanted: 'È incantata.',
    absorb: '\n\n{name}: assorbe fino a {absorb} punti di danno per attacco. ',
    encumberedWorn:
      '\n\nPoiché non hai abbastanza forza, la tua velocità di movimento e la tua capacità di difesa sono ridotte. ',
    encumberedUnworn:
      '\n\nPoiché non hai abbastanza forza, indossare questa armatura ridurrebbe la tua velocità di movimento e la tua capacità di difesa. ',
    typical:
      '\n\n{name}: di norma assorbe fino a {absorb} punti di danno per attacco e richiede {str} punti di forza. ',
    tooHeavy: 'Probabilmente questa armatura è troppo pesante per te. ',
    wearing: '\n\nIndossi: {name}.',
    wearingCursed: "\n\nIndossi: {name}. L'armatura è maledetta e non riesci a togliertela.",
    lurking: '\n\nSenti una magia malevola in agguato in questa armatura: {name}.',
  },
  ClassArmor: {
    lowHealth: 'La tua salute è troppo bassa!',
    notEquipped: 'Devi indossare questa armatura per usare il suo potere speciale!',
    info: 'Sembra fantastico!',
  },
  ClothArmor: {
    name: 'armatura di stoffa',
    info: 'Questa armatura leggera offre una protezione base.',
  },
  HuntressArmor: {
    noEnemies: 'Nessun nemico in vista',
    notHuntress: "Solo le cacciatrici possono usare quest'armatura!",
    name: 'mantello della cacciatrice',
    info: "Una cacciatrice in tale mantello può creare un ventaglio di lame spettrali. Ognuna di queste lame prenderà di mira un solo nemico nel campo visivo della cacciatrice, infliggendo danno a seconda dell'arma da mischia da lei equipaggiata al momento.",
  },
  LeatherArmor: {
    name: 'armatura di cuoio',
    info: 'Armatura ottenuta dalla pelle conciata di un mostro. Non leggera come quella di stoffa ma offre una protezione migliore.',
  },
  MageArmor: {
    notMage: "Solo i maghi possono usare quest'armatura!",
    name: 'tunica del mago',
    info: "Indossando questa splendida tunica, un mago può lanciare l'incantesimo della terra fusa: tutti i nemici nel suo campo visivo prendono fuoco e nello stesso momento restano immobilizzati.",
  },
  MailArmor: {
    name: 'armatura a maglie',
    info: "L'intreccio degli anelli metallici crea un'armatura resistente e flessibile allo stesso tempo.",
  },
  PlateArmor: {
    name: 'armatura a piastre',
    info: "Enormi piastre di metallo sono unite in un'armatura in grado di fornire una protezione impareggiabile ad ogni avventuriero forte abbastanza da sopportarne lo sconcertante peso.",
  },
  RogueArmor: {
    fov: "Puoi saltare solo verso uno spazio libero all'interno del tuo campo visivo",
    notRogue: "Solo i ladri possono usare quest'armatura!",
    name: 'veste da ladro',
    prompt: 'Scegli un luogo in cui saltare',
    info: 'Indossando questa veste scura, un ladro può eseguire un trucco chiamato "bomba fumogena" (anche se non usa veri esplosivi): acceca i nemici che possono vederlo e balza di lato.',
  },
  ScaleArmor: {
    name: 'armatura a scaglie',
    info: "Le scaglie metalliche fissate su una maglia di cuoio creano un'armatura flessibile eppure protettiva.",
  },
  WarriorArmor: {
    notWarrior: "Solo i guerrieri possono usare quest'armatura!",
    name: 'armatura del guerriero',
    prompt: 'Scegli la direzione verso cui balzare',
    info: 'Anche se sembra pesante, questa armatura permette al guerriero di compiere un balzo eroico verso il punto scelto, atterrando con violenza e stordendo tutti i nemici vicini.',
  },
} satisfies Translation<typeof en, 'it'>;
