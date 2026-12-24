// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'du',
    levelUp: 'Nivå upp!',
    catchFire: 'Du fattar eld!',
    paralysed: 'Du är förlamad!',
    poisoned: 'Du är förgiftad!',
    ooze: 'Frätande gyttja äter upp ditt kött. Skölj bort den!',
    cantMove: 'Du kan inte röra dig!',
    weakened: 'Du känner dig helt plötsligt svag!',
    blinded: 'Du är bländad!',
    furious: 'Du blir rasande!',
    furiousStatus: 'rasande',
    charmed: 'Du är tjusad!',
    crippled: 'Du är lemlästad!',
    bleeding: 'Du blöder!',
    spinning: 'Allting snurrar runt dig!',
    leave: 'Man lämnar inte bara Pixel Dungeon hur som helst.',
    somethingElse: 'Det finns något annat här',
    lockedChest: 'Den här kistan är låst och du har ingen nyckel som passar',
    lockedDoor: 'Du har ingen nyckel som passar.',
    noticed: 'Du märkte något.',
    search: 'söker',
    newLevel:
      'Välkommen till nivå {level}! Nu är du friskare och mer fokuserad. Det är lättare för dig att träffa fiender och undvika deras attacker.',
    youNowHave: 'Nytt föremål: {item}',
  },
  WndResurrect: {
    message: 'Du dog, men du har fått en chans till att klara den här fängelsehålan. Tar du den?',
    yes: 'Ja, jag ska kämpa!',
    no: 'Nej, jag ger upp',
  },
  HeroClass: {
    warrior: 'krigare',
    warriorPerk1: 'En krigare börjar med 11 styrkepoäng.',
    warriorPerk2:
      'En krigare börjar med ett unikt kortsvärd. Svärdet kan senare ”smidas om” för att uppgradera ett annat närstridsvapen.',
    warriorPerk3: 'En krigare är sämre på kastvapen.',
    warriorPerk4: 'All mat återställer lite hälsa när den äts.',
    warriorPerk5: 'Styrkedrycker är identifierade från början.',
    mage: 'magiker',
    magePerk1:
      'En magiker börjar med en unik trollstav för magisk missil. Trollstaven kan senare ”avförtrollas” för att uppgradera en annan trollstav.',
    magePerk2: 'En magiker laddar sina trollstavar snabbare.',
    magePerk3: 'Varje portion mat som äts återställer 1 laddning på alla trollstavar i packningen.',
    magePerk4: 'En magiker kan använda trollstavar som närstridsvapen.',
    magePerk5: 'Skriftrullar för identifiering är identifierade från början.',
    rogue: 'skurk',
    roguePerk1: 'En skurk börjar med ringen skuggornas ring+1.',
    roguePerk2: 'En skurk identifierar en rings typ när den tas på.',
    roguePerk3: 'En skurk är skicklig med lätt rustning och undviker attacker bättre i en sådan.',
    roguePerk4: 'En skurk är skicklig på att hitta dolda dörrar och fällor.',
    roguePerk5: 'En skurk klarar sig längre utan mat.',
    roguePerk6: 'Skriftrullar med magisk kartläggning är identifierade från början.',
    huntress: 'jägare',
    huntressPerk1: 'En jägare börjar med 15 hälsopoäng.',
    huntressPerk2: 'En jägare börjar med en unik bumerang som kan uppgraderas.',
    huntressPerk3:
      'En jägare är skicklig med kastvapen och gör extra skada med överflödig styrka när de används.',
    huntressPerk4: 'En jägare får mer hälsa av daggdroppar.',
    huntressPerk5: 'En jägare förnimmer monster i närheten även om de är gömda bakom hinder.',
  },
  HeroSubClass: {
    gladiator: 'gladiator',
    gladiatorDesc:
      'En lyckad attack med ett närstridsvapen låter _gladiatorn_ inleda en kombination, där varje följande träff gör mer skada.',
    berserker: 'bärsärk',
    berserkerDesc:
      'Ju fler fiender som omringar _bärsärken_, desto snabbare anfaller han. När _bärsärken_ är svårt sårad hamnar han i ett tillstånd av vilt raseri som ökar hans skada avsevärt.',
    warlock: 'häxmästare',
    warlockDesc:
      'Efter att ha dödat en fiende förtär _häxmästaren_ dess själ. Det läker hans sår och stillar hans hunger.',
    battlemage: 'stridsmagiker',
    battlemageDesc:
      'När _stridsmagikern_ slåss med en trollstav i händerna gör han extra skada beroende på antalet laddningar. Varje träff återställer 1 laddning på trollstaven.',
    assassin: 'lönnmördare',
    assassinDesc: 'Vid en överraskningsattack gör _lönnmördaren_ extra skada på sitt mål.',
    freerunner: 'frilöpare',
    freerunnerDesc:
      '_Frilöparen_ kan röra sig nästan dubbelt så fort som de flesta monster. När han springer är han mycket svårare att träffa. För det får han inte vara överlastad eller utsvulten.',
    sniper: 'krypskytt',
    sniperDesc:
      '_Krypskyttar_ kan upptäcka svaga punkter i en fiendes rustning och går i praktiken rakt igenom den med ett kastvapen.',
    warden: 'väktare',
    wardenDesc:
      'Ett starkt band till naturens krafter ger _väktare_ förmågan att samla daggdroppar och frön från växter. Att trampa ner högt gräs ger dem dessutom ett tillfälligt skydd.',
  },
  Backpack: {
    name: 'ryggsäck',
  },
} satisfies Translation<typeof en, 'sv'>;
