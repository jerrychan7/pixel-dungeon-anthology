<!-- en: 861ac6730dc1 -->

## Cómo crece el hambre {#growth}

Cada héroe tiene un valor de hambre. Empieza en cero, sube {gain} cada {interval} turnos y baja cuando el héroe come.

| Fase | Valor | En el turno | {rogue} |
|---|---|---|---|
| Hambre | {hungry} | {hungryAfter} | {rogue.hungry} |
| Morirse de hambre | {starving} | {starvingAfter} | {rogue.starving} |

Para el {rogue} solo sube cada {rogue.interval} turnos. La tabla muestra el turno en el que un héroe nuevo llega a cada fase. La primera subida es en el turno cero; al volver a contar después de comer hasta dejar el valor en cero, se tarda como mucho un intervalo más. Mientras dura el efecto {shadows} (estar a la luz del {garden} sin ningún enemigo a la vista), el intervalo es de {shadows.interval} turnos en lugar de {interval} ({rogue}: {shadows.rogue}).

## Qué hace cada fase {#stages}

**Hambre**: un mensaje y un icono, nada más.

**Morirse de hambre**:

- Cada {interval} turnos ({rogue}: {rogue.interval}) hay una probabilidad del {starve.chance} de perder {starve.damage} de vida, lo que además interrumpe lo que estás haciendo. Puedes morir de hambre. La única excepción: no hace daño mientras dura el efecto {paralysis} y solo te queda un punto de vida. De media, es un punto de vida cada {starve.average} turnos, aproximadamente (más despacio en el caso del {rogue}).
- La vida deja de regenerarse, y el descanso hasta curarte se detiene.
- Se pierden las bonificaciones de evasión y velocidad del {freerunner}.

## Regeneración {#regeneration}

Si no te mueres de hambre y no tienes la vida completa, recuperas un punto de vida cada {regen.interval} turnos. El {ringMending} acorta el intervalo; uno de nivel negativo lo alarga:

| Nivel del anillo | Turnos por punto de vida |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Cuánto alimenta cada comida {#food}

Comer lleva {eat.turns} turnos. La tabla muestra cuánto baja el valor de hambre. No puede bajar de cero; el resto se desperdicia. Por ejemplo, comer una {ration.name} con un valor de {meal.before} lo deja en {meal.after}.

| Comida | Hambre que quita |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: probabilidad del {mystery.side} de que pase algo malo (uno de estos efectos: {burning}, {roots}, {poison} o {slowName}). Cocinarla o congelarla elimina ese riesgo.
- {carpaccio.name}: probabilidad del {carpaccio.side} de que pase algo bueno (el efecto {invisibility}, el efecto {barkskin}, eliminar un mal estado o curación).
- El {warrior} recupera hasta {warrior.heal} de vida con cada comida. El {mage} recarga las varitas al comer.

## Otras cosas que cambian el hambre {#other-changes}

- Beber de un pozo de vida: el hambre baja a cero.
- Volver a la vida con un {ankh}: el hambre empieza otra vez desde cero, sea cual sea la causa de la muerte.
- Un {warlock} que gana experiencia (al matar o con una poción de experiencia): el hambre baja {warlock.energy} y recupera vida (hasta {warlock.heal} en el piso {warlock.depth}, más en los pisos más profundos).
- Subir o bajar escaleras: el hambre sube {stairs}.
- Extraer oro oscuro con un {pickaxe}: sube {pickaxeCost}.
- Cuando la {metabolism} te cura con su glifo: sube {metabolismCost}.

Las tres últimas no suman nada si ya te mueres de hambre, y en ese caso el glifo no cura.

## {ringSatiety} {#ring-of-satiety}

Cada subida es de {gain} menos el nivel del anillo, y dos anillos se suman. Por ejemplo, con un anillo +{satiety.example} cada subida es de {satiety.exampleGain}. Un anillo de nivel negativo hace que te entre hambre más rápido. Los niveles más altos siguen la misma regla. La tabla es para los héroes que no son el {rogue}.

| Nivel del anillo | Cada subida | Hambre en el turno | Morirse de hambre en el turno |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## De dónde sale la comida {#food-sources}

- Cada héroe empieza con una {ration.name}.
- En cada piso aparece una comida cuando se genera (probabilidad del {floor.ration}: {ration.name}; del {floor.pasty}: {pasty.name}), salvo en estos pisos: {floors.none}.
- Los almacenes y las salas del foso pueden tener más comida.
- Las tiendas de los pisos {shops.all} venden {overpriced.name}, {shops.rations} en cada una; todas sus mercancías están en la [página de pisos](page:floors). {shopFloor21}
- Algunos monstruos sueltan comida: ver la [página de monstruos](page:monsters).
- Con el desafío “{noFood}”, la comida que estaría en el suelo se convierte en oro.
