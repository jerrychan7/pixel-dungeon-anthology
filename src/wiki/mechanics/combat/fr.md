<!-- en: 8a37b421b978 -->
## L'ordre d'une attaque {#attack-order}

Les attaques de mêlée comme les lancers se déroulent ainsi :

- Le jeu détermine si l'attaque touche. Un coup manqué met fin à l'attaque.
- L'armure de la cible est tirée au sort : la quantité qu'elle absorbe cette fois.
- Les dégâts de l'attaquant sont tirés au sort, puis on en retire la quantité absorbée, sans descendre sous zéro.
- Les suppléments de l'attaquant : l'enchantement de l'arme, les dégâts de combo du {gladiator}, les charges de baguette du {battlemageName}, etc.
- Les effets de la cible : les dégâts supplémentaires de l'{assassinName} contre un monstre qui ne l'a pas remarqué ; quand le héros est touché, l'{ringThorns}, l'{earthroot} et le glyphe de l'armure.
- La résistance ou l'immunité à cette source réduit les dégâts, puis la santé est perdue.

Avec une baguette, aucun tirage ne décide si le coup touche, et l'armure ne réduit pas leurs dégâts.

## Toucher ou manquer {#hit-chance}

Chaque camp tire un nombre au hasard entre zéro et sa propre précision (ou esquive). L'attaque touche si le nombre de l'attaquant n'est pas inférieur à celui du défenseur.

| Esquive comparée à la précision | Attaque normale | Attaque magique |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

La formule, avec la précision A et l'esquive D :

- Quand A vaut au moins D, les chances de toucher sont de 1 − D ÷ (2 × A). Par exemple, une précision de {ex.hit.attack} contre une esquive de {ex.hit.defense} donne {ex.hit.chance} de chances de toucher.
- Quand A est inférieur à D, les chances de toucher sont de A ÷ (2 × D). Par exemple, une précision de {ex.hit.attack} contre une esquive de {ex.miss.defense} donne {ex.miss.chance} ; en attaque magique, {ex.miss.magic}.

Pour les attaques magiques des monstres, le nombre de l'attaquant est multiplié ainsi : {magicFactor}. Il s'agit du regard de l'{eye} (même au contact), ainsi que, à distance, de l'éclair du {shaman}, de la flèche des ténèbres du {warlock} et de l'attaque du {burningFist} (ces trois-là attaquent normalement au contact). L'armure ne réduit pas les attaques magiques, et l'{ringThorns}, l'{earthroot} et les glyphes d'armure n'agissent pas sur elles.

Les chances de toucher et d'être touché pour chaque monstre figurent sur la [page des monstres](page:monsters).

## Attaques surprises {#surprise}

Si un monstre ne vous avait pas remarqué à son dernier tour, son esquive compte pour zéro et vous touchez à coup sûr. Cela vaut pour les monstres endormis, les monstres qui ne pouvaient pas vous voir derrière une porte ou un angle, et les attaques portées tant que vous avez l'effet {invisibility}. Être touché ne fait pas qu'il vous remarque aussitôt : il faut d'abord que son tour arrive. Un monstre sous l'effet {paralysis} ou {frost} a lui aussi une esquive nulle. La {mimic} et le {wraith} vous remarquent dès leur apparition.

L'{assassinName} inflige des dégâts supplémentaires à un monstre qui ne l'a pas remarqué. Les dégâts désignent ici ce qui reste après l'armure et les suppléments de l'attaquant. Le supplément est un nombre compris entre un et ces dégâts moins un, par exemple {assassin.extra} pour {assassin.damage} points de dégâts ; avec de très faibles dégâts, il est de {assassin.small}, même quand l'armure a tout absorbé. Ne subissent pas ce supplément : {exempt}.

{yog} lui-même compte toujours comme ne vous ayant pas remarqué : toute attaque contre lui touche.

## Votre précision et votre esquive {#accuracy-evasion}

Un héros de niveau un a une précision de {hero.accuracy} et une esquive de {hero.evasion}, et gagne respectivement {level.accuracy} et {level.evasion} à chaque niveau. Par exemple, la précision au niveau {ex.level} est de {ex.levelAccuracy}.

Additionnez d'abord : un {rogue} qui porte une armure avec un excès de force gagne {rogueEvasion} point d'esquive par point en trop. Multipliez ensuite par les facteurs suivants et arrondissez à l'entier inférieur :

- Chaque niveau de l'{ringAccuracy} : précision {ring.accuracy}. Chaque niveau de l'{ringEvasion} : esquive {ring.evasion}. Les niveaux se multiplient entre eux ; par exemple, un anneau de précision +{ex.ringLevel} donne {ex.ringTwice}.
- La précision propre à chaque arme figure sur la [page des armes](page:weapons). Sur une arme équilibrée pour la précision avec une {weightstone}, la précision est multipliée une fois de plus : {imbue.accuracy}.
- Lancer sur un ennemi adjacent : précision {adjacentThrow}.
- Quand le {warrior} lance, la force requise compte comme supérieure de {warrior.throw} pour la précision. Quand la {huntress} lance, elle compte comme inférieure de {huntress.throw} pour la précision et la vitesse.
- Tant que vous avez l'effet {paralysis} : esquive {paralysed}.
- Un {freerunnerName} qui n'est pas affamé, qui a assez de force pour l'armure portée et qui est en pleine action, par exemple un déplacement : esquive {freerunner.evasion}.

Exemples détaillés :

- Un héros de niveau {ex.level} avec un anneau de précision +{ex.ringLevel} a une précision de {ex.ringAccuracy}.
- Un {rogue} de niveau un, avec un excès de force de {ex.rogueSpare} pour son armure et un anneau d'évasion de niveau un, a une esquive de {ex.rogueEvasion}.

