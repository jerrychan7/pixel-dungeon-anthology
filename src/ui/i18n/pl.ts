// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'PIJ',
    drop: 'UPUŚĆ',
    throw: 'RZUĆ',
    endTheGame: 'ZAKOŃCZ GRĘ',
    apply: 'UŻYJ',
    equip: 'ZAŁÓŻ',
    unequip: 'ZDEJMIJ',
    shatter: 'ROZBIJ',
    set: 'USTAW',
    return: 'WRÓĆ',
    read: 'CZYTAJ',
    light: 'ZAPAL',
    spectralBlades: 'WIDMOWE OSTRZA',
    moltenEarth: 'PŁYNNA ZIEMIA',
    smokeBomb: 'BOMBA DYMNA',
    heroicLeap: 'HEROICZNY SKOK',
    open: 'OTWÓRZ',
    eat: 'JEDZ',
    mine: 'KOP',
    zap: 'STRZEL',
    merge: 'POŁĄCZ',
    disenchant: 'ODCZARUJ',
    reforge: 'PRZEKUJ',
    plant: 'ZASADŹ',
  },
  About: {
    sourceCode: 'Kod źródłowy tego wydania',
    licenses: 'Licencje',
  },
  Language: {
    loadFailed: 'Nie udało się wczytać: {name}. Wyświetlany jest angielski.',
    retry: 'Ponów',
    retrying: 'Ponawianie…',
    connectionFailed: 'Nie udało się wczytać: {name}. Sprawdź połączenie.',
    refresh: 'Gra została zaktualizowana. Odśwież stronę.',
    close: 'Zamknij',
  },
  App: {
    newVersion: 'Nowa wersja jest gotowa.',
    update: 'Aktualizuj',
    pageTitle: 'Pixel Dungeon Anthology: wersja webowa',
    readingSaves: 'Wczytywanie zapisów...',
    loadingImages: 'Wczytywanie grafik',
    imageProgress: 'Postęp wczytywania grafik',
    retry: 'Ponów',
    slow: 'To trwa długo. Możesz poczekać lub odświeżyć stronę.',
    saveFailed: 'Nie udało się zapisać gry. Jeśli teraz zamkniesz stronę, stracisz postępy.',
    saveFull:
      'Nie udało się zapisać: pamięć przeglądarki jest pełna. Zwolnij trochę miejsca. Nie czyść danych tej strony, bo stracisz zapisane gry.',
    close: 'Zamknij',
    pageFailed: 'Nie udało się wczytać strony. Sprawdź połączenie i spróbuj ponownie.',
    newerSave:
      'Ten zapis utworzyła nowsza wersja gry. Odśwież stronę, aby pobrać najnowszą wersję. Zapis nie został zmieniony. Jeśli po odświeżeniu nadal widzisz ten komunikat, spróbuj ponownie później.',
    refresh: 'Odśwież',
  },
  Failure: {
    openSavesDetail: 'Przeglądarka nie mogła otworzyć bazy zapisów.',
    saveSlowDetail: 'Zapisywanie gry trwa zbyt długo.',
    seeConsole: 'Szczegóły są w konsoli przeglądarki.',
    startFailed: 'Nie udało się uruchomić gry. Odśwież stronę.',
    unsupported: 'Ta przeglądarka nie może uruchomić gry.',
    unsupportedDetail:
      'Przeglądarce brakuje funkcji potrzebnych do zapisu (navigator.locks i IndexedDB). Zdarza się to, gdy przeglądarka jest za stara lub gdy gra jest otwarta z adresu http w sieci lokalnej: użyj https albo localhost.',
    tooOldDetail: 'Ta przeglądarka jest za stara. Zaktualizuj ją lub użyj innej.',
    readSaves: 'Nie udało się odczytać zapisów.',
    openElsewhere: 'Gra jest już otwarta w innej karcie. Zamknij tamtą i naciśnij Ponów.',
    images: 'Nie udało się wczytać grafik. Jeśli ponowienie nie pomaga, odśwież stronę.',
    imagesDetail: 'Grafiki, których nie udało się wczytać: {count} ({names}).',
    crashed: 'W grze coś poszło nie tak. Odśwież stronę.',
    screen: 'Z ekranem coś poszło nie tak. Odśwież stronę.',
    screenStart: 'Nie udało się uruchomić ekranu.',
    webgl2:
      'Ta przeglądarka nie może otworzyć WebGL2, więc nie da się narysować lochów. Użyj nowszej przeglądarki lub włącz akcelerację sprzętową w jej ustawieniach.',
    endRun: 'Coś poszło nie tak przy kończeniu tej gry. Odśwież stronę.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'pl'>;
