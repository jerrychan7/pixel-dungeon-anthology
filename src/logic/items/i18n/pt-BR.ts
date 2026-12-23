// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Sua mochila está muito cheia para {item}',
    throwPrompt: 'Selecione uma direção para jogar.',
    broken: 'Por causa do uso frequente, um item seu se quebrou: {item}.',
    goingToBreak: 'Por causa do uso frequente, um item seu vai se quebrar em breve: {item}.',
  },
  Amulet: {
    name: 'amuleto de yendor',
    info: 'O Amuleto de Yendor é o artefato mais poderoso conhecido de origem desconhecida. Diz-se que o amuleto é capaz de cumprir qualquer desejo se a força de vontade do seu dono for forte o suficiente para "convencer" a fazê-lo.',
  },
  Ankh: {
    name: 'ankh',
    info: 'O antigo símbolo da imortalidade concede uma capacidade de voltar à vida após a morte. Após a ressurreição todos os itens não equipados são perdidos.',
  },
  ArmorKit: {
    selectArmor: 'Selecione uma armadura para atualizar',
    upgraded: 'você aplicou o kit armadura para atualizar seu {item}',
    name: 'kit armadura',
    info: 'Usando este kit de pequenas ferramentas e materiais qualquer um pode transformar qualquer armadura em uma "Armadura Épica", que irá manter todas as propriedades da armadura original e também irá fornecer ao seu portador uma habilidade especial conforme sua classe. Nenhuma habilidade em costura, trabalho do couro ou de ferraria é necessária.',
  },
  Bomb: {
    name: 'bomba',
    killed: 'Você se matou com uma bomba...',
    info: 'Esta é uma bomba relativamente pequena, cheia de pólvora negra. De forma prática, o pavio se acende sozinho quando ela é arremessada.',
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
    info: 'Uma gota de orvalho cristalina.',
  },
  EquipableItem: {
    unequipCursed: 'Você não pode remover {item} amaldiçoado!',
  },
  Gold: {
    name: 'ouro',
    collect: 'Colete moedas de ouro para gastá-las mais tarde em uma loja.',
    pile: 'Uma pilha de {amount} moedas de ouro. {hint}',
    one: 'Uma moeda de ouro. {hint}',
  },
  Heap: {
    mimic: 'Isto é um mímico!',
  },
  Honeypot: {
    name: 'pote de mel',
    info: 'Não há muito mel neste pequeno pote, mas há uma abelha dourada ali dentro que não quer deixá-lo.',
  },
  KindOfWeapon: {
    equipCursed: 'você estremece com a aderencia involuntária reforçando seu {item}',
  },
  LloydsBeacon: {
    preventing: 'A forte aura mágica deste lugar impede que você use o Transmissor de Lloyd!',
    creatures:
      'A aura psíquica de criaturas próximas impedem você de usar o Transmissor de Lloyd neste momento.',
    set: 'O Transmissor de Lloyd está marcado na sua localização atual, agora você pode retornar aqui a qualquer momento.',
    info: 'O Transmissor de Lloyd é um dispositivo mágico complicado, que lhe permite voltar a um lugar em que você já esteve.',
    setAt: '\n\nEste transmissor foi marcado em algum lugar no {depth} andar da masmorra.',
    name: 'Transmissor de Lloyd',
  },
  TomeOfMastery: {
    blinded: 'Você não pode ler enquanto estiver cego',
    mastery: 'Qual caminho você vai seguir?',
    decideLater: 'Eu decidirei depois',
    remastery: 'Deseja mudar sua especialização para {way}?',
    ok: 'Sim, quero mudar',
    maybeLater: 'Talvez mais tarde',
    remasteryName: 'Livro da Nova Maestria',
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
    info: 'Usando uma pedra de amolar, você pode equilibrar sua arma corpo a corpo para aumentar sua velocidade ou precisão.',
  },
  Trade: {
    sale: 'À VENDA: {item} - {price} de ouro',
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
