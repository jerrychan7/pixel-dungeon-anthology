// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Ĵetu ĉi tiun semon al la loko, kie vi volas, ke kresku: {plant}.\n\n{desc}',
    seedOf: 'semo de {plant}',
  },
  Dreamweed: {
    name: 'sonĝoherbo',
    desc: 'Tuŝite, sonĝoherbo eligas brilantan nubon de konfuziga gaso.',
  },
  Earthroot: {
    name: 'terradiko',
    desc: 'Kiam kreaĵo tuŝas terradikon, ĝiaj radikoj formas ĉirkaŭ ĝi ian naturan defendaĵon.',
  },
  EarthrootArmor: {
    name: 'vegetaĵa defendaĵo',
  },
  Fadeleaf: {
    name: 'perefolio',
    desc: 'Je tuŝo de perefolio, ĉiu kreaĵo teleportiĝos al hazarda loko en la nuna keletaĝo.',
  },
  Firebloom: {
    name: 'fajrofloro',
    desc: 'Kiam iu tuŝos fajrofloron, ĝi flamiĝos.',
  },
  Icecap: {
    name: 'glacibobelo',
    desc: 'Tuŝite, glacibobelo eligas polenon, kiu glaciigas ĉion en sia ĉirkaŭaĵo.',
  },
  Rotberry: {
    name: 'putrober-arbusto',
    desc: 'La beroj de ĉi tiu arbusto gustas kiel dolĉa, dolĉa morto.',
    roar: 'La semo eligas muĝon, kiu eĥiĝas tra la labirinto!',
  },
  Sorrowmoss: {
    name: 'ĉagrenmusko',
    desc: 'Ĉagrenmusko estas floro (ne musko) kun akraj florfolietoj kovritaj per mortiga veneno.',
  },
  Sungrass: {
    name: 'sunherbo',
    desc: 'Sunherbo famas pro la sanigaj ecoj de sia suko.',
  },
  SungrassHealth: {
    name: 'vegetaĵa sanigado',
  },
} satisfies Translation<typeof en, 'eo'>;
