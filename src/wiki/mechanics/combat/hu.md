<!-- en: 8a37b421b978 -->

## Egy támadás menete {#attack-order}

A közelharci támadás és a dobás egyaránt így zajlik:

- Találatdobás. Ha nem talál, a támadás véget ér.
- A célpont páncéldobása: ennyit nyel el most.
- A támadó sebzésdobása, amelyből levonódik az elnyelt érték, de nem mehet nulla alá.
- A támadó többletei: a fegyver bűbája, a {gladiator} kombósebzése, a {battlemageName} pálcatöltetei és így tovább.
- A célponton érvényesülő hatások: az {assassinName} többletsebzése az őt még észre nem vett szörny ellen; ha a hőst éri találat, a {ringThorns}, a {earthroot} és a páncél varázsjele.
- A sebzés forrása elleni ellenállás vagy immunitás csökkenti a sebzést, ezután fogy az életerő.

A pálcáknál nincs találatdobás, és a páncél nem csökkenti a sebzésüket.

## Eltalálod-e {#hit-chance}

Mindkét fél választ egy véletlenszerű számot nulla és a saját pontossága (vagy kitérése) között. A támadás talál, ha a támadó száma nem kisebb a védekezőénél.

| Kitérés a pontossághoz képest | Normál támadás | Mágikus támadás |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

A képlet, ahol A a pontosság és D a kitérés:

- Ha A legalább akkora, mint D, a találati esély 1 − D ÷ (2 × A). Például {ex.hit.attack} pontosság {ex.hit.defense} kitérés ellen {ex.hit.chance} eséllyel talál.
- Ha A kisebb, mint D, a találati esély A ÷ (2 × D). Például {ex.hit.attack} pontosság {ex.miss.defense} kitérés ellen {ex.miss.chance} esélyt ad, mágikus támadásként pedig {ex.miss.magic} esélyt.

A szörnyek mágikus támadásainál a támadó száma {magicFactor} szorzót kap: ilyen a {eye} tekintete (akkor is, ha melletted van), valamint távolról a {shaman} villáma, a {warlock} árnynyila és az {burningFist} támadása (ez a három szomszédos mezőről normál módon támad). A mágikus támadást a páncél nem csökkenti, és a {ringThorns}, a {earthroot} és a páncél varázsjelei sem hatnak rá.

Az egyes szörnyek elleni és a tőlük elszenvedett találatok esélye a [szörnyek oldalán](page:monsters) olvasható.

## Meglepetésszerű támadás {#surprise}

Ha egy szörny az utolsó körében még nem vett észre téged, a kitérése nullának számít, és mindig eltalálod. Ez érvényes az alvó szörnyekre, azokra, amelyek ajtó vagy sarok mögül nem láthattak, és azokra a támadásokra, amelyek közben ez a hatás van rajtad: {invisibility}. A találattól nem vesz észre azonnal: előbb sorra kell kerülnie. Annak a szörnynek is nulla a kitérése, amelyen ez a hatás van: {paralysis} vagy {frost}. Az {mimic} és a {wraith} azonnal észrevesz, amint megjelenik.

Az {assassinName} többletsebzést okoz annak a szörnynek, amelyik még nem vette észre. A sebzés itt azt jelenti, ami a páncél és a támadó többletei után marad. A többlet egy szám egytől ennél a sebzésnél eggyel kisebb értékig, például {assassin.damage} sebzésnél {assassin.extra}; nagyon kis sebzésnél {assassin.small}, akkor is, ha a páncél mindent elnyelt. Ezek nem kapják meg a többletet: {exempt}.

Maga a {yog} mindig úgy számít, mintha nem vett volna észre: minden ellene indított támadás talál.

## A pontosságod és a kitérésed {#accuracy-evasion}

Az első szintű hős pontossága {hero.accuracy}, kitérése {hero.evasion}, és minden szinttel {level.accuracy}, illetve {level.evasion} ponttal nő. Például a pontosság {ex.level}. hősszinten {ex.levelAccuracy}.

