<!-- en: 861ac6730dc1 -->
## Comment la faim augmente {#growth}

Chaque héros a une valeur de faim. Elle part de zéro, monte de {gain} tous les {interval} tours et baisse quand le héros mange.

| Stade | Valeur | Au tour | {rogue} |
|---|---|---|---|
| Faim | {hungry} | {hungryAfter} | {rogue.hungry} |
| Affamé | {starving} | {starvingAfter} | {rogue.starving} |

Pour le {rogue}, elle ne monte que tous les {rogue.interval} tours. Le tableau indique le tour auquel un nouveau héros atteint chaque stade. La première hausse a lieu au tour zéro ; quand vous mangez jusqu'à retomber à zéro, le nouveau décompte prend au plus un intervalle de plus. Tant que vous avez l'effet {shadows} (debout dans la lumière du {garden} sans ennemi en vue), l'intervalle est de {shadows.interval} tours au lieu de {interval} ({rogue} : {shadows.rogue}).

## Les effets de chaque stade {#stages}

**Faim** : un message et une icône, rien d'autre.

**Affamé** :

- Tous les {interval} tours ({rogue} : {rogue.interval}), vous avez {starve.chance} de chances de perdre {starve.damage} PV, ce qui interrompt aussi votre action en cours. Vous pouvez mourir de faim. Seule exception : cela ne fait aucun mal tant que vous avez l'effet {paralysis} et qu'il ne vous reste qu'un PV. En moyenne, cela fait un PV tous les {starve.average} tours environ (plus lentement pour le {rogue}).
- La régénération de la santé cesse, et le repos jusqu'à la guérison s'arrête.
- Les bonus d'esquive et de vitesse du {freerunner} sont perdus.

## Régénération {#regeneration}

Tant que vous n'êtes pas affamé et que votre santé n'est pas pleine, vous regagnez un PV tous les {regen.interval} tours. L'{ringMending} raccourcit l'intervalle ; un anneau de niveau négatif l'allonge :

| Niveau de l'anneau | Tours par PV |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Ce que nourrit chaque aliment {#food}

Manger prend {eat.turns} tours. Le tableau indique de combien baisse la valeur de faim. Elle ne peut pas descendre sous zéro ; le reste est perdu. Par exemple, manger une {ration.name} à {meal.before} laisse {meal.after}.

| Aliment | Faim réduite |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name} : {mystery.side} de chances d'un mauvais effet ({burning}, {roots}, {poison} ou {slowName}). La cuire ou la congeler supprime ce risque.
- {carpaccio.name} : {carpaccio.side} de chances d'un bon effet ({invisibility}, {barkskin}, guérison des effets négatifs ou soins).
- Le {warrior} regagne jusqu'à {warrior.heal} PV à chaque repas. Le {mage} recharge ses baguettes en mangeant.

## Ce qui change aussi la faim {#other-changes}

- Boire à un puits de santé : la faim tombe à zéro.
- Revenir à la vie avec l'{ankh} : la faim repart de zéro, quelle que soit la cause de votre mort.
- Un {warlock} qui gagne de l'expérience (en tuant ou avec une potion d'expérience) : la faim baisse de {warlock.energy} et de la santé est rendue (jusqu'à {warlock.heal} PV à l'étage {warlock.depth}, davantage aux étages plus profonds).
- Prendre des escaliers qui montent ou descendent : la faim monte de {stairs}.
- Extraire du minerai d'or sombre avec une {pickaxe} : elle monte de {pickaxeCost}.
- Une {metabolism} qui vous soigne grâce à son glyphe : elle monte de {metabolismCost}.

Les trois derniers n'ajoutent plus rien une fois que vous êtes affamé, et le glyphe ne soigne pas à ce moment-là.

## {ringSatiety} {#ring-of-satiety}

Chaque hausse vaut {gain} moins le niveau de l'anneau, et deux anneaux s'additionnent. Par exemple, avec un anneau +{satiety.example}, chaque hausse vaut {satiety.exampleGain}. Un anneau de niveau négatif vous donne faim plus vite. Les niveaux supérieurs suivent la même règle. Le tableau concerne les héros autres que le {rogue}.

| Niveau de l'anneau | Hausse à chaque fois | Faim au tour | Affamé au tour |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## D'où vient la nourriture {#food-sources}

- Chaque héros commence avec une {ration.name}.
- Chaque étage reçoit un aliment lors de sa génération ({floor.ration} de chances pour : {ration.name}, {floor.pasty} pour : {pasty.name}), sauf ces étages : {floors.none}.
- Les réserves et les fosses peuvent contenir davantage de nourriture.
- Les boutiques des étages {shops.all} vendent la {overpriced.name} ({shops.rations} par boutique) ; toutes leurs marchandises figurent sur la [page des étages](page:floors). {shopFloor21}
- Certains monstres laissent tomber de la nourriture : voir la [page des monstres](page:monsters).
- Avec le défi « {noFood} », la nourriture qui se trouverait au sol se change en or.
