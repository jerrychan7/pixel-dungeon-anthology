// 西班牙语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 es.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Medalla obtenida: {badge}.',
    newSuper: 'Nueva supermedalla: {badge}',
    new: 'Nueva medalla: {badge}',
  },
  GameQueries: {
    itemGone: 'El objeto ya no está',
  },
  Journal: {
    wellOfHealth: 'pozo de vida',
    wellOfAwareness: 'pozo del conocimiento',
    wellOfTransmutation: 'Pozo de la Transmutación',
    sacrificialFire: 'Cámara de sacrificios',
    alchemy: 'Olla de alquimia',
    garden: 'jardín',
    statue: 'estatua animada',
    ghost: 'fantasma triste',
    wandmaker: 'viejo artesano de varitas',
    troll: 'herrero troll',
    imp: 'diablillo ambicioso',
  },
  LevelChange: {
    welcome: '¡Te damos la bienvenida al piso {depth} de Pixel Dungeon!',
    welcomeBack: '¡Has vuelto al piso {depth} de Pixel Dungeon!',
    nightMode: '¡Ten cuidado, ya que la mazmorra es aún más peligrosa de noche!',
    chasm: 'Tus pasos hacen eco a través de la mazmorra.',
    water: 'Oyes el agua salpicando a tu alrededor.',
    grass: 'El aroma de la vegetación es denso en el aire.',
    secrets: 'El ambiente sugiere que este piso esconde muchos secretos.',
  },
} satisfies Translation<typeof en, 'es'>;
