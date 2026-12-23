// 俄语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 pl.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Co ty tu robisz?!',
    tip1: 'Nie przeceniaj swoich sił, używaj broni i pancerza, którym dasz radę.',
    tip2: 'Nie wszystkie drzwi w lochach widać na pierwszy rzut oka. Jeśli nie masz dokąd iść, poszukaj ukrytych drzwi.',
    tip3: 'Pamiętaj, że zwiększanie siły to nie jedyna droga do lepszego wyposażenia. Możesz też obniżyć jego wymaganą siłę zwojami ulepszenia.',
    tip4: 'Złoto możesz wydawać w sklepach na głębszych piętrach lochów. Pierwszy jest na 6. piętrze.',
    tip5: 'Strzeż się Szlamu!',
    tip6: 'Pixel-Mart - wszystko, czego trzeba do udanej przygody!',
    tip7: 'Zidentyfikuj swoje mikstury i zwoje jak najszybciej. Nie odkładaj tego na chwilę, gdy będą naprawdę potrzebne.',
    tip8: 'Głód nie boli, ale wygłodzenie już tak.',
    tip9: 'Atak z zaskoczenia ma większą szansę trafić. Możesz na przykład zaczaić się na wroga za zamkniętymi drzwiami, gdy wiesz, że nadchodzi.',
    tip10: 'Nie wypuszczajcie Tengu!',
    tip11: 'Pixel-Mart. Wydawaj pieniądze. Żyj dłużej.',
    tip12: 'Gdy atakuje cię kilka potworów naraz, spróbuj wycofać się za drzwi.',
    tip13: 'Jeśli płoniesz, a lewitujesz, nie ugasisz ognia w wodzie.',
    tip14: 'Nie ma sensu mieć więcej niż jeden ankh naraz, bo przy wskrzeszeniu je stracisz.',
    tip15: 'UWAGA! Ciężkie maszyny mogą spowodować obrażenia, utratę kończyn lub śmierć!',
    tip16: 'Pixel-Mart. Bezpieczniejsze życie w lochach.',
    tip17: 'Ulepszając zaklętą broń, ryzykujesz zniszczenie zaklęcia.',
    tip18:
      'Broń i zbroje niszczeją szybciej niż różdżki i pierścienie, ale jest więcej sposobów, by je naprawić.',
    tip19: 'Jedyny sposób na zdobycie zwoju zagłady to otrzymać go w darze od duchów lochów.',
    tip20: 'W obecności Jego Wysokości broń jest zakazana!',
    tip21: 'Pixel-Mart. Specjalne oferty dla łowców demonów.',
    burn: 'Gdy próbujesz przeczytać tabliczkę, ta staje w zielonkawych płomieniach.',
  },
  Chasm: {
    title: 'Przepaść',
    yes: 'Tak, wiem co robię.',
    no: 'Nie, zmieniłem zdanie.',
    jump: 'Na pewno chcesz skoczyć w przepaść? To może się skończyć śmiercią.',
    onDeath: 'Śmiertelny upadek...',
  },
  AlchemyPot: {
    selectSeed: 'Wybierz nasiono do wrzucenia',
  },
} satisfies Translation<typeof en, 'pl'>;
