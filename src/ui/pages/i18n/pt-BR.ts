// pt-BR 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Sobre',
    text: 'Código e gráficos: Watabou\nMúsica: Cube_Code\n\nEste jogo é inspirado no Brogue, de Brian Walker. Experimente-o no Windows, Mac OS ou Linux: é incrível! ;)\n\nVisite o site oficial para mais informações:',
    portedFrom: 'Portado de {game}',
    edition:
      'Esta edição é uma reescrita do zero do Pixel Dungeon em TypeScript, lançada sob a GPLv3. Os gráficos são do Pixel Dungeon, de Watabou (GPLv3), reunidos em uma única imagem e convertidos para WebP.',
    translations:
      'As traduções vêm de Shattered Pixel Dungeon, Easier Sprouted PD e Remixed Dungeon, com alterações e acréscimos.',
  },
  AmuletScene: {
    amulet: 'amuleto de yendor',
    text: 'Você finalmente tem em mãos o Amuleto de Yendor. Usando o seu poder, você pode dominar o mundo ou trazer paz e prosperidade para as pessoas ou o que quiser. De qualquer forma, sua vida vai mudar para sempre e este jogo vai terminar aqui. Ou você pode continuar com sua vida mortal um pouco mais.',
    exit: 'Já terminei',
    stay: 'Ainda não terminei',
  },
  BadgesScene: {
    title: 'Seus Emblemas',
    locked: 'Emblema bloqueado',
  },
  ExitButton: {
    back: 'Voltar',
  },
  InterlevelScene: {
    descending: 'Descendo',
    ascending: 'Subindo',
    loading: 'Carregando',
    resurrecting: 'Ressuscitando',
    returning: 'Retornando',
    falling: 'Caindo!',
    fileNotFound: 'Arquivo não encontrado. Por algum motivo.',
    error: 'Algo está errado...',
  },
  RankingsScene: {
    title: 'Melhores Rankings',
    noGames: 'Nenhum jogo foi iniciado ainda.',
    total: 'Tentativas: ',
    noInfo: 'Sem informações adicionais.',
    unreadable: 'Não foi possível ler a classificação.',
  },
  StartScene: {
    selectHero: 'Escolha seu herói',
    challenges: 'Desafios',
    unlock: 'Para desbloquear esta classe, derrote o 3º chefe com qualquer outra classe',
    load: 'Carregar Jogo',
    newGame: 'Novo Jogo',
    erase: 'Apagar jogo atual',
    depthLevel: 'Andar: {depth}, nível: {level}',
    really: 'Você realmente quer começar um novo jogo?',
    warning: 'O seu progresso no jogo atual será apagado.',
    yes: 'Sim, iniciar novo jogo',
    no: 'Não, voltar ao menu principal',
    winTheGame: 'Para desbloquear "Desafios", ganhe o jogo com pelo menos uma classe de jogador.',
    damagedSave:
      'Não é possível ler o jogo salvo desta classe. Uma cópia dele será mantida quando você começar um novo jogo.',
  },
  SurfaceScene: {
    pet: 'Mascote',
    gameOver: 'Game Over',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Jogar',
    rankings: 'Classificação',
    badges: 'Emblemas',
    about: 'Sobre',
    settings: 'Ajustes',
    exit: 'Sair do Jogo',
    stay: 'Ficar',
    leaveAnyway: 'Sair mesmo assim',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
