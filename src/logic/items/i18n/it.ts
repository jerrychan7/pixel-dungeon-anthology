// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: "Nel tuo zaino non c'è posto per: {item}",
    throwPrompt: 'Scegli una direzione di lancio',
    broken: 'A forza di usarlo, un tuo oggetto si è rotto: {item}.',
    goingToBreak: 'A forza di usarlo, un tuo oggetto sta per rompersi: {item}.',
  },
  Amulet: {
    name: 'Amuleto di Yendor',
    info: 'L\'Amuleto di Yendor è il più potente artefatto conosciuto, di origine ignota. Si dice che possa esaudire qualsiasi desiderio, se chi lo possiede ha una volontà abbastanza forte da "persuaderlo" a farlo.',
  },
  Ankh: {
    name: 'Ankh',
    info: "L'antico simbolo dell'immortalità dona la capacità di tornare in vita dopo la morte. Al momento della resurrezione tutti gli oggetti non equipaggiati vanno persi.",
  },
  ArmorKit: {
    selectArmor: "Scegli un'armatura da migliorare",
    upgraded: 'hai usato il kit per armature per migliorare: {item}',
    name: 'kit per armature',
    info: "Con questo kit di piccoli attrezzi e materiali chiunque può trasformare qualsiasi armatura in un'\"armatura epica\", che conserva tutte le proprietà dell'originale e in più dà a chi la indossa un'abilità speciale legata alla sua classe. Non serve saper fare il sarto, il conciatore o il fabbro.",
  },
  Bomb: {
    name: 'bomba',
    killed: 'La tua stessa bomba ti ha ucciso...',
    info: 'È una bomba piuttosto piccola, piena di polvere nera. Comodamente, la miccia si accende da sola quando la bomba viene lanciata.',
  },
  DewVial: {
    autoDrink: 'La fiala di rugiada si è svuotata per curare le tue ferite.',
    collected: 'Hai raccolto una goccia di rugiada nella tua fiala.',
    full: 'La tua fiala di rugiada è piena!',
    empty: 'La tua fiala di rugiada è vuota!',
    name: 'fiala di rugiada',
    info: 'Puoi immagazzinare le gocce in eccesso in questo piccolo recipiente per berle più tardi. Se la fiala è piena, in un momento di pericolo mortale le gocce verranno bevute automaticamente.',
  },
  Dewdrop: {
    name: 'goccia di rugiada',
    info: 'Una goccia di rugiada pura come il cristallo.',
  },
  EquipableItem: {
    unequipCursed: 'Non puoi togliere un oggetto maledetto: {item}!',
  },
  Gold: {
    name: 'oro',
    collect: "Raccogli monete d'oro da spendere più tardi in un negozio.",
    pile: "Un mucchio di {amount} monete d'oro. {hint}",
    one: "Una moneta d'oro. {hint}",
  },
  Heap: {
    mimic: 'È un mimic!',
  },
  Honeypot: {
    name: 'vaso di miele',
    info: "In questo piccolo vaso non c'è molto miele, ma c'è un'ape dorata che non vuole lasciarlo.",
  },
  KindOfWeapon: {
    equipCursed:
      "fai una smorfia mentre la mano si stringe contro la tua volontà attorno all'arma: {item}",
  },
  LloydsBeacon: {
    preventing: 'La forte aura magica di questo luogo ti impedisce di usare il faro di Lloyd!',
    creatures:
      "L'aura psichica delle creature vicine non ti permette di usare il faro di Lloyd in questo momento.",
    set: 'Il faro di Lloyd è stato impostato nel punto in cui sei: ora puoi tornarci quando vuoi.',
    info: 'Il faro di Lloyd è un complesso congegno magico che ti permette di tornare in un posto che hai già visitato.',
    setAt: '\n\nQuesto faro è stato impostato da qualche parte al piano {depth} di Pixel Dungeon.',
    name: 'faro di Lloyd',
  },
  TomeOfMastery: {
    blinded: 'Non puoi leggere mentre hai gli occhi accecati',
    mastery: 'Quale via seguirai?',
    decideLater: 'Deciderò più tardi',
    remastery: 'Vuoi cambiare specializzazione: {way}?',
    ok: 'Sì, voglio cambiare',
    maybeLater: 'Forse più tardi',
    remasteryName: 'Tomo della Nuova Maestria',
    name: 'Tomo della Maestria',
    info: 'Questo logoro libro di pelle non è molto spesso, ma senti che puoi ricavarne tanto. Ricorda però che leggere questo tomo può richiedere tempo.',
    chosen: 'Hai scelto la via: {way}!',
  },
  Torch: {
    name: 'torcia',
    info: 'È un oggetto indispensabile nelle Sale Demoniache, che sono note per il loro ambiente a scarsa illuminazione.',
  },
  Weightstone: {
    selectWeapon: "Scegli un'arma da bilanciare",
    fast: 'arma bilanciata per essere più veloce: {item}',
    accurate: 'arma bilanciata per essere più precisa: {item}',
    choice: "Come vuoi bilanciare quest'arma: {item}?",
    forSpeed: 'Per la velocità',
    forAccuracy: 'Per la precisione',
    cancel: 'Lascia perdere',
    name: 'pietra bilanciante',
    info: 'Usando una pietra bilanciante, puoi bilanciare la tua arma da mischia per aumentarne la velocità o la precisione.',
  },
  Trade: {
    sale: 'IN VENDITA: {item} - {price}g',
    buy: 'Compra per {price}g',
    sell: 'Vendi per {price}g',
    sellOne: 'Vendine 1 per {price}g',
    sellAll: 'Vendi tutto per {price}g',
    cancel: 'Lascia perdere',
    sold: 'Oggetto venduto: {item}, per {price}g',
    bought: 'Oggetto comprato: {item}, per {price}g',
    selectItem: 'Scegli un oggetto da vendere',
  },
} satisfies Translation<typeof en, 'it'>;
