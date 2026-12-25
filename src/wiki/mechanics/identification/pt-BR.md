<!-- en: fc420acaa43c -->
## O que não se sabe no começo {#unknown}

Nesta página, identificar uma poção ou um pergaminho significa descobrir de que tipo é. Uma varinha, um anel, uma arma ou uma armadura só conta como identificado quando também se conhecem o nível e a maldição.

Cada nova partida embaralha as aparências: cores das poções, runas dos pergaminhos, madeiras das varinhas e pedras dos anéis. Até identificar um tipo, você só vê a aparência. Quando você descobre o tipo de um item, passa a conhecer esse tipo em todo lugar.

- Poções e pergaminhos: de que tipo é.
- Varinhas e anéis: de que tipo é, mais o nível, a maldição e (nas varinhas) as cargas daquele item.
- Armas e armaduras: o nível e a maldição daquele item. Um encantamento ou glifo aparece no nome desde o começo.
- Sempre conhecidos: armas de arremesso, inclusive o {boomerang}, comida, sementes e chaves. A {magicMissile} é sempre reconhecida como esse tipo de varinha.

{table.start}

O último tipo desconhecido se identifica sozinho: depois de {potions.after} das {potions.kinds} poções, {scrolls.after} dos {scrolls.kinds} pergaminhos, {wands.after} das {wands.kinds} varinhas ou {rings.after} dos {rings.kinds} anéis.

## Poções {#potions}

Beber qualquer poção a identifica. Jogá-la só identifica algumas:

{table.throwing}

## Pergaminhos {#scrolls}

Ler um pergaminho o identifica, exceto o {mirrorImage} quando não há espaço para nenhuma imagem. Um pergaminho que pede para você escolher um item é identificado assim que você o lê. Se foi essa leitura que o identificou e você não escolher nada, o jogo pede confirmação: ou o pergaminho é consumido, ou você volta e escolhe. Se você já conhecia o tipo, cancelar devolve o pergaminho à mochila.

## Varinhas {#wands}

- Atirar pela primeira vez mostra de que tipo é.
- Atirar com uma varinha sem cargas também mostra o nível dela.
- Depois de atirar {wand.uses} vezes gastando carga, tudo sobre essa varinha fica conhecido.

## Anéis {#rings}

- Colocar um anel mostra se ele está amaldiçoado.
- Um ladino descobre o tipo na hora.
- Depois de {ring.turns} turnos de uso, tudo sobre esse anel fica conhecido.

## Armas e armaduras {#weapons-armor}

- Equipar mostra se o item está amaldiçoado.
- Uma arma mostra o nível depois de {weapon.hits} golpes que acertam.
- Uma armadura mostra o nível depois de {armor.hits} golpes físicos em você.

A contagem pertence ao item e é mantida quando você o tira.

## Outros meios {#other-ways}

- O {identifyScroll} revela tudo sobre um item.
- O {wellOfAwareness} funciona uma vez. Beber dele identifica tudo o que você está usando e mostra só as maldições do que você carrega. Jogar um item nele identifica esse item, em vez disso.
- O {upgradeScroll} mostra que o item não está amaldiçoado, mas não o nível. Em um item quebrado, ele só conserta e remove a maldição.
- Já vêm identificados: armas e armaduras vendidas em lojas, as recompensas das missões do {ghost}, do {wandmaker} e do {imp}, e a arma que uma {statue} deixa cair.

## Nível dos itens encontrados {#found-levels}

Um item gerado ao acaso pode ficar acima ou abaixo do nível normal. Em armas, armaduras e anéis, um nível abaixo de zero vindo desse sorteio traz uma maldição. Varinhas nunca ficam abaixo de zero. Armas e armaduras que estão na sala do {ratKing} podem ficar abaixo de zero sem maldição. Armas e armaduras que surgem como saque aleatório são criadas aos pares, e fica a que tem o requisito de força mais adequado; a tabela dá as chances para um item só. O {haggler} e o {thorns} nunca são gerados ao acaso: quem os deixa cair são o {thief}, o {bandit} e o {dm300}, e os restos de esqueleto de um herói anterior também podem conter um que esse herói usava, o qual está amaldiçoado. Eles são sempre +{ring.fixed} e ficam totalmente identificados quando você os pega.

{table.found}

## Itens amaldiçoados: como tirá-los {#cursed}

Uma arma, armadura ou anel amaldiçoado não pode ser tirado. Para se livrar dele:

- Leia um {removeCurse}. Ele age em tudo o que você está usando e nos itens da mochila, mas não nos itens dentro de outras bolsas.
- Aprimore o item: com o {upgradeScroll}, com a arma escolhida ao reforjar uma {shortSword}, com a varinha que sobra ao fundir duas ou com a varinha escolhida ao desencantar uma {magicMissile}.
- Use um {enchantScroll} em uma arma corpo a corpo, no {boomerang} ou em uma armadura.
- Beba do {wellOfHealth} ou volte à vida com um {ankh}: os dois libertam o que você está usando.

Sobre itens amaldiçoados:

- Você descobre a maldição quando coloca o item, ou antes, pela identificação.
- Depois que você sabe que está amaldiçoado, ele vale metade na venda. Não pode ser vendido enquanto estiver equipado. O {blacksmith} o recusa.
- Uma peça de equipamento deixada nos restos de esqueleto de um herói anterior está amaldiçoada, exceto armas de arremesso empunhadas na mão; o {boomerang} também fica amaldiçoado. O nível é desconhecido e é no máximo (andar − {bones.plus}) × {bones.times} ÷ {bones.per}, arredondado para baixo, mais {bones.plus}. Abrir restos que contêm um item amaldiçoado invoca um {wraith} naquela célula; se a célula estiver ocupada (por exemplo, se você estiver sobre ela), em vez disso você perde metade da vida atual, arredondada para baixo.
- O {imp} dá um anel que está aprimorado e amaldiçoado ao mesmo tempo.

## Nível negativo {#negative-level}

Maldição e nível negativo são coisas separadas: um item pode ter qualquer um sem o outro. Cada nível abaixo de zero desfaz um aprimoramento.

- Arma de categoria {weapon.tier}: dano mínimo −{weapon.min}, máximo −{weapon.max}, requisito de força +{weapon.str}.
- Armadura de categoria {armor.tier}: dano máximo absorvido −{armor.block}, nunca menos que nada, requisito de força +{armor.str}.
- Anel: o efeito é invertido. Um {accuracyRing} dois níveis abaixo de zero deixa {ring.accuracy} da sua precisão.
- Só itens aprimorados se desgastam, então estes nunca quebram.
