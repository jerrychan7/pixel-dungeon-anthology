// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: '{name}: proksimbatala armilo de rango {tier}. ',
      upgraded: '{name}: plibonigita proksimbatala armilo de rango {tier}. ',
      degraded: '{name}: difektita proksimbatala armilo de rango {tier}. ',
      broken: '{name}: rompita proksimbatala armilo de rango {tier}. ',
    },
    damage: 'Ĝia averaĝa damaĝo estas {damage} poentoj por bato. ',
    typicalDamage:
      'Ĝia tipa averaĝa damaĝo estas {damage} poentoj por bato, kaj kutime ĝi postulas {str} poentojn de povo. ',
    tooHeavy: 'Probable tiu ĉi armilo estas tro peza por vi. ',
    balance: {
      fast: 'Ĝi estas sufiĉe rapida armilo. ',
      slow: 'Ĝi estas sufiĉe malrapida armilo. ',
      accurate: 'Ĝi estas sufiĉe preciza armilo. ',
      inaccurate: 'Ĝi estas sufiĉe malpreciza armilo. ',
      fastAccurate: 'Ĝi estas sufiĉe rapida kaj preciza armilo. ',
      fastInaccurate: 'Ĝi estas sufiĉe rapida, sed malpreciza armilo. ',
      slowAccurate: 'Ĝi estas sufiĉe malrapida, sed preciza armilo. ',
      slowInaccurate: 'Ĝi estas sufiĉe malrapida kaj malpreciza armilo. ',
    },
    balancedSpeed: 'Ĝi estis ekvilibrigita por esti pli rapida. ',
    balancedAccuracy: 'Ĝi estis ekvilibrigita por esti pli preciza. ',
    enchanted: 'Ĝi estas ensorĉita.',
    encumbered:
      '\n\nPro via nesufiĉa povo la precizo kaj rapido de via atako per ĉi tiu armilo ({name}) estas malpliigitaj.',
    strong:
      '\n\nPro via superflua povo la damaĝo de via atako per ĉi tiu armilo ({name}) estas pliigita.',
    held: '\n\nVi tenas preta la armilon: {name}.',
    heldCursed:
      '\n\nVi tenas preta la armilon: {name}. Ĉar ĝi estas malbenita, vi ne povas ellasi ĝin.',
    lurking: '\n\nVi sentas, ke malica magio kaŝiĝas en ĉi tiu armilo ({name}).',
  },
  BattleAxe: {
    name: 'batalhakilo',
    info: 'La grandega ŝtala kapo de ĉi tiu batalhakilo donas konsiderindan pezon al ĉiu bato.',
  },
  Dagger: {
    name: 'ponardo',
    info: 'Simpla fera ponardo kun eluzita ligna tenilo.',
  },
  Glaive: {
    name: 'halebardo',
    info: 'Stangarmilo: glava klingo sur la fino de stango.',
  },
  Knuckles: {
    name: 'pugningo',
    info: 'Peco da fero, formita por sidi ĉirkaŭ la fingroartikoj.',
  },
  Longsword: {
    name: 'glavo longa',
    info: 'Ĉi tiu alta klingo kaŭzas pezan damaĝon, metante sian pezon en ĉiun tranĉon.',
  },
  Mace: {
    name: 'klabo',
    info: 'La fera kapo de ĉi tiu armilo kaŭzas konsiderindan damaĝon.',
  },
  Quarterstaff: {
    name: 'kvaronbastono',
    info: 'Bastono de malmola ligno, ĝiaj finaĵoj estas ferkovritaj.',
  },
  ShortSword: {
    selectWeapon: 'Elektu armilon por plibonigi',
    reforged: 'vi reforĝis la glaveton kaj plibonigis vian aĵon: {item}',
    notBoomerang: 'bumerangon oni ne povas plibonigi tiamaniere',
    name: 'glaveto',
    info: 'Ĝi vere estas sufiĉe mallonga, nur je kelkaj coloj pli longa ol ponardo.',
  },
  Spear: {
    name: 'pikstango',
    info: 'Maldika ligna stango finigita per pika fero.',
  },
  Sword: {
    name: 'glavo',
    info: 'La razile akra ŝtala klingo brilas trankvilige.',
  },
  WarHammer: {
    name: 'martelo batala',
    info: 'Malmultaj kreaĵoj povas elteni la frakasan baton de ĉi tiu altega maso el plumbo kaj ŝtalo, sed nur la plej fortaj aventuristoj povas lerte uzi ĝin.',
  },
} satisfies Translation<typeof en, 'eo'>;
