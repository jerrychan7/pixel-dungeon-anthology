// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify:
      'agora você está bastante familiarizado com seu {item} e pode identificá-lo como {result}.',
    known: 'Isto é um {item}',
    tightens: 'Seu {item} aperta em torno de seu dedo dolorosamente.',
    unknownName: 'anel de {gem}',
    unknownInfo:
      'Esta tira de metal é adornada com uma grande jóia de {gem} que brilha na escuridão. Quem sabe o efeito que tem quando usado?',
    onFinger: '{desc}\n\nO {name} está em seu dedo.',
    onFingerCursed:
      '{desc}\n\nO {name} está em seu dedo, e porque ele é amaldiçoado, você não tem como removê-lo.',
    lurking: '{desc}\n\nVocê pode sentir a magia maléfica escondida dentro do {name}.',
    gems: {
      diamond: 'diamante',
      opal: 'opala',
      garnet: 'granada',
      ruby: 'rubi',
      amethyst: 'ametista',
      topaz: 'topázio',
      onyx: 'ônix',
      tourmaline: 'turmalina',
      emerald: 'esmeralda',
      sapphire: 'safira',
      quartz: 'quartzo',
      agate: 'ágata',
    },
  },
  RingOfAccuracy: {
    name: 'anel da precisão',
    info: 'Este anel aumenta a sua chance de acertar o inimigo.',
  },
  RingOfDetection: {
    name: 'Anel de Detecção',
    info: 'Usar este anel permitirá que o usuário note segredos escondidos -armadilhas e portas secretas- sem perder tempo para pesquisar. Anéis de detecção degradados são maçantes para seus sentidos, tornando-o mais difícil de encontrar segredos mesmo quando busca ativamente por eles.',
  },
  RingOfElements: {
    name: 'anel dos elementos',
    info: 'Este anel proporciona resistência a diferentes elementos, como fogo, eletricidade, gases, etc. Além disso, diminui a duração dos efeitos negativos.',
  },
  RingOfEvasion: {
    name: 'anel da evasão',
    info: 'Este anel aumenta a sua chance de se esquivar de um ataque inimigo.',
  },
  RingOfHaggler: {
    name: 'Anel da Barganha',
    info: 'Na verdade, este anel não fornece qualquer efeito mágico, mas demonstra a comerciantes e vendedores que o dono do anel é um membro da Guild dos Ladrões. Normalmente, eles tem o prazer de dar um desconto em troca de garantia de imunidade temporária. Atualizar este anel não vai dar nenhum bônus adicional.',
  },
  RingOfHaste: {
    name: 'anel da pressa',
    info: 'Este anel acelera o fluxo de tempo de seu portador, permitindo que se possa executar todas as ações um pouco mais rápido.',
  },
  RingOfHerbalism: {
    name: 'Anel das Ervas',
    info: 'Este anel aumenta a sua chance de coletar orvalho e sementes sobre a grama.',
  },
  RingOfMending: {
    name: 'Anel da Regeneração',
    info: 'Este anel aumenta propriedades regenerativas do corpo, permitindo que se possa recuperar a vida perdida em um ritmo acelerado. Anéis degradadas vão diminuir ou mesmo interromper sua regeneração natural.',
  },
  RingOfPower: {
    name: 'Anel do Poder',
    info: 'Suas varinhas se tornarão mais poderosas no campo de energia que irradia a partir deste anel. Anéis de Poder degradados, enfraquecem suas varinhas.',
  },
  RingOfSatiety: {
    name: 'Anel de Saciedade',
    info: 'Ao usar este anel, você pode ficar sem comida por mais tempo. Anéis de Saciedade degradados terão o efeito oposto.',
  },
  RingOfShadows: {
    name: 'Anel das Sombras',
    info: 'Inimigos serão menos propensos a notar você se você usar este anel. Anéis das Sobras degradados irão alertar os inimigos que poderiam não ter notado sua presença.',
  },
  RingOfThorns: {
    name: 'Anel de Espinhos',
    info: 'Embora este anel não conjure espinhos reais, um inimigo que atacar você vai se ser ferido por uma fração do dano que ele infligiu. Atualizar este anel não vai dar nenhum bônus adicional.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
