// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'DRICK',
    drop: 'SLÄPP',
    throw: 'KASTA',
    endTheGame: 'SLUTA SPELET',
    apply: 'ANVÄND',
    equip: 'UTRUSTA',
    unequip: 'TA AV',
    shatter: 'KROSSA',
    set: 'STÄLL IN',
    return: 'ÅTERVÄND',
    read: 'LÄS',
    light: 'TÄND',
    spectralBlades: 'KLINGOR',
    moltenEarth: 'SMÄLT JORD',
    smokeBomb: 'RÖKBOMB',
    heroicLeap: 'SPRÅNG',
    open: 'ÖPPNA',
    eat: 'ÄT',
    mine: 'BRYT',
    zap: 'AVFYRA',
    merge: 'SLÅ IHOP',
    disenchant: 'AVFÖRTROLLA',
    reforge: 'SMID OM',
    plant: 'PLANTERA',
  },
  About: {
    sourceCode: 'Källkod för den här utgåvan',
    licenses: 'Licenser',
  },
  Language: {
    loadFailed: 'Kunde inte läsa in {name}. Visar engelska.',
    retry: 'Försök igen',
    retrying: 'Försöker igen…',
    connectionFailed: 'Kunde inte läsa in {name}. Kontrollera anslutningen.',
    refresh: 'Spelet har uppdaterats. Ladda om sidan.',
    close: 'Stäng',
  },
  App: {
    newVersion: 'En ny version är klar.',
    update: 'Uppdatera',
    pageTitle: 'Pixel Dungeon Anthology: webbutgåvan',
    readingSaves: 'Läser in sparade spel...',
    loadingImages: 'Läser in bilder',
    imageProgress: 'Förlopp för bildinläsning',
    retry: 'Försök igen',
    slow: 'Det här tar lång tid. Du kan vänta eller ladda om sidan.',
    saveFailed: 'Spelet kunde inte sparas. Om du stänger sidan nu förlorar du dina framsteg.',
    saveFull:
      'Kunde inte spara: webbläsarens lagring är full. Frigör lite utrymme. Rensa inte den här webbplatsens data, då förlorar du dina sparade spel.',
    close: 'Stäng',
    pageFailed: 'Sidan kunde inte laddas. Kontrollera anslutningen och försök igen.',
    newerSave:
      'Den här sparningen har skrivits av en nyare version av spelet. Ladda om sidan för att få den senaste versionen. Din sparning har inte ändrats. Om du fortfarande ser det här efter omladdningen, försök igen senare.',
    refresh: 'Ladda om',
  },
  Failure: {
    openSavesDetail: 'Webbläsaren kunde inte öppna databasen med sparade spel.',
    saveSlowDetail: 'Det tar för lång tid att spara spelet.',
    seeConsole: 'Detaljerna finns i webbläsarens konsol.',
    startFailed: 'Spelet kunde inte startas. Ladda om sidan.',
    unsupported: 'Den här webbläsaren kan inte köra spelet.',
    unsupportedDetail:
      'Webbläsaren saknar funktioner som behövs för att spara (navigator.locks och IndexedDB). Det händer när webbläsaren är för gammal eller när spelet öppnas från en http-adress i ett lokalt nätverk: använd https eller localhost.',
    tooOldDetail: 'Den här webbläsaren är för gammal. Uppdatera den eller använd en annan.',
    readSaves: 'Kunde inte läsa de sparade spelen.',
    openElsewhere:
      'Spelet är redan öppet i en annan flik. Stäng den och tryck sedan på Försök igen.',
    images: 'Kunde inte läsa in bilderna. Ladda om sidan om det inte hjälper att försöka igen.',
    imagesDetail: 'Bilder som inte kunde läsas in: {count} ({names}).',
    crashed: 'Något gick fel i spelet. Ladda om sidan.',
    screen: 'Något gick fel på skärmen. Ladda om sidan.',
    screenStart: 'Kunde inte starta skärmen.',
    webgl2:
      'Den här webbläsaren kan inte öppna WebGL2, så fängelsehålan kan inte ritas. Använd en nyare webbläsare eller slå på maskinvaruacceleration i webbläsarens inställningar.',
    endRun: 'Något gick fel när omgången skulle avslutas. Ladda om sidan.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'sv'>;
