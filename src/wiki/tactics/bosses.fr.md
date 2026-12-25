<!-- en: 32f80fce0698 -->
## Ce qui agit sur les boss {#what-works}

Le tableau ne compare que la paralysie, la terreur, la berceuse, le poison, le feu et le gaz toxique ; ce qu'une ligne ne cite pas fonctionne.

{table.works}

La terreur empêche {actors.mobs.Goo}, {actors.mobs.Tengu} et le {actors.mobs.King} d'attaquer pendant un moment : de quoi boire une potion. La berceuse aide peu : à côté de vous, ils se réveillent vite.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- Dès que ce boss bouge, les escaliers qui montent sont inondés jusqu'à sa mort. Dans l'eau, il regagne {goo.heal} PV par tour.
- Phase : avant d'attaquer, il peut pomper son énergie pendant {goo.pumpTurns} tours (« !!! ») ; l'attaque chargée porte à {goo.reach} cases.
- Ses coups peuvent vous couvrir de [vase](entry:actors.buffs.Ooze).

{advice}

- Tant qu'il dort, commencez par lancer à distance : [il ne peut pas esquiver avant de vous avoir remarqué](page:mechanics/combat#surprise). Sauf si vous portez un {items.rings.RingOfShadows}, êtes en lévitation ou invisible, vous approcher le réveille toujours.
- Au « !!! », mettez-vous à une distance d'au moins {goo.away} cases de lui : [dès qu'il doit faire un pas, la charge est perdue](entry:actors.mobs.Goo). Si vous ne pouvez pas aller aussi loin, restez et continuez de frapper.
- Attirez-le sur un sol sec : [l'eau le soigne](entry:actors.mobs.Goo).
- La vase ne disparaît pas toute seule : entrez dans l'eau pour [la nettoyer](entry:actors.buffs.Ooze), puis attirez-le de nouveau à l'écart.
- La {items.potions.PotionOfLiquidFlame} fonctionne : [il n'est pas immunisé contre le feu](entry:actors.mobs.Goo), mais [l'eau éteint le feu](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- Il vous touche à n'importe quelle distance en ligne droite dégagée ; quand il vous voit sans pouvoir frapper, il se téléporte.
- Phase : à partir de son attaque numéro {tengu.attacks}, s'il est à côté de vous, il se téléporte au loin au lieu d'attaquer, puis le compte recommence. Chaque téléportation peut transformer du sol de l'arène en pièges d'aiguilles empoisonnées visibles. Les cases le long des murs ne changent jamais.
- La porte de l'arène est verrouillée ; la {items.keys.IronKey} est dans un coffre de la salle située à l'extérieur.

{advice}

- Prenez d'abord la clé : [son coffre est dans la salle à l'extérieur](entry:items.keys.IronKey).
- Ne faites pas de détour pour les pièges : [les nouveaux sont visibles](entry:actors.mobs.Tengu) et, quand vous appuyez sur une case éloignée, le héros les contourne ; chaque pas en plus est un coup de plus contre vous.
- Avec la seule mêlée, allez simplement au contact : [la distance ne l'empêche pas de vous toucher](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- Il dégage du gaz toxique là où il se trouve à chaque tour.
- Phase : les rochers ne tombent que lorsqu'il marche (ils peuvent paralyser qui est à côté de lui), et s'il marche sur un piège inactif, il se répare.
- L'entrée se ferme derrière vous jusqu'à sa mort.

{advice}

- Restez à côté de lui sans reculer : [au contact, il ne marche pas](entry:actors.mobs.DM300) ; si vous vous écartez, il vous suit, fait tomber des rochers et se répare.
- Apportez de quoi vous soigner et soignez-vous sur place au lieu de vous éloigner pour récupérer : [il dégage encore du gaz à chaque tour](entry:actors.mobs.DM300).
- Attaquez à distance pendant qu'il s'approche, puis combattez en mêlée. [La paralysie fonctionne](page:tactics/bosses#what-works) : lancez une {items.potions.PotionOfParalyticGas} de loin, attaquez à distance tant qu'il est immobilisé et restez hors du gaz.
- N'utilisez pas la terreur sur lui : il se met à marcher et, sur un piège inactif, il [se répare](entry:actors.mobs.DM300).
- Boire une {items.potions.PotionOfPurity} [vous protège du gaz toxique et de la paralysie](entry:actors.buffs.GasesImmunity) pendant {purity.turns} tours, utile pour finir au contact.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- Son armure est lourde. Tant qu'il lui manque des serviteurs, il rejoint un piédestal pour en invoquer d'autres ({actors.mobs.King.Undead}) au lieu d'attaquer ; les deux piédestaux alternent.
- Phase : plus sa santé est basse, plus il peut y avoir de serviteurs en même temps ([tableau](entry:actors.mobs.King)).

{advice}

- Pendant qu'il marche vers un piédestal, il n'attaque pas : suivez-le et frappez-le, car [quand il lui manque des serviteurs, il va en invoquer](entry:actors.mobs.King).
- N'éliminez pas d'abord les serviteurs : [il en invoque simplement d'autres](entry:actors.mobs.King).
- Utilisez des baguettes si vous en avez : [avec une baguette, aucun tirage ne décide si le coup touche, et l'armure ne réduit pas ses dégâts](page:mechanics/combat#attack-order).
- Ne vous laissez pas encercler par les serviteurs : leurs coups peuvent [paralyser](entry:actors.mobs.King.Undead).
- Les serviteurs lui survivent et continuent d'attaquer : vous pouvez simplement partir, car les tuer [ne donne pas d'expérience](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- Quand vous quittez les escaliers, il apparaît avec deux poings et les escaliers disparaissent. Il ne bouge pas et n'attaque pas.
- Phase : tant que les poings vivent, il subit beaucoup moins de dégâts ([proportions](entry:actors.mobs.Yog)). Le tuer tue les poings.
- Un coup de mêlée ou d'arme à distance sur lui fait apparaître une {actors.mobs.Yog.Larva} à côté de lui.
- Le {actors.mobs.Yog.RottingFist} se soigne dans l'eau ; le {actors.mobs.Yog.BurningFist} attaque à distance et met le feu autour de lui.

{advice}

- Tuez les poings avant le corps : [frapper le corps tant qu'ils vivent est en grande partie perdu](entry:actors.mobs.Yog).
- Utilisez des baguettes sur le corps : [seuls les coups de mêlée et les lancers font apparaître des larves](entry:actors.mobs.Yog.Larva).
- Attirez le {actors.mobs.Yog.RottingFist} sur un sol sec : [l'eau le soigne](entry:actors.mobs.Yog.RottingFist).
- Avec une baguette ou des lancers, combattez le {actors.mobs.Yog.BurningFist} à distance : [son attaque à distance prend deux fois plus de temps](entry:actors.mobs.Yog.BurningFist). Aller au contact n'est avantageux qu'avec une armure très lourde.
- L'eau ne sert à rien tant que vous restez à côté de lui, car il rallume le sol à chaque tour : éloignez-vous, puis [entrez dans l'eau](entry:actors.buffs.Burning).
- Ne revenez pas à l'écran titre en plein combat pour recharger : [un bogue conservé de l'original rend le corps plus résistant](entry:actors.mobs.Yog). Si vous devez vous arrêter, fermez la page entière et rouvrez-la.
