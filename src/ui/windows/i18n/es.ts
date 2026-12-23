// es 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  BadgesList: {
    title: 'Medallas',
  },
  WndBag: {
    backpack: 'mochila',
  },
  WndBlacksmith: {
    name: 'herrero troll',
    prompt:
      'De acuerdo, un trato es un trato. Esto es lo que puedo hacer por ti: puedo re-forjar 2 objetos y convertirlos en uno de mejor calidad.',
    select: 'Selecciona un articulo para re-forjar',
    reforge: 'Forjarlos',
  },
  WndChallenges: {
    title: 'Desafíos',
  },
  WndClass: {
    mastery: 'Maestría',
  },
  WndGame: {
    menuLabel: 'Menú',
    settings: 'Opciones',
    challenges: 'Desafíos',
    start: 'Empezar Nueva Partida',
    mainMenu: 'Menú Principal',
    return: 'Volver al Juego',
  },
  WndHero: {
    stats: 'Estado',
    buffs: 'Efectos',
    journal: 'Diario',
    strength: 'Fuerza',
    health: 'Salud',
    experience: 'Experiencia',
    goldCollected: 'Oro Recolectado',
    maximumDepth: 'Profundidad Máxima',
  },
  WndJournal: {
    title: 'Diario',
  },
  WndRanking: {
    stats: 'Estado',
    items: 'Ítems',
    badges: 'Medallas',
    levelTitle: 'Nivel {level} {className}',
    challenges: 'Desafíos',
    strength: 'Fuerza',
    health: 'Salud',
    gameDuration: 'Duración de la Partida',
    maximumDepth: 'Profundidad Máxima',
    mobsKilled: 'Monstruos Asesinados',
    goldCollected: 'Oro Recolectado',
    foodEaten: 'Comida Consumida',
    potionsCooked: 'Pociones cocinadas',
    ankhsUsed: 'Ankhs usados',
    error: 'Incapaz de cargar información adicional',
  },
  WndSettings: {
    label: 'Opciones',
    defaultZoom: 'Zoom por defecto',
    scaleUp: 'Escalar UI',
    immersive: 'Modo inmersivo',
    brightness: 'Brillo',
    music: 'Musica',
    sound: 'Sonido',
  },
} satisfies Translation<typeof en, 'es'>;
