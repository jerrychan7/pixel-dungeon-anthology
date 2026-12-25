// es 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: 'Selecciona una casilla para examinarla',
    label: 'Barra de herramientas',
    wait: 'Esperar',
    search: 'buscar',
    examine: 'Examinar',
    inventory: 'Inventario',
  },
  QuickSlot: {
    selectItem: 'Selecciona un objeto para el acceso rápido',
    empty: 'Acceso rápido vacío',
  },
  AttackIndicator: {
    attack: 'Atacar: {name}',
  },
  Banner: {
    gameOver: 'Fin del Juego',
    bossSlain: 'Jefe derrotado',
  },
  BusyIndicator: {
    busy: 'Ocupado',
  },
  DangerIndicator: {
    visibleEnemies: { one: 'Enemigos a la vista: {count}', other: 'Enemigos a la vista: {count}' },
  },
  LootIndicator: {
    pickUp: 'Recoger',
  },
  ResumeButton: {
    resume: 'Continuar',
  },
  StatusPane: {
    hero: 'Héroe',
    health: 'Salud',
    menu: 'Menú',
  },
  Toast: {
    close: 'Cerrar',
  },
} satisfies Translation<typeof en, 'es'>;
