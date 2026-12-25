<!-- en: f7bc77697729 -->
## Surpresa e portas {#surprise}

{rules}

- Um monstro que não notou você não se esquiva: seu ataque sempre acerta ([surpresa](page:mechanics/combat#surprise)). Monstros dormindo também não se esquivam.
- Uma porta fechada bloqueia a visão.

{advice}

- Quando um monstro seguir você, espere bem ao lado da porta fechada: ao passar por ela, ele ainda não viu você, então o seu golpe [não tem como errar](page:mechanics/combat#surprise). Os rápidos ({actors.mobs.Crab}, {actors.mobs.Bat}) podem ver você primeiro.
- Arremesse algo de longe em um monstro dormindo: [um monstro desatento não se esquiva](page:mechanics/combat#surprise). A não ser que você use um {items.rings.RingOfShadows}, esteja levitando ou invisível, chegar perto o acorda com certeza; acordar custa um turno a ele, então você ainda ataca primeiro, mas ele pode se esquivar.

## Procurar {#searching}

{rules}

- Portas escondidas e armadilhas ocultas são invisíveis até serem encontradas. Procurar sempre encontra as que estão ao seu lado; passar caminhando depende de sorte ([notar coisas escondidas](page:mechanics/levelling#noticing)).

{advice}

- Em um beco sem saída ou ao longo de uma parede comprida, procure: [uma porta escondida ao seu lado é sempre encontrada](page:mechanics/levelling#noticing).

## Descanso {#resting}

{rules}

- Você recupera um ponto de vida a cada {regen} turnos, [mas não enquanto estiver morrendo de fome](page:mechanics/hunger#regeneration).
- O descanso dura até a vida ficar cheia; um novo inimigo, dano ou a fome extrema o interrompem.
- Os monstros mortos são [substituídos aos poucos](page:floors).

{advice}

- Depois de uma luta, se você não estiver morrendo de fome, descanse antes de abrir a próxima porta: [a vida volta com o tempo](page:mechanics/hunger#regeneration).
- Não descanse mais do que o necessário: o tempo passa, [a fome aumenta](page:mechanics/hunger#growth) e a comida é limitada.
- Uma {items.food.Food} dura cerca de {food.turns} turnos, o suficiente para [recuperar](page:mechanics/hunger#regeneration) só {food.heal} de vida: para uma perda grande, use cura.

## Comida {#food}

{rules}

- A {items.food.Food} tira {food.energy} de fome. Com {hungry} começa o estágio Faminto; com {starving}, o estágio Morrendo de fome, em que você perde vida ([estágios](page:mechanics/hunger#stages)).
- Os andares de chefe, o andar da última loja e o último andar não recebem comida; todos os outros recebem uma ([de onde vem a comida](page:mechanics/hunger#food-sources)).

{advice}

- Coma quando estiver com fome, não antes: [a fome não passa abaixo de zero](page:mechanics/hunger#food), então comer cedo desperdiça uma parte.
- Coma antes de começar a morrer de fome: um herói nesse estado [não se regenera e perde vida](page:mechanics/hunger#stages).
- Não fique indo e voltando entre andares: [cada passagem por uma escada aumenta a fome](page:mechanics/hunger#other-changes).

## Testar uma poção desconhecida {#testing-potions}

{rules}

- A {items.potions.PotionOfToxicGas}, a {items.potions.PotionOfLiquidFlame} e a {items.potions.PotionOfParalyticGas} ferem ou prendem quem bebe. Depois que são conhecidas, o jogo pergunta antes de você beber uma.
- Algumas são identificadas ao serem jogadas ([como as poções são identificadas](page:mechanics/identification#potions)).
- O gás tóxico causa [mais dano nos andares mais fundos](page:floors).

{advice}

- Leia os pergaminhos que pretende ler antes de testar poções: a {items.potions.PotionOfLiquidFlame} [pode queimar pergaminhos da mochila](entry:actors.buffs.Burning).
- Beba sem monstros por perto, dentro da água ou bem ao lado dela: [a água apaga o fogo](entry:actors.buffs.Burning).
- Uma porta por perto também ajuda: se for gás tóxico, saia; uma porta fechada [segura o gás](page:floors). Se não der para ter as duas, escolha a água.
- Enquanto a paralisia durar, você não pode se mover e [se esquiva pior](page:mechanics/combat#accuracy-evasion).
- Não teste poções nem pergaminhos na frente do {actors.mobs.npcs.Shopkeeper}: [ele vai embora com as mercadorias](entry:actors.mobs.npcs.Shopkeeper).
- Beba a {items.potions.PotionOfStrength} assim que a reconhecer: [a força é permanente](entry:items.potions.PotionOfStrength).
- Teste as poções cedo: [o gás tóxico fere mais quanto mais fundo você está](page:floors).
- Jogar é mais seguro, mas [só alguns tipos são identificados assim](page:mechanics/identification#potions), e uma {items.potions.PotionOfStrength} jogada se perde.

## Ler um pergaminho desconhecido {#testing-scrolls}

{rules}

- Ler um pergaminho o identifica. Os pergaminhos que agem sobre um item deixam você escolher um que está usando ou carregando ([como os pergaminhos são identificados](page:mechanics/identification#scrolls)).
- O {items.scrolls.ScrollOfChallenge} atrai até você todos os monstros do andar; o {items.scrolls.ScrollOfTeleportation} manda você para outro lugar do andar.
- Não é possível ler com [cegueira](entry:actors.buffs.Blindness).

{advice}

- Ao ler, tenha consigo equipamento não identificado, ou que você quer aprimorar: [um pergaminho que pede um item](page:mechanics/identification#scrolls) só é útil com um.
- Elimine antes os monstros próximos: o {items.scrolls.ScrollOfChallenge} [chama o andar inteiro](entry:items.scrolls.ScrollOfChallenge).

## Equipamento amaldiçoado {#curses}

{rules}

- Armas, armaduras e anéis amaldiçoados [não podem ser tirados](page:mechanics/identification#cursed). Parte do equipamento gerado ao acaso está amaldiçoada ([nível dos itens encontrados](page:mechanics/identification#found-levels)).

{advice}

- Se não houver pressa, não use equipamento não identificado: [uma maldição descoberta ao usar o item o prende em você](page:mechanics/identification#cursed).
- Se um item amaldiçoado prender você, use primeiro o {items.scrolls.ScrollOfRemoveCurse}. O {items.scrolls.ScrollOfUpgrade} [também liberta](page:mechanics/identification#cursed), mas há poucos: só vale a pena em equipamento que você pretende manter.

## Chaves e salas especiais {#rooms}

{rules}

- A {items.keys.IronKey} de uma sala trancada é gerada no mesmo andar.
- Um andar com uma destas salas: {rooms.STORAGE}, {rooms.TRAPS} ou {rooms.POOL}, também recebe a poção correspondente: {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation} ou {items.potions.PotionOfInvisibility}.

{advice}

- Diante de uma porta trancada, procure a chave neste andar: [ela está aqui](entry:items.keys.IronKey).
- Em um andar com uma dessas três salas, não descarte nem beba às pressas as poções desconhecidas achadas ali: [a que você precisa para a sala está entre elas](entry:items.potions.PotionOfLiquidFlame).
- Não enfrente a {actors.mobs.Piranha} da porta: a primeira célula lá dentro é água, e ela pode morder você ali. Descarte algo na porta para ela ficar aberta, recue uma célula e arremesse: [ela não pode sair da água](entry:actors.mobs.Piranha).

## Onde gastar pergaminhos de aprimoramento {#upgrading}

{rules}

- Não é fixo quantos {items.scrolls.ScrollOfUpgrade} a primeira região dá ([quantos aparecem](entry:items.scrolls.ScrollOfUpgrade)).
- Aprimorar reduz a força que uma arma ou armadura pede; quanto maior a categoria de uma arma, mais dano máximo cada nível soma ([aprimoramento](page:mechanics/levelling#upgrading)).
- Equipamento aprimorado [se desgasta](page:mechanics/levelling#durability); outro aprimoramento o conserta.
- A partir de +{enchant.lose}, aprimorar uma arma encantada ou uma armadura com glifo [pode remover a magia](page:mechanics/levelling#enchantment-loss).

{advice}

- Ponha os pergaminhos no equipamento de categoria alta que você pretende manter: [cada nível dá mais a ele](page:mechanics/levelling#upgrading). O preço: [quanto maior o nível, mais depressa ele se desgasta](page:mechanics/levelling#durability).
- Um equipamento para o qual você não tem força suficiente pode ser ajudado por aprimoramentos: [cada nível reduz o requisito](page:mechanics/levelling#upgrading).
- Se guardar um, use antes que o equipamento quebre: [um aprimoramento restaura a durabilidade](page:mechanics/levelling#durability), mas em equipamento quebrado ele só conserta e [não soma nível](entry:items.scrolls.ScrollOfUpgrade).
- Outros caminhos: reforjar com uma {items.weapon.melee.ShortSword} aprimorada, fundir [varinhas](page:wands) e a [reforja](entry:actors.mobs.npcs.Blacksmith) do {actors.mobs.npcs.Blacksmith} (guarde dois do mesmo tipo).

## Tumbas, restos, baús e estátuas {#dangers}

{rules}

- Abrir uma tumba invoca um {actors.mobs.Wraith} em cada célula livre acima, abaixo e ao lado de você; alguns baús são {actors.mobs.Mimic}.

{advice}

- Deixe as tumbas fechadas até uma varinha ter uma carga para cada {actors.mobs.Wraith} e abra-as onde poucas células ao seu redor estejam livres: [varinhas não dependem de sorteio para acertar](page:mechanics/combat#attack-order), e o corpo a corpo raramente acerta esses monstros.
- Antes de vasculhar restos de esqueleto, veja onde está a porta mais próxima: um item amaldiçoado lá dentro [invoca](page:mechanics/identification#cursed) um {actors.mobs.Wraith}. Saia, espere bem ao lado da porta, e o seu golpe quando ele entrar [não tem como errar](page:mechanics/combat#surprise).
- Com ferimentos, deixe os baús fechados: [um deles pode ser um mímico](entry:actors.mobs.Mimic).
- Deixe a {actors.mobs.Statue} em paz até ter preparo: [ela fica parada até sofrer dano](entry:actors.mobs.Statue), mas ler o {items.scrolls.ScrollOfTerror} ou o {items.scrolls.ScrollOfLullaby} com ela à vista também a faz se mover.
- Com ferimentos, fique longe do fogo da {rooms.ALTAR}: [ele atrai monstros](entry:rooms.ALTAR).

## Frasco de orvalho e volta aos andares de cima {#dew-vial}

{rules}

- Só um {items.DewVial} cheio é bebido automaticamente quando a sua vida acaba. Quanto mais cheio, mais cada porção cura.
- Com a vida cheia, uma {items.Dewdrop} por onde você passa vai para o frasco.
- Os andares que você deixa são salvos como estavam, com tudo o que há no chão.

{advice}

- Junte orvalho quando a vida estiver cheia e guarde sem beber um frasco quase cheio: [só um frasco cheio salva a sua vida](entry:items.DewVial).
- Deixe o que você não pode carregar ou usar ainda e volte para buscar: os andares ficam como você os deixou, mas as escadas [aumentam a fome](page:mechanics/hunger#other-changes).
