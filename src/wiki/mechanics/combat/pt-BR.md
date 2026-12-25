<!-- en: 8a37b421b978 -->
## A ordem de um ataque {#attack-order}

Ataques corpo a corpo e arremessos seguem a mesma ordem:

- Sorteia-se se o ataque acerta. Um erro encerra o ataque.
- Sorteia-se a armadura do alvo: quanto ela absorve desta vez.
- Sorteia-se o dano do atacante e subtrai-se a parte absorvida, até zero no mínimo.
- Os efeitos extras do atacante: encantamento da arma, o dano de combo do {gladiator}, as cargas da varinha do {battlemageName} e assim por diante.
- Os efeitos do alvo: o dano extra do {assassinName} contra um monstro que não o notou; quando o herói é atingido, o {ringThorns}, a {earthroot} e o glifo da armadura.
- A resistência ou imunidade a essa fonte reduz o dano, e então se perde vida.

Varinhas não dependem de sorteio para acertar, e a armadura não reduz o dano delas.

## Acerto ou erro {#hit-chance}

Cada lado sorteia um número entre zero e a própria precisão (ou esquiva). O ataque acerta se o número do atacante não for menor que o do defensor.

| Esquiva em relação à precisão | Ataque normal | Ataque mágico |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

A fórmula, com precisão A e esquiva D:

- Quando A é pelo menos D, a chance de acertar é 1 − D ÷ (2 × A). Por exemplo, precisão {ex.hit.attack} contra esquiva {ex.hit.defense} acerta com {ex.hit.chance}.
- Quando A é menor que D, a chance de acertar é A ÷ (2 × D). Por exemplo, precisão {ex.hit.attack} contra esquiva {ex.miss.defense} dá {ex.miss.chance}; como ataque mágico, {ex.miss.magic}.

Nos ataques mágicos dos monstros, o número do atacante é multiplicado assim: {magicFactor}. São eles o olhar do {eye} (também quando vizinho) e, à distância, o raio do {shaman}, o raio das sombras do {warlock} e o ataque do {burningFist} (estes três atacam normalmente quando estão ao lado do alvo). A armadura não reduz ataques mágicos, e o {ringThorns}, a {earthroot} e os glifos de armadura não agem contra eles.

As chances de acertar cada monstro e de ser atingido por ele estão na [página de monstros](page:monsters).

## Ataques surpresa {#surprise}

Se um monstro não tinha notado você no último turno dele, a esquiva dele conta como zero e você sempre acerta. Isso vale para monstros dormindo, monstros que não podiam ver você por causa de uma porta ou de um canto, e ataques feitos enquanto o efeito {invisibility} dura. Ser atingido não faz o monstro notar você na hora: antes ele precisa ter o turno dele. Um monstro com o efeito {paralysis} ou {frost} também tem esquiva zero. O {mimic} e o {wraith} notam você assim que aparecem.

O {assassinName} causa dano extra a um monstro que não o notou. Dano aqui significa o que sobra depois da armadura e dos efeitos extras do atacante. O extra é um número de um até um a menos que esse dano, por exemplo {assassin.extra} sobre {assassin.damage} de dano; com um dano muito pequeno, é {assassin.small}, também quando a armadura absorveu tudo. Não sofrem esse dano extra: {exempt}.

O próprio {yog} sempre conta como se não tivesse notado você: todo ataque contra ele acerta.

## Sua precisão e sua esquiva {#accuracy-evasion}

Um herói de nível um tem {hero.accuracy} de precisão e {hero.evasion} de esquiva, e ganha {level.accuracy} e {level.evasion} a cada nível. Por exemplo, a precisão no nível {ex.level} é {ex.levelAccuracy}.

Primeiro some: um {rogue} que usa armadura e tem força excedente ganha {rogueEvasion} de esquiva por ponto extra. Depois multiplique pelos fatores a seguir e arredonde para baixo:

- Cada nível do {ringAccuracy}: precisão {ring.accuracy}. Cada nível do {ringEvasion}: esquiva {ring.evasion}. Os níveis se multiplicam entre si; por exemplo, um anel da precisão +{ex.ringLevel} é {ex.ringTwice}.
- A precisão própria de cada arma está na [página de armas](page:weapons). Em uma arma balanceada para precisão com a {weightstone}, a precisão é multiplicada mais uma vez: {imbue.accuracy}.
- Arremesso contra um inimigo vizinho: precisão {adjacentThrow}.
- Quando o {warrior} arremessa, o requisito de força conta como {warrior.throw} a mais para a precisão. Quando a {huntress} arremessa, conta como {huntress.throw} a menos para a precisão e a velocidade.
- Enquanto o efeito {paralysis} durar: esquiva {paralysed}.
- Um {freerunnerName} que não está morrendo de fome, tem força suficiente para a armadura usada e está no meio de uma ação, como se mover: esquiva {freerunner.evasion}.

Exemplos resolvidos:

- Um herói de nível {ex.level} com um anel da precisão +{ex.ringLevel} tem precisão {ex.ringAccuracy}.
- Um {rogue} de nível um, com {ex.rogueSpare} de força excedente na armadura e um anel da evasão de nível um, tem esquiva {ex.rogueEvasion}.

## Armadura {#armor}

