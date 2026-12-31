import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: 'Wat elk onderdeel op het scherm is, en wat er gebeurt als je erop tikt.',
    alt: 'Het scherm van de kerker met genummerde onderdelen. De lijst hieronder legt elk nummer uit.',
  },
  head: {
    parts: 'De onderdelen van het scherm',
    more: 'Alleen soms te zien',
    icons: 'Zoeken op pictogram',
    marks: 'Tekens op de kaart',
    numbers: 'Kleuren van zwevende tekst',
    messageColors: 'Kleuren van berichten',
    tap: 'Op de kaart tikken',
    gestures: 'Aanraken',
    mouse: 'Muis',
    keyboard: 'Toetsenbord',
    aiming: 'Gooien en schieten vanuit het snelvak',
    stopping: 'Stoppen, rusten en doorgaan',
    camera: 'Het beeld verschuiven en zoomen',
    notAvailable: 'Niet in dit spel',
    bag: 'Rugzak',
    itemSlot: 'Getallen en kleuren op een voorwerp',
    item: 'Venster van een voorwerp',
    wikiLink: 'Knop Wiki in vensters',
    gameMenu: 'Spelmenu',
    settings: 'Instellingen',
    title: 'Titelscherm',
    chooseHero: 'Een held kiezen',
    rankings: 'Ranglijst',
    badges: 'Insignes',
  },
  next: {
    controls: 'Volgende: {page}',
  },
  name: {
    hero: 'Portret',
    compass: 'Kompas',
    level: 'Niveau',
    experience: 'Ervaringsbalk',
    statusIcons: 'Statuspictogrammen',
    depth: 'Nummer van de verdieping',
    keys: 'Sleutels',
    menu: 'Menu',
    enemies: 'Zichtbare vijanden',
    pickup: 'Pak op',
    resume: 'Hervat',
    attack: 'Val aan',
    messages: 'Berichten',
    wait: 'Wacht',
    search: 'Zoek',
    examine: 'Onderzoek',
    backpack: 'Rugzak',
    secondQuickslot: 'Tweede snelvak',
    quickslot: 'Snelvak',
    busy: 'Bezig',
    prompt: 'Instructiebalk',
    cancel: 'Annuleren',
    gold: 'Goud',
    banners: 'Banners en meldingen',
    crosshair: 'Richtkruis',
    asleep: 'Slaapt',
    alert: 'Heeft je opgemerkt',
    targetHealth: 'Gezondheidsbalk boven een hoofd',
    searched: 'Doorzocht vakje',
    fog: 'Zwarte en gedimde vakjes',
    'tab-backpack': 'Tabblad van de rugzak',
    'tab-seeds': 'Tabblad van de zadenbuidel',
    'tab-scrolls': 'Tabblad van de rollenkoker',
    'tab-wands': 'Tabblad van de toverstafhouder',
    'tab-keys': 'Tabblad van de sleutelring',
    'journal-depth': 'Verdieping in het dagboek',
    'title-settings': 'Instellingen op het titelscherm',
    exit: 'Terug of verlaten',
    'challenges-off': 'Uitdagingen, geen aan',
    'challenges-on': 'Uitdagingen, sommige aan',
    starving: 'Uitgehongerd',
  },
  part: {
    hero: 'Je held zoals hij er nu uitziet; dat verandert met het harnas. Hij wordt rood en druipt als zijn gezondheid erg laag is. Tik erop om het venster van de held te openen.',
    compass:
      'Wijst vanuit het midden van het beeld naar de trap omlaag. Het verschijnt zodra je de trap hebt gezien of een rol van magische kaartkennis die heeft onthuld.',
    level: 'Het niveau van je held.',
    experience: 'De dunne lijn bovenaan. Als die vol is, stijg je een niveau.',
    health: 'Je gezondheid. Hier staat geen getal; dat vind je in het venster van de held.',
    statusIcons:
      'Wat er nu op je held inwerkt. Je ziet niet hoelang het nog duurt. De namen staan op het tabblad {tab} van het venster van de held.',
    depth: 'De verdieping waar je bent.',
    keys: 'Hoeveel ijzeren sleutels voor deze verdieping je bij je hebt. Andere sleutels tellen hier niet mee; kijk daarvoor in de rugzak.',
    menu: 'Opent het spelmenu.',
    enemies:
      'Hoeveel vijanden je kunt zien, ook slapende. Elke tik verplaatst het beeld naar de volgende en zet een gezondheidsbalk boven die vijand. Als die de balk al heeft, haalt een tik de balk weg.',
    pickup: 'Er ligt iets onder je voeten. Tik om het op te pakken of te openen.',
    resume:
      'Verschijnt als het spel je held heeft laten stoppen, bijvoorbeeld omdat er een nieuwe vijand in zicht kwam. Tik om door te gaan. Als je zelf met een tik stopt, verschijnt de knop niet.',
    attack:
      'Valt het getoonde monster aan, dat naast je held staat. Als er meer monsters naast je staan, wordt er willekeurig een gekozen. Het blijft gekozen tot het niet meer naast je staat of tot je een ander raakt.',
    messages:
      'Wat er net is gebeurd. Nieuwe regels duwen oude weg en je kunt niet terugbladeren. Op de afbeelding staat geen bericht.',
    wait: 'Tik om één beurt voorbij te laten gaan. Houd ingedrukt om te rusten tot je gezondheid vol is, je uitgehongerd raakt, je schade oploopt of er een nieuwe vijand in zicht komt.',
    search: {
      one: 'Zoekt rond je held naar verborgen deuren, vallen en voorwerpen. Wat binnen bereik en in zicht is, wordt altijd gevonden. Het kost minstens {n} beurt.',
      other:
        'Zoekt rond je held naar verborgen deuren, vallen en voorwerpen. Wat binnen bereik en in zicht is, wordt altijd gevonden. Het kost minstens {n} beurten.',
    },
    examine: 'Tik erop en dan op een vakje om te lezen wat daar is. Het kost geen beurt.',
    backpack:
      'Tik om de rugzak te openen. Houd ingedrukt om de catalogus van toverdranken en rollen te openen.',
    secondQuickslot:
      'Zet dit vak aan in de instellingen in het spel. Als het leeg blijft, staat het weer uit als je het spel verlaat en later hervat.',
    quickslot:
      'Gebruikt het voorwerp dat erin zit. Als het leeg of opgebruikt is, tik je om een voorwerp te kiezen. Houd ingedrukt om een ander voorwerp te kiezen.',
    busy: 'Draaiende stippen onder het portret betekenen dat je held bezig is; de werkbalk is dan gedimd en reageert niet.',
    prompt: 'Verschijnt als je een vakje moet kiezen en zegt waarvoor. Het kruisje annuleert.',
    gold: 'Als je goud verandert, staat het bedrag even boven de knop van de rugzak. Wat je oppakt, vliegt in die knop.',
    banners:
      'Grote banners verschijnen als een eindbaas is verslagen en als het spel eindigt; onder die laatste staat een knop om opnieuw te beginnen. Ook als je een insigne verdient, verschijnt er een banner. Als opslaan mislukt, staat de melding onder de statusbalk.',
  },
  mark: {
    asleep: 'Boven een monster: het slaapt. Boven je held: hij rust.',
    alert:
      'Het monster heeft net iets opgemerkt: het zag je held of kwam op een geluid af. Het teken verdwijnt als het monster aan de beurt is.',
    targetHealth:
      'Groen is de gezondheid die over is. De balk verschijnt op het monster dat je van dichtbij raakte, waarop je gooide of schoot, of dat je met de vijandenknop koos. Slechts één monster tegelijk heeft hem.',
    crosshair: 'Het snelvak richt op dit monster.',
    searched: 'Vakjes die je net hebt doorzocht, lichten blauw op.',
    fog: 'Zwart: niet bezocht en onbekend. Gedimd: bezocht maar uit het zicht, en monsters daar zie je niet. Gedimd en blauwig: niet bezocht, maar onthuld door een rol van magische kaartkennis.',
    noLost:
      'Er is geen teken voor een monster dat je spoor kwijt is. Gebruik {button} om te zien wat het doet.',
  },
  numbers: {
    intro: 'Tekst die boven een hoofd opstijgt:',
  },
  floating: {
    default: 'Wit: wachten en zoeken.',
    positive: 'Groen: genezing, ervaring, een nieuw niveau en goede effecten.',
    neutral: 'Geel: een ontweken of geblokkeerde aanval, en opgepakt goud.',
    warning:
      'Oranje: schade waarna meer dan de helft van de gezondheid overblijft. De kleur zegt hoeveel er over is, niet hoe hard de klap was.',
    negative:
      'Rood: schade waarna de helft van de gezondheid of minder overblijft, en slechte effecten.',
  },
  log: {
    info: 'Wit: een gewone gebeurtenis.',
    positive: 'Groen: iets goeds.',
    warning: 'Oranje: een waarschuwing.',
    negative: 'Rood: iets slechts.',
    highlight: 'Geel: iets om op te letten.',
  },
  controls: {
    intro: 'Hoe je dingen doet met aanraken, met een muis en met een toetsenbord.',
  },
  tap: {
    intro: 'Tik of klik op een vakje. De eerste regel die past, bepaalt wat je held doet:',
    pot: 'Een alchemieketel: zodra je hem ziet, kies je een zaad om mee te brouwen; anders loop je er eerst heen.',
    char: 'Een wezen dat je ziet: val een monster aan, of loop erheen en praat met een opdrachtgever of winkelier.',
    heap: 'Een voorwerp dat je ziet: loop erheen en pak het op, koop het of open het, ook als het onder je voeten ligt.',
    door: 'Een afgesloten deur: loop erheen en ontgrendel hem.',
    stairs:
      'Een trap: loop erheen en ga omhoog of omlaag, zonder verdere vraag. Via de weg omhoog op de eerste verdieping kom je alleen buiten als je het amulet bij je hebt.',
    else: 'Al het andere: loop erheen. Zwarte, onbekende vakjes zijn niet te bereiken. Bij een afgrond naast je wordt eerst gevraagd of je wilt springen.',
    busy: 'Als je held al ergens mee bezig is, laat een tik waar dan ook hem alleen stoppen.',
  },
  col: {
    want: 'Wat je wilt',
    how: 'Zo doe je het',
  },
  want: {
    walk: 'Lopen, aanvallen, oppakken, openen',
    pan: 'Het beeld verschuiven',
    zoom: 'Op de kaart zoomen',
    hold: 'Een knop lang indrukken',
    stop: 'Je held laten stoppen',
    close: 'Een venster sluiten',
    menu: 'Het menu openen',
    bag: 'De rugzak openen',
    focus: 'Tussen knoppen wisselen',
  },
  how: {
    tapCell: 'Tik op het vakje',
    clickCell: 'Klik op het vakje',
    noKeys: 'Niet mogelijk; alleen de werkbalk en de zijknoppen werken',
    dragFinger: 'Sleep met één vinger',
    dragMouse: 'Sleep met ingedrukte muisknop',
    pinch: 'Knijp met twee vingers',
    zoomButtons: 'Gebruik de zoomknoppen in de instellingen',
    holdFinger: {
      one: 'Houd {n} seconde ingedrukt',
      other: 'Houd {n} seconden ingedrukt',
    },
    holdMouse: {
      one: 'Houd {n} seconde ingedrukt, of klik met de rechtermuisknop',
      other: 'Houd {n} seconden ingedrukt, of klik met de rechtermuisknop',
    },
    shiftEnter: 'Als de knop de focus heeft, druk je op Shift en Enter',
    tapAnywhere: 'Tik ergens op de kaart',
    clickAnywhere: 'Klik ergens op de kaart',
    esc: 'Druk op Esc',
    tapOutside: 'Tik buiten het venster',
    clickOutside: 'Klik buiten het venster',
    menuButton: 'Tik op de menuknop',
    clickMenuButton: 'Klik op de menuknop',
    escMenu: 'Druk op Esc als er niets te annuleren is',
    bagButton: 'Tik op de knop van de rugzak',
    clickBagButton: 'Klik op de knop van de rugzak',
    menuKey:
      'Druk op de contextmenutoets; die opent de tas die je het laatst bekeek, en nog een keer drukken sluit hem',
    tab: 'Tab en Shift met Tab; Enter of de spatiebalk drukt de knop in. Gebruik in tabbladen de pijltjestoetsen, Home en End',
  },
  android:
    'Het teruggebaar of de terugknop van Android werkt net als Esc, mits de browser dat ondersteunt. Als je op een iPhone terugveegt, verlaat je de pagina.',
  closableWhere:
    'Een paar vragen moet je beantwoorden: buiten het venster tikken of op Esc drukken sluit ze niet.',
  longPressWhere:
    'Alleen de knoppen voor wachten, de rugzak en het snelvak en de voorwerpen in de rugzak kun je lang indrukken.',
  aiming: {
    first:
      'Als er een werpwapen of toverstaf in het snelvak zit, tik je er één keer op om te richten. Als een zichtbare vijand te raken is, verschijnt er een richtkruis op het vak en op die vijand.',
    second:
      'Tik nog eens op het vak om naar die vijand te gooien of op hem te schieten, of tik zelf op een vakje. Zonder richtkruis moet je een vakje kiezen.',
    which:
      'Het laatste doelwit blijft gekozen zolang het nog te raken is; anders is het de eerste vijand die te raken is, niet altijd de dichtstbijzijnde.',
    cancel: 'Met het kruisje op de instructiebalk of met Esc breek je het af.',
  },
  stopping: {
    text: 'Je held stopt vanzelf als er een nieuwe vijand in zicht komt; met de knop {button} ga je dan verder. Een tik of Esc stopt hem ook.',
    rest: 'Houd {button} ingedrukt om te rusten. Zolang je rust, staat er “Zz” boven je held.',
    windows:
      'Het spel pauzeert niet als een venster open is. Een held die ver loopt, loopt door, zelfs de trap af, en het venster toont de toestand van toen het werd geopend.',
  },
  camera: {
    text: 'Als je hebt gesleept of met twee vingers hebt gezoomd, volgt het beeld je held niet meer; na één stap volgt het weer. Op de kaart zoom je met twee vingers of met de knoppen in de instellingen.',
  },
  no: {
    bossBar:
      'Eindbazen hebben geen aparte gezondheidsbalk; hun balk staat boven hun hoofd, zoals bij elk monster.',
    turns: 'Bij effecten zie je niet hoeveel beurten er over zijn.',
    minimap: 'Er is geen minikaart; sleep het beeld om rond te kijken.',
    keys: 'Met het toetsenbord kun je je held niet laten lopen, en zoeken en wachten hebben geen lettertoets. Het muiswiel zoomt niet. Gamepads worden niet ondersteund.',
    tooltips: 'Als je de muis boven een knop houdt, verschijnt er geen uitleg.',
    scrollback: 'Naar oude berichten kun je niet terugbladeren.',
  },
  windows: {
    intro: 'Wat de getallen in de rugzak betekenen, en wat elk venster en menu bevat.',
  },
  bag: {
    text: 'De eerste vier plaatsen zijn voor wapen, harnas en twee ringen; lege plaatsen tonen hun vorm. De laatste plaats is je goud. Buidels, kokers, houders en sleutelringen die je hebt, voegen tabbladen toe.',
    hold: 'Houd een voorwerp ingedrukt dat in het snelvak kan, om het in het eerste snelvak te zetten; de rugzak sluit.',
  },
  slot: {
    alt: 'Een vak met een voorwerp en op vier plaatsen een nummer.',
    quantity:
      'Aantal; resterende en maximale ladingen van een toverstaf (een vraagteken als die onbekend zijn); hoe vol het dauwflesje is; voor welke verdieping een sleutel is.',
    strength:
      'Vereiste kracht van een wapen of harnas. Na een dubbele punt is de waarde exact, en rood als je te zwak bent; in oranje met een vraagteken is het alleen wat voor die soort gebruikelijk is.',
    level:
      'Verbeteringsniveau: groen boven nul, rood eronder, oranje als het voorwerp kapot is. Bij nul staat er niets, behalve als bekend is dat het vervloekt is.',
    durability:
      'Drie kleine blokjes tonen de duurzaamheid: hoe minder groene, hoe meer slijtage. Ze staan er niet zolang het niveau onbekend is.',
    equipped: 'Lichtere achtergrond: je draagt het of hebt het in de hand.',
    unidentified: 'Paars: niet geïdentificeerd.',
    cursed: 'Rood: bekend als vervloekt.',
    faded: 'Vaag pictogram en vage getallen: nu niet te kiezen.',
  },
  item: {
    text: 'De naam heeft de kleur van het verbeteringsniveau en de balk eronder is de duurzaamheid. De knoppen zijn wat je kunt doen; de gele is wat het snelvak ermee doet.',
  },
  hero: {
    text: 'Kracht, gezondheid, ervaring, verzameld goud en diepste verdieping; op een tweede pagina staan je effecten. Van hieruit open je de {catalogue} en het {journal}.',
  },
  catalogue: {
    text: 'Alle toverdranken en rollen. Bekende tonen hun uiterlijk en gaan open als je erop tikt; bij wat je bij je hebt, staat het aantal en je kunt het van hieruit gebruiken. Onbekende tonen een vraagteken met hun naam en kun je niet openen.',
    busy: 'Zolang je held bezig is, doen de actieknoppen die je van hieruit opent niets.',
  },
  journal: {
    text: 'Op welke verdieping de putten, alchemieketels, tuinen, standbeelden, offervuren en opdrachtgevers zijn die je hebt gevonden; de huidige verdieping is gemarkeerd. Een regel verdwijnt zodra iets is opgebruikt of afgerond. Winkels staan er niet in.',
  },
  examine: {
    text: 'Van een monster zie je de beschrijving, de gezondheid, de effecten en wat het nu doet. Tik je op je eigen held, dan opent zijn venster. Elders lees je over het voorwerp, de plant of de grond. Van plekken uit het zicht wordt alleen de grond beschreven, en niet bezochte plekken zijn onbekend.',
  },
  wikiLink: {
    text: 'Vensters over een voorwerp, een monster, een plant of bepaalde soorten grond, ook wat je vanuit de catalogus opent, hebben rechts op de titelregel een kleine grijze knop Wiki als de wiki het onderwerp behandelt. Die opent het artikel in een nieuw tabblad; je spel blijft waar het is.',
    unknown:
      'Voor een toverdrank, rol, toverstaf of ring die je niet hebt geïdentificeerd, opent de knop alleen de pagina over die soort. Kisten, graftombes, skeletresten en vallen of deuren die je niet hebt gevonden, hebben geen knop. De koop- en verkoopvensters van de winkel ook niet; als je koopwaar onderzoekt, is de knop er wel.',
  },
  menu: {
    settings: 'Opent de instellingen.',
    challenges: 'Toont de uitdagingen van dit spel; alleen aanwezig als er uitdagingen aan staan.',
    wiki: 'Opent deze wiki in een nieuw tabblad.',
    start: 'Begint een nieuw spel; alleen als je held dood is.',
    rankings: 'Opent de ranglijst; alleen als je held dood is.',
    mainMenu: 'Gaat terug naar het titelscherm. Het spel wordt opgeslagen.',
    return: 'Sluit het menu.',
  },
  settings: {
    inGame: 'In het spel:',
    title: 'Op het titelscherm:',
  },
  set: {
    zoomOut: 'Maakt de kaart kleiner.',
    defaultZoom: 'Terug naar de gewone grootte.',
    zoomIn: 'Maakt de kaart groter.',
    scaleUp: 'Tekent de interface een maat groter.',
    immersive: 'Volledig scherm. Staat er niet als de browser dat niet kan.',
    music: 'Muziek aan of uit.',
    sound: 'Geluidseffecten aan of uit.',
    brightness: 'Maakt de kerker lichter.',
    quickslot: 'Toont het tweede snelvak.',
    language: 'Verandert de taal van het spel.',
    agent: 'Of een AI in je browser het spel mag zien en spelen. Aan, tenzij je het uitzet.',
  },
  title: {
    text: 'Vier knoppen: {play}, {rankings}, {badges} en {about}. {settings}, de taalknop en een knop {wiki} die deze wiki in een nieuw tabblad opent, staan samen in één bovenhoek. De pijl in de andere hoek gaat terug naar de startpagina van de site.',
  },
  choose: {
    text: 'Tik op een klasse om die te kiezen en tik er nog eens op om erover te lezen. Elke klasse heeft een eigen opgeslagen spel; als je een nieuw spel begint, wordt het oude gewist. De knop voor uitdagingen werkt zodra je een spel hebt gewonnen. Sommige klassen moet je eerst ontgrendelen. De eerste keer dat je een nieuw spel begint, zie je een verhaal op een zwarte pagina; sluit die om de kerker in te gaan.',
  },
  rankings: {
    text: 'De beste spellen op score, één regel per spel, met een gloed achter het nieuwste. Tik op een regel voor de cijfers, de uitrusting en de insignes die in dat spel zijn verdiend.',
  },
  badges: {
    text: 'De insignes die je hebt, staan vooraan; tik erop om te lezen hoe je dat insigne hebt gekregen. De andere zijn grijs en kun je niet openen.',
  },
  pages: {
    back: 'Op deze pagina’s gaat de pijl in de hoek terug, en Esc ook. Op het titelscherm sluit Esc alleen vensters.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Meer: {page}',
} satisfies WikiTranslation<typeof en>;
