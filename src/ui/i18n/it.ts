// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'BEVI',
    drop: 'LASCIA',
    throw: 'LANCIA',
    endTheGame: 'FINE GIOCO',
    apply: 'APPLICA',
    equip: 'EQUIPAGGIA',
    unequip: 'TOGLI',
    shatter: 'ROMPI',
    set: 'IMPOSTA',
    return: 'RITORNA',
    read: 'LEGGI',
    light: 'ACCENDI',
    spectralBlades: 'LAME SPETTRALI',
    moltenEarth: 'TERRA FUSA',
    smokeBomb: 'BOMBA FUMOGENA',
    heroicLeap: 'BALZO EROICO',
    open: 'APRI',
    eat: 'MANGIA',
    mine: 'ESTRAI',
    zap: 'COLPISCI',
    merge: 'UNISCI',
    disenchant: 'DISINCANTA',
    reforge: 'RIFORGIA',
    plant: 'PIANTA',
  },
  About: {
    sourceCode: 'Codice sorgente di questa edizione',
    licenses: 'Licenze',
  },
  Language: {
    loadFailed: 'Impossibile caricare {name}. Testo in inglese.',
    retry: 'Riprova',
    retrying: 'Nuovo tentativo…',
    connectionFailed: 'Impossibile caricare {name}. Controlla la connessione.',
    refresh: 'Il gioco è stato aggiornato. Ricarica la pagina.',
    close: 'Chiudi',
  },
  App: {
    newVersion: 'È pronta una nuova versione.',
    update: 'Aggiorna',
    pageTitle: 'Pixel Dungeon Anthology: edizione web',
    readingSaves: 'Lettura dei salvataggi...',
    loadingImages: 'Caricamento immagini',
    imageProgress: 'Avanzamento del caricamento delle immagini',
    retry: 'Riprova',
    slow: 'Ci sta mettendo molto. Puoi continuare ad aspettare o ricaricare la pagina.',
    saveFailed: 'Impossibile salvare la partita. Se chiudi la pagina ora, perderai i progressi.',
    saveFull:
      'Salvataggio non riuscito: lo spazio del browser è pieno. Libera un po’ di spazio. Non cancellare i dati di questo sito o perderai i salvataggi.',
    close: 'Chiudi',
    pageFailed: 'Impossibile caricare la pagina. Controlla la connessione e riprova.',
    newerSave:
      "Questo salvataggio è stato scritto da una versione più recente del gioco. Ricarica la pagina per ottenere l'ultima versione. Il salvataggio non è stato modificato. Se vedi ancora questo messaggio dopo aver ricaricato, riprova più tardi.",
    refresh: 'Ricarica',
  },
  Failure: {
    openSavesDetail: 'Il browser non è riuscito ad aprire il database dei salvataggi.',
    saveSlowDetail: 'Il salvataggio sta richiedendo troppo tempo.',
    seeConsole: 'I dettagli sono nella console del browser.',
    startFailed: 'Il gioco non si è avviato. Ricarica la pagina.',
    unsupported: 'Questo browser non può eseguire il gioco.',
    unsupportedDetail:
      'Al browser mancano funzioni necessarie per salvare (navigator.locks e IndexedDB). Succede se il browser è troppo vecchio o se il gioco è aperto da un indirizzo http su una rete locale: usa https o localhost.',
    tooOldDetail: 'Questo browser è troppo vecchio. Aggiornalo o usane un altro.',
    readSaves: 'Impossibile leggere i salvataggi.',
    openElsewhere: "Il gioco è già aperto in un'altra scheda. Chiudila, poi premi Riprova.",
    images: 'Impossibile caricare le immagini. Se riprovare non serve, ricarica la pagina.',
    imagesDetail: 'Immagini non caricate: {count} ({names}).',
    crashed: 'Qualcosa è andato storto nel gioco. Ricarica la pagina.',
    screen: 'Qualcosa è andato storto sullo schermo. Ricarica la pagina.',
    screenStart: 'Impossibile avviare lo schermo.',
    webgl2:
      "Questo browser non riesce ad aprire WebGL2, quindi il dungeon non può essere disegnato. Usa un browser più recente o attiva l'accelerazione hardware nelle impostazioni del browser.",
    endRun: 'Qualcosa è andato storto alla fine della partita. Ricarica la pagina.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'it'>;
