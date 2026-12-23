// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'carne grelhada',
    info: 'Tem a aparência de um bife decente.',
  },
  Food: {
    eaten: 'A comida estava deliciosa!',
    name: 'ração',
    info: 'Nada de mais aqui: carne seca, alguns biscoitos - coisas desse tipo.',
  },
  FrozenCarpaccio: {
    name: 'carpaccio congelado',
    invisible: 'Você vê suas mãos tornarem-se invisíveis!',
    harden: 'Você sente sua pele endurecer!',
    refresh: 'Revigorante!',
    better: 'Você se sente melhor!',
    info: 'É um pedaço de carne crua congelada. A única maneira de comer é cortando em fatias bem finas. E desta forma, fica surpreendentemente bom.',
  },
  MysteryMeat: {
    name: 'carne misteriosa',
    eaten: 'A comida estava com um gosto... esquisito.',
    hot: 'Ah! Está quente!',
    legs: 'Você não sente suas pernas!',
    notWell: 'Você não se sente bem.',
    stuffed: 'Você não aguenta comer mais nada.',
    info: 'Coma por sua própria conta e risco.',
  },
  OverpricedRation: {
    name: 'ração acima do preço',
    eaten: 'A comida estava razoável.',
    info: 'É como uma ração normal, mas menor.',
  },
  Pasty: {
    name: 'salgado',
    info: 'Este é um autêntico salgado da Cornualha com o recheio tradicional de carne bovina e batata.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