Előbb jön az összeadás: a {rogue} fölös erővel viselt páncélban minden fölös pontért {rogueEvasion} kitérést kap. Utána szorozz az alábbiakkal, majd kerekíts lefelé:

- A {ringAccuracy} minden szintje: pontosság {ring.accuracy}. A {ringEvasion} minden szintje: kitérés {ring.evasion}. A szintek hatása összeszorzódik, például egy +{ex.ringLevel} szintű pontossággyűrű {ex.ringTwice}.
- Minden fegyver saját pontossága a [fegyverek oldalán](page:weapons) látható. Ha a fegyvert ezzel: {weightstone}, pontosságra egyensúlyoztad ki, a pontosság még egyszer szorzódik: {imbue.accuracy}.
- Szomszédos ellenségre dobva: pontosság {adjacentThrow}.
- Ha a {warrior} dob, a pontosságnál az erőigény {warrior.throw} ponttal nagyobbnak számít. Ha a {huntress} dob, a pontosságnál és a sebességnél {huntress.throw} ponttal kisebbnek számít.
- Amíg ez a hatás van rajtad: {paralysis}, a kitérés {paralysed}.
- A {freerunnerName}, ha nem éhezik, elég erős a viselt páncélhoz, és éppen valamilyen cselekvés, például mozgás közben van: kitérés {freerunner.evasion}.

Példák:

- Egy {ex.level}. szintű hős pontossága +{ex.ringLevel} szintű pontossággyűrűvel {ex.ringAccuracy}.
- Egy első szintű {rogue}, akinek a páncéljánál {ex.rogueSpare} pont fölös ereje van, és első szintű kijátszás gyűrűjét visel, {ex.rogueEvasion} kitéréssel rendelkezik.

## Páncél {#armor}

Minden téged érő találatnál a páncél nulla és a páncélértéke közötti egész számot nyel el, mindegyiket egyforma eséllyel. Páncélérték = fokozat × ({armor.tier} + fejlesztési szint, varázsjellel még {armor.glyph}). Például egy varázsjeles, +{ex.plate.level} szintű {plate}, amely {ex.plate.tier}. fokozatú, {ex.plate.value} páncélértékű. A törött páncél nem fejlesztettnek számít. A {barkskin} hozzáadódik a páncélértékhez.

A szörnyek páncélját ugyanígy dobja ki a játék. Az {sniper} dobásai figyelmen kívül hagyják a célpont páncélját.

A páncél nem nyeli el a nem találatból eredő sebzést: gázokat, égést, mérget, éhséget és hasonlókat. Három kivétel szintén a páncélértéket használja:

- A szorító csapda: a vérzés erőssége egy nulla és a páncélérték fele közötti számmal csökken.
- A {bomb} robbanása: a sebzés egy nullától a páncélértékig terjedő, de azt el nem érő számmal csökken.
- A haldokló {skeleton} robbanása: a sebzés egy nulla és a páncélérték fele közötti számmal csökken.

## A sebzésed {#damage}

