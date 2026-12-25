<!-- en: f7bc77697729 -->
## Surprise et portes {#surprise}

{rules}

- Un monstre qui ne vous a pas remarqué n'esquive pas : votre attaque touche à coup sûr ([surprise](page:mechanics/combat#surprise)). Les monstres endormis n'esquivent pas non plus.
- Une porte close bloque la vue.

{advice}

- Quand un monstre vous suit, attendez juste à côté de la porte close : au moment où il la franchit, il ne vous a pas encore vu, votre coup [ne peut donc pas manquer](page:mechanics/combat#surprise). Les rapides ({actors.mobs.Crab}, {actors.mobs.Bat}) peuvent vous voir les premiers.
- Lancez quelque chose à distance sur un monstre endormi : [un monstre qui ignore votre présence n'esquive pas](page:mechanics/combat#surprise). Sauf si vous portez un {items.rings.RingOfShadows}, êtes en lévitation ou invisible, vous approcher le réveille à coup sûr ; se réveiller lui coûte un tour, vous frappez donc encore le premier, mais il peut esquiver.

## Fouiller {#searching}

{rules}

- Chaque porte cachée ou piège caché reste invisible tant qu'il n'est pas découvert. Fouiller trouve toujours ceux qui sont à côté de vous ; en passant à côté, c'est une question de chance ([remarquer ce qui est caché](page:mechanics/levelling#noticing)).

{advice}

- Dans un cul-de-sac ou le long d'un grand mur, fouillez : [une porte cachée à côté de vous est toujours trouvée](page:mechanics/levelling#noticing).

## Se reposer {#resting}

{rules}

- Vous regagnez un PV tous les {regen} tours, [mais pas quand vous êtes affamé](page:mechanics/hunger#regeneration).
- Le repos dure jusqu'à ce que la santé soit pleine ; un nouvel ennemi, des dégâts ou la famine l'interrompent.
- Les monstres tués sont [peu à peu remplacés](page:floors).

{advice}

- Après un combat, si vous n'êtes pas affamé, reposez-vous avant d'ouvrir la porte suivante : [la santé revient avec le temps](page:mechanics/hunger#regeneration).
- Ne vous reposez pas plus longtemps que nécessaire : le temps passe, [la faim augmente](page:mechanics/hunger#growth) et la nourriture est limitée.
- Une {items.food.Food} dure environ {food.turns} tours, de quoi ne [regagner](page:mechanics/hunger#regeneration) que {food.heal} PV : pour une grosse perte, utilisez des soins.

## Nourriture {#food}

{rules}

- Une {items.food.Food} retire {food.energy} à la faim. À {hungry}, vous avez faim ; à {starving}, vous êtes affamé et perdez de la santé ([stades](page:mechanics/hunger#stages)).
- Les étages de boss, l'étage de la dernière boutique et l'étage le plus profond ne reçoivent pas de nourriture ; chaque autre étage reçoit un aliment ([d'où vient la nourriture](page:mechanics/hunger#food-sources)).

{advice}

- Mangez une fois que vous avez faim, pas avant : [la faim ne peut pas descendre sous zéro](page:mechanics/hunger#food), manger tôt en gaspille donc une partie.
- Mangez avant d'être affamé : un héros affamé [ne se régénère pas et perd de la santé](page:mechanics/hunger#stages).
- Ne faites pas d'allers-retours entre les étages : [chaque passage par des escaliers augmente la faim](page:mechanics/hunger#other-changes).

## Essayer une potion inconnue {#testing-potions}

{rules}

- La {items.potions.PotionOfToxicGas}, la {items.potions.PotionOfLiquidFlame} et la {items.potions.PotionOfParalyticGas} blessent ou immobilisent qui les boit. Une fois qu'elles sont connues, le jeu demande confirmation avant que vous en buviez une.
- Certaines s'identifient en les lançant ([comment les potions sont identifiées](page:mechanics/identification#potions)).
- Le gaz toxique fait [plus de dégâts aux étages profonds](page:floors).

{advice}

- Lisez les parchemins que vous comptez lire avant d'essayer des potions : la {items.potions.PotionOfLiquidFlame} [peut brûler les parchemins de votre sac à dos](entry:actors.buffs.Burning).
- Buvez sans monstre alentour, debout dans l'eau ou juste à côté : [l'eau éteint le feu](entry:actors.buffs.Burning).
- Une porte proche aide aussi : si c'est du gaz toxique, sortez ; une porte close [retient le gaz](page:floors). Si vous ne pouvez pas avoir les deux, choisissez l'eau.
- Paralysé, vous ne pouvez pas bouger et [vous esquivez moins bien](page:mechanics/combat#accuracy-evasion).
- N'essayez ni potions ni parchemins devant le {actors.mobs.npcs.Shopkeeper} : [il part avec ses marchandises](entry:actors.mobs.npcs.Shopkeeper).
- Buvez la {items.potions.PotionOfStrength} dès que vous la reconnaissez : [la force est acquise pour toujours](entry:items.potions.PotionOfStrength).
- Essayez les potions tôt : [le gaz toxique fait plus mal en profondeur](page:floors).
- Lancer est plus sûr, mais [seuls certains types sont identifiés ainsi](page:mechanics/identification#potions), et une {items.potions.PotionOfStrength} lancée est perdue.

## Lire un parchemin inconnu {#testing-scrolls}

{rules}

- Lire un parchemin l'identifie. Les parchemins qui agissent sur un objet vous en font choisir un que vous portez ou transportez ([comment les parchemins sont identifiés](page:mechanics/identification#scrolls)).
- Le {items.scrolls.ScrollOfChallenge} attire vers vous tous les monstres de l'étage ; le {items.scrolls.ScrollOfTeleportation} vous envoie ailleurs sur l'étage.
- Vous ne pouvez pas lire quand vous êtes frappé de [cécité](entry:actors.buffs.Blindness).

{advice}

- Ayez sur vous de l'équipement non identifié, ou que vous voulez améliorer, au moment de lire : [un parchemin qui demande un objet](page:mechanics/identification#scrolls) n'est utile qu'avec un.
- Éliminez d'abord les monstres proches : le {items.scrolls.ScrollOfChallenge} [appelle tout l'étage](entry:items.scrolls.ScrollOfChallenge).

## Équipement maudit {#curses}

{rules}

- Les armes, armures et anneaux maudits [ne peuvent pas être retirés](page:mechanics/identification#cursed). Une partie de l'équipement généré au hasard est maudite ([niveaux des objets trouvés](page:mechanics/identification#found-levels)).

{advice}

- Si rien ne presse, n'enfilez pas d'équipement non identifié : [une malédiction découverte en le portant le maintient sur vous](page:mechanics/identification#cursed).
- Coincé avec un objet maudit, utilisez d'abord un {items.scrolls.ScrollOfRemoveCurse}. Le {items.scrolls.ScrollOfUpgrade} [le libère aussi](page:mechanics/identification#cursed), mais il y en a peu : cela ne vaut la peine que pour un équipement que vous comptez garder.

## Clés et salles spéciales {#rooms}

{rules}

- La {items.keys.IronKey} d'une salle verrouillée est générée au même étage.
- Un étage qui possède l'une des salles {rooms.STORAGE}, {rooms.TRAPS} ou {rooms.POOL} reçoit aussi la potion correspondante : {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation} ou {items.potions.PotionOfInvisibility}.

{advice}

- Devant une porte verrouillée, cherchez la clé à cet étage : [elle y est](entry:items.keys.IronKey).
- À un étage avec l'une de ces trois salles, ne jetez pas et n'avalez pas sans réfléchir les potions inconnues trouvées là : [celle qu'il vous faut pour la salle est parmi elles](entry:items.potions.PotionOfLiquidFlame).
- Ne combattez pas le {actors.mobs.Piranha} depuis la porte : la première case à l'intérieur est de l'eau et il peut vous y mordre. Posez quelque chose dans la porte pour qu'elle reste ouverte, reculez d'une case et lancez : [il ne peut pas sortir de l'eau](entry:actors.mobs.Piranha).

## Où utiliser les parchemins d'amélioration {#upgrading}

{rules}

- Le nombre de {items.scrolls.ScrollOfUpgrade} que donne la première région n'est pas fixe ([combien il en apparaît](entry:items.scrolls.ScrollOfUpgrade)).
- L'amélioration réduit la force requise par une arme ou une armure ; plus le rang d'une arme est élevé, plus chaque niveau ajoute de dégâts maximaux ([améliorer](page:mechanics/levelling#upgrading)).
- L'équipement amélioré [s'use](page:mechanics/levelling#durability) ; une nouvelle amélioration le répare.
- À partir de +{enchant.lose}, améliorer une arme enchantée ou une armure à glyphe [peut faire disparaître la magie](page:mechanics/levelling#enchantment-loss).

{advice}

- Mettez les parchemins dans l'équipement de rang élevé que vous comptez garder : [chaque niveau lui apporte davantage](page:mechanics/levelling#upgrading). Le prix à payer : [plus le niveau est élevé, plus il s'use vite](page:mechanics/levelling#durability).
- Un équipement pour lequel vous n'êtes pas assez fort peut être aidé par des améliorations : [chaque niveau réduit la force requise](page:mechanics/levelling#upgrading).
- Si vous en gardez un en réserve, utilisez-le avant que l'équipement casse : [une amélioration restaure la durabilité](page:mechanics/levelling#durability), mais sur un équipement cassé elle ne fait que réparer et [n'ajoute aucun niveau](entry:items.scrolls.ScrollOfUpgrade).
- Autres moyens : reforger avec une {items.weapon.melee.ShortSword} améliorée, fusionner des [baguettes](page:wands), et le [reforgeage](entry:actors.mobs.npcs.Blacksmith) du {actors.mobs.npcs.Blacksmith} (gardez deux objets du même type).

## Tombes, ossements, coffres et statues {#dangers}

{rules}

- Ouvrir une tombe fait apparaître un {actors.mobs.Wraith} sur chaque case libre au-dessus, au-dessous et à côté de vous ; certains coffres sont en réalité une {actors.mobs.Mimic}.

{advice}

- Laissez les tombes fermées jusqu'à ce qu'une baguette ait une charge pour chaque {actors.mobs.Wraith}, et ouvrez-les là où peu de cases autour de vous sont libres : [avec une baguette, aucun tirage ne décide si le coup touche](page:mechanics/combat#attack-order), la mêlée touche rarement ces monstres.
- Avant de fouiller des ossements, repérez la porte la plus proche : un objet maudit à l'intérieur [fait apparaître](page:mechanics/identification#cursed) un {actors.mobs.Wraith}. Sortez, attendez juste à côté de la porte, et votre coup à son entrée [ne peut pas manquer](page:mechanics/combat#surprise).
- Blessé, laissez les coffres fermés : [l'un d'eux peut être une mimique](entry:actors.mobs.Mimic).
- Laissez la {actors.mobs.Statue} jusqu'à ce que vous soyez prêt : [elle reste immobile tant qu'elle n'a pas subi de dégâts](entry:actors.mobs.Statue), mais lire un {items.scrolls.ScrollOfTerror} ou un {items.scrolls.ScrollOfLullaby} quand elle est en vue la met aussi en mouvement.
- Blessé, n'allez pas sur le feu de la {rooms.ALTAR} : [il attire les monstres](entry:rooms.ALTAR).

## Pot à rosée et remontée {#dew-vial}

{rules}

- Seul un {items.DewVial} plein est bu automatiquement quand votre santé tombe à zéro. Plus il est rempli, plus chacune de ses parts soigne.
- Quand votre santé est pleine, une {items.Dewdrop} sur laquelle vous marchez va dans le pot.
- Les étages que vous quittez sont conservés tels quels, avec tout ce qui est au sol.

{advice}

- Ramassez la rosée quand votre santé est pleine, et gardez un pot presque plein : [seul un pot plein vous sauve la vie](entry:items.DewVial).
- Laissez ce que vous ne pouvez pas encore porter ou utiliser et revenez le chercher : les étages restent comme vous les avez laissés, mais les escaliers [donnent faim](page:mechanics/hunger#other-changes).
