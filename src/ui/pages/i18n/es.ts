// es 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Acerca de',
  },
  AmuletScene: {
    amulet: 'amuleto de yendor',
    text: 'Finalmente tienes el Amuleto de Yendor en tus manos. Usando su poder puedes dominar el mundo, traer prosperidad y paz a le gente o lo que sea. En cualquier caso, tu vida cambiará para siempre y este juego acabará aquí. O puedes seguir siendo un simple mortal un poco más.',
    exit: 'Ha sido todo por hoy',
    stay: 'No he acabado todavía',
  },
  BadgesScene: {
    title: 'Tus Medallas',
  },
  ExitButton: {
    back: 'Atrás',
  },
  InterlevelScene: {
    descending: 'Bajando',
    ascending: 'Subiendo',
    loading: 'Cargando',
    resurrecting: 'Reviviendo',
    returning: 'Volviendo',
    falling: '¡Cayendo!',
    fileNotFound: 'Archivo no encontrado por alguna razón...',
    error: 'Algo ha ido mal...',
  },
  RankingsScene: {
    title: 'Top de puntuaciones',
    noGames: 'No se han jugado partidas todavía.',
    total: 'Partidas Jugadas:',
    noInfo: 'No hay información adicional.',
  },
  StartScene: {
    challenges: 'Desafíos',
    load: 'Cargar partida',
    newGame: 'Nueva Partida',
    erase: 'Borrar partida actual',
    really: '¿De verdad quieres empezar una nueva partida?',
    warning: 'Tu progreso actual será borrado.',
    yes: 'Si, empezar una nueva partida.',
    no: 'No, volver al menú principal.',
    winTheGame: 'Para desbloquear los "Desafíos" gana una partida con cualquier personaje.',
  },
  SurfaceScene: {
    gameOver: 'Fin del Juego',
  },
  TitleScene: {
    play: 'Jugar',
    badges: 'Medallas',
    about: 'Acerca de',
    settings: 'Opciones',
  },
} satisfies Translation<typeof en, 'es'>;
