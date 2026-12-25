<!-- en: 845a82434625 -->

## Sperto kaj niveloj de la heroo {#hero-levels}

Por iri de la nivelo L al la sekva necesas {xp.base} + {xp.step} × L poentoj de sperto: {xp.first} en la komenco. Superflua sperto transiras al la sekva nivelo. La aĵo {experiencePotion} donas precize tion, kio mankas ĝis la sekva nivelo. Revivigo per {ankh} forĵetas la sperton kolektitan por la sekva nivelo. La tabelo listigas nur kelkajn nivelojn; la formulo kovras la ceterajn.

{table.xp}

Ĉiu nivelo donas +{gain.health} al la maksimuma sano (kaj resanigas tiom), +{gain.attack} al precizo kaj +{gain.defense} al evito. Heroo komencas kun precizo {start.attack} kaj evito {start.defense}. Niveloj ne donas povon.

La komenca sano dependas de la klaso: vidu [herooj](page:heroes#compare).

## Rimarkado de kaŝitaj aferoj {#noticing}

Dum paŝado la heroo povas rimarki proksiman kaŝitan pordon aŭ kaptilon. La ŝanco por ĉiu kaŝita ĉelo kreskas ĝis la nivelo {awareness.last} kaj poste restas sama. Intenca priserĉo ĉiam trovas tion, kio estas kaŝita apud vi.

Ŝargo de konservita ludo kalkulas ĉi tiun ŝancon tiel, kvazaŭ la heroo estus de la nivelo {awareness.first}. Ĝin korektas nur posta pliniveliĝo al la nivelo {awareness.last} aŭ pli malalta, do ekde la nivelo {awareness.last} ĝi restas ĉe la komenca valoro.

{table.awareness}

## Sperto de monstroj {#monster-experience}

Monstro donas sperton nur, dum la nivelo de la heroo ne superas ĝian limon. Vi ricevas ĝin, ĉu vi mortigis la monstron, ĉu io alia. Hazardaj faligaĵoj daŭras, dum la heroo estas maksimume {loot.margin} nivelojn super tiu limo, kaj ĉesas, se la heroo estas pli alte; komparata estas la nivelo post la ricevo de la sperto de ĉi tiu monstro.

{table.mobs}

La monstro {mimic} fortiĝas en pli profundaj keletaĝoj kaj donas pli da sperto:

{table.mimic}

Sperton ne donas: {none}.

## Specialiĝoj {#subclasses}

Legado de la aĵo {tomeItem} donas specialiĝon; faligas ĝin {tengu} en la keletaĝo {tome.depth}. Kiel akiri la libron kaj kion faras ĉiu el la ok specialiĝoj: vidu [herooj](page:heroes#subclasses).

## Plibonigado de aĵoj {#upgrading}

La aĵo {upgradeScroll} efikas al armiloj, defendaĵoj, vergoj kaj ringoj. Ne plibonigeblas: {notUpgradable}, kaj ĵetarmiloj krom la bumerango. Plibonigo ankaŭ senmalbenigas la aĵon, restarigas la fortikecon kaj montras, ke la aĵo ne estas malbenita. Ĝi ne malkaŝas la nivelon de neidentigita aĵo. Ĉe rompita aĵo la skribrulaĵo nur riparas ĝin kaj senmalbenigas ĝin, sen aldoni nivelon.

{table.upgrade}

Aliaj manieroj aldoni nivelon:

- Post la tasko la {blacksmith} reforĝas unufoje: donu du aĵojn de la sama speco, ambaŭ identigitajn, nek malbenitajn, nek kun nivelo sub nulo. Tiu kun la pli alta nivelo estas plibonigata, kaj la alia estas detruata.
- Plibonigitan aĵon {shortSword} vi povas forreforĝi: ĝi estas eluzita, kaj alia proksimbatala armilo (ne la aĵo {boomerang}) estas plibonigata. Tio daŭras {reforge.turns} temperojn.
- Vergon vi povas kunfandi, kiam vi portas pli ol unu de ĝia speco. Nek tasko nek identigo necesas. La vergo, de kiu vi kunfandas, malaperas; tiu, kiun vi elektas, restas, je unu nivelo super la pli alta el la du. Tio daŭras {merge.turns} temperojn. La nivelo de la rezulto estas montrata nur, se ambaŭ niveloj estis konataj.
- Plibonigitan aĵon {magicMissile} vi povas malsorĉi: ĝi malaperas, kaj alia vergo, kiun vi elektas, estas plibonigata. Tio daŭras {disenchant.turns} temperojn.

## Perdo de ensorĉo {#enchantment-loss}

Plibonigo de ensorĉita armilo aŭ de defendaĵo kun skribaĵo povas forigi la ensorĉon aŭ skribaĵon. Por nivelo L antaŭ la plibonigo, la ŝanco estas (L − {loss.one}) / L. Tio neniam okazas ĉe la nivelo {loss.one} aŭ pli malalta. Niveloj super la tabelo sekvas la saman regulon. Reforĝo per {shortSword} ĉiam konservas la ensorĉon; la reforĝo de la {blacksmith} povas perdi ĝin same kiel ĉiu alia plibonigo. La aĵo {enchantScroll} efikas nur al proksimbatalaj armiloj, la aĵo {boomerang} kaj defendaĵoj: ĝi donas novan ensorĉon aŭ skribaĵon sen ŝanĝi la nivelon.

{table.loss}

## Fortikeco {#durability}

Eluziĝas nur plibonigitaj aĵoj. Armilo perdas unu uzon por ĉiu trafo, defendaĵo por ĉiu ricevita trafo, vergo por ĉiu pafo kaj ringo por ĉiu tempero da portado. Kiam vi konas la nivelon de aĵo, vi estas avertata, kiam ĝi baldaŭ rompiĝos kaj kiam ĝi rompiĝas; aĵo kun nekonata nivelo donas neniun averton. Ĝis ĝi estas riparita, rompita armilo, defendaĵo aŭ vergo efikas kiel neplibonigita, tamen la povo-postulo kaj la maksimumaj ŝargoj de vergo restas kiel post la plibonigoj; rompita ringo efikas kiel ringo de la unua nivelo. La aĵo {upgradeScroll} riparas ĉiun el ili. La aĵo {enchantScroll} riparas proksimbatalajn armilojn, la aĵon {boomerang} kaj defendaĵojn. La aĵo {weightstone} riparas proksimbatalan armilon aŭ la aĵon {boomerang}, kaj vi devas elekti ekvilibrigon alian ol la nunan. Ĉiu plia nivelo rompiĝas pli frue je la sama nombro da uzoj, ĝis minimumo atingata ĉe la nivelo +{durability.floor}. Uzoj ĝis rompiĝo:

{table.durability}

## Kiel demeti malbenitan ekipaĵon {#curses}

Malbenitan armilon, defendaĵon aŭ ringon vi ne povas demeti post la surmeto. Manieroj senmalbenigi ĝin:

- Legu la aĵon {removeCurse}. Ĝi efikas al ĉio, kion vi surhavas, kaj al la aĵoj en via dorsosako, sed ne al aĵoj en aliaj sakoj.
- Plibonigu la aĵon. Ĉiu plibonigo senmalbenigas ĝin: {upgradeScroll}, reforĝo de la aĵo {shortSword}, kunfando aŭ malsorĉo de la aĵo {magicMissile}.
- Uzu la aĵon {enchantScroll} sur proksimbatala armilo, la aĵo {boomerang} aŭ defendaĵo.
- Trinku el la {wellOfHealth}, aŭ estu revivigita per {ankh}: ambaŭ liberigas ĉion, kion vi surhavas.
