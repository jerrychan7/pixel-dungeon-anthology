import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Arma',
  meleeTitle: 'Armas corpo a corpo',
  strengthTitle: 'Requisito de força',
  upgradeTitle: 'Aprimoramentos',
  wearTitle: 'Durabilidade',
  foundTitle: 'Achados aleatórios',
  changeTitle: 'Modificar uma arma',
  thrownTitle: 'Armas de arremesso',
  classTitle: 'Armadura de classe',
  missing: 'Força que falta',
  accuracy: 'Precisão',
  attackTime: 'Turnos por ataque',
  timeFactor: 'Tempo de ataque',
  dodge: 'Esquiva',
  moveSpeed: 'Velocidade de movimento',
  spare: 'Força excedente',
  extraDamage: 'Dano extra por golpe',
  upTo: 'até {n}',
  strengthNeed: 'Requisito de força',
  hits: 'Golpes até quebrar',
  blocks: 'Dano absorvido por golpe',
  blocksGlyph: 'Com glifo',
  quantity: 'Quantidade por pilha',
  each: 'Preço de venda por unidade',
  throwTime: 'Turnos por arremesso',
  onHit: 'Ao acertar',
  getTitle: 'Onde conseguir',
  sold: 'Loja do andar {depth}: {price} de ouro',
  randomFind: 'Pode aparecer como arma aleatória na masmorra.',
  randomArmor: 'Pode aparecer como armadura aleatória na masmorra.',
  rooms: 'Salas',
  source: 'Armadura original',
  madeCell: 'força {str}, absorve {blocks}',
  weaponShort: 'Uma arma que exige mais força do que você tem acerta menos e ataca mais devagar.',
  weaponSpare:
    'A força excedente soma dano aleatório aos golpes corpo a corpo. A caçadora recebe esse bônus nos arremessos, e não nos golpes corpo a corpo.',
  thrownNeed:
    'No arremesso, o guerreiro precisa de {warrior} pontos de força a mais do que o indicado para ter precisão total. A caçadora precisa de {huntress} pontos a menos para a precisão e {speed} a menos para a velocidade.',
  adjacent: 'Arremessar em um inimigo vizinho tem {factor} da precisão normal.',
  thrownLoss:
    'Uma arma de arremesso que acerta é consumida. A que erra cai no chão e pode ser recolhida. O bumerangue volta nos dois casos.',
  upgradeWeapon:
    'Cada aprimoramento de uma arma corpo a corpo reduz em um ponto o requisito de força e aumenta o dano. Uma arma degradada exige mais força e causa menos dano.',
  upgradeArmorText:
    'Cada aprimoramento de uma armadura reduz em um ponto o requisito de força e aumenta o dano que ela absorve.',
  wear: 'Só equipamentos aprimorados se desgastam. Itens de nível zero ou abaixo nunca quebram. Cada golpe que você acerta com uma arma aprimorada, e cada golpe que sofre usando uma armadura aprimorada, gasta um uso. Se você conhece o nível de um item, recebe um aviso quando ele está para quebrar e quando quebra; um item de nível desconhecido não dá aviso nenhum.',
  brokenEffect:
    'Um item quebrado luta como um de nível zero. O requisito de força não muda, e ele é vendido pela metade do preço.',
  identifyWeapon:
    'O nível de uma arma não identificada é revelado depois de {hits} golpes acertados.',
  identifyArmor:
    'O nível de uma armadura não identificada é revelado depois de {hits} golpes sofridos enquanto você a usa.',
  cursed:
    'Um item amaldiçoado não pode ser tirado e, depois que você sabe da maldição, é vendido pela metade do preço.',
  enchantedPrice:
    'Uma arma encantada ou uma armadura com glifo é vendida por {factor} do preço indicado.',
  shopRule:
    'Os preços de venda são para um item sem maldição. Quanto mais fundo o andar, mais as lojas cobram.',
  stone:
    'A {stone} balanceia uma arma de um jeito ou de outro: para velocidade, os ataques levam {time} do tempo normal; para precisão, a precisão passa a ser {accuracy}.',
  rogueSpare:
    'Para o ladino, cada ponto de força excedente ajuda na esquiva tanto quanto subir de nível {levels} vez.',
  armorShort:
    'Uma armadura que exige mais força do que você tem piora a esquiva e reduz a velocidade de movimento.',
  classMade:
    'A armadura de classe é feita ao usar o {kit}, deixado pelo {king}, em qualquer armadura. Ela mantém o requisito de força, o dano absorvido e o glifo dessa armadura como estão naquele momento.',
  classFixed:
    'Depois disso, não pode ser aprimorada, nunca se desgasta e não tem preço de venda. Só a classe correspondente pode usá-la.',
  incendiaryFire: 'Começa um incêndio se a célula puder queimar.',
  bleedingFromDamage: 'A intensidade é igual ao dano do golpe.',
  thrownHeld:
    'Só a caçadora e o ladino podem empunhar armas de arremesso. No ataque corpo a corpo, cada golpe acertado gasta uma unidade, exceto com o bumerangue.',
  foundWeapon:
    'Uma arma corpo a corpo gerada ao acaso já pode vir aprimorada ou degradada; a degradada é amaldiçoada. Cerca de {special} são encantadas. De dois candidatos aleatórios, o jogo fica com aquele cujo requisito de força está mais perto da força que você deveria ter a essa altura.',
  foundArmor:
    'Uma armadura gerada ao acaso já pode vir aprimorada ou degradada; a degradada é amaldiçoada. {special} delas têm um glifo. De dois candidatos aleatórios, o jogo fica com aquele cujo requisito de força está mais perto da força que você deveria ter a essa altura.',
  ratKing:
    'Exceção: os baús do {king} degradam ainda mais as armas e armaduras, sem acrescentar maldição. Elas podem chegar ao nível {lowest} e não são necessariamente amaldiçoadas. As armas de arremesso dali vêm uma de cada vez.',
  statueWeapon:
    'A arma deixada pela {statue} é sempre encantada, nunca amaldiçoada e nunca degradada.',
  equipSpeed:
    'Trocar de armadura demora mais quando seu movimento está lento, por exemplo por causa de uma armadura pesada demais.',
  equipTime: 'Turnos para colocar um item: {one}. Para trocar o item em uso por ele: {swap}.',
  beforePick:
    'Chance de cada nível para um candidato aleatório. Ficar com um de dois muda um pouco as chances reais.',
  repair:
    'Qualquer aprimoramento restaura toda a durabilidade. Em um item quebrado, o {upgrade} só conserta e não soma nível.',
  repairEnchant:
    'O {enchant} também conserta, mas troca o encantamento ou o glifo por um diferente.',
  repairStone:
    'A {stone} também conserta uma arma, mas você precisa escolher um balanceamento que ela ainda não tenha.',
  repairTempering: 'A {tempering} recupera um uso a cada golpe acertado.',
  repairAuto:
    'A {autoRepair} recupera um uso a cada golpe que você sofre, por {gold} de ouro; quanto mais pesada a armadura, mais caro. Sem ouro suficiente, nada é consertado.',
  beyondHits:
    'Acima de {top}, cada nível tira mais {step} golpes, até ficar em {floor} a partir do nível {level}.',
  reforge:
    'A {sword} de nível um ou maior pode ser reforjada: ela é consumida e outra arma corpo a corpo ganha um nível, mantendo o encantamento.',
  smith:
    'Depois que você conclui a missão dele, o {smith} reforja dois itens do mesmo tipo em um só, uma única vez. Ambos precisam estar identificados, sem maldição e não degradados. O de nível mais alto ganha um nível e o outro desaparece. Como em qualquer aprimoramento, o encantamento ou o glifo pode se perder.',
  classWorn:
    'A habilidade só funciona enquanto a armadura está em uso. O dano que ela absorve foi fixado quando ela foi feita.',
  classNpc:
    'As habilidades também atingem criaturas que não são inimigas. Um {shopkeeper} atingido assim foge, e todas as mercadorias à venda somem.',
  healthCost:
    'Usar a habilidade custa um terço da vida atual e exige pelo menos {minimum} de vida.',
  warriorArmor:
    'Salto heroico: salta até uma célula escolhida. Todas as criaturas ao lado do ponto de queda ficam com o efeito {paralysis} por {turns} turnos. Um {berserker} que fica com {share}% da vida máxima ou menos recebe o efeito {fury}.',
  mageArmor:
    'Terra derretida: todas as criaturas à vista ficam com o efeito {burning}, além do efeito {roots} por {turns} turnos.',
  rogueArmor:
    'Bomba de fumaça: salta até uma célula livre à vista. Todas as criaturas que você podia ver ficam com o efeito {blindness} por {turns} turnos, e os inimigos perdem seu rastro.',
  huntressArmor:
    'Lâminas espectrais: ataca todas as criaturas à vista com a arma na mão, no tempo de um ataque.',
  onEmptyCell: 'Arremesso em célula vazia',
  lasts: '{status}: {turns} turnos',
  bleeds: '{status}, com intensidade inicial igual ao dano causado',
  furyCondition: 'Só para o Berserker, quando o salto deixa a vida baixa o bastante.',
  starts: 'Item inicial de',
  labelled: '{label}: {value}',
  rulesTitle: 'Regras gerais',
  seeNotes: '{line} (veja Regras gerais)',
  soldSometimes: 'Loja do andar {depth}: {price} de ouro, com {chance} de chance de estar à venda',
  beyondTable:
    'As tabelas param em {top}. Cada nível acima muda os valores tanto quanto a diferença entre as duas últimas linhas.',
  losesEnchantment:
    'Aprimorar uma arma encantada pode remover o encantamento; quanto maior o nível, mais provável. Chances: {page}.',
  losesGlyph:
    'Aprimorar uma armadura com glifo pode remover o glifo; quanto maior o nível, mais provável. Chances: {page}.',
} satisfies WikiTranslation<typeof en>;
