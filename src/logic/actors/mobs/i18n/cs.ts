// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'V dálce slyšíš, jak něco umírá',
    description: 'Skutečný popis přijde brzy!',
    yell: '{name}: „{line}“ ',
    exp: '{exp} ZK',
  },
  Sleeping: {
    status: '{name}: spí',
  },
  Wandering: {
    status: '{name}: toulá se',
  },
  Hunting: {
    status: '{name}: loví',
  },
  Fleeing: {
    status: '{name}: utíká',
  },
  Passive: {
    status: '{name}: je v klidu',
  },
  Acidic: {
    name: 'Leptavý štír',
  },
  Albino: {
    name: 'Albínská krysa',
  },
  Bandit: {
    name: 'Šílený bandita',
  },
  Bat: {
    name: 'Netopýr',
    defenseVerb: 'úhyb',
    desc: 'Tito hbití a houževnatí obyvatelé jeskynních kleneb dokážou porazit mnohem větší soupeře, protože si každým úspěšným útokem doplňují zdraví.',
  },
  Brute: {
    name: 'Gnollí zuřivec',
    desc: 'Zuřivci jsou největší, nejsilnější a nejodolnější ze všech gnollů. Při vážném zranění upadají do běsnění a působí nepřátelům ještě větší poškození.',
    enraged: '{name} propadá zuřivosti!',
    enragedStatus: 'zuří',
  },
  Crab: {
    name: 'Krab',
    defenseVerb: 'odraženo',
    desc: 'Tito obrovští krabi jsou ve stokách na vrcholu potravního řetězce. Jsou extrémně rychlí a jejich tlustý krunýř odolá těžkým úderům.',
  },
  CursePersonification: {
    name: 'ztělesnění kletby',
    desc: 'Tento tvor se podobá smutnému duchovi, ale víří v něm temnota. Ve tváři má výraz zoufalství.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Tento stroj vytvořili trpaslíci před několika staletími. Později začali stroje nahrazovat golemy, elementály, a dokonce démony. To nakonec přivedlo jejich civilizaci k úpadku. DM-300 a podobné stroje se obvykle používaly ke stavbě a těžbě a někdy i k obraně města.',
    otherName: 'DM-350',
    repairs: 'DM-300 se opravuje!',
    missionFailed: 'Mise selhala. Vypínám se.',
    unauthorised: 'Zjištěna neoprávněná osoba.',
  },
  Elemental: {
    name: 'Ohnivý elementál',
    desc: 'Potulní ohniví elementálové jsou vedlejším produktem vyvolávání mocnějších bytostí. Jsou od přírody příliš chaotičtí, než aby je ovládl i ten nejmocnější démonolog.',
  },
  Eye: {
    name: 'Oko zla',
    desc: 'Jedno z dalších jmen tohoto démona je „koule nenávisti“, protože když uvidí nepřítele, používá svůj smrtící pohled bezohledně, často nedbá na spojence a zraňuje je.',
    deathgaze: 'Zabíjí tě smrtící pohled ({name})...',
  },
  FetidRat: {
    name: 'Páchnoucí krysa',
    defenseVerb: 'úhyb',
    desc: 'Tato vačnatá krysa je mnohem větší než obyčejná. Obklopuje ji odporný oblak.',
  },
  Gnoll: {
    name: 'Gnollí průzkumník',
    desc: 'Gnollové jsou humanoidi podobní hyenám. Pobývají ve stokách a kobkách, čas od času provádějí nájezdy na povrch. Gnollí průzkumníci jsou obyčejní členové smečky. Nejsou tak silní jako gnollí zuřivci a ani tak inteligentní jako gnollí šamani.',
  },
  Golem: {
    name: 'Golem',
    defenseVerb: 'blokováno',
    desc: 'Trpaslíci se pokusili spojit své znalosti mechanismů s nově nabytou mocí poutat živly. Jako „duši“ mechanických těl golemů použili duchy země, které považovali za nejsnáze ovladatelné. Přesto mohla i ta nejmenší chyba v rituálu způsobit, že se golem utrhne ze řetězu.',
  },
  Goo: {
    name: 'Slizák',
    desc: 'O Slizákovi se ví jen málo. Je dost možné, že to ani není živý tvor, ale spíš slepenec látek ze stok, který získal zárodky svobodné vůle.',
    spawnName: 'potomek Slizáka',
    pumping: 'Slizák se nafukuje!',
    glurp: 'glop... glop...',
    glurpGlurp: 'GLOP-GLOP!',
  },
  King: {
    name: 'Král trpaslíků',
    defenseVerb: 'odraženo',
    desc: 'Poslední král trpaslíků byl známý hlubokým porozuměním procesům života a smrti. Přemluvil svůj dvůr k účasti na rituálu, který jim měl dát věčné mládí. Nakonec ho získal jen on sám - a jako bonus armádu nemrtvých.',
    otherName: 'nemrtvý Král trpaslíků',
    cannotKill: '{hero}! Mě nezabiješ... Jsem... nesmrtelný...',
    arise: 'Povstaňte, otroci!',
    howDare: 'Jak se opovažuješ!',
  },
  Undead: {
    name: 'nemrtvý trpaslík',
    defenseVerb: 'blokováno',
    desc: 'Tito nemrtví trpaslíci, povstalí z vůle Krále trpaslíků, patřili k jeho dvoru. Vypadají jako kostlivci s ohromujícím množstvím vousů.',
  },
  Mimic: {
    name: 'Mimik',
    desc: 'Mimikové jsou magičtí tvorové, kteří na sebe mohou vzít jakoukoli podobu. V kobkách si skoro vždy vybírají podobu truhly s pokladem, protože vědí, jak dobrodruha přilákat.',
  },
  Monk: {
    name: 'Trpasličí mnich',
    defenseVerb: 'odraženo',
    desc: 'Tito mniši jsou fanatici, kteří se zasvětili ochraně tajemství svého města před všemi cizinci. Nepoužívají zbroj ani zbraně a spoléhají jen na umění boje beze zbraně.',
    disarm: '{name} ti vyráží z rukou zbraň: {weapon}!',
  },
  Piranha: {
    name: 'Obří piraňa',
    desc: 'Tyto masožravé ryby v podzemních jezírkách přirozeně nežijí. Byly vyšlechtěny speciálně k ochraně zatopených pokladnic.',
  },
  Rat: {
    name: 'Krysa',
    desc: 'Vačnaté krysy jsou agresivní, ale dost slabí obyvatelé stok. Nebezpečné mohou být jen ve velkém počtu.',
  },
  Scorpio: {
    name: 'Štír',
    desc: 'Tato obrovská, pavoukovcům podobná démonická stvoření se za každou cenu vyhýbají boji zblízka a z velké dálky střílejí mrzačící zoubkované hroty.',
  },
  Senior: {
    name: 'Mnich senior',
  },
  Shaman: {
    name: 'Gnollí šaman',
    desc: 'Nejinteligentnější gnollové dokážou ovládnout šamanskou magii. Gnollí šamani dávají přednost bojovým kouzlům, aby vyrovnali nedostatek síly, a bez váhání je použijí i na ty, kdo zpochybňují jejich postavení v kmeni.',
    lightning: 'Zabíjí tě blesk ({name})...',
  },
  Shielded: {
    name: 'obrněný zuřivec',
    defenseVerb: 'blokováno',
  },
  Skeleton: {
    name: 'Kostlivec',
    defenseVerb: 'blokováno',
    desc: 'Kostlivci se skládají z kostí nešťastných dobrodruhů a obyvatel kobky, oživených vyzařováním zlé magie z hlubin. Když utrpí dost velké poškození, rozpadnou se ve výbuchu kostí.',
    explosion: 'Zabil tě výbuch kostí...',
  },
  Spinner: {
    name: 'Předivec',
    desc: 'Tito zelenaví chlupatí jeskynní pavouci se vyhýbají přímému boji a raději čekají opodál, zatímco jejich oběť zapletená do vyloučené pavučiny pomalu umírá na jejich jedovaté kousnutí.',
  },
  Statue: {
    name: 'Oživlá socha',
    desc: 'Na pohled je to jen další ošklivá socha v této kobce, jenže ji prozrazují rudě žhnoucí oči. Socha sama je z kamene, ale _{weapon}_ v jejích rukou vypadá skutečně.',
  },
  Succubus: {
    name: 'Sukuba',
    desc: 'Sukuby jsou démonky, které vypadají jako svůdné (poněkud goticky laděné) dívky. Svou magií dokáže sukuba okouzlit hrdinu, který pak nemůže na nic útočit, dokud kouzlo nevyprchá.',
  },
  Swarm: {
    name: 'Roj much',
    defenseVerb: 'úhyb',
    desc: 'Smrtící roj much rozzlobeně bzučí. Každý nemagický útok rozdělí mouchy na dva menší, ale stejně nebezpečné roje.',
  },
  Tengu: {
    name: 'Tengu',
    desc: 'Tengu jsou členy starobylého klanu vrahů, který se také nazývá Tengu. Tito vrazi jsou známí hojným používáním shurikenů a pastí.',
    otherName: 'vzpomínka na Tengua',
    freeAtLast: 'Konečně volnost...',
    gotcha: '{hero}! Mám tě!',
  },
  Thief: {
    name: 'Šílený loupežník',
    desc: 'Hlubší podlaží kobky byla odedávna úkrytem všemožných zločinců. Ne všichni z nich si při dlouhém pobytu daleko od denního světla dokázali zachovat jasnou mysl. Tito šílení loupežníci a bandité už dávno zapomněli, kdo jsou a proč kradou.',
    stole: '{name} ti krade předmět: {item}!',
    carries: '\n\n{name} nese předmět: _{item}_. Pochopitelně kradený.',
  },
  Warlock: {
    name: 'Trpasličí čaroděj',
    desc: 'Když se zájem trpaslíků přesunul od strojírenství k tajemným uměním, chopili se ve městě moci čarodějové. Začínali s magií živlů, ale brzy přešli k démonologii a nekromancii.',
    shadowBolt: 'Zabíjí tě stínová střela ({name})...',
  },
  Wraith: {
    name: 'Přízrak',
    defenseVerb: 'úhyb',
    desc: 'Přízrak je pomstychtivý duch hříšníka, jehož hrob nebo hrobka byly narušeny. Tuto přízračnou entitu je s běžnou zbraní velmi těžké zasáhnout.',
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'ozvěna Yog-Dzewy',
    desc: 'Yog-Dzewa je Starý bůh, mocná bytost z říší chaosu. Před sto lety dávní trpaslíci jen těsně vyhráli válku proti jeho armádě démonů, samotného boha však zabít nedokázali. Místo toho ho uvěznili v síních pod svým městem v domnění, že je příliš slabý na to, aby ještě někdy povstal.',
    hope: 'Naděje je iluze...',
  },
  RottingFist: {
    name: 'Hnijící pěst',
  },
  BurningFist: {
    name: 'Hořící pěst',
  },
  Larva: {
    name: 'Červ starého boha',
  },
} satisfies Translation<typeof en, 'cs'>;
