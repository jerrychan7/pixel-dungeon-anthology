// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'O aplikaci',
    text: 'Kód a grafika: Watabou\nHudba: Cube_Code\n\nInspirací pro tuto hru byla hra Brogue od Briana Walkera. Vyzkoušej ji na Windows, Mac OS nebo Linuxu - je skvělá! ;)\n\nDalší informace najdeš na oficiálním webu:',
    portedFrom: 'Portováno z {game}',
    edition:
      'Toto vydání je Pixel Dungeon nově přepsaný od základu v TypeScriptu, vydaný pod licencí GPLv3. Grafika pochází z Pixel Dungeonu od autora Watabou (GPLv3), sbalená do jednoho obrázku a převedená do WebP.',
    translations:
      'Překlady jsou převzaty ze Shattered Pixel Dungeon, Easier Sprouted PD a Remixed Dungeon, se změnami a doplňky.',
  },
  AmuletScene: {
    amulet: 'Amulet Yendoru',
    text: 'Konečně ho držíš v rukou, Amulet Yendoru. S jeho mocí můžeš ovládnout svět, přinést lidem mír a blahobyt, nebo cokoli jiného. Tak či onak se tvůj život navždy změní a tato hra tady skončí. Nebo můžeš ještě chvíli zůstat obyčejným smrtelníkem.',
    exit: 'Dneska to zabalíme',
    stay: 'Ještě tady nekončím',
  },
  BadgesScene: {
    title: 'Tvé odznaky',
    locked: 'Zamčený odznak',
  },
  ExitButton: {
    back: 'Zpět',
  },
  InterlevelScene: {
    descending: 'Sestupování...',
    ascending: 'Stoupání...',
    loading: 'Načítání...',
    resurrecting: 'Oživování...',
    returning: 'Návrat...',
    falling: 'Pád...',
    fileNotFound: 'Soubor nenalezen. Z nějakého důvodu.',
    error: 'Něco se pokazilo...',
  },
  RankingsScene: {
    title: 'Žebříček',
    noGames: 'Dosud nebyla odehrána žádná hra.',
    total: 'Počet odehraných her: ',
    noInfo: 'Žádné další informace',
    unreadable: 'Žebříček se nepodařilo přečíst.',
  },
  StartScene: {
    selectHero: 'Vyber si hrdinu',
    challenges: 'Výzvy',
    unlock: 'Toto povolání odemkneš, když s jiným povoláním zabiješ 3. bosse',
    load: 'Načíst hru',
    newGame: 'Nová hra',
    erase: 'Smazat rozehranou hru',
    depthLevel: 'Podlaží: {depth}, úroveň: {level}',
    really: 'Opravdu chceš začít novou hru?',
    warning: 'Postup v rozehrané hře bude smazán.',
    yes: 'Ano, začít novou hru',
    no: 'Ne, zpět do hlavní nabídky',
    winTheGame: 'Výzvy odemkneš, když hru vyhraješ s libovolným povoláním.',
    damagedSave:
      'Uloženou hru tohoto povolání nelze přečíst. Při zahájení nové hry se uchová její kopie.',
  },
  SurfaceScene: {
    pet: 'Mazlíček',
    gameOver: 'Konec hry',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Hra',
    rankings: 'Žebříček',
    badges: 'Odznaky',
    about: 'O aplikaci',
    settings: 'Nastavení',
    exit: 'Ukončit hru',
    stay: 'Zůstat',
    leaveAnyway: 'Přesto odejít',
  },
} satisfies Translation<typeof en, 'cs'>;
