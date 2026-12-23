// 巴西葡萄牙语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Emblema obtido: {badge}.',
    newSuper: 'Novo superemblema: {badge}',
    new: 'Novo emblema: {badge}',
  },
  GameQueries: {
    itemGone: 'O item sumiu',
  },
  Journal: {
    wellOfHealth: 'poço de saúde',
    wellOfAwareness: 'poço da percepção',
    wellOfTransmutation: 'poço de transmutação',
    sacrificialFire: 'Câmara de sacrifício',
    alchemy: 'Caldeirão de alquimia',
    garden: 'jardim',
    statue: 'estátua animada',
    ghost: 'fantasma triste',
    wandmaker: 'Velho Fabricante de Varinhas',
    troll: 'Troll Ferreiro',
    imp: 'imp ambicioso',
  },
  LevelChange: {
    welcome: 'Boas-vindas ao andar {depth} de Pixel Dungeon!',
    welcomeBack: 'Que bom ver você de volta ao andar {depth} de Pixel Dungeon!',
    nightMode: 'Tome cuidado, pois a masmorra é ainda mais perigosa à noite!',
    chasm: 'Seus passos ecoam pela masmorra.',
    water: 'Você ouve os respingos de água ao seu redor.',
    grass: 'O cheiro de vegetação está bem forte no ar.',
    secrets: 'A atmosfera deste andar indica que ele contém vários segredos.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
