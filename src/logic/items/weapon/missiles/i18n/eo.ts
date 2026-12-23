// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'bumerango',
    info: 'Ĵetita al kontraŭulo, tiu ĉi ebena kurba ligna ĵetarmilo revenos al manoj de sia ĵetinto.',
  },
  CurareDart: {
    name: 'kurara sageto',
    info: 'Ĉi tiuj etaj fiaj sagetoj ne kaŭzas multe da damaĝo, sed ili povas paralizi la celon, lasante ĝin senhelpa kaj senmova dum iom da tempo.',
  },
  Dart: {
    name: 'sageto',
    info: 'Ĉi tiuj simplaj metalaj pikiloj estas ekvilibrigitaj por flugi rekte kaj piki la predon per unu pojnomovo.',
  },
  IncendiaryDart: {
    name: 'bruliga sageto',
    info: 'La pinto de ĉiu el ĉi tiuj sagetoj estas farita por alpingli ĝin al la celo, dum la nestabilaj kombinaĵoj ligitaj laŭlonge de ĝi ekflamas brile.',
  },
  Javelin: {
    name: 'ĵetlancego',
    info: 'Ĉi tiu metala stango estas ekvilibrigita tiel, ke la pinto restas antaŭe dum ĝi flugas tra la aero.',
  },
  MissileWeapon: {
    title: 'Ĵetarmilo',
    yes: 'Jes, mi certas pri tio',
    no: 'Ne, mi ŝanĝis mian opinion',
    sure: 'Ĉu vi vere volas surmeti ĝin kiel proksimbatalan armilon?',
    average: '\n\nLa averaĝa damaĝo de ĉi tiu armilo estas {damage} poentoj por bato. ',
    encumbered:
      'Pro via nesufiĉa povo la precizo kaj rapido de via atako per ĉi tiu armilo ({name}) estas malpliigitaj.',
    strong:
      'Pro via superflua povo la damaĝo de via atako per ĉi tiu armilo ({name}) estas pliigita.',
    held: '\n\nVi tenas preta la armilon: {name}.',
  },
  Shuriken: {
    name: 'ĵetponardo',
    info: 'Stelformaj metalpecoj kun razile akraj klingoj kaŭzas konsiderindan damaĝon, kiam ili trafas celon. Oni povas ĵeti ilin tre rapide unu post alia.',
  },
  Tamahawk: {
    name: 'ĵethakilo',
    info: 'Ĉi tiu ĵethakilo ne estas tre peza, sed por uzi ĝin efike tamen necesas konsiderinda povo.',
  },
} satisfies Translation<typeof en, 'eo'>;
