// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'ora ŝlosilo',
    info: 'La noĉoj sur ĉi tiu ora ŝlosilo estas etaj kaj komplikaj. Eble ĝi povas malŝlosi la seruron de iu kofro?',
  },
  IronKey: {
    fromDepth: 'fera ŝlosilo el keletaĝo {depth}',
    name: 'fera ŝlosilo',
    info: 'Randodentoj sur tiu ĉi antikva ŝlosilo estas eluzitaj, ĝia leda breloko detruiĝis pro aĝo. Kiun pordon ĝi povas malŝlosi?',
  },
  SkeletonKey: {
    name: 'skeleta ŝlosilo',
    info: 'Ĉi tiu ŝlosilo aspektas serioze: ĝia kapo havas formon de kranio. Verŝajne ĝi povas malfermi iun seriozan pordon.',
  },
} satisfies Translation<typeof en, 'eo'>;
