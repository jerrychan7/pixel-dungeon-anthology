import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    'Os números das salas e da partida inteira vêm de {runs} partidas geradas; a chance em um andar é a de haver pelo menos um. Contam os itens nas salas, no chão e nas lojas, não o que os monstros deixam cair, o que se acha na grama alta nem a arma de uma estátua animada.',
  region: {
    '5': 'Esgotos',
    '10': 'Prisão',
    '15': 'Cavernas',
    '20': 'Metrópole dos Anões',
    '26': 'Salões Demoníacos',
  },
  bossFloor: 'Andar de chefe: {boss}',
  shopFloor: 'Há uma loja neste andar.',
  lastFloor: 'O último andar. Não há monstros.',
  monsters: 'Monstros',
  startCount: 'Número de monstros',
  variant: 'Um monstro de reposição tem {chance} de chance de vir como a variante rara.',
  always: 'Sempre neste andar:',
  maybe:
    'Distribuídos pelas regras de geração. Não contam o que cai ao acaso nem o que há nas lojas.',
  food: 'Cada andar comum recebe uma ração ou um salgado (ouro no lugar, no desafio “De dieta”); os andares de chefe, não.',
  people: 'Personagens:',
  feeling: {
    CHASM: 'Andar com abismos',
    WATER: 'Andar alagado',
    GRASS: 'Andar coberto de mato',
  },
  feelings:
    'Exceto no primeiro andar e nos andares de chefe, um andar tem {chance} de chance de cada uma das formas especiais (nunca a de abismos logo antes de um chefe; no andar {depth}, só a de abismos faz efeito):',
  view: 'Distância de visão',
  viewCells: { one: '{n} célula', other: '{n} células' },
  sale: 'À venda',
  item: 'Item',
  saleRandom:
    'Há também poções aleatórias ×{potions} e pergaminhos aleatórios ×{scrolls}. Sem identificar: poção {potion}, pergaminho {scroll}. Depois de identificar, o preço depende do tipo: poções {potionKnown}, pergaminhos {scrollKnown}.',
  traps: 'Armadilhas e terreno',
  trapsIntro:
    'A maioria das armadilhas começa escondida. Cada armadilha funciona uma vez. Criaturas que voam ou levitam não ativam armadilhas, e monstros não ativam as escondidas. Um item jogado em uma armadilha a ativa.',
  trap: {
    ToxicTrap:
      'Solta gás tóxico, que se espalha e, a cada turno, fere todos dentro dele que não são imunes. O dano cresce com a vida máxima e o andar. Uma porta fechada segura o gás.',
    FireTrap: 'Começa um incêndio. Quem está no fogo queima por até {turns} turnos.',
    ParalyticTrap:
      'Solta gás paralisante. O gás paralisa quem está nele e não é imune; cada turno dentro dele renova os {turns} turnos.',
    PoisonTrap: 'Envenena quem pisa nela.',
    AlarmTrap:
      'Acorda os monstros do andar e os atrai para a armadilha. Estátuas animadas não saem do lugar.',
    LightningTrap:
      'Tira {share} da sua vida atual. Cada varinha sua que não está cheia ganha uma carga.',
    GrippingTrap:
      'Causa sangramento e também o efeito Aleijado por {turns} turnos. A armadura reduz o sangramento.',
    SummoningTrap:
      'Invoca monstros ao redor da armadilha: {counts}. Não faz nada nos andares de chefe.',
  },
  gasNote:
    'Por andar: dano do gás tóxico por turno (para um guerreiro com nível do herói igual ao andar), turnos de envenenamento e sangramento sem armadura.',
  chasm:
    'O herói que cai vai parar no andar seguinte, perde {share} da vida máxima e fica com o efeito Aleijado. Monstros que caem simplesmente somem.',
  highGrass:
    'Vira grama quando alguém caminha sobre ela ou um item cai nela. Chance de semente: {seed}; de gota de orvalho: {dew}. O {ring} aumenta as duas; um anel de nível negativo acaba com ambas, assim como o desafio “Terra estéril”. A Guardiã também ganha aqui o efeito Pele arbórea.',
  roomsNote:
    'Estas são as salas especiais. Um andar pode ter várias; cada tipo aparece no máximo uma vez por andar.',
  room: {
    SHOP: 'O vendedor vende mercadorias expostas no chão e compra seus itens.',
    BLACKSMITH:
      'A ferraria, cercada de armadilhas de fogo, com armas ou armaduras espalhadas pelo chão.',
    TREASURY:
      'Ouro em volta de uma estátua. Em {chest} das salas do tesouro, o ouro está em baús, e nesse caso um deles é sempre um mímico.',
    ARMORY: 'Armas, armaduras ou bombas.',
    LIBRARY: 'Estantes, estátuas e pergaminhos.',
    LABORATORY: 'Um caldeirão de alquimia e poções.',
    VAULT:
      'Uma varinha ou um anel. Em um pedestal, em um baú trancado ou à escolha entre dois baús de cristal: {each} para cada caso.',
    TRAPS:
      'Entre você e o prêmio há armadilhas de gás tóxico ({toxic}), armadilhas de gás paralisante ({paralytic}) ou um abismo ({chasm}); no andar antes de um chefe, armadilhas de invocação substituem o abismo. Há {chest} de chance de o prêmio estar em um baú.',
    STORAGE: 'Suprimentos variados.',
    MAGIC_WELL: 'Um poço com uma de três águas mágicas. Funciona uma vez.',
    GARDEN:
      'Grama alta. Em {jar} dos jardins há um {honeypot}; os demais têm plantas da {sungrass}.',
    CRYPT: 'Uma tumba com uma armadura. Abri-la liberta um {wraith} ou vários.',
    STATUE:
      'Uma fileira de estátuas e uma estátua animada que guarda a própria arma. Mate a estátua animada para ficar com a arma.',
    POOL: 'Uma sala alagada com piranhas e um prêmio em um pedestal do outro lado; há {chest} de chance de o prêmio estar em um baú.',
    RAT_KING: 'O tesouro de baús do rei rato. Um deles é um mímico.',
    WEAK_FLOOR:
      'Cerca de metade é abismo. Quem pula ou cai aqui geralmente vai parar no fosso do andar seguinte.',
    PIT: 'Onde você vai parar depois de cair por um chão frágil. Os restos de esqueleto guardam a chave e um pouco de saque; se algo no saque estiver amaldiçoado, sai um espectro.',
    ALTAR:
      'Um fogo sacrificial em uma plataforma cercada por abismo (por grama alta no andar antes de um chefe). A criatura que pisa no fogo fica marcada; morrer com a marca é um sacrifício. Sacrifícios suficientes rendem uma recompensa.',
  },
  door: {
    LOCKED: 'Porta trancada.',
    BARRICADE: 'A passagem está bloqueada por uma barricada ou uma estante de livros.',
    HIDDEN: 'Porta escondida; procure para encontrá-la.',
    PLAIN: 'Porta comum, que pode estar escondida.',
    OPEN: 'Porta comum, nunca escondida.',
    ALTAR:
      'Só há porta quando uma sala comum fica ao lado ({chance}); a porta pode estar escondida.',
    PIT: 'Trancada por fora. A {key} está nos restos de esqueleto lá dentro, para que a pessoa que caiu possa sair.',
  },
  provided: 'Neste andar também há uma {item}.',
  vaultKey: 'Para os baús, você também precisa da {key}, que se acha neste andar.',
  floorsSeen: 'Andares {floors}: {chance} em cada um; pelo menos uma vez na partida: {game}.',
  contents: 'Conteúdo',
  kindColumn: 'Tipo',
  inRoom: 'Na sala',
  kind: {
    weapons: 'Armas',
    armor: 'Armaduras',
    potions: 'Poções',
    scrolls: 'Pergaminhos',
    wands: 'Varinhas',
    rings: 'Anéis',
    food: 'Comida',
  },
  piles: 'Pilhas de itens: {count}.',
  creatures: 'Lá dentro:',
  count: 'Quantidade: {count}.',
  containers: 'Recipientes:',
  heap: {
    CHEST: 'Baú',
    MIMIC: 'Mímico',
    TOMB: 'Tumba',
    SKELETON: 'Restos de esqueleto',
    LOCKED_CHEST: 'Baú trancado',
    CRYSTAL_CHEST: 'Baús de cristal',
  },
  water: {
    health:
      'Ao beber: recupera toda a vida, acaba com o envenenamento e o sangramento, remove os efeitos Aleijado e Enfraquecido, remove as maldições dos itens equipados e acaba com a fome. Um {vial} jogado no poço fica cheio.',
    awareness:
      'Ao beber: identifica a arma, a armadura e os anéis que você usa, mostra quais itens carregados são amaldiçoados, revela os segredos do andar e faz você sentir itens por {turns} turnos. Um item jogado no poço é identificado.',
    transmutation:
      'Ao beber: o herói fica disfarçado por {turns} turnos. Um item jogado no poço vira outro do mesmo tipo: arma, pergaminho, poção, anel, varinha ou semente. Os aprimoramentos são mantidos (uma varinha não mantém penalidade).',
  },
  swapColumn: 'Você joga',
  resultColumn: 'Você recebe',
  swapNote:
    'A {sword} e as armas de arremesso não mudam. O {upgrade} vira o {enchant} e vice-versa; a {strength} vira a {might}.',
  altarNeed: 'Experiência a ofertar',
  altarWorth:
    'Cada monstro sacrificado conta como {times} vezes a experiência dele. Quando seu nível é alto demais para o monstro dar experiência, ele não conta nada. A marca dura {turns} turnos e se renova enquanto a criatura fica no fogo, e, enquanto há algo no fogo, os outros monstros vão até lá. Também conta se o seu próprio herói morrer com a marca.',
  altarReward: 'Recompensa: {item}.',
  altarMark:
    'Você recebe a marca ao ficar no fogo, e o herói marcado a passa para quem acertar com um ataque corpo a corpo (também de mãos vazias) ou com uma arma de arremesso, mas não ao atirar com uma varinha. Veja o efeito {mark}.',
  altarAfter:
    'Depois da recompensa, o fogo se apaga e não marca mais nada. As marcas ainda ativas continuam valendo: cada monstro marcado que morre e ainda dá experiência rende mais um {item}. Se você carregar um jogo salvo ou sair do andar depois da recompensa, um pergaminho posterior já não cai aqui e, em geral, não pode ser alcançado.',
  respawnTitle: 'Novos monstros e a noite',
  respawn:
    'A cada {day} turnos, a masmorra verifica o andar: se há menos monstros que o limite, surge mais um em uma sala comum, fora da sua vista, e fica vagando. O limite é sorteado de novo a cada verificação, na mesma faixa do número de monstros do andar. Monstros em salas especiais e personagens contam para o limite.',
  respawnNone: 'Não surgem novos monstros nos andares {floors}.',
  night:
    'O jogo decide se é noite cada vez que você entra em um andar, inclusive ao continuar um jogo salvo: é noite quando o relógio do aparelho marca antes das {hour} da manhã, e continua assim enquanto você está naquele andar. À noite, a verificação acontece a cada {night} turnos, há um aviso ao entrar em um andar sem chefe, os inimigos mortos também contam para um dos emblemas e a superfície para onde você volta aparece de noite.',
  respawnAmulet:
    'Depois que você pega o {amulet}, o intervalo da noite vale a qualquer hora, e os novos monstros vão na direção de onde você está.',
  torch: 'Uma tocha acesa aumenta a distância de visão para pelo menos {cells} células.',
  usualView:
    'Sem o desafio “{challenge}”, a distância de visão é de {cells} células na maioria dos andares; os andares onde ela é menor informam isso.',
  questSure:
    'Personagem de missão: {npc}. Aparece em um dos andares {floors}, uma vez por partida.',
  questMostly:
    'Personagem de missão: {npc}. Aparece em no máximo um dos andares {floors}; {chance} das partidas têm essa aparição.',
  noSpawn:
    'Este andar não recebe a comida e os outros itens que um andar comum recebe. Os que caberiam a este andar se perdem.',
  floorsMostly: 'Muito mais comum nos andares {floors}: {chance}.',
  goods: 'As mercadorias e os preços estão em cada andar com loja: {floors}.',
  dewVial: '{item}: exatamente um por partida, em um dos andares {floors}.',
  bossExit: 'A saída está trancada; o chefe deixa cair a {key} que a abre.',
  priceHead: 'Preço (sem identificar / identificado)',
  mustHave:
    'Depósitos, fossos, salas de armadilhas e salas alagadas podem guardar o que o andar precisa colocar (chaves, comida, poções da força, pergaminhos do aprimoramento etc.); as bibliotecas, só os pergaminhos; os laboratórios, só as poções.',
  shopPeople: 'Lá dentro: {keeper}; no andar {depth}, {imp}.',
  gardenShadows: 'Sem inimigos à vista, ficar na luz dá o efeito {shadows}.',
  rulesTitle: 'Regras gerais',
  floorsColumn: 'Andares',
  regionColumn: 'Região',
  totalsNote:
    'Número médio de pergaminhos de encantamento gerados em cada região, nas partidas sorteadas.',
  startNote:
    'O número de monstros é quantos há quando você chega, sem contar os das salas especiais. Os mortos são repostos aos poucos.',
  variantNames: 'Variantes raras: {names}',
  trapFloors: 'Andares: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'Uma porta trancada se abre com a {key} encontrada no mesmo andar.',
    door: 'Chance de porta escondida: nenhuma no andar {first}; {early}, subindo até {last}, nos andares {rising}; {later} do andar {fixed} em diante. A loja do andar {depth} nunca tem porta escondida.',
    barricade: 'Barricadas e estantes de livros pegam fogo: há uma {item} no mesmo andar.',
  },
  usualFloors: 'A não ser que a sala diga outra coisa, ela pode aparecer nos andares {floors}.',
  floorsUsual: 'Chance por andar: {chance}; pelo menos uma vez na partida: {game}.',
  quantity: 'Quantidade',
  from: {
    fireTrap: 'Armadilha de fogo',
    paralyticTrap: 'Armadilha de gás paralisante',
    fire: 'Fogo',
    paralyticGas: 'Gás paralisante',
    confusionGas: 'Gás da confusão',
    freezing: 'Congelamento',
    web: 'Teia de aranha',
    regrowth: 'Vegetação que volta a crescer',
    foliage: 'Luz de um jardim',
    sacrificialFire: 'Fogo sacrificial',
    poisonTrap: 'Armadilha de dardo venenoso',
    grippingTrap: 'Armadilha agarradora',
    chasm: 'Cair em um abismo',
    highGrass: 'Pisotear grama alta',
    wardenOnly: 'Só a Guardiã',
    transmutationWell: 'Poço de transmutação',
  },
} satisfies WikiTranslation<typeof en>;
