<!-- en: 8a37b421b978 -->

## Ordo de unu atako {#attack-order}

Proksimbatalaj atakoj kaj ĵetoj ambaŭ okazas jene:

- Hazardo decidas, ĉu la atako trafas. Maltrafo finas la atakon.
- Hazardo decidas, kiom la defendaĵo de la celo sorbas ĉi-foje.
- Hazardo decidas la damaĝon de la atakanto, kaj la sorbita kvanto estas subtrahata, sed ne sub nulon.
- Aldonoj de la atakanto: ensorĉo de la armilo, la frapara damaĝo de la specialiĝo {gladiator}, la ŝargoj de la vergo ĉe la specialiĝo {battlemageName} kaj tiel plu.
- Efikoj de la celo: la kroma damaĝo de la specialiĝo {assassinName} al monstro, kiu ne rimarkis ĝin; kiam la heroo estas trafata, {ringThorns}, {earthroot} kaj la skribaĵo de la defendaĵo.
- Rezisto aŭ imuneco al ĉi tiu fonto malpliigas la damaĝon, poste sano perdiĝas.

Ĉe vergoj ne estas hazarda decido pri trafo, kaj defendaĵo ne malpliigas ilian damaĝon.

## Ĉu vi trafas {#hit-chance}

Ĉiu flanko prenas hazardan nombron inter nulo kaj sia precizo (aŭ evito). La atako trafas, se la nombro de la atakanto ne estas pli malalta ol tiu de la defendanto.

| Evito kompare kun precizo | Ordinara atako | Magia atako |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

La formulo, kun precizo A kaj evito D:

- Kiam A estas almenaŭ D, la ŝanco trafi estas 1 − D ÷ (2 × A). Ekzemple, precizo {ex.hit.attack} kontraŭ evito {ex.hit.defense} donas ŝancon trafi de {ex.hit.chance}.
- Kiam A estas sub D, la ŝanco trafi estas A ÷ (2 × D). Ekzemple, precizo {ex.hit.attack} kontraŭ evito {ex.miss.defense} donas {ex.miss.chance}; ĉe magia atako, {ex.miss.magic}.

Ĉe magiaj atakoj de monstroj la nombro de la atakanto estas {magicFactor}: tio validas por la rigardo de la monstro {eye} (ankaŭ de apude), kaj de malproksime por la fulmo de la monstro {shaman}, la ombrosago de la monstro {warlock} kaj la atako de la monstro {burningFist} (ĉi tiuj tri atakas ordinare de apude). Defendaĵo ne malpliigas magiajn atakojn, kaj {ringThorns}, {earthroot} kaj skribaĵoj de defendaĵoj ne efikas kontraŭ ili.

La ŝancoj trafi kaj esti trafita por ĉiu monstro estas sur la [paĝo pri monstroj](page:monsters).

## Surprizaj atakoj {#surprise}

Se monstro ne rimarkis vin dum sia lasta tempero, ĝia evito validas kiel nulo kaj vi ĉiam trafas. Tio inkluzivas dormantajn monstrojn, monstrojn, kiuj ne povis vidi vin malantaŭ pordo aŭ angulo, kaj atakojn, dum vi havas la efikon {invisibility}. Trafo ne tuj igas ĝin rimarki vin: unue devas veni ĝia tempero. Monstro kun la efiko {paralysis} aŭ {frost} ankaŭ havas nulan eviton. La monstroj {mimic} kaj {wraith} rimarkas vin, tuj kiam ili aperas.

La specialiĝo {assassinName} faras kroman damaĝon al monstro, kiu ne rimarkis la heroon. La damaĝo ĉi tie estas tio, kio restas post la defendaĵo kaj la aldonoj de la atakanto. La kromaĵo estas nombro de unu ĝis unu malpli ol tiu damaĝo, ekzemple {assassin.extra} ĉe {assassin.damage} poentoj da damaĝo; ĉe tre malgranda damaĝo ĝi estas {assassin.small}, ankaŭ kiam la defendaĵo sorbis ĉion. La kroman damaĝon ne ricevas: {exempt}.

Pri la monstro {yog} mem ĉiam validas, ke ĝi ne rimarkis vin: ĉiu atako kontraŭ ĝi trafas.

## Via precizo kaj evito {#accuracy-evasion}

