// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Sua mochila está muito cheia para {item}',
    throwPrompt: 'Selecione uma direção para jogar.',
  },
  Amulet: {
    name: 'amuleto de yendor',
  },
  Ankh: {
    name: 'ankh',
  },
  ArmorKit: {
    selectArmor: 'Selecione uma armadura para atualizar',
    upgraded: 'você aplicou o kit armadura para atualizar seu {item}',
    name: 'kit armadura',
  },
  Bomb: {
    name: 'bomba',
  },
  DewVial: {
    autoDrink: 'O frasco de orvalho foi esvaziado para curar suas feridas.',
    collected: 'Você coletou uma gota de orvalho em seu frasco de orvalho.',
    full: 'Seu frasco de orvalho está cheio!',
    empty: 'Seu frasco de orvalho está vazio!',
    name: 'frasco de orvalho',
    info: 'Você pode armazenar o excesso de orvalho neste pequeno vaso para beber mais tarde. Se o frasco estiver cheio, em um momento de perigo mortal o orvalho será consumido automaticamente.',
  },
  Dewdrop: {
    name: 'gota de orvalho',
    info: 'Uma gota cristalina.',
  },
  EquipableItem: {
    unequipCursed: 'Você não pode remover {item} amaldiçoado!',
  },
  Gold: {
    name: 'ouro',
    collect: 'Colete moedas de ouro para gastá-las mais tarde em uma loja.',
  },
  Heap: {
    mimic: 'Isto é uma imitação!',
  },
  Honeypot: {
    name: 'pote de mel',
  },
  KindOfWeapon: {
    equipCursed: 'você estremece com a aderencia involuntária reforçando seu {item}',
  },
  LloydsBeacon: {
    preventing: 'A forte aura mágica deste lugar impede que você use o Transmissor de Lloyd!',
    creatures:
      'A aura psíquica de criaturas próximas impedem você de usar o Transmissor de Lloyd neste momento.',
    set: 'O Transmissor de Lloyd está marcado na sua localização atual, agora você pode retornar aqui a qualquer momento.',
    info: 'O Farol Lloyd é um dispositivo mágico complicado, que lhe permite voltar a um lugar que você já esteve.',
    setAt: '\n\nEste transmissor foi marcado em algum lugar no {depth} andar da masmorra.',
    name: 'Transmissor de Lloyd',
  },
  TomeOfMastery: {
    blinded: 'Você não pode ler enquanto estiver cego',
    mastery: 'Qual caminho você vai seguir?',
    decideLater: 'Eu decidirei depois',
    name: 'Livro Mestre',
    info: 'Este livro de couro desgastado é muito grosso, mas você se sente de alguma forma, que você pode descobrir muito, lendo ele. Lembre-se que a leitura deste livro pode exigir algum tempo.',
    chosen: 'Você escolheu o caminho do {way}!',
  },
  Torch: {
    name: 'tocha',
    info: 'É um item indispensável no The Demon Halls, que são notórios por sua falta de iluminação ambiente.',
  },
  Weightstone: {
    selectWeapon: 'Escolha uma arma para balancear',
    fast: 'você balanceou {item} para torná-la mais rápida',
    accurate: 'você balanceou {item} para torná-la mais precisa',
    choice: 'Como você gostaria de balancear a {item}?',
    forSpeed: 'Para velocidade',
    forAccuracy: 'Para precisão',
    cancel: 'Não importa',
    name: 'pedra de amolar',
    info: 'Usando uma pedra de peso, você pode equilibrar sua arma corpo a corpo para aumentar sua velocidade ou precisão.',
  },
  Trade: {
    buy: 'Comprar por {price}g',
    sell: 'Vender por {price}g',
    sellOne: 'Vender 1 por {price}g',
    sellAll: 'Vender tudo por {price}g',
    cancel: 'Deixa pra lá',
    sold: 'Você vendeu seu {item} por {price}g',
    bought: 'Você comprou {item} por {price}g',
    selectItem: 'Selecione um item para vender',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
