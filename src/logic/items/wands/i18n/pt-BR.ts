// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Esta fina varinha de {wood} é quente ao seu toque. Quem sabe o que vai fazer quando usada?',
    damage:
      'Quando esta varinha é usada como uma arma branca, seu dano médio é de {damage} pontos por acerto.',
    weapon: 'Você pode usar esta varinha como uma arma branca.',
    fizzles: 'sua varinha chiou; ele deve estar sem cargas por enquanto',
    selfTarget: 'Você não consegue mirar em si mesmo!',
    prompt: 'Escolha uma direção para atirar',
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
  },
  WandOfAvalanche: {
    name: 'Varinha de Avalanche',
    info: 'Quando uma descarga desta varinha atinge uma parede(ou qualquer outro obstáculo sólido) provoca uma avalanche de pedras, causando danos e atordoando de todas as criaturas na área afetada.',
  },
  WandOfBlink: {
    name: 'Varinha de Clarão',
    info: 'Esta varinha permitirá que você se teletransporte na direção escolhida. Criaturas e obstáculos inanimados irão bloquear o teletransporte.',
  },
  WandOfDisintegration: {
    name: 'varinha de desintegração',
    info: 'Esta varinha emite um feixe de energia destrutiva, que penetra em todas as criaturas no seu caminho. Quanto mais alvos ela atinge, mais dano causará a cada um deles.',
  },
  WandOfFirebolt: {
    name: 'Varinha de Fogo',
    info: 'Esta varinha solta rajadas de fogo mágico. Ela pode incendiar terrenos inflamáveis, e causar danos ou queimar uma criatura.',
  },
  WandOfFlock: {
    baa1: 'Bééé!',
    baa2: 'Béé?',
    baa3: 'Bééé!',
    name: 'Varinha do Rebanho',
    sheep: 'ovelha',
  },
  WandOfLightning: {
    name: 'varinha do relâmpago',
    killed: 'Você se matou com sua própria Varinha do Relâmpago...',
  },
  WandOfMagicMissile: {
    selectWand: 'Selecione uma varinha para atualizar',
    disenchanted:
      'você desencantou a Varinha de Mísseis Mágicos e usou a sua essência para atualizar {item}',
    name: 'varinha de míssil mágico',
    killed: 'Você matou a si mesmo com a Varinha de Mísseis Mágicos...',
  },
  WandOfPoison: {
    name: 'Varinha de Veneno',
    nothing: 'nada aconteceu',
  },
  WandOfReach: {
    transported: 'Você magicamente transportou {item} para a sua mochila',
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
    info: 'Uma explosão desta varinha teleportará uma criatura contra a sua vontade para um lugar aleatório no nível atual.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
