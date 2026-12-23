// pt-BR 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  BadgesList: {
    title: 'Emblemas',
  },
  WndBag: {
    backpack: 'mochila',
  },
  WndBlacksmith: {
    name: 'Troll Ferreiro',
    prompt:
      'Ok, negócios são negócios, então o que eu posso fazer por você é reforjar 2 itens e transformá-los em um de melhor qualidade.',
    select: 'Selecione um item para reforjar',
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
    settings: 'Ajustes',
    challenges: 'Desafios',
    start: 'Começar Novo Jogo',
    mainMenu: 'Menu',
    return: 'Retornar ao Jogo',
  },
  WndHero: {
    stats: 'Dados',
    journal: 'Diário',
    strength: 'Força',
    health: 'Vida',
    experience: 'Experiência',
    goldCollected: 'Ouro Coletado',
    maximumDepth: 'Andar Máximo',
  },
  WndJournal: {
    title: 'Diário',
  },
  WndRanking: {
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
    error: 'Não é possível carregar informações adicionais',
  },
  WndSettings: {
    label: 'Ajustes',
    defaultZoom: 'Zoom Default',
    scaleUp: 'Menu Maior',
    immersive: 'Modo Imersivo',
    brightness: 'Brilho',
    quickslot: 'Segundo Slot Rápido',
    music: 'Música',
    sound: 'Efeitos Sonoros',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
