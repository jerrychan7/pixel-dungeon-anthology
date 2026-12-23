// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Ordeno konfirmita: {badge}.',
    newSuper: 'Nova superordeno: {badge}',
    new: 'Nova ordeno: {badge}',
  },
  GameQueries: {
    itemGone: 'La aĵo malaperis',
  },
  Journal: {
    wellOfHealth: 'puto de sano',
    wellOfAwareness: 'puto de scio',
    wellOfTransmutation: 'puto de transformo',
    sacrificialFire: 'ofera ĉambro',
    alchemy: 'Alĥemia kuirpoto',
    garden: 'ĝardeno',
    statue: 'vivigita statuo',
    ghost: 'trista fantomino',
    wandmaker: 'maljuna vergisto',
    troll: 'trolo forĝisto',
    imp: 'ambicia koboldo',
  },
  LevelChange: {
    welcome: 'Bonvenon al la keletaĝo {depth} de Pixel Dungeon!',
    welcomeBack: 'Bonrevenon al la keletaĝo {depth} de Pixel Dungeon!',
    nightMode: 'Estu singarda, ĉar nokte la labirinto estas eĉ pli danĝera!',
    chasm: 'Viaj paŝoj eĥiĝas tra la labirinto.',
    water: 'Vi aŭdas akvon plaŭdi ĉirkaŭ vi.',
    grass: 'Aromo de vegetaĵoj ĉirkaŭŝvebas.',
    secrets: 'Vi sentas, ke multaj sekretoj estas kaŝitaj en tiu ĉi keletaĝo.',
  },
} satisfies Translation<typeof en, 'eo'>;
