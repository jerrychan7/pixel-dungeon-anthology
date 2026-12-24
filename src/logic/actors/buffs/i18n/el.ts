// Ελληνικά。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 el.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: { name: 'αμόκ' },
  Barkskin: { name: 'φλοιώδες δέρμα' },
  Bleeding: { name: 'αιμορραγία', death: 'Πέθανες από αιμορραγία...' },
  Blindness: { name: 'τύφλωση' },
  Burning: {
    burnsUp: 'Ένα αντικείμενο ({item}) καίγεται!',
    death: 'Κατακάηκες μέχρι θανάτου...',
    name: 'κάψιμο',
  },
  Charm: { name: 'γοητεία' },
  Combo: { hit: 'Διαδοχή {count} χτυπημάτων!', name: 'διαδοχή χτυπημάτων' },
  Cripple: { name: 'σακάτεμα' },
  Frost: { name: 'πάγωμα' },
  Fury: { name: 'μανία' },
  GasesImmunity: { name: 'ανοσία στα αέρια' },
  Hunger: {
    hungry: 'Πεινάς.',
    starving: 'Λιμοκτονείς!',
    death: 'Πέθανες από την πείνα...',
    hungryName: 'πείνα',
    starvingName: 'λιμοκτονία',
  },
  Disguise: {
    warrior: 'μεταμφίεση σε πολεμιστή',
    mage: 'μεταμφίεση σε μάγο',
    rogue: 'μεταμφίεση σε κλέφτη',
    huntress: 'μεταμφίεση σε κυνηγό',
  },
  Invisibility: { name: 'αορατότητα' },
  Levitation: { name: 'αιώρηση' },
  Light: { name: 'φωτισμός' },
  MindVision: { name: 'ενόραση' },
  Ooze: { killed: 'Εξοντώθηκες από: {name}...', name: 'καυστική γλίτσα' },
  Paralysis: { name: 'παράλυση' },
  Poison: { name: 'δηλητηρίαση', death: 'Πέθανες από δηλητήριο...' },
  Rage: { name: 'τυφλή οργή' },
  Roots: { name: 'ρίζωμα' },
  Shadows: { name: 'ένα με τις σκιές' },
  Slow: { name: 'επιβράδυνση' },
  SnipersMark: { name: 'στο στόχαστρο' },
  Terror: { name: 'τρόμος' },
  Vertigo: { name: 'ζαλάδα' },
  Weakness: { name: 'αποδυνάμωση' },
} satisfies Translation<typeof en, 'el'>;
