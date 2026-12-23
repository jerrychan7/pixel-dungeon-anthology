// 巴西葡萄牙语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'O que está fazendo aqui?',
    tip1: 'Não superestime sua força, use armas e armaduras que você consiga manejar.',
    tip2: 'Nem todas as portas da masmorra são visíveis à primeira vista. Se você estiver preso, procure por algo oculto, como portas escondidas.',
    tip3: 'Lembre-se de que aumentar a sua força não é a única maneira de usar equipamentos melhores, você pode conseguir de outra forma, reduzindo o requisito de força com Pergaminhos do Aprimoramento.',
    tip4: 'Você pode gastar seu ouro em lojas nos andares mais profundos da masmorra. A primeira fica no 6º andar.',
    tip5: 'Cuidado com o Goo!',
    tip6: 'Pixel-Mart - tudo que você precisa para ter sucesso em sua aventura!',
    tip7: 'Identifique suas poções e pergaminhos o mais rápido possível. Não adie para o momento em que você realmente precisar deles.',
    tip8: 'Ter fome não machuca, mas morrer de fome machuca.',
    tip9: 'Ataques de surpresa têm mais chance de acertar. Por exemplo, você pode emboscar seu inimigo atrás de uma porta fechada quando perceber que ele está se aproximando.',
    tip10: 'Não deixe o Tengu fugir!',
    tip11: 'Pixel-Mart. Gaste dinheiro. Viva mais.',
    tip12:
      'Quando você for atacado por vários monstros ao mesmo tempo, tente recuar para atrás de uma porta.',
    tip13: 'Se você está pegando fogo e levitando, você não pode apagar o fogo na água.',
    tip14:
      'Não faz sentido ter mais de um Ankh ao mesmo tempo, porque você os perderá ao ressuscitar.',
    tip15: 'PERIGO! Máquinas pesadas podem causar ferimentos, perda de membros ou a morte!',
    tip16: 'Pixel-Mart. Uma vida mais segura na masmorra.',
    tip17: 'Quando você melhora uma arma encantada, há uma chance do encantamento ser destruído.',
    tip18:
      'Armas e armaduras se deterioram mais rápido que varinhas e anéis, mas há mais maneiras de consertá-las.',
    tip19:
      'A única forma de obter um pergaminho da aniquilação é recebê-lo como presente dos espíritos da masmorra.',
    tip20: 'Nenhuma arma é permitida na presença de Sua Majestade!',
    tip21: 'Pixel-Mart. Preços especiais para caçadores de demônios!',
    burn: 'Quando você tenta ler a placa, ela explode em chamas esverdeadas.',
  },
  Chasm: {
    title: 'Abismo',
    yes: 'Sim, sei o que faço',
    no: 'Não, eu mudei de ideia',
    jump: 'Você realmente quer pular no abismo? Você pode morrer.',
    onDeath: 'Você caiu e morreu...',
  },
  AlchemyPot: {
    selectSeed: 'Escolha uma semente para jogar',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
