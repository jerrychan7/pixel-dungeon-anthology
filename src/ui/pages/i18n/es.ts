// es 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Acerca de',
    text: 'Código y gráficos: Watabou\nMúsica: Cube_Code\n\nEste juego está inspirado en Brogue, de Brian Walker. Pruébalo en Windows, Mac OS o Linux: ¡es genial! ;)\n\nVisita la web oficial para más información:',
    portedFrom: 'Adaptado de {game}',
    edition:
      'Esta edición es una reescritura desde cero de Pixel Dungeon en TypeScript, publicada bajo GPLv3. Los gráficos son de Pixel Dungeon, de Watabou (GPLv3), agrupados en una sola imagen y convertidos a WebP.',
    translations:
      'Las traducciones proceden de Shattered Pixel Dungeon, Easier Sprouted PD y Remixed Dungeon, con cambios y añadidos.',
  },
  AmuletScene: {
    amulet: 'amuleto de yendor',
    text: 'Finalmente tienes el Amuleto de Yendor en tus manos. Usando su poder puedes dominar el mundo, traer prosperidad y paz a la gente o lo que sea. En cualquier caso, tu vida cambiará para siempre y este juego acabará aquí. O puedes seguir con tu vida mortal un poco más.',
    exit: 'Ha sido todo por hoy',
    stay: 'No he acabado todavía',
  },
  BadgesScene: {
    title: 'Tus Medallas',
    locked: 'Medalla bloqueada',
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
    total: 'Partidas Jugadas: ',
    noInfo: 'No hay información adicional.',
    unreadable: 'No se ha podido leer la clasificación.',
  },
  StartScene: {
    selectHero: 'Elige tu héroe',
    challenges: 'Desafíos',
    unlock: 'Para desbloquear esta clase, derrota al 3.er jefe con cualquier otra clase',
    load: 'Cargar partida',
    newGame: 'Nueva Partida',
    erase: 'Borrar partida actual',
    depthLevel: 'Piso: {depth}, nivel: {level}',
    really: '¿De verdad quieres empezar una nueva partida?',
    warning: 'Tu progreso actual será borrado.',
    yes: 'Sí, empezar una nueva partida.',
    no: 'No, volver al menú principal.',
    winTheGame: 'Para desbloquear los "Desafíos" gana una partida con cualquier personaje.',
    damagedSave:
      'No se puede leer la partida guardada de esta clase. Se conservará una copia cuando empieces una partida nueva.',
  },
  SurfaceScene: {
    pet: 'Mascota',
    gameOver: 'Fin del Juego',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Jugar',
    rankings: 'Clasificación',
    badges: 'Medallas',
    about: 'Acerca de',
    settings: 'Opciones',
    exit: 'Salir del Juego',
    stay: 'Quedarse',
    leaveAnyway: 'Salir de todos modos',
  },
} satisfies Translation<typeof en, 'es'>;
