// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'BEBER',
    drop: 'DESCARTAR',
    throw: 'JOGAR',
    endTheGame: 'TERMINAR O JOGO',
    apply: 'APLICAR',
    equip: 'EQUIPAR',
    unequip: 'DESEQUIPAR',
    shatter: 'QUEBRAR',
    set: 'ATIVAR',
    return: 'RETORNAR',
    read: 'LER',
    light: 'ACENDER',
    spectralBlades: 'LÂMINAS ESPECTRAIS',
    moltenEarth: 'TERRA DERRETIDA',
    smokeBomb: 'BOMBA DE FUMAÇA',
    heroicLeap: 'SALTO HEROICO',
    open: 'ABRIR',
    eat: 'COMER',
    mine: 'MINERAR',
    zap: 'ATIRAR',
    merge: 'FUNDIR',
    disenchant: 'DESENCANTAR',
    reforge: 'REFORJAR',
    plant: 'PLANTAR',
  },
  About: {
    sourceCode: 'Código-fonte desta edição',
    licenses: 'Licenças',
  },
  Language: {
    loadFailed: 'Não foi possível carregar {name}. Exibindo em inglês.',
    retry: 'Tentar de novo',
    retrying: 'Tentando de novo…',
    connectionFailed: 'Não foi possível carregar {name}. Verifique sua conexão.',
    refresh: 'O jogo foi atualizado. Recarregue a página.',
    close: 'Fechar',
  },
  App: {
    newVersion: 'Uma nova versão está pronta.',
    update: 'Atualizar',
    pageTitle: 'Pixel Dungeon Anthology: Edição web',
    readingSaves: 'Lendo jogos salvos...',
    loadingImages: 'Carregando imagens',
    imageProgress: 'Progresso do carregamento de imagens',
    retry: 'Tentar de novo',
    slow: 'Isso está demorando muito. Você pode continuar esperando ou recarregar a página.',
    saveFailed:
      'Não foi possível salvar o jogo. Se fechar a página agora, você perderá o progresso.',
    saveFull:
      'Não foi possível salvar: o armazenamento do navegador está cheio. Libere espaço. Não limpe os dados deste site, ou seus jogos salvos serão perdidos.',
    close: 'Fechar',
    pageFailed: 'Não foi possível carregar a página. Verifique sua conexão e tente de novo.',
    newerSave:
      'Este jogo salvo foi gravado por uma versão mais nova do jogo. Recarregue a página para obter a versão mais recente. Seu jogo salvo não foi alterado. Se esta mensagem continuar aparecendo depois de recarregar, tente de novo mais tarde.',
    refresh: 'Recarregar',
  },
  Failure: {
    openSavesDetail: 'O navegador não conseguiu abrir o banco de dados de jogos salvos.',
    saveSlowDetail: 'Salvar o jogo está demorando demais.',
    seeConsole: 'Os detalhes estão no console do navegador.',
    startFailed: 'O jogo não conseguiu iniciar. Recarregue a página.',
    unsupported: 'Este navegador não consegue rodar o jogo.',
    unsupportedDetail:
      'Faltam ao navegador recursos necessários para salvar (navigator.locks e IndexedDB). Isso acontece quando o navegador é antigo demais ou quando o jogo é aberto por um endereço http em uma rede local: use https ou localhost.',
    tooOldDetail: 'Este navegador é antigo demais. Atualize-o ou use outro.',
    readSaves: 'Não foi possível ler os jogos salvos.',
    openElsewhere: 'O jogo já está aberto em outra aba. Feche-a e toque em Tentar de novo.',
    images:
      'Não foi possível carregar as imagens. Se tentar de novo não resolver, recarregue a página.',
    imagesDetail: 'Imagens que não carregaram: {count} ({names}).',
    crashed: 'Algo deu errado no jogo. Recarregue a página.',
    screen: 'Algo deu errado na tela. Recarregue a página.',
    screenStart: 'Não foi possível iniciar a tela.',
    webgl2:
      'Este navegador não consegue abrir o WebGL2, então a masmorra não pode ser desenhada. Use um navegador mais novo ou ative a aceleração de hardware nas configurações do navegador.',
    endRun: 'Algo deu errado ao encerrar a partida. Recarregue a página.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