Heroo de la unua nivelo havas precizon {hero.accuracy} kaj eviton {hero.evasion}, kaj kun ĉiu nivelo ricevas po {level.accuracy} kaj {level.evasion}. Ekzemple, la precizo ĉe la nivelo {ex.level} estas {ex.levelAccuracy}.

Unue adiciu: heroo {rogue}, kiu portas defendaĵon kun superflua povo, ricevas po {rogueEvasion} da evito por ĉiu superflua poento. Poste multipliku per la jenaj kaj rondigu malsupren:

- Ĉiu nivelo de la aĵo {ringAccuracy}: precizo {ring.accuracy}. Ĉiu nivelo de la aĵo {ringEvasion}: evito {ring.evasion}. La niveloj multiplikiĝas unu kun alia, ekzemple ringo de precizo +{ex.ringLevel} donas {ex.ringTwice}.
- La propra precizo de ĉiu armilo estas sur la [paĝo pri armiloj](page:weapons). Ĉe armilo ekvilibrigita por precizo per {weightstone}, la precizo estas multiplikata ankoraŭ unu fojon: {imbue.accuracy}.
- Ĵeto al apuda malamiko: precizo {adjacentThrow}.
- Kiam heroo {warrior} ĵetas, por la precizo la povo-postulo validas kiel pli alta je {warrior.throw}. Kiam heroino {huntress} ĵetas, por la precizo kaj rapido ĝi validas kiel pli malalta je {huntress.throw}.
- Dum vi havas la efikon {paralysis}: evito {paralysed}.
- Heroo {freerunnerName}, kiu ne estas malsatega, estas sufiĉe forta por la surmetita defendaĵo kaj estas meze de ago, ekzemple moviĝo: evito {freerunner.evasion}.

Kalkulitaj ekzemploj:

- Heroo de la nivelo {ex.level} kun ringo de precizo +{ex.ringLevel} havas precizon {ex.ringAccuracy}.
- Heroo {rogue} de la unua nivelo kun {ex.rogueSpare} poentoj de superflua povo en la defendaĵo kaj ringo de evito de la unua nivelo havas eviton {ex.rogueEvasion}.

## Defendaĵo {#armor}

Ĉiufoje, kiam vi estas trafata, la defendaĵo sorbas entjeron de nulo ĝis sia defendpovo, ĉiujn kun la sama ŝanco. Defendpovo = rango × ({armor.tier} + nivelo de plibonigo, plus {armor.glyph} kun skribaĵo). Ekzemple, {plate} +{ex.plate.level} kun skribaĵo, de rango {ex.plate.tier}, havas defendpovon {ex.plate.value}. Rompita defendaĵo validas kiel neplibonigita. La efiko {barkskin} aldoniĝas al la defendpovo.

La defendado de monstroj estas decidata same. La ĵetoj de la specialiĝo {sniper} ignoras la defendpovon de la celo.

Defendaĵo ne sorbas damaĝon, kiu ne estas trafo: gasojn, brulon, venenon, malsaton kaj similajn. Ankaŭ tri esceptoj uzas la defendpovon:

- La tenanta kaptilo: la forto de la sangado malpliiĝas je nombro de nulo ĝis duono de la defendpovo.
- Eksplodo de la aĵo {bomb}: la damaĝo malpliiĝas je nombro de nulo ĝis la defendpovo, sed sub la defendpovo.
- La eksplodo de mortanta monstro {skeleton}: la damaĝo malpliiĝas je nombro de nulo ĝis duono de la defendpovo.

## Via damaĝo {#damage}

