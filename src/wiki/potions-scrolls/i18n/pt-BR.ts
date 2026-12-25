import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Aparências possíveis',
  scrollLooks: 'Runas possíveis',
  drinking: 'Beber',
  throwing: 'Jogar',
  reading: 'Ler',
  where: 'Onde conseguir',
  potionShare: 'Proporção entre poções aleatórias',
  scrollShare: 'Proporção entre pergaminhos aleatórios',
  notRandom: 'nunca aparece ao acaso',
  notSold: 'não se vende',
  startKnown: 'Identificação desde o início: {classes}',
  region: 'Andares',
  count: 'Quantidade',
  average: 'Média',
  quota: 'Quantidade reservada para cada região, contada na partida inteira:',
  lost: 'O andar {depth} nunca coloca o que foi reservado para ele, então essa parte se perde.',
  inShop: 'Cada loja vende pelo menos {n}.',
  inRoom: 'Um andar com esta sala também tem uma poção deste tipo: {room}',
  brew: {
    one: '{pot}: {n} semente deste tipo dá esta poção, com {chance} de chance: {seed}',
    other: '{pot}: {n} sementes deste tipo dão esta poção, com {chance} de chance: {seed}',
  },
  brewOne:
    '{pot}: uma semente deste tipo com {others} outras sementes dá esta poção, com {chance} de chance: {seed}',
  fromWell: 'Para conseguir, jogue no {well} o seguinte: {from}',
  fromAltar: 'Recompensa por sacrificar criaturas suficientes nesta sala: {room}',
  noHealing: 'Com o desafio “{challenge}”, a poção é substituída por ouro.',
  potionRandom:
    'A cada partida, as cores das poções são embaralhadas. Enquanto você não conhece uma poção, ela é chamada pela cor.',
  potionUnknownPrice: 'Todas as poções não identificadas têm o mesmo preço:',
  potionThrowRule:
    'Uma poção jogada se quebra onde cai. Ela não se quebra em um poço nem em um abismo. Jogar uma nos próprios pés é o mesmo que beber.',
  potionAsk:
    'Quando a poção já é conhecida, o jogo pede confirmação antes de você beber uma destas: {harmful}. Também pede antes de jogar uma destas: {helpful}.',
  potionWell:
    'Uma poção jogada no {well} sai transformada em outra. As exceções: {strength} e {might} saem ambas como {might}.',
  healDrink: 'Recupera toda a vida e remove estes efeitos: {effects}',
  expDrink: { one: 'Você sobe {n} nível.', other: 'Você sobe {n} níveis.' },
  strengthDrink: 'Força +{n}, para sempre.',
  mightDrink: 'Força +{str} e vida máxima +{hp}, para sempre.',
  buffDrink: 'Você fica com o efeito {effect} por {turns} turnos.',
  invisibilityEnds:
    'Com um inimigo à vista, o efeito acaba se você atacar corpo a corpo, atirar com uma varinha, ler um pergaminho ou usar o salto da armadura do guerreiro. Armas de arremesso não o encerram.',
  noEffectThrown:
    'Jogadas em qualquer lugar que não seja os próprios pés, estas apenas se quebram, sem efeito em ninguém, e continuam não identificadas: {list}',
  breaksInSight: 'Ver uma destas se quebrar identifica a poção: {list}',
  asDrunk: 'Beber uma destas é quebrá-la nos próprios pés: {list}',
  gasSpread:
    'Solta uma nuvem que se espalha. Em área aberta, cobre até {tiles} células e some depois de cerca de {turns} turnos; paredes mudam os dois valores.',
  toxicHurts:
    'As criaturas na nuvem, inclusive você, sofrem dano a cada turno, a não ser que sejam imunes. O dano cresce com a vida máxima e com o andar:',
  maxHealth: 'Vida máxima {n}',
  paralyses:
    'As criaturas na nuvem, inclusive você, ficam com o efeito {effect}, a não ser que sejam imunes. Ele ainda dura {turns} turnos depois que saem da nuvem. Sofrer dano pode encerrá-lo antes do tempo.',
  gasesCancel:
    'Onde os dois se encontram, o gás da {toxic} dissipa o gás menos denso da {paralytic}, sem ficar menos denso.',
  flameBreaks:
    'Incendeia a célula; sem nada para queimar, o fogo dura {turns} turnos. O fogo se espalha para coisas inflamáveis vizinhas, como grama e portas.',
  burningDoes:
    'Uma criatura no fogo fica com o efeito {effect}, a não ser que seja imune: {damage} de dano por turno, por até {turns} turnos. A água apaga o efeito, a não ser que você esteja levitando. Enquanto você queima, pergaminhos soltos na mochila podem ser queimados.',
  frostBreaks:
    'Congela as células a até {reach} passos de distância, sem atravessar paredes, e apaga o fogo ali.',
  frozenDoes:
    'As criaturas ali, inclusive você, ficam com o efeito {effect} por {turns} turnos, a não ser que sejam imunes, e não podem agir. Qualquer dano encerra o efeito. Ele também apaga o fogo de quem está queimando.',
  purityClears:
    'Remove o gás da {toxic} e o da {paralytic} a até {reach} passos de distância. A poção só é identificada se havia gás para remover ou se você estiver dentro desse alcance.',
  scrollRandom:
    'A cada partida, as runas dos pergaminhos são embaralhadas. O {wipe} tem sempre a mesma aparência.',
  scrollUnknownPrice: 'Todos os pergaminhos não identificados têm o mesmo preço:',
  scrollRule:
    'Ler gasta um turno e identifica o pergaminho (o {mirror} só é identificado se aparecer pelo menos uma {image}). A cegueira impede a leitura.',
  scrollBurns:
    'Pergaminhos soltos no chão queimam no fogo, exceto o {wipe}. Os que estão dentro de um {holder} ficam a salvo quando você queima.',
  scrollChallenge:
    'Com o desafio “{challenge}”, os pergaminhos são substituídos por ouro, exceto o {upgrade} e o {wipe}.',
  identifyRead: 'Escolha um item para identificar.',
  mappingRead: 'Revela o andar inteiro, inclusive portas escondidas e armadilhas.',
  rechargeRead: 'Enche as cargas de todas as varinhas que você carrega.',
  uncurseRead:
    'Remove a maldição do que você está usando e do que está direto na mochila (não dentro das bolsas dela), e remove o efeito {effect}.',
  teleportRead: 'Leva você para um lugar aleatório deste andar.',
  teleportFails:
    'Nestes andares você não sai do lugar, e o pergaminho é gasto mesmo assim: {floors}',
  challengeRead:
    'Os monstros do andar descobrem onde você está e vão até lá, e todo {mimic} se revela. Os monstros à vista também ficam com o efeito {effect} por tantos turnos quantos forem os passos entre eles e você.',
  terrorRead:
    'Os monstros à vista fogem de você com o efeito {effect} por {turns} turnos. Depois do primeiro turno, sofrer dano encerra o efeito.',
  lullabyRead: 'Os monstros à vista adormecem até que algo os acorde.',
  psionicRead:
    'Os monstros à vista sofrem dano e ficam com o efeito {effect} por {target} turnos. Você também fica com ele, por {hero} turnos.',
  psionicDamage: 'O dano depende da vida máxima do monstro:',
  mirrorRead:
    'Cria cópias suas ({image}), até {images}, em células livres ao seu lado. Elas deslizam de dentro de você, uma após a outra, e lutam contra os monstros que elas mesmas conseguem ver.',
  mirrorImage:
    'Cada uma tem {health} de vida e desaparece depois de acertar um golpe. Ela mantém a sua precisão e um único valor de dano, sorteado quando apareceu. O gás da {toxic} e o efeito {burning} não a ferem.',
  upgradeRead: {
    one: 'Escolha um item: ele ganha {n} nível de aprimoramento, e qualquer maldição nele é removida. Um item quebrado é consertado em vez de ganhar nível.',
    other:
      'Escolha um item: ele ganha {n} níveis de aprimoramento, e qualquer maldição nele é removida. Um item quebrado é consertado em vez de ganhar nível.',
  },
  enchantRead:
    'Escolha uma arma ou armadura: ela ganha um encantamento ou glifo aleatório e é consertada, e qualquer maldição é removida.',
  wipeRead:
    'Mata as criaturas do andar, exceto os chefes. Personagens de missão e vendedores também morrem. A experiência e o saque seguem as regras normais.',
  wipeShop:
    'As mercadorias à venda passam a ser de graça, e todo baú {mimic} vira uma pilha comum.',
  wipeBurns:
    'Se este pergaminho estiver solto na mochila enquanto você queima e o fogo o escolher, há {chance} de chance de ele queimar.',
  wipeBag:
    'Ele vai para o {holder} como os outros pergaminhos, onde o fogo que queima você não o alcança.',
  shopkeeper:
    'Ler um destes com um {shopkeeper} à vista faz com que ele vá embora, e as mercadorias somem: {list}',
  unaffected: 'Não afeta: {list}',
  resisted: 'Pode causar menos dano a: {list}',
  whenDrunk: 'ao beber',
  inFrost: 'na área congelada',
  rageCondition: 'monstros à vista; os turnos são iguais à distância em passos',
  onEnemies: 'monstros à vista',
  onYou: 'quem lê',
  shopOnFloors: 'Preço na loja (andares {floors})',
  immunityBlocks:
    'Enquanto durar a imunidade, o gás da {gas} não fere você, e você não fica com estes efeitos: {list}',
  images: 'Toda {image} sua que estiver à vista também é afetada por: {list}',
  deaf: 'Estes não vêm: {list}',
  wipeSkeleton: 'Um {skeleton} ainda explode ao morrer e pode ferir você.',
  noneChance: 'Nenhum',
  shopRandomPotions: {
    one: 'Cada loja também vende {n} poção aleatória.',
    other: 'Cada loja também vende {n} poções aleatórias.',
  },
  shopRandomScrolls: 'Cada loja também vende pergaminhos aleatórios: {n}',
  laboratory:
    'Poções caídas em um {room}: {n}. Algumas podem ser das que foram reservadas para aquele andar.',
  library:
    'Pergaminhos caídos em uma {room}: {n}. Alguns podem ser dos que foram reservados para aquele andar.',
  brewQuest:
    'Uma das missões do {wandmaker} pede este item: {seed}. Se você o usar na alquimia, não poderá concluir essa missão.',
  brewMore: {
    one: 'Colocar de uma só vez no {pot} uma pilha com mais de {n} semente gasta todas elas em uma única poção. A chance de sair uma poção aleatória é de um dividido pelo número de sementes; por isso, mais sementes tornam mais provável a poção correspondente.',
    other:
      'Colocar de uma só vez no {pot} uma pilha com mais de {n} sementes gasta todas elas em uma única poção. A chance de sair uma poção aleatória é de um dividido pelo número de sementes; por isso, mais sementes tornam mais provável a poção correspondente.',
  },
  foundNone: 'Não aparece no andar {depth}.',
  frozenElemental: 'O {elemental} também sofre {damage} de dano no momento em que é congelado.',
  pickRule:
    'Estes pedem que você escolha um item: {list}. Se o pergaminho não estiver identificado e você desistir da escolha e confirmar, ele é gasto e o turno passa. Um já conhecido volta para a mochila, e nenhum turno passa.',
  mindVisionRule:
    'Enquanto você tem o efeito {effect}, todos os monstros do andar, e qualquer {shopkeeper}, contam como à vista para estes: {list}',
  rageMeans:
    'O efeito {effect} não os impede de enxergar: a única consequência é que, ao se mover, eles deixam de evitar armadilhas e outras células perigosas.',
  labFloors: 'Os andares {floors} costumam ter um {room}.',
  foundSplit:
    'cerca de {lab} nos andares comuns que costumam ter laboratório, cerca de {other} nos outros andares comuns',
  foundEven: 'andares comuns, cerca de {chance}',
  quotaFloorTitle: 'Chance de um andar receber um dos exemplares reservados:',
  upgradeMayStrip:
    'Aprimorar um item que tem encantamento ou glifo pode removê-lo. Chances: {page}',
  potionRulesTitle: 'Regras de todas as poções',
  scrollRulesTitle: 'Regras de todos os pergaminhos',
  potionRiskTitle: 'Beber uma poção não identificada',
  scrollRiskTitle: 'Ler um pergaminho não identificado',
  riskWhat: 'O que acontece',
  riskShare: 'Proporção',
  potionRiskNote:
    'As proporções são entre as poções geradas ao acaso; as reservadas, como a {strength}, não contam. Um tipo que você já conhece não pode ser a poção desconhecida, então as proporções mudam.',
  scrollRiskNote:
    'As proporções são entre os pergaminhos gerados ao acaso; os reservados, como o {upgrade}, não contam. As linhas se sobrepõem. Um tipo que você já conhece não pode ser o pergaminho desconhecido, então as proporções mudam.',
  riskToxic: 'Gás tóxico nos seus pés: {potion}',
  riskParalytic: 'Gás paralisante nos seus pés: {potion}',
  riskFlame: 'Você pega fogo: {potion}',
  riskFrost: 'Você congela: {potion}',
  riskSafe: 'Nada prejudicial',
  riskChallenge: 'Os monstros do andar vêm atrás de você: {scroll}',
  riskBlind: 'Você fica sem enxergar (os monstros à vista sofrem dano): {scroll}',
  riskTeleport: 'Você vai parar em outro lugar do andar: {scroll}',
  riskPick: 'É preciso escolher um item; desistir e confirmar desperdiça o pergaminho: {scroll}',
  riskShop: 'Um vendedor à vista vai embora, e as mercadorias somem: {scroll}',
  inGas: 'dentro do gás que ela solta',
  inFire: 'no fogo que ela acende',
  ordinaryFloors: 'Um andar comum é um que não é andar de chefe nem tem loja.',
  potionShopkeeper:
    'Quebrar uma destas em um {shopkeeper} faz com que ele vá embora, e as mercadorias somem: {list}',
} satisfies WikiTranslation<typeof en>;
