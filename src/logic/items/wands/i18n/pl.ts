// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Ta cienka, {wood} różdżka jest ciepła w dotyku. Kto wie, co się stanie po jej użyciu?',
    damage: 'Użyta jako broń biała, ta różdżka zadaje średnio {damage} pkt obrażeń na cios.',
    weapon: 'Tej różdżki możesz używać jako broni białej.',
    fizzles: 'różdżka tylko syczy; pewnie chwilowo zabrakło jej ładunków',
    selfTarget: 'Nie możesz celować w siebie',
    identify: 'Znasz już dobrze ten przedmiot: {item}.',
    merged: 'Łączysz dwie swoje różdżki w jedną: {item}',
    selectToMerge: 'Wybierz różdżkę do połączenia',
    prompt: 'Wybierz cel',
    broken: '{item} (do naprawy)',
    unknownName: '{wood} różdżka',
    woods: {
      holly: 'ostrokrzewowa',
      yew: 'cisowa',
      ebony: 'hebanowa',
      cherry: 'wiśniowa',
      teak: 'tekowa',
      rowan: 'jarzębinowa',
      willow: 'wierzbowa',
      mahogany: 'mahoniowa',
      bamboo: 'bambusowa',
      purpleheart: 'amarantowa',
      oak: 'dębowa',
      birch: 'brzozowa',
    },
  },
  WandOfAmok: {
    name: 'różdżka szału',
    nothing: 'nic się nie wydarzyło',
    info: 'Fioletowe światło z tej różdżki sprawia, że cel wpada w szał i atakuje losowe stworzenia w pobliżu.',
  },
  WandOfAvalanche: {
    name: 'różdżka lawiny',
    killed: 'Zabija cię własna różdżka lawiny...',
    info: 'Gdy ładunek tej różdżki trafi w ścianę (lub inną solidną przeszkodę), wywołuje lawinę kamieni, która rani i ogłusza wszystkie istoty w zasięgu.',
  },
  WandOfBlink: {
    name: 'różdżka mgnienia',
    info: 'Ta różdżka pozwala teleportować się w wybranym kierunku. Teleportację blokują stworzenia i nieożywione przeszkody.',
  },
  WandOfDisintegration: {
    name: 'różdżka dezintegracji',
    info: 'Ta różdżka emituje promień niszczycielskiej energii, który przebija wszystkie istoty na swojej drodze. Im więcej celów trafi, tym większe obrażenia zadaje każdemu z nich.',
  },
  WandOfFirebolt: {
    name: 'różdżka ognistego gromu',
    killed: 'Zabija cię własna różdżka ognistego gromu...',
    info: 'Ta różdżka miota wybuchy magicznego ognia. Podpala łatwopalny teren oraz rani i podpala trafione stworzenie.',
  },
  WandOfFlock: {
    baa1: 'Bee!',
    baa2: 'Bee?',
    baa3: 'Bee.',
    baa4: 'Bee...',
    name: 'różdżka stada',
    info: 'Machnięcie tą różdżką przywołuje stado magicznych owiec, które tworzy chwilową przeszkodę nie do przebycia.',
    sheep: 'owca',
    sheepInfo:
      'To magiczna owca. Co w niej takiego magicznego? Nie da się jej zabić. Będzie tu stać, aż magicznie zniknie, cały czas żując z tępym wzrokiem.',
  },
  WandOfLightning: {
    name: 'różdżka burzy',
    killed: 'Zabija cię własna różdżka burzy...',
    info: 'Ta różdżka przywołuje śmiercionośne łuki elektryczności, które ranią kilka stojących blisko siebie istot.',
  },
  WandOfMagicMissile: {
    selectWand: 'Wybierz różdżkę do ulepszenia',
    disenchanted:
      'Odczarowujesz różdżkę magicznego pocisku i jej esencją ulepszasz przedmiot: {item}',
    name: 'różdżka magicznego pocisku',
    killed: 'Zabija cię własna różdżka magicznego pocisku...',
    info: 'Ta różdżka wystrzeliwuje pociski czystej energii magicznej, zadając trafionemu stworzeniu umiarkowane obrażenia.',
  },
  WandOfPoison: {
    name: 'różdżka trucizny',
    nothing: 'nic się nie wydarzyło',
    info: 'Plugawy podmuch z tego poskręcanego kawałka drewna nasyca cel śmiertelnym jadem. Zatrute stworzenie co pewien czas otrzymuje obrażenia, aż efekt minie. Czas działania rośnie wraz z poziomem różdżki.',
  },
  WandOfReach: {
    transported: 'Magiczne przeniesienie do plecaka: {item}',
    name: 'różdżka dalekiego zasięgu',
    info: 'Ta użytkowa różdżka pozwala chwytać przedmioty z daleka i zamieniać się miejscami z wrogami. Wysyłane przez nią fale magicznej siły działają na wszystkie pola po drodze: uruchamiają pułapki, tratują wysoką roślinność, otwierają zamknięte drzwi i zamykają otwarte.',
  },
  WandOfRegrowth: {
    name: 'różdżka odrodzenia',
    nothing: 'nic się nie wydarzyło',
    info: '„Gdy życie ustaje, zawsze zaczyna rosnąć nowe... Odwieczny cykl trwa zawsze!”',
  },
  WandOfSlowness: {
    name: 'różdżka spowolnienia',
    nothing: 'nic się nie wydarzyło',
    info: 'Ta różdżka sprawia, że stworzenie porusza się i atakuje o połowę wolniej, dopóki efekt nie minie.',
  },
  WandOfTeleportation: {
    name: 'różdżka teleportacji',
    teleported: '{name} teleportuje gdzieś cel: {target}',
    nothing: 'nic się nie wydarzyło',
    info: 'Podmuch z tej różdżki teleportuje stworzenie wbrew jego woli w losowe miejsce na bieżącym piętrze.',
  },
} satisfies Translation<typeof en, 'pl'>;
