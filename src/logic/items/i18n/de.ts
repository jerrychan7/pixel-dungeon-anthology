// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Du hast keinen Platz mehr für {item}',
    throwPrompt: 'Wähle die Wurfrichtung',
  },
  Amulet: {
    name: 'Amulett von Yendor',
  },
  Ankh: {
    name: 'Anch',
  },
  ArmorKit: {
    selectArmor: 'Wähle eine Rüstung zum verbessern',
    upgraded: 'Du hast dein Rüstungsset benutzt, um deine {item} zu verbessern.',
    name: 'Rüstungsset',
  },
  Bomb: {
    name: 'Bombe',
  },
  DewVial: {
    autoDrink: 'Deine Tauflasche wurde benutzt, um deine Wunden zu heilen.',
    collected: 'Du hast einen Tautropfen in deine Tauflasche gefüllt.',
    full: 'Deine Tauflasche ist voll!',
    empty: 'Deine Tauflasche ist leer!',
    name: 'Tauflasche',
    info: 'Du kannst überschüssigen Tau in diesem kleinen Gefäß aufbewahren, um sie später zu trinken. Wenn die Flasche voll ist, trinkst du in tödlichen Situationen automatisch etwas davon.',
  },
  Dewdrop: {
    name: 'Tautropfen',
    info: 'Ein kristallklarer Tautropfen.',
  },
  EquipableItem: {
    unequipCursed: 'Du kannst die verfluchte {item} nicht entfernen!',
  },
  Gold: {
    name: 'Gold',
    collect: 'Sammle Goldmünzen, um sie später bei einem Händler auszugeben.',
  },
  Heap: {
    mimic: 'Das ist ein Mimic!',
  },
  Honeypot: {
    name: 'Honigtopf',
  },
  KindOfWeapon: {
    equipCursed: 'Du zuckst zusammen, als du dein {item} unfreiwillig festhälst.',
  },
  LloydsBeacon: {
    preventing:
      'Die starke magische Aura dieses Ortes verhindert, dass du Iloyds Leuchtfeuerstab verwenden kannst!',
    creatures:
      'Die psychische Aura naher Kreaturen erlaubt es dir nicht, Iloyds Leuchtfeuerstab zu verwenden.',
    set: 'Lloyds Leuchtfeuerstab wurde erfolgreich auf deine momentane Position gepeilt und erlaubt dir jederzeit hierher zurückzukehren.',
    info: 'Lloyds Leuchtfeuer ist ein kompliziertes magisches Gerät, das dir ermöglicht, zu einem Ort zurückzukehren, an dem du schon einmal warst.',
    setAt: '\n\nDas Leuchtfeuer wurde irgendwo auf Ebene {depth} gesetzt.',
    name: 'Iloyds Leuchtfeuerstab',
  },
  TomeOfMastery: {
    blinded: 'Du kannst nicht lesen, während du geblendet bist',
    mastery: 'Welchen Weg schlägst du ein?',
    decideLater: 'Ich entscheide das später',
    name: 'Buch der Meisterschaft',
    info: 'Dieses getragene Lederbuch ist nicht sehr dick, aber du fühlst irgendwie, das du eine Menge davon erhalten kannst. Bedenke, dass es eine Weile dauert, bis du das Buch gelesen hast.',
    chosen: 'Du hast dich entschieden den Weg des {way} einzuschlagen!',
  },
  Torch: {
    name: 'Fackel',
    info: 'Dies ist ein unverzichtbarer Gegenstand in den Dämonen Hallen, der für seine schlechte Beleuchtung bekannt ist.',
  },
  Weightstone: {
    selectWeapon: 'Wähle eine Waffe zum Ausgleichen',
    fast: 'Die Attribute vom {item} wurden abgestimmt, es ist jetzt schneller.',
    accurate: 'Die Attribute vom {item} wurden abgestimmt, es ist jetzt genauer.',
    choice: 'Wie möchtest du dein {item} ausgleichen?',
    forSpeed: 'Für Schnelligkeit',
    forAccuracy: 'Für Genauigkeit',
    cancel: 'Vergiss es',
    name: 'Gewichtsstein',
    info: 'Du kannst den Gewichtsstein dazu verwenden, eine deiner Waffen zu verschnellern oder dessen Genauigkeit zu erhöhen.',
  },
  Trade: {
    buy: 'Kaufen für {price}g',
    sell: 'Verkaufen für {price}g',
    sellOne: 'Verkaufe 1 für {price}g',
    sellAll: 'Verkaufe alle für {price}g',
    cancel: 'Später entscheiden',
    sold: 'Du hast {item} für {price}g verkauft',
    bought: 'Du hast {item} für {price}g gekauft',
    selectItem: 'Wähle einen Gegenstand zum Verkaufen',
  },
} satisfies Translation<typeof en, 'de'>;
