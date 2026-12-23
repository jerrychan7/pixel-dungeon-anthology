// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify:
      'agora você está bastante familiarizado com seu {item} e pode identificá-lo como {result}.',
    unequipTitle: 'Tirar um anel',
    unequipMessage: 'Você só pode usar dois anéis por vez. Desequipe um dos seus anéis.',
    known: 'Isto é um {item}',
    tightens: 'Seu {item} aperta em torno de seu dedo dolorosamente.',
    broken: '{item} (se quebrou)',
    unknownName: 'anel de {gem}',
    unknownInfo:
      'Esta tira de metal é adornada com uma grande jóia de {gem} que brilha na escuridão. Quem sabe o efeito que tem quando usado?',
    onFinger: '{desc}\n\nVocê está com este anel no dedo: {name}.',
    onFingerCursed:
      '{desc}\n\nVocê está com este anel no dedo: {name}. Ele está amaldiçoado e você não consegue tirá-lo.',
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
    info: 'Usar um Anel de Detecção permite notar segredos escondidos - armadilhas e portas secretas - sem perder tempo procurando. Anéis de detecção degradados embotam seus sentidos, tornando mais difícil encontrar segredos mesmo quando você os procura ativamente.',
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
    info: 'Suas varinhas se tornarão mais poderosas no campo de energia que irradia deste Anel do Poder. Anéis de poder degradados enfraquecem suas varinhas.',
  },
  RingOfSatiety: {
    name: 'Anel de Saciedade',
    info: 'Ao usar um Anel de Saciedade, você pode ficar sem comida por mais tempo. Anéis de saciedade degradados terão o efeito oposto.',
  },
  RingOfShadows: {
    name: 'Anel das Sombras',
    info: 'Os inimigos terão menos chance de notar você se usar um Anel das Sombras. Anéis das sombras degradados alertarão inimigos que poderiam não ter notado sua presença.',
  },
  RingOfThorns: {
    name: 'Anel de Espinhos',
    info: 'Embora este anel não conjure espinhos reais, um inimigo que atacar você vai se ser ferido por uma fração do dano que ele infligiu. Atualizar este anel não vai dar nenhum bônus adicional.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
