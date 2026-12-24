// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'bohater',
    levelUp: 'Kolejny poziom!',
    catchFire: 'Zajmujesz się ogniem!',
    paralysed: 'Masz paraliż!',
    poisoned: 'Masz zatrucie!',
    ooze: 'Żrący szlam wżera się w twoje ciało. Zmyj go!',
    cantMove: 'Nie możesz się ruszać!',
    weakened: 'Czujesz osłabienie!',
    blinded: 'Tracisz wzrok!',
    furious: 'Wpadasz w furię!',
    furiousStatus: 'furia',
    charmed: 'Ulegasz urokowi!',
    crippled: 'Okaleczenie spowalnia twoje ruchy!',
    bleeding: 'Krwawisz!',
    spinning: 'Wszystko wokół wiruje w szaleńczym pędzie!',
    leave: 'Z Pixel Dungeon nie wychodzi się ot tak.',
    somethingElse: 'Tu coś jeszcze jest',
    lockedChest: 'Ta skrzynia jest zamknięta, a nie masz pasującego klucza',
    lockedDoor: 'Nie masz odpowiedniego klucza.',
    noticed: 'Coś zauważasz',
    search: 'szukanie',
    newLevel:
      'Witaj na poziomie {level}! Masz teraz więcej zdrowia i większe skupienie. Łatwiej ci trafiać wrogów i unikać ich ataków.',
    youNowHave: 'Zdobyto: {item}',
  },
  WndResurrect: {
    message:
      'Śmierć cię dopadła, ale dostajesz drugą szansę, by pokonać ten loch. Skorzystasz z niej?',
    yes: 'Tak, będę walczyć!',
    no: 'Nie, poddaję się',
  },
  HeroClass: {
    warrior: 'wojownik',
    warriorPerk1: 'Wojownicy zaczynają z 11 punktami siły.',
    warriorPerk2:
      'Wojownicy zaczynają z wyjątkowym krótkim mieczem. Można go później „przekuć”, aby ulepszyć inną broń białą.',
    warriorPerk3: 'Wojownicy gorzej radzą sobie z bronią miotaną.',
    warriorPerk4: 'Każdy zjedzony posiłek przywraca trochę zdrowia.',
    warriorPerk5: 'Mikstury siły są zidentyfikowane od początku.',
    mage: 'mag',
    magePerk1:
      'Magowie zaczynają z wyjątkową różdżką magicznego pocisku. Można ją później „odczarować”, aby ulepszyć inną różdżkę.',
    magePerk2: 'Magowie ładują swoje różdżki szybciej.',
    magePerk3: 'Każdy zjedzony posiłek przywraca 1 ładunek wszystkim różdżkom w ekwipunku.',
    magePerk4: 'Magowie mogą używać różdżek jako broni białej.',
    magePerk5: 'Zwoje identyfikacji są zidentyfikowane od początku.',
    rogue: 'łotrzyk',
    roguePerk1: 'Łotrzykowie zaczynają z pierścieniem cieni +1.',
    roguePerk2: 'Łotrzykowie identyfikują rodzaj pierścienia w chwili jego założenia.',
    roguePerk3: 'Łotrzykowie świetnie radzą sobie w lekkim pancerzu i lepiej w nim unikają ciosów.',
    roguePerk4: 'Łotrzykowie mają talent do wykrywania ukrytych drzwi i pułapek.',
    roguePerk5: 'Łotrzykowie mogą dłużej obyć się bez jedzenia.',
    roguePerk6: 'Zwoje magicznej mapy są zidentyfikowane od początku.',
    huntress: 'łowczyni',
    huntressPerk1: 'Łowczynie zaczynają z 15 punktami zdrowia.',
    huntressPerk2: 'Łowczynie zaczynają z wyjątkowym bumerangiem, który można ulepszać.',
    huntressPerk3:
      'Łowczynie świetnie władają bronią miotaną i przy jej użyciu dostają premię do obrażeń za nadmiar siły.',
    huntressPerk4: 'Łowczynie zyskują więcej zdrowia z kropel rosy.',
    huntressPerk5: 'Łowczynie wyczuwają pobliskie potwory, nawet ukryte za przeszkodami.',
  },
  HeroSubClass: {
    gladiator: 'gladiator',
    gladiatorDesc:
      'Udany atak bronią białą pozwala postaci _Gladiator_ rozpocząć serię, w której każdy kolejny udany cios zadaje więcej obrażeń.',
    berserker: 'berserk',
    berserkerDesc:
      'Im więcej wrogów otacza _Berserka_, tym szybciej atakuje. Po odniesieniu ciężkich ran _Berserk_ wpada w dziką furię, która znacznie zwiększa zadawane obrażenia.',
    warlock: 'czarnoksiężnik',
    warlockDesc:
      'Po zabiciu wroga _Czarnoksiężnik_ pochłania jego duszę. To leczy rany i zaspokaja głód.',
    battlemage: 'mag bojowy',
    battlemageDesc:
      'Walcząc z różdżką w dłoni, _Mag bojowy_ zadaje dodatkowe obrażenia zależne od bieżącej liczby ładunków. Każdy udany cios przywraca tej różdżce 1 ładunek.',
    assassin: 'skrytobójca',
    assassinDesc: 'Atakując z zaskoczenia, _Skrytobójca_ zadaje celowi dodatkowe obrażenia.',
    freerunner: 'sprinter',
    freerunnerDesc:
      '_Sprinter_ porusza się prawie dwa razy szybciej niż większość potworów. W biegu znacznie trudniej go trafić. Warunkiem jest brak nadmiernego obciążenia i wygłodzenia.',
    sniper: 'strzelczyni',
    sniperDesc:
      '_Strzelczynie_ potrafią wypatrzyć słabe punkty w pancerzu wroga i przy użyciu broni miotanej skutecznie go ignorują.',
    warden: 'strażniczka',
    wardenDesc:
      'Silna więź z siłami natury pozwala postaci _Strażniczka_ zbierać z roślin krople rosy i nasiona. Ponadto tratowanie wysokiej trawy daje jej chwilową premię do pancerza.',
  },
  Backpack: {
    name: 'plecak',
  },
} satisfies Translation<typeof en, 'pl'>;
