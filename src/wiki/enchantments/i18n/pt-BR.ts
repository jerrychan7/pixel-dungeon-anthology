import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Encantamentos ficam nas armas e podem agir quando você acerta um golpe. Glifos ficam nas armaduras e podem agir quando você sofre um golpe. Um item tem só um por vez.',
  sources:
    'Fontes: ler o {scroll} coloca um em uma arma corpo a corpo, no {boomerang} ou em uma armadura, trocando o atual por um diferente; também remove a maldição e conserta o item por completo. Uma arma corpo a corpo ou armadura encontrada já pode vir com um (arma: {weapon}, armadura: {armor}). A arma empunhada pela {statue} é sempre encantada.',
  price:
    'Uma arma corpo a corpo encantada, ou uma armadura com glifo que não seja armadura de classe, vale {percent} a mais.',
  broken:
    'Para as chances e os efeitos, um nível abaixo de zero conta como zero, e um item quebrado também.',
  blockTitle: 'Armadura com glifo absorve mais',
  block:
    'Seja qual for o glifo, a armadura com glifo pode absorver mais dano. A armadura de classe mantém a proteção que tinha quando foi feita: um glifo colocado depois não a aumenta.',
  classGold: 'A armadura de classe custa {gold} de ouro por golpe.',
  extraBlock: 'Dano extra absorvido (máximo)',
  weaponList: 'Encantamentos de arma',
  glyphList: 'Glifos de armadura',
  glow: 'Brilho',
  share: 'Proporção no sorteio',
  harmsYou: 'Custo ou risco para quem usa',
  yes: 'Sim',
  fast: ' (pisca mais rápido)',
  statuses: 'Efeitos:',
  immune: 'Sem efeito em:',
  partly: 'Funciona só em parte em:',
  extraDamage: 'Dano extra',
  setOnFire: 'Chance de incendiar',
  poisonTotal: 'Dano total do envenenamento',
  healUpTo: 'Cura até (do dano causado)',
  hitDamage: 'Dano do golpe',
  picked: 'Age como',
  averageExtra: 'Dano extra médio',
  rooted: '{roots} (turnos)',
  shield: 'Dano absorvido',
  attackerCharmed: 'Atacante: duração do efeito {charm}',
  youCharmed: 'Você: duração do efeito {charm}',
  attackerFrozen: 'Atacante: duração do efeito {freeze}',
  youBurn: 'Você: duração do efeito {burn}',
  upTo: 'até {turns}',
  armorColumn: 'Armaduras',
  goldPerHit: 'Ouro gasto por golpe sofrido',
  onAttacker: 'No atacante',
  onWearer: 'Em quem usa',
  whenHeroHit: 'Quando a {statue} usa contra você',
  fire: 'Causa dano de fogo extra e pode causar no alvo o efeito {burn}.',
  poison:
    'Causa no alvo o efeito {poison}. Ele sofre dano a cada turno. Aplicar de novo recomeça a contagem; não se soma.',
  death:
    'Tenta matar o alvo na hora. Inimigos que resistem sofrem, em vez disso, um dano aleatório, de zero até a vida atual deles; os imunes não sofrem nada. Quando a {statue} usa este encantamento contra você, ele também pode matar você na hora.',
  paralysis: 'Causa no alvo o efeito {paralysis}. Sofrer dano pode encerrá-lo antes do tempo.',
  slowness: 'Causa no alvo o efeito {slow}. Quanto mais tempo restar, mais lento o alvo fica.',
  leech:
    'Cada golpe recupera uma quantidade aleatória da sua vida, de zero até a proporção abaixo. A vida não passa do máximo.',
  shock:
    'Um raio atinge o alvo e causa dano extra, menor que a metade do golpe (pelo menos um). Depois, salta para criaturas ao lado, amigas ou inimigas. Cada descarga é pelo menos metade da anterior, mas menor que ela, então a corrente acaba. O raio nunca volta para quem atacou. Na água, o dano é dobrado.',
  instability:
    'Cada golpe age como um dos outros encantamentos, escolhido ao acaso. A chance abaixo é a de o encantamento escolhido fazer efeito.',
  horror:
    'Causa no alvo o efeito {fear}, e ele foge; cada vez soma {terror} turnos. Causar dano a ele quando restam menos de {terror} turnos sempre encerra o efeito; com {terror} ou mais, o efeito continua. Quando a {statue} usa este encantamento contra você, ele causa em vez disso o efeito {dizzy}, {vertigo} turnos a cada vez.',
  luck: 'Sorteia o dano de novo, uma vez a mais do que o nível de aprimoramento. Cada novo sorteio é reduzido pelo número dele (o primeiro em um, o segundo em dois e assim por diante), e vale o melhor resultado. A armadura do alvo não reduz os novos sorteios, por isso o ganho é maior contra alvos com armadura, e uma arma melhor também ganha mais.',
  tempering:
    'Todo golpe recupera durabilidade ({restored} ponto), então uma arma que ainda funciona não se desgasta até quebrar. Não conserta uma arma quebrada.',
  affection:
    'Um atacante ao lado pode ficar com o efeito {charm}, e você também fica com esse efeito em relação a ele. Enquanto durar, você não pode atacar esse inimigo corpo a corpo; armas de arremesso e varinhas funcionam normalmente. Aplicar de novo soma ao tempo restante. A chance para de aumentar em {level}.',
  antiEntropy:
    'Pode causar em um atacante ao lado o efeito {freeze} e em você o efeito {burn}. Causar dano ao atacante congelado o descongela.',
  autoRepair:
    'Cada golpe sofrido gasta ouro e recupera um ponto de durabilidade; o mesmo golpe desgasta a armadura em seguida, como sempre, então na prática ela para de se desgastar. Uma armadura quebrada não é consertada. Você paga mesmo com a armadura intacta, e também com uma armadura nunca aprimorada ou degradada, que nem se desgasta. Sem ouro suficiente, nada acontece.',
  bounce:
    'Pode empurrar um atacante ao lado uma célula para longe, se a célula atrás dele estiver livre. Armadilhas e abismos contam como livres, então o atacante pode ativar uma armadilha ou cair (os que voam não caem).',
  displacement:
    'Pode teletransportar você para uma célula livre aleatória à vista. Quanto mais chão livre você vê, maior a chance de funcionar. Não faz nada em andares de chefe.',
  entanglement:
    'Pode causar em você o efeito {roots} e dar a você o efeito {shield}, que absorve o dano de ataques comuns até você se mover. Não barra gás, fogo nem magia, nem o golpe que o ativou. Em níveis mais altos, o enraizamento dura menos. Durante o voo, o efeito {roots} não acontece.',
  metabolism:
    'Pode transformar comida em vida: cura menos de {share} da sua vida máxima e custa tanta fome quanto {turns} turnos. Não faz nada se você está morrendo de fome ou com a vida cheia.',
  multiplicity:
    'Se houver espaço, pode criar uma {image} ao seu lado, ao custo de até {share} da sua vida máxima. Isso pode matar você.',
  potential:
    'Quando um inimigo ao lado atinge você, um raio pode atingir os dois. Ele sofre até o dano do golpe, e você sofre até o que ele sofreu.',
  stench:
    'Pode soltar gás tóxico sob um atacante ao lado. O gás se espalha e também pode ferir você.',
  viscosity: {
    one: 'Pode segurar o dano de um golpe e aplicar esse dano em você depois, {n} ponto por turno. O dano se acumula.',
    other:
      'Pode segurar o dano de um golpe e aplicar esse dano em você depois, {n} pontos por turno. O dano se acumula.',
  },
  orange: 'laranja',
  indigo: 'violeta-escuro',
  black: 'preto',
  gold: 'amarelo',
  darkRed: 'vermelho-escuro',
  blue: 'azul',
  darkGrey: 'cinza-escuro',
  brightGreen: 'verde-vivo',
  dustyPink: 'rosa-antigo',
  white: 'branco',
  pink: 'rosa',
  deepBlue: 'azul intenso',
  beige: 'bege',
  skyBlue: 'azul-celeste',
  red: 'vermelho',
  green: 'verde',
  purple: 'roxo',
  lightBlue: 'azul-claro',
  darkGreen: 'verde-escuro',
  rulesTitle: 'Regras gerais',
  higher: 'No nível {level}:',
  glyphTrigger:
    'Os glifos só reagem a um ataque comum de um inimigo que acerta. Armadilhas, gás, fogo e magias como disparos e feixes não os ativam.',
  weaponSelf:
    'O encantamento da sua própria arma não fere você diretamente. Um alvo incendiado sobre algo inflamável ainda pode começar um incêndio que queime você.',
  instabilityScene:
    'Calculado para a {sword} com força apenas suficiente, um alvo sem armadura e você sem a vida cheia: o que os golpes da {sword} conseguem fazer decide com que frequência algumas escolhas funcionam, e com a vida cheia a escolha do vampirismo nunca funciona.',
  luckStrength: 'As tabelas consideram força apenas suficiente para a arma.',
  luckBare: '{sword} contra um alvo sem armadura:',
  luckArmored: {
    one: '{sword} contra um alvo com armadura igual à de {foe} (absorve até {n} ponto):',
    other: '{sword} contra um alvo com armadura igual à de {foe} (absorve até {n} pontos):',
  },
  frozenElemental: 'Congelar um {elemental} também causa a ele {damage} de dano.',
  openCells: '{cells} células livres',
  transmutation:
    'O poço de transmutação transforma uma arma corpo a corpo encantada (exceto a {sword}) em outra, com um novo encantamento aleatório.',
  classLevel:
    'A armadura de classe não mantém o nível da armadura de origem e não pode ser aprimorada, então o glifo dela sempre age como na coluna {level}.',
  glyphShare: 'No sorteio, todos os glifos têm a mesma proporção: {share}.',
  immuneAttacker: 'Sem efeito nestes atacantes (ainda pode haver efeito em você):',
  durationTurns: 'Duração (turnos)',
  loss: 'Um aprimoramento pode remover o encantamento ou o glifo; as chances estão na página {page}.',
  ignoresCharm: 'Estes inimigos continuam atacando você mesmo sob encanto:',
  always: 'A chance é {chance} em qualquer nível.',
  sameExtra: 'Dano extra médio: {n} em todos os níveis.',
  pumped: 'O {goo} carregando o ataque também ignora o encanto.',
} satisfies WikiTranslation<typeof en>;
