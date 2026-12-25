// pt-BR 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Selecione uma célula para examinar',
    label: 'Barra de ferramentas',
    wait: 'Esperar',
    search: 'procurar',
    examine: 'Examinar',
    inventory: 'Inventário',
  },
  QuickSlot: {
    selectItem: 'Selecione um item para o atalho',
    empty: 'Atalho vazio',
  },
  AttackIndicator: {
    attack: 'Atacar: {name}',
  },
  Banner: {
    gameOver: 'Fim de Jogo',
    bossSlain: 'Chefe derrotado',
  },
  BusyIndicator: {
    busy: 'Ocupado',
  },
  DangerIndicator: {
    visibleEnemies: { one: 'Inimigos à vista: {count}', other: 'Inimigos à vista: {count}' },
  },
  LootIndicator: {
    pickUp: 'Pegar',
  },
  ResumeButton: {
    resume: 'Continuar',
  },
  StatusPane: {
    hero: 'Herói',
    health: 'Vida',
    menu: 'Menu',
  },
  Toast: {
    close: 'Fechar',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
