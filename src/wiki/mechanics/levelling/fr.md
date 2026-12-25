<!-- en: 845a82434625 -->
## Expérience et niveaux du héros {#hero-levels}

Passer du niveau L au suivant demande {xp.base} + {xp.step} × L points d'expérience : {xp.first} au début. L'expérience en trop est reportée. Une {experiencePotion} donne exactement ce qui manque pour le niveau suivant. Revenir à la vie grâce à un {ankh} fait perdre l'expérience accumulée en vue du niveau suivant. Le tableau ne cite que certains niveaux ; la formule couvre les autres.

{table.xp}

Chaque niveau donne +{gain.health} de santé maximale (et soigne d'autant), +{gain.attack} de précision et +{gain.defense} d'esquive. Un héros commence avec une précision de {start.attack} et une esquive de {start.defense}. Les niveaux ne donnent pas de force.

La santé de départ dépend de la classe : voir les [héros](page:heroes#compare).

## Remarquer ce qui est caché {#noticing}

En marchant, le héros peut remarquer une porte cachée ou un piège caché à proximité. Les chances pour chaque case cachée augmentent jusqu'au niveau {awareness.last} puis ne changent plus. Fouiller volontairement trouve toujours ce qui est caché à côté de vous.

Au chargement d'une partie sauvegardée, ces chances sont calculées comme si le héros était au niveau {awareness.first}. Elles ne sont corrigées que par une montée de niveau ultérieure vers le niveau {awareness.last} ou moins ; à partir du niveau {awareness.last}, elles restent donc à la valeur de départ.

{table.awareness}

## Expérience donnée par les monstres {#monster-experience}

Un monstre ne donne de l'expérience que tant que le niveau du héros ne dépasse pas sa limite. Vous la recevez, que vous ayez tué le monstre ou qu'autre chose l'ait fait. Le butin aléatoire continue tant que le héros ne dépasse pas cette limite de plus de {loot.margin} niveaux, et s'arrête au-delà ; le niveau comparé est celui obtenu après avoir reçu l'expérience de ce monstre.

{table.mobs}

La {mimic} devient plus forte avec la profondeur et donne plus d'expérience :

{table.mimic}

Aucune expérience : {none}.

## Sous-classes {#subclasses}

Lire le {tomeItem} donne une sous-classe ; {tengu}, à l'étage {tome.depth}, le laisse tomber. Pour savoir comment obtenir le livre et ce que fait chacune des huit sous-classes, voir les [héros](page:heroes#subclasses).

## Améliorer des objets {#upgrading}

Le {upgradeScroll} fonctionne sur les armes, les armures, les baguettes et les anneaux. Ne peuvent pas être améliorés : {notUpgradable}, ainsi que les armes à distance autres que le boomerang. Une amélioration lève aussi la malédiction, restaure la durabilité et montre que l'objet n'est pas maudit. Elle ne révèle pas le niveau d'un objet non identifié. Sur un objet cassé, le parchemin se contente de le réparer et de lever la malédiction, sans ajouter de niveau.

{table.upgrade}

Autres moyens de gagner un niveau :

- Après la quête, le {blacksmith} reforge une fois : donnez-lui deux objets de même type, tous deux identifiés, ni maudits ni sous le niveau zéro. Celui de plus haut niveau est amélioré et l'autre est détruit.
- Une {shortSword} améliorée peut être sacrifiée dans un reforgeage : elle est consommée et une autre arme de mêlée (pas le {boomerang}) est améliorée. Cela prend {reforge.turns} tours.
- Une baguette peut être fusionnée quand vous en portez plus d'une du même type. Aucune quête ni identification n'est nécessaire. La baguette à partir de laquelle vous fusionnez disparaît ; celle que vous choisissez reste, un niveau au-dessus de la plus haute des deux. Cela prend {merge.turns} tours. Le niveau du résultat n'est affiché que si les deux niveaux étaient connus.
- Une {magicMissile} améliorée peut être désenchantée : elle disparaît et une autre baguette de votre choix est améliorée. Cela prend {disenchant.turns} tours.

## Perdre un enchantement {#enchantment-loss}

Améliorer une arme enchantée ou une armure à glyphe peut supprimer l'enchantement ou le glyphe. Pour un niveau L avant l'amélioration, les chances sont de (L − {loss.one}) / L. Cela n'arrive jamais au niveau {loss.one} ou moins. Les niveaux au-delà du tableau suivent la même règle. Reforger avec une {shortSword} conserve toujours l'enchantement ; le reforgeage du {blacksmith} peut le faire perdre comme toute autre amélioration. Le {enchantScroll} ne fonctionne que sur les armes de mêlée, le {boomerang} et les armures : il donne un nouvel enchantement ou un nouveau glyphe sans changer le niveau.

{table.loss}

## Durabilité {#durability}

Seuls les objets améliorés s'usent. Une arme perd une utilisation par coup qui touche, une armure par coup reçu, une baguette par tir et un anneau par tour porté. Une fois que vous connaissez le niveau d'un objet, vous êtes prévenu quand il va se casser et quand il se casse ; un objet de niveau inconnu ne donne aucun avertissement. Jusqu'à sa réparation, une arme, une armure ou une baguette cassée a l'effet d'un objet sans amélioration, même si la force requise et les charges maximales d'une baguette restent celles de l'objet amélioré ; un anneau cassé agit comme un anneau de niveau un. Le {upgradeScroll} répare n'importe lequel d'entre eux. Le {enchantScroll} répare les armes de mêlée, le {boomerang} et les armures. La {weightstone} répare une arme de mêlée ou le {boomerang}, et vous devez choisir un équilibrage différent de l'actuel. Chaque niveau supplémentaire fait casser l'objet plus tôt, du même nombre d'utilisations, jusqu'à un minimum atteint au niveau +{durability.floor}. Utilisations avant la casse :

{table.durability}

## Malédictions : comment retirer l'équipement maudit {#curses}

Une arme, une armure ou un anneau maudit ne peut plus être retiré une fois équipé. Moyens de lever la malédiction :

- Lisez un {removeCurse}. Il agit sur tout ce que vous portez et sur les objets de votre sac à dos, mais pas sur ceux rangés dans d'autres sacs.
- Améliorez l'objet. Toute amélioration lève sa malédiction : {upgradeScroll}, reforgeage avec une {shortSword}, fusion ou désenchantement d'une {magicMissile}.
- Utilisez un {enchantScroll} sur une arme de mêlée, le {boomerang} ou une armure.
- Buvez au {wellOfHealth}, ou soyez ramené à la vie par un {ankh} : les deux libèrent tout ce que vous portez.
