// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: 'seu {item} se contrai em torno de você dolorosamente',
    identify:
      'agora você está bastante familiarizado com seu {item} e pode identificá-lo como {result}.',
    broken: '{item} (se quebrou) :{str}',
    incompatible: 'A interação de diferentes tipos de magia anularam o glifo desta armadura!',
    enchanted: 'Está Encantada',
    absorb: '\n\nEsta {name} concede até {absorb} pontos de absorção de danos por ataque. ',
    encumberedWorn:
      '\n\nPor causa de sua força inadequada, sua velocidade de movimento e habilidade de defesa será diminuída. ',
    encumberedUnworn:
      '\n\nPor causa de sua força inadequada, vestindo esta armadura irá diminuir a sua velocidade de movimento e habilidade de defesa. ',
    typical:
      '\n\nUm típico {name} fornece absorção de danos de até {absorb} pontos por ataque e precisa de {str} pontos de força. ',
    tooHeavy: 'Provavelmente, esta armadura é pesada demais para você. ',
    wearing: '\n\nVocê está vestindo: {name}.',
    wearingCursed:
      '\n\nVocê está vestindo esta peça: {name}. Ela está amaldiçoada e você não consegue tirá-la.',
    lurking: '\n\nVocê pode sentir a magia maléfica escondida dentro do {name}.',
  },
  ClassArmor: {
    lowHealth: 'Sua vida está muito baixa!',
    notEquipped: 'Você precisa estar vestindo esta armadura para usar seu poder especial!',
    info: 'A coisa parece incrível!',
  },
  ClothArmor: {
    name: 'armadura de pano',
    info: 'Esta leve armadura oferece uma proteção básica.',
  },
  HuntressArmor: {
    noEnemies: 'Nenhum inimigo à vista',
    notHuntress: 'Só caçadoras podem usar esta armadura!',
    name: 'capa de caçadora',
    info: 'Uma caçadora nesse manto pode criar um redemoinho de lâminas espectrais. Cada uma dessas lâminas terá como alvo um único inimigo no campo de vista da caçadora, causando dano dependendo sua arma atualmente equipada.',
  },
  LeatherArmor: {
    name: 'armadura de couro',
    info: 'Armadura feita de couro de monstro curtido. Não é tão leve quanto uma armadura de pano, mas oferece uma melhor proteção.',
  },
  MageArmor: {
    notMage: 'Apenas magos podem usar essa armadura!',
    name: 'robe de mago',
    info: 'Ao usar este lindo robe, um mago pode lançar um feitiço de terra derretida: todos os inimigos em seu campo de visão serão incendiados e incapazes de se mover ao mesmo tempo.',
  },
  MailArmor: {
    name: 'armadura de malha',
    info: 'Elos de metal interligados criam uma armadura resistente, mas flexível.',
  },
  PlateArmor: {
    name: 'armadura de placa',
    info: 'Enormes placas de metal unidas em um traje que fornece proteção inigualável a qualquer aventureiro forte o suficiente para suportar seu peso descomunal.',
  },
  RogueArmor: {
    fov: 'Você só pode pular para um lugar vazio no seu campo de visão',
    notRogue: 'Só ladinos podem usar esta armadura!',
    name: 'traje de ladrão',
    prompt: 'Escolha um lugar para pular',
    info: 'Vestindo esta traje escura, um ladino pode realizar um truque que é chamado de "bomba de fumaça" (mesmo sem usar explosivos reais): ele cega inimigos que podem vê-lo e salta para o lado.',
  },
  ScaleArmor: {
    name: 'armadura de escamas',
    info: 'Escamas de metal foram costuradas em um colete de couro para formar uma armadura flexível e reforçada.',
  },
  WarriorArmor: {
    notWarrior: 'Apenas os guerreiros podem usar essa armadura!',
    name: 'armadura do guerreiro',
    prompt: 'Escolha a direção para saltar',
    info: 'Essa armadura parece pesada, mas permite que um guerreiro realize um salto heroico até um local, golpeando o chão e atordoando todos os inimigos próximos.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
