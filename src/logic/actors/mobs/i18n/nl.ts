// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Je hoort iets in de verte sterven',
    description: 'Een echte beschrijving komt binnenkort!',
    yell: '{name}: "{line}" ',
    exp: '{exp} XP',
  },
  Sleeping: {
    status: '{name}: slaapt',
  },
  Wandering: {
    status: '{name}: dwaalt rond',
  },
  Hunting: {
    status: '{name}: is aan het jagen',
  },
  Fleeing: {
    status: '{name}: vlucht',
  },
  Passive: {
    status: '{name}: is passief',
  },
  Acidic: {
    name: 'zure schorpioen !acidic vertaald als giftig',
  },
  Albino: {
    name: 'albinorat',
  },
  Bandit: {
    name: 'krankzinnige bandiet',
  },
  Bat: {
    name: 'vampiervleermuis',
    defenseVerb: 'ontweken',
    desc: 'Deze kwieke en taaie bewoners van grotkoepels kunnen grotere tegenstanders verslaan door bij elke succesvolle aanval hun gezondheid aan te vullen.',
  },
  Brute: {
    name: 'gnollbruut',
    desc: 'Bruten zijn de grootste, sterkste en taaiste van alle gnollen. Als ze zwaargewond zijn, raken ze buiten zinnen en richten ze nog meer schade aan bij hun vijanden.',
    enraged: '{name} wordt woedend!',
    enragedStatus: 'woedend',
  },
  Crab: {
    name: 'rioolkrab',
    defenseVerb: 'gepareerd',
    desc: 'Deze reuzekrabben staan aan de top van de voedselketen in de riolen. Ze zijn extreem snel en hun dikke exoskelet kan zware slagen weerstaan.',
  },
  CursePersonification: {
    name: 'belichaming van de vloek',
    desc: 'Dit wezen lijkt op de droevige geest, maar er kolkt duisternis omheen. Op zijn gezicht staat wanhoop te lezen.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Deze machine werd enkele eeuwen geleden door de Dwergen gemaakt. Later begonnen de Dwergen machines te vervangen door golems, elementalen en zelfs demonen. Uiteindelijk leidde dit tot het verval van hun beschaving. De DM-300 en vergelijkbare machines werden doorgaans gebruikt voor bouw en mijnbouw, en in sommige gevallen voor stadsverdediging.',
    otherName: 'DM-350',
    repairs: 'DM-300 herstelt zichzelf!',
    missionFailed: 'Missie mislukt. Uitschakelen.',
    unauthorised: 'Onbevoegd personeel gedetecteerd.',
  },
  Elemental: {
    name: 'vuurelementaal',
    desc: 'Wandelende vuurelementalen zijn een bijproduct van het oproepen van grotere entiteiten. Van nature zijn ze te chaotisch om te worden beheerst, zelfs niet door de machtigste demonoloog.',
  },
  Eye: {
    name: 'kwaadaardig oog',
    desc: 'Een van de andere namen van deze demon is "bol van haat", omdat hij zodra hij een vijand ziet roekeloos zijn dodelijke blik gebruikt, waarbij hij vaak zijn bondgenoten over het hoofd ziet en verwondt.',
    deathgaze: '{name}: zijn dodelijke blik heeft je gedood...',
  },
  FetidRat: {
    name: 'stinkende rat',
    defenseVerb: 'ontweken',
    desc: 'Deze buidelrat is veel groter dan een gewone. Er hangt een vreselijke stank omheen.',
  },
  Gnoll: {
    name: 'gnollverkenner',
    desc: "Gnollen zijn mensachtigen die op hyena's lijken. Ze leven in riolen en kerkers en wagen zich af en toe naar de oppervlakte om te plunderen. Gnollverkenners zijn gewone leden van hun roedel: niet zo sterk als bruten en niet zo slim als sjamanen.",
  },
  Golem: {
    name: 'golem',
    defenseVerb: 'geblokkeerd',
    desc: 'De Dwergen probeerden hun kennis van mechanismen te combineren met hun nieuw gevonden kracht van elementaire binding. Ze gebruikten aardgeesten als de "ziel" voor de mechanische lichamen van golems, waarvan werd aangenomen dat ze het meest controleerbaar waren. Ondanks dit kon de kleinste fout in het ritueel een uitbraak veroorzaken.',
  },
  Goo: {
    name: 'Smurrie',
    desc: 'Over Smurrie is weinig bekend. Het is goed mogelijk dat het niet eens een wezen is, maar eerder een samenklontering van stoffen uit het riool die een beginsel van vrije wil heeft gekregen.',
    spawnName: 'kroost van Smurrie',
    pumping: 'Smurrie pompt zichzelf op!',
    glurp: 'glurp... glurp...',
    glurpGlurp: 'GLURP-GLURP!',
  },
  King: {
    name: 'Koning der Dwergen',
    defenseVerb: 'gepareerd',
    desc: 'De laatste koning der dwergen stond bekend om zijn diepe begrip van de processen van leven en dood. Hij haalde leden van zijn hofhouding over om deel te nemen aan een ritueel dat hun eeuwige jeugd had moeten schenken. Uiteindelijk was hij de enige die die kreeg, met als toegift een leger ondoden.',
    otherName: 'ondode Koning der Dwergen',
    cannotKill: 'Je kunt me niet doden, {hero}... Ik ben... onsterfelijk...',
    arise: 'Opstaan, slaven!',
    howDare: 'Hoe durf je!',
  },
  Undead: {
    name: 'ondode dwerg',
    defenseVerb: 'geblokkeerd',
    desc: 'Deze ondode dwergen, opgewekt door de wil van de Koning der Dwergen, waren leden van zijn hofhouding. Ze verschijnen als skeletten met een indrukwekkende hoeveelheid gezichtshaar.',
  },
  Mimic: {
    name: 'mimic',
    desc: 'Mimics zijn magische wezens die elke gewenste vorm kunnen aannemen. In kerkers kiezen ze bijna altijd de vorm van een schatkist, omdat ze weten hoe je een avonturier lokt.',
  },
  Monk: {
    name: 'dwergenmonnik',
    defenseVerb: 'gepareerd',
    desc: 'Deze monniken zijn fanatici die zich hebben toegewijd aan het beschermen van de geheimen van hun stad tegen alle vreemdelingen. Ze gebruiken geen harnas of wapens en vertrouwen alleen op de kunst van het gevecht van man tot man.',
    disarm: '{name} heeft je wapen uit je handen geslagen: {weapon}!',
  },
  Piranha: {
    name: 'gigantische piranha',
    desc: 'Deze vleesetende vissen zijn geen natuurlijke bewoners van ondergrondse poelen. Ze werden speciaal gekweekt om overstroomde schatkamers te beschermen.',
  },
  Rat: {
    name: 'buidelrat',
    desc: 'Buidelratten zijn agressief, maar redelijk zwakke bewoners van de riolering. Ze zijn pas gevaarlijk in grote aantallen.',
  },
  Scorpio: {
    name: 'schorpioen',
    desc: 'Deze enorme, op spinnen lijkende demonische wezens vermijden gevechten van dichtbij ten koste van alles en schieten vanaf grote afstand verlammende getande stekels af.',
  },
  Senior: {
    name: 'seniormonnik',
  },
  Shaman: {
    name: 'gnollsjamaan',
    desc: 'De slimste gnollen kunnen sjamanistische magie beheersen. Gnollsjamanen geven de voorkeur aan gevechtsspreuken om hun gebrek aan kracht te compenseren en aarzelen niet die te gebruiken tegen wie hun status in de stam betwist.',
    lightning: '{name}: zijn bliksemschicht heeft je gedood...',
  },
  Shielded: {
    name: 'bruut met schild',
    defenseVerb: 'geblokkeerd',
  },
  Skeleton: {
    name: 'skelet',
    defenseVerb: 'geblokkeerd',
    desc: 'Skeletten bestaan uit de botten van onfortuinlijke avonturiers en bewoners van de kerker, tot leven gewekt door uitstralingen van kwade magie uit de diepte. Als ze genoeg beschadigd zijn, vallen ze uiteen in een explosie van botten.',
    explosion: 'Je bent gedood door de explosie van botten...',
  },
  Spinner: {
    name: 'grotspinner',
    desc: 'Deze groenige, harige grotspinnen vermijden het directe gevecht en wachten liever op afstand, terwijl hun slachtoffer, verstrikt in het web dat ze hebben gespannen, langzaam aan hun giftige beet sterft.',
  },
  Statue: {
    name: 'levend standbeeld',
    desc: 'Je zou denken dat het gewoon weer een lelijk standbeeld in deze kerker is, maar de rood gloeiende ogen verraden het. Het beeld zelf is van steen, maar het wapen dat het vasthoudt (_{weapon}_) ziet er echt uit.',
  },
  Succubus: {
    name: 'succubus',
    desc: 'Succubi zijn demonen die eruitzien als verleidelijke (op een licht gotische manier) meisjes. Met haar magie kan de succubus een held betoveren, die niet meer kan aanvallen totdat de betovering voorbij is.',
  },
  Swarm: {
    name: 'zwerm vliegen',
    defenseVerb: 'ontweken',
    desc: 'De dodelijke zwerm vliegen zoemt boos. Elke niet-magische aanval splitst hem in twee kleinere maar even gevaarlijke zwermen.',
  },
  Tengu: {
    name: 'Tengu',
    desc: 'Tengu zijn leden van een oude clan van sluipmoordenaars, die ook Tengu heet. Deze sluipmoordenaars staan bekend om hun veelvuldig gebruik van shurikens en vallen.',
    otherName: 'herinnering aan Tengu',
    freeAtLast: 'Eindelijk vrij...',
    gotcha: 'Ik heb je, {hero}!',
  },
  Thief: {
    name: 'krankzinnige dief',
    desc: 'De diepere verdiepingen van de kerker zijn altijd een schuilplaats geweest voor allerlei misdadigers. Niet allemaal konden ze helder blijven tijdens hun lange verblijf ver van het daglicht. Lang geleden zijn deze krankzinnige dieven en bandieten vergeten wie ze zijn en waarom ze stelen.',
    stole: '{name} heeft iets van je gestolen: {item}!',
    carries: '\n\n{name} draagt iets bij zich: _{item}_. Gestolen, uiteraard.',
  },
  Warlock: {
    name: 'dwergheksenmeester',
    desc: 'Toen de belangstelling van de dwergen verschoof van techniek naar de geheime kunsten, kwamen de heksenmeesters in de stad aan de macht. Ze begonnen met elementaire magie, maar gingen al snel over op demonologie en necromantie.',
    shadowBolt: '{name}: zijn schaduwschicht heeft je gedood...',
  },
  Wraith: {
    name: 'schim',
    defenseVerb: 'ontweken',
    desc: 'Een schim is de wraakzuchtige geest van een zondaar, van wie het graf of de tombe was verstoord. Omdat het een etherisch wezen is, is het erg moeilijk om met een gewoon wapen te raken.',
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'echo van Yog-Dzewa',
    desc: 'Yog-Dzewa is een Oude God, een machtige entiteit uit de rijken van chaos. Een eeuw geleden wonnen de oude dwergen ternauwernood de oorlog tegen zijn leger van demonen, maar waren niet in staat de god zelf te doden. In plaats daarvan sloten ze hem op in de zalen onder hun stad, overtuigd dat hij te zwak was om ooit weer op te staan.',
    hope: 'Hoop is een illusie...',
  },
  RottingFist: {
    name: 'rottende vuist',
  },
  BurningFist: {
    name: 'brandende vuist',
  },
  Larva: {
    name: 'larve van de god',
  },
} satisfies Translation<typeof en, 'nl'>;
