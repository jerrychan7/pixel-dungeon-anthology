// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Je kunt geen rol lezen terwijl je verblind bent',
    unknownName: 'rol "{rune}"',
    unknownInfo:
      'Dit perkament is bedekt met onleesbaar schrift en draagt als titel de rune {rune}. Wie weet wat er gebeurt als je het hardop voorleest?',
  },
  InventoryScroll: {
    warning: 'Wil je het gebruik van deze rol echt afbreken? Ze wordt toch verbruikt.',
    yes: 'Ja, ik weet het zeker',
    no: 'Nee, ik heb me bedacht',
    title: 'Kies een voorwerp',
  },
  ScrollOfChallenge: {
    name: 'Rol van uitdaging',
    roar: 'De rol stoot een uitdagende brul uit die door de hele kerker galmt!',
    info: 'Als je deze rol hardop voorleest, klinkt er een uitdagende brul die alle monsters wekt en hun verraadt waar de lezer is.',
  },
  ScrollOfEnchantment: {
    glows: 'dit licht op in het donker: {item}',
    name: 'Rol van betovering',
    title: 'Kies een voorwerp om te betoveren',
    info: 'Deze rol kan een wapen of harnas een willekeurige betovering geven, die er een speciale kracht aan verleent.',
  },
  ScrollOfIdentify: {
    name: 'Rol van identificatie',
    title: 'Kies een voorwerp om te identificeren',
    itIs: 'Het is: {item}',
    info: 'Onthult permanent alle geheimen van één voorwerp.',
  },
  ScrollOfLullaby: {
    name: 'Rol van het slaaplied',
    melody: 'De rol laat een rustgevende melodie horen.',
    one: 'De rol laat een rustgevende melodie horen en {name} valt in slaap!',
    many: 'De rol laat een rustgevende melodie horen en de monsters vallen in slaap!',
    info: 'Een rustgevende melodie zal alle wezens in je gezichtsveld in een diepe slaap brengen, zodat je kunt vluchten of een verrassingsaanval kunt uitvoeren.',
  },
  ScrollOfMagicMapping: {
    layout: 'Je kent nu de indeling van deze verdieping.',
    name: 'Rol van magische kaartkennis',
    info: 'Wanneer deze rol wordt gelezen, wordt een kristalhelder beeld in je geheugen gegrift, waardoor je de precieze indeling van de verdieping en alle verborgen geheimen weet. De plekken van voorwerpen en wezens blijven onbekend.',
  },
  ScrollOfMirrorImage: {
    name: 'Rol van het spiegelbeeld',
    info: 'De bezwering op deze rol schept schijnbeelden van de lezer die diens vijanden zullen najagen.',
  },
  ScrollOfPsionicBlast: {
    name: 'Rol van de psionische schok',
    info: 'Deze rol bevat vernietigende energie die met de geest gericht kan worden om enorme schade toe te brengen aan alle wezens in het gezichtsveld. De lichtflits die erbij hoort, verblindt tijdelijk iedereen in het bereik, ook de lezer.',
  },
  ScrollOfRecharging: {
    name: 'Rol van opladen',
    nothing: 'een energiegolf stroomt door je rugzak, maar er gebeurt niets',
    info: 'De ruwe magische kracht in dit perkament laadt, eenmaal vrijgelaten, alle toverstaven van de lezer volledig op.',
    charged: {
      one: 'een golf van energie stroomt door je rugzak en laadt je toverstaf op',
      other: 'een golf van energie stroomt door je rugzak en laadt je toverstaven op',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: 'Je rugzak gloeit met een reinigend licht en een kwaadaardige energie verdwijnt.',
    notCleansed: 'Je rugzak straalt met een reinigend licht, maar er gebeurt niets.',
    name: 'Rol van vloekverwijdering',
    info: 'De bezwering op deze rol ontdoet het wapen, het harnas, de ringen en de gedragen voorwerpen van de lezer onmiddellijk van alle kwade betoveringen die verhinderen dat ze afgedaan kunnen worden.',
  },
  ScrollOfTeleportation: {
    teleported: 'In een oogwenk werd je geteleporteerd naar een andere plek op de verdieping.',
    noTeleport: 'De sterke magische aura van deze plek verhindert dat je teleporteert!',
    name: 'Rol van teleportatie',
    info: 'De spreuk op dit perkament teleporteert de lezer onmiddellijk naar een willekeurige plek op de verdieping. Zo kun je aan gevaar ontsnappen, maar een onfortuinlijke lezer kan op een nog gevaarlijkere plek belanden.',
  },
  ScrollOfTerror: {
    name: 'Rol van terreur',
    flash: 'De rol straalt een schitterende flits van rood licht uit.',
    one: 'De rol straalt een felle rode lichtflits uit en {name} vlucht!',
    many: 'De rol straalt een schitterende flits van rood licht uit en de monsters vluchten!',
    info: 'Een flits rood licht zal alle wezens in je zicht met angst overmannen, waardoor ze omkeren en vluchten. Een vluchtende vijand aanvallen haalt het effect weg.',
  },
  ScrollOfUpgrade: {
    looksBetter: 'dat ziet er nu zeker beter uit: {item}',
    name: 'Rol van verbetering',
    title: 'Kies een voorwerp om te verbeteren',
    info: 'Deze rol verbetert één voorwerp en verhoogt de kwaliteit ervan. Een toverstaf wint aan kracht en aan ladingen; een wapen doet meer schade of raakt vaker doel; een harnas weert meer slagen af; het effect van een ring op de drager wordt sterker. Wapens en harnassen vereisen ook minder kracht, en elke vloek op het voorwerp wordt opgeheven.',
  },
  ScrollOfWipeOut: {
    blinded: 'Je kunt geen rol lezen terwijl je verblind bent',
    name: 'Rol van uitroeiing',
    info: 'Lees deze rol om de toorn van de kerkergeesten te ontketenen, die alles op de huidige verdieping doodt. Nou ja, bijna alles. Sommige van de machtigere wezens blijven misschien ongedeerd.',
  },
} satisfies Translation<typeof en, 'nl'>;
