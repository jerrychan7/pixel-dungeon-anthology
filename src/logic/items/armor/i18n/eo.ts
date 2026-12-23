// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: 'via aĵo dolore premas vin: {item}',
    identify: 'vi nun sufiĉe konas la aĵon por identigi ĝin: {item}. Ĝi estas {result}.',
    broken: 'rompita {item} :{str}',
    incompatible:
      'Reciproka kontraŭago de diversaj magioj vakigis la skribaĵon de tiu ĉi defendaĵo!',
    enchanted: 'Ĝi estas ensorĉita.',
    absorb: '\n\n{name}: sorbas ĝis {absorb} poentojn da damaĝo en ĉiu atako. ',
    encumberedWorn: '\n\nPro nesufiĉa povo via movrapido kaj defenda lerto estas malpliigitaj. ',
    encumberedUnworn:
      '\n\nPro via nesufiĉa povo, porti ĉi tiun defendaĵon malpliigos vian movrapidon kaj defendan lerton. ',
    typical:
      '\n\nTipa {name} sorbas ĝis {absorb} poentojn da damaĝo en ĉiu atako kaj postulas {str} poentojn de povo. ',
    tooHeavy: 'Probable tiu ĉi defendaĵo estas tro peza por vi. ',
    wearing: '\n\nVi portas: {name}.',
    wearingCursed: '\n\nVi portas: {name}. Ĉar ĝi estas malbenita, vi ne povas demeti ĝin.',
    lurking: '\n\nVi sentas, ke malica magio kaŝiĝas en ĉi tiu aĵo ({name}).',
  },
  ClassArmor: {
    lowHealth: 'Via sano estas tro malalta!',
    notEquipped: 'Vi devas surmeti tiun ĉi defendaĵon por uzi ĝian specian povon!',
    info: 'Ĝi aspektas mojose!',
  },
  ClothArmor: {
    name: 'ŝtofa defendaĵo',
    info: 'Tiu ĉi malpeza defendaĵo garantias bazan protekton.',
  },
  HuntressArmor: {
    noEnemies: 'Neniu kontraŭulo en vidatingo',
    notHuntress: 'Nur ĉasistinoj povas uzi ĉi tiun defendaĵon!',
    name: 'pelerino de ĉasistino',
    info: 'En tia pelerino ĉasistino povas krei ventumilon da fantomaj klingoj. Ĉiu klingo celas unu malamikon en la vidkampo de la ĉasistino kaj kaŭzas damaĝon depende de ŝia nuna proksimbatala armilo.',
  },
  LeatherArmor: {
    name: 'leda defendaĵo',
    info: 'Defendaĵo farita el tanita ledo de monstroj. Ne tiel malpeza kiel ŝtofa defendaĵo, sed ĝi peras pli bonan protekton.',
  },
  MageArmor: {
    notMage: 'Nur magiistoj povas uzi ĉi tiun defendaĵon!',
    name: 'robo de magiisto',
    info: 'Portante ĉi tiun belegan robon, magiisto povas ĵeti sorĉon de fandita tero: ĉiuj malamikoj en lia vidkampo ekflamos kaj samtempe ne povos moviĝi.',
  },
  MailArmor: {
    name: 'maŝkiraso',
    info: 'Interplektitaj metalaj ringetoj formas malmolan sed elastan defendan veston.',
  },
  PlateArmor: {
    name: 'plateta kiraso',
    info: 'Grandetaj metalaj platetoj kunligitaj formante kirason, kiu peras nekompareblan protekton por iu ajn aventuristo kiu estas sufiĉe forta por porti ĝian pezegon.',
  },
  RogueArmor: {
    fov: 'Vi nur povas salti al malplena loko en via vidatingo.',
    notRogue: 'Nur friponoj povas uzi ĉi tiun defendaĵon!',
    name: 'kostumo de fripono',
    prompt: 'Elektu kien ensalti',
    info: 'Portante ĉi tiun malhelan kostumon, fripono povas plenumi trukon nomatan “fumbombo” (kvankam veraj eksplodaĵoj ne estas uzataj): li blindigas la malamikojn, kiuj povis vidi lin, kaj saltas flanken.',
  },
  ScaleArmor: {
    name: 'skvamkiraso',
    info: 'Metalaj skvamoj alkudritaj al leda veŝto formas elastan tamen protektan defendaĵon.',
  },
  WarriorArmor: {
    notWarrior: 'Nur batalistoj povas uzi ĉi tiun defendaĵon!',
    name: 'kiraso de batalisto',
    prompt: 'Elektu kiadirekten salti',
    info: 'Kvankam ĉi tiu kiraso aspektas peza, ĝi permesas al batalisto fari heroan salton al celita loko, frapante la teron por konsterni ĉiujn apudajn malamikojn.',
  },
} satisfies Translation<typeof en, 'eo'>;
