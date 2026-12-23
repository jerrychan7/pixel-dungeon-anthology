// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Du hör något dö i fjärran',
    description: 'En riktig beskrivning kommer snart!',
    yell: '{name}: ”{line}” ',
    exp: '{exp} EP',
  },
  Sleeping: {
    status: '{name}: sover',
  },
  Wandering: {
    status: '{name}: strövar',
  },
  Hunting: {
    status: '{name}: jagar',
  },
  Fleeing: {
    status: '{name}: flyr',
  },
  Passive: {
    status: '{name}: passiv',
  },
  Acidic: {
    name: 'syra skorpion',
  },
  Albino: {
    name: 'albinoråtta',
  },
  Bandit: {
    name: 'galen bandit',
  },
  Bat: {
    name: 'vampyrfladdermus',
    defenseVerb: 'undvek',
    desc: 'Dessa kvicka och envisa invånare i grottvalven kan besegra mycket större motståndare genom att återfå hälsa med varje lyckad attack.',
  },
  Brute: {
    name: 'gnollbrute',
    desc: 'Bruter är de största, starkaste och tåligaste av alla gnoller. När de är svårt sårade går de bärsärkagång och gör ännu mer skada på sina fiender.',
    enraged: '{name}: blir rasande!',
    enragedStatus: 'rasande',
  },
  Crab: {
    name: 'kloakkrabba',
    defenseVerb: 'parerat',
    desc: 'Dessa enorma krabbor står högst upp i näringskedjan i kloakerna. De är extremt snabba och deras tjocka skal tål kraftiga slag.',
  },
  CursePersonification: {
    name: 'förkroppsligad förbannelse',
    desc: 'Den här varelsen liknar det sorgsna spöket, men mörker virvlar i den. Ansiktet visar förtvivlan.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Den här maskinen skapades av dvärgarna för flera århundraden sedan. Senare började dvärgarna ersätta maskiner med golemer, elementarer och till och med demoner. Till slut ledde det deras civilisation till förfall. DM-300 och liknande maskiner användes vanligen för byggen och gruvdrift, och ibland för att försvara staden.',
    otherName: 'DM-350',
    repairs: 'DM-300 reparerar sig själv!',
    missionFailed: 'Uppdraget misslyckades. Stänger av.',
    unauthorised: 'Obehörig personal upptäckt.',
  },
  Elemental: {
    name: 'eldelementar',
    desc: 'Kringströvande eldelementarer är en biprodukt av att mäktigare väsen frammanas. De är till sin natur för kaotiska för att ens den mäktigaste demonologen ska kunna styra dem.',
  },
  Eye: {
    name: 'ondskans öga',
    desc: 'Ett av demonens andra namn är ”hatets klot”, för när den ser en fiende använder den sin dödsblick hänsynslöst, ofta utan att bry sig om sina allierade, och skadar dem.',
    deathgaze: 'Dödad av en dödsblick ({name})…',
  },
  FetidRat: {
    name: 'stinkande råtta',
    defenseVerb: 'undvek',
    desc: 'Den här pungråttan är mycket större än en vanlig. Den omges av ett vidrigt moln.',
  },
  Gnoll: {
    name: 'gnollscout',
    desc: 'Gnoller är hyenaliknande humanoider. De bor i kloaker och fängelsehålor och vågar sig upp till ytan för att plundra då och då. Gnollscouter är vanliga medlemmar i sin flock, de är inte lika starka som bruter och inte lika intelligenta som shamaner.',
  },
  Golem: {
    name: 'golem',
    defenseVerb: 'blockerat',
    desc: 'Dvärgarna försökte förena sin kunskap om mekanismer med sin nyvunna makt att binda elementen. De använde jordandar som ”själ” i golemernas mekaniska kroppar, eftersom de ansågs vara lättast av alla att styra. Trots det kunde det minsta misstag i ritualen leda till att en golem slet sig.',
  },
  Goo: {
    name: 'Klegget',
    desc: 'Man vet inte mycket om Klegget. Det är fullt möjligt att det inte ens är en varelse, utan snarare en klump av ämnen från kloakerna som fått en gnutta fri vilja.',
    spawnName: 'Kleggets avkomma',
    pumping: 'Klegget pumpar upp sig!',
    glurp: 'Blubb… blubb…',
    glurpGlurp: 'BLUBB BLUBB!',
  },
  King: {
    name: 'Dvärgakungen',
    defenseVerb: 'parerat',
    desc: 'Den siste dvärgakungen var känd för sin djupa förståelse av livets och dödens processer. Han övertalade sitt hov att delta i en ritual som skulle ge dem evig ungdom. Till slut var han den ende som fick den - och en armé av odöda som bonus.',
    otherName: 'den odöda dvärgakungen',
    cannotKill: 'Du kan inte döda mig, {hero}... Jag är... odödlig...',
    arise: 'Res er, slavar!',
    howDare: 'Hur vågar du!',
  },
  Undead: {
    name: 'odöd dvärg',
    defenseVerb: 'blockerat',
    desc: 'Dessa odöda dvärgar, uppväckta av dvärgakungens vilja, tillhörde hans hov. De ser ut som skelett med en häpnadsväckande mängd skägg.',
  },
  Mimic: {
    name: 'mimare',
    desc: 'Mimare är magiska varelser som kan ta vilken form de vill. I fängelsehålor väljer de nästan alltid formen av en skattkista, för de vet hur man lockar en äventyrare.',
  },
  Monk: {
    name: 'dvärgmunk',
    defenseVerb: 'parerat',
    desc: 'Dessa munkar är fanatiker som har ägnat sig åt att skydda sin stads hemligheter mot alla främlingar. De använder varken rustning eller vapen utan förlitar sig helt på konsten att slåss obeväpnad.',
    disarm: '{name}: slår ditt vapen ur händerna på dig ({weapon})!',
  },
  Piranha: {
    name: 'jättepiraja',
    desc: 'Dessa köttätande fiskar hör inte naturligt hemma i underjordiska pölar. De avlades särskilt för att skydda översvämmade skattkammare.',
  },
  Rat: {
    name: 'kloakråtta',
    desc: 'Kloakråttor är aggressiva men ganska svaga invånare i kloakerna. De är farliga bara i stort antal.',
  },
  Scorpio: {
    name: 'skorpio',
    desc: 'Dessa enorma spindeldjursliknande demoniska varelser undviker närstrid till varje pris och skjuter förlamande taggiga spikar från långt håll.',
  },
  Senior: {
    name: 'äldre munk',
  },
  Shaman: {
    name: 'gnollshaman',
    desc: 'De klipskaste gnollerna kan bemästra shamanmagi. Gnollshamaner föredrar stridsbesvärjelser för att kompensera bristen på kraft och tvekar inte att använda dem mot dem som ifrågasätter deras ställning i stammen.',
    lightning: 'Dödad av en blixt ({name})…',
  },
  Shielded: {
    name: 'sköldbärande brute',
    defenseVerb: 'blockerat',
  },
  Skeleton: {
    name: 'skelett',
    defenseVerb: 'blockerat',
    desc: 'Skelett består av ben från olyckliga äventyrare och fängelsehålans invånare, väckta till liv av ond magi från djupet. När de har skadats tillräckligt faller de sönder i en explosion av ben.',
    explosion: 'Du dödades av benexplosionen...',
  },
  Spinner: {
    name: 'grottspinnare',
    desc: 'Dessa grönaktiga, ludna grottspindlar undviker öppen strid och väntar hellre på avstånd medan offret, intrasslat i nätet de spunnit, sakta dör av deras giftiga bett.',
  },
  Statue: {
    name: 'animerad staty',
    desc: 'Man kunde tro att det bara är ännu en ful staty i fängelsehålan, men de rödglödande ögonen avslöjar den. Själva statyn är av sten, men vapnet den håller (_{weapon}_) ser äkta ut.',
  },
  Succubus: {
    name: 'succubus',
    desc: 'Succubi är demoner som ser ut som förföriska (på ett lite gotiskt vis) flickor. Med sin magi kan en succubus tjusa en hjälte, som sedan inte kan angripa något förrän förtrollningen släpper.',
  },
  Swarm: {
    name: 'svärm av flugor',
    defenseVerb: 'undvek',
    desc: 'Den dödliga flugsvärmen surrar ilsket. Varje icke-magisk attack delar upp den i två mindre men lika farliga svärmar.',
  },
  Tengu: {
    name: 'Tengu',
    desc: 'Tengu är medlemmar i en uråldrig lönnmördarklan som också kallas Tengu. Dessa lönnmördare är kända för sitt flitiga bruk av kaststjärnor och fällor.',
    otherName: 'minnet av Tengu',
    freeAtLast: 'Äntligen fri...',
    gotcha: 'Fick dig, {hero}!',
  },
  Thief: {
    name: 'galen tjuv',
    desc: 'De djupare våningarna i fängelsehålan har alltid varit ett gömställe för alla sorters brottslingar. Alla kunde inte hålla huvudet klart under så långa tider så långt från dagsljuset. För länge sedan glömde dessa galna tjuvar och banditer vilka de är och varför de stjäl.',
    stole: '{name}: stal från dig: {item}!',
    carries: '\n\n{name} bär på _{item}_. Stulet, förstås.',
  },
  Warlock: {
    name: 'häxmästardvärg',
    desc: 'När dvärgarnas intresse gick från ingenjörskonst till hemliga konster kom häxmästarna till makten i staden. De började med elementarmagi men gick snart över till demonologi och nekromanti.',
    shadowBolt: 'Dödad av ett skuggskott ({name})...',
  },
  Wraith: {
    name: 'vålnad',
    defenseVerb: 'undvek',
    desc: 'En vålnad är en hämndlysten ande av en syndare vars grav eller gravplats har störts. Eftersom den är en eterisk varelse är den mycket svår att träffa med vanliga vapen.',
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'ekot av Yog-Dzewa',
    desc: 'Yog-Dzewa är en Gammal gud, en mäktig varelse från kaosets riken. För hundra år sedan vann de forna dvärgarna med nöd och näppe kriget mot dess armé av demoner, men de kunde inte döda själva guden. I stället fängslade de den i hallarna under sin stad i tron att den var för svag för att någonsin resa sig igen.',
    hope: 'Hoppet är en illusion...',
  },
  RottingFist: {
    name: 'ruttnande näve',
  },
  BurningFist: {
    name: 'brinnande näve',
  },
  Larva: {
    name: 'guds larv',
  },
} satisfies Translation<typeof en, 'sv'>;
