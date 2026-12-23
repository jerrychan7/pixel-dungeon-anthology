// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Vi aŭdas, ke io mortis malproksime',
    description: 'La vera priskribo baldaŭ venos!',
    yell: '{name}: “{line}” ',
    exp: '{exp} SP',
  },
  Sleeping: {
    status: '{name}: dormas',
  },
  Wandering: {
    status: '{name}: vagas',
  },
  Hunting: {
    status: '{name}: ĉasas',
  },
  Fleeing: {
    status: '{name}: fuĝas',
  },
  Passive: {
    status: '{name}: pasivas',
  },
  Acidic: {
    name: 'acidoskorpio',
  },
  Albino: {
    name: 'rato albina',
  },
  Bandit: {
    name: 'freneza bandito',
  },
  Bat: {
    name: 'vampira vesperto',
    defenseVerb: 'evitita',
    desc: 'Ĉi tiuj viglaj kaj obstinaj loĝantoj de kavernaj volboj povas venki multe pli grandajn kontraŭulojn, restarigante sian sanon per ĉiu sukcesa atako.',
  },
  Brute: {
    name: 'bruta gnolo',
    desc: 'Brutaj gnoloj estas la plej grandaj, fortaj kaj fortikaj el ĉiuj gnoloj. Grave vunditaj, ili berserkiĝas kaj kaŭzas ankoraŭ pli da damaĝo al siaj malamikoj.',
    enraged: '{name} furioziĝas!',
    enragedStatus: 'kolera',
  },
  Crab: {
    name: 'kloakara krabo',
    defenseVerb: 'repuŝita',
    desc: 'Ĉi tiuj egaj kraboj estas ĉe la supro de la nutroĉeno en la kloakaro. Ili estas ekstreme rapidaj, kaj ilia dika ekstera skeleto povas elteni pezajn batojn.',
  },
  CursePersonification: {
    name: 'enkorpiĝo de malbeno',
    desc: 'Ĉi tiu kreaĵo similas al la trista fantomino, sed ĉirkaŭ ĝi kirliĝas mallumo. Ĝia vizaĝo esprimas malesperon.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Ĉi tiun maŝinon kreis la gnomoj antaŭ pluraj jarcentoj. Poste la gnomoj komencis anstataŭigi maŝinojn per golemoj, fajridoj kaj eĉ demonoj. Fine tio kondukis ilian civilizon al dekadenco. DM-300 kaj similaj maŝinoj estis kutime uzataj por konstruado kaj minado, kaj kelkfoje por defendo de la urbo.',
    otherName: 'DM-350',
    repairs: 'DM-300 riparas sin!',
    missionFailed: 'Misio malsukcesis. Malŝaltiĝo.',
    unauthorised: 'Nerajtigitaj personoj detektitaj.',
  },
  Elemental: {
    name: 'fajrido',
    desc: 'Vagantaj fajridoj estas kromprodukto de la alvokado de pli grandaj estaĵoj. Ilia naturo estas tro ĥaosa por ke eĉ la plej potenca demonologo povu regi ilin.',
  },
  Eye: {
    name: 'fiokulo',
    desc: 'Unu el la aliaj nomoj de ĉi tiu demono estas “globo de malamo”, ĉar vidante malamikon, ĝi senpripense uzas sian mortigan rigardon, ofte ignorante siajn aliancanojn kaj vundante ilin.',
    deathgaze: 'La mortiga rigardo de {name} mortigis vin…',
  },
  FetidRat: {
    name: 'haladza rataĉo',
    defenseVerb: 'evitita',
    desc: 'Ĉi tiu kangureca rato estas multe pli granda ol ordinara. Ĝin ĉirkaŭas fetora nubo.',
  },
  Gnoll: {
    name: 'skolta gnolo',
    desc: 'Gnoloj estas hienaj kvazaŭ-homaj bestoj. Ili loĝas en kloakaro kaj subteraĵo, de tempo al tempo ili riskas ataki la supraĵon. Skoltaj gnoloj estas ordinaraj anoj de gnolaroj, ili estas nek tiel fortaj kiel brutuloj nek tiel inteligentaj kiel ŝamanoj.',
  },
  Golem: {
    name: 'golemo',
    defenseVerb: 'blokita',
    desc: 'La gnomoj provis kunigi sian scion pri mekanismoj kun sia novakirita povo ligi elementojn. Ili uzis spiritojn de la tero kiel la “animon” de la mekanikaj korpoj de golemoj, kiujn oni opiniis la plej regeblaj el ĉiuj. Malgraŭ tio, la plej eta eraro en la rito povis kaŭzi eksplodon de furiozo.',
  },
  Goo: {
    name: 'Ŝmiraĵego',
    desc: 'Malmulto estas konata pri Ŝmiraĵego. Tre eblas, ke ĝi eĉ ne estas kreaĵo, sed pli ĝuste amasiĝo de substancoj el la kloakaro, kiu akiris rudimentojn de libera volo.',
    spawnName: 'ido de Ŝmiraĵego',
    pumping: 'Ŝmiraĵego pumpas sin mem!',
    glurp: 'kluk… kluk…',
    glurpGlurp: 'KLUK-KLUK!',
  },
  King: {
    name: 'Reĝo de Gnomoj',
    defenseVerb: 'repuŝita',
    desc: 'La lasta reĝo de la gnomoj estis konata pro sia profunda kompreno de la procezoj de vivo kaj morto. Li persvadis siajn korteganojn partopreni en rito, kiu devis doni al ili eternan junecon. Fine nur li akiris ĝin – kaj krome armeon de nemortintoj.',
    otherName: 'nemortinta Reĝo de Gnomoj',
    cannotKill: 'Vi ne povas mortigi min, {hero}… Mi estas… senmorta…',
    arise: 'Leviĝu, sklavoj!',
    howDare: 'Kiel vi aŭdacas!',
  },
  Undead: {
    name: 'nemortinta gnomo',
    defenseVerb: 'blokita',
    desc: 'Ĉi tiuj nemortintaj gnomoj, levitaj per la volo de la Reĝo de Gnomoj, estis liaj korteganoj. Ili aspektas kiel skeletoj kun miriga kvanto da vizaĝharoj.',
  },
  Mimic: {
    name: 'imitulo',
    desc: 'Imituloj estas magiaj kreaĵoj, kiuj povas preni ajnan formon laŭplaĉe. En labirintoj ili preskaŭ ĉiam elektas la formon de trezorkofro, ĉar ili scias, kiel logi aventuriston.',
  },
  Monk: {
    name: 'gnoma monaĥo',
    defenseVerb: 'repuŝita',
    desc: 'Ĉi tiuj monaĥoj estas fanatikuloj, kiuj dediĉis sin al la protektado de la sekretoj de sia urbo kontraŭ ĉiuj fremduloj. Ili uzas nek defendaĵojn nek armilojn, fidante nur al la arto de senarmila batalo.',
    disarm: '{name} elbatis la armilon el viaj manoj: {weapon}!',
  },
  Piranha: {
    name: 'piranjego',
    desc: 'Ĉi tiuj karnovoraj fiŝoj ne estas naturaj loĝantoj de subteraj lagetoj. Oni bredis ilin speciale por gardi inunditajn trezorejojn.',
  },
  Rat: {
    name: 'kangureca rato',
    desc: 'Kangurecaj ratoj estas agresemaj, sed sufiĉe malfortaj loĝantoj de la kloakaro. Danĝeraj ili estas nur multnombre.',
  },
  Scorpio: {
    name: 'skorpio',
    desc: 'Ĉi tiuj egaj araneecaj demonaj estaĵoj ĉiel evitas proksiman batalon, pafante de malproksime kripligajn dentitajn dornojn.',
  },
  Senior: {
    name: 'supera monaĥo',
  },
  Shaman: {
    name: 'ŝamana gnolo',
    desc: 'La plej inteligentaj gnoloj povas majstri ŝamanan magion. Gnolaj ŝamanoj preferas batalsorĉojn por kompensi mankon de forto kaj ne hezitas uzi ilin kontraŭ tiuj, kiuj pridubas ilian rangon en la tribo.',
    lightning: 'La fulmo de {name} mortigis vin…',
  },
  Shielded: {
    name: 'ŝildhava bruta gnolo',
    defenseVerb: 'blokita',
  },
  Skeleton: {
    name: 'skeleto',
    defenseVerb: 'blokita',
    desc: 'Skeletoj konsistas el ostoj de malbonŝancaj aventuristoj kaj loĝantoj de la labirinto, vivigitaj per emanaĵoj de malbona magio el la profundoj. Kiam ili estas sufiĉe difektitaj, ili diseriĝas en eksplodo de ostoj.',
    explosion: 'Vi estis mortigita de eksplodo de ostoj…',
  },
  Spinner: {
    name: 'kaverna ŝpinisto',
    desc: 'Ĉi tiuj verdetaj vilaj kavernaj araneoj evitas rektan batalon, preferante atendi en distanco, dum ilia viktimo, implikita en ilia araneaĵo, malrapide mortas pro ilia venena mordo.',
  },
  Statue: {
    name: 'vivigita statuo',
    desc: 'Vi pensus, ke ĝi estas nur plia malbela statuo de ĉi tiu labirinto, sed ĝiaj ruĝe ardantaj okuloj perfidas ĝin. Kvankam la statuo mem estas ŝtona, ĝia armilo, _{weapon}_, aspektas vera.',
  },
  Succubus: {
    name: 'sukubo',
    desc: 'Sukuboj estas demonoj, kiuj aspektas kiel delogaj (en iom gotika maniero) knabinoj. Per sia magio sukubo povas ĉarmi heroon, kiu ne povos ataki ion ajn, ĝis la ĉarmo forpasos.',
  },
  Swarm: {
    name: 'muŝaro',
    defenseVerb: 'evitita',
    desc: 'La minaca araĉo da muŝoj zumas furioze. Ĉiu ne-magia atako disigos ĝin al du malpli nombraj sed egale danĝeraj muŝaroj.',
  },
  Tengu: {
    name: 'Tenguo',
    desc: 'Tenguo estas ano de antikva klano de murdistoj, kiu ankaŭ nomiĝas Tenguo. Tiuj murdistoj estas konataj pro la vasta uzado de ĵetponardoj kaj kaptiloj.',
    otherName: 'memoro pri Tenguo',
    freeAtLast: 'Fine libera…',
    gotcha: 'Mi kaptis vin, {hero}!',
  },
  Thief: {
    name: 'freneza ŝtelisto',
    desc: 'La pli profundaj keletaĝoj de la labirinto ĉiam estis kaŝejo por ĉiaspecaj krimuloj. Ne ĉiuj el ili povis konservi klaran menson dum la longa vivo tiel for de la taglumo. Antaŭ longe ĉi tiuj frenezaj ŝtelistoj kaj banditoj forgesis, kiuj ili estas kaj kial ili ŝtelas.',
    stole: '{name} ŝtelis de vi aĵon: {item}!',
    carries: '\n\n{name} kunportas aĵon: _{item}_. Evidente ŝtelitan.',
  },
  Warlock: {
    name: 'gnoma sorĉisto',
    desc: 'Kiam la interesoj de la gnomoj transiris de inĝenierado al sekretaj artoj, sorĉistoj ekregis en la urbo. Ili komencis per elementa magio, sed baldaŭ transiris al demonologio kaj nekromancio.',
    shadowBolt: 'La ombrosago de {name} mortigis vin…',
  },
  Wraith: {
    name: 'fifantomo',
    defenseVerb: 'evitita',
    desc: 'Fifantomo estas venĝema spirito de pekinto, kies tombo estis profanita. Ĉar ĝi estas etereca estaĵo, estas ege malfacile frapi ĝin per ordinara armilo.',
  },
  Yog: {
    name: 'Jog-Dzeva',
    otherName: 'eĥo de Jog-Dzeva',
    desc: 'Jog-Dzeva estas Malnova Dio, potenca estaĵo el la regnoj de ĥaoso. Antaŭ jarcento la antikvaj gnomoj apenaŭ venkis en la milito kontraŭ ĝia armeo de demonoj, sed ne povis mortigi la dion mem. Anstataŭe ili enkarcerigis ĝin en la haloj sub sia urbo, kredante ĝin tro malforta por iam releviĝi.',
    hope: 'Espero estas iluzio…',
  },
  RottingFist: {
    name: 'putranta pugno',
  },
  BurningFist: {
    name: 'flamiga pugno',
  },
  Larva: {
    name: 'dia larvo',
  },
} satisfies Translation<typeof en, 'eo'>;
