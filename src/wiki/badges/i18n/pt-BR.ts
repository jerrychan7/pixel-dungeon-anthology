import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoilerBadges: 'Esta página mostra como se ganha cada emblema.',
  spoilerChallenges: 'Esta página mostra o que cada desafio muda e como a pontuação é calculada.',
  intro:
    'Todo emblema ganho fica guardado para todas as partidas seguintes. Os contadores por trás da maioria dos emblemas voltam a zero a cada nova partida.',
  listTitle: 'Como a lista esconde emblemas',
  listRule:
    'A lista do jogo mostra só o melhor de cada conjunto: o grau mais alto de um emblema com vários graus; o mais avançado dos emblemas de chefe; o emblema das quatro causas de morte no lugar dos individuais; o emblema de todos os itens no lugar dos quatro de identificação; qualquer outro emblema da seção Vitória no lugar do primeiro emblema do amuleto; o emblema de todas as subclasses no lugar do emblema de todas as classes. Os emblemas escondidos continuam conquistados.',
  unlocks: 'O que os emblemas liberam',
  unlockNeeds: '{what}: requer {badge}',
  colon: ': ',
  unlockHuntress: 'a classe {name}',
  unlockTome:
    'Depois que uma classe pega um {tome} do chão (mesmo com a mochila cheia), as partidas seguintes dela começam com um. Se você então chegar ao chefe {boss} sem ter escolhido uma subclasse, ele não deixa cair um segundo.',
  run: 'em uma partida',
  across: 'entre partidas',
  groupGrowth: 'Nível, força, itens',
  groupKills: 'Combate',
  groupBosses: 'Chefes',
  groupCollect: 'Coleta e identificação',
  groupDeaths: 'Mortes',
  groupVictory: 'Vitória',
  groupGames: 'Número de partidas',
  level: 'O herói alcança o nível abaixo.',
  strength:
    'A força base alcança o valor abaixo depois de beber {a} ou {b}. Para estes emblemas, o efeito Enfraquecido não a reduz.',
  itemLevel:
    'Tenha um item de nível conhecido que alcance o nível abaixo. Isso é verificado quando você o pega, identifica ou aprimora.',
  monsters:
    'Esta quantidade de monstros hostis morre em uma partida. Mortes por armadilhas ou outras causas contam enquanto o herói está vivo.',
  piranhas: 'Mortes contadas em uma partida: {n} × {piranha}.',
  night:
    '{n} mortes noturnas seguidas. Um andar conta como noite se você entrou nele antes das {hour} da manhã no horário local; reabrir um jogo salvo refaz essa avaliação pela hora desse momento. Uma morte em um andar que não conta como noite zera a contagem.',
  noKill:
    'Desde a primeira chegada a um andar até a primeira chegada ao andar mais fundo seguinte, nenhum monstro hostil morre em nenhum lugar da masmorra; o emblema é dado quando você desce pela escada. Chegar caindo, ou ir do andar {shop} para o seguinte, não dá nada na hora, mas, até você alcançar um novo andar mais fundo, subir e descer a escada de novo ainda dá o emblema. Andares de chefe não contam. Fechar e reabrir o jogo anula tanto a chance já obtida quanto o trecho em andamento.',
  combo:
    'Alcance um combo de {n} golpes com uma arma corpo a corpo como {gladiator}. Mãos vazias e armas de arremesso não contam.',
  grim: 'Acerte com uma arma com o encantamento {death} e mate o alvo com a morte instantânea dele.',
  rare: 'Mate cada um destes monstros raros pelo menos uma vez, em quaisquer partidas. Um que cai em um abismo conta para o total de monstros, mas não aqui. São eles:',
  boss: 'Derrote o chefe {boss} ({floor}).',
  bossClasses: 'Derrote o chefe {boss} uma vez com cada uma das quatro classes.',
  bossSubclasses:
    'Derrote o chefe {boss} uma vez com cada uma das oito subclasses. Um herói sem subclasse não conta.',
  gold: 'Pegue esta quantidade de ouro no total em uma partida. O dinheiro de vendas também conta, e gastar não reduz o total.',
  food: 'Coma esta quantidade de vezes em uma partida. Todo tipo de comida conta.',
  cooked:
    'Transforme sementes em poção em um caldeirão de alquimia esta quantidade de vezes em uma partida.',
  identified:
    'Conheça {n} dos {total} tipos em uma partida; o último passa então a ser conhecido automaticamente. Os tipos conhecidos desde o início contam.',
  identifiedRings:
    'Conheça quaisquer {n} dos {total} tipos em uma partida, embora a descrição diga todos. Os tipos conhecidos desde o início contam.',
  allItems:
    'Conquiste os quatro emblemas de identificação acima, em quaisquer partidas. Este é dado na partida em que você ganha um deles já tendo os outros três.',
  bags: 'Obtenha todas estas bolsas na mesma partida:',
  soldOn: 'loja nos andares {floors}',
  haggler:
    'Pegue um {ring}. Ele não está entre os anéis que aparecem ao acaso. Os restos de um herói anterior também podem ter um.',
  thorns:
    'Pegue um {ring}. Ele não está entre os anéis que aparecem ao acaso. Os restos de um herói anterior também podem ter um.',
  droppedBy: 'Quem deixa cair',
  deathNote:
    'Uma morte só conta quando a partida realmente acaba: reviver com um {ankh} não conta, exceto nas mortes por glifo.',
  fire: 'Morra pelo dano do efeito {what}.',
  poison: 'Morra pelo dano do efeito {what}.',
  gas: 'Morra no gás tóxico. Outros gases não contam.',
  hunger: 'Morra de fome.',
  glyph: 'Morra pelo dano causado pelo glifo da sua própria armadura: {list}.',
  fall: 'Morra pelo dano da queda em um abismo.',
  yasd: 'Tenha morrido por fogo, envenenamento, gás tóxico e fome, em quaisquer partidas.',
  victory: 'Pegue o {amulet}. Não é preciso sair com vida.',
  victoryClasses: 'Pegue o {amulet} com cada uma das quatro classes.',
  happyEnd: 'Leve o {amulet} para cima e saia do primeiro andar.',
  champion:
    'Vença com pelo menos um desafio ativado, saindo da masmorra ou encerrando a partida no amuleto.',
  games:
    'Termine esta quantidade de partidas no total: cada morte ou vitória que entra na classificação. Partidas abandonadas não contam.',
  hidden: 'Registros ocultos',
  hiddenText:
    'Algumas condições são registradas sem um emblema próprio: quais classes mataram o primeiro chefe, quais subclasses mataram o terceiro, quais classes pegaram o Livro Mestre (o “emblema de maestria” citado em outras páginas) ou o amuleto, quais monstros raros foram mortos e quais bolsas você obteve nesta partida.',
  threshold: 'Necessário',
  comboTable: 'tabela de combos',
  unobtainable: 'Emblemas impossíveis de ganhar',
  unobtainableText:
    'Este emblema existe nos dados do jogo, mas nada o concede (o recurso de doação a que ele pertencia não faz parte deste jogo):',
  challengesIntro:
    'Os desafios são liberados quando você tem o emblema {badge}. Escolha-os antes de começar uma nova partida, em qualquer combinação. Eles não podem ser mudados durante a partida.',
  effectsOnRecords:
    'A fórmula da pontuação e a ordem da classificação ignoram os desafios, mas o ouro que substitui itens proibidos ainda conta para a pontuação e para os emblemas de ouro. Os emblemas continuam sendo ganhos normalmente, exceto os listados em cada desafio; vencer também dá o emblema {badge}.',
  goldTitle: 'O que é “substituído por ouro”',
  goldRule:
    'Sempre que um item proibido seria colocado no chão (saque do andar, mercadorias de loja, saque de monstros, resultados da alquimia, algo que você descarta ou um arremesso que cai no chão), ele vira ouro no valor do preço de venda dele (um item não identificado vale o preço de não identificado). Em uma loja, esse ouro pode ser pego de graça. Itens que vão direto para a mochila não mudam.',
  replaced: 'Substituídos por ouro',
  blocks: 'Torna estes emblemas impossíveis',
  noFood: 'A comida inicial continua com você.',
  noArmor:
    'Você fica com a {cloth} inicial. A recompensa em armadura do {ghost} é sempre uma {cloth} de nível {level}; com a mochila cheia, ela cai no chão e vira ouro. Ainda é possível fazer a armadura de classe, mas o preço de venda dela é zero: quando vai para o chão (descartada, arremessada ou tirada com a mochila cheia), ela se perde.',
  noHealing:
    'O {well} ainda pode transformar outra poção em poção da cura. Outras formas de cura não são afetadas. O emblema {badge} ainda pode ser conquistado: quando os outros tipos são conhecidos, este passa a ser conhecido automaticamente.',
  noHerbalism:
    'Pisotear a grama alta não dá sementes nem gotas de orvalho. As sementes de outras fontes continuam. A {warden} ainda ganha o efeito Pele arbórea com a grama.',
  swarm:
    'Quando um monstro adormecido nota o alvo (normalmente você, talvez uma cópia espelhada), todos os outros monstros do andar são chamados para onde o alvo está nesse momento. Ignoram o chamado: {statue}, {yog}, os vendedores e outras criaturas não hostis.',
  darkness:
    'A visão fica mais curta nos andares abaixo; os outros andares não mudam, nem o alcance da visão dos monstros. Com a luz de uma {torch}, você ainda enxerga {n} células.',
  floorsHead: 'Andares',
  normalHead: 'Normal',
  darkHead: 'Na escuridão',
  noScrolls:
    'O {upgrade} ainda pode ser encontrado, e o {wipe} não é afetado. O {well} transforma o {upgrade} em {enchant}. Os pergaminhos que você já conhece no início continuam conhecidos.',
  rankings: 'Classificação e pontuação',
  scoreRule:
    'Pontuação = (ouro pego na partida + nível do herói × andar mais fundo alcançado × {k}), multiplicada por {win} em caso de vitória. O dinheiro de vendas conta como ouro pego, e gastar não o reduz.',
  rankingKept:
    'A classificação guarda {n} partidas, ordenadas pela pontuação. A mais recente é sempre mantida, mesmo com pontuação baixa.',
  identifiedWands:
    'Conheça {n} dos {total} tipos em uma partida; o último passa então a ser conhecido automaticamente. Os tipos conhecidos desde o início contam. A {wand} é sempre conhecida e não está entre os {total}.',
} satisfies WikiTranslation<typeof en>;
