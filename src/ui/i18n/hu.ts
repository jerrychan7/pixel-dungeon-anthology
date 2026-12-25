// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'ISZIK',
    drop: 'LERAK',
    throw: 'ELDOB',
    endTheGame: 'BEFEJEZEM A JÁTÉKOT',
    apply: 'HASZNÁL',
    equip: 'VISEL',
    unequip: 'LEVESZ',
    shatter: 'ELTÖR',
    set: 'JELÖL',
    return: 'VISSZATÉR',
    read: 'ELOLVAS',
    light: 'MEGGYÚJT',
    spectralBlades: 'KÍSÉRTETPENGÉK',
    moltenEarth: 'OLVADT FÖLD',
    smokeBomb: 'FÜSTBOMBA',
    heroicLeap: 'HŐSI UGRÁS',
    open: 'KINYIT',
    eat: 'ESZIK',
    mine: 'BÁNYÁSZÁS',
    zap: 'LŐ',
    merge: 'EGYESÍTÉS',
    disenchant: 'VARÁZSTALANÍTÁS',
    reforge: 'ÁTKOVÁCSOL',
    plant: 'ELÜLTET',
  },
  About: {
    sourceCode: 'E kiadás forráskódja',
    licenses: 'Licencek',
  },
  Language: {
    loadFailed: 'Nem sikerült betölteni: {name}. Angolul jelenik meg.',
    retry: 'Újra',
    retrying: 'Újrapróbálás…',
    connectionFailed: 'Nem sikerült betölteni: {name}. Ellenőrizd a kapcsolatot.',
    refresh: 'A játék frissült. Kérlek, töltsd újra az oldalt.',
    close: 'Bezárás',
  },
  App: {
    newVersion: 'Elkészült az új verzió.',
    update: 'Frissítés',
    pageTitle: 'Pixel Dungeon Anthology: Web Edition',
    readingSaves: 'Mentett játékok olvasása...',
    loadingImages: 'Képek betöltése',
    imageProgress: 'Képbetöltés állapota',
    retry: 'Újra',
    slow: 'Ez sokáig tart. Várhatsz még, vagy újratöltheted az oldalt.',
    saveFailed:
      'A játékot nem sikerült elmenteni. Ha most bezárod az oldalt, elveszik az előrehaladásod.',
    saveFull:
      'A mentés nem sikerült: megtelt a böngésző tárhelye. Szabadíts fel helyet. Ne töröld a webhely adatait, mert elvesznek a mentéseid.',
    close: 'Bezárás',
    pageFailed: 'Az oldalt nem sikerült betölteni. Ellenőrizd a kapcsolatot, és próbáld újra.',
    newerSave:
      'Ezt a mentést a játék egy újabb verziója írta. Frissítsd az oldalt a legújabb verzióhoz. A mentésed nem változott. Ha frissítés után is ezt látod, próbáld újra később.',
    refresh: 'Frissítés',
  },
  Failure: {
    openSavesDetail: 'A böngésző nem tudta megnyitni a mentések adatbázisát.',
    saveSlowDetail: 'A játék mentése túl sokáig tart.',
    seeConsole: 'A részletek a böngésző konzoljában találhatók.',
    startFailed: 'A játékot nem sikerült elindítani. Kérlek, töltsd újra az oldalt.',
    unsupported: 'Ez a böngésző nem tudja futtatni a játékot.',
    unsupportedDetail:
      'A böngészőből hiányoznak a mentéshez szükséges funkciók (navigator.locks és IndexedDB). Ez akkor fordul elő, ha a böngésző túl régi, vagy ha a játékot helyi hálózaton, http-címről nyitod meg: használj https-t vagy localhostot.',
    tooOldDetail: 'Ez a böngésző túl régi. Kérlek, frissítsd, vagy használj másikat.',
    readSaves: 'A mentett játékokat nem sikerült beolvasni.',
    openElsewhere:
      'A játék már meg van nyitva egy másik lapon. Zárd be azt, majd nyomd meg az Újra gombot.',
    images:
      'A képeket nem sikerült betölteni. Ha az újrapróbálás nem segít, töltsd újra az oldalt.',
    imagesDetail: 'Be nem töltött képek száma: {count} ({names}).',
    crashed: 'Hiba történt a játékban. Kérlek, töltsd újra az oldalt.',
    screen: 'Hiba történt a képernyőn. Kérlek, töltsd újra az oldalt.',
    screenStart: 'A képernyőt nem sikerült elindítani.',
    webgl2:
      'Ez a böngésző nem tudja megnyitni a WebGL2-t, ezért a kazamata nem rajzolható ki. Használj újabb böngészőt, vagy kapcsold be a hardveres gyorsítást a böngésző beállításaiban.',
    endRun: 'Hiba történt a játékmenet lezárásakor. Kérlek, töltsd újra az oldalt.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'hu'>;
