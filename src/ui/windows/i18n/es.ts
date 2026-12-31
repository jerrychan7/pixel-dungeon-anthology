// es 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Idioma',
    saveFailed: 'No se ha podido guardar la partida, así que no se ha cambiado el idioma.',
    unreviewed: 'Parte sin revisar por un hablante nativo',
    cancel: 'Cancelar',
    keep: 'No cambiar de idioma',
    reload: 'Recargar la página',
  },
  WndItem: {
    durability: 'Durabilidad',
  },
  WndHero: {
    catalogus: 'Catálogo',
    hero: 'Héroe',
    stats: 'Estado',
    buffs: 'Efectos',
    journal: 'Diario',
    strength: 'Fuerza',
    health: 'Salud',
    experience: 'Experiencia',
    goldCollected: 'Oro Recolectado',
    maximumDepth: 'Profundidad Máxima',
  },
  WndCatalogus: {
    title: 'Catálogo',
    potions: 'Pociones',
    scrolls: 'Pergaminos',
  },
  BadgesList: {
    title: 'Medallas',
  },
  WndBag: {
    bags: 'Bolsas',
    backpack: 'mochila',
    noWeapon: 'sin arma',
    noArmor: 'sin armadura',
    noRing: 'sin anillo',
  },
  WndBlacksmith: {
    name: 'herrero troll',
    prompt:
      'De acuerdo, un trato es un trato. Esto es lo que puedo hacer por ti: puedo reforjar 2 objetos y convertirlos en uno de mejor calidad.',
    select: 'Selecciona un artículo para reforjar',
    firstItem: 'primer objeto',
    secondItem: 'segundo objeto',
    reforge: 'Reforjarlos',
  },
  WndChallenges: {
    title: 'Desafíos',
  },
  WndClass: {
    mastery: 'Maestría',
  },
  WndError: {
    title: 'ERROR',
  },
  WndGame: {
    menuLabel: 'Menú',
    settings: 'Opciones',
    challenges: 'Desafíos',
    start: 'Empezar Nueva Partida',
    rankings: 'Clasificación',
    mainMenu: 'Menú Principal',
    return: 'Volver al Juego',
  },
  WndJournal: {
    title: 'Diario',
  },
  WndStory: {
    label: 'Historia',
  },
  WndRanking: {
    label: 'Clasificación',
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
    error: 'No se ha podido cargar la información adicional',
  },
  WndSettings: {
    label: 'Opciones',
    zoomOut: 'Alejar',
    defaultZoom: 'Zoom por defecto',
    zoomIn: 'Acercar',
    scaleUp: 'Escalar UI',
    immersive: 'Modo inmersivo',
    brightness: 'Brillo',
    quickslot: '2.º acceso rápido',
    music: 'Música',
    sound: 'Sonido',
    agent: 'Dejar que una IA del navegador vea y juegue',
  },
  WndLicenses: {
    originalGame: 'Juego original',
    translations: 'Traducciones',
    languageIcon: 'Icono del botón de idioma',
    fonts: 'Fuentes',
    libraries: 'Bibliotecas',
    fullRecord: 'Registro completo de licencias',
    loading: 'Cargando…',
    loadFailed: 'No se pudo cargar el texto de la licencia.',
    openFile: 'Abrir el archivo',
  },
} satisfies Translation<typeof en, 'es'>;
