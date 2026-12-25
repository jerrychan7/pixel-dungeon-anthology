import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    'La malsato estas kontrolata komence de ludo kaj poste post ĉiuj {interval} temperoj ({rogue}: {rogueInterval}), kaj ĉiu kontrolo pliigas ĝin je {step}. Ĉe {hungry} vi estas malsata, ĉe {starving} malsatega. Dum vi estas malsatega, ĉiu kontrolo havas ŝancon de {chance} forpreni {damage} poenton de sano.',
  eating: 'Manĝi ajnan manĝaĵon daŭras {eat} temperojn.',
  seeds: {
    title: 'Semoj kaj iliaj plantoj',
    use: 'Por kreskigi la planton, ĵetu semon aŭ plantu ĝin ĉe viaj piedoj, kio daŭras {turns} temperon. La nova planto ne efikas tuj, eĉ sub kreaĵo aŭ sub vi: poste io devas paŝi aŭ fali sur tiun ĉelon. Ĝi efikas unu fojon, kiam kreaĵo iranta sur la tero aŭ aĵo tuŝas ĝin, kaj poste velkas. Ŝvebantaj kaj flugantaj kreaĵoj pasas super ĝi.',
    alchemy:
      'Por ricevi eliksiron, kuiru almenaŭ tri semojn en {pot}. La ŝanco de hazarda eliksiro egalas al unu dividita per la nombro de semoj ({random} ĉe tri); alie la speco estas elektata proporcie al tio, kiom da semoj de ĉiu speco vi enmetis.',
    grass:
      'Sen {ring}, tretado de {grass} donas hazardan semon en {chance} de la okazoj. Plibonigita ringo altigas tiun ŝancon; kun ringo de nivelo sub nulo falas nek semoj nek roso. En la defio “{noHerbalism}” vi ricevas nenion.',
    warden:
      '{warden}, paŝante sur planton, ricevas la efikon {barkskin} kun forto egala al triono de la maksimuma sano (rondigite malsupren), kaj velkanta planto povas postlasi semon ({seed}) aŭ roseron ({dew}). Ankaŭ tretado de {grass} donas la efikon {barkskin} kun la sama forto.',
    common:
      'Por semo vi ricevas {price} orerojn. Hazarda semo estas de difinita speco en {chance} de la okazoj (neniam {rotberry}), kaj en ordinara keletaĝo vi trovas difinitan specon en ĉirkaŭ {found} de la okazoj.',
    shop: 'Se {shopkeeper} estas trafita de la fajro, malvarmo aŭ gaso de planto, li foriras, kaj la varoj malaperas.',
  },
  restores: 'Forigata malsato',
  points: '{points}',
  warriorMage:
    'Manĝado de iu ajn manĝaĵo en ĉi tiu listo ankaŭ redonas al {warrior} {heal} poentojn de sano kaj donas al ĉiu vergo de {mage} unu ŝargon.',
  perFloor:
    'En ĉiu ordinara keletaĝo estas metata unu manĝaĵo, kaj la ŝanco, ke tiu manĝaĵo estas de ĉi tiu speco, estas {chance}. La supra ŝanco trovi ĝin estas kalkulita el multaj generitaj ludoj, do ĝi povas iomete diferenci. En la defio “{noFood}” la manĝaĵo fariĝas oro.',
  alchemy: 'Tri semoj de ĉi tiu speco en {pot} rezultigas la aĵon {potion} kun ŝanco de {chance}.',
  alchemyRotberry:
    'Unu semo de ĉi tiu speco kun du aliaj semoj en {pot} rezultigas la aĵon {potion} kun ŝanco de {chance}. Ĝi estas aĵo por tasko: se vi kuiras el ĝi eliksiron, vi ne plu povas plenumi la taskon.',
  startsWith: 'Ĉiu heroo komencas la ludon kun unu.',
  unsellable: 'Ne vendeblaj: {list}.',
  kept: 'Konservataj, kiam {ankh} revivigas vin: {list}.',
  poisonByDepth: 'Damaĝo de la veneno laŭ keletaĝo:',
  poisonByHealth: 'Damaĝo de la veneno laŭ via maksimuma sano:',
  head: {
    effect: 'Kio okazas',
    maxHealth: 'Maksimuma sano',
    pile: 'Oro en unu stako',
    healed: 'Resanigo',
    drops: 'Roseroj en la flakono',
    healedShare: 'Resanigo (parto de la maksimuma sano)',
    class: 'Klaso',
    ways: 'Elektu unu el',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Nenio alia',
    upTo: '{buff}, maksimume dum {turns}',
    heal: 'Redonas {percent} de la maksimuma sano',
    cure: 'Forigas: {list}',
    barkskin: '{buff} (forto: {percent} de la maksimuma sano, malkreskanta ĉiun temperon)',
  },
  rules: 'Ĝeneralaj reguloj',
  found: {
    normal: 'ordinaraj keletaĝoj',
    depth: 'keletaĝo {list}',
    depths: 'keletaĝoj {list}',
    others: 'aliaj keletaĝoj',
    about: '{where}, ĉirkaŭ {chance}',
    sure: '{where}, ĉiam',
  },
  bagSlot: 'La sako mem okupas unu lokon en via dorsosako.',
  slots: 'Lokoj',
  holds: 'Povas enhavi: {list}.',
  byHealthPoison: 'pli longe ĉe pli alta maksimuma sano',
  byHealthBarkskin: 'la forto dependas de la maksimuma sano',
  byDepth: 'pli longe en pli profundaj keletaĝoj',
  bombSurvivor: 'se la eksplodo ne mortigas ĝin',
  tomeFury: 'se vi, grave vundita, elektas berserkon',
  untilMoved: 'dum senmova staro',
  wardenAnyPlant: 'gardistino paŝas sur ajnan planton',
  ChargrilledMeat: {
    '1': 'Farita el {meat} per brulado: kuŝante en fajro, la viando ĉiam rostiĝas. Dum vi havas la efikon {burning}, ĉiun temperon unu aĵo en via dorsosako (sed ne en la sakoj tie) estas hazarde elektata, kaj la viando rostiĝas nur, se ĝi estas elektita.',
  },
  OverpricedRation: {
    '1': 'En la defio “{noFood}” la vendejo ofertas oron anstataŭ ĝi.',
  },
  FrozenCarpaccio: {
    '1': 'Farita el {meat} per frostigo: kuŝante en frosta malvarmo, la viando ĉiam frostiĝas. Kiam vi ricevas la efikon {frost}, unu aĵo en via dorsosako (sed ne en la sakoj tie) estas hazarde elektata, kaj la viando frostiĝas nur, se ĝi estas elektita.',
  },
  MysteryMeat: {
    '1': 'Manĝi ĝin kruda povas malutili al vi. El bruligo rezultas {grilled}, el frostigo {carpaccio}; neniu el la du estas malutila.',
  },
  Firebloom: {
    Seed: {
      '1': 'Ekbruligas sian ĉelon, kaj kreaĵo tie ricevas la efikon {burning} por maksimume {burnTurns} temperoj. La fajro disvastiĝas al brulemaj aĵoj.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Frostigas sian ĉelon kaj la ĉirkaŭajn ĉelojn, kiuj ne baras la vidon (maksimume {cells} ĉelojn): kreaĵoj tie ricevas la efikon {frost} por {frostTurns} temperoj aŭ ĝis ili ricevas damaĝon. Ĝi ankaŭ estingas fajron, kaj {meat} sur la tero fariĝas {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'La kreaĵo, kiu paŝas sur ĝin, ricevas la efikon {poisoned}. Aĵo nur velkigas ĝin.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'Kiam kreaĵo paŝas sur ĝin, ĝi eligas disvastiĝantan nubon; ĉiu en ĝi ricevas la efikon {vertigo} por {vertigoTurns} temperoj. Aĵo ne aktivigas la nubon.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'La kreaĵo, kiu paŝas sur ĝin, ricevas la efikon {herbal}: {healPercent} de la maksimuma sano post ĉiuj {every} temperoj, ĝis ĝi moviĝas aŭ havas plenan sanon.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'La kreaĵo, kiu paŝas sur ĝin, ricevas la efikon {herbalArmor}, kiu daŭras, dum ĝi ne moviĝas. Por la heroo ĝi sorbas damaĝon de atakoj, entute ĝis {blockPercent} de la maksimuma sano; ĝi ne haltigas venenon aŭ fajron kaj ne efikas por monstroj.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Teleportas la kreaĵon, kiu paŝas sur ĝin, al hazarda loko en la sama keletaĝo. Ĝi efikas ankaŭ al monstroj.',
      '2': 'Nenio estas teleportata en {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} aŭ en la lasta keletaĝo.',
    },
  },
  Rotberry: {
    Seed: {
      '1': 'Aĵo por la tasko de {wandmaker}: reportu la semon, kaj vi ricevos vergon. Kiam vi prenas ĝin, ĉiuj monstroj en la keletaĝo venas al vi.',
      '2': 'La kreskinta planto eligas toksan gason kaj denove faligas sian semon, kaj la kreaĵo, kiu tuŝis ĝin, ricevas la efikon {roots} por {rootsTurns} temperoj.',
    },
  },
  IronKey: {
    '1': 'Malŝlosas ŝlositan pordon en la keletaĝo, kie ĝi estis trovita. Ĝi kuŝas en la sama keletaĝo kiel la pordo de unu el ĉi tiuj ĉambroj: {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue} aŭ {armory}. La ŝlosilo de la ĉambro {pit} estas en la skeletaj restaĵoj tie kaj ebligas al vi eliri.',
    '2': 'Ankaŭ la pordo de la ĉefmonstra areno en {floor10} estas ŝlosita; ĝia ŝlosilo estas en kofro en la ĉambro antaŭ la areno.',
  },
  GoldenKey: {
    '1': 'Malŝlosas ŝlositan kofron aŭ kristalan kofron en la sama keletaĝo. Ĝi ekzistas nur, kiam en {vault} estas ŝlosita kofro aŭ kristalaj kofroj; en iuj trezorejoj la premio simple kuŝas sur piedestalo. Ankaŭ por du kristalaj kofroj estas nur unu ŝlosilo, do vi ricevas la enhavon de nur unu el ili.',
  },
  SkeletonKey: {
    '1': 'Faligas ĝin ĉefmonstro; ĝi malŝlosas la vojon malsupren en la ĉefmonstra keletaĝo.',
  },
  Keyring: {
    '1': 'La ŝlosiloj mem iras en ĝin.',
    '2': 'Kiam {ankh} revivigas vin, la ŝlosilringo kaj ĉiuj ŝlosiloj en ĝi perdiĝas.',
  },
  ScrollHolder: {
    '1': 'Skribrulaĵoj en ĝi ne povas forbruli, kiam vi ekbrulas.',
    '2': 'En la defio “{noScrolls}” la vendejo ofertas oron anstataŭ ĝi.',
  },
  SeedPouch: {
    '1': 'Kiam vi aĉetas ĝin, la semoj, kiujn vi jam portas, moviĝas en ĝin, kaj novaj semoj mem iras tien.',
    '2': 'En la defio “{noHerbalism}” la vendejo ofertas oron anstataŭ ĝi.',
  },
  WandHolster: {
    '1': 'Vergoj en ĝi plu reŝargiĝas.',
  },
  CorpseDust: {
    '1': 'Ĝin volas {wandmaker}, kaj por ĝi li donas unu el du vergoj. Ĝi kuŝas en skeletaj restaĵoj en la keletaĝo.',
    '2': 'Ĝi estas malbenita: malfermo de la restaĵoj, kiuj enhavas ĝin, liberigas la monstron {wraith}. Se ne estas loko por la monstro, vi perdas {curseDamage} de via nuna sano.',
  },
  PhantomFish: {
    '1': 'Ĝin volas {wandmaker}, kaj por ĝi li donas unu el du vergoj. Ĝi estas kaŝita en akvo en la keletaĝo.',
    '2': 'Vi povas anstataŭe manĝi ĝin kaj ricevi la efikon {invisibility} por {invisibilityTurns} temperoj, sed tiam ĝi ne plu ekzistas.',
  },
  DriedRose: {
    '1': 'Ĝin volas {ghost}, kaj por ĝi ŝi donas armilon aŭ defendaĵon. Post kiam vi akceptis la taskon, unu el la monstroj ({rat}, {gnoll} aŭ {crab}), kiujn vi mortigas en tiu keletaĝo, faligas ĝin, plej malfrue post {maxKills} mortigoj.',
  },
  RatSkull: {
    '1': 'Ĝin volas {ghost}, kaj por ĝi ŝi donas armilon aŭ defendaĵon. Post kiam vi akceptis la taskon, se vi mortigas monstron ({rat}, {gnoll} aŭ {crab}) en tiu keletaĝo, aperas {fetidRat}, kiu faligas ĝin.',
  },
  Pickaxe: {
    '1': '{blacksmith} pruntedonas ĝin por sia tasko kaj poste reprenas ĝin. Per ĝi oni minas ombran oron el la vejnoj en la kavernaj muroj; minado daŭras {mineTurns} temperojn (inkluzive de la kolektado de la oro) kaj pliigas la malsaton je {mineHunger}.',
    '2': 'Uzata kiel armilo, ĝi kaŭzas {damage} poentojn da damaĝo kaj postulas {strength} poentojn de povo. La alia versio de la tasko petas, ke vi makulu ĝin per sango, mortigante per ĝi la monstron {bat}.',
  },
  DarkGold: {
    '1': 'Kiam {blacksmith} petas ombran oron, alportu {wanted} pecojn kaj la aĵon {pickaxe}. Li prenas ĉiujn, eĉ la superfluajn. Rekompence {blacksmith} reforĝas unu fojon: vi elektas du samspecajn aĵojn, tiu kun pli alta nivelo pliboniĝas, kaj la alia malaperas. Ambaŭ devas esti identigitaj, ne malbenitaj kaj kun nivelo nulo aŭ pli alta.',
  },
  DwarfToken: {
    '1': 'Post kiam vi akceptis la taskon de {imp}, faligas ĝin la monstroj, kiujn li nomas: {golem} aŭ {monk}. Alportu {golems} ĵetonojn en la tasko pri {golem} aŭ {monks} en la tasko pri {monk}.',
    '2': 'La rekompenco estas malbenita ringo de nivelo +{rewardLow} aŭ +{rewardHigh}. Nur unu ĵetono estas prenata; la ceteraj restas ĉe vi.',
  },
  Amulet: {
    '1': 'Ĝi kuŝas en {lastFloor}. Preninte ĝin, vi povas fini la ludon per la aĵo mem, aŭ regrimpi kaj foriri per la ŝtuparo en la unua keletaĝo.',
  },
  Ankh: {
    '1': 'Kiam vi estas mortonta, unue estas eltrinkata plena {vial}; alie vi estas demandata, ĉu uzi la aĵon {ankh}. Vi revenas kun plena sano kaj kun malsato denove nula, konservante la surmetitajn aĵojn, la aĵojn por taskoj kaj aliajn specialajn aĵojn (sed ne la jenan: {rotberry}). Ĉio alia perdiĝas: la tuta oro, via progreso al la sekva nivelo kaj viaj sakoj kun ĉio en ili, do ankaŭ la ŝlosiloj en {keyring}. La surmetitaj aĵoj senmalbeniĝas.',
    '2': 'En ordinara keletaĝo vi revenas ĉe ĝia enirejo, kaj ĝiaj monstroj estas kreataj denove. Ŝlosiloj perditaj kun {keyring} ne reaperas, do la pordoj kaj kofroj de tiu keletaĝo, kiuj bezonis ilin, restas fermitaj. En ĉefmonstra keletaĝo la tuta keletaĝo estas kreata denove, kaj vi komencas ĉe ĝia enirejo.',
  },
  ArmorKit: {
    '1': 'Faligas ĝin {king}. Uzi ĝin daŭras {useTurns} temperojn. La nova klasa defendaĵo konservas la povo-postulon, la defendpovon kaj la skribaĵon de la malnova, kaj per ĝi vi povas uzi vian klasan kapablon.',
    '2': 'La defendpovo estas kopiata tia, kia ĝi estas en tiu momento: el rompita defendaĵo vi ricevas klasan defendaĵon, kies defendpovo restas malpliigita por ĉiam. Unue riparu la defendaĵon.',
  },
  Bomb: {
    '1': 'Eksplodas tie, kie ĝi falas, vundante tion, kio estas sur tiu ĉelo kaj sur la ĉirkaŭaj, inkluzive de vi, kaj detruante brulemajn aĵojn. La vunditoj, kiuj ne mortas, ricevas la efikon {paralysis} por {paralysisTurns} temperoj. Defendpovo malpliigas la damaĝon, kaj sorbo de la tuta damaĝo ankaŭ evitigas la efikon {paralysis}. Se {shopkeeper} estas trafita de la eksplodo, li foriras, kaj la varoj malaperas.',
    '2': 'Troviĝas en grupoj po {quantity}.',
    '3': 'Vi trovas ĝin en {armory}, kaj ĝi ankaŭ aperas inter hazardaj aĵoj en ordinaraj keletaĝoj (sur la planko aŭ en kofroj). La suba damaĝo estas kontraŭ kreaĵo sen defendpovo.',
  },
  Dewdrop: {
    '1': 'Vi prenas ĝin, paŝante sur ĝin, kaj ĝi tuj efikas: ĝi resanigas vin. Se via sano estas plena kaj vi portas neplenan aĵon {vial}, ĝi iras en la flakonon.',
  },
  DewVial: {
    '1': 'En ĉiu ludo aperas ĝuste unu, kuŝanta sur la planko ie de {firstFloor} ĝis {vialFloor}. Ĝi enhavas maksimume {size} roserojn; trinki daŭras {useTurns} temperon kaj malplenigas ĝin, kaj pli da roseroj resanigas neproporcie pli. Plena flakono estas aŭtomate eltrinkata, kiam vi estas mortonta.',
    '2': 'La kvanto de redonata sano estas rondigata supren.',
  },
  Gold: {
    '1': 'Kiam vi kolektas ĝin, ĝi aldoniĝas al via oro. Vi elspezas ĝin en vendejoj.',
  },
  Honeypot: {
    '1': 'Ĵetu aŭ frakasu ĝin por liberigi la kreaĵon {bee}, kiu batalas kontraŭ monstroj por vi. Ĝi perdas unu poenton de sano ĉiufoje, kiam ĝi agas, do ĝi ne daŭras longe.',
    '2': 'En {inGarden} de la okazoj estas unu en ĉambro {garden}. Ĝi ankaŭ aperas inter hazardaj aĵoj en ordinaraj keletaĝoj (sur la planko aŭ en kofroj).',
  },
  LloydsBeacon: {
    '1': 'Unue agordu ĝin, por marki la lokon, kie vi staras, kio daŭras {useTurns} temperon; poste revenu al tiu loko, eĉ el alia keletaĝo. La reveno forigas la markon, kaj la markilon eblas agordi denove.',
    '2': 'Ĝi ne funkcias en ĉefmonstraj keletaĝoj, nek kiam apud vi estas kreaĵo.',
  },
  TomeOfMastery: {
    '1': 'Legi ĝin donas al via heroo specialiĝon kaj daŭras {turns} temperojn; vi ne povas legi, dum vi estas blindumita. Dua tomo ebligas ŝanĝi al la alia specialiĝo.',
    '2': 'Herooj, kiuj jam gajnis la ordenon de majstreco de la klaso, komencas kun unu. Ankaŭ {tengu} faligas unu, krom se vi havas la ordenon kaj ankoraŭ ne elektis specialiĝon.',
    '3': 'Se vi elektas la specialiĝon {berserker}, kiam via sano estas {furyBelow} aŭ malpli, vi tuj ricevas la efikon Furiozo.',
  },
  Torch: {
    '1': 'Ekbruligi ĝin daŭras {useTurns} temperon kaj donas la efikon {light} por {lightTurns} temperoj: vi vidas almenaŭ {viewDistance} ĉelojn for. Tio gravas en la Demonaj Haloj, kie vi vidas des malpli, ju pli profunde vi iras. Tie en ĉiu keletaĝo kuŝas unu, krom en la vendeja kaj en la ĉefmonstra.',
  },
  Weightstone: {
    '1': 'Uzu ĝin sur proksimbatala armilo aŭ bumerango, kio daŭras {useTurns} temperojn, kaj elektu: {accuracy} pli da precizo aŭ atakojn, kiuj daŭras {delay} malpli longe. Ĝi ankaŭ restarigas la fortikecon de la armilo, kaj nova elekto anstataŭas la malnovan.',
  },
  grassDew:
    'Sen {ring}, tretado de {grass} donas roseron en {chance} de la okazoj. Plibonigita ringo altigas tiun ŝancon; ringo kun nivelo sub nulo nuligas ĝin. Ankaŭ en la defio “{noHerbalism}” vi ricevas nenion.',
} satisfies WikiTranslation<typeof en>;
