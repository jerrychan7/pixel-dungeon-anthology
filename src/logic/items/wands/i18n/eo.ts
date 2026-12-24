// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Ĉi tiu maldika {wood} vergo estas varmeta je tuŝo. Kiu scias, kion ĝi faros, se oni uzos ĝin?',
    damage:
      'Uzate kiel proksimbatala armilo, ĉi tiu vergo kaŭzas averaĝe {damage} poentojn da damaĝo por bato.',
    weapon: 'Vi povas uzi ĉi tiun vergon kiel proksimbatalan armilon.',
    fizzles: 'via vergo nur siblas; verŝajne ĝi nun ne havas ŝargojn',
    selfTarget: 'Vi ne povas alceli vin mem!',
    identify: 'Vi nun sufiĉe konas la aĵon: {item}.',
    merged: 'vi kunfandis du viajn vergojn en unu: {item}',
    selectToMerge: 'Elektu vergon por kunfandi',
    prompt: 'Elektu la direkton por pafi',
    broken: 'rompita {item}',
    unknownName: '{wood} vergo',
    woods: {
      holly: 'ileksa',
      yew: 'taksusa',
      ebony: 'ebona',
      cherry: 'ĉerizligna',
      teak: 'tekoligna',
      rowan: 'sorpa',
      willow: 'salika',
      mahogany: 'mahagona',
      bamboo: 'bambua',
      purpleheart: 'amarantligna',
      oak: 'kverka',
      birch: 'betula',
    },
  },
  WandOfAmok: {
    name: 'vergo de murdemo',
    nothing: 'nenio okazis',
    info: 'La purpura lumo de ĉi tiu vergo frenezigos la celon, kiu atakos hazardajn kreaĵojn en sia ĉirkaŭaĵo.',
  },
  WandOfAvalanche: {
    name: 'vergo de lavango',
    killed: 'Vi mortigis vin mem per via vergo de lavango…',
    info: 'Kiam malŝargo de ĉi tiu vergo trafas muron (aŭ alian solidan obstaklon), ĝi kaŭzas lavangon de ŝtonoj, kiu vundas kaj paralizas ĉiujn kreaĵojn en la trafita areo.',
  },
  WandOfBlink: {
    name: 'vergo de transsalto',
    info: 'Ĉi tiu vergo permesos al vi teleportiĝi en la elektita direkto. Kreaĵoj kaj senvivaj obstakloj baros la teleportadon.',
  },
  WandOfDisintegration: {
    name: 'vergo de dispecigo',
    info: 'Ĉi tiu vergo eligas radion de detrua energio, kiu trapikas ĉiujn kreaĵojn sur sia vojo. Ju pli da celoj ĝi trafas, des pli da damaĝo ĝi kaŭzas al ĉiu el ili.',
  },
  WandOfFirebolt: {
    name: 'vergo de fajrosago',
    killed: 'Vi mortigis vin mem per via vergo de fajrosago…',
    info: 'Ĉi tiu vergo liberigas ekpafojn de magia fajro. Ĝi ekbruligos brulemajn terenojn, kaj vundos kaj bruligos trafitan kreaĵon.',
  },
  WandOfFlock: {
    baa1: 'Be-e-e!',
    baa2: 'Be-e-e?',
    baa3: 'Be-e-e.',
    baa4: 'Be-e-e…',
    name: 'vergo de ŝafaro',
    info: 'Svingo de ĉi tiu vergo alvokas ŝafaron da magiaj ŝafoj, kiu kreas provizoran netrapaseblan obstaklon.',
    sheep: 'ŝafo',
    sheepInfo:
      'Ĉi tio estas magia ŝafo. Kio estas tiel magia en ĝi? Vi ne povas mortigi ĝin. Ĝi staros tie, ĝis ĝi magie malaperos, la tutan tempon remaĉante kun vaka rigardo.',
  },
  WandOfLightning: {
    name: 'vergo de fulmo',
    killed: 'Vi mortigis vin mem per via vergo de fulmo…',
    info: 'Ĉi tiu vergo elvokas mortigajn elektrajn arkojn, kiuj vundas plurajn kreaĵojn starantajn proksime unu al alia.',
  },
  WandOfMagicMissile: {
    selectWand: 'Elektu vergon por plibonigi',
    disenchanted:
      'vi malsorĉis la vergon de magia kuglo kaj per ĝia esenco plibonigis vian aĵon: {item}',
    name: 'vergo de magia kuglo',
    killed: 'Vi mortigis vin mem per via vergo de magia kuglo…',
    info: 'Ĉi tiu vergo lanĉas kuglojn de pura magia energio, kaŭzante moderan damaĝon al la cela kreaĵo.',
  },
  WandOfPoison: {
    name: 'vergo de veneno',
    nothing: 'nenio okazis',
    info: 'La fia ekpafo de ĉi tiu tordita ligneto penetrigos en la celon mortigan venenon. Venenita kreaĵo suferos ripetan damaĝon, ĝis la efiko finiĝos. La daŭro de la efiko kreskas kun la nivelo de la bastono.',
  },
  WandOfReach: {
    transported: 'Vi magie transportis en vian dorsosakon la aĵon: {item}',
    name: 'vergo de atingo',
    info: 'Ĉi tiu utila vergo povas servi por preni objektojn de malproksime kaj por interŝanĝi lokojn kun malamikoj. La ondoj de magia forto, kiujn ĝi radias, efikas al ĉiuj ĉeloj sur sia vojo: ili aktivigas kaptilojn, tretas altan vegetaĵaron, malfermas fermitajn pordojn kaj fermas malfermitajn.',
  },
  WandOfRegrowth: {
    name: 'vergo de kreskado',
    nothing: 'nenio okazis',
    info: '“Kiam vivo ĉesas, nova vivo ĉiam komencas kreski… La eterna ciklo ĉiam restas!”',
  },
  WandOfSlowness: {
    name: 'vergo de malrapidigo',
    nothing: 'nenio okazis',
    info: 'Ĉi tiu vergo igos kreaĵon moviĝi kaj ataki duone malpli rapide ol kutime, ĝis la efiko finiĝos',
  },
  WandOfTeleportation: {
    name: 'vergo de teleportado',
    teleported: '{name}: teleportado – {target} malaperis ien',
    nothing: 'nenio okazis',
    info: 'Ekpafo de ĉi tiu vergo teleportos kreaĵon kontraŭvole al hazarda loko en la nuna keletaĝo.',
  },
} satisfies Translation<typeof en, 'eo'>;
