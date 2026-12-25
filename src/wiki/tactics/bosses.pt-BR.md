<!-- en: 32f80fce0698 -->
## O que funciona nos chefes {#what-works}

A tabela compara apenas paralisia, terror, acalento, envenenamento, fogo e gás tóxico; o que uma linha não menciona funciona.

{table.works}

O terror impede o {actors.mobs.Goo}, o {actors.mobs.Tengu} e o {actors.mobs.King} de atacar por um tempo: é uma chance de beber uma poção. O acalento ajuda pouco: com você ao lado, eles logo acordam.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- Assim que ele se move, a escada para subir fica inundada até ele morrer. Na água, ele recupera {goo.heal} de vida por turno.
- Fase: antes de atacar, ele pode carregar o ataque por {goo.pumpTurns} turnos (“!!!”); o ataque carregado alcança {goo.reach} células.
- Os golpes dele podem cobrir você de [muco cáustico](entry:actors.buffs.Ooze).

{advice}

- Enquanto ele dorme, arremesse primeiro de longe: [ele não pode se esquivar antes de notar você](page:mechanics/combat#surprise). A não ser que você use um {items.rings.RingOfShadows}, esteja levitando ou invisível, chegar perto sempre o acorda.
- Ao ver “!!!”, fique a pelo menos {goo.away} células de distância dele: [no momento em que ele precisa dar um passo, a carga se perde](entry:actors.mobs.Goo). Se não der para chegar tão longe, fique e continue batendo.
- Atraia-o para o chão seco: [a água o cura](entry:actors.mobs.Goo).
- O muco não sai sozinho: entre na água para [lavá-lo](entry:actors.buffs.Ooze) e depois atraia o chefe para fora dela de novo.
- A {items.potions.PotionOfLiquidFlame} funciona: [ele não é imune ao fogo](entry:actors.mobs.Goo), mas [a água apaga o fogo](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- Ele acerta de qualquer distância por uma linha reta desimpedida; quando vê você mas não consegue acertar, se teletransporta.
- Fase: a partir do ataque número {tengu.attacks}, se estiver ao seu lado, ele se teletransporta para longe em vez de atacar, e então recomeça a contagem. Cada teletransporte pode transformar partes do chão da arena em armadilhas de dardo venenoso visíveis. As células junto às paredes nunca mudam.
- A porta da arena está trancada; a {items.keys.IronKey} está em um baú na sala de fora.

{advice}

- Pegue a chave primeiro: [o baú dela está na sala de fora](entry:items.keys.IronKey).
- Não dê voltas por causa das armadilhas: [as novas são visíveis](entry:actors.mobs.Tengu), e quando você toca em uma célula distante o herói as contorna; cada passo a mais é mais um golpe em você.
- Se você só tem ataque corpo a corpo, chegue perto: [a distância não o impede de acertar você](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- Ele solta gás tóxico onde está a cada turno.
- Fase: só quando ele caminha caem pedras (elas podem paralisar quem estiver ao lado), e, se ele pisar em uma armadilha inativa, ele se conserta.
- A entrada se fecha atrás de você até ele morrer.

{advice}

- Fique ao lado dele e não recue: [ao seu lado, ele não caminha](entry:actors.mobs.DM300); afaste-se e ele vai atrás, derrubando pedras e se consertando.
- Leve algo para se curar e use ali mesmo, em vez de se afastar para se recuperar: [ele solta mais gás a cada turno](entry:actors.mobs.DM300).
- Use ataques à distância enquanto ele se aproxima e depois lute corpo a corpo. [A paralisia funciona](page:tactics/bosses#what-works): jogue a {items.potions.PotionOfParalyticGas} de longe, use ataques à distância enquanto ele está preso e fique fora do gás.
- Não use terror nele: ele sai andando e, sobre uma armadilha inativa, [se conserta](entry:actors.mobs.DM300).
- Beber a {items.potions.PotionOfPurity} [protege você do gás tóxico e da paralisia](entry:actors.buffs.GasesImmunity) por {purity.turns} turnos, o que é bom para terminar a luta corpo a corpo.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- A armadura dele é pesada. Enquanto faltam servos, ele caminha até um pedestal para invocar mais servos ({actors.mobs.King.Undead}) em vez de atacar; os dois pedestais se alternam.
- Fase: quanto menor a vida dele, mais servos podem existir ao mesmo tempo ([tabela](entry:actors.mobs.King)).

{advice}

- Enquanto caminha até um pedestal, ele não ataca, então siga-o e bata nele: [quando faltam servos, ele vai invocar](entry:actors.mobs.King).
- Não elimine os servos primeiro: [ele apenas invoca mais](entry:actors.mobs.King).
- Use varinhas, se tiver: [a varinha não depende de sorteio para acertar e a armadura não a reduz](page:mechanics/combat#attack-order).
- Não deixe os servos cercarem você: os golpes deles podem [paralisar](entry:actors.mobs.King.Undead).
- Os servos sobrevivem a ele e continuam atacando: você pode simplesmente ir embora, pois matá-los [não dá experiência](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- Quando você sai da escada, ele aparece com dois punhos e a escada some. Ele não se move nem ataca.
- Fase: enquanto os punhos vivem, ele sofre muito menos dano ([proporções](entry:actors.mobs.Yog)). Matá-lo mata os punhos.
- Um golpe corpo a corpo ou de arma de arremesso nele faz surgir uma {actors.mobs.Yog.Larva} ao lado dele.
- O {actors.mobs.Yog.RottingFist} se cura na água; o {actors.mobs.Yog.BurningFist} ataca à distância e põe fogo ao redor.

{advice}

- Mate os punhos antes do corpo: [bater no corpo enquanto eles vivem é quase todo desperdício](entry:actors.mobs.Yog).
- Use varinhas no corpo: [só golpes corpo a corpo e de arremesso fazem surgir larvas](entry:actors.mobs.Yog.Larva).
- Atraia o {actors.mobs.Yog.RottingFist} para o chão seco: [a água o cura](entry:actors.mobs.Yog.RottingFist).
- Com varinha ou arremessos, enfrente o {actors.mobs.Yog.BurningFist} à distância: [o ataque à distância dele leva o dobro do tempo](entry:actors.mobs.Yog.BurningFist). Chegar perto só compensa com uma armadura muito pesada.
- A água não ajuda enquanto você está ao lado dele, pois ele reacende o chão a cada turno: afaste-se e então [entre na água](entry:actors.buffs.Burning).
- Não saia para a tela de título no meio da luta para recarregar: [um erro mantido do original deixa o corpo mais resistente](entry:actors.mobs.Yog). Se precisar parar, feche a página inteira e abra-a de novo.
