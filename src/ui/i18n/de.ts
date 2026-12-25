// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'TRINKEN',
    drop: 'WEGLEGEN',
    throw: 'WERFEN',
    endTheGame: 'SPIEL BEENDEN',
    apply: 'ANWENDEN',
    equip: 'AUSRÜSTEN',
    unequip: 'ABLEGEN',
    shatter: 'ZERSCHMETTERN',
    set: 'FESTLEGEN',
    return: 'RÜCKKEHR',
    read: 'LESEN',
    light: 'ENTZÜNDEN',
    spectralBlades: 'GEISTER KLINGEN',
    moltenEarth: 'GESCHMOLZENE ERDE',
    smokeBomb: 'RAUCHBOMBE',
    heroicLeap: 'HELDENSPRUNG',
    open: 'ÖFFNEN',
    eat: 'ESSEN',
    mine: 'ABBAUEN',
    zap: 'FEUERN',
    merge: 'VERSCHMELZEN',
    disenchant: 'ENTZAUBERN',
    reforge: 'UMSCHMIEDEN',
    plant: 'PFLANZEN',
  },
  About: {
    sourceCode: 'Quellcode dieser Version',
    licenses: 'Lizenzen',
  },
  Language: {
    loadFailed: '{name} konnte nicht geladen werden. Englisch wird angezeigt.',
    retry: 'Erneut',
    retrying: 'Neuer Versuch…',
    connectionFailed: '{name} konnte nicht geladen werden. Prüfe deine Verbindung.',
    refresh: 'Das Spiel wurde aktualisiert. Bitte lade die Seite neu.',
    close: 'Schließen',
  },
  App: {
    newVersion: 'Eine neue Version ist bereit.',
    update: 'Aktualisieren',
    pageTitle: 'Pixel Dungeon Anthology: Web-Edition',
    readingSaves: 'Spielstände werden gelesen...',
    loadingImages: 'Bilder werden geladen',
    imageProgress: 'Ladefortschritt der Bilder',
    retry: 'Erneut versuchen',
    slow: 'Das dauert lange. Du kannst weiter warten oder die Seite neu laden.',
    saveFailed:
      'Das Spiel konnte nicht gespeichert werden. Wenn du die Seite jetzt schließt, geht Fortschritt verloren.',
    saveFull:
      'Speichern fehlgeschlagen: Der Browserspeicher ist voll. Schaffe etwas Platz. Lösche nicht die Daten dieser Website, sonst gehen deine Spielstände verloren.',
    close: 'Schließen',
    pageFailed:
      'Die Seite konnte nicht geladen werden. Prüfe deine Verbindung und versuche es erneut.',
    newerSave:
      'Dieser Spielstand wurde von einer neueren Version des Spiels geschrieben. Lade die Seite neu, um die neueste Version zu erhalten. Dein Spielstand wurde nicht verändert. Wenn du diese Meldung danach noch siehst, versuche es später noch einmal.',
    refresh: 'Neu laden',
  },
  Failure: {
    openSavesDetail: 'Der Browser konnte die Spielstand-Datenbank nicht öffnen.',
    saveSlowDetail: 'Das Speichern dauert zu lange.',
    seeConsole: 'Einzelheiten stehen in der Browserkonsole.',
    startFailed: 'Das Spiel konnte nicht starten. Bitte lade die Seite neu.',
    unsupported: 'Dieser Browser kann das Spiel nicht ausführen.',
    unsupportedDetail:
      'Dem Browser fehlen Funktionen, die das Speichern braucht (navigator.locks und IndexedDB). Das passiert, wenn der Browser zu alt ist oder das Spiel über eine http-Adresse im lokalen Netz geöffnet wird: Nutze https oder localhost.',
    tooOldDetail: 'Dieser Browser ist zu alt. Bitte aktualisiere ihn oder nutze einen anderen.',
    readSaves: 'Spielstände konnten nicht gelesen werden.',
    openElsewhere:
      'Das Spiel ist schon in einem anderen Tab geöffnet. Schließe diesen und drücke „Erneut versuchen“.',
    images:
      'Die Bilder konnten nicht geladen werden. Wenn ein neuer Versuch nicht hilft, lade bitte die Seite neu.',
    imagesDetail: 'Nicht geladene Bilder: {count} ({names}).',
    crashed: 'Im Spiel ist etwas schiefgelaufen. Bitte lade die Seite neu.',
    screen: 'Auf dem Bildschirm ist etwas schiefgelaufen. Bitte lade die Seite neu.',
    screenStart: 'Der Bildschirm konnte nicht gestartet werden.',
    webgl2:
      'Dieser Browser kann WebGL2 nicht öffnen, daher kann der Dungeon nicht gezeichnet werden. Nutze einen neueren Browser oder aktiviere die Hardwarebeschleunigung in den Browsereinstellungen.',
    endRun: 'Beim Beenden dieses Durchlaufs ist etwas schiefgelaufen. Bitte lade die Seite neu.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'de'>;
