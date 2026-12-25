// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'PÍT',
    drop: 'POLOŽIT',
    throw: 'HODIT',
    endTheGame: 'UKONČIT HRU',
    apply: 'POUŽÍT',
    equip: 'VYBAVIT',
    unequip: 'SUNDAT',
    shatter: 'ROZBÍT',
    set: 'ULOŽIT',
    return: 'NAVRÁTIT',
    read: 'ČÍST',
    light: 'ZAPÁLIT',
    spectralBlades: 'ČEPELE',
    moltenEarth: 'ROZTAVENÁ ZEMĚ',
    smokeBomb: 'DÝMOVNICE',
    heroicLeap: 'SKOK',
    open: 'OTEVŘÍT',
    eat: 'JÍST',
    mine: 'KOPAT',
    zap: 'SESLAT',
    merge: 'SLOUČIT',
    disenchant: 'ODČAROVAT',
    reforge: 'PŘEKOVAT',
    plant: 'ZASADIT',
  },
  About: {
    sourceCode: 'Zdrojový kód tohoto vydání',
    licenses: 'Licence',
  },
  Language: {
    loadFailed: '{name}: nepodařilo se načíst. Zobrazuje se angličtina.',
    retry: 'Zkusit znovu',
    retrying: 'Zkouší se znovu…',
    connectionFailed: '{name}: nepodařilo se načíst. Zkontroluj připojení.',
    refresh: 'Hra byla aktualizována. Obnov prosím stránku.',
    close: 'Zavřít',
  },
  App: {
    newVersion: 'Nová verze je připravena.',
    update: 'Aktualizovat',
    pageTitle: 'Pixel Dungeon Anthology: webové vydání',
    readingSaves: 'Načítání uložených her...',
    loadingImages: 'Načítání obrázků',
    imageProgress: 'Průběh načítání obrázků',
    retry: 'Zkusit znovu',
    slow: 'Trvá to dlouho. Můžeš dál čekat, nebo obnovit stránku.',
    saveFailed: 'Hru se nepodařilo uložit. Pokud teď stránku zavřeš, přijdeš o postup.',
    saveFull:
      'Uložení se nezdařilo: úložiště prohlížeče je plné. Uvolněte místo. Nemažte data tohoto webu, jinak o uložené hry přijdete.',
    close: 'Zavřít',
    pageFailed: 'Stránku se nepodařilo načíst. Zkontroluj připojení a zkus to znovu.',
    newerSave:
      'Tuto uloženou hru zapsala novější verze hry. Obnovte stránku a získejte nejnovější verzi. Uložená hra nebyla změněna. Pokud tuto zprávu vidíte i po obnovení, zkuste to později.',
    refresh: 'Obnovit',
  },
  Failure: {
    openSavesDetail: 'Prohlížeči se nepodařilo otevřít databázi uložených her.',
    saveSlowDetail: 'Ukládání hry trvá příliš dlouho.',
    seeConsole: 'Podrobnosti jsou v konzoli prohlížeče.',
    startFailed: 'Hru se nepodařilo spustit. Obnov prosím stránku.',
    unsupported: 'V tomto prohlížeči hra neběží.',
    unsupportedDetail:
      'Prohlížeči chybí funkce potřebné k ukládání (navigator.locks a IndexedDB). Stává se to, když je prohlížeč příliš starý nebo když se hra otevře z adresy http v místní síti: použij https nebo localhost.',
    tooOldDetail: 'Tento prohlížeč je příliš starý. Aktualizuj ho nebo použij jiný.',
    readSaves: 'Uložené hry se nepodařilo přečíst.',
    openElsewhere: 'Hra už je otevřená na jiné kartě. Zavři ji a stiskni Zkusit znovu.',
    images: 'Obrázky se nepodařilo načíst. Nepomůže-li nový pokus, obnov prosím stránku.',
    imagesDetail: 'Nenačtené obrázky: {count} ({names}).',
    crashed: 'Ve hře se něco pokazilo. Obnov prosím stránku.',
    screen: 'Na obrazovce se něco pokazilo. Obnov prosím stránku.',
    screenStart: 'Obrazovku se nepodařilo spustit.',
    webgl2:
      'Tento prohlížeč neumí otevřít WebGL2, takže kobku nelze vykreslit. Použij novější prohlížeč, nebo v nastavení zapni hardwarovou akceleraci.',
    endRun: 'Při ukončování této výpravy se něco pokazilo. Obnov prosím stránku.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'cs'>;