## Armure {#armor}

Chaque fois que vous êtes touché, l'armure absorbe un nombre entier compris entre zéro et sa valeur d'armure, tous avec la même probabilité. Valeur d'armure = rang × ({armor.tier} + niveau d'amélioration, plus {armor.glyph} avec un glyphe). Par exemple, une {plate} +{ex.plate.level} avec un glyphe, de rang {ex.plate.tier}, a une valeur d'armure de {ex.plate.value}. Une armure cassée compte comme non améliorée. L'effet {barkskin} s'ajoute à la valeur d'armure.

L'armure des monstres est tirée au sort de la même façon. Les lancers de la {sniper} ignorent l'armure de la cible.

L'armure n'absorbe pas les dégâts qui ne sont pas un coup : gaz, feu, poison, faim et autres. Trois exceptions utilisent aussi la valeur d'armure :

- Le piège agrippant : l'intensité du saignement est réduite d'un nombre compris entre zéro et la moitié de la valeur d'armure.
- L'explosion d'une {bomb} : les dégâts sont réduits d'un nombre allant de zéro jusqu'à la valeur d'armure, celle-ci exclue.
- L'explosion d'un {skeleton} qui meurt : les dégâts sont réduits d'un nombre compris entre zéro et la moitié de la valeur d'armure.

## Vos dégâts {#damage}

- À mains nues : toujours {unarmed.weak} tant que la force ne dépasse pas {unarmed.threshold} ; avec {unarmed.strength} points de force, {unarmed.strong}.
- Avec une arme : entre le minimum et le maximum de l'arme, les valeurs du milieu étant plus fréquentes que les extrêmes. Voir la [page des armes](page:weapons).
- Avec plus de force que l'arme n'en requiert, ajoutez un nombre compris entre zéro et l'excès de force. La {huntress} n'en profite qu'au lancer, les autres classes seulement en mêlée.
- Sous l'effet {fury}, les dégâts tirés sont multipliés ainsi : {fury.factor} (arrondi à l'entier inférieur), et l'armure est retirée ensuite. Par exemple, un tirage de {ex.rolled} contre une absorption de {ex.blocked} inflige {ex.plain} points de dégâts en temps normal et {ex.furious} sous cet effet. Un {berserkerName} y entre après avoir perdu de la santé, quelle qu'en soit la cause, s'il lui reste {fury.health} de sa santé maximale ou moins ; l'effet cesse quand sa santé repasse au-dessus de ce seuil.
- Un {battlemageName} qui frappe avec une baguette ajoute les charges actuelles de la baguette. Quand le coup inflige des dégâts et que la baguette n'est pas pleine, une charge est d'abord rendue ; une baguette pleine perd à la place de la durabilité en plus. Par exemple, une {missileWand} pleine avec {mage.charges} charges ajoute {mage.extra}.
- Un {gladiator} qui enchaîne les coups avec une arme de mêlée inflige des dégâts supplémentaires : voir le tableau des combos ci-dessous.

### Tableau des combos {#combo}

Un {gladiator} qui enchaîne les coups avec une arme de mêlée obtient des dégâts supplémentaires à partir du coup {combo.from}. Si le délai avant le coup suivant dépasse le nombre de tours du tableau, le compte repart de zéro.

| Coup | Supplément | Tours max avant le suivant |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Chaque coup suivant ajoute {combo.step} de plus et laisse {combo.shrink} tour de moins. Par exemple, {ex.combo.damage} points de dégâts au coup {combo.last} en ajoutent {ex.combo.extra}. Avec un coup par tour, le combo s'arrête au coup {combo.last} ; les armes qui demandent plus de {combo.window1} tour par coup ne permettent pas de combo.

## Force insuffisante {#low-strength}

Comptez de combien de points la force requise d'un objet dépasse votre force ; chaque point se multiplie avec les autres. L'arme et l'armure sont comptées séparément.

| Points manquants | Arme : précision restante | Arme : durée d'attaque |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Points manquants | Armure : esquive restante | Armure : durée de marche |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Par exemple, un héros de niveau un à qui il manque deux points a une précision de {ex.shortAccuracy}. Le manque de force ne réduit ni les dégâts de l'arme ni la valeur d'armure.

## Vitesse d'attaque {#attack-speed}

Une attaque prend la durée propre à l'arme (un tour à mains nues, voir la [page des armes](page:weapons)), multipliée par :

- La pénalité de force ci-dessus.
- Une arme équilibrée pour la vitesse : {imbue.speed}.
- Pour un {berserkerName} entouré d'au moins {berserker.from} créatures dans les huit cases voisines, chacune d'elles retire {berserker.share} à la durée de l'attaque de mêlée, amie ou ennemie. Avec deux créatures, la durée est de {berserker.two} ; avec les huit cases occupées, de {berserker.eight}.
- Chaque niveau de l'{ringHaste} rend toutes vos actions plus rapides : {ring.haste}.
- Tant que vous avez l'effet {slowName}, la durée est multipliée par (1 + tours restants ÷ {slow.divisor}) : {slow.factor} avec {slow.turns} tours restants, {slow.halfFactor} avec {slow.half}.
- Un lancer réussi d'une {sniper} ou d'un {battlemageName} marque la cible ; le lancer suivant sur elle prend {sniperMark} de la durée. La marque ne dure que {markLasts} de la durée d'attaque habituelle de l'arme : relancez donc aussitôt.

Par exemple, une {spear} demande {ex.spear.fit} tour par coup avec assez de force, et {ex.spear.short} avec un point de moins.

L'effet {crippleName} n'affecte que la marche (durée {cripple}), pas l'attaque. Un {freerunnerName} qui n'est pas affamé et a assez de force pour l'armure portée court à une vitesse de {freerunner.speed}.
