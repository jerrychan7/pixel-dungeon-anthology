// pt-BR 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Idioma',
    saveFailed: 'Não foi possível salvar o jogo, então o idioma não foi alterado.',
    unreviewed: 'Parte não revisada por um falante nativo',
    cancel: 'Cancelar',
    keep: 'Não mudar o idioma',
    reload: 'Recarregar a página',
  },
  WndItem: {
    durability: 'Durabilidade',
  },
  WndHero: {
    catalogus: 'Catálogo',
    hero: 'Herói',
    stats: 'Dados',
    buffs: 'Efeitos',
    journal: 'Diário',
    strength: 'Força',
    health: 'Vida',
    experience: 'Experiência',
    goldCollected: 'Ouro Coletado',
    maximumDepth: 'Andar Máximo',
  },
  WndCatalogus: {
    title: 'Catálogo',
    potions: 'Poções',
    scrolls: 'Pergaminhos',
  },
  BadgesList: {
    title: 'Emblemas',
  },
  WndBag: {
    bags: 'Bolsas',
    backpack: 'mochila',
    noWeapon: 'sem arma',
    noArmor: 'sem armadura',
    noRing: 'sem anel',
  },
  WndBlacksmith: {
    name: 'Troll Ferreiro',
    prompt:
      'Ok, negócios são negócios, então o que eu posso fazer por você é reforjar 2 itens e transformá-los em um de melhor qualidade.',
    select: 'Selecione um item para reforjar',
    firstItem: 'primeiro item',
    secondItem: 'segundo item',
    reforge: 'Reforjá-los',
  },
  WndChallenges: {
    title: 'Desafios',
  },
  WndClass: {
    mastery: 'Maestria',
  },
  WndError: {
    title: 'ERRO',
  },
  WndGame: {
    menuLabel: 'Menu',
    settings: 'Ajustes',
    challenges: 'Desafios',
    start: 'Começar Novo Jogo',
    rankings: 'Classificação',
    mainMenu: 'Menu',
    return: 'Retornar ao Jogo',
  },
  WndJournal: {
    title: 'Diário',
  },
  WndStory: {
    label: 'História',
  },
  WndRanking: {
    label: 'Classificação',
    stats: 'Dados',
    items: 'Itens',
    badges: 'Emblemas',
    levelTitle: 'Nível {level} {className}',
    challenges: 'Desafios',
    strength: 'Força',
    health: 'Vida',
    gameDuration: 'Duração do Jogo',
    maximumDepth: 'Andar Máximo',
    mobsKilled: 'Inimigos Mortos',
    goldCollected: 'Ouro Coletado',
    foodEaten: 'Comida Consumida',
    potionsCooked: 'Poções Feitas',
    ankhsUsed: 'Ankhs Usados',
    error: 'Não foi possível carregar informações adicionais',
  },
  WndSettings: {
    label: 'Ajustes',
    zoomOut: 'Afastar',
    defaultZoom: 'Zoom padrão',
    zoomIn: 'Aproximar',
    scaleUp: 'Menu Maior',
    immersive: 'Modo Imersivo',
    brightness: 'Brilho',
    quickslot: 'Segundo atalho',
    music: 'Música',
    sound: 'Efeitos Sonoros',
    agent: 'Deixar uma IA do navegador ver e jogar',
  },
  WndLicenses: {
    originalGame: 'Jogo original',
    translations: 'Traduções',
    languageIcon: 'Ícone do botão de idioma',
    fonts: 'Fontes',
    libraries: 'Bibliotecas',
    fullRecord: 'Registro completo de licenças',
    loading: 'Carregando…',
    loadFailed: 'Não foi possível carregar o texto da licença.',
    openFile: 'Abrir o arquivo',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
