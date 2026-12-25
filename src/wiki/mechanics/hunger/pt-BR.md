<!-- en: 861ac6730dc1 -->
## Como a fome aumenta {#growth}

Todo herói tem um valor de fome. Ele começa em zero, sobe {gain} a cada {interval} turnos e diminui quando o herói come.

| Estágio | Fome | No turno | {rogue} |
|---|---|---|---|
| Faminto | {hungry} | {hungryAfter} | {rogue.hungry} |
| Morrendo de fome | {starving} | {starvingAfter} | {rogue.starving} |

Para o {rogue}, a fome só sobe a cada {rogue.interval} turnos. A tabela mostra o turno em que um herói novo chega a cada estágio. O primeiro aumento acontece no turno zero; a nova contagem, depois de comer até zerar a fome, demora no máximo um intervalo a mais. Enquanto o efeito {shadows} durar (parado na luz do {garden} sem inimigo à vista), o intervalo é de {shadows.interval} turnos em vez de {interval} ({rogue}: {shadows.rogue}).

## O que cada estágio faz {#stages}

**Faminto**: uma mensagem e um ícone, nada mais.

**Morrendo de fome**:

- A cada {interval} turnos ({rogue}: {rogue.interval}), há {starve.chance} de chance de perder {starve.damage} de vida, o que também interrompe o que você está fazendo. É possível morrer de fome. A única exceção: a fome não fere enquanto o efeito {paralysis} durar e você tiver só um ponto de vida. Em média, perde-se um ponto de vida a cada {starve.average} turnos, aproximadamente (mais devagar para o {rogue}).
- A vida deixa de se regenerar, e descansar até se curar é interrompido.
- Os bônus de esquiva e velocidade do {freerunner} são perdidos.

## Regeneração {#regeneration}

Enquanto não estiver morrendo de fome e a vida não estiver cheia, você recupera um ponto de vida a cada {regen.interval} turnos. O {ringMending} encurta o intervalo; um com nível negativo o alonga:

| Nível do anel | Turnos por ponto de vida |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Quanto cada comida alimenta {#food}

Comer leva {eat.turns} turnos. A tabela mostra quanto o valor de fome diminui. Ele não passa abaixo de zero; o resto é desperdiçado. Por exemplo, comer {ration.name} com a fome em {meal.before} deixa {meal.after}.

| Comida | Redução da fome |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: {mystery.side} de chance de algo ruim acontecer (um destes efeitos: {burning}, {roots}, {poison} ou {slowName}). Assar ou congelar a carne elimina esse risco.
- {carpaccio.name}: {carpaccio.side} de chance de algo bom acontecer (o efeito {invisibility}, o efeito {barkskin}, a remoção de efeitos ruins ou cura).
- O {warrior} recupera até {warrior.heal} de vida a cada refeição. O {mage} recarrega varinhas ao comer.

## Outras mudanças na fome {#other-changes}

- Beber de um poço de saúde: a fome cai a zero.
- Voltar à vida com o {ankh}: a fome recomeça do zero, não importa o que matou você.
- Um {warlock} que ganha experiência (ao matar ou com uma poção de experiência): a fome diminui em {warlock.energy} e a vida é recuperada (até {warlock.heal} no andar {warlock.depth}, mais em andares mais fundos).
- Subir ou descer escadas: a fome sobe {stairs}.
- Minerar ouro escuro com a {pickaxe}: sobe {pickaxeCost}.
- A {metabolism} curando você pelo glifo: sobe {metabolismCost}.

Os três últimos não somam nada depois que você já está morrendo de fome, e o glifo então não cura.

## {ringSatiety} {#ring-of-satiety}

Cada aumento é de {gain} menos o nível do anel, e dois anéis se somam. Por exemplo, um anel +{satiety.example} faz cada aumento ser de {satiety.exampleGain}. Um anel com nível negativo faz a fome vir mais depressa. Níveis maiores seguem a mesma regra. A tabela vale para heróis que não são o {rogue}.

| Nível do anel | Aumento por vez | Faminto no turno | Morrendo de fome no turno |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## De onde vem a comida {#food-sources}

- Todo herói começa com uma {ration.name}.
- Cada andar recebe uma comida quando é gerado ({floor.ration} {ration.name}, {floor.pasty} {pasty.name}), exceto estes andares: {floors.none}.
- Depósitos e salas de fosso podem ter mais comida.
- As lojas dos andares {shops.all} vendem {overpriced.name} ({shops.rations} em cada); todas as mercadorias estão na [página de andares](page:floors). {shopFloor21}
- Alguns monstros deixam cair comida: veja a [página de monstros](page:monsters).
- Com o desafio “{noFood}”, a comida que ficaria no chão vira ouro.
