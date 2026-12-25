import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer:
    'Os monstros que você mata são repostos aos poucos, mais rápido à noite. Veja a página {page}.',
  introHit:
    'As chances de acerto são contra um guerreiro sem equipamento, com o nível igual ao número do andar indicado. Um monstro que não notou você não consegue se esquivar.',
  introResist:
    'Uma fonte à qual o monstro resiste causa um dano aleatório, de nada até o total. Um monstro imune não sofre dano dessa fonte nem fica com o efeito dela.',
  introLevel: {
    one: 'O nível escrito depois da experiência é o maior nível do herói que ainda a recebe. Quando o herói passa desse nível em mais de {n} nível, o saque comum também deixa de cair.',
    other:
      'O nível escrito depois da experiência é o maior nível do herói que ainda a recebe. Quando o herói passa desse nível em mais de {n} níveis, o saque comum também deixa de cair.',
  },
  monster: 'Monstro',
  variantTag: 'Variante rara',
  rangedTag: 'À distância',
  byWeapon: 'Conforme a arma',
  notSpawned: 'Fora dos monstros comuns de um andar. Cada seção diz como encontrá-los.',
  hitAgainst:
    'As chances de acerto são contra um guerreiro sem equipamento, com o nível igual ao andar em que o monstro começa a ser comum. Cada seção indica o andar.',
  meleeDamage: 'Dano corpo a corpo',
  attackTime: 'Turnos por ataque',
  speed: 'Velocidade de movimento',
  speedValue: '{n}× a do herói',
  flying: 'Voa',
  yes: 'Sim',
  resists: 'Resistências',
  immune: 'Imunidades',
  experienceValue: '{n}, até o nível {level} do herói',
  none: 'Nenhuma',
  byDepth: 'Por andar',
  weapon: 'Arma',
  accuracy: 'Precisão',
  anyScroll: 'Um pergaminho aleatório',
  anyPotion: 'Uma poção aleatória',
  anyWeapon: 'Uma arma aleatória',
  gold: '{n} de ouro',
  variant:
    'Variante rara de {base}. Só aparece entre os monstros que chegam depois que você entra no andar: para cada {base} que chegaria, há {chance} de chance de vir esta variante no lugar.',
  hasVariant: 'Variante rara: {variant}.',
  bleed:
    'Cada golpe tem {chance} de chance de causar o efeito {effect}, com intensidade igual ao dano desse golpe.',
  steal:
    'Quando não carrega nada, ao acertar um golpe rouba um item que você não está usando e foge. Leva a pilha inteira, ou uma bolsa com tudo o que há nela. Ao morrer, deixa cair o que roubou.',
  fleeGold: 'Enquanto foge, deixa cair {n} de ouro a cada golpe de arma que sofre.',
  blind: 'Quando o roubo dá certo, você também fica com o efeito {effect} por {turns} turnos.',
  batHeal: 'Recupera tanta vida quanto o dano que causa, até a vida máxima.',
  enraged:
    'Quando a vida cai para menos de {health}, fica enfurecido e causa {damage} de dano. Enfurecer-se custa um turno.',
  poison:
    'Cada golpe tem {chance} de chance de causar o efeito {effect} por {turns} turnos. Depois disso, o monstro recua, deixando teias para trás, até o efeito acabar ou ficar sem saída.',
  burn: 'Cada golpe tem {chance} de chance de causar o efeito {effect} por até {burn} turnos. O fogo pode apagar antes, com mais chance quanto menos vida você tiver, e a água o apaga.',
  frost: 'Congelar este monstro causa {damage} de dano a ele.',
  disarm:
    'Cada golpe tem {chance} de chance de derrubar sua arma no chão, aos seus pés. O {knuckles} e as armas amaldiçoadas continuam na mão.',
  paralyse: 'Cada golpe tem {chance} de chance de causar o efeito {effect} por {turns} turnos.',
  charm:
    'Cada golpe tem {chance} de chance de causar o efeito {effect} por {turns} turnos. Até o efeito acabar, você não consegue golpear este monstro corpo a corpo; armas de arremesso e varinhas funcionam normalmente.',
  blink: {
    one: 'Quando vê o lugar para onde vai e esse lugar está a mais de {n} célula, teletransporta-se para lá em vez de caminhar. Isso não gasta tempo, então pode atacar na hora. Depois precisa dar {steps} passos antes de se teletransportar de novo.',
    other:
      'Quando vê o lugar para onde vai e esse lugar está a mais de {n} células, teletransporta-se para lá em vez de caminhar. Isso não gasta tempo, então pode atacar na hora. Depois precisa dar {steps} passos antes de se teletransportar de novo.',
  },
  keepAway: 'Não consegue atacar uma célula vizinha: atira de longe e se afasta de você.',
  cripple: 'Cada golpe tem {chance} de chance de causar o efeito {effect} por {turns} turnos.',
  splash:
    'Golpear este monstro com uma arma faz espirrar ácido em você, com dano de nada até o total do seu golpe.',
  gas: 'A cada golpe de arma que sofre, solta gás paralisante.',
  explosion:
    'Ao morrer, explode e causa {damage} de dano a todos ao lado, inclusive você. A armadura absorve parte desse dano.',
  split:
    'Um golpe de arma que não mata nem deixa o enxame quase morto o divide em dois, que repartem a vida restante, se houver uma célula livre ao lado. Estes efeitos passam junto: {burning} e {poison}.',
  shamanZap:
    'De longe, lança um raio que causa {damage} de dano ({wet} se você estiver na água) e ignora a armadura; leva {time} turnos por disparo e acerta {hit} das vezes. Ao seu lado, não lança raios e só ataca corpo a corpo.',
  warlockZap:
    'De longe, dispara um raio das sombras que causa {damage} de dano e ignora a armadura; leva {time} turno por disparo e acerta {hit} das vezes. Ao seu lado, só ataca corpo a corpo.',
  weaken:
    'Um disparo que acerta tem {chance} de chance de causar o efeito {effect} por {turns} turnos.',
  gaze: 'O Olhar da Morte é o único ataque deste monstro: causa {damage} de dano, ignora a armadura, leva {time} turnos por uso e acerta {hit} das vezes. O feixe pode atingir todos na linha, inclusive outros monstros e personagens.',
  curse:
    'Recupera {n} de vida cada vez que age: a cada turno enquanto ataca ou não sai do lugar, mas só a cada {turns} turnos enquanto caminha. Os golpes empurram você uma célula para trás, se essa célula estiver livre. Quando morre, o {ghost} volta no lugar.',
  mimicGold: 'Cada golpe tem {chance} de chance de derrubar no chão {share} do seu ouro.',
  statueHit:
    'Fica imóvel até sofrer dano, ficar com o efeito {terror} ou {amok}, ou adormecer com o {lullaby}. O dano, a velocidade e a precisão vêm da arma que empunha, que é encantada.',
  whereStatue: 'Fica na {room}.',
  wherePiranha: 'Vive na água da {room} e morre fora dela.',
  whereWraith:
    'Quando você abre uma tumba, surge um em cada célula livre acima, abaixo e aos lados de você. Restos de esqueleto com um item amaldiçoado soltam um no próprio lugar.',
  whereMimic:
    'Alguns baús são mímicos: baús comuns a partir do andar {from}, alguns na {treasury} (mesmo no andar {first}) e um na {ratKing}, no andar {king}. Ao morrer, deixa cair o que o baú guardava.',
  whereFetid:
    'Depois que você aceita a missão do {ghost} de buscar o {skull}, aparece na próxima vez que você matar, naquele andar, um destes: {rat}, {gnoll} ou {crab}.',
  whereCurse: 'Toma o lugar do {ghost} quando você aceita ajudar com a maldição dele.',
  ifLevel: 'até o nível {level} do herói',
  ifSkeletonWeapon: 'até o nível {level} do herói',
  ifStatueWeapon: 'a arma que estava empunhando',
  ifRose:
    'só durante a missão do {ghost} de buscar a {rose}; é a chance no primeiro monstro morto, e aumenta até virar certeza',
  ifImp: 'só durante a missão do {imp} para este tipo de monstro',
  onHit: 'ao acertar',
  source: {
    Electricity: 'raios ({wand}, {shock}, {potential} e {trap})',
    ToxicGas: 'gás tóxico',
    Sleep: 'sono mágico',
  },
  aboutFigures: 'Sobre estes números',
  introDuration: 'As durações são dadas sem o {ring}, que encurta algumas delas.',
  statueDrop: 'Deixa cair a arma que estava empunhando (chances na tabela acima).',
  ifSkull: 'só durante a missão do {ghost} de buscar o {skull}, a única vez em que aparece',
  statueTable: {
    one: 'A tabela mostra armas sem aprimoramento; há {chance} de chance de a estátua empunhar uma arma aprimorada, e então causa mais dano. Os números supõem que já apareceu {count} unidade de {potion}.',
    other:
      'A tabela mostra armas sem aprimoramento; há {chance} de chance de a estátua empunhar uma arma aprimorada, e então causa mais dano. Os números supõem que já apareceram {count} unidades de {potion}.',
  },
  betweenRows: 'Só alguns andares aparecem; os outros ficam perto das linhas vizinhas. ',
  healthStep: 'A vida aumenta em {n} a cada andar.',
  pieces: { one: '{n} unidade', other: '{n} unidades' },
  enchantEffect: 'o efeito do encantamento ({name})',
  hitRow: 'Chance de acerto',
  hitValue: 'andar {depth}: o monstro acerta você em {hitsYou}; você acerta o monstro em {youHit}',
  floors: 'Andares',
  sameAsBase: 'O que não aparece aqui é igual ao de {base}.',
  sameDrops: 'O saque é o mesmo de {base}.',
  skeletonWeapon: {
    one: 'A arma é a de menor aprimoramento entre vários sorteios, e saem mais as que têm requisito de força perto da sua força. Os números supõem que já apareceu {count} unidade de {potion}.',
    other:
      'A arma é a de menor aprimoramento entre vários sorteios, e saem mais as que têm requisito de força perto da sua força. Os números supõem que já apareceram {count} unidades de {potion}.',
  },
  splitChance: 'Chance de {potion} em um enxame dividido {times} vezes, nessa ordem: {list}.',
} satisfies WikiTranslation<typeof en>;
