<!-- en: f7bc77697729 -->

## Sorpresa y puertas {#surprise}

{rules}

- Un monstruo que no te ha detectado no esquiva: tu ataque siempre acierta ([sorpresa](page:mechanics/combat#surprise)). Los monstruos dormidos tampoco esquivan.
- Una puerta cerrada tapa la vista.

{advice}

- Cuando un monstruo te siga, espera justo al lado de la puerta cerrada: mientras la cruza todavía no te ha visto, así que tu golpe [no puede fallar](page:mechanics/combat#surprise). Los rápidos ({actors.mobs.Crab}, {actors.mobs.Bat}) pueden verte antes.
- Lanza algo desde lejos a un monstruo dormido: [un monstruo que no te ha detectado no esquiva](page:mechanics/combat#surprise). Salvo que lleves puesto un {items.rings.RingOfShadows}, levites o seas invisible, acercarte a él lo despierta con seguridad; despertar le cuesta un turno, así que sigues golpeando primero, pero puede esquivar.

## Buscar {#searching}

{rules}

- Las puertas secretas y las trampas ocultas no se ven hasta que se encuentran. Buscar siempre encuentra las que están a tu lado; al pasar andando es cuestión de suerte ([detectar cosas ocultas](page:mechanics/levelling#noticing)).

{advice}

- En un callejón sin salida o a lo largo de una pared larga, busca: [una puerta secreta a tu lado siempre se encuentra](page:mechanics/levelling#noticing).

## Descansar {#resting}

{rules}

- Recuperas un punto de vida cada {regen} turnos, [pero no mientras te mueres de hambre](page:mechanics/hunger#regeneration).
- El descanso dura hasta que tienes la vida completa; lo interrumpen un enemigo nuevo, un daño o empezar a morirte de hambre.
- Los monstruos muertos se [van reponiendo](page:floors).

{advice}

- Después de un combate, si no te mueres de hambre, descansa antes de abrir la siguiente puerta: [la vida vuelve con el tiempo](page:mechanics/hunger#regeneration).
- No descanses más de lo necesario: el tiempo pasa, [el hambre crece](page:mechanics/hunger#growth) y la comida es limitada.
- Una {items.food.Food} dura unos {food.turns} turnos, lo que solo basta para [recuperar](page:mechanics/hunger#regeneration) {food.heal} de vida: si has perdido mucha, usa algo que cure.

## Comida {#food}

{rules}

- Una {items.food.Food} quita {food.energy} de hambre. Con {hungry} tienes hambre; con {starving} entras en la fase «Morirse de hambre», en la que pierdes vida ([fases](page:mechanics/hunger#stages)).
- Los pisos de jefe, el piso de la última tienda y el último piso no tienen comida; todos los demás tienen una ([de dónde sale la comida](page:mechanics/hunger#food-sources)).

{advice}

- Come cuando ya tengas hambre, no antes: [el hambre no puede bajar de cero](page:mechanics/hunger#food), así que comer antes de tiempo desperdicia parte.
- Come antes de llegar a la fase «Morirse de hambre»: en ella, el héroe [no regenera y pierde vida](page:mechanics/hunger#stages).
- No vayas y vengas entre pisos: [cada viaje por las escaleras suma hambre](page:mechanics/hunger#other-changes).

## Probar una poción desconocida {#testing-potions}

{rules}

- La {items.potions.PotionOfToxicGas}, la {items.potions.PotionOfLiquidFlame} y la {items.potions.PotionOfParalyticGas} dañan o inmovilizan a quien las bebe. Una vez conocidas, el juego pregunta antes de que bebas una.
- Algunas se identifican al lanzarlas ([cómo se identifican las pociones](page:mechanics/identification#potions)).
- El gas tóxico hace [más daño en los pisos más profundos](page:floors).

{advice}

- Lee los pergaminos que quieras leer antes de probar pociones: la {items.potions.PotionOfLiquidFlame} [puede quemar pergaminos de tu mochila](entry:actors.buffs.Burning).
- Bebe sin monstruos alrededor, dentro del agua o justo al lado: [el agua apaga el fuego](entry:actors.buffs.Burning).
- Una puerta cerca también ayuda: si es gas tóxico, sal; una puerta cerrada [retiene el gas](page:floors). Si no puedes tener las dos cosas, elige el agua.
- Mientras dura la parálisis no puedes moverte y [esquivas peor](page:mechanics/combat#accuracy-evasion).
- No pruebes pociones ni pergaminos delante del {actors.mobs.npcs.Shopkeeper}: [se marcha con sus mercancías](entry:actors.mobs.npcs.Shopkeeper).
- Bebe la {items.potions.PotionOfStrength} en cuanto la reconozcas: [la fuerza es permanente](entry:items.potions.PotionOfStrength).
- Prueba las pociones pronto: [el gas tóxico hace más daño cuanto más abajo](page:floors).
- Lanzar es más seguro, pero [solo algunos tipos se identifican así](page:mechanics/identification#potions), y una {items.potions.PotionOfStrength} lanzada se pierde.

## Leer un pergamino desconocido {#testing-scrolls}

{rules}

- Leer un pergamino lo identifica. Los pergaminos que actúan sobre un objeto te dejan elegir uno que lleves puesto o encima ([cómo se identifican los pergaminos](page:mechanics/identification#scrolls)).
- El {items.scrolls.ScrollOfChallenge} atrae hacia ti a todos los monstruos del piso; el {items.scrolls.ScrollOfTeleportation} te envía a otro lugar del piso.
- No puedes leer mientras tienes [ceguera](entry:actors.buffs.Blindness).

{advice}

- Al leer, lleva equipo sin identificar o equipo que quieras mejorar: [un pergamino que pide un objeto](page:mechanics/identification#scrolls) solo es útil si tienes uno.
- Elimina antes a los monstruos cercanos: el {items.scrolls.ScrollOfChallenge} [llama a todo el piso](entry:items.scrolls.ScrollOfChallenge).

## Equipo maldito {#curses}

{rules}

- Las armas, armaduras y anillos malditos [no se pueden quitar](page:mechanics/identification#cursed). Parte del equipo generado al azar está maldito ([niveles de los objetos encontrados](page:mechanics/identification#found-levels)).

{advice}

- Si no hay prisa, no te pongas equipo sin identificar: [una maldición que descubres al ponértelo ya no te deja quitártelo](page:mechanics/identification#cursed).
- Si un objeto maldito se te ha quedado puesto, usa primero el {items.scrolls.ScrollOfRemoveCurse}. El {items.scrolls.ScrollOfUpgrade} [también te libera](page:mechanics/identification#cursed), pero hay pocos: solo merece la pena en equipo que piensas conservar.

## Llaves y salas especiales {#rooms}

{rules}

- La {items.keys.IronKey} de una sala cerrada con llave se genera en el mismo piso.
- Un piso con una de estas salas: {rooms.STORAGE}, {rooms.TRAPS} o {rooms.POOL}, recibe además la poción correspondiente: {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation} o {items.potions.PotionOfInvisibility}.

{advice}

- Ante una puerta cerrada con llave, busca la llave en este piso: [está aquí](entry:items.keys.IronKey).
- En un piso con una de esas tres salas, no tires ni bebas a la ligera las pociones desconocidas que encuentres allí: [la que necesitas para la sala está entre ellas](entry:items.potions.PotionOfLiquidFlame).
- No pelees contra la {actors.mobs.Piranha} desde la puerta: la primera casilla de dentro es agua y allí puede morderte. Deja caer algo en la puerta para que se quede abierta, retrocede una casilla y lanza: [no puede salir del agua](entry:actors.mobs.Piranha).

## En qué gastar los pergaminos de mejora {#upgrading}

{rules}

- No es fijo cuántas veces aparece el {items.scrolls.ScrollOfUpgrade} en la primera región ([cuántos aparecen](entry:items.scrolls.ScrollOfUpgrade)).
- Mejorar reduce la fuerza que exige un arma o armadura; cuanto más alta es la categoría de un arma, más daño máximo añade cada nivel ([mejorar objetos](page:mechanics/levelling#upgrading)).
- El equipo mejorado [se desgasta](page:mechanics/levelling#durability); otra mejora lo repara.
- A partir de +{enchant.lose}, mejorar un arma encantada o una armadura con glifo [puede eliminar la magia](page:mechanics/levelling#enchantment-loss).

{advice}

- Gasta los pergaminos en el equipo de categoría alta que piensas conservar: [cada nivel le da más](page:mechanics/levelling#upgrading). El precio: [cuanto más alto es el nivel, antes se desgasta](page:mechanics/levelling#durability).
- Las mejoras pueden ayudarte con el equipo para el que no tienes fuerza suficiente: [cada nivel reduce el requisito](page:mechanics/levelling#upgrading).
- Si guardas uno, úsalo antes de que el equipo se rompa: [una mejora restaura la durabilidad](page:mechanics/levelling#durability), pero en equipo roto solo repara y [no añade nivel](entry:items.scrolls.ScrollOfUpgrade).
- Otras formas: reforjar con una {items.weapon.melee.ShortSword} mejorada, combinar [varitas](page:wands) y la [reforja](entry:actors.mobs.npcs.Blacksmith) del {actors.mobs.npcs.Blacksmith} (guarda dos del mismo tipo).

## Tumbas, restos, cofres y estatuas {#dangers}

{rules}

- Abrir una tumba hace aparecer un {actors.mobs.Wraith} en cada casilla libre por encima, por debajo y a los lados de ti; algunos cofres son un {actors.mobs.Mimic}.

{advice}

- Deja las tumbas cerradas hasta que una varita tenga una carga para cada {actors.mobs.Wraith}, y ábrelas donde haya pocas casillas libres a tu alrededor: [para las varitas no se sortea si aciertan](page:mechanics/combat#attack-order), y los golpes cuerpo a cuerpo rara vez los alcanzan.
- Antes de registrar unos restos de huesos, fíjate en la puerta más cercana: un objeto maldito en su interior [hace aparecer](page:mechanics/identification#cursed) un {actors.mobs.Wraith}. Sal, espera justo al lado de la puerta, y tu golpe cuando entre [no puede fallar](page:mechanics/combat#surprise).
- Si tienes heridas, deja cerrados los cofres: [alguno puede ser un mímico](entry:actors.mobs.Mimic).
- Deja en paz a la {actors.mobs.Statue} hasta que tengas todo listo: [no se mueve hasta que recibe daño](entry:actors.mobs.Statue), pero leer el {items.scrolls.ScrollOfTerror} o el {items.scrolls.ScrollOfLullaby} teniéndola a la vista también la pone en movimiento.
- Si tienes heridas, no toques el fuego de la {rooms.ALTAR}: [atrae monstruos](entry:rooms.ALTAR).

## Frasco de rocío y volver arriba {#dew-vial}

{rules}

- Solo un {items.DewVial} lleno se bebe automáticamente cuando te quedas sin vida. Cuanto más lleno está, más cura cada parte de su contenido.
- Con la vida completa, cada {items.Dewdrop} que pisas va a parar al frasco.
- Los pisos que abandonas se guardan tal como estaban, con todo lo que hay en el suelo.

{advice}

- Recoge rocío cuando tengas la vida completa y guarda sin beberlo un frasco casi lleno: [solo uno lleno te salva la vida](entry:items.DewVial).
- Deja lo que aún no puedas llevar o usar y vuelve a buscarlo: los pisos se conservan como los dejaste, aunque las escaleras [aumentan el hambre](page:mechanics/hunger#other-changes).
