import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Todos os anéis',
  looks: 'Aparência antes de identificar (embaralhada a cada partida)',
  charges: 'Cargas',
  recharge: 'Turnos por carga',
  mageRecharge: 'Turnos por carga (mago)',
  uses: 'Usos até quebrar',
  wornTurns: 'Turnos de uso até quebrar',
  never: 'Nunca',
  melee: 'Dano corpo a corpo',
  notSold: 'As lojas não vendem varinhas nem anéis.',
  share: 'Proporção entre varinhas aleatórias',
  onTarget: 'Dano',
  jump: 'Dano após um salto',
  water: 'Dano na água',
  range: 'Alcance (células)',
  oneTarget: 'Um alvo',
  twoTargets: 'Dois alvos',
  threeTargets: 'Três alvos',
  burning: 'Duração do fogo (turnos)',
  radius: 'Raio (células)',
  centerDamage: 'Dano no centro',
  edgeDamage: 'Dano na borda',
  paralysisChance: 'Paralisia no centro',
  poisonTotal: 'Dano total',
  effectTurns: 'Turnos',
  actionTime: 'Turnos por ação de um turno no início',
  sheep: 'Ovelhas',
  sheepTurns: 'Duração das ovelhas (turnos)',
  blinkDistance: 'Distância (células)',
  reachDistance: 'Alcance (células)',
  accuracy: 'Precisão',
  evasion: 'Esquiva',
  actionCost: 'Tempo de cada ação',
  regenTurns: 'Turnos por ponto de vida',
  hungerRate: 'Velocidade da fome',
  wake: 'Inimigo dormindo acorda (por turno)',
  spot: 'Inimigo vagando nota você (por turno)',
  noRingOf: '{label}, sem o anel: {value}',
  noRing: 'Sem o anel: {value}',
  powerBonus: 'Mudança no nível da varinha',
  resist: 'Chance de resistir',
  debuffTime: 'Duração dos efeitos negativos',
  seed: 'Semente',
  dew: 'Gota de orvalho',
  recharging:
    'As varinhas na mochila também recarregam. Com o mago, quanto maior o nível da varinha, mais rápida é a recarga.',
  generatedWand: 'Uma varinha gerada ao acaso é +{a} ({zero}), +{b} ({one}) ou +{c} ({two}).',
  meleeRule: 'Só o mago pode equipar uma varinha como arma corpo a corpo.',
  mergeExample: 'Por exemplo, +{a} e +{b} resultam em +{result}.',
  slowness:
    'Quanto mais turnos restam, mais lento é o alvo. Ele volta a acelerar conforme o efeito passa, por isso a “metade da velocidade” da descrição do jogo não é exata. Atirar de novo soma tempo ao que resta.',
  amok: 'Atirar de novo soma tempo ao que resta.',
  flock:
    'Não é possível matar as ovelhas; elas bloqueiam a visão e ativam as armadilhas embaixo delas. Em lugares apertados, podem aparecer menos ovelhas.',
  ringBreak:
    'Anéis +{from} ou mais se desgastam enquanto estão em uso. Um anel quebrado funciona como +{broken}.',
  stackAdd: 'Dois anéis deste tipo somam os níveis. Dois +{one} dão {value}.',
  stackSatiety: 'Dois anéis deste tipo somam os níveis. Dois +{one} dão {value}.',
  stackMending: 'Dois anéis deste tipo somam os níveis. Dois +{one} dão {value}.',
  haste: 'Ele não faz as varinhas recarregarem nem a fome crescer mais rápido a cada turno.',
  shadows:
    'A tabela vale para um inimigo a {distance} células de distância, que pode ver você e não voa. Inimigos mais próximos notam com mais facilidade.',
  elementsSources: 'Fontes resistidas:',
  fromAvalanche: 'no centro; menor quanto mais longe dele',
  missileCharges: 'Cargas ({wand})',
  missileAt: 'Dano: {wand} +{base}',
  battlemage: 'Bônus: {name}',
  disenchant:
    'Desencantar (só se tiver aprimoramento): a {wand} é destruída e outra varinha ganha um nível. Leva {turns}.',
  lightning:
    'O relâmpago salta para uma criatura aleatória vizinha da atingida e continua saltando enquanto houver alguém novo e dano sobrando, causando cada vez menos. Isso pode incluir você. Criaturas na água sofrem o dobro de dano, a não ser que voem. Um {ring} pode resistir a ele.',
  disintegration:
    'O feixe atravessa todos no caminho, dentro do alcance, e cada criatura a mais o torna mais forte contra todas elas. Destrói portas e placas e achata a grama alta. Um {ring} não muda o alcance do feixe.',
  firebolt:
    'Também incendeia a célula atingida e as células inflamáveis no caminho. O efeito {burning} dura até {turns}; pode apagar antes do tempo, e a água apaga.',
  power:
    'Altera o dano, a duração e o alcance das varinhas (não as cargas nem a recarga, não o dano corpo a corpo e não o alcance da {wand}). O efeito de uma varinha nunca cai abaixo de +{base}.',
  detection:
    'Colocar o anel faz uma procura. Com dois anéis, só conta o maior nível positivo, e os níveis negativos se somam.',
  haggler:
    'O preço de compra nas lojas é multiplicado por {factor}; o preço de venda não muda. Não pode ser aprimorado e nunca quebra.',
  elements:
    'Resistir não é imunidade: quando acontece, um golpe de {amount} causa {damage}. A coluna de duração só vale para as fontes que levam este anel em conta, entre elas: {list}. Durações fixas, como a paralisia da {avalanche}, não mudam.',
  allWands: 'Todas as varinhas',
  selfCondition: 'quando o efeito cai em você',
  searchRadius: 'Raio de busca em células (ao procurar e ao caminhar)',
  noticeChance: 'Chance por célula escondida ao caminhar, em relação a não usar o anel',
  herbalism:
    'Chances a cada vez que a grama alta é pisoteada. Um anel com nível negativo impede que caiam semente e orvalho, amaldiçoado ou não; um anel amaldiçoado com nível positivo ainda aumenta as chances. Alguns desafios impedem de vez que eles caiam.',
  grassWall: 'Células de grama alta: ao atingir uma parede longa',
  grassTarget: 'Células de grama alta: ao atingir uma criatura em área aberta',
  selfZap:
    'Mirar numa parede ou em outra coisa vizinha em que não dá para entrar (porta fechada não conta) faz o disparo parar em você. Cada varinha diz o que isso faz.',
  selfHit: 'Ao mirar numa parede vizinha: o disparo atinge você.',
  selfLightning:
    'Ao mirar numa parede vizinha: o relâmpago atinge você e pode saltar de você para outros.',
  selfAvalanche: 'Ao mirar numa parede vizinha: as pedras caem ao seu redor e atingem você.',
  selfRegrowth:
    'Ao mirar numa parede vizinha: se você estiver no chão ou na grama, cresce grama alta onde você está e você fica com o efeito enraizado.',
  selfTeleport: 'Ao mirar numa parede vizinha: você vai parar num lugar aleatório.',
  selfAmok:
    'Ao mirar numa parede vizinha: você fica com o efeito {vertigo} (e não o efeito cólera) por {turns}.',
  selfFlock: 'Ao mirar numa parede vizinha: as ovelhas aparecem ao seu redor.',
  selfBlink: 'Ao mirar numa parede vizinha: você fica onde está.',
  selfNothing: 'Ao mirar numa parede vizinha: nada acontece, mas uma carga é gasta.',
  teleport: 'Aprimoramentos não mudam o que o teletransporte faz.',
  wandBreak:
    'Só varinhas aprimoradas se desgastam. Uma varinha quebrada mantém o limite de cargas, mas os efeitos, o dano corpo a corpo e a velocidade de recarga do mago voltam a +{base}; o alcance da {wand} continua.',
  zapTime:
    'Atirar com uma varinha leva {turns}, mesmo sem carga (nesse caso, nada acontece). O disparo passa por uma célula vazia e segue até bater numa parede ou em algo que bloqueie a visão, como uma porta fechada ou grama alta. Criaturas no caminho param o disparo, menos o destas varinhas: {through}.',
  merge:
    'Fundir: com duas varinhas do mesmo tipo, a varinha em que você usa FUNDIR é consumida e a que você escolhe fica com o maior dos dois níveis mais um. As cargas que restavam na varinha consumida se perdem. Leva {turns}.',
  battlemageRule:
    'Quando o {name} acerta com uma varinha, primeiro ganha uma carga (se o golpe causar dano e a varinha não estiver cheia) e depois soma um dano igual ao número atual de cargas. Por isso, nada é somado se a armadura absorver o golpe e não houver cargas. Com a varinha cheia, o dano extra continua valendo e a varinha se desgasta um pouco. O dano extra máximo é igual ao limite de cargas, por isso é maior com a {wand}.',
  regrowth:
    'O chão vazio no caminho vira grama. Se a célula onde o disparo termina for chão ou grama, a grama alta se espalha a partir dela, e quem estiver nessa grama fica com o efeito {roots}. O quanto cresce depende das paredes ao redor.',
  avalanche:
    'As pedras caem onde o disparo termina e ferem as criaturas na área, inclusive você. Quem sobrevive pode sofrer paralisia por {turns}; sofrer mais dano pode encerrá-la antes do tempo. O dano e a chance de paralisia diminuem com a distância do centro. Todas as armadilhas da área são ativadas e a grama alta é pisoteada.',
  blink:
    'Você vai até onde o disparo vai, no máximo até a distância da tabela abaixo. Se houver uma criatura no caminho, você para ao lado dela. A chegada pode ativar uma armadilha ou fazer você cair num abismo.',
  reach:
    'As células no caminho têm as armadilhas ativadas e a grama alta pisoteada, e portas abertas se fecham. A primeira criatura encontrada troca de lugar com você. A primeira pilha de itens para o disparo: itens soltos vêm até você; baús, tumbas e restos são abertos à distância; mercadorias à venda, baús trancados e baús de cristal ficam como estão.',
  satiety:
    'Em +{stop}, a fome para de crescer; com níveis somados além disso, ela diminui. Se você já está morrendo de fome, o anel não faz nada.',
  gasElectric: 'gás tóxico, armadilhas de raios',
  ringShare:
    '{haggler} e {thorns} nunca aparecem ao acaso. Cada um dos outros {count} anéis corresponde a {share} dos anéis aleatórios.',
  ringLevels:
    'Um anel encontrado ao acaso é {goodLevels} ({good}), ou amaldiçoado em {badLevels} ({bad}). {haggler} e {thorns} são sempre +{fixed}. A recompensa de missão do {imp} tem nível mais alto, mas é amaldiçoada. Um anel amaldiçoado não pode ser tirado até a maldição ser removida, por exemplo com um {scroll}. Colocar um anel leva {turns}.',
  wandmakerWand: 'As varinhas dadas pelo {wandmaker} têm um nível a mais que as aleatórias.',
  cursedPrice:
    'Os preços de níveis negativos são de um anel amaldiçoado; com a maldição removida, os preços de venda são: {list}.',
  accuracyNote:
    'O número multiplica o seu valor de precisão, não a chance de acertar. Veja: {page}.',
  evasionNote:
    'O número multiplica o seu valor de esquiva, não a chance de se esquivar. Veja: {page}.',
  thorns:
    'Só ataques comuns são refletidos: uma parte aleatória do dano que resta depois da armadura, {damage} para um golpe de {amount}. Não são refletidos o relâmpago à distância do {shaman}, o disparo do {warlock}, o olhar do {eye} nem o ataque à distância do {fist}. Não pode ser aprimorado e nunca quebra.',
  shopkeeper:
    'O {shopkeeper} vai embora assim que sofre dano ou um efeito, por isso cuidado com varinhas que atingem várias criaturas.',
  effectNote: 'Um {ring} muda a força dos efeitos das varinhas, menos o teletransporte.',
  poison: 'O envenenamento causa dano a cada turno, cada vez menos perto do fim.',
  higher: 'Em +{level}:',
  tableTop: 'As tabelas vão até +{shown}; níveis maiores seguem a mesma regra.',
  onlyFirst:
    'Dois anéis iguais destes tipos não se somam: {power}, {elements} ou {herbalism}. Só um funciona, normalmente o que foi colocado primeiro. Se ele for aprimorado ou quebrar, o outro assume.',
  teleportFails: 'Nada é teletransportado no último andar nem nestes: {floors}.',
  startsWith: 'O {hero} começa com um.',
  startsOnly: 'O {hero} começa com uma; ela nunca aparece ao acaso.',
  foundRange: 'cerca de {min}–{max}%, sendo cerca de {vault}% disso em um {room}',
  foundSame: 'cerca de {max}%, sendo cerca de {vault}% disso em um {room}',
  meatOnly: 'só pela {meat}',
} satisfies WikiTranslation<typeof en>;