- Sen armilo: ĉiam {unarmed.weak}, dum la povo estas maksimume {unarmed.threshold}; kun {unarmed.strength} poentoj de povo ĝi estas {unarmed.strong}.
- Kun armilo: inter la minimumo kaj maksimumo de la armilo, mezaj valoroj pli ofte ol la ekstremaj. Vidu la [paĝon pri armiloj](page:weapons).
- Kun superflua povo (pli, ol la armilo postulas) aldoniĝas nombro de nulo ĝis la superfluaj poentoj. Heroino {huntress} ricevas tion nur ĉe ĵetoj, aliaj klasoj nur en proksima batalo.
- Sub la efiko {fury} la hazarda damaĝo estas {fury.factor} (rondigita malsupren), kaj la defendpovo estas subtrahata poste. Ekzemple, se la hazardo donas {ex.rolled} kaj la defendaĵo sorbas {ex.blocked}, vi normale faras {ex.plain} kaj sub furiozo {ex.furious} poentojn da damaĝo. Heroo {berserkerName} eniras tiun staton, kiam pro ajna kaŭzo ĝi perdas sanon kaj restas kun maksimume {fury.health} de la maksimuma sano; la stato finiĝas, kiam la sano denove estas super tio.
- Heroo {battlemageName}, kiu trafas per vergo, aldonas la nunajn ŝargojn de la vergo. Kiam la bato faras damaĝon kaj la vergo ne estas plena, unue reŝargiĝas unu ŝargo; plena vergo anstataŭe perdas kroman fortikecon. Ekzemple, plena {missileWand} kun {mage.charges} ŝargoj aldonas {mage.extra}.
- Heroo {gladiator}, kiu trafas plurfoje sinsekve per proksimbatala armilo, faras kroman damaĝon: vidu la tabelon de fraparoj sube.

### Tabelo de fraparoj {#combo}

Heroo {gladiator}, kiu trafas plurfoje sinsekve per proksimbatala armilo, ricevas kroman damaĝon ekde la bato {combo.from}. Se la tempo ĝis la sekva bato superas la temperojn en la tabelo, la kalkulo rekomenciĝas.

| Bato | Kromaĵo | Maksimumaj temperoj ĝis la sekva |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Ĉiu bato post tio aldonas pliajn {combo.step} kaj permesas {combo.shrink} temperojn malpli. Ekzemple, {ex.combo.damage} poentoj da damaĝo ĉe la bato {combo.last} aldonas {ex.combo.extra}. Kun unu bato en tempero la fraparo finiĝas ĉe la bato {combo.last}; armiloj, kiuj bezonas pli ol {combo.window1} temperojn por bato, ne povas fari fraparon.

## Nesufiĉa povo {#low-strength}

Kalkulu, je kiom da poentoj la povo-postulo de aĵo superas vian povon; ĉiu poento multiplikiĝas kun la antaŭaj. Armilo kaj defendaĵo estas kalkulataj aparte.

| Mankantaj poentoj | Armilo: restanta precizo | Armilo: ataktempo |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Mankantaj poentoj | Defendaĵo: restanta evito | Defendaĵo: tempo de paŝado |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Ekzemple, heroo de la unua nivelo, al kiu mankas du poentoj, havas precizon {ex.shortAccuracy}. Nesufiĉa povo ne malaltigas la damaĝon de armilo nek la defendpovon.

## Rapido de atako {#attack-speed}

Atako daŭras la propran tempon de la armilo (unu temperon sen armilo, vidu la [paĝon pri armiloj](page:weapons)), multiplikitan per:

- La supra puno pro nesufiĉa povo.
- Armilo ekvilibrigita por rapido: {imbue.speed}.
- Por heroo {berserkerName} kun almenaŭ {berserker.from} kreaĵoj en la ok ĉirkaŭaj ĉeloj: ĉiu el ili forprenas {berserker.share} de la tempo de proksimbatala atako, ĉu amiko, ĉu malamiko. Kun du la tempo estas {berserker.two}, kun ĉiuj ok ĉeloj okupitaj {berserker.eight}.
- Ĉiu nivelo de la aĵo {ringHaste} obligas la rapidon de ĉio, kion vi faras: {ring.haste}.
- Dum vi havas la efikon {slowName}, la tempo estas multiplikata per (1 + restantaj temperoj ÷ {slow.divisor}): {slow.factor}, kiam restas {slow.turns} temperoj, {slow.halfFactor}, kiam restas {slow.half}.
- Trafa ĵeto de la specialiĝo {sniper} aŭ {battlemageName} markas la celon; la sekva ĵeto al ĝi daŭras {sniperMark} de la tempo. La marko daŭras nur la kutiman ataktempon de la armilo {markLasts}, do ĵetu denove tuj.

Ekzemple, {spear} bezonas {ex.spear.fit} temperojn por bato kun sufiĉa povo kaj {ex.spear.short}, se mankas unu poento.

La efiko {crippleName} influas nur paŝadon (tempo {cripple}), ne atakon. Heroo {freerunnerName}, kiu ne estas malsatega kaj estas sufiĉe forta por la surmetita defendaĵo, kuras kun rapido {freerunner.speed}.
