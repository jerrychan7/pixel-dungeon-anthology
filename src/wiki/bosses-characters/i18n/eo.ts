import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler: 'Ĉi tiu paĝo montras, kiel ĉiu ĉefmonstro batalas, ĝiajn nombrojn kaj faligaĵojn.',
  generalRules: 'Ĝeneralaj reguloj',
  resistNote:
    'Rezisto: la damaĝo el tiu fonto estas hazarda, inter nulo kaj la plena valoro. Imuneco: tute neniu efiko.',
  bossHitNote:
    'La ŝancoj trafi en ĉi tiu paĝo validas por batalisto sen ekipaĵo, kies nivelo egalas la numeron de la keletaĝo.',
  wipeNote: 'Skribrulaĵo de ekstermo ne mortigas la kvin ĉefmonstrojn nek la du pugnojn.',
  resists: 'Rezistas al',
  immune: 'Imuna al',
  toxicGas: 'toksa gaso',
  sleep: 'magia dormo',
  special: 'Konduto',
  quest: 'Tasko',
  reward: 'Rekompenco',
  oneOf: 'Unu el',
  army: 'Nemortintaj gnomoj',
  fistsAlive: 'Vivantaj pugnoj',
  damageTaken: 'Ricevata damaĝo',
  lifeDamage: 'Keletaĝo, kie rompiĝis la mielujo',
  onHit: 'kiam ĝia atako trafas',
  rockCondition: 'ĉe ĉiu ĝia paŝo, se vi staras apud ĝi',
  tomeCondition:
    'Ne falas, se ĉi tiu klaso jam havas la ordenon de majstreco kaj vi ankoraŭ ne elektis specialiĝon: tiam vi komencas la ludon kun la libro.',
  thornsCondition: 'ĉiam +{level}',
  ghostWeaponCondition: 'se vi elektas la armilon',
  ghostArmorCondition: 'se vi elektas la defendaĵon',
  wandCondition: 'unu el la du proponataj vergoj; vi prenas unu',
  pickaxeCondition: 'pruntita por la tasko kaj reprenita',
  gooArena: 'Post kiam ĝi ekmoviĝas, akvo inundas la ŝtuparon supren ĝis ĝia morto.',
  gooWater: 'Starante en akvo, ĝi pliigas sian sanon je {healing} en ĉiu tempero.',
  gooOoze: 'Ĝiaj batoj havas ŝancon de {chance} kaŭzi al vi la efikon {effect}.',
  gooPump:
    'Kiam ĝi povus ataki, ĝi havas ŝancon de {chance} anstataŭe pumpi sin dum {turns} temperoj.',
  gooBlow:
    'La pumpita atako kaŭzas {damage} poentojn da damaĝo. Apud vi ĝi trafas kun ŝanco de {adjacent}; de unu ĉelo pli malproksime ĝi transsaltas al vi, kun ŝanco de {leap}.',
  gooCancel: 'Se vi eliras el ĝia atingo, la pumpado nuliĝas.',
  tenguArena: 'Ĝi aperas, kiam vi eniras ĝian ĉambron; la pordo restas ŝlosita, ĝis Tenguo mortas.',
  tenguRange: 'Ĝi ĵetas de ajna distanco laŭ libera rekta linio.',
  tenguJump:
    'Kiam ĝi vidas sian celon, sed ne povas ataki ĝin, ĝi teleportiĝas anstataŭ marŝi. Ekde sia atako numero {n}, se vi staras apud ĝi, ĝi teleportiĝas for anstataŭ ataki kaj rekomencas la kalkulon.',
  tenguTraps:
    'Ĉiu teleportiĝo povas ŝanĝi kelkajn neaktivajn kaptilojn en videblajn venen-sagetajn kaptilojn. La ringo laŭ la muroj neniam ŝanĝiĝas.',
  dmArena:
    'Ĝi aperas, kiam vi forlasas la komencan ĉambron, kaj la reen-vojo estas fermita, ĝis ĝi mortas.',
  dmGas: 'Ĝi eligas toksan gason tie, kie ĝi staras, kaj estas imuna al ĝi.',
  dmRocks:
    'Ĉe ĉiu paŝo ĝi faligas rokojn sur unu el la ĉeloj ĉirkaŭ si. Difinita ĉelo estas trafata kun ŝanco de {chance}; kiu staras tie, tiu estas paralizita por {turns} temperoj.',
  dmStay: 'Dum ĝi estas apud vi, ĝi ne marŝas.',
  dmRepair:
    'Paŝinte sur neaktivan kaptilon, ĝi riparas sin je hazarda kvanto, malpli granda ol la mankanta sano.',
  kingArena:
    'Li aperas, kiam vi forlasas la komencan ĉambreton; la pordo restas ŝlosita, ĝis li mortas.',
  kingSummon:
    'Dum li havas malpli da nemortintaj gnomoj ol permesite, li iras al piedestalo kaj alvokas anstataŭ ataki. Li alternas inter la du piedestaloj.',
  kingBlock:
    'Li ne povas alvoki, dum iu alia staras sur la piedestalo, kiun li volas. Sed se li atakas kontraŭulon starantan sur ĝi, li ŝanĝas al la alia piedestalo kaj povas alvoki tie, se ĝi estas libera.',
  kingArmy: 'Ju malpli da sano li havas, des pli da nemortintaj gnomoj li tenas:',
  kingAfter: 'Liaj nemortintaj gnomoj restas post lia morto.',
  undeadStun: 'Ĝiaj batoj havas ŝancon de {chance} paralizi vin por {turns} tempero.',
  yogArena:
    'Ĝi aperas kun siaj du pugnoj, kiam vi deiras de la ŝtuparo; la ŝtuparo supren malaperas, ĝis ĝi mortas.',
  yogStill:
    'Ĝi ne moviĝas kaj ne atakas. Kiam ĝi ricevas damaĝon, la pugnoj venas al ĝi. Mortigi ĝin mortigas ankaŭ la pugnojn.',
  yogShare: 'La pugnoj protektas ĝin:',
  yogReload:
    'Eraro konservita el la originalo: la nombro de pugnoj ne estas nuligata, kiam oni malfermas konservitan ludon. Se vi dum la batalo eliras al la titola ekrano kaj denove malfermas la ludon sen relanĉi Pixel Dungeon, Jog-Dzeva ricevas {reloaded} de la damaĝo; post la morto de ambaŭ pugnoj ĝi ankoraŭ ricevas {after}, ĝis vi relanĉas la programon.',
  yogAssassin:
    'La kroma damaĝo, kiun {assassin} kaŭzas per surpriza atako, efikas kontraŭ ĝi (vidu: {page}).',
  yogLarva:
    'Ĉiu proksimbatala aŭ ĵetita trafo sur ĝin naskas monstron {larva} apud ĝi, se estas loko.',
  fistWater:
    'Starante en akvo, ĝi pliigas sian sanon je {healing} en ĉiu tempero, eĉ super sian maksimumon.',
  fistFire: 'Ĝi tenas la ĉelojn ĉirkaŭ si brulantaj.',
  fistRanged:
    'Ĝi atakas ankaŭ de malproksime laŭ libera rekta linio, kun ŝanco de {chance} trafi. Tio daŭras duoble pli longe.',
  larvaBorn: 'Naskiĝas el {yog}, kiam proksimbatala aŭ ĵetita atako trafas ĝin.',
  noArmorReduce: 'Defendaĵo ne malpliigas la damaĝon de la defora atako.',
  floorsOnce: 'Maksimume unufoje en ludo, en unu el ĉi tiuj keletaĝoj (po {chance}): ',
  ghostKinds:
    'Unu el tri taskoj, po {chance}. Kalkuliĝas nur mortigoj en la keletaĝo de la fantomino.',
  ghostRose:
    '{item}: mortigu ratojn, gnolojn aŭ krabojn, ĝis unu el ili faligas ĝin. La unua mortigo havas ŝancon de {chance}, kaj necesas maksimume {max} mortigoj.',
  ghostRat:
    '{item}: post kiam vi akceptas, via sekva tia mortigo aperigas la monstron {rat}, kiu portas la aĵon.',
  ghostCurse:
    'Aŭ la fantomino petas liberigon: se vi konsentas, ŝi iĝas la monstro {curse}. Venku ĝin, poste parolu kun la fantomino.',
  ghostReward:
    'Elektu armilon aŭ defendaĵon. Ambaŭ estas difinitaj, kiam la fantomino aperas, kaj vi ricevas ilin identigitaj.',
  ghostEnchant:
    'La armilo estas ensorĉita kun ŝanco de ĉirkaŭ {weapon}, la defendaĵo havas skribaĵon kun ŝanco de {armor}.',
  ghostNoArmor:
    'En la defio “{challenge}” la proponata defendaĵo estas ŝtofa defendaĵo kun nivelo sub nulo.',
  ghostLevels: 'Nivelo de plibonigo, kun la samaj ŝancoj por la armilo kaj la defendaĵo:',
  ghostOdds:
    'Kiu peco ĝi estas, tio dependas de tio, kiom da ekzempleroj de {potion} la ludo ĝis tiam kreis: ju pli da ili, des pli verŝajna estas ekipaĵo, kiu postulas pli da povo. Partoj el {runs} generitaj ludoj:',
  wmKinds: 'Unu el tri taskoj. Ĉiu estas unue lotata kun ŝanco de {chance}:',
  wmBerry: '{item}: la planto kreskas ie en tiu keletaĝo.',
  wmDust: '{item}: en skeletaj restaĵoj en tiu keletaĝo.',
  wmFish:
    '{item}: kaŝita en la akvo. Se la keletaĝo havas pli ol {limit} akvajn ĉelojn, ĉi tiun taskon anstataŭas unu el la du aliaj.',
  wmShares: 'En tutaj ludoj la taskoj aperis jene:',
  wmReward:
    'Alportu ĝin kaj elektu unu el du vergoj: batalan aŭ nebatalan. Vi ne vidas, kiun, antaŭ ol vi elektas. La vergo estas identigita.',
  wandLevels: 'Nivelo de plibonigo de la vergo:',
  wmBattle: 'Batala vergo, unu el',
  wmOther: 'Nebatala vergo, unu el',
  bsKinds:
    'Unu el du taskoj, po {chance}. Li pruntas al vi la aĵon {pickaxe} kaj poste reprenas ĝin.',
  bsGold: {
    one: 'Alportu {n} pecon de {item}, elminitan per la pioĉo el la vejnoj en la kavernaj keletaĝoj. Li prenas la tutan kvanton, kiun vi portas.',
    other:
      'Alportu {n} pecojn de {item}, elminitajn per la pioĉo el la vejnoj en la kavernaj keletaĝoj. Li prenas la tutan kvanton, kiun vi portas.',
  },
  bsMine:
    'Elmini unu vejnon daŭras {turns} temperojn (inkluzive de la kolekto) kaj pliigas la malsaton je {hunger}, krom se vi jam malsategas (vidu: {page}).',
  bsBlood:
    'Aŭ makulu la pioĉon per sango: surmetu ĝin kaj donu la mortigan baton al la monstro {bat}.',
  bsReward:
    'Post la tasko, unufoje: reforĝu du aĵojn de la sama speco, kio daŭras {turns} temperojn. Tiu kun la pli alta nivelo (la unua, se ili egalas) gajnas unu nivelon, kaj la alia estas detruata. Ambaŭ devas esti identigitaj, ne malbenitaj, kun nivelo nulo aŭ pli alta, kaj plibonigeblaj.',
  impKinds: 'Unu el du taskoj, po {chance}. Ĵetonoj falas nur post kiam vi akceptis.',
  impGolems: {
    one: 'Kontraŭ golemoj: alportu {n} pecon de {item}. Ĉiu golemo faligas unu.',
    other: 'Kontraŭ golemoj: alportu {n} pecojn de {item}. Ĉiu golemo faligas unu.',
  },
  impMonks: {
    one: 'Kontraŭ monaĥoj: alportu {n} pecon de {item}. Ĉiu monaĥo faligas unu.',
    other: 'Kontraŭ monaĥoj: alportu {n} pecojn de {item}. Ĉiu monaĥo faligas unu.',
  },
  impTake: {
    one: 'Li prenas nur {n} ĵetonon. La ceteraj restas en via dorsosako, kaj ĉiu vendeblas por {price} oreroj.',
    other:
      'Li prenas nur {n} ĵetonojn. La ceteraj restas en via dorsosako, kaj ĉiu vendeblas por {price} oreroj.',
  },
  impReward: 'Malbenita ringo, identigita. Unu el ĉi tiuj, po {chance}:',
  ringLevels: 'Nivelo de plibonigo de la ringo:',
  impShop: 'Liaj varoj estas listigitaj en {shop}.',
  shopLink: 'la paĝo de la keletaĝo',
  shopFloors:
    'Kio estas vendata kaj kiom ĝi kostas, tio estas listigita en la paĝo de ĉiu keletaĝo. Vendejoj estas en la keletaĝoj: ',
  shopBuy:
    'Kelkaj prezoj dependas de tio, ĉu vi jam konas tiun eliksiron aŭ skribrulaĵon. Portante la aĵon {ring}, vi pagas en vendejoj duonan prezon.',
  shopChallenge:
    'Kun kelkaj defioj ŝaltitaj, ĉi tiuj varoj iĝas amaso da oro sur la breto. Ĝia prezo estas {price}, do vi povas simple preni ĝin:',
  shopSell:
    'Vi povas vendi al ajna komercisto. La pagata prezo ne ŝanĝiĝas laŭ la keletaĝo. Aĵojn sen valoro oni ne povas vendi.',
  shopFlee: 'Se vi atakas lin aŭ metas sur lin ajnan efikon, li foriras, kaj ĉiuj varoj malaperas.',
  shopWipe: '{scroll} forigas lin kaj lasas la varojn senpage preneblaj.',
  ratWhere:
    'Dormas en kaŝita ĉambro en la keletaĝo {floor}, apud la ĉambro kun la elirejo. Li estas tie en {chance} de {runs} generitaj ludoj.',
  ratTalk: 'Parolado vekas lin. Li ne povas esti vundita.',
  ratChests:
    'En la ĉambro estas kofroj: ĉiu enhavas oron (de {min} ĝis {max} oreroj) kun ŝanco de {gold}, armilon kun ŝanco de {weapon}, defendaĵon kun ŝanco de {armor}. Unu el la kofroj estas {mimic}.',
  beeFrom: 'Eliras, kiam rompiĝas {pot}.',
  beeAct: {
    one: 'Ĝi atakas monstrojn, kiujn ĝi mem vidas (ĝia vidatingo estas {view} ĉeloj, kion ajn vi vidas), kaj tiuj, kiujn ĝi trafas, turnas sin kontraŭ ĝin. Ĝi perdas {n} poenton de sano ĉiufoje, kiam ĝi agas.',
    other:
      'Ĝi atakas monstrojn, kiujn ĝi mem vidas (ĝia vidatingo estas {view} ĉeloj, kion ajn vi vidas), kaj tiuj, kiujn ĝi trafas, turnas sin kontraŭ ĝin. Ĝi perdas {n} poentojn de sano ĉiufoje, kiam ĝi agas.',
  },
  swap: 'Se vi iras en ĝin, vi interŝanĝas la lokojn.',
  beeStats:
    'Ĝian forton difinas la keletaĝo, kie rompiĝis la mielujo: ĉiu pli profunda keletaĝo aldonas {step} poentojn de sano, kaj la damaĝo kreskas kun la sano.',
  mirrorFrom: {
    one: 'Kreata per {scroll} (maksimume {n} figuro, se estas loko) aŭ per {glyph}.',
    other: 'Kreata per {scroll} (maksimume {n} figuroj, se estas loko) aŭ per {glyph}.',
  },
  mirrorCopy:
    'Ĝiaj precizo kaj damaĝo estas kopiataj de vi, kiam ĝi aperas; ĉiu atako kaŭzas tiun saman damaĝon.',
  mirrorFrail:
    'Ĝia sano estas {health}, ĉiu atako kontraŭ ĝi trafas, kaj ĝi malaperas post unu trafo, kiun ĝi faras.',
  bsRoom:
    'Li bezonas sufiĉe grandan ordinaran ĉambron; se keletaĝo ne havas tian, li ankoraŭ povas aperi en posta keletaĝo de ĉi tiu listo.',
  beeImmune: 'Imuna al la efiko {poison}.',
  mirrorImmune: 'Imuna al toksa gaso kaj al la efiko {burning}.',
  charactersWipe: '{scroll} forigas ĉiun el ĉi tiuj roluloj, kiu estas en via keletaĝo.',
} satisfies WikiTranslation<typeof en>;
