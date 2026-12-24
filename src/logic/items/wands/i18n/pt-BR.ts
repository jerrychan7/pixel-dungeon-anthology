// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Esta fina varinha de {wood} é morna ao toque. Quem sabe o que vai fazer quando usada?',
    damage:
      'Quando esta varinha é usada como uma arma branca, seu dano médio é de {damage} pontos por acerto.',
    weapon: 'Você pode usar esta varinha como uma arma branca.',
    fizzles: 'sua varinha chiou; ela deve estar sem cargas por enquanto',
    selfTarget: 'Você não pode ser o alvo!',
    identify: 'Agora você conhece bem este item: {item}.',
    merged: 'você fundiu duas das suas varinhas para criar uma: {item}',
    selectToMerge: 'Selecione uma varinha para fundir',
    prompt: 'Escolha uma direção para atirar',
    broken: '{item} (se quebrou)',
    unknownName: 'varinha de {wood}',
    woods: {
      holly: 'azevinho',
      yew: 'teixo',
      ebony: 'ébano',
      cherry: 'cerejeira',
      teak: 'teca',
      rowan: 'sorveira',
      willow: 'salgueiro',
      mahogany: 'mogno',
      bamboo: 'bambu',
      purpleheart: 'roxinho',
      oak: 'carvalho',
      birch: 'bétula',
    },
  },
  WandOfAmok: {
    name: 'Varinha de Fúria',
    nothing: 'nada aconteceu',
    info: 'A luz roxa desta varinha irá causar um ataque de fúria no alvo, que atacará criaturas aleatórias nas suas proximidades.',
  },
  WandOfAvalanche: {
    name: 'Varinha de Avalanche',
    killed: 'Você se matou com sua própria Varinha de Avalanche...',
    info: 'Quando uma descarga desta varinha atinge uma parede (ou qualquer outro obstáculo sólido) provoca uma avalanche de pedras, causando danos e atordoando todas as criaturas na área afetada.',
  },
  WandOfBlink: {
    name: 'Varinha de Clarão',
    info: 'Esta varinha permitirá que você se teletransporte na direção escolhida. Criaturas e obstáculos inanimados irão bloquear o teletransporte.',
  },
  WandOfDisintegration: {
    name: 'varinha de desintegração',
    info: 'Esta varinha emite um feixe de energia destrutiva, que atravessa todas as criaturas no seu caminho. Quanto mais alvos ela atinge, mais dano causará a cada um deles.',
  },
  WandOfFirebolt: {
    name: 'Varinha de Fogo',
    killed: 'Você se matou com sua própria Varinha de Fogo...',
    info: 'Esta varinha solta rajadas de fogo mágico. Ela incendeia terrenos inflamáveis e causa dano e queimaduras à criatura que atingir.',
  },
  WandOfFlock: {
    baa1: 'Bééé!',
    baa2: 'Béé?',
    baa3: 'Béé.',
    baa4: 'Béé...',
    name: 'Varinha do Rebanho',
    info: 'Um movimento desta varinha invoca um rebanho de ovelhas mágicas, criando um obstáculo temporário e impenetrável.',
    sheep: 'ovelha',
    sheepInfo:
      'Esta é uma ovelha mágica. O que há de tão mágico sobre ela? Você não pode matá-la. Ela vai ficar lá até que magicamente desapareça, e ficará o tempo todo ruminando com um olhar vazio.',
  },
  WandOfLightning: {
    name: 'varinha do relâmpago',
    killed: 'Você se matou com sua própria Varinha do Relâmpago...',
    info: 'Esta varinha evoca arcos mortais de energia elétrica, que causam dano a várias criaturas que estiverem próximas.',
  },
  WandOfMagicMissile: {
    selectWand: 'Selecione uma varinha para aprimorar',
    disenchanted:
      'você desencantou a varinha de míssil mágico e usou a sua essência para aprimorar {item}',
    name: 'varinha de míssil mágico',
    killed: 'Você se matou com sua própria varinha de míssil mágico...',
    info: 'Esta varinha lança mísseis de pura energia mágica, causando dano moderado a uma criatura alvo.',
  },
  WandOfPoison: {
    name: 'Varinha de Veneno',
    nothing: 'nada aconteceu',
    info: 'A explosão vil deste pedaço torcido de madeira vai impregnar seu alvo com um veneno mortal. Uma criatura envenenada sofrerá dano periódico até que o efeito termine. A duração de seu efeito aumenta com o nível da varinha.',
  },
  WandOfReach: {
    transported: 'Você magicamente transportou {item} para a sua mochila',
    name: 'Varinha de Alcance',
    info: 'Esta varinha utilitária serve para pegar objetos à distância e para trocar de lugar com inimigos. As ondas de força mágica que ela irradia afetam todas as células no caminho: disparam armadilhas, pisoteiam a vegetação alta, abrem portas fechadas e fecham as abertas.',
  },
  WandOfRegrowth: {
    name: 'varinha da maturação',
    nothing: 'nada aconteceu',
    info: '"Quando a vida cessa, uma nova vida começa a crescer ... O eterno ciclo permanece sempre!"',
  },
  WandOfSlowness: {
    name: 'Varinha da Lentidão',
    nothing: 'nada aconteceu',
    info: 'Esta varinha fará com que uma criatura se mova ou ataque com a metade de sua velocidade normal até o fim de seu efeito',
  },
  WandOfTeleportation: {
    name: 'Varinha do Teleporte',
    teleported: '{name} teleportou {target} para algum lugar',
    nothing: 'nada aconteceu',
    info: 'Uma explosão desta varinha teleportará uma criatura contra a sua vontade para um lugar aleatório no andar atual.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
