// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Kein Platz mehr für: {item}',
    throwPrompt: 'Wähle die Wurfrichtung',
    broken: 'Durch häufigen Gebrauch ist ein Gegenstand kaputtgegangen: {item}.',
    goingToBreak: 'Durch häufigen Gebrauch geht ein Gegenstand bald kaputt: {item}.',
  },
  Amulet: {
    name: 'Amulett von Yendor',
    info: 'Das Amulett von Yendor ist das mächtigste bekannte Artefakt unbekannter Herkunft. Es heißt, das Amulett könne jeden Wunsch erfüllen, wenn die Willenskraft seines Besitzers stark genug ist, es dazu zu „überreden“.',
  },
  Ankh: {
    name: 'Anch',
    info: 'Das uralte Symbol der Unsterblichkeit verleiht die Fähigkeit, nach dem Tod ins Leben zurückzukehren. Bei der Wiederauferstehung gehen alle nicht ausgerüsteten Gegenstände verloren.',
  },
  ArmorKit: {
    selectArmor: 'Wähle eine Rüstung zum verbessern',
    upgraded: 'Rüstungsset benutzt. Verbessert: {item}.',
    name: 'Rüstungsset',
    info: 'Mit diesem Set aus kleinen Werkzeugen und Materialien kann jeder eine beliebige Rüstung in eine „epische Rüstung“ verwandeln, die alle Eigenschaften der ursprünglichen Rüstung behält und ihrem Träger zudem eine besondere, von seiner Klasse abhängige Fähigkeit verleiht. Kenntnisse im Schneidern, in der Lederverarbeitung oder im Schmieden sind nicht nötig.',
  },
  Bomb: {
    name: 'Bombe',
    killed: 'Du hast dich mit einer Bombe selbst getötet...',
    info: 'Eine relativ kleine Bombe, gefüllt mit Schwarzpulver. Praktischerweise entzündet sich ihre Lunte von selbst, wenn die Bombe geworfen wird.',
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
    unequipCursed: 'Du kannst einen verfluchten Gegenstand nicht entfernen: {item}!',
  },
  Gold: {
    name: 'Gold',
    collect: 'Sammle Goldmünzen, um sie später bei einem Händler auszugeben.',
    pile: 'Ein Haufen von {amount} Goldmünzen. {hint}',
    one: 'Eine Goldmünze. {hint}',
  },
  Heap: {
    mimic: 'Das ist ein Mimik!',
  },
  Honeypot: {
    name: 'Honigtopf',
    info: 'In diesem kleinen Honigtopf ist nicht mehr viel Honig, aber eine goldene Biene sitzt darin und will nicht heraus.',
  },
  KindOfWeapon: {
    equipCursed: 'Du zuckst zusammen, als sich deine Hand unfreiwillig festkrallt: {item}.',
  },
  LloydsBeacon: {
    preventing:
      'Die starke magische Aura dieses Ortes verhindert, dass du Lloyds Leuchtfeuerstab verwenden kannst!',
    creatures:
      'Die psychische Aura naher Kreaturen erlaubt es dir nicht, Lloyds Leuchtfeuerstab zu verwenden.',
    set: 'Lloyds Leuchtfeuerstab wurde erfolgreich auf deine momentane Position gepeilt und erlaubt dir jederzeit hierher zurückzukehren.',
    info: 'Lloyds Leuchtfeuerstab ist ein kompliziertes magisches Gerät, das dir ermöglicht, zu einem Ort zurückzukehren, an dem du schon einmal warst.',
    setAt: '\n\nDas Leuchtfeuer wurde irgendwo auf Ebene {depth} des Dungeons gesetzt.',
    name: 'Lloyds Leuchtfeuerstab',
  },
  TomeOfMastery: {
    blinded: 'Du kannst nicht lesen, während du geblendet bist',
    mastery: 'Welchen Weg schlägst du ein?',
    decideLater: 'Ich entscheide das später',
    remastery: 'Willst du dich umschulen? Neuer Weg: {way}',
    ok: 'Ja, ich will umschulen',
    maybeLater: 'Vielleicht später',
    remasteryName: 'Buch der Neuausrichtung',
    name: 'Buch der Meisterschaft',
    info: 'Dieses getragene Lederbuch ist nicht sehr dick, aber du fühlst irgendwie, das du eine Menge davon erhalten kannst. Bedenke, dass es eine Weile dauert, bis du das Buch gelesen hast.',
    chosen: 'Du hast deinen Weg gewählt: {way}!',
  },
  Torch: {
    name: 'Fackel',
    info: 'Dies ist ein unverzichtbarer Gegenstand in den Dämonen Hallen, der für seine schlechte Beleuchtung bekannt ist.',
  },
  Weightstone: {
    selectWeapon: 'Wähle eine Waffe zum Ausgleichen',
    fast: '{item}: Gewicht angepasst, die Waffe ist jetzt schneller.',
    accurate: '{item}: Gewicht angepasst, die Waffe ist jetzt genauer.',
    choice: '{item}: Wie möchtest du ausgleichen?',
    forSpeed: 'Für Schnelligkeit',
    forAccuracy: 'Für Genauigkeit',
    cancel: 'Vergiss es',
    name: 'Gewichtsstein',
    info: 'Du kannst den Gewichtsstein dazu verwenden, eine deiner Waffen zu verschnellern oder dessen Genauigkeit zu erhöhen.',
  },
  Trade: {
    sale: 'ZU VERKAUFEN: {item} - {price}g',
    buy: 'Kaufen für {price}g',
    sell: 'Verkaufen für {price}g',
    sellOne: 'Verkaufe 1 für {price}g',
    sellAll: 'Verkaufe alle für {price}g',
    cancel: 'Später entscheiden',
    sold: 'Verkauft: {item} für {price}g',
    bought: 'Gekauft: {item} für {price}g',
    selectItem: 'Wähle einen Gegenstand zum Verkaufen',
  },
} satisfies Translation<typeof en, 'de'>;
