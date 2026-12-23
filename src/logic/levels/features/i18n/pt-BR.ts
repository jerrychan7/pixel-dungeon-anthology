// 巴西葡萄牙语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'O que está fazendo aqui?',
    tip1: 'Não superestime sua força, use armas e armaduras que você pode manipular.',
    tip2: 'Nem todas as portas da masmorra são visíveis à primeira vista. Se você estiver preso, procure por algo oculto, como portas escondidas.',
    tip5: 'Cuidado com o Goo!',
    tip6: 'Pixel-Mart - tudo que você precisa para ter sucesso em sua aventura!',
    tip7: 'Identifique suas poções e pergaminhos o mais rápido possível. Não adie para o momento em que você realmente precisar deles.',
    tip8: 'Passar fome não machuca, mas estar faminto machuca.',
    tip10: 'Não deixe o Tengu fugir!',
    tip11: 'Pixel-Mart. Gaste dinheiro. Viva mais.',
    tip12:
      'Quando você for atacado por vários monstros ao mesmo tempo, tente recuar para atrás de uma porta.',
    tip14:
      'Não faz sentido em ter mais de um Ankh ao mesmo tempo, já que você irá perde-los ao ressuscitar.',
    tip15: 'PERIGO! Máquinas pesadas podem causar ferimentos, perda de membros ou a morte!',
    tip16: 'Pixel-Mart. Uma vida mais segura na masmorra.',
    tip17: 'Quando você melhora uma arma encantada, há uma chance do encantamento ser destruido.',
    tip20: 'Nenhuma arma é permitida na presença de Vossa Majestade!',
    tip21: 'Pixel-Mart. Preços especiais para caçadores de demônios!',
  },
  Chasm: {
    title: 'Abismo',
    yes: 'Sim, sei o que faço',
    no: 'Não, eu mudei de ideia',
    jump: 'Você realmente quer pular no abismo? Provavelmente, você vai morrer.',
    onDeath: 'Você caiu e morreu...',
  },
  AlchemyPot: { selectSeed: 'Escolha uma semente para jogar' },
} satisfies Translation<typeof en, 'pt-BR'>;
