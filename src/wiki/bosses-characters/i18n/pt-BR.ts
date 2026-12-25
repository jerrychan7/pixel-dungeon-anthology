import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler: 'Esta página mostra como cada chefe luta, os números e o saque de cada um.',
  generalRules: 'Regras gerais',
  resistNote:
    'Resistência: o dano dessa fonte é um valor aleatório entre nada e o total. Imunidade: nenhum efeito.',
  bossHitNote:
    'As chances de acerto desta página são para um guerreiro com o nível igual ao número do andar e sem nada equipado.',
  wipeNote: 'O Pergaminho da aniquilação não mata os cinco chefes nem os dois punhos.',
  resists: 'Resistências',
  immune: 'Imunidades',
  toxicGas: 'gás tóxico',
  sleep: 'sono mágico',
  special: 'Comportamento',
  quest: 'Missão',
  reward: 'Recompensa',
  oneOf: 'Um destes',
  army: 'Anões mortos-vivos',
  fistsAlive: 'Punhos vivos',
  damageTaken: 'Dano que sofre',
  lifeDamage: 'Andar onde o pote quebrou',
  onHit: 'quando o ataque acerta',
  rockCondition: 'a cada movimento do chefe, se você estiver ao lado',
  tomeCondition:
    'O chefe não deixa cair o livro se esta classe já tem o emblema de maestria e você ainda não escolheu uma subclasse: nesse caso, você começa a partida com o livro.',
  thornsCondition: 'sempre +{level}',
  ghostWeaponCondition: 'se você escolher a arma',
  ghostArmorCondition: 'se você escolher a armadura',
  wandCondition: 'uma das duas varinhas oferecidas; você leva uma',
  pickaxeCondition: 'empréstimo para a missão, depois devolvido',
  gooArena: 'Assim que o Goo se move, a escada para subir fica alagada até ele morrer.',
  gooWater: 'Na água, recupera {healing} de vida por turno.',
  gooOoze: 'Cada golpe tem {chance} de chance de deixar você com o efeito {effect}.',
  gooPump:
    'Quando pode atacar, tem {chance} de chance de, em vez disso, passar {turns} turnos carregando o ataque.',
  gooBlow:
    'O ataque carregado causa {damage} de dano. Ao seu lado, a chance de acertar é de {adjacent}; a uma célula a mais de distância, salta sobre você, com {leap} de chance de acertar.',
  gooCancel: 'Se você sair do alcance, o ataque carregado é perdido.',
  tenguArena: 'Aparece quando você entra na câmara dele; a porta fica trancada até ele morrer.',
  tenguRange: 'Arremessa de qualquer distância, desde que o caminho em linha reta esteja livre.',
  tenguJump:
    'Quando vê o alvo mas não consegue atacar, teletransporta-se em vez de caminhar. A partir do ataque número {n}, se você estiver ao lado, teletransporta-se para longe em vez de atacar e recomeça a contagem.',
  tenguTraps:
    'Cada teletransporte pode transformar algumas armadilhas já ativadas em armadilhas de dardo venenoso visíveis. A faixa junto às paredes nunca muda.',
  dmArena:
    'Aparece quando você sai da sala inicial, e o caminho de volta fica fechado até ele morrer.',
  dmGas: 'Solta gás tóxico onde está e é imune a esse gás.',
  dmRocks:
    'A cada passo, derruba pedras em uma das células ao redor. Uma célula específica tem {chance} de chance de ser atingida; quem estiver nela fica paralisado por {turns} turnos.',
  dmStay: 'Enquanto está ao seu lado, não caminha.',
  dmRepair:
    'Ao pisar em uma armadilha já ativada, conserta-se e recupera uma quantidade aleatória de vida, menor que a que falta.',
  kingArena:
    'Aparece quando você sai da câmara inicial; a porta fica trancada até o Rei dos Anões morrer.',
  kingSummon:
    'Enquanto tem menos anões mortos-vivos que o permitido, o Rei dos Anões vai até um pedestal e invoca em vez de atacar. Ele alterna entre os dois pedestais.',
  kingBlock:
    'O Rei dos Anões não consegue invocar enquanto outra criatura está no pedestal que ele quer. Mas, se atacar um oponente que está sobre esse pedestal, passa para o outro e pode invocar nele, caso esteja livre.',
  kingArmy: 'Quanto menor a vida dele, mais anões mortos-vivos ele mantém:',
  kingAfter: 'Os anões mortos-vivos continuam depois que o Rei dos Anões morre.',
  undeadStun: 'Cada golpe tem {chance} de chance de paralisar você por {turns} turno.',
  yogArena:
    'Aparece com os dois punhos assim que você sai da escada; a escada para subir some até Yog-Dzewa morrer.',
  yogStill:
    'Não se move nem ataca. Quando Yog-Dzewa sofre dano, os punhos vão até lá. Matar Yog-Dzewa mata os punhos.',
  yogShare: 'Os punhos protegem Yog-Dzewa:',
  yogReload:
    'Um erro do original que foi mantido: a contagem de punhos não é zerada ao carregar um jogo salvo. Se você voltar à tela inicial no meio da luta e carregar de novo sem reiniciar o jogo, Yog-Dzewa sofre {reloaded} do dano; depois que os dois punhos morrem, ainda sofre {after}, até o jogo ser reiniciado.',
  yogAssassin:
    'O dano extra do {assassin} no ataque surpresa funciona contra Yog-Dzewa (veja a página {page}).',
  yogLarva:
    'Cada golpe corpo a corpo ou de arremesso que acerta Yog-Dzewa faz surgir uma {larva} ao lado, se houver espaço.',
  fistWater: 'Na água, recupera {healing} de vida por turno, mesmo além da vida máxima.',
  fistFire: 'Mantém em chamas as células ao redor.',
  fistRanged:
    'Também ataca à distância, se o caminho em linha reta estiver livre, com {chance} de chance de acertar. Esse ataque leva o dobro do tempo.',
  larvaBorn: 'Nasce quando um ataque corpo a corpo ou de arremesso acerta {yog}.',
  noArmorReduce: 'A armadura não absorve dano do ataque à distância.',
  floorsOnce: 'No máximo uma vez por partida, em um destes andares ({chance} de chance cada): ',
  ghostKinds:
    'Um de três pedidos, {chance} de chance cada. Só contam os monstros mortos no andar do fantasma.',
  ghostRose:
    '{item}: mate ratos, gnolls ou caranguejos até um deles deixar cair o item. No primeiro monstro morto, há {chance} de chance, e nunca é preciso matar mais de {max}.',
  ghostRat:
    '{item}: depois que você aceita, na próxima vez que matar um desses monstros aparece um {rat} que carrega o item.',
  ghostCurse:
    'Ou o fantasma pede para ser libertado: se você aceitar, ele vira a {curse}. Derrote-a e depois fale com o fantasma.',
  ghostReward:
    'Escolha uma arma ou uma armadura. As duas são definidas quando o fantasma aparece e já vêm identificadas.',
  ghostEnchant:
    'Há cerca de {weapon} de chance de a arma ser encantada e {armor} de chance de a armadura ter um glifo.',
  ghostNoArmor:
    'Com o desafio “{challenge}”, a armadura oferecida é uma armadura de pano degradada.',
  ghostLevels: 'Nível de aprimoramento, com as mesmas chances para a arma e a armadura:',
  ghostOdds:
    'Qual peça vem depende da quantidade de {potion} que a partida já gerou até então: quanto mais, maior a chance de um equipamento que exige mais força. Proporções em {runs} partidas geradas:',
  wmKinds: 'Um de três pedidos. Primeiro, cada um é sorteado com {chance} de chance:',
  wmBerry: '{item}: a planta cresce em algum lugar desse andar.',
  wmDust: '{item}: em uma pilha de ossos desse andar.',
  wmFish:
    '{item}: escondido na água. Se o andar tem mais de {limit} células de água, este pedido é trocado por um dos outros dois.',
  wmShares: 'Em partidas inteiras, os pedidos saíram assim:',
  wmReward:
    'Entregue o item e escolha uma de duas varinhas: uma ofensiva ou uma utilitária. Você só vê qual é depois de escolher. A varinha vem identificada.',
  wandLevels: 'Nível de aprimoramento da varinha:',
  wmBattle: 'Varinha ofensiva, uma destas',
  wmOther: 'Varinha utilitária, uma destas',
  bsKinds:
    'Uma de duas tarefas, {chance} de chance cada. O ferreiro empresta uma {pickaxe} e a pega de volta depois.',
  bsGold: {
    one: 'Traga {n} unidade de {item}, extraída com a picareta dos veios nos andares das cavernas. O ferreiro leva todo o minério que você tiver.',
    other:
      'Traga {n} unidades de {item}, extraídas com a picareta dos veios nos andares das cavernas. O ferreiro leva todo o minério que você tiver.',
  },
  bsMine:
    'Minerar um veio leva {turns} turnos (já contando pegar o minério) e soma {hunger} à fome, a não ser que você já esteja morrendo de fome (veja a página {page}).',
  bsBlood: 'Ou manche a picareta de sangue: equipe a picareta e dê o golpe final em um {bat}.',
  bsReward:
    'Depois da tarefa, uma única vez: reforjar dois itens do mesmo tipo, o que leva {turns} turnos. O de maior nível de aprimoramento (o primeiro, se forem iguais) ganha um nível e o outro é destruído. Os dois precisam estar identificados, sem maldição, não degradados e aceitar aprimoramento.',
  impKinds:
    'Uma de duas tarefas, {chance} de chance cada. As insígnias só caem depois que você aceita.',
  impGolems: {
    one: 'Contra golems: traga {n} unidade de {item}. Cada golem deixa cair uma.',
    other: 'Contra golems: traga {n} unidades de {item}. Cada golem deixa cair uma.',
  },
  impMonks: {
    one: 'Contra monges: traga {n} unidade de {item}. Cada monge deixa cair uma.',
    other: 'Contra monges: traga {n} unidades de {item}. Cada monge deixa cair uma.',
  },
  impTake: {
    one: 'O imp só leva {n} insígnia. As outras ficam na mochila e são vendidas por {price} de ouro cada.',
    other:
      'O imp só leva {n} insígnias. As outras ficam na mochila e são vendidas por {price} de ouro cada.',
  },
  impReward: 'Um anel amaldiçoado, já identificado. Um destes, {chance} de chance cada:',
  ringLevels: 'Nível de aprimoramento do anel:',
  impShop: 'As mercadorias da loja dele estão na {shop}.',
  shopLink: 'página do andar',
  shopFloors:
    'O que está à venda e quanto custa aparece na página de cada andar. Há lojas nos andares: ',
  shopBuy:
    'Alguns preços dependem de você já conhecer aquela poção ou pergaminho. Usar o {ring} reduz os preços das lojas à metade.',
  shopChallenge:
    'Com alguns desafios ativos, estas mercadorias viram uma pilha de ouro na prateleira. O preço dela é {price} de ouro, então basta pegar:',
  shopSell:
    'Você pode vender a qualquer vendedor. O preço pago não muda com o andar. O que não tem valor não pode ser vendido.',
  shopFlee:
    'Atacar o vendedor ou causar nele qualquer efeito faz com que ele vá embora, e tudo o que está à venda desaparece.',
  shopWipe: 'Um {scroll} elimina o vendedor e deixa as mercadorias livres para pegar.',
  ratWhere:
    'Dorme em uma sala escondida no andar {floor}, ao lado da sala com a saída. O rei rato está lá em {chance} de {runs} partidas geradas.',
  ratTalk: 'Falar com ele o acorda. Não dá para feri-lo.',
  ratChests:
    'A sala tem baús: cada um guarda ouro (de {min} a {max}) com {gold} de chance, uma arma com {weapon} ou uma armadura com {armor}. Um dos baús é um {mimic}.',
  beeFrom: 'Sai de um {pot} quebrado.',
  beeAct:
    'Ataca os monstros que consegue ver por conta própria (a visão dela alcança {view} células, não importa o que você vê), e os monstros que ela acerta se voltam contra ela. Perde {n} de vida cada vez que age.',
  swap: 'Se você caminhar para a célula ocupada, vocês trocam de lugar.',
  beeStats:
    'A força dela depende do andar onde o pote foi quebrado: cada andar mais fundo soma {step} de vida, e o dano cresce junto com a vida.',
  mirrorFrom: 'Criada pelo {scroll} (até {n}, se houver espaço) ou pela {glyph}.',
  mirrorCopy:
    'A precisão e o dano são copiados de você quando a cópia aparece; todo ataque causa esse mesmo dano.',
  mirrorFrail:
    'Tem {health} de vida, todo ataque contra a cópia acerta, e ela desaparece depois de acertar um golpe.',
  bsRoom:
    'O ferreiro precisa de uma sala comum grande o bastante; se o andar não tiver uma, ele ainda pode aparecer em um andar mais adiante desta lista.',
  beeImmune: 'Imune ao efeito {poison}.',
  mirrorImmune: 'Imune a gás tóxico e ao efeito {burning}.',
  charactersWipe: 'Um {scroll} elimina todos estes personagens que estiverem no seu andar.',
} satisfies WikiTranslation<typeof en>;
