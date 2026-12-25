// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'BEBER',
    drop: 'SOLTAR',
    throw: 'LANZAR',
    endTheGame: 'TERMINAR LA PARTIDA',
    apply: 'APLICAR',
    equip: 'EQUIPAR',
    unequip: 'DESEQUIPAR',
    shatter: 'ROMPER',
    set: 'COLOCAR',
    return: 'REGRESAR',
    read: 'LEER',
    light: 'ENCENDER',
    spectralBlades: 'CUCHILLAS ESPECTRALES',
    moltenEarth: 'TIERRA FUNDIDA',
    smokeBomb: 'BOMBA DE HUMO',
    heroicLeap: 'SALTO HEROICO',
    open: 'ABRIR',
    eat: 'COMER',
    mine: 'EXTRAER',
    zap: 'DISPARAR',
    merge: 'COMBINAR',
    disenchant: 'DESENCANTAR',
    reforge: 'REFORJAR',
    plant: 'PLANTAR',
  },
  About: {
    sourceCode: 'Código fuente de esta edición',
    licenses: 'Licencias',
  },
  Language: {
    loadFailed: 'No se ha podido cargar {name}. Se muestra en inglés.',
    retry: 'Reintentar',
    retrying: 'Reintentando…',
    connectionFailed: 'No se ha podido cargar {name}. Comprueba tu conexión.',
    refresh: 'El juego se ha actualizado. Recarga la página.',
    close: 'Cerrar',
  },
  App: {
    newVersion: 'Hay una versión nueva lista.',
    update: 'Actualizar',
    pageTitle: 'Pixel Dungeon Anthology: Edición web',
    readingSaves: 'Leyendo partidas guardadas...',
    loadingImages: 'Cargando imágenes',
    imageProgress: 'Progreso de carga de imágenes',
    retry: 'Reintentar',
    slow: 'Está tardando mucho. Puedes seguir esperando o recargar la página.',
    saveFailed:
      'No se ha podido guardar la partida. Si cierras la página ahora, perderás el progreso.',
    saveFull:
      'No se pudo guardar: el almacenamiento del navegador está lleno. Libera espacio. No borres los datos de este sitio o perderás tus partidas guardadas.',
    close: 'Cerrar',
    pageFailed: 'No se ha podido cargar la página. Comprueba tu conexión e inténtalo de nuevo.',
    newerSave:
      'Esta partida guardada la escribió una versión más nueva del juego. Recarga la página para obtener la última versión. Tu partida guardada no se ha modificado. Si sigues viendo este mensaje después de recargar, inténtalo más tarde.',
    refresh: 'Recargar',
  },
  Failure: {
    openSavesDetail: 'El navegador no ha podido abrir la base de datos de partidas guardadas.',
    saveSlowDetail: 'Guardar la partida está tardando demasiado.',
    seeConsole: 'Los detalles están en la consola del navegador.',
    startFailed: 'El juego no ha podido iniciarse. Recarga la página.',
    unsupported: 'Este navegador no puede ejecutar el juego.',
    unsupportedDetail:
      'Al navegador le faltan funciones necesarias para guardar (navigator.locks e IndexedDB). Ocurre cuando el navegador es demasiado antiguo o cuando el juego se abre desde una dirección http de una red local: usa https o localhost.',
    tooOldDetail: 'Este navegador es demasiado antiguo. Actualízalo o usa otro.',
    readSaves: 'No se han podido leer las partidas guardadas.',
    openElsewhere: 'El juego ya está abierto en otra pestaña. Cierra esa y pulsa Reintentar.',
    images: 'No se han podido cargar las imágenes. Si reintentar no sirve, recarga la página.',
    imagesDetail: 'Imágenes que no se han podido cargar: {count} ({names}).',
    crashed: 'Algo ha fallado en el juego. Recarga la página.',
    screen: 'Algo ha fallado en la pantalla. Recarga la página.',
    screenStart: 'No se ha podido iniciar la pantalla.',
    webgl2:
      'Este navegador no puede abrir WebGL2, así que no se puede dibujar la mazmorra. Usa un navegador más reciente o activa la aceleración por hardware en los ajustes del navegador.',
    endRun: 'Algo ha fallado al terminar la partida. Recarga la página.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'es'>;
