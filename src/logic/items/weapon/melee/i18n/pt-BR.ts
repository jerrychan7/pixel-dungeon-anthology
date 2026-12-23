// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    damage: 'O dano médio é de {damage} pontos por acerto. ',
    typicalDamage:
      'O dano médio normal é de {damage} pontos por acerto e, geralmente, requer {str} pontos de força. ',
    tooHeavy: 'Provavelmente, esta arma é muito pesada para você. ',
    balancedSpeed: 'Foi balanceada para deixa-la mais rápida. ',
    balancedAccuracy: 'Foi balanceada para deixa-la mais precisa. ',
    enchanted: 'Está Encantada',
  },
  BattleAxe: {
    name: 'machado de batalha',
    info: 'A enorme cabeça de ferro deste Machado de Batalha causa danos a cada golpe por causa do grande peso.',
  },
  Dagger: {
    name: 'adaga',
    info: 'Uma adaga de ferro simples com um cabo de madeira bem gasto.',
  },
  Glaive: {
    name: 'gládio',
    info: 'Uma arma de haste que consiste numa lâmina de espada na extremidade de uma vara.',
  },
  Knuckles: {
    name: 'Soco Inglês',
    info: 'Também conhecido por Soqueira, é uma peça de ferro com formato específico para colocar em seus dedos.',
  },
  Longsword: {
    name: 'espada longa',
    info: 'Esta lâmina imponente causa danos graves ao investir seu peso em cada corte.',
  },
  Mace: {
    name: 'clava',
    info: 'A cabeça de ferro desta arma causa danos substanciais.',
  },
  Quarterstaff: {
    name: 'bastão',
    info: 'Um bastão de madeira dura, suas pontas são revestidas de ferro.',
  },
  ShortSword: {
    selectWeapon: 'Selecione uma arma para aprimorar',
    reforged: 'você refez a espada curta para melhorar seu {item}',
    notBoomerang: 'você não pode atualizar um bumerangue dessa forma',
    name: 'Espada Curta',
    info: 'Na verdade, é bastante curta, apenas alguns centímetros mais longo do que um punhal.',
  },
  Spear: {
    name: 'lança',
    info: 'Um bastão de madeira com aço afiado na ponta.',
  },
  Sword: {
    name: 'espada',
  },
  WarHammer: {
    name: 'martelo de guerra',
    info: 'Poucas criaturas podem suportar o golpe esmagador desta grande massa de chumbo e aço, mas só os mais fortes e aventureiros pode usá-lo de forma eficaz.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
