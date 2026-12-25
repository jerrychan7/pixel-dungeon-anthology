import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    'A fome é verificada no começo da partida e depois a cada {interval} turnos ({rogue}: {rogueInterval}), e cada verificação soma {step}. A partir de {hungry}, você tem fome; a partir de {starving}, está morrendo de fome. Enquanto estiver morrendo de fome, cada verificação tem {chance} de chance de tirar {damage} de vida.',
  eating: 'Comer qualquer alimento leva {eat} turnos.',
  seeds: {
    title: 'Sementes e suas plantas',
    use: 'Jogue uma semente, ou plante-a aos seus pés, o que leva {turns} turno, para a planta crescer. A planta nova não age na hora, mesmo debaixo de uma criatura ou de você: depois disso, algo precisa pisar ou cair naquela célula. Ela funciona uma vez, quando uma criatura que caminha no chão ou um item encosta nela, e então murcha. Criaturas que levitam ou voam passam por cima.',
    alchemy:
      'Coloque pelo menos três sementes em um {pot} para obter uma poção. A chance de sair uma poção aleatória é de um dividido pelo número de sementes ({random} com três); caso contrário, o tipo é sorteado na proporção de quantas sementes de cada tipo você colocou.',
    grass:
      'Sem o {ring}, pisotear a {grass} deixa cair uma semente aleatória com {chance} de chance. O anel aprimorado aumenta essa chance; com o anel degradado, não caem sementes nem orvalho. No desafio “{noHerbalism}”, não cai nada.',
    warden:
      'Para a {warden}, pisar em uma planta dá o efeito {barkskin}, com intensidade de um terço da vida máxima (arredondada para baixo), e a planta que murcha pode deixar uma semente ({seed}) ou uma gota de orvalho ({dew}). Pisotear a {grass} também dá o efeito {barkskin} com a mesma intensidade.',
    common:
      'Preço de venda de uma semente: {price} de ouro. Uma semente aleatória tem {chance} de chance de ser de cada tipo (nunca é a {rotberry}), e em um andar comum você encontra um tipo específico cerca de {found} das vezes.',
    shop: 'Um {shopkeeper} atingido pelo fogo, frio ou gás de uma planta vai embora, e as mercadorias somem.',
  },
  restores: 'Fome saciada',
  points: '{points} pontos',
  warriorMage:
    'Comer qualquer alimento desta lista também recupera {heal} de vida do {warrior} e dá uma carga a cada uma das varinhas do {mage}.',
  perFloor:
    'Cada andar comum recebe um alimento, e há {chance} de chance de esse alimento ser deste tipo. A chance de encontrar, mostrada acima, é calculada a partir de muitas partidas geradas, por isso pode diferir um pouco. No desafio “{noFood}”, a comida vira ouro.',
  alchemy: 'Três sementes destas em um {pot}: há {chance} de chance de sair {potion}.',
  alchemyRotberry:
    'Uma semente destas com outras duas sementes em um {pot}: há {chance} de chance de sair {potion}. É um item de missão: se for usada na alquimia, não será possível concluir a missão.',
  startsWith: 'Todo herói começa com um exemplar.',
  unsellable: 'Não dá para vender: {list}.',
  kept: 'Continuam com você quando um {ankh} traz você de volta: {list}.',
  poisonByDepth: 'Dano do envenenamento, por andar:',
  poisonByHealth: 'Dano do envenenamento, pela sua vida máxima:',
  head: {
    effect: 'O que acontece',
    maxHealth: 'Vida máxima',
    pile: 'Ouro na pilha',
    healed: 'Vida recuperada',
    drops: 'Gotas no frasco',
    healedShare: 'Cura (proporção da vida máxima)',
    class: 'Classe',
    ways: 'Escolha entre',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Nada mais',
    upTo: '{buff} por até {turns}',
    heal: 'Recupera {percent} da vida máxima',
    cure: 'Remove estes efeitos: {list}',
    barkskin: '{buff} (intensidade de {percent} da vida máxima, diminui a cada turno)',
  },
  rules: 'Regras gerais',
  found: {
    normal: 'andares comuns',
    depth: 'andar {list}',
    depths: 'andares {list}',
    others: 'outros andares',
    about: '{where}, cerca de {chance}',
    sure: '{where}, sempre',
  },
  bagSlot: 'A própria bolsa ocupa um espaço da mochila.',
  slots: 'Espaços',
  holds: 'Guarda: {list}.',
  byHealthPoison: 'dura mais com mais vida máxima',
  byHealthBarkskin: 'a intensidade depende da vida máxima',
  byDepth: 'dura mais nos andares mais fundos',
  bombSurvivor: 'se sobreviver à explosão',
  tomeFury: 'escolher berserker com ferimentos graves',
  untilMoved: 'enquanto não se mover',
  wardenAnyPlant: 'Guardiã pisar em qualquer planta',
  ChargrilledMeat: {
    '1': 'Vem de {meat} que se queima: caída no fogo, ela sempre assa. Enquanto durar o efeito {burning}, a cada turno um item da mochila (fora das bolsas) é sorteado, e a carne só assa se for a sorteada.',
  },
  OverpricedRation: {
    '1': 'No desafio “{noFood}”, a loja oferece ouro no lugar.',
  },
  FrozenCarpaccio: {
    '1': 'Vem de {meat} que congela: caída no frio congelante, ela sempre congela. Quando você fica com o efeito {frost}, um item da mochila (fora das bolsas) é sorteado, e a carne só congela se for a sorteada.',
  },
  MysteryMeat: {
    '1': 'Comer a carne crua pode fazer mal. Queimada, ela vira {grilled}; congelada, vira {carpaccio}. Nenhum dos dois faz mal.',
  },
  Firebloom: {
    Seed: {
      '1': 'Põe fogo na própria célula, o que deixa a criatura que está ali com o efeito {burning} por até {burnTurns} turnos. O fogo se espalha para o que pode queimar.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Congela a própria célula e as células ao redor que não bloqueiam a visão (no máximo {cells}): as criaturas ali ficam com o efeito {frost} por {frostTurns} turnos ou até sofrerem dano. Também apaga o fogo e transforma {meat} caída no chão em {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'A criatura que pisa nela fica com o efeito {poisoned}. Um item só a faz murchar.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'Quando uma criatura pisa nela, solta uma nuvem que se espalha; quem estiver dentro fica com o efeito {vertigo} por {vertigoTurns} turnos. Um item não ativa a nuvem.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'A criatura que pisa nela fica com o efeito {herbal}: recupera {healPercent} da vida máxima de {every} em {every} turnos, até se mover ou ficar com a vida cheia.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'A criatura que pisa nela fica com o efeito {herbalArmor}, que dura enquanto ela não se mover. No herói, absorve dano de ataques, até um total de {blockPercent} da vida máxima; não impede envenenamento nem fogo e não faz nada em monstros.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Teletransporta a criatura que pisa nela para um lugar aleatório do mesmo andar. Também funciona em monstros.',
      '2': 'Nada é teletransportado nestes andares: {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} e o último.',
    },
  },
  Rotberry: {
    Seed: {
      '1': 'Item de missão do {wandmaker}: leve a semente de volta e troque-a por uma varinha. Ao pegá-la, todos os monstros do andar vêm na sua direção.',
      '2': 'A planta crescida solta gás tóxico e deixa cair a semente de novo, e a criatura que a tocou fica com o efeito {roots} por {rootsTurns} turnos.',
    },
  },
  IronKey: {
    '1': 'Abre uma porta trancada no andar em que foi encontrada. Fica no mesmo andar que a porta destes lugares: {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue} ou {armory}. No caso do {pit}, a chave está nos restos de esqueleto e serve para você sair.',
    '2': 'A porta da arena do chefe ({floor10}) também está trancada; a chave fica em um baú na sala antes da arena.',
  },
  GoldenKey: {
    '1': 'Abre um baú trancado ou um baú de cristal no mesmo andar. Ela só aparece quando um {vault} tem um baú trancado ou baús de cristal; alguns cofres só deixam o prêmio sobre um pedestal. Com dois baús de cristal, continua havendo uma só chave, então você fica com o conteúdo de apenas um dos dois.',
  },
  SkeletonKey: {
    '1': 'Um chefe a deixa cair; abre a descida trancada no andar de chefe.',
  },
  Keyring: {
    '1': 'As chaves vão para ele sozinhas.',
    '2': 'Quando um {ankh} traz você de volta, o chaveiro e todas as chaves dentro dele são perdidos.',
  },
  ScrollHolder: {
    '1': 'Os pergaminhos dentro dele não podem ser queimados quando você pega fogo.',
    '2': 'No desafio “{noScrolls}”, a loja oferece ouro no lugar.',
  },
  SeedPouch: {
    '1': 'Ao comprá-la, as sementes que você já carrega vão para dentro dela, e as novas vão para lá sozinhas.',
    '2': 'No desafio “{noHerbalism}”, a loja oferece ouro no lugar.',
  },
  WandHolster: {
    '1': 'As varinhas dentro dele continuam recarregando.',
  },
  CorpseDust: {
    '1': 'O {wandmaker} quer este item e dá uma de duas varinhas por ele. Fica em restos de esqueleto no andar.',
    '2': 'É amaldiçoado: abrir os restos de esqueleto onde ele está liberta um {wraith}. Se não houver lugar para o {wraith}, você perde {curseDamage} da vida atual.',
  },
  PhantomFish: {
    '1': 'O {wandmaker} quer este item e dá uma de duas varinhas por ele. Fica escondido na água do andar.',
    '2': 'Em vez disso, você pode comê-lo e ficar com o efeito {invisibility} por {invisibilityTurns} turnos, mas aí ele se perde.',
  },
  DriedRose: {
    '1': 'O {ghost} quer este item e dá uma arma ou uma armadura por ele. Depois que você aceita a missão, a rosa cai de um dos abates de {rat}, {gnoll} ou {crab} naquele andar, no máximo no abate de número {maxKills}.',
  },
  RatSkull: {
    '1': 'O {ghost} quer este item e dá uma arma ou uma armadura por ele. Depois que você aceita a missão, matar um {rat}, {gnoll} ou {crab} naquele andar faz aparecer o {fetidRat}, que deixa o crânio cair.',
  },
  Pickaxe: {
    '1': 'O {blacksmith} empresta a picareta para a missão e a pega de volta. Ela extrai minério de ouro escuro dos veios nas paredes das cavernas; minerar leva {mineTurns} turnos (incluindo pegar o minério) e custa {mineHunger} de fome.',
    '2': 'Empunhada como arma, causa {damage} de dano e exige {strength} de força. A outra versão da missão pede que você a suje de sangue matando um {bat} com ela.',
  },
  DarkGold: {
    '1': 'Quando o {blacksmith} pedir minério de ouro escuro, leve {wanted} unidades e a {pickaxe}. Ele fica com todo o minério, até o que sobrar. Em troca, o {blacksmith} reforja uma vez: você escolhe dois itens do mesmo tipo, o de nível mais alto é aprimorado e o outro some. Os dois precisam estar identificados, sem maldição e não podem estar degradados.',
  },
  DwarfToken: {
    '1': 'Depois que você aceita a missão do {imp}, o {golem} ou o {monk} que ele indicar deixa cair estas insígnias. Leve {golems} na missão do {golem} ou {monks} na missão do {monk}.',
    '2': 'A recompensa é um anel +{rewardLow} ou +{rewardHigh} amaldiçoado. Só uma insígnia é levada; as outras ficam com você.',
  },
  Amulet: {
    '1': 'Fica no fundo da masmorra ({lastFloor}). Depois de pegá-lo, você pode encerrar a partida pelo próprio item, ou subir de volta e sair pela escada do primeiro andar.',
  },
  Ankh: {
    '1': 'Quando você está para morrer, um {vial} cheio é bebido primeiro; se não houver um, o jogo pergunta se você quer usar o {ankh}. Você volta com a vida cheia e a fome zerada, mantendo o que está equipado, os itens de missão e outros itens especiais (mas não a {rotberry}). Todo o resto é perdido: todo o ouro, o progresso para o próximo nível e as bolsas com tudo dentro, então as chaves no {keyring} também se vão. As maldições dos itens equipados são removidas.',
    '2': 'Em um andar comum, você volta na entrada e os monstros dele são reiniciados. As chaves perdidas com o {keyring} não aparecem de novo, então as portas e os baús deste andar que precisavam delas continuam fechados. Em um andar de chefe, o andar inteiro é refeito e você começa na entrada.',
  },
  ArmorKit: {
    '1': 'O {king} deixa cair este kit. Aplicá-lo leva {useTurns} turnos. A nova armadura de classe mantém o requisito de força, o valor de armadura e o glifo da armadura antiga e permite usar a habilidade da armadura.',
    '2': 'O dano que a armadura absorve é copiado como está naquele momento: se ela estiver quebrada, a armadura de classe fica para sempre com o valor reduzido. Conserte a armadura antes.',
  },
  Bomb: {
    '1': 'Explode onde cai, ferindo o que está naquela célula e nas células ao redor, inclusive você, e destruindo o que queima. Quem se fere e não morre fica com o efeito {paralysis} por {paralysisTurns} turnos. A armadura reduz o dano, e absorver o dano todo também evita o efeito {paralysis}. Um {shopkeeper} atingido vai embora, e as mercadorias somem.',
    '2': 'É encontrada em grupos de {quantity}.',
    '3': 'Você a encontra em um {armory}, e ela também aparece entre os itens aleatórios dos andares comuns (no chão ou em baús). O dano abaixo é contra uma criatura sem armadura.',
  },
  Dewdrop: {
    '1': 'Você a pega ao passar por cima, e ela é usada na hora: recupera vida. Se você estiver com a vida cheia e carregar um {vial} com espaço, ela vai para o frasco.',
  },
  DewVial: {
    '1': 'Aparece exatamente um por partida, no chão de um dos andares (de {firstFloor} a {vialFloor}). Cabem {size} gotas; beber leva {useTurns} turno e esvazia o frasco, e, com mais gotas, a cura aumenta mais que na mesma proporção. Quando está cheio, é bebido automaticamente se você está para morrer.',
    '2': 'A quantidade de vida recuperada é arredondada para cima.',
  },
  Gold: {
    '1': 'Ao ser pego, entra direto no seu total de ouro. É gasto nas lojas.',
  },
  Honeypot: {
    '1': 'Jogue ou quebre o pote para soltar uma {bee}, que luta contra os monstros por você. Ela perde um ponto de vida cada vez que age, por isso não dura muito.',
    '2': 'Há {inGarden} de chance de um {garden} ter um pote. Ele também aparece entre os itens aleatórios dos andares comuns (no chão ou em baús).',
  },
  LloydsBeacon: {
    '1': 'Primeiro, ajuste-o para marcar o lugar onde você está, o que leva {useTurns} turno; depois, volte a esse ponto, mesmo de outro andar. Voltar apaga a marca, e o transmissor pode ser ajustado de novo.',
    '2': 'Não funciona em andares de chefe nem com uma criatura ao seu lado.',
  },
  TomeOfMastery: {
    '1': 'Ler o livro dá ao herói uma subclasse e leva {turns} turnos; não dá para ler com o efeito cego. Um segundo livro permite trocar para a outra subclasse.',
    '2': 'Heróis que já ganharam o emblema de maestria da classe começam com um. O {tengu} também deixa um cair, a não ser que você tenha o emblema e ainda não tenha escolhido uma subclasse.',
    '3': 'Escolher {berserker} com {furyBelow} de vida ou menos deixa o herói furioso na hora.',
  },
  Torch: {
    '1': 'Acendê-la leva {useTurns} turno e dá o efeito {light} por {lightTurns} turnos: você enxerga pelo menos {viewDistance} células. Isso faz diferença nos Salões Demoníacos, onde se enxerga menos quanto mais fundo você vai. Há uma no chão de cada andar de lá, exceto no andar da loja e no andar de chefe.',
  },
  Weightstone: {
    '1': 'Use-a em uma arma corpo a corpo ou em um bumerangue, o que leva {useTurns} turnos, e escolha: {accuracy} a mais de precisão, ou ataques que levam {delay} menos tempo. Ela também restaura a durabilidade da arma, e uma nova escolha substitui a anterior.',
  },
  grassDew:
    'Sem o {ring}, pisotear a {grass} deixa cair uma gota de orvalho com {chance} de chance. O anel aprimorado aumenta essa chance; com o anel degradado, não cai nada. No desafio “{noHerbalism}”, também não cai nada.',
} satisfies WikiTranslation<typeof en>;