- Fegyver nélkül: amíg az erőd legfeljebb {unarmed.threshold}, mindig {unarmed.weak}; {unarmed.strength} erőnél {unarmed.strong}.
- Fegyverrel: a fegyver legkisebb és legnagyobb sebzése között, a középső értékek gyakrabban fordulnak elő, mint a szélsők. Lásd a [fegyverek oldalát](page:weapons).
- Ha erősebb vagy, mint amennyit a fegyver kér, ehhez hozzáadódik egy nulla és a fölös pontok száma közötti szám. A {huntress} ezt csak dobáskor kapja meg, a többi kaszt csak közelharcban.
- Amíg ez a hatás van rajtad: {fury}, a kidobott sebzés {fury.factor} (lefelé kerekítve), és a páncél ezután vonódik le. Például {ex.rolled} kidobott sebzés {ex.blocked} elnyelt ellen rendesen {ex.plain}, haragban {ex.furious} sebzést okoz. A {berserkerName} akkor kerül ebbe az állapotba, ha bármilyen okból életerőt veszít, és a maximális életerő {fury.health}-a vagy kevesebb marad; az állapot megszűnik, amikor az életerő ismét e fölött van.
- A pálcával eltaláló {battlemageName} sebzéséhez hozzáadódnak a pálca jelenlegi töltetei. Ha a találat sebzést okoz, és a pálca nincs tele, előbb visszatöltődik egy töltet; a teli pálca ehelyett a tartósságából veszít többet. Például egy teli, {mage.charges} töltetű {missileWand} {mage.extra} sebzést ad hozzá.
- A közelharci fegyverrel sorozatban eltaláló {gladiator} többletsebzést okoz: lásd az alábbi kombótáblázatot.

### Kombótáblázat {#combo}

A közelharci fegyverrel sorozatban eltaláló {gladiator} {combo.from}. találattól kezdve kap többletsebzést. Ha a következő találatig több kör telik el, mint amennyi a táblázatban áll, a számolás újraindul.

| Találat | Többlet | Legfeljebb ennyi kör a következőig |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Ezután minden további találat még {combo.step}-ot ad hozzá, és {combo.shrink} körrel kevesebb időt enged. Például {ex.combo.damage} sebzéshez {combo.last}. találatnál {ex.combo.extra} többlet jár. Körönként egy találattal a sorozat {combo.last}. találatnál ér véget; az a fegyver, amelynek egy találata több mint {combo.window1} kör, nem tud sorozatot építeni.

## Kevés erő {#low-strength}

Számold meg, hány ponttal nagyobb egy tárgy erőigénye az erődnél; minden pont hatása összeszorzódik. A fegyver és a páncél külön számít.

| Hiányzó pont | Fegyver: megmaradó pontosság | Fegyver: támadás ideje |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Hiányzó pont | Páncél: megmaradó kitérés | Páncél: járás ideje |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Például egy első szintű hős, akinek két pont hiányzik, {ex.shortAccuracy} pontossággal rendelkezik. A kevés erő nem csökkenti sem a fegyver sebzését, sem a páncélértéket.

## Támadási sebesség {#attack-speed}

Egy támadás a fegyver saját idejébe telik (fegyver nélkül egy körbe, lásd a [fegyverek oldalát](page:weapons)), és ez szorzódik a következőkkel:

- A kevés erő fenti büntetése.
- A sebességre kiegyensúlyozott fegyver: {imbue.speed}.
- Ha a {berserkerName} körüli nyolc mezőn legalább {berserker.from} lény áll, mindegyik {berserker.share} részt levesz a közelharci támadás idejéből, akár barát, akár ellenség. Két lénnyel az idő {berserker.two}, mind a nyolc mező foglaltsága esetén {berserker.eight}.
- A {ringHaste} minden szintje mellett minden cselekvésed {ring.haste} gyorsaságú.
- Amíg ez a hatás van rajtad: {slowName}, az idő szorzója (1 + hátralévő körök ÷ {slow.divisor}): {slow.factor}, ha {slow.turns} kör van hátra, {slow.halfFactor}, ha {slow.half}.
- Az {sniper} vagy a {battlemageName} dobott találata megjelöli a célpontot; a rá irányuló következő dobás ideje {sniperMark}. A jelölés csak a fegyver szokásos támadási idejéig tart, {markLasts} szorzóval, ezért dobj újra azonnal.

Például egy {spear} találatonként {ex.spear.fit} körbe telik elég erővel, és {ex.spear.short} körbe, ha egy pont hiányzik.

Ez a hatás: {crippleName}, csak a járást érinti (idő {cripple}), a támadást nem. A {freerunnerName}, ha nem éhezik, és elég erős a viselt páncélhoz, {freerunner.speed} sebességgel fut.
