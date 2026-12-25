<!-- en: f7bc77697729 -->
## Útok ze zálohy a dveře {#surprise}

{rules}

- Nepřítel, který si tě nevšiml, neuhýbá: tvůj útok vždy zasáhne ([útok ze zálohy](page:mechanics/combat#surprise)). Totéž platí pro spící nepřátele.
- Zavřené dveře blokují výhled.

{advice}

- Když tě nepřítel pronásleduje, počkej hned vedle zavřených dveří: když jimi prochází, ještě tě neviděl, takže tvůj úder [nemůže minout](page:mechanics/combat#surprise). Rychlí nepřátelé ({actors.mobs.Crab}, {actors.mobs.Bat}) tě můžou uvidět dřív.
- Na spícího nepřítele něco hoď z dálky: [nepřítel, který o tobě neví, neuhýbá](page:mechanics/combat#surprise). Pokud nemáš nasazený {items.rings.RingOfShadows}, nevznášíš se a nemáš efekt Neviditelnost, přiblížení ho určitě vzbudí; probuzení ho stojí tah, takže stále udeříš první, ale může uhnout.

## Hledání {#searching}

{rules}

- Skryté dveře a skryté pasti nejsou vidět, dokud je nenajdeš. Hledání vždy najde ty, které jsou hned vedle tebe; při chůzi kolem je to věc štěstí ([jak si všimnout skrytých věcí](page:mechanics/levelling#noticing)).

{advice}

- Ve slepé chodbě nebo podél dlouhé zdi hledej: [skryté dveře vedle tebe se vždy najdou](page:mechanics/levelling#noticing).

## Odpočinek {#resting}

{rules}

- Každých {regen} tahů se ti obnoví jedno zdraví, [ale ne při hladovění](page:mechanics/hunger#regeneration).
- Odpočinek trvá, dokud není zdraví plné; zastaví ho nový nepřítel, poškození nebo hladovění.
- Zabití nepřátelé se [postupně nahrazují](page:floors).

{advice}

- Po boji si, pokud nehladovíš, odpočiň, než otevřeš další dveře: [zdraví se časem vrací](page:mechanics/hunger#regeneration).
- Neodpočívej déle, než potřebuješ: čas plyne, [hlad roste](page:mechanics/hunger#growth) a jídla je málo.
- Jedno jídlo {items.food.Food} vydrží asi {food.turns} tahů, což stačí [obnovit](page:mechanics/hunger#regeneration) jen {food.heal} zdraví: při velké ztrátě použij léčení.

## Jídlo {#food}

{rules}

- {items.food.Food} ubere {food.energy} hladu. Při hodnotě {hungry} máš hlad; při {starving} hladovíš a ztrácíš zdraví ([fáze](page:mechanics/hunger#stages)).
- Podlaží s bossem, podlaží posledního obchodu a nejspodnější podlaží jídlo nedostanou; každé jiné podlaží dostane jedno ([kde se bere jídlo](page:mechanics/hunger#food-sources)).

{advice}

- Jez, až když máš hlad, ne dřív: [hlad nemůže klesnout pod nulu](page:mechanics/hunger#food), takže při brzkém jídle část přijde nazmar.
- Najez se dřív, než začneš hladovět: hladovějícímu hrdinovi [se zdraví neobnovuje a ubývá](page:mechanics/hunger#stages).
- Neběhej sem a tam mezi podlažími: [každá cesta po schodech přidá hlad](page:mechanics/hunger#other-changes).

## Zkoušení neznámého lektvaru {#testing-potions}

{rules}

- {items.potions.PotionOfToxicGas}, {items.potions.PotionOfLiquidFlame} a {items.potions.PotionOfParalyticGas} toho, kdo je vypije, zraní nebo znehybní. Jakmile je znáš, hra se před vypitím zeptá.
- Některé se identifikují hodem ([jak se lektvary identifikují](page:mechanics/identification#potions)).
- Toxický plyn působí [na hlubších podlažích větší poškození](page:floors).

{advice}

- Svitky, které chceš přečíst, přečti dřív, než budeš zkoušet lektvary: {items.potions.PotionOfLiquidFlame} [může spálit svitky v batohu](entry:actors.buffs.Burning).
- Pij, když kolem není žádný nepřítel, a to ve vodě nebo hned vedle ní: [voda uhasí oheň](entry:actors.buffs.Burning).
- Pomůžou i dveře poblíž: když je to toxický plyn, vyjdi ven; zavřené dveře [plyn zadrží](page:floors). Když nemůžeš mít obojí, dej přednost vodě.
- Během paralýzy se nemůžeš hýbat a [hůř uhýbáš](page:mechanics/combat#accuracy-evasion).
- Nezkoušej lektvary ani svitky, když je u toho {actors.mobs.npcs.Shopkeeper}: [odejde i se zbožím](entry:actors.mobs.npcs.Shopkeeper).
- {items.potions.PotionOfStrength} vypij, hned jak ho poznáš: [síla zůstane natrvalo](entry:items.potions.PotionOfStrength).
- Lektvary zkoušej brzy: [toxický plyn hlouběji bolí víc](page:floors).
- Házení je bezpečnější, ale [takto se identifikují jen některé druhy](page:mechanics/identification#potions) a hozený {items.potions.PotionOfStrength} je pryč.

## Čtení neznámého svitku {#testing-scrolls}

{rules}

- Přečtení svitek identifikuje. Svitky, které působí na předmět, tě nechají vybrat z toho, co máš na sobě nebo neseš ([jak se svitky identifikují](page:mechanics/identification#scrolls)).
- {items.scrolls.ScrollOfChallenge} přitáhne k tobě všechny nepřátele na podlaží; {items.scrolls.ScrollOfTeleportation} tě přenese jinam na podlaží.
- Když máš [oslepení](entry:actors.buffs.Blindness), číst nemůžeš.

{advice}

- Při čtení měj u sebe neidentifikované vybavení nebo vybavení, které chceš vylepšit: [svitek, který chce předmět](page:mechanics/identification#scrolls), je užitečný jen s ním.
- Nejdřív vyčisti okolí od nepřátel: {items.scrolls.ScrollOfChallenge} [svolá celé podlaží](entry:items.scrolls.ScrollOfChallenge).

## Prokleté vybavení {#curses}

{rules}

- Prokleté zbraně, zbroj a prsteny [nelze sundat](page:mechanics/identification#cursed). Část náhodně vytvořeného vybavení je prokletá ([úrovně nalezených předmětů](page:mechanics/identification#found-levels)).

{advice}

- Když nespěcháš, nenasazuj si neidentifikované vybavení: [prokletí zjištěné nošením ho na tobě udrží](page:mechanics/identification#cursed).
- Když uvízneš s prokletým předmětem, použij nejdřív {items.scrolls.ScrollOfRemoveCurse}. {items.scrolls.ScrollOfUpgrade} [ho uvolní také](page:mechanics/identification#cursed), ale těch svitků je málo: vyplatí se jen na vybavení, které si chceš nechat.

## Klíče a speciální místnosti {#rooms}

{rules}

- {items.keys.IronKey} k zamčené místnosti vznikne na stejném podlaží.
- Podlaží s některou z místností {rooms.STORAGE}, {rooms.TRAPS} nebo {rooms.POOL} dostane i příslušný lektvar: {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation} nebo {items.potions.PotionOfInvisibility}.

{advice}

- U zamčených dveří hledej klíč na tomto podlaží: [je tady](entry:items.keys.IronKey).
- Na podlaží s některou z těchto tří místností nevyhazuj ani bez rozmyslu nevypíjej neznámé lektvary, které tam najdeš: [ten, který pro místnost potřebuješ, je mezi nimi](entry:items.potions.PotionOfLiquidFlame).
- S nepřítelem {actors.mobs.Piranha} nebojuj ze dveří: první políčko uvnitř je voda a tam tě může kousnout. Polož něco do dveří, aby zůstaly otevřené, ustup o políčko a házej: [nemůže opustit vodu](entry:actors.mobs.Piranha).

## Kam dát svitky vylepšení {#upgrading}

{rules}

- Kolik svitků {items.scrolls.ScrollOfUpgrade} dá první oblast, není pevně dáno ([kolik se jich objeví](entry:items.scrolls.ScrollOfUpgrade)).
- Vylepšení snižuje sílu, kterou zbraň nebo zbroj vyžaduje; čím vyšší stupeň zbraně, tím víc největšího poškození každá úroveň přidá ([vylepšování](page:mechanics/levelling#upgrading)).
- Vylepšené vybavení [se opotřebovává](page:mechanics/levelling#durability); další vylepšení ho opraví.
- Od +{enchant.lose} výš může vylepšení očarované zbraně nebo zbroje s runou [magii odstranit](page:mechanics/levelling#enchantment-loss).

{advice}

- Svitky dávej do vybavení vysokého stupně, které si chceš nechat: [každá úroveň mu dá víc](page:mechanics/levelling#upgrading). Cena za to: [čím vyšší úroveň, tím rychleji se opotřebuje](page:mechanics/levelling#durability).
- Vybavení, na které nemáš dost síly, můžou pomoct vylepšení: [každá úroveň snižuje požadavek](page:mechanics/levelling#upgrading).
- Pokud si nějaký schováváš, použij ho dřív, než se vybavení rozbije: [vylepšení obnoví výdrž](page:mechanics/levelling#durability), ale rozbité vybavení jen opraví a [nepřidá úroveň](entry:items.scrolls.ScrollOfUpgrade).
- Jiné způsoby: překování, při kterém se spotřebuje vylepšený {items.weapon.melee.ShortSword}, sloučení [hůlek](page:wands) a [překování](entry:actors.mobs.npcs.Blacksmith), které provádí {actors.mobs.npcs.Blacksmith} (schovej si dva předměty stejného druhu).

## Hrobky, pozůstatky, truhly a sochy {#dangers}

{rules}

- Otevření hrobky vyvolá nepřátele {actors.mobs.Wraith} na volných políčkách nad, pod a vedle tebe; některé truhly jsou {actors.mobs.Mimic}.

{advice}

- Hrobky nech zavřené, dokud hůlka nemá jedno nabití na každého nepřítele {actors.mobs.Wraith}, a otevírej je tam, kde je kolem tebe málo volných políček: [hůlky na zásah neházejí](page:mechanics/combat#attack-order), útoky zblízka je zasahují zřídka.
- Než prohledáš kosterní pozůstatky, všimni si nejbližších dveří: prokletý předmět uvnitř [vyvolá](page:mechanics/identification#cursed) nepřítele {actors.mobs.Wraith}. Vyjdi ven, počkej hned vedle dveří a tvůj úder, když vchází, [nemůže minout](page:mechanics/combat#surprise).
- Se zraněním nech truhly zavřené: [některá může být mimik](entry:actors.mobs.Mimic).
- Nepřítele {actors.mobs.Statue} nech být, dokud nebudeš mít vše připravené: [nehýbe se, dokud neutrpí poškození](entry:actors.mobs.Statue), ale přečtení svitku {items.scrolls.ScrollOfTerror} nebo {items.scrolls.ScrollOfLullaby}, když ho vidíš, ho také uvede do pohybu.
- Se zraněním se drž dál od ohně, který má {rooms.ALTAR}: [přitahuje nepřátele](entry:rooms.ALTAR).

## Lahvička s rosou a cesta nahoru {#dew-vial}

{rules}

- Sama se vypije jen plná {items.DewVial}, a to když ti dojde zdraví. Čím je plnější, tím víc každý její díl léčí.
- Máš-li plné zdraví, {items.Dewdrop}, přes kterou přejdeš, se uloží do lahvičky.
- Podlaží, která opustíš, zůstanou uložená, jak byla, se vším na zemi.

{advice}

- Sbírej rosu, když máš plné zdraví, a skoro plnou lahvičku si nech: [jen plná ti zachrání život](entry:items.DewVial).
- Co neuneseš nebo ještě nevyužiješ, nech ležet a vrať se pro to: podlaží zůstávají, jak je necháš, jen schody [zvyšují hlad](page:mechanics/hunger#other-changes).
