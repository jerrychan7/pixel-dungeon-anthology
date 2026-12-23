// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Szkodliwa mikstura!',
    beneficialTitle: 'Dobra mikstura',
    yes: 'Tak, wiem co robię.',
    no: 'Nie, rozmyśliłem się',
    sureDrink: 'Na pewno chcesz to wypić? Takie mikstury zwykle lepiej rzucać we wrogów.',
    sureThrow: 'Na pewno chcesz tym rzucić? Zwykle lepiej to wypić.',
    shatter: 'Fiolka pęka, a {color} ciecz rozlewa się nieszkodliwie',
    unknownName: '{color} mikstura',
    unknownInfo:
      'W tej fiolce wiruje {color} ciecz. Kto wie, co się stanie po jej wypiciu lub rzuceniu?',
    colors: {
      turquoise: 'turkusowa',
      crimson: 'szkarłatna',
      azure: 'lazurowa',
      jade: 'jadeitowa',
      golden: 'złocista',
      magenta: 'purpurowa',
      charcoal: 'węglowoczarna',
      ivory: 'kremowa',
      amber: 'bursztynowa',
      bistre: 'ciemnobrunatna',
      indigo: 'indygowa',
      silver: 'srebrzysta',
    },
  },
  PotionOfExperience: {
    name: 'mikstura doświadczenia',
    desc: 'Doświadczenia z mnóstwa bitew zamknięte w płynie. Ten napój natychmiast podniesie twój poziom doświadczenia.',
  },
  PotionOfFrost: {
    name: 'mikstura mrozu',
    desc: 'W zetknięciu z powietrzem ta substancja paruje, tworząc mroźną chmurę, która zamraża w miejscu każdą istotę, nie pozwalając jej działać ani się ruszać.',
  },
  PotionOfHealing: {
    name: 'mikstura uzdrawiająca',
    desc: 'Eliksir, który natychmiast przywraca pełne zdrowie i leczy zatrucie.',
    apply: 'Twoje rany całkowicie się goją.',
  },
  PotionOfInvisibility: {
    name: 'mikstura niewidzialności',
    desc: 'Po wypiciu tej mikstury na pewien czas stajesz się niewidzialny i wrogowie cię nie widzą. Atak na wroga, a także użycie różdżki lub zwoju na oczach wroga przerywa efekt.',
    apply: 'Twoje ręce stały się niewidzialne!',
  },
  PotionOfLevitation: {
    name: 'mikstura lewitacji',
    desc: 'Po wypiciu tej osobliwej cieczy uniesiesz się w powietrze i bez trudu przepłyniesz nad pułapkami. Płomienie i gazy wypełniają jednak powietrze i nie da się ich ominąć w locie.',
    apply: 'Unosisz się w powietrze!',
  },
  PotionOfLiquidFlame: {
    name: 'mikstura ciekłych płomieni',
    desc: 'Ta fiolka zawiera niestabilną substancję, która po zetknięciu się z powietrzem stanie w płomieniach.',
  },
  PotionOfMight: {
    name: 'mikstura potęgi',
    apply: 'Twoje ciało przenika nowa siła.',
    desc: 'Ta potężna ciecz przepłynie przez twoje mięśnie, trwale zwiększając siłę o jeden punkt, a zdrowie o pięć punktów.',
    status: '+1 siły, +5 PŻ',
  },
  PotionOfMindVision: {
    name: 'mikstura wizji umysłów',
    desc: 'Po wypiciu twój umysł dostroi się do psychicznych śladów odległych istot i wyczujesz żywe stworzenia przez ściany. Mikstura pozwala też widzieć przez pobliskie ściany i drzwi.',
    others: 'W jakiś sposób wyczuwasz umysły innych istot!',
    alone: 'Coś ci mówi, że na tym piętrze nie ma teraz nikogo oprócz ciebie.',
  },
  PotionOfParalyticGas: {
    name: 'mikstura paraliżującego gazu',
    desc: 'W zetknięciu z powietrzem płyn z tej fiolki zmienia się w odrętwiający żółty opar. Kto go wciągnie, zostaje natychmiast sparaliżowany i nie może się ruszać jeszcze przez jakiś czas po rozwianiu chmury. Można nią rzucić w odległych wrogów, by objąć ich działaniem gazu.',
  },
  PotionOfPurity: {
    name: 'mikstura oczyszczenia',
    desc: 'Ten odczynnik szybko neutralizuje wszystkie szkodliwe gazy w swoim zasięgu. Wypity daje chwilową odporność na takie gazy.',
    freshness: 'Czujesz nadzwyczajną świeżość w powietrzu.',
    noSmell: 'Przestajesz czuć jakiekolwiek zapachy!',
  },
  PotionOfStrength: {
    name: 'mikstura siły',
    desc: 'Ta potężna ciecz przepłynie przez twoje mięśnie, trwale zwiększając siłę o jeden punkt.',
    apply: 'Twoje ciało przenika nowa siła.',
    status: '+1 siły',
  },
  PotionOfToxicGas: {
    name: 'mikstura toksycznego gazu',
    desc: 'Po odkorkowaniu lub rozbiciu tego naczynia pod ciśnieniem zawartość wybucha śmiercionośną chmurą zielonego trującego gazu. Zamiast otwierać miksturę ręcznie, możesz cisnąć nią w odległych wrogów.',
  },
} satisfies Translation<typeof en, 'pl'>;
