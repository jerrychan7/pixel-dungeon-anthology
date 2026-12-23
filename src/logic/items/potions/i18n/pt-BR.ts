// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Poção prejudicial!',
    beneficialTitle: 'Poção benéfica!',
    yes: 'Sim, sei o que faço',
    no: 'Não, mudei de ideia',
    sureDrink:
      'Você tem certeza de que quer beber isso? Na maioria dos casos, você deve arremessar tais poções em seus inimigos.',
    sureThrow:
      'Tem certeza de que quer jogar isso? Na maioria dos casos, faria mais sentido beber.',
    shatter: 'Ao quebrar o frasco o líquido {color} espirrará sem causar danos',
    unknownName: 'poção {color}',
    unknownInfo:
      'Este frasco contém um turbilhão de líquido {color}. Quem sabe o que vai fazer quando bebido ou jogado?',
    colors: {
      turquoise: 'turquesa',
      crimson: 'carmim',
      azure: 'azul',
      jade: 'jade',
      golden: 'dourado',
      magenta: 'magenta',
      charcoal: 'cinza',
      ivory: 'marfin',
      amber: 'âmbar',
      bistre: 'marron escuro',
      indigo: 'azul escuro',
      silver: 'prata',
    },
  },
  PotionOfExperience: {
    name: 'poção de experiência',
    desc: 'As experiências célebres de muitas batalhas reduzidas à forma líquida, este líquido vai aumentar instantaneamente o seu nível de experiência.',
  },
  PotionOfFrost: {
    name: 'poção gélida',
    desc: 'Após a exposição ao ar este produto químico vai evaporar em uma nuvem de congelamento, fazendo com que qualquer criatura em contato com ele seja congelado no lugar incapaz de agir e se movimentar.',
  },
  PotionOfHealing: {
    name: 'poção da cura',
    desc: 'Um elixir que irá imediatamente te dar plena saúde e cura de venenos.',
    apply: 'Suas feridas cicatrizam completamente.',
  },
  PotionOfInvisibility: {
    name: 'poção de invisibilidade',
    desc: 'Beber esta poção irá torná-lo temporariamente invisível. Enquanto invisível, os inimigos não serão capazes de vê-lo. Atacar um inimigo, bem como a utilização de uma varinha ou um pergaminho diante dos olhos do inimigo, irá dissipar o efeito.',
    apply: 'Você vê as suas mãos ficarem invisíveis!',
  },
  PotionOfLevitation: {
    name: 'poção de levitação',
    desc: 'Beber este curioso líquido fará com que você paire no ar, podendo flutuar sem esforço sobre armadilhas. Chamas e gases no entanto estão no ar, e não pode ser ignorados.',
    apply: 'Você flutua no ar!',
  },
  PotionOfLiquidFlame: {
    name: 'poção da chama líquida',
    desc: 'Este frasco contém um composto instável que vai estourar violentamente em chamas ao ser exposto ao ar.',
  },
  PotionOfMight: {
    name: 'Poção de Poder',
    apply: 'Uma força recém-descoberta surge através de seu corpo.',
    desc: 'Este líquido poderoso flui naturalmente através de seus músculos, aumentando permanentemente a sua força em um ponto e vida em cinco pontos.',
    status: '+1 str, +5 ht',
  },
  PotionOfMindVision: {
    name: 'poção de visão mental',
    desc: 'Após beber isto, sua mente se tornará sintonizada à assinatura psíquica de criaturas distantes, possibilitando a você pressentir presenças biológicas através de paredes. Além disso, esta poção te permitirá ver através de paredes e portas próximas.',
    others: 'De alguma forma, você consegue sentir a presença das mentes de outras criaturas!',
    alone: 'De alguma maneira, você tem certeza de que está sozinho neste nível no momento.',
  },
  PotionOfParalyticGas: {
    name: 'poção de gás paralítico',
    desc: 'Após ser exposto ao ar, o líquido deste frasco irá vaporizar em uma névoa amarela entorpecente. Qualquer um que inale da nuvem será paralisado instantaneamente, incapaz de se mover por algum tempo. Este item pode ser jogado em inimigos distantes para envolvê-los no efeito do gás.',
  },
  PotionOfPurity: {
    name: 'Poção da Purificação',
    desc: 'Este reagente vai rapidamente neutralizar todos os gases nocivos na área de efeito. Bebê-lo vai te dar uma imunidade temporária para esses gases.',
    freshness: 'Você sente um frescor incomum no ar.',
    noSmell: 'Você parou de sentir qualquer odor!',
  },
  PotionOfStrength: {
    name: 'poção da força',
    desc: 'Este líquido poderoso vai percorrer seus músculos, permanentemente aumentando sua força em um ponto.',
    apply: 'Uma força recém-descoberta surge através de seu corpo.',
    status: '+1 str',
  },
  PotionOfToxicGas: {
    name: 'poção de gás tóxico',
    desc: 'Removendo a rolha ou quebrando este vidro pressurizado irá fazer com que seu conteúdo exploda numa nuvem mortal de gás tóxico esverdeado. Você pode optar por arremessar esta poção em inimigos distantes em vez de abri-la manualmente.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
