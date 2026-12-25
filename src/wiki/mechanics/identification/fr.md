<!-- en: fc420acaa43c -->
## Ce qui est inconnu au début {#unknown}

Sur cette page, identifier une potion ou un parchemin signifie apprendre de quel type il s'agit. Une baguette, un anneau, une arme ou une armure ne compte comme identifié que lorsque son niveau et sa malédiction sont connus eux aussi.

Chaque nouvelle partie mélange les apparences : couleurs des potions, runes des parchemins, bois des baguettes et pierres des anneaux. Tant que vous n'avez pas identifié un type, vous n'en voyez que l'apparence. Une fois que vous connaissez le type d'un objet, vous connaissez ce type partout.

- Potions et parchemins : le type.
- Baguettes et anneaux : le type, ainsi que le niveau, la malédiction et (pour les baguettes) les charges de cet objet précis.
- Armes et armures : le niveau et la malédiction de cet objet précis. Un enchantement ou un glyphe apparaît dans le nom dès le début.
- Toujours connus : les armes à distance, dont le {boomerang}, la nourriture, les graines et les clés. La {magicMissile} est toujours reconnue comme ce type de baguette.

{table.start}

Le dernier type inconnu s'identifie tout seul : après {potions.after} des {potions.kinds} potions, {scrolls.after} des {scrolls.kinds} parchemins, {wands.after} des {wands.kinds} baguettes ou {rings.after} des {rings.kinds} anneaux.

## Potions {#potions}

Boire n'importe quelle potion l'identifie. La lancer n'en identifie que certaines :

{table.throwing}

## Parchemins {#scrolls}

Lire un parchemin l'identifie, sauf le {mirrorImage} quand il n'y a de place pour aucune image. Un parchemin qui vous demande de choisir un objet est identifié dès que vous le lisez. Si c'est cette lecture qui l'a identifié et que vous ne choisissez rien, une confirmation vous est demandée : soit le parchemin est consommé, soit vous revenez choisir. Si vous connaissiez déjà le type, annuler rend le parchemin à votre sac à dos.

## Baguettes {#wands}

- La première utilisation révèle de quel type il s'agit.
- Utiliser une baguette sans charge révèle aussi son niveau.
- Après {wand.uses} tirs qui consomment une charge, tout est connu sur cette baguette.

## Anneaux {#rings}

- Enfiler un anneau révèle s'il est maudit.
- Un voleur en connaît immédiatement le type.
- Après avoir été porté pendant {ring.turns} tours, tout est connu sur cet anneau.

## Armes et armures {#weapons-armor}

- Équiper l'objet révèle s'il est maudit.
- Une arme révèle son niveau après {weapon.hits} coups qui touchent.
- Une armure révèle son niveau après {armor.hits} coups physiques reçus.

Le compte appartient à l'objet et se conserve quand vous le retirez.

## Autres moyens {#other-ways}

- Le {identifyScroll} fait tout connaître d'un objet.
- Le {wellOfAwareness} ne fonctionne qu'une fois. Y boire identifie tout ce que vous portez, et ne révèle que les malédictions de ce que vous transportez. Y jeter un objet identifie cet objet à la place.
- Le {upgradeScroll} montre que l'objet n'est pas maudit, mais pas son niveau. Sur un objet cassé, il se contente de le réparer et de lever la malédiction.
- Déjà identifiés : les armes et armures vendues en boutique, les récompenses de quête du {ghost}, du {wandmaker} et du {imp}, et l'arme que laisse tomber une {statue}.

## Niveaux des objets trouvés {#found-levels}

Un objet généré au hasard peut être au-dessus ou au-dessous du niveau normal. Pour les armes, les armures et les anneaux, un niveau inférieur à zéro issu de ce tirage s'accompagne d'une malédiction. Les baguettes ne sont jamais sous zéro. Les armes et armures qui reposent dans la salle du {ratKing} peuvent être sous zéro sans être maudites. Les armes et armures tombées au hasard sont créées par deux, et celle dont la force requise convient le mieux est gardée ; le tableau donne les chances pour un seul objet. L'{haggler} et l'{thorns} ne sont jamais générés au hasard : le {thief}, le {bandit} et le {dm300} les laissent tomber, et les ossements d'un héros précédent peuvent aussi contenir l'un de ceux que ce héros portait, lequel est maudit. Ils sont toujours +{ring.fixed} et entièrement identifiés quand on les ramasse.

{table.found}

## Objets maudits : comment les retirer {#cursed}

Une arme, une armure ou un anneau maudit ne peut pas être retiré. Pour vous en libérer :

- Lisez un {removeCurse}. Il agit sur tout ce que vous portez et sur les objets de votre sac à dos, mais pas sur ceux rangés dans d'autres sacs.
- Améliorez l'objet : {upgradeScroll}, arme choisie lors d'un reforgeage avec l'{shortSword}, baguette restante après une fusion, ou baguette choisie en désenchantant une {magicMissile}.
- Utilisez un {enchantScroll} sur une arme de mêlée, le {boomerang} ou une armure.
- Buvez au {wellOfHealth}, ou soyez ramené à la vie par un {ankh} : les deux libèrent ce que vous portez.

Au sujet des objets maudits :

- Vous découvrez une malédiction en équipant l'objet, ou plus tôt grâce à l'identification.
- Une fois que vous le savez maudit, il se vend à moitié prix. Il ne peut pas être vendu tant qu'il est équipé. Le {blacksmith} le refuse.
- Une pièce d'équipement laissée dans les ossements d'un héros précédent est maudite, sauf les armes à distance tenues en main ; le {boomerang} est maudit lui aussi. Son niveau est inconnu et vaut au plus (étage − {bones.plus}) × {bones.times} ÷ {bones.per}, arrondi à l'entier inférieur, plus {bones.plus}. Ouvrir des ossements contenant un objet maudit fait apparaître un {wraith} sur cette case ; si la case est occupée (par exemple parce que vous vous tenez dessus), vous perdez à la place la moitié de votre santé actuelle, arrondie à l'entier inférieur.
- Le {imp} donne un anneau à la fois amélioré et maudit.

## Niveau négatif {#negative-level}

La malédiction et le niveau négatif sont deux choses distinctes : un objet peut avoir l'une sans l'autre. Chaque niveau sous zéro annule une amélioration.

- Arme de rang {weapon.tier} : dégâts minimaux −{weapon.min}, maximaux −{weapon.max}, force requise +{weapon.str}.
- Armure de rang {armor.tier} : dégâts absorbés au maximum −{armor.block}, sans jamais descendre sous zéro, force requise +{armor.str}.
- Anneau : l'effet est inversé. Un {accuracyRing} à deux niveaux sous zéro ne laisse que {ring.accuracy} de votre précision.
- Seuls les objets améliorés s'usent : ceux-ci ne se cassent donc jamais.
