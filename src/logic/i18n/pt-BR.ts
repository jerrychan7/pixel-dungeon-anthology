// 巴西葡萄牙语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Emblema endossado: {badge}.',
    newSuper: 'Nova super medalha: {badge}',
    new: 'Nova medalha: {badge}',
  },
  Journal: {
    wellOfHealth: 'poço de saúde',
    wellOfAwareness: 'poço de consciência',
    wellOfTransmutation: 'Bem de transmutação',
    alchemy: 'Caldeirão de alquimia',
    garden: 'jardim',
    statue: 'estátua animada',
    ghost: 'fantasma triste',
    wandmaker: 'Velho Fabricante de Varinhas',
    troll: 'Troll Ferreiro',
    imp: 'imp ambicioso',
  },
  LevelChange: {
    nightMode: 'Seja cauteloso, pois o calabouço é ainda mais perigoso à noite!',
    chasm: 'Seus passos ecoam pela masmorra.',
    water: 'Você ouve o respingos de água ao seu redor.',
    grass: 'O cheiro de vegetação está bem forte no ar.',
    secrets: 'A atmosfera deste andar indica que ele contém vários segredos.',
  },
  DeathSubject: {
    wandOfMagicMissile: 'varinha de míssil mágico',
    wandOfLightning: 'varinha do relâmpago',
    wandOfAvalanche: 'Varinha de Avalanche',
    wandOfFirebolt: 'Varinha de Fogo',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
