// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'In je rugzak is geen plaats voor: {item}',
    throwPrompt: 'Kies een werprichting',
    broken: 'Door veelvuldig gebruik is er iets van je kapotgegaan: {item}.',
    goingToBreak: 'Door veelvuldig gebruik gaat er bijna iets van je kapot: {item}.',
  },
  Amulet: {
    name: 'Amulet van Yendor',
    info: 'Het Amulet van Yendor is het machtigste bekende artefact, van onbekende oorsprong. Men zegt dat het elke wens kan vervullen, als de wilskracht van de eigenaar sterk genoeg is om het daartoe te "overreden".',
  },
  Ankh: {
    name: 'Ankh',
    info: 'Het oude symbool van onsterfelijkheid geeft de gave om na de dood weer tot leven te komen. Bij de wederopstanding gaan alle niet-uitgeruste voorwerpen verloren.',
  },
  ArmorKit: {
    selectArmor: 'Kies een harnas om te verbeteren',
    upgraded: 'je hebt de harnasset gebruikt om te verbeteren: {item}',
    name: 'harnasset',
    info: 'Met deze set van klein gereedschap en materialen kan iedereen elk harnas omvormen tot een "episch harnas", dat alle eigenschappen van het origineel behoudt en de drager bovendien een speciale gave geeft die bij zijn klasse past. Kennis van kleermakerij, leerbewerking of smeden is niet nodig.',
  },
  Bomb: {
    name: 'bom',
    killed: 'Je hebt jezelf met een bom gedood...',
    info: 'Dit is een vrij kleine bom, gevuld met zwart buskruit. Handig genoeg gaat de lont vanzelf aan als de bom wordt gegooid.',
  },
  DewVial: {
    autoDrink: 'Het dauwflesje is leeggedronken om je wonden te genezen.',
    collected: 'Je verzamelde een dauwdruppel in je dauwflesje.',
    full: 'Je dauwflesje is vol!',
    empty: 'Je dauwflesje is leeg!',
    name: 'dauwflesje',
    info: 'Je kunt overtollige dauw in dit kleine vat bewaren om die later te drinken. Als het flesje vol is, wordt de dauw op een moment van dodelijk gevaar automatisch verbruikt.',
  },
  Dewdrop: {
    name: 'dauwdruppel',
    info: 'Een kristalheldere dauwdruppel.',
  },
  EquipableItem: {
    unequipCursed: 'Je kunt iets vervloekts niet afdoen: {item}!',
  },
  Gold: {
    name: 'goud',
    collect: 'Verzamel goudstukken om ze later in een winkel uit te geven.',
    pile: 'Een stapel van {amount} goudstukken. {hint}',
    one: 'Eén goudstuk. {hint}',
  },
  Heap: {
    mimic: 'Dit is een mimic!',
  },
  Honeypot: {
    name: 'honingpot',
    info: 'Er zit niet veel honing in dit kleine potje, maar er zit wel een gouden bij in die niet weg wil.',
  },
  KindOfWeapon: {
    equipCursed: 'je huivert als je hand zich tegen je wil vaster om het wapen klemt: {item}',
  },
  LloydsBeacon: {
    preventing:
      'De sterke magische uitstraling van deze plek verhindert dat je het baken van Lloyd gebruikt!',
    creatures:
      'De paranormale uitstraling van wezens in de buurt verhindert dat je het baken van Lloyd nu gebruikt.',
    set: 'Het baken van Lloyd is ingesteld op je huidige plek; je kunt hier nu altijd terugkeren.',
    info: 'Het baken van Lloyd is een ingewikkeld magisch apparaat waarmee je kunt terugkeren naar een plek waar je al geweest bent.',
    setAt: '\n\nDit baken is ergens op verdieping {depth} van Pixel Dungeon ingesteld.',
    name: 'baken van Lloyd',
  },
  TomeOfMastery: {
    blinded: 'Je kunt niet lezen terwijl je verblind bent',
    mastery: 'Welke weg volg je?',
    decideLater: 'Ik beslis later',
    remastery: 'Wil je overstappen op een ander pad: {way}?',
    ok: 'Ja, ik wil overstappen',
    maybeLater: 'Misschien later',
    remasteryName: 'Boek van Hernieuwd Meesterschap',
    name: 'Boek van Meesterschap',
    info: 'Dit versleten leren boek is niet zo dik, maar op een of andere manier voel je dat je er veel uit kunt halen. Bedenk wel dat het lezen van dit boek enige tijd kan kosten.',
    chosen: 'Je hebt dit pad gekozen: {way}!',
  },
  Torch: {
    name: 'fakkel',
    info: 'Het is een onmisbaar voorwerp in de Demonenzalen, die berucht zijn om hun slechte verlichting.',
  },
  Weightstone: {
    selectWeapon: 'Kies een wapen om uit te balanceren',
    fast: 'wapen uitgebalanceerd om sneller te zijn: {item}',
    accurate: 'wapen uitgebalanceerd om nauwkeuriger te zijn: {item}',
    choice: 'Hoe wil je dit wapen uitbalanceren: {item}?',
    forSpeed: 'Voor snelheid',
    forAccuracy: 'Voor nauwkeurigheid',
    cancel: 'Laat maar',
    name: 'gewichtssteen',
    info: 'Met een gewichtssteen kun je je slagwapen uitbalanceren om het sneller of nauwkeuriger te maken.',
  },
  Trade: {
    sale: 'TE KOOP: {item} - {price}g',
    buy: 'Koop voor {price}g',
    sell: 'Verkoop voor {price}g',
    sellOne: 'Verkoop 1 voor {price}g',
    sellAll: 'Verkoop alles voor {price}g',
    cancel: 'Laat maar',
    sold: 'Verkocht: {item}, voor {price}g',
    bought: 'Gekocht: {item}, voor {price}g',
    selectItem: 'Kies een voorwerp om te verkopen',
  },
} satisfies Translation<typeof en, 'nl'>;
