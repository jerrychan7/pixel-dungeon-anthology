// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Hero.name': ['shattered', 'actors.hero.hero.name'],
  'Hero.levelUp': ['shattered', 'actors.hero.hero.level_up'],
  'Hero.catchFire': ['shattered', 'actors.buffs.burning.heromsg'],
  'Hero.paralysed': ['shattered', 'actors.buffs.paralysis.heromsg'],
  'Hero.poisoned': ['shattered', 'actors.buffs.poison.heromsg'],
  'Hero.ooze': { own: '自译，未经母语者审校' },
  'Hero.cantMove': ['shattered', 'actors.buffs.roots.heromsg'],
  'Hero.weakened': ['shattered', 'actors.buffs.weakness.heromsg'],
  'Hero.blinded': ['shattered', 'actors.buffs.blindness.heromsg'],
  'Hero.furious': ['shattered', 'actors.buffs.fury.heromsg'],
  'Hero.furiousStatus': ['shattered', 'actors.buffs.fury.name'],
  'Hero.charmed': ['shattered', 'actors.buffs.charm.heromsg'],
  'Hero.crippled': ['shattered', 'actors.buffs.cripple.heromsg'],
  'Hero.bleeding': ['shattered', 'actors.buffs.bleeding.heromsg'],
  'Hero.spinning': ['remixed', 'Hero_StaVertigo'],
  'Hero.leave': { own: '自译，未经母语者审校' },
  'Hero.somethingElse': ['remixed', 'Hero_SomethingElse'],
  'Hero.lockedChest': ['remixed', 'Hero_LockedChest'],
  'Hero.lockedDoor': ['shattered', 'actors.hero.hero.locked_door'],
  'Hero.noticed': ['shattered', 'actors.hero.hero.noticed_smth'],
  'Hero.search': ['shattered', 'actors.hero.hero.search'],
  'Hero.newLevel': {
    from: ['remixed', 'Hero_NewLevel'],
    edits: [
      [
        '%d. szintű lettél! Most már egészségesebbnek és koncentráltabbnak érzed magad. Könnyebb eltalálnod az ellenfeleket, és kitérni a támadásaik elől.',
        '{level}. szintű lettél! Most egészségesebb és összeszedettebb vagy. Könnyebben eltalálod az ellenfeleidet, és könnyebben kitérsz a támadásaik elől.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Hero.youNowHave': {
    from: ['remixed', 'Hero_YouNowHave'],
    edits: [['Felvetted a %s-t!', 'Mostantól nálad van: {item}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WndResurrect.message': { own: '自译，未经母语者审校' },
  'WndResurrect.yes': ['remixed', 'WndResurrect_Yes'],
  'WndResurrect.no': ['remixed', 'WndResurrect_No'],
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': ['remixed', 'HeroClass_WarPerks_0'],
  'HeroClass.warriorPerk2': {
    from: ['remixed', 'HeroClass_WarPerks_1'],
    edits: [
      [
        'A Harcosok egy egyedi rövid karddal kezdenek. Ezt a kardot "újra kovácsolhatják" hogy más közelharci fegyvert fejlesszenek vele.',
        'A Harcosok egy egyedi rövidkarddal kezdenek. Ezt a kardot később „átkovácsolhatják”, hogy egy másik közelharci fegyvert fejlesszenek vele.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.warriorPerk3': {
    from: ['remixed', 'HeroClass_WarPerks_2'],
    edits: [
      [
        'A Harcosok kevésbé profik a távolsági fegyverek használatában.',
        'A Harcosok kevésbé profik a dobófegyverek használatában.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.warriorPerk4': {
    from: ['remixed', 'HeroClass_WarPerks_3'],
    edits: [
      [
        'Akármilyen darabka élelem visszatölt némi életet amikor megeszed.',
        'Akármilyen darabka élelem visszatölt némi életet, amikor megeszed.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.warriorPerk5': {
    from: ['remixed', 'HeroClass_WarPerks_4'],
    edits: [
      ['Az Erő Főzete már a kezdetekkor ismert', 'Az erőitalok a kezdetektől azonosítva vannak.'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [
      [
        'A Mágus az egyedi Mágikus Lövedék Pálcájával kezd. Ezt később szét lehet szedni hogy vele egy másik pálcát fejlesszünk.',
        'A Mágusok egyedi varázslövedék pálcájával kezdenek. Ezt a pálcát később „varázstalaníthatják”, hogy egy másikat fejlesszenek vele.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.magePerk2': ['remixed', 'HeroClass_MagPerks_1'],
  'HeroClass.magePerk3': ['remixed', 'HeroClass_MagPerks_2'],
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [
      [
        'A Mágusok a pálcákat közelharci fegyverként is tudják használni',
        'A Mágusok a pálcákat közelharci fegyverként is tudják használni.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [
      [
        'Az Azonosítás Tekercse már a kezdetekkor ismert.',
        'Az azonosítótekercsek a kezdetektől azonosítva vannak.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [
      [
        'A Zsiványok az Árnyék Gyűrűjével +1 kezdenek.',
        'A Zsiványok egy +1-es árnyak gyűrűjével kezdenek.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.roguePerk2': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk3': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk4': ['remixed', 'HeroClass_RogPerks_3'],
  'HeroClass.roguePerk5': ['remixed', 'HeroClass_RogPerks_4'],
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [
      [
        'A Mágikus Térképészet Tekercse már a kezdetekkor ismert.',
        'A varázstérképtekercsek a kezdetektől azonosítva vannak.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': ['remixed', 'HeroClass_HunPerks_0'],
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [
      [
        'A Vadásznő egy egyedi fejleszthető Boomeránggal kezd.',
        'A Vadásznő egy egyedi, fejleszthető bumeránggal kezd.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.huntressPerk3': {
    from: ['remixed', 'HeroClass_HunPerks_2'],
    edits: [
      [
        'A Vadásznő gyakorlottan bánik a lőfegyverekkel és bónusz sebzést okoz velük ha a követelményüket meghaladó Erő ponttal rendelkezik.',
        'A Vadásznő jól bánik a dobófegyverekkel, és ezek használatakor sebzésbónuszt kap a szükségesnél nagyobb Erőért.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.huntressPerk4': ['remixed', 'HeroClass_HunPerks_3'],
  'HeroClass.huntressPerk5': {
    from: ['remixed', 'HeroClass_HunPerks_4'],
    edits: [
      [
        'A Vadásznő érzékeli a közeli szörnyeket, még akkor is ha azok a fal mögött vannak.',
        'A Vadásznő akkor is érzékeli a szomszédos szörnyeket, ha azokat akadályok takarják el.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    from: ['remixed', 'HeroSubClass_DescGlad'],
    edits: [
      [
        'Minden sikeres találat egy közelharci fegyverrel lehetővé teszi a _Gladiátornak_ hogy sorozatos kombót kezdjen, amelyben minden egymást követő ütés nagyobbat sebez az előzőnél.',
        'Minden sikeres találat egy közelharci fegyverrel lehetővé teszi a _Gladiátornak_, hogy sorozatos kombót kezdjen, amelyben minden egymást követő ütés nagyobbat sebez az előzőnél.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroSubClass.berserker': ['shattered', 'actors.hero.herosubclass.berserker'],
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [
      [
        'Ha súlyosan megsebesül a _Dühödt Harcos_ belép a vad őrület állapotába amitől jelentősen megnövekszik a sebzése.',
        'Súlyosan megsebesülve a _Vérengző_ vad őrjöngésbe esik, ami jelentősen megnöveli a sebzését.',
      ],
      [
        'Súlyosan',
        'Minél több ellenség veszi körül a _Vérengzőt_, annál gyorsabban támad. Súlyosan',
      ],
    ],
    reason: '对照英文改正，未经母语者审校；1.9.2a 在前面加了一句，这一句自译，未经母语者审校',
  },
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': {
    from: ['remixed', 'HeroSubClass_DescWarL'],
    edits: [
      [
        'Minden megölt ellenség után a _Boszorkánymester_ elnyeli az áldozata lelkét. A lélek begyógyítja a sebeit és enyhíti az éhségét is.',
        'Ha a _Boszorkánymester_ megöl egy ellenséget, elnyeli a lelkét. Ez begyógyítja a sebeit és csillapítja az éhségét.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': {
    from: ['remixed', 'HeroSubClass_DescBatM'],
    edits: [
      [
        'Pálcát használva a _Csatamágus_ több sebzésre képes ami nagyban függ a pálcában levő töltetek számától. Minden sikeres találat esetén visszatölt 1 töltetet a pálcába.',
        'Ha a _Harci mágus_ pálcával a kezében harcol, a pálca pillanatnyi töltetszámától függő többletsebzést okoz. Minden sikeres találat 1 töltetet ad vissza a pálcának.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': {
    from: ['remixed', 'HeroSubClass_DescAssa'],
    edits: [
      [
        'Amikor meglepetés szerűen támad a _Bérgyilkos_ extra sebzést okoz az ellenfelének.',
        'Meglepetésszerű támadáskor az _Orgyilkos_ többletsebzést okoz a célpontjának.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': {
    from: ['remixed', 'HeroSubClass_DescFreR'],
    edits: [
      [
        'A _Szabadúszó_ majdnem kétszer olyan gyorsan mozog, mint a legtöbb szörnyeteg. Amikor szalad, a Szabadúszót sokkal nehezebb eltalálni. Azonban ehhez tehermentesnek kell lennie és nem szabad éheznie.',
        'A _Szerfutó_ majdnem kétszer olyan gyorsan mozog, mint a legtöbb szörny. Futás közben sokkal nehezebb eltalálni. Ehhez azonban nem lehet túlterhelve, és nem éhezhet.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.sniperDesc': {
    from: ['remixed', 'HeroSubClass_DescSnip'],
    edits: [
      [
        'Az _Orvlövész_ képes észrevenni a gyenge pontokat az ellenfél páncélján, ezáltal könnyen tudja sebzését bevinni lőfegyverrel a páncélt kikerülve.',
        'Az _Orvlövészek_ képesek észrevenni az ellenfél páncéljának gyenge pontjait, így dobófegyverrel gyakorlatilag figyelmen kívül hagyják a páncélt.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [
      [
        'Az _Őrző_ erős kapcsolatban áll a természettel, és képes arra hogy magokat és harmatcseppeket gyűjtsön a növényekből. Magas fűben közlekedve ideiglenes páncélzat módosítót kap.',
        'A természet erőivel való szoros kapcsolatuk képessé teszi a _Vadőröket_ arra, hogy harmatcseppeket és magokat gyűjtsenek a növényekből. A magas fű letaposása ráadásul ideiglenes páncélbónuszt ad nekik.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
