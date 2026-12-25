import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer:
    'Monstrojn, kiujn vi mortigas, iom post iom anstataŭas novaj, pli rapide nokte. Vidu: {page}.',
  introHit:
    'La ŝancoj trafi estas kalkulitaj kontraŭ batalisto sen ekipaĵo, kies nivelo egalas la numeron de la menciita keletaĝo. Monstro, kiu ne rimarkis vin, ne povas eviti.',
  introResist:
    'Fonto, al kiu monstro rezistas, kaŭzas hazardan damaĝon, de nulo ĝis sia plena damaĝo. Imuna monstro ne ricevas damaĝon de tiu fonto kaj ankaŭ ne ricevas ĝian efikon.',
  introLevel: {
    one: 'La nivelo post la sperto estas la plej alta nivelo de la heroo, kiu ankoraŭ ricevas ĝin. Kiam la heroo estas pli ol {n} nivelon super tiu nivelo, ankaŭ la kutimaj faligaĵoj ĉesas.',
    other:
      'La nivelo post la sperto estas la plej alta nivelo de la heroo, kiu ankoraŭ ricevas ĝin. Kiam la heroo estas pli ol {n} nivelojn super tiu nivelo, ankaŭ la kutimaj faligaĵoj ĉesas.',
  },
  monster: 'Monstro',
  variantTag: 'Malofta varianto',
  rangedTag: 'Defore',
  byWeapon: 'Laŭ armilo',
  notSpawned:
    'Ĉi tiuj ne estas inter la ordinaraj monstroj de keletaĝo. Ĉiu sekcio diras, kiel renkonti ilin.',
  hitAgainst:
    'La ŝancoj trafi estas kalkulitaj kontraŭ batalisto sen ekipaĵo, kies nivelo egalas la numeron de la keletaĝo, ekde kiu la monstro estas ofta. Ĉiu sekcio nomas la keletaĝon.',
  meleeDamage: 'Proksimbatala damaĝo',
  attackTime: 'Temperoj por atako',
  speed: 'Movrapido',
  speedValue: '{n}× tiu de heroo',
  flying: 'Flugas',
  yes: 'Jes',
  resists: 'Rezistas al',
  immune: 'Imuna al',
  experienceValue: '{n}, ĝis nivelo {level} de la heroo',
  none: 'Neniu',
  byDepth: 'Laŭ keletaĝo',
  weapon: 'Armilo',
  accuracy: 'Precizo',
  anyScroll: 'Hazarda skribrulaĵo',
  anyPotion: 'Hazarda eliksiro',
  anyWeapon: 'Hazarda armilo',
  gold: { one: '{n} orero', other: '{n} oreroj' },
  variant:
    'Malofta varianto de la monstro {base}. Ĝi aperas nur inter la monstroj, kiuj alvenas post la eniro en keletaĝon: ĉiu alvenonta monstro {base} havas ŝancon de {chance} esti anstataŭe ĉi tiu.',
  hasVariant: 'Malofta varianto: {variant}.',
  bleed:
    'Ĉiu bato havas ŝancon de {chance} kaŭzi la efikon {effect}, tiel fortan kiel la damaĝo de tiu bato.',
  steal:
    'Dum ĝi portas nenion, ĝia bato ŝtelas ion, kion vi ne surhavas, kaj ĝi forkuras. Ĝi prenas la tutan stakon, aŭ tutan sakon kun ĉio en ĝi. Mortigite, ĝi faligas la ŝtelaĵon.',
  fleeGold: {
    one: 'Forkurante, ĝi faligas {n} oreron ĉe ĉiu armila bato, kiun ĝi ricevas.',
    other: 'Forkurante, ĝi faligas {n} orerojn ĉe ĉiu armila bato, kiun ĝi ricevas.',
  },
  blind: 'Sukcesa ŝtelo ankaŭ kaŭzas al vi la efikon {effect} por {turns} temperoj.',
  batHeal: 'Ĝi resaniĝas tiom, kiom da damaĝo ĝi kaŭzas, ĝis sia plena sano.',
  enraged:
    'Kiam ĝia sano falas sub {health}, ĝi iĝas kolera kaj kaŭzas {damage} poentojn da damaĝo. Koleriĝi kostas al ĝi unu temperon.',
  poison:
    'Ĉiu bato havas ŝancon de {chance} kaŭzi la efikon {effect} por {turns} temperoj. Poste ĝi retiriĝas, ŝpinante araneaĵojn malantaŭ si, ĝis la efiko finiĝas aŭ ĝi estas pelita en angulon.',
  burn: 'Ĉiu bato havas ŝancon de {chance} kaŭzi la efikon {effect} por maksimume {burn} temperoj. La efiko povas finiĝi pli frue, des pli verŝajne, ju malpli da sano vi havas, kaj akvo estingas ĝin.',
  frost: 'Frostigo kaŭzas al ĝi {damage} poentojn da damaĝo.',
  disarm:
    'Ĉiu bato havas ŝancon de {chance} faligi vian armilon sur la plankon ĉe viaj piedoj. {knuckles} kaj malbenitaj armiloj restas en viaj manoj.',
  paralyse: 'Ĉiu bato havas ŝancon de {chance} kaŭzi la efikon {effect} por {turns} temperoj.',
  charm:
    'Ĉiu bato havas ŝancon de {chance} kaŭzi la efikon {effect} por {turns} temperoj. Ĝis la efiko finiĝas, vi ne povas ataki ĉi tiun monstron en proksima batalo; ĵetarmiloj kaj vergoj funkcias kiel kutime.',
  blink: {
    one: 'Kiam ĝi vidas sian cellokon kaj tiu estas pli ol {n} ĉelon for, ĝi teleportiĝas tien anstataŭ marŝi. Tio daŭras neniom da tempo, do ĝi povas tuj ataki. Poste ĝi devas marŝi {steps} paŝojn, antaŭ ol denove teleportiĝi.',
    other:
      'Kiam ĝi vidas sian cellokon kaj tiu estas pli ol {n} ĉelojn for, ĝi teleportiĝas tien anstataŭ marŝi. Tio daŭras neniom da tempo, do ĝi povas tuj ataki. Poste ĝi devas marŝi {steps} paŝojn, antaŭ ol denove teleportiĝi.',
  },
  keepAway: 'Ĝi ne povas ataki apudan ĉelon: ĝi pafas de malproksime kaj retiriĝas for de vi.',
  cripple: 'Ĉiu bato havas ŝancon de {chance} kaŭzi la efikon {effect} por {turns} temperoj.',
  splash:
    'Kiam vi trafas ĝin per armilo, acido ŝprucas reen sur vin: de nulo ĝis la plena damaĝo de via bato.',
  gas: 'Ĉiu armila bato igas ĝin eligi paralizan gason.',
  explosion:
    'Mortante ĝi eksplodas kaj kaŭzas {damage} poentojn da damaĝo al ĉiuj apud ĝi, ankaŭ al vi. Defendaĵo sorbas parton de tio.',
  split:
    'Armila bato, kiu nek mortigas ĝin nek lasas ĝin preskaŭ morta, dividas ĝin en du, kiuj dividas inter si la restantan sanon, se apuda ĉelo estas libera. La efikoj {burning} kaj {poison} transiras ankaŭ al la nova.',
  shamanZap:
    'De malproksime ĝi pafas fulmon, kiu kaŭzas {damage} poentojn da damaĝo ({wet}, se vi staras en akvo) kaj preterpasas la defendaĵon, po {time} temperoj por pafo, kaj trafas en {hit} de la okazoj. Apud vi ĝi ne pafas, sed nur batas en proksima batalo.',
  warlockZap:
    'De malproksime ĝi pafas ombrosagon, kiu kaŭzas {damage} poentojn da damaĝo kaj preterpasas la defendaĵon, po {time} tempero por pafo, kaj trafas en {hit} de la okazoj. Apud vi ĝi nur batas en proksima batalo.',
  weaken: 'Trafa pafaĵo havas ŝancon de {chance} kaŭzi la efikon {effect} por {turns} temperoj.',
  gaze: 'Ĝia mortiga rigardo estas ĝia sola atako: {damage} poentoj da damaĝo, preterpasante la defendaĵon, po {time} temperoj por uzo, kaj ĝi trafas en {hit} de la okazoj. La radio povas trafi ĉiujn laŭ la linio, ankaŭ aliajn monstrojn kaj kreaĵojn.',
  curse: {
    one: 'Ĝi resanigas al si {n} poenton de sano ĉiufoje, kiam ĝi agas: en ĉiu tempero, dum ĝi atakas aŭ staras, sed nur unufoje en {turns} temperoj, dum ĝi marŝas. Ĝiaj batoj puŝas vin unu ĉelon malantaŭen, se tiu ĉelo estas libera. Kiam ĝi mortas, anstataŭ ĝi revenas {ghost}.',
    other:
      'Ĝi resanigas al si {n} poentojn de sano ĉiufoje, kiam ĝi agas: en ĉiu tempero, dum ĝi atakas aŭ staras, sed nur unufoje en {turns} temperoj, dum ĝi marŝas. Ĝiaj batoj puŝas vin unu ĉelon malantaŭen, se tiu ĉelo estas libera. Kiam ĝi mortas, anstataŭ ĝi revenas {ghost}.',
  },
  mimicGold: 'Ĉiu bato havas ŝancon de {chance} faligi {share} de via oro sur la plankon.',
  statueHit:
    'Ĝi restas senmova, ĝis ĝi ricevas damaĝon, estas sub la efiko {terror} aŭ {amok}, aŭ estas endormigita per {lullaby}. Ĝiaj damaĝo, rapido kaj precizo venas de la armilo, kiun ĝi tenas kaj kiu estas ensorĉita.',
  whereStatue: 'Staras en {room}.',
  wherePiranha: 'Vivas en la akvo de {room} kaj mortas ekster akvo.',
  whereWraith:
    'Kiam vi malfermas tombon, unu leviĝas sur ĉiu libera ĉelo supre, malsupre, maldekstre kaj dekstre de vi. Skeletaj restaĵoj kun malbenita aĵo liberigas unu tie, kie ili kuŝas.',
  whereMimic:
    'Kelkaj kofroj estas imituloj: ordinaraj kofroj ekde la keletaĝo {from}, iuj en {treasury} (eĉ en la keletaĝo {first}) kaj unu en {ratKing} en la keletaĝo {king}. Ĝi faligas tion, kio estis en la kofro.',
  whereFetid:
    'Post kiam vi akceptas la taskon de {ghost} alporti la aĵon {skull}, ĝi aperas, kiam vi venontfoje mortigas en tiu keletaĝo unu el ĉi tiuj monstroj: {rat}, {gnoll} aŭ {crab}.',
  whereCurse: 'Aperas anstataŭ {ghost}, kiam vi konsentas helpi pri ŝia malbeno.',
  ifLevel: 'ĝis nivelo {level} de la heroo',
  ifSkeletonWeapon: 'ĝis nivelo {level} de la heroo',
  ifStatueWeapon: 'la armilo, kiun ĝi tenis',
  ifRose:
    'nur dum la tasko de {ghost} alporti la aĵon {rose}; la ŝanco ĉe la unua mortigo, kreskanta ĝis certeco',
  ifImp: 'nur dum vi plenumas la taskon de {imp} pri ĉi tiu speco de monstro',
  onHit: 'ĉe trafo',
  source: {
    Electricity: 'fulmo (de {wand}, {shock}, {potential} kaj {trap})',
    ToxicGas: 'toksa gaso',
    Sleep: 'magia dormo',
  },
  aboutFigures: 'Pri ĉi tiuj nombroj',
  introDuration: 'La daŭroj estas donitaj sen {ring}, kiu mallongigas kelkajn el ili.',
  statueDrop: 'Ĝi faligas la armilon, kiun ĝi tenis (ŝancoj en la supra tabelo).',
  ifSkull: 'nur dum la tasko de {ghost} alporti la aĵon {skull}, la sola tempo, kiam ĝi aperas',
  statueTable:
    'La tabelo montras armilojn sen plibonigoj; statuo tenas plibonigitan armilon en {chance} de la okazoj kaj tiam kaŭzas pli da damaĝo. La nombroj supozas, ke ĝis nun aperis {count} ekzempleroj de {potion}.',
  betweenRows: 'Nur kelkaj keletaĝoj estas listigitaj; la aliaj proksimas al la najbaraj vicoj. ',
  healthStep: 'La sano kreskas je {n} kun ĉiu pli profunda keletaĝo.',
  pieces: { one: '{n} peco', other: '{n} pecoj' },
  enchantEffect: 'la efiko de {name}',
  hitRow: 'Ŝancoj trafi',
  hitValue: 'keletaĝo {depth}: ĝi trafas vin {hitsYou}; vi trafas ĝin {youHit}',
  floors: 'Keletaĝoj',
  sameAsBase: 'Ĉio ne listigita ĉi tie estas sama kiel ĉe la monstro {base}.',
  sameDrops: 'Faligas la samon kiel la monstro {base}.',
  skeletonWeapon:
    'Ĝi havas la malplej plibonigitan el pluraj lotitaj armiloj; pli ofte aperas tiuj, kies povo-postulo proksimas al via povo. La nombroj supozas, ke ĝis nun aperis {count} ekzempleroj de {potion}.',
  splitChance: 'Ŝanco de {potion} el muŝaro dividiĝinta {times} fojojn: {list}.',
} satisfies WikiTranslation<typeof en>;
