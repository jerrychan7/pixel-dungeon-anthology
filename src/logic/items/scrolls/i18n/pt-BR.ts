// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Você não pode ler um pergaminho enquanto estiver cego.',
    unknownName: 'pergaminho "{rune}"',
    unknownInfo:
      'Este pergaminho está coberto por uma escrita indecifrável e traz como título a runa {rune}. Quem sabe o que vai acontecer quando for lido em voz alta?',
  },
  InventoryScroll: {
    warning:
      'Você realmente deseja cancelar o uso do pergaminho? Ele será descartado de qualquer forma!',
    yes: 'Sim, eu tenho certeza',
    no: 'Não, eu mudei de ideia',
    title: 'Escolha um item',
  },
  ScrollOfChallenge: {
    name: 'Pergaminho do Desafio',
    roar: 'O pergaminho emite um rugido desafiador que ecoa em todo o calabouço!',
    info: 'Ao ler em voz alta, este pergaminho irá desencadear um rugido desafiador que vai despertar todos os monstros e alertá-los para a localização do leitor.',
  },
  ScrollOfEnchantment: {
    glows: 'algo seu brilha no escuro: {item}',
    name: 'pergaminho de encantamento',
    title: 'Escolha um item para encantar',
    info: 'Este pergaminho é capaz de imbuir uma arma ou uma armadura com um encantamento aleatório, concedendo-lhe um poder especial.',
  },
  ScrollOfIdentify: {
    name: 'pergaminho de identificação',
    title: 'Escolha um item para identificar',
    itIs: 'Este item é: {item}',
    info: 'Revela permanentemente durante o jogo todos os segredos de determinado item',
  },
  ScrollOfLullaby: {
    name: 'pergaminho do acalento',
    melody: 'O pergaminho emite uma melodia suave.',
    one: 'O pergaminho emite uma melodia suave e {name} adormece!',
    many: 'O pergaminho emite uma melodia suave e os monstros adormecem!',
    info: 'A melodia suave vai colocar todas as criaturas em seu campo de visão em um sono profundo, dando-lhe a chance de fugir ou fazer um ataque surpresa sobre eles.',
  },
  ScrollOfMagicMapping: {
    layout: 'Você agora sabe o formato deste andar.',
    name: 'pergaminho de mapeamento mágico',
    info: 'Quando este pergaminho for lido, uma imagem de clareza cristalina será entalhada em sua memória, alertando você sobre a configuração precisa deste nível e revelando todos os seus segredos ocultos. As localizações de itens e de criaturas permanecerão desconhecidas.',
  },
  ScrollOfMirrorImage: {
    name: 'pergaminho da imagem espelhada',
    info: 'O encantamento deste pergaminho irá criar imagens ilusórias de seu leitor. Essas imagens irão perseguir seus inimigos.',
  },
  ScrollOfPsionicBlast: {
    name: 'Pergaminho de Explosão Psiônica',
    info: 'Este pergaminho contém energia destrutiva que pode ser psionicamente canalizada para causar um grande dano a todas as criaturas dentro do campo de visão. O clarão que a acompanha cegará temporariamente todos na área de efeito, inclusive o leitor do pergaminho.',
  },
  ScrollOfRecharging: {
    name: 'pergaminho da recarga',
    nothing: 'uma onda de energia percorre sua mochila, mas nada acontece',
    info: 'O poder mágico bruto preso neste pergaminho irá, quando liberado, recarregar todas as varinhas do leitor para a carga máxima.',
    charged: {
      one: 'uma onda de energia percorre sua mochila e recarrega sua varinha',
      other: 'uma onda de energia percorre sua mochila e recarrega suas varinhas',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: 'Sua mochila brilha com uma luz pura, e uma energia maléfica se dispersa.',
    notCleansed: 'Sua mochila brilha com uma luz pura, mas nada acontece.',
    name: 'pergaminho de remover maldição',
    info: 'A invocação neste pergaminho removerá instantaneamente de sua arma, armadura, anéis e itens carregados quaisquer encantamentos malignos que possam impedir o usuário de removê-los.',
  },
  ScrollOfTeleportation: {
    teleported: 'Em um piscar de olhos, você foi teletransportado para outro lugar no andar.',
    noTeleport: 'A forte aura mágica deste lugar impede seu teletransporte!',
    name: 'pergaminho de teletransportação',
    info: 'O feitiço neste pergaminho transporta instantaneamente o leitor para um local aleatório no nível da masmorra. Ele pode ser usado para escapar de uma situação perigosa, mas um leitor azarado pode acabar em um lugar ainda mais perigoso.',
  },
  ScrollOfTerror: {
    name: 'pergaminho do terror',
    flash: 'O pergaminho emite uma brilhante luz vermelha.',
    one: 'O pergaminho emite uma brilhante luz vermelha e {name} foge!',
    many: 'O pergaminho emite uma brilhante luz vermelha e os monstros fogem!',
    info: 'Um flash de luz vermelha irá causar terror a todas as criaturas em seu campo de visão, fazendo com que fujam de você. Atacar um inimigo em fuga irá dissipar o efeito.',
  },
  ScrollOfUpgrade: {
    looksBetter: 'este item com certeza parece melhor agora: {item}',
    name: 'Pergaminho do Aprimoramento',
    title: 'Escolha um item para aprimorar',
    info: 'Este pergaminho irá aprimorar um único item, melhorando sua qualidade. Uma varinha ganhará poder e número de cargas; uma arma causará mais dano ou acertará o alvo com mais frequência; uma armadura desviará golpes adicionais; o efeito de um anel será intensificado. Armas e armaduras também exigirão menos força para serem usadas, e qualquer maldição sobre o item será removida.',
  },
  ScrollOfWipeOut: {
    blinded: 'Você não pode ler um pergaminho enquanto estiver cego.',
    name: 'pergaminho da aniquilação',
    info: 'Leia este pergaminho para liberar a ira dos espíritos da masmorra, matando tudo no nível atual. Bem, quase tudo. Algumas das criaturas mais poderosas podem não ser afetadas.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