Cada vez que você é atingido, a armadura absorve um número inteiro de zero até o valor de armadura, todos com a mesma chance. Valor de armadura = categoria × ({armor.tier} + nível de aprimoramento, mais {armor.glyph} se houver glifo). Por exemplo, {plate} +{ex.plate.level} com glifo, de categoria {ex.plate.tier}, tem valor de armadura {ex.plate.value}. Uma armadura quebrada conta como não aprimorada. O efeito {barkskin} soma ao valor de armadura.

A armadura dos monstros é sorteada do mesmo jeito. Os arremessos da {sniper} ignoram a armadura do alvo.

A armadura não absorve dano que não vem de um golpe: gases, fogo, envenenamento, fome e afins. Três exceções também usam o valor de armadura:

- A armadilha agarradora: a intensidade do sangramento é reduzida por um número de zero até a metade do valor de armadura.
- A explosão de uma {bomb}: o dano é reduzido por um número de zero até o valor de armadura, sem incluir o próprio valor.
- A explosão de um {skeleton} ao morrer: o dano é reduzido por um número de zero até a metade do valor de armadura.

## O seu dano {#damage}

- Desarmado: sempre {unarmed.weak} enquanto a força for no máximo {unarmed.threshold}; com {unarmed.strength} de força, é {unarmed.strong}.
- Com uma arma: entre o mínimo e o máximo da arma, com os valores do meio mais frequentes que os das pontas. Veja a [página de armas](page:weapons).
- Com mais força do que a arma exige, soma-se um número de zero até a força excedente. A {huntress} só ganha isso ao arremessar; as outras classes, só no corpo a corpo.
- Com o efeito {fury}, o dano sorteado é {fury.factor} (arredondado para baixo), e a armadura é subtraída depois. Por exemplo, um sorteio de {ex.rolled} contra {ex.blocked} absorvidos causa {ex.plain} normalmente e {ex.furious} com o efeito. Um {berserkerName} entra nesse estado depois de perder vida por qualquer motivo e ficar com {fury.health} da vida máxima ou menos; o estado acaba quando a vida volta a ficar acima disso.
- Um {battlemageName} que acerta com uma varinha soma as cargas atuais dela. Quando o golpe causa dano e a varinha não está cheia, uma carga é recuperada antes; uma varinha cheia, em vez disso, perde durabilidade extra. Por exemplo, uma {missileWand} cheia, com {mage.charges} cargas, soma {mage.extra}.
- Um {gladiator} que acerta repetidamente com uma arma corpo a corpo causa dano extra: veja a tabela de combos abaixo.

### Tabela de combos {#combo}

Um {gladiator} que acerta repetidamente com uma arma corpo a corpo ganha dano extra a partir do golpe {combo.from}. Se o tempo até o próximo golpe passar dos turnos da tabela, a contagem recomeça.

| Golpe | Dano extra | Máximo de turnos até o próximo |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Cada golpe depois disso soma mais {combo.step} e permite {combo.shrink} turnos a menos. Por exemplo, {ex.combo.damage} de dano no golpe {combo.last} soma {ex.combo.extra}. Com um golpe por turno, o combo termina no golpe {combo.last}; armas que levam mais de {combo.window1} turnos por golpe não conseguem formar combo.

## Força insuficiente {#low-strength}

Conte quantos pontos o requisito de um item está acima da sua força; cada ponto se multiplica sobre o anterior. Arma e armadura são contadas separadamente.

| Pontos faltando | Arma: precisão que resta | Arma: tempo de ataque |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Pontos faltando | Armadura: esquiva que resta | Armadura: tempo de caminhada |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Por exemplo, um herói de nível um a quem faltam dois pontos tem precisão {ex.shortAccuracy}. A força insuficiente não reduz o dano da arma nem o valor de armadura.

## Velocidade de ataque {#attack-speed}

Um ataque leva o tempo próprio da arma (um turno desarmado; veja a [página de armas](page:weapons)), multiplicado por:

- A penalidade de força acima.
- Uma arma balanceada para velocidade: {imbue.speed}.
- Para um {berserkerName} com pelo menos {berserker.from} criaturas nas oito células ao redor, cada uma delas tira {berserker.share} do tempo de ataque corpo a corpo, seja aliada ou inimiga. Com duas, o tempo é {berserker.two}; com as oito células ocupadas, {berserker.eight}.
- Cada nível do {ringHaste} multiplica a velocidade de tudo o que você faz: {ring.haste}.
- Enquanto o efeito {slowName} durar, o tempo é multiplicado por (1 + turnos restantes ÷ {slow.divisor}): {slow.factor} com {slow.turns} turnos restantes, {slow.halfFactor} com {slow.half}.
- Um arremesso que acerta, feito por uma {sniper} ou um {battlemageName}, marca o alvo; o próximo arremesso contra ele leva {sniperMark} do tempo. A marca dura só {markLasts} do tempo de ataque normal da arma, então arremesse de novo logo em seguida.

Por exemplo, uma {spear} leva {ex.spear.fit} turnos por golpe com força suficiente e {ex.spear.short} se faltar um ponto.

O efeito {crippleName} só afeta a caminhada (tempo {cripple}), não o ataque. Um {freerunnerName} que não está morrendo de fome e tem força suficiente para a armadura usada corre com velocidade {freerunner.speed}.
