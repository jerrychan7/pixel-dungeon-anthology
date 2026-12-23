// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Nie można czytać zwoju, gdy nic nie widać',
    unknownName: 'zwój "{rune}"',
    unknownInfo:
      'Ten pergamin pokrywa nieczytelne pismo, a w tytule widnieje runa {rune}. Kto wie, co się stanie po odczytaniu go na głos?',
  },
  InventoryScroll: {
    warning: 'Na pewno przerwać użycie zwoju? I tak zostanie zużyty.',
    yes: 'Tak, na pewno',
    no: 'Nie, rozmyśliłem się',
    title: 'Wybierz przedmiot',
  },
  ScrollOfChallenge: {
    name: 'Zwój Wyzwania',
    roar: 'Zwój wydaje wyzywający ryk, który niesie się echem po lochach!',
    info: 'Odczytany na głos zwój wydaje wyzywający ryk, który budzi wszystkie potwory i zdradza im położenie czytającego.',
  },
  ScrollOfEnchantment: {
    glows: '{item}: świeci w ciemności',
    name: 'zwój zaklinania',
    title: 'Wybierz przedmiot do zaklęcia',
    info: 'Ten zwój potrafi nasycić broń lub zbroję losowym zaklęciem, dając jej specjalną moc.',
  },
  ScrollOfIdentify: {
    name: 'zwój identyfikacji',
    title: 'Wybierz przedmiot do zidentyfikowania',
    itIs: 'To {item}',
    info: 'Na zawsze ujawnia wszystkie sekrety jednego przedmiotu.',
  },
  ScrollOfLullaby: {
    name: 'zwój kołysanki',
    melody: 'Zwój rozbrzmiewa kojącą melodią.',
    one: 'Zwój rozbrzmiewa kojącą melodią, a {name} zasypia!',
    many: 'Zwój rozbrzmiewa kojącą melodią i potwory zasypiają!',
    info: 'Kojąca melodia pogrąży w głębokim śnie wszystkie istoty w polu widzenia, dając ci szansę na ucieczkę lub atak z zaskoczenia.',
  },
  ScrollOfMagicMapping: {
    layout: 'Znasz już układ piętra.',
    name: 'zwój magicznej mapy',
    info: 'Po przeczytaniu zwoju klarowny obraz zostanie wpojony do twojego umysłu. Dzięki niemu poznasz dokładny rozkład poziomu i wszystkie jego sekrety. Lokalizacja przedmiotów i potworów pozostanie nieznana.',
  },
  ScrollOfMirrorImage: {
    name: 'zwój lustrzanego odbicia',
    info: 'Zaklęcie z tego zwoju tworzy iluzoryczne sobowtóry czytającego, które będą ścigać jego wrogów.',
  },
  ScrollOfPsionicBlast: {
    name: 'Zwój Wybuchu Psionicznego',
    info: 'Ten zwój zawiera niszczycielską energię, którą można psionicznie skierować, by zadać ogromne obrażenia wszystkim istotom w polu widzenia. Towarzyszący temu błysk światła na chwilę oślepi wszystkich w zasięgu, także czytającego.',
  },
  ScrollOfRecharging: {
    name: 'zwój naładowania',
    nothing: 'przez twój plecak przepływa fala energii, ale nic się nie dzieje',
    info: 'Surowa moc magiczna zaklęta w tym pergaminie po uwolnieniu naładuje do pełna wszystkie różdżki czytającego.',
    charged: {
      one: 'przez twój plecak przepływa fala energii i ładuje twoją różdżkę',
      other: 'przez twój plecak przepływa fala energii i ładuje twoje różdżki',
      few: 'przez twój plecak przepływa fala energii i ładuje twoje różdżki',
      many: 'przez twój plecak przepływa fala energii i ładuje twoje różdżki',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: 'Twój plecak rozbłyska oczyszczającym światłem i wroga energia się rozprasza.',
    notCleansed: 'Twój plecak rozbłyska oczyszczającym światłem, ale nic się nie dzieje.',
    name: 'zwój zdjęcia klątwy',
    info: 'Zaklęcie z tego zwoju natychmiast usuwa z broni, zbroi, pierścieni i noszonych przedmiotów czytającego wszelkie złe uroki, które mogłyby uniemożliwiać ich zdjęcie.',
  },
  ScrollOfTeleportation: {
    teleported: 'W mgnieniu oka przenosisz się w inne miejsce piętra.',
    noTeleport: 'Silna magiczna aura tego miejsca nie pozwala się teleportować!',
    name: 'zwój teleportacji',
    info: 'Zaklęcie z tego pergaminu natychmiast przenosi czytającego w losowe miejsce na piętrze lochu. Można tak uciec z groźnej sytuacji, lecz pechowiec może trafić w jeszcze gorsze miejsce.',
  },
  ScrollOfTerror: {
    name: 'zwój grozy',
    flash: 'Zwój rozbłyska jaskrawym czerwonym światłem',
    one: 'Zwój rozbłyska jaskrawym czerwonym światłem, a {name} ucieka!',
    many: 'Zwój rozbłyska jaskrawym czerwonym światłem i potwory uciekają!',
    info: 'Błysk czerwonego światła napełni grozą wszystkie istoty w polu widzenia, a one rzucą się do ucieczki. Atak na uciekającego wroga przerywa efekt.',
  },
  ScrollOfUpgrade: {
    looksBetter: '{item}: teraz wygląda zdecydowanie lepiej',
    name: 'zwój ulepszenia',
    title: 'Wybierz przedmiot do ulepszenia',
    info: 'Ten zwój ulepsza jeden przedmiot, poprawiając jego jakość. Różdżka zyska moc i ładunki; broń będzie zadawać więcej obrażeń lub częściej trafiać; zbroja odbije więcej ciosów; działanie pierścienia się nasili. Broń i zbroja będą też wymagać mniej siły, a wszelkie klątwy z przedmiotu zostaną zdjęte.',
  },
  ScrollOfWipeOut: {
    blinded: 'Nie można czytać zwoju, gdy nic nie widać',
    name: 'zwój zagłady',
    info: 'Odczytaj ten zwój, by uwolnić gniew duchów lochów i zabić wszystko na bieżącym piętrze. No, prawie wszystko. Niektóre z potężniejszych istot mogą ocaleć.',
  },
} satisfies Translation<typeof en, 'pl'>;
