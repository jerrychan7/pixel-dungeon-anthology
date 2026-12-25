<!-- en: 32f80fce0698 -->

## Qué funciona contra los jefes {#what-works}

La tabla solo compara parálisis, terror, canción de cuna, veneno, fuego y gas tóxico; lo que una fila no nombra funciona.

{table.works}

El terror impide que {actors.mobs.Goo}, el {actors.mobs.Tengu} y el {actors.mobs.King} ataquen durante un rato: una ocasión para beber una poción. La canción de cuna ayuda poco: si estás a su lado, despiertan pronto.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- En cuanto se mueve, las escaleras de subida quedan inundadas hasta que muere. En el agua recupera {goo.heal} de vida por turno.
- Fase: antes de atacar puede cargar el ataque durante {goo.pumpTurns} turnos (“!!!”); el ataque cargado alcanza {goo.reach} casillas.
- Sus golpes pueden cubrirte de [limo](entry:actors.buffs.Ooze).

{advice}

- Mientras duerme, lanza algo primero desde lejos: [no puede esquivar antes de detectarte](page:mechanics/combat#surprise). Salvo que lleves puesto un {items.rings.RingOfShadows}, levites o seas invisible, acercarte siempre lo despierta.
- Al ver “!!!”, ponte al menos a {goo.away} casillas de distancia de él: [en cuanto tiene que dar un paso, pierde la carga](entry:actors.mobs.Goo). Si no puedes llegar tan lejos, quédate y sigue golpeando.
- Atráelo a suelo seco: [el agua lo cura](entry:actors.mobs.Goo).
- El limo no se quita solo: métete en el agua para [lavarlo](entry:actors.buffs.Ooze) y vuelve a alejar al jefe de ella.
- La {items.potions.PotionOfLiquidFlame} funciona: [no es inmune al fuego](entry:actors.mobs.Goo), pero [el agua apaga el fuego](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- Golpea desde cualquier distancia en una línea recta despejada; cuando te ve pero no puede alcanzarte, se teletransporta.
- Fase: a partir de su ataque número {tengu.attacks}, si está contiguo se teletransporta lejos en vez de atacar, y luego vuelve a contar. Cada teletransporte puede convertir suelo de la arena en trampas de dardo envenenado visibles. Las casillas junto a las paredes nunca cambian.
- La puerta de la arena está cerrada con llave; la {items.keys.IronKey} está en un cofre en la sala de fuera.

{advice}

- Consigue primero la llave: [su cofre está en la sala de fuera](entry:items.keys.IronKey).
- No des rodeos por las trampas: [las nuevas se ven](entry:actors.mobs.Tengu) y, cuando tocas una casilla lejana, el héroe las rodea; cada paso de más es un golpe más que recibes.
- Si solo tienes ataque cuerpo a cuerpo, acércate sin más: [la distancia no le impide golpearte](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- Cada turno suelta gas tóxico donde está.
- Fase: solo cuando anda caen rocas (pueden paralizar a quien esté a su lado), y al pisar una trampa inactiva se repara.
- La entrada se cierra a tu espalda hasta que muere.

{advice}

- Quédate a su lado y no retrocedas: [si está contiguo no anda](entry:actors.mobs.DM300); si te alejas, te sigue, deja caer rocas y se repara.
- Lleva con qué curarte y bebe allí mismo en lugar de apartarte para recuperarte: [cada turno suelta más gas](entry:actors.mobs.DM300).
- Usa ataques a distancia mientras se acerca y luego pelea cuerpo a cuerpo. [La parálisis funciona](page:tactics/bosses#what-works): lanza la {items.potions.PotionOfParalyticGas} desde lejos, usa ataques a distancia mientras esté paralizado y no entres en el gas.
- No uses el terror contra él: se aleja andando y, sobre una trampa inactiva, [se repara](entry:actors.mobs.DM300).
- Beber la {items.potions.PotionOfPurity} [te protege del gas tóxico y de la parálisis](entry:actors.buffs.GasesImmunity) durante {purity.turns} turnos, útil para rematarlo de cerca.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- Su armadura es pesada. Cuando le faltan esbirros, camina hasta un pedestal para invocar más ({actors.mobs.King.Undead}) en lugar de atacar; los dos pedestales se alternan.
- Fase: cuanta menos vida le queda, más esbirros puede haber a la vez ([tabla](entry:actors.mobs.King)).

{advice}

- Mientras camina hacia un pedestal no ataca, así que síguelo y golpéalo: [si le faltan esbirros, va a invocarlos](entry:actors.mobs.King).
- No elimines primero a los esbirros: [solo conseguirás que vuelva a invocar](entry:actors.mobs.King).
- Usa varitas si las tienes: [para una varita no se sortea si acierta y la armadura no la reduce](page:mechanics/combat#attack-order).
- No dejes que los esbirros te rodeen: sus golpes pueden [paralizarte](entry:actors.mobs.King.Undead).
- Los esbirros sobreviven al rey y siguen atacando: puedes irte sin más, ya que matarlos [no da experiencia](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- Cuando te apartas de las escaleras, aparece con dos puños y las escaleras desaparecen. No se mueve ni ataca.
- Fase: mientras viven los puños recibe mucho menos daño ([proporciones](entry:actors.mobs.Yog)). Si se mata el cuerpo, los puños mueren.
- Un golpe cuerpo a cuerpo o de arma arrojadiza contra el cuerpo hace aparecer a su lado una {actors.mobs.Yog.Larva}.
- El {actors.mobs.Yog.RottingFist} se cura en el agua; el {actors.mobs.Yog.BurningFist} ataca a distancia y prende fuego a su alrededor.

{advice}

- Mata los puños antes que el cuerpo: [golpear el cuerpo mientras viven es casi inútil](entry:actors.mobs.Yog).
- Usa varitas contra el cuerpo: [solo los golpes cuerpo a cuerpo y lanzados generan larvas](entry:actors.mobs.Yog.Larva).
- Atrae al {actors.mobs.Yog.RottingFist} a suelo seco: [el agua lo cura](entry:actors.mobs.Yog.RottingFist).
- Con una varita o lanzamientos, combate al {actors.mobs.Yog.BurningFist} desde lejos: [su ataque a distancia tarda el doble](entry:actors.mobs.Yog.BurningFist). Acercarse solo compensa con una armadura muy pesada.
- El agua no sirve mientras estás junto a él, porque el puño vuelve a prender el suelo cada turno: apártate y después [métete en el agua](entry:actors.buffs.Burning).
- No salgas a la pantalla de título en mitad del combate para volver a cargar: [un error conservado del original hace que el cuerpo sea más resistente](entry:actors.mobs.Yog). Si tienes que parar, cierra la página entera y vuelve a abrirla.
