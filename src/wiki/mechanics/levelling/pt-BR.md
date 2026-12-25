<!-- en: 845a82434625 -->
## Experiência e níveis do herói {#hero-levels}

Passar do nível L para o seguinte exige {xp.base} + {xp.step} × L de experiência: {xp.first} no começo. A experiência que sobra passa adiante. Uma {experiencePotion} dá exatamente o que falta para o próximo nível. Voltar à vida com um {ankh} joga fora a experiência acumulada para o próximo nível. A tabela lista só alguns níveis; a fórmula vale para os demais.

{table.xp}

Cada nível dá +{gain.health} de vida máxima (e cura essa quantidade), +{gain.attack} de precisão e +{gain.defense} de esquiva. O herói começa com precisão {start.attack} e esquiva {start.defense}. Subir de nível não dá força.

A vida inicial depende da classe: veja [heróis](page:heroes#compare).

## Notar coisas escondidas {#noticing}

Enquanto caminha, o herói pode notar uma porta escondida ou uma armadilha por perto. A chance para cada célula escondida aumenta até o nível {awareness.last} e depois não muda mais. Procurar de propósito sempre encontra o que está escondido ao seu lado.

Carregar um jogo salvo calcula essa chance como se o herói fosse de nível {awareness.first}. Ela só é corrigida quando o herói depois sobe de nível e chega ao nível {awareness.last} ou a um menor, então do nível {awareness.last} em diante ela fica no valor inicial.

{table.awareness}

## Experiência dos monstros {#monster-experience}

Um monstro só dá experiência enquanto o nível do herói não passa do limite desse monstro. Você a recebe quer tenha matado o monstro, quer outra coisa o tenha matado. O saque aleatório continua enquanto o herói estiver no máximo {loot.margin} níveis acima desse limite e cessa acima disso; o nível comparado é o de depois de receber a experiência desse monstro.

{table.mobs}

O {mimic} fica mais forte quanto mais fundo for o andar e dá mais experiência:

{table.mimic}

Não dão experiência: {none}.

## Subclasses {#subclasses}

Ler o {tomeItem} dá uma subclasse; o {tengu} do andar {tome.depth} o deixa cair. Como obter o livro e o que faz cada uma das oito subclasses: veja [heróis](page:heroes#subclasses).

## Aprimoramento de itens {#upgrading}

O {upgradeScroll} funciona em armas, armaduras, varinhas e anéis. Não podem ser aprimorados: {notUpgradable}, e as armas de arremesso que não sejam o bumerangue. Um aprimoramento também remove a maldição, restaura a durabilidade e mostra que o item não está amaldiçoado. Ele não revela o nível de um item não identificado. Em um item quebrado, o pergaminho só conserta e remove a maldição, sem somar um nível.

{table.upgrade}

Outras formas de somar um nível:

- Depois da missão, o {blacksmith} reforja uma vez: entregue dois itens do mesmo tipo, ambos identificados, nenhum amaldiçoado nem abaixo do nível zero. O de nível maior recebe um aprimoramento e o outro é destruído.
- Uma {shortSword} aprimorada pode ser gasta em uma reforja: ela é consumida e outra arma corpo a corpo (que não seja o {boomerang}) recebe um aprimoramento. Isso leva {reforge.turns} turnos.
- Uma varinha pode ser fundida quando você carrega mais de uma do mesmo tipo. Não é preciso missão nem identificação. A varinha a partir da qual você faz a fusão desaparece; a que você escolhe fica, um nível acima da maior das duas. Isso leva {merge.turns} turnos. O nível do resultado só aparece se os dois níveis eram conhecidos.
- Uma {magicMissile} aprimorada pode ser desencantada: ela desaparece e outra varinha que você escolher recebe um aprimoramento. Isso leva {disenchant.turns} turnos.

## Perda de um encantamento {#enchantment-loss}

Aprimorar uma arma encantada ou uma armadura com glifo pode remover o encantamento ou o glifo. Para um nível L antes do aprimoramento, a chance é (L − {loss.one}) / L. Isso nunca acontece no nível {loss.one} ou abaixo dele. Níveis acima dos da tabela seguem a mesma regra. Reforjar com uma {shortSword} sempre mantém o encantamento; a reforja do {blacksmith} pode perdê-lo como qualquer outro aprimoramento. O {enchantScroll} só funciona em armas corpo a corpo, no {boomerang} e em armaduras: dá um novo encantamento ou glifo sem mudar o nível.

{table.loss}

## Durabilidade {#durability}

Só itens aprimorados se desgastam. Uma arma gasta um uso por golpe acertado, uma armadura por golpe recebido, uma varinha cada vez que atira e um anel por turno de uso. Depois que você conhece o nível de um item, recebe um aviso quando ele está para quebrar e quando quebra; um item de nível desconhecido não dá aviso nenhum. Até serem consertados, uma arma, armadura ou varinha quebrada tem o efeito de uma sem aprimoramentos, mas o requisito de força e o máximo de cargas da varinha continuam como aprimorados; um anel quebrado funciona como um anel de nível um. O {upgradeScroll} conserta qualquer um deles. O {enchantScroll} conserta armas corpo a corpo, o {boomerang} e armaduras. A {weightstone} conserta uma arma corpo a corpo ou o {boomerang}, e você precisa escolher um balanceamento diferente do atual. Cada nível a mais faz o item quebrar antes, com o mesmo número de usos a menos, até um mínimo atingido no nível +{durability.floor}. Usos até quebrar:

{table.durability}

## Maldições: como tirar equipamento amaldiçoado {#curses}

Uma arma, armadura ou anel amaldiçoado não pode ser tirado depois de equipado. Formas de remover a maldição:

- Leia um {removeCurse}. Ele age em tudo o que você está usando e nos itens da mochila, mas não nos itens dentro de outras bolsas.
- Aprimore o item. Todo aprimoramento remove a maldição dele: o {upgradeScroll}, uma reforja com {shortSword}, fundir varinhas ou desencantar uma {magicMissile}.
- Use um {enchantScroll} em uma arma corpo a corpo, no {boomerang} ou em uma armadura.
- Beba do {wellOfHealth} ou volte à vida com um {ankh}: os dois libertam tudo o que você está usando.
