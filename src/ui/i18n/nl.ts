// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'DRINK',
    drop: 'LEG NEER',
    throw: 'GOOI',
    endTheGame: 'EINDIG HET SPEL',
    apply: 'PAS TOE',
    equip: 'DRAAG',
    unequip: 'DOE AF',
    shatter: 'BREEK',
    set: 'STEL IN',
    return: 'KEER TERUG',
    read: 'LEES',
    light: 'STEEK AAN',
    spectralBlades: 'SPOOKKLINGEN',
    moltenEarth: 'GESMOLTEN AARDE',
    smokeBomb: 'ROOKBOM',
    heroicLeap: 'HELDENSPRONG',
    open: 'OPEN',
    eat: 'EET',
    mine: 'DELF',
    zap: 'SCHIET',
    merge: 'SMELT SAMEN',
    disenchant: 'ONTTOVER',
    reforge: 'HERSMEED',
    plant: 'PLANT',
  },
  About: {
    sourceCode: 'Broncode van deze editie',
    licenses: 'Licenties',
  },
  Language: {
    loadFailed: 'Kan {name} niet laden. Engels wordt getoond.',
    retry: 'Opnieuw',
    retrying: 'Opnieuw proberen…',
    connectionFailed: 'Kan {name} niet laden. Controleer je verbinding.',
    refresh: 'Het spel is bijgewerkt. Vernieuw de pagina.',
    close: 'Sluiten',
  },
  App: {
    newVersion: 'Er staat een nieuwe versie klaar.',
    update: 'Bijwerken',
    pageTitle: 'Pixel Dungeon Anthology: webeditie',
    readingSaves: 'Opgeslagen spellen lezen...',
    loadingImages: 'Afbeeldingen laden',
    imageProgress: 'Voortgang van het laden van afbeeldingen',
    retry: 'Opnieuw',
    slow: 'Dit duurt lang. Je kunt blijven wachten of de pagina vernieuwen.',
    saveFailed:
      'Het spel kon niet worden opgeslagen. Als je de pagina nu sluit, verlies je je voortgang.',
    saveFull:
      'Opslaan mislukt: de browseropslag is vol. Maak ruimte vrij. Wis de gegevens van deze site niet, anders gaan je opgeslagen spellen verloren.',
    close: 'Sluiten',
    pageFailed:
      'De pagina kon niet worden geladen. Controleer je verbinding en probeer het opnieuw.',
    newerSave:
      'Dit opgeslagen spel is geschreven door een nieuwere versie van het spel. Vernieuw de pagina om de nieuwste versie te krijgen. Je opgeslagen spel is niet gewijzigd. Zie je dit na het vernieuwen nog steeds, probeer het dan later opnieuw.',
    refresh: 'Vernieuwen',
  },
  Failure: {
    openSavesDetail: 'De browser kon de database met opgeslagen spellen niet openen.',
    saveSlowDetail: 'Het opslaan van het spel duurt te lang.',
    seeConsole: 'De details staan in de console van de browser.',
    startFailed: 'Het spel kon niet starten. Vernieuw de pagina.',
    unsupported: 'Deze browser kan het spel niet draaien.',
    unsupportedDetail:
      'De browser mist functies die nodig zijn om op te slaan (navigator.locks en IndexedDB). Dit gebeurt als de browser te oud is, of als het spel via een http-adres op een lokaal netwerk wordt geopend: gebruik https of localhost.',
    tooOldDetail: 'Deze browser is te oud. Werk hem bij of gebruik een andere browser.',
    readSaves: 'Kan de opgeslagen spellen niet lezen.',
    openElsewhere: 'Het spel is al open in een ander tabblad. Sluit dat en druk op Opnieuw.',
    images:
      'Kan de afbeeldingen niet laden. Als opnieuw proberen niet helpt, vernieuw dan de pagina.',
    imagesDetail: 'Niet geladen afbeeldingen: {count} ({names}).',
    crashed: 'Er ging iets mis in het spel. Vernieuw de pagina.',
    screen: 'Er ging iets mis op het scherm. Vernieuw de pagina.',
    screenStart: 'Kan het scherm niet starten.',
    webgl2:
      'Deze browser kan WebGL2 niet openen, dus de kerker kan niet worden getekend. Gebruik een nieuwere browser of zet hardwareversnelling aan in de browserinstellingen.',
    endRun: 'Er ging iets mis bij het beëindigen van dit spel. Vernieuw de pagina.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'nl'>;
