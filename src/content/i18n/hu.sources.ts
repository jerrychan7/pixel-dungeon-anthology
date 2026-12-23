// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badge.monstersSlain1': ['remixed', 'Badges_MonsterSlain1'],
  'Badge.monstersSlain2': ['remixed', 'Badges_MonsterSlain2'],
  'Badge.monstersSlain3': ['remixed', 'Badges_MonsterSlain3'],
  'Badge.monstersSlain4': ['remixed', 'Badges_MonsterSlain4'],
  'Badge.goldCollected1': ['remixed', 'Badges_GoldColleted1'],
  'Badge.goldCollected2': ['remixed', 'Badges_GoldColleted2'],
  'Badge.goldCollected3': ['remixed', 'Badges_GoldColleted3'],
  'Badge.goldCollected4': ['remixed', 'Badges_GoldColleted4'],
  'Badge.levelReached1': ['remixed', 'Badges_LevelReached1'],
  'Badge.levelReached2': ['remixed', 'Badges_LevelReached2'],
  'Badge.levelReached3': ['remixed', 'Badges_LevelReached3'],
  'Badge.levelReached4': ['remixed', 'Badges_LevelReached4'],
  'Badge.allPotionsIdentified': {
    from: ['remixed', 'Badges_AllPotions'],
    edits: [['Minden bájital megismerve', 'Minden bájital azonosítva']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.allScrollsIdentified': {
    from: ['remixed', 'Badges_AllScrolls'],
    edits: [['Minden tekercs megismerve', 'Minden tekercs azonosítva']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.allRingsIdentified': {
    from: ['remixed', 'Badges_AllRings'],
    edits: [['Összes gyűrű azonosítva', 'Minden gyűrű azonosítva']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.allWandsIdentified': {
    from: ['remixed', 'Badges_AllWands'],
    edits: [['Összes varázsbot azonosítva', 'Minden pálca azonosítva']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.allItemsIdentified': { own: '自译，未经母语者审校' },
  'Badge.allBagsBought': ['remixed', 'Badges_AllBags'],
  'Badge.deathFromFire': ['remixed', 'Badges_DeathFire'],
  'Badge.deathFromPoison': ['remixed', 'Badges_DeathPoison'],
  'Badge.deathFromGas': {
    from: ['remixed', 'Badges_DeathGas'],
    edits: [['Mérges gáz általi halál', 'Mérgező gáz általi halál']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.deathFromHunger': ['remixed', 'Badges_DeathHunger'],
  'Badge.deathFromGlyph': { own: '自译，未经母语者审校' },
  'Badge.deathFromFalling': ['remixed', 'Badges_DeathFalling'],
  'Badge.yasd': { own: '自译，未经母语者审校' },
  'Badge.bossSlain1': { own: '自译，未经母语者审校' },
  'Badge.bossSlain2': { own: '自译，未经母语者审校' },
  'Badge.bossSlain3': { own: '自译，未经母语者审校' },
  'Badge.bossSlain4': { own: '自译，未经母语者审校' },
  'Badge.bossSlain1AllClasses': { own: '自译，未经母语者审校' },
  'Badge.bossSlain3AllSubclasses': { own: '自译，未经母语者审校' },
  'Badge.ringOfHaggler': {
    from: ['remixed', 'Badges_RingHaggler'],
    edits: [['Alku gyűrű megszerezve', 'Az alkudozó gyűrűje megszerezve']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.ringOfThorns': {
    from: ['remixed', 'Badges_RingThorns'],
    edits: [['Tüskés gyűrű megszerezve', 'A tüskék gyűrűje megszerezve']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.strengthAttained1': ['remixed', 'Badges_StrengthAttained1'],
  'Badge.strengthAttained2': ['remixed', 'Badges_StrengthAttained2'],
  'Badge.strengthAttained3': ['remixed', 'Badges_StrengthAttained3'],
  'Badge.strengthAttained4': ['remixed', 'Badges_StrengthAttained4'],
  'Badge.foodEaten1': ['remixed', 'Badges_FoodEaten1'],
  'Badge.foodEaten2': ['remixed', 'Badges_FoodEaten2'],
  'Badge.foodEaten3': ['remixed', 'Badges_FoodEaten3'],
  'Badge.foodEaten4': ['remixed', 'Badges_FoodEaten4'],
  'Badge.itemLevel1': ['remixed', 'Badges_ItemLvl1'],
  'Badge.itemLevel2': ['remixed', 'Badges_ItemLvl2'],
  'Badge.itemLevel3': ['remixed', 'Badges_ItemLvl3'],
  'Badge.itemLevel4': ['remixed', 'Badges_ItemLvl4'],
  'Badge.rare': ['remixed', 'Badges_RareAll'],
  'Badge.victory': ['remixed', 'Badges_Victory'],
  'Badge.victoryAllClasses': { own: '自译，未经母语者审校' },
  'Badge.masteryCombo': {
    from: ['remixed', 'Badges_MasteryCombo'],
    edits: [['7-es ütéssorozat', '7 ütéses kombó']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.potionsCooked1': ['remixed', 'Badges_PotionsCooked1'],
  'Badge.potionsCooked2': ['remixed', 'Badges_PotionsCooked2'],
  'Badge.potionsCooked3': ['remixed', 'Badges_PotionsCooked3'],
  'Badge.potionsCooked4': ['remixed', 'Badges_PotionsCooked4'],
  'Badge.noMonstersSlain': {
    from: ['remixed', 'Badges_NoMonsterSlain'],
    edits: [
      ['Szint teljesítve szörny megölése nélkül', 'Emelet teljesítve szörny megölése nélkül'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.grimWeapon': {
    from: ['remixed', 'Badges_GrimWepon'],
    edits: [
      ['Szörny megölve egy kegyetlen fegyverrel', 'Szörny megölve egy könyörtelen fegyverrel'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.piranhas': {
    from: ['remixed', 'Badges_Piranhas'],
    edits: [['6 megölt piranha', '6 pirája megölve']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.nightHunter': { own: '自译，未经母语者审校' },
  'Badge.gamesPlayed1': {
    from: ['remixed', 'Badges_GamesPlayed1'],
    edits: [['10 játék alkalom', '10 játék lejátszva']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.gamesPlayed2': {
    from: ['remixed', 'Badges_GamesPlayed2'],
    edits: [['100 játék alkalom', '100 játék lejátszva']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.gamesPlayed3': {
    from: ['remixed', 'Badges_GamesPlayed3'],
    edits: [['500 játék alkalom', '500 játék lejátszva']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.gamesPlayed4': {
    from: ['remixed', 'Badges_GamesPlayed4'],
    edits: [['2000 játék alkalom', '2000 játék lejátszva']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.happyEnd': {
    from: ['remixed', 'Badges_HappyEnd'],
    edits: [['Boldog befejezés', 'Boldog vég']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badge.champion': ['remixed', 'Badges_Champion'],
  'Badge.supporter': ['remixed', 'Badges_Supporter'],
  'Challenges.noFood': ['shattered', 'challenges.no_food'],
  'Challenges.noArmor': ['shattered', 'challenges.no_armor'],
  'Challenges.noHealing': ['shattered', 'challenges.no_healing'],
  'Challenges.noHerbalism': ['shattered', 'challenges.no_herbalism'],
  'Challenges.swarmIntelligence': ['shattered', 'challenges.swarm_intelligence'],
  'Challenges.darkness': ['shattered', 'challenges.darkness'],
  'Challenges.noScrolls': ['shattered', 'challenges.no_scrolls'],
  'ResultDescriptions.mob': {
    from: ['remixed', 'ResultDescriptions_Mob'],
    edits: [['%1$s végzett veled a(z) %2$d szinten.', 'Halálod oka: {mob} ({depth}. emelet)']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ResultDescriptions.boss': {
    from: ['remixed', 'ResultDescriptions_Boss'],
    edits: [
      ['A(z) %1$s végzett veled a(z) %2$d szinten.', 'Halálod oka: {boss} ({depth}. emelet)'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ResultDescriptions.wand': {
    from: ['remixed', 'ResultDescriptions_Wand'],
    edits: [
      [
        'A(z) %1$s végzett veled a(z) %2$d. szinten.',
        'Halálod oka: a saját pálcád – {wand} ({depth}. emelet)',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ResultDescriptions.glyph': {
    from: ['remixed', 'ResultDescriptions_Boss'],
    edits: [
      ['A(z) %1$s végzett veled a(z) %2$d szinten.', 'Halálod oka: {glyph} ({depth}. emelet)'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ResultDescriptions.bomb': { own: '自译，未经母语者审校' },
  'ResultDescriptions.trap': {
    from: ['remixed', 'ResultDescriptions_Trap'],
    edits: [
      [
        'A(z) %1$s kisülése végzett veled a(z) %2$d. szinten.',
        'Egy csapda kisülése végzett veled: {trap} ({depth}. emelet)',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ResultDescriptions.burning': {
    from: ['remixed', 'ResultDescriptions_Burning'],
    edits: [['A(z) %d. szinten halálra égtél.', 'Halálra égtél ({depth}. emelet)']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ResultDescriptions.hunger': {
    from: ['remixed', 'ResultDescriptions_Hunger'],
    edits: [['A(z) %d. szinten éhen haltál.', 'Éhen haltál ({depth}. emelet)']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ResultDescriptions.poison': {
    from: ['remixed', 'ResultDescriptions_Poison'],
    edits: [['A(z) %d. szinten méreg végzett veled.', 'Méreg végzett veled ({depth}. emelet)']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ResultDescriptions.gas': {
    from: ['remixed', 'ResultDescriptions_Gas'],
    edits: [
      [
        'A(z) %d. szinten mérgező gáz végzett veled.',
        'Mérgező gáz végzett veled ({depth}. emelet)',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ResultDescriptions.bleeding': {
    from: ['remixed', 'ResultDescriptions_Bleeding'],
    edits: [['A(z) %d. szinten kivéreztél.', 'Elvéreztél ({depth}. emelet)']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ResultDescriptions.ooze': {
    from: ['remixed', 'ResultDescriptions_Ooze'],
    edits: [
      ['Egy maró massza ölt meg a %d. szinten', 'Maró váladék végzett veled ({depth}. emelet)'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ResultDescriptions.fall': {
    from: ['remixed', 'ResultDescriptions_Fall'],
    edits: [['A halálba zuhantál a %d. szinten', 'Halálra zuhantad magad ({depth}. emelet)']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ResultDescriptions.win': ['shattered', 'rankings$record.won'],
  'ResultDescriptions.viscosity': { own: '自译，未经母语者审校' },
  'WndStory.sewers': { own: '自译，未经母语者审校' },
  'WndStory.prison': {
    from: ['remixed', 'WndStory_Prision'],
    edits: [
      [
        'Sok sok évvel ezelőtt egy földalatti börtön épült itt a legveszedelmesebb bűnözőknek. Akkor remek ötletnek tűnt mivel innen nagyon nehéz megszökni. Azonban egy sötét és gonosz erő kezdett az alsóbb szintekről átszivárogni. Az őrök és a foglyok szép lassan megőrültek. Aki tudta az végül elmenekült, de voltak foglyok akik rács mögött maradtak örökre.',
        'Sok-sok évvel ezelőtt föld alatti börtönt építettek ide a legveszélyesebb bűnözőknek. Akkor nagyon okos ötletnek tűnt, mert innen valóban nehéz volt megszökni. Hamarosan azonban sötét kigőzölgés kezdett szivárogni a mélyből, és megőrjítette a rabokat és az őröket. Végül a börtönt elhagyták, de néhány elítéltet bezárva hagytak.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WndStory.caves': { own: '自译，未经母语者审校' },
  'WndStory.metropolis': { own: '自译，未经母语者审校' },
  'WndStory.halls': {
    from: ['remixed', 'WndStory_Halls'],
    edits: [
      [
        'A múltban ezek a szintek voltak a Metropolisz külvárosai. A súlyos árat követelő győzelem után a törpök túl gyengék voltak ahhoz hogy eltakarítsák a visszamaradt démonokat. A fenevadak fokozatosan vették át az uralmat ezen a helyen amit ma már Démonok Csarnokainak hívnak. Nagyon kevés kalandor jutott ilyen mélyre...',
        'A múltban ezek a szintek a Metropolisz külvárosai voltak. Az öreg isten elleni, drágán megnyert háború után a törpék túl gyengék voltak ahhoz, hogy a megmaradt démonoktól megtisztítsák őket. A démonok fokozatosan egyre jobban a markukba kaparintották ezt a helyet, amelyet ma a Démonok Csarnokainak hívnak.\n\nNagyon kevés kalandor jutott valaha is ilyen mélyre...',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'IntroScene.text': {
    from: ['remixed', 'IntroScene_Txt'],
    edits: [
      [
        'Előtted számos kalandor lépett már be a kriptákba. Egyesek kincsekkel és mágikus ereklyékkel tértek vissza, míg a legtöbb látogatóról sohasem hallottak többet. Azonban egyikük sem járt sikerrel Yendor amulettjének megszerzésében, mely a pletykák szerint a kripták mélyén rejtőzik. Úgy érzed készen állsz a kihívásra, de ami a legfontosabb, úgy érzed, rád mosolygott a szerencse. Ideje elindulnod a saját kalandodra!',
        'Előtted sokféle hős merészkedett már be a Kazamatába. Néhányan kincsekkel és varázstárgyakkal tértek vissza, a legtöbbjükről azóta sem hallott senki. Yendor amulettjét azonban, amely állítólag a Kazamata mélyén rejtőzik, még egyiküknek sem sikerült megszereznie.\n\nÚgy érzed, készen állsz a kihívásra, de ami a legfontosabb: érzed, hogy rád mosolyog a szerencse. Ideje elkezdeni a saját kalandodat!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
