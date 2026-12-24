// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Nubeto de konfuziga gaso ĉirkaŭŝvebas tie ĉi.',
  },
  Fire: {
    tileDesc: 'Fajro brulegas tie ĉi.',
  },
  Foliage: {
    tileDesc: 'Ekbriloj de lumo tralumigas la subteran ĝardenon.',
  },
  ParalyticGas: {
    tileDesc: 'Nubeto de paraliza gaso ĉirkaŭŝvebas tie ĉi.',
  },
  SacrificialFire: {
    worthy: '“Via ofero estas inda…” ',
    unworthy: '“Via ofero estas malinda…” ',
    reward: '“Via ofero estas inda, kaj ankaŭ vi!” ',
    tileDesc:
      'Ofera fajro brulas ĉi tie. Ĉiu kreaĵo, kiun tuŝas ĉi tiu fajro, estas markita kiel ofero al la spiritoj de la labirinto.',
  },
  Marked: {
    name: 'markita por oferado',
  },
  ToxicGas: {
    tileDesc: 'Verdeta nubeto de toksa gaso ĉirkaŭŝvebas tie ĉi.',
    died: 'Vi mortis pro toksa gaso…',
  },
  WaterOfAwareness: {
    procced:
      'Kiam vi trinkas glutaĵon, vi sentas, ke scio fluas en vian menson. Nun vi scias ĉion pri viaj surmetitaj aĵoj. Vi ankaŭ perceptas ĉiujn aĵojn en la keletaĝo kaj konas ĉiujn ĝiajn sekretojn.',
    tileDesc:
      'La povo de scio radias el la akvo de ĉi tiu puto. Trinku glutaĵon por malkaŝi ĉiujn sekretojn de la surmetitaj aĵoj.',
  },
  WaterOfHealth: {
    procced: 'Trinkinte glutaĵon el la puto, vi sentas, ke viaj vundoj tute saniĝis.',
    tileDesc:
      'La povo de sano radias el la akvo de ĉi tiu puto. Trinku glutaĵon por sanigi viajn vundojn kaj kontentigi la malsaton.',
  },
  WaterOfTransmutation: {
    procced: 'Trinkinte glutaĵon el la puto, vi sentas, ke io ŝanĝiĝas en vi.',
    tileDesc:
      'La povo de ŝanĝo radias el la akvo de ĉi tiu puto. Ĵetu aĵon en la puton por igi ĝin io alia.',
  },
  Web: {
    tileDesc: 'Ĉio ĉi tie estas kovrita per densa araneaĵo.',
  },
} satisfies Translation<typeof en, 'eo'>;
