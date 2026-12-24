// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'held',
    levelUp: 'niveau omhoog!',
    catchFire: 'Je vat vlam!',
    paralysed: 'Je bent verlamd!',
    poisoned: 'Je bent vergiftigd!',
    ooze: 'Bijtend slijm vreet aan je vlees. Was het eraf!',
    cantMove: 'Je kunt niet bewegen!',
    weakened: 'Je voelt je verzwakt!',
    blinded: 'Je bent verblind!',
    furious: 'Je wordt woest!',
    furiousStatus: 'woest',
    charmed: 'Je bent bekoord!',
    crippled: 'Je bent kreupel!',
    bleeding: 'Je bloedt!',
    spinning: 'Alles draait om je heen!',
    leave: 'Pixel Dungeon verlaat je niet zomaar.',
    somethingElse: 'Er is nog iets anders hier',
    lockedChest: 'Deze kist is op slot en je hebt geen passende sleutel',
    lockedDoor: 'Je hebt geen passende sleutel.',
    noticed: 'Je merkte iets op.',
    search: 'zoeken',
    newLevel:
      'Welkom op niveau {level}! Je bent nu gezonder en scherper. Het is makkelijker geworden om vijanden te raken en hun aanvallen te ontwijken.',
    youNowHave: 'Je hebt nu {item}',
  },
  WndResurrect: {
    message:
      'Je bent gestorven, maar je krijgt nog een kans om deze kerker te overwinnen. Grijp je die?',
    yes: 'Ja, ik zal vechten!',
    no: 'Nee, ik geef op',
  },
  HeroClass: {
    warrior: 'krijger',
    warriorPerk1: 'Krijgers beginnen met 11 punten Kracht.',
    warriorPerk2:
      'Krijgers beginnen met een uniek kort zwaard. Dit zwaard kan later "hersmeed" worden om een ander slagwapen te verbeteren.',
    warriorPerk3: 'Krijgers zijn minder vaardig met werpwapens.',
    warriorPerk4: 'Elk stuk voedsel herstelt wat gezondheid wanneer je het eet.',
    warriorPerk5: 'Toverdranken van kracht zijn vanaf het begin geïdentificeerd.',
    mage: 'magiër',
    magePerk1:
      'Magiërs beginnen met een unieke Toverstaf van het magische projectiel. Deze staf kan later worden "onttoverd" om een andere toverstaf te verbeteren.',
    magePerk2: 'Magiërs laden hun toverstaven sneller op.',
    magePerk3:
      'Elk stuk voedsel herstelt, wanneer je het eet, 1 lading van alle toverstaven in de inventaris.',
    magePerk4: 'Magiërs kunnen toverstaven als slagwapen gebruiken.',
    magePerk5: 'Rollen van identificatie zijn vanaf het begin geïdentificeerd.',
    rogue: 'schurk',
    roguePerk1: 'Schurken beginnen met een Ring van schaduwen+1.',
    roguePerk2: 'Schurken herkennen het type van een ring zodra ze die omdoen.',
    roguePerk3:
      'Schurken zijn bedreven met lichte harnassen en ontwijken beter als ze er een dragen.',
    roguePerk4: 'Schurken zijn bedreven in het ontdekken van verborgen deuren en vallen.',
    roguePerk5: 'Schurken kunnen langer zonder voedsel.',
    roguePerk6: 'Rollen van magische kaartkennis zijn vanaf het begin geïdentificeerd.',
    huntress: 'jageres',
    huntressPerk1: 'Jageressen beginnen met 15 punten Gezondheid.',
    huntressPerk2: 'Jageressen beginnen met een unieke boemerang die verbeterd kan worden.',
    huntressPerk3:
      'Jageressen zijn bedreven met werpwapens en krijgen een schadebonus voor overtollige kracht als ze die gebruiken.',
    huntressPerk4: 'Jageressen halen meer gezondheid uit dauwdruppels.',
    huntressPerk5:
      'Jageressen voelen monsters in de buurt aan, zelfs als die achter obstakels verstopt zitten.',
  },
  HeroSubClass: {
    gladiator: 'gladiator',
    gladiatorDesc:
      'Een geslaagde aanval met een slagwapen laat de _Gladiator_ een combo beginnen, waarin elke volgende treffer meer schade aanricht.',
    berserker: 'berserker',
    berserkerDesc:
      'Hoe meer vijanden de _Berserker_ omringen, hoe sneller hij aanvalt. Wanneer hij zwaargewond is, raakt de _Berserker_ in een wilde woede die zijn schade sterk verhoogt.',
    warlock: 'heksenmeester',
    warlockDesc:
      'Na het doden van een vijand verslindt de _Heksenmeester_ diens ziel. Dat geneest zijn wonden en stilt zijn honger.',
    battlemage: 'strijdmagiër',
    battlemageDesc:
      'Als hij vecht met een toverstaf in de hand, richt de _Strijdmagiër_ extra schade aan, afhankelijk van het aantal ladingen. Elke treffer herstelt 1 lading van deze toverstaf.',
    assassin: 'sluipmoordenaar',
    assassinDesc:
      'Bij een verrassingsaanval richt de _Sluipmoordenaar_ extra schade aan bij zijn doelwit.',
    freerunner: 'freerunner',
    freerunnerDesc:
      'De _Freerunner_ beweegt bijna twee keer zo snel als de meeste monsters. Als hij rent, is de Freerunner veel moeilijker te raken. Daarvoor mag hij niet overbeladen of uitgehongerd zijn.',
    sniper: 'sluipschutter',
    sniperDesc:
      '_Sluipschutters_ kunnen zwakke punten in het pantser van een vijand vinden en negeren het zo wanneer ze een werpwapen gebruiken.',
    warden: 'wachter',
    wardenDesc:
      'Door hun sterke band met de krachten van de natuur kunnen _Wachters_ dauwdruppels en zaden van planten verzamelen. Ook krijgen ze tijdelijk extra bescherming door hoog gras te vertrappen.',
  },
  Backpack: {
    name: 'rugzak',
  },
} satisfies Translation<typeof en, 'nl'>;
