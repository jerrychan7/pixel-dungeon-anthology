// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'bumerangue',
    info: 'Ao ser jogado no inimigo, este projétil de madeira curvada irá retornar às mãos do jogador.',
  },
  CurareDart: {
    name: 'dardo envenenado',
  },
  Dart: {
    name: 'dardo',
  },
  IncendiaryDart: {
    name: 'dardo incendiário',
    info: 'A ponta de cada um desses dardos é projetada para fixar-se no alvo, enquanto os compostos instáveis amarrados em sua extensão explodem em chamas brilhantes.',
  },
  Javelin: {
    name: 'javelin',
  },
  MissileWeapon: {
    title: 'Arma de Misseis',
    yes: 'Sim, tenho certeza',
    no: 'Não, eu mudei de idéia',
    sure: 'Você realmente quer equipar isto como uma arma?',
    average: '\n\nA média de dano desta arma é igual a {damage} pontos por acerto. ',
    encumbered:
      'Por causa de sua força inadequada a precisão e velocidade do seu ataque com {name} é diminuída.',
    strong: 'Por causa de seu excesso de força o dano de seu ataque com {name} é aumentado.',
    held: '\n\nVocê mantém o {name} pronto.',
  },
  Tamahawk: {
    name: 'machadinha',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
