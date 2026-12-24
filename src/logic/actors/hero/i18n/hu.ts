// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'a hős',
    levelUp: 'Szintet léptél!',
    catchFire: 'Meggyulladtál!',
    paralysed: 'Lebénultál!',
    poisoned: 'Megmérgeztek!',
    ooze: 'A maró váladék a húsodat emészti. Mosd le!',
    cantMove: 'Nem tudsz mozogni!',
    weakened: 'Gyengébbnek érzed magad!',
    blinded: 'Elvakítottak!',
    furious: 'Őrjöngésbe kezdtél!',
    furiousStatus: 'őrjöngő',
    charmed: 'Elbájoltak!',
    crippled: 'Lerokkantál!',
    bleeding: 'Vérzel!',
    spinning: 'Minden forog körülötted!',
    leave: 'A Pixel Dungeonből nem lehet csak úgy kisétálni.',
    somethingElse: 'Más is van itt.',
    lockedChest: 'A láda zárva van, és nincs hozzá kulcsod.',
    lockedDoor: 'Nincs hozzá kulcsod.',
    noticed: 'Észrevettél valamit.',
    search: 'keresés',
    newLevel:
      '{level}. szintű lettél! Most egészségesebb és összeszedettebb vagy. Könnyebben eltalálod az ellenfeleidet, és könnyebben kitérsz a támadásaik elől.',
    youNowHave: 'Mostantól nálad van: {item}',
  },
  WndResurrect: {
    message: 'Meghaltál, de kaptál még egy esélyt, hogy legyőzd ezt a kazamatát. Élsz vele?',
    yes: 'Igen, harcolni fogok!',
    no: 'Nem, feladom.',
  },
  HeroClass: {
    warrior: 'harcos',
    warriorPerk1: 'A Harcosok 11 Erő ponttal kezdenek.',
    warriorPerk2:
      'A Harcosok egy egyedi rövidkarddal kezdenek. Ezt a kardot később „átkovácsolhatják”, hogy egy másik közelharci fegyvert fejlesszenek vele.',
    warriorPerk3: 'A Harcosok kevésbé profik a dobófegyverek használatában.',
    warriorPerk4: 'Akármilyen darabka élelem visszatölt némi életet, amikor megeszed.',
    warriorPerk5: 'Az erőitalok a kezdetektől azonosítva vannak.',
    mage: 'mágus',
    magePerk1:
      'A Mágusok egyedi varázslövedék pálcájával kezdenek. Ezt a pálcát később „varázstalaníthatják”, hogy egy másikat fejlesszenek vele.',
    magePerk2: 'A Mágusok gyorsabban töltik vissza a pálcáikat.',
    magePerk3:
      'Bármilyen étel elfogyasztásakor 1 töltet töltődik vissza minden nálad levő pálcánál.',
    magePerk4: 'A Mágusok a pálcákat közelharci fegyverként is tudják használni.',
    magePerk5: 'Az azonosítótekercsek a kezdetektől azonosítva vannak.',
    rogue: 'zsivány',
    roguePerk1: 'A Zsiványok egy +1-es árnyak gyűrűjével kezdenek.',
    roguePerk2: 'A Zsiványok felvételkor azonosítják a gyűrű típusát.',
    roguePerk3:
      'A Zsiványok jól bánnak a könnyű páncélokkal, és ilyet viselve ügyesebben térnek ki.',
    roguePerk4: 'A Zsiványok gyakorlottan fedezik fel a rejtett ajtókat és csapdákat.',
    roguePerk5: 'A Zsiványok tovább bírják élelem nélkül.',
    roguePerk6: 'A varázstérképtekercsek a kezdetektől azonosítva vannak.',
    huntress: 'vadásznő',
    huntressPerk1: 'A Vadásznő 15 Életerő ponttal kezd.',
    huntressPerk2: 'A Vadásznő egy egyedi, fejleszthető bumeránggal kezd.',
    huntressPerk3:
      'A Vadásznő jól bánik a dobófegyverekkel, és ezek használatakor sebzésbónuszt kap a szükségesnél nagyobb Erőért.',
    huntressPerk4: 'A Vadásznő több Életerő pontot kap a harmatcseppekből.',
    huntressPerk5:
      'A Vadásznő akkor is érzékeli a szomszédos szörnyeket, ha azokat akadályok takarják el.',
  },
  HeroSubClass: {
    gladiator: 'gladiátor',
    gladiatorDesc:
      'Minden sikeres találat egy közelharci fegyverrel lehetővé teszi a _Gladiátornak_, hogy sorozatos kombót kezdjen, amelyben minden egymást követő ütés nagyobbat sebez az előzőnél.',
    berserker: 'vérengző',
    berserkerDesc:
      'Minél több ellenség veszi körül a _Vérengzőt_, annál gyorsabban támad. Súlyosan megsebesülve a _Vérengző_ vad őrjöngésbe esik, ami jelentősen megnöveli a sebzését.',
    warlock: 'boszorkánymester',
    warlockDesc:
      'Ha a _Boszorkánymester_ megöl egy ellenséget, elnyeli a lelkét. Ez begyógyítja a sebeit és csillapítja az éhségét.',
    battlemage: 'harci mágus',
    battlemageDesc:
      'Ha a _Harci mágus_ pálcával a kezében harcol, a pálca pillanatnyi töltetszámától függő többletsebzést okoz. Minden sikeres találat 1 töltetet ad vissza a pálcának.',
    assassin: 'orgyilkos',
    assassinDesc: 'Meglepetésszerű támadáskor az _Orgyilkos_ többletsebzést okoz a célpontjának.',
    freerunner: 'szerfutó',
    freerunnerDesc:
      'A _Szerfutó_ majdnem kétszer olyan gyorsan mozog, mint a legtöbb szörny. Futás közben sokkal nehezebb eltalálni. Ehhez azonban nem lehet túlterhelve, és nem éhezhet.',
    sniper: 'orvlövész',
    sniperDesc:
      'Az _Orvlövészek_ képesek észrevenni az ellenfél páncéljának gyenge pontjait, így dobófegyverrel gyakorlatilag figyelmen kívül hagyják a páncélt.',
    warden: 'vadőr',
    wardenDesc:
      'A természet erőivel való szoros kapcsolatuk képessé teszi a _Vadőröket_ arra, hogy harmatcseppeket és magokat gyűjtsenek a növényekből. A magas fű letaposása ráadásul ideiglenes páncélbónuszt ad nekik.',
  },
  Backpack: {
    name: 'hátizsák',
  },
} satisfies Translation<typeof en, 'hu'>;
