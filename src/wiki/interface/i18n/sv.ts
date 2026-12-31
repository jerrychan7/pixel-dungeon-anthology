import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: 'Vad varje sak på skärmen är och vad som händer när du trycker på den.',
    alt: 'Fängelsehålans skärm med numrerade delar. Listan nedanför förklarar varje nummer.',
  },
  head: {
    parts: 'Skärmens delar',
    more: 'Visas bara ibland',
    icons: 'Hitta efter ikon',
    marks: 'Märken på kartan',
    numbers: 'Färger på svävande text',
    messageColors: 'Färger på meddelanden',
    tap: 'Tryck på kartan',
    gestures: 'Pekskärm',
    mouse: 'Mus',
    keyboard: 'Tangentbord',
    aiming: 'Kasta och avfyra från snabbplatsen',
    stopping: 'Stanna, vila och fortsätta',
    camera: 'Flytta och zooma vyn',
    notAvailable: 'Finns inte i det här spelet',
    bag: 'Ryggsäck',
    itemSlot: 'Siffror och färger på ett föremål',
    item: 'Föremålsfönstret',
    wikiLink: 'Knappen Wiki i fönster',
    gameMenu: 'Spelmenyn',
    settings: 'Inställningar',
    title: 'Huvudmenyn',
    chooseHero: 'Välja hjälte',
    rankings: 'Topplista',
    badges: 'Emblem',
  },
  next: {
    controls: 'Nästa: {page}',
  },
  name: {
    hero: 'Porträtt',
    compass: 'Kompass',
    level: 'Nivå',
    experience: 'Erfarenhetsmätare',
    statusIcons: 'Statusikoner',
    depth: 'Våningens nummer',
    keys: 'Nycklar',
    menu: 'Meny',
    enemies: 'Synliga fiender',
    pickup: 'Plocka upp',
    resume: 'Återuppta',
    attack: 'Attackera',
    messages: 'Meddelanden',
    wait: 'Vänta',
    search: 'Sök',
    examine: 'Undersök',
    backpack: 'Ryggsäck',
    secondQuickslot: 'Andra snabbplatsen',
    quickslot: 'Snabbplats',
    busy: 'Upptagen',
    prompt: 'Instruktionsfält',
    cancel: 'Avbryt',
    gold: 'Guld',
    banners: 'Banderoller och notiser',
    crosshair: 'Hårkors',
    asleep: 'Sover',
    alert: 'Har upptäckt dig',
    targetHealth: 'Hälsomätare över huvudet',
    searched: 'Genomsökt ruta',
    fog: 'Svarta och dämpade rutor',
    'tab-backpack': 'Ryggsäckens flik',
    'tab-seeds': 'Fröpåsens flik',
    'tab-scrolls': 'Skriftrullehållarens flik',
    'tab-wands': 'Trollstavsfodralets flik',
    'tab-keys': 'Nyckelringens flik',
    'journal-depth': 'Våning i dagboken',
    'title-settings': 'Inställningar på huvudmenyn',
    exit: 'Tillbaka eller lämna',
    'challenges-off': 'Utmaningar, ingen på',
    'challenges-on': 'Utmaningar, någon på',
    starving: 'Svälter',
  },
  part: {
    hero: 'Din hjälte som den ser ut nu; utseendet ändras med rustningen. Porträttet blir rött och droppar när hälsan är mycket låg. Tryck på det för att öppna hjältefönstret.',
    compass:
      'Pekar från mitten av vyn mot trappan ner. Kompassen visas när du har sett trappan eller när en skriftrulle med magisk kartläggning har avslöjat den.',
    level: 'Din hjältes nivå.',
    experience: 'Den tunna linjen längst upp. När den är full går du upp en nivå.',
    health: 'Din hälsa. Här står inget tal; det finns i hjältefönstret.',
    statusIcons:
      'Det som påverkar din hjälte just nu. Hur lång tid som är kvar visas inte. Namnen står på sidan {tab} i hjältefönstret.',
    depth: 'Våningen du är på.',
    keys: 'Hur många järnnycklar till den här våningen du bär. Andra nycklar räknas inte här; titta i ryggsäcken.',
    menu: 'Öppnar spelmenyn.',
    enemies:
      'Hur många fiender du ser, även sovande. Varje tryck flyttar vyn till nästa fiende och sätter en hälsomätare över den. Trycker du när den redan har mätaren tas mätaren bort.',
    pickup: 'Något ligger under dina fötter. Tryck för att plocka upp det eller öppna det.',
    resume:
      'Visas när spelet har stoppat din hjälte, till exempel för att en ny fiende har kommit i sikte. Tryck för att fortsätta. Knappen visas inte om du själv har stoppat hjälten med ett tryck.',
    attack:
      'Attackerar monstret som visas, som står intill din hjälte. Står flera intill dig väljs ett slumpmässigt. Det visas tills det inte längre står intill dig eller tills du träffar ett annat.',
    messages:
      'Det som just har hänt. Nya rader tränger undan gamla, och du kan inte bläddra tillbaka. Bilden visar inget meddelande.',
    wait: 'Tryck för att låta en tur gå. Håll in för att vila tills hälsan är full, du svälter, du tar skada eller en ny fiende kommer i sikte.',
    search: {
      one: 'Söker runt din hjälte efter lönndörrar, fällor och gömda saker. Det som är inom räckhåll och i synfältet hittas alltid. Det tar minst {n} tur.',
      other:
        'Söker runt din hjälte efter lönndörrar, fällor och gömda saker. Det som är inom räckhåll och i synfältet hittas alltid. Det tar minst {n} turer.',
    },
    examine: 'Tryck på den och sedan på en ruta för att läsa vad som finns där. Det tar ingen tur.',
    backpack:
      'Tryck för att öppna ryggsäcken. Håll in för att öppna katalogen över drycker och skriftrullar.',
    secondQuickslot:
      'Slås på i inställningarna inne i spelet. Om den förblir tom är den avstängd igen när du har lämnat spelet och sedan fortsätter.',
    quickslot:
      'Använder föremålet som ligger där. När platsen är tom eller föremålet är slut väljer du ett genom att trycka. Håll in för att byta.',
    busy: 'Snurrande prickar under porträttet betyder att din hjälte är upptagen; verktygsfältet är nedtonat och reagerar inte.',
    prompt:
      'Visas när du behöver välja en ruta och säger vad den ska användas till. Krysset avbryter.',
    gold: 'När ditt guld ändras visas summan över ryggsäcksknappen en kort stund. Det du plockar upp flyger in i den knappen.',
    banners:
      'Stora banderoller visar att en boss är besegrad och att spelet är slut, och en knapp under den sista startar på nytt. En banderoll visas också när du får ett emblem. Om det inte går att spara meddelas det under statusfältet.',
  },
  mark: {
    asleep: 'Över ett monster: det sover. Över din hjälte: hjälten vilar.',
    alert:
      'Monstret har just märkt något: det har sett din hjälte eller lockats av ett ljud. Märket försvinner när monstret tar sin tur.',
    targetHealth:
      'Det gröna är hälsan som är kvar. Mätaren visas på monstret som du har slagit i närstrid, kastat något på, avfyrat en trollstav mot eller valt med fiendeknappen. Bara ett monster i taget har den.',
    crosshair: 'Snabbplatsen siktar på det här monstret.',
    searched: 'Rutor som du just har sökt igenom blinkar blått.',
    fog: 'Svart: inte besökt och okänt. Dämpat: besökt men utom synhåll, och monster där visas inte. Dämpat och blåaktigt: inte besökt, men avslöjat av en skriftrulle med magisk kartläggning.',
    noLost:
      'Det finns inget märke för ett monster som har tappat bort dig. Använd knappen {button} för att se vad det gör.',
  },
  numbers: {
    intro: 'Text som stiger upp över ett huvud:',
  },
  floating: {
    default: 'Vitt: väntan och sökning.',
    positive: 'Grönt: läkning, erfarenhet, en ny nivå och bra effekter.',
    neutral: 'Gult: en undviken eller absorberad attack, och upplockat guld.',
    warning:
      'Orange: skada som lämnar kvar mer än hälften av hälsan. Färgen visar hur mycket som är kvar, inte hur hård träffen var.',
    negative: 'Rött: skada som lämnar kvar högst hälften av hälsan, och dåliga effekter.',
  },
  log: {
    info: 'Vitt: en vanlig händelse.',
    positive: 'Grönt: något bra.',
    warning: 'Orange: en varning.',
    negative: 'Rött: något dåligt.',
    highlight: 'Gult: något att lägga märke till.',
  },
  controls: {
    intro: 'Så gör du med pekskärm, med mus och med tangentbord.',
  },
  tap: {
    intro: 'Tryck eller klicka på en ruta. Den första raden som passar avgör vad din hjälte gör:',
    pot: 'En alkemikruka: så snart du ser den får du välja ett frö att koka; annars går hjälten först mot den.',
    char: 'En varelse du ser: hjälten attackerar ett monster, eller går fram och pratar med en uppdragsgivare eller köpman.',
    heap: 'Ett föremål du ser: hjälten går dit och plockar upp det, köper det eller öppnar det, även om det ligger under fötterna.',
    door: 'En låst dörr: hjälten går dit och låser upp den.',
    stairs:
      'En trappa: hjälten går dit och går upp eller ner utan någon mer fråga. Vägen upp på den första våningen släpper bara ut dig när du bär amuletten.',
    else: 'Allt annat: hjälten går dit. Svarta, okända rutor går inte att nå. Vid en klyfta intill dig får du först frågan om du vill hoppa.',
    busy: 'Medan din hjälte redan gör något gör ett tryck var som helst bara att hjälten stannar.',
  },
  col: {
    want: 'Vill du',
    how: 'Gör så här',
  },
  want: {
    walk: 'Gå, attackera, plocka upp, öppna',
    pan: 'Flytta vyn',
    zoom: 'Zooma kartan',
    hold: 'Göra en lång tryckning på en knapp',
    stop: 'Stoppa det din hjälte gör',
    close: 'Stänga ett fönster',
    menu: 'Öppna menyn',
    bag: 'Öppna ryggsäcken',
    focus: 'Gå mellan knappar',
  },
  how: {
    tapCell: 'Tryck på rutan',
    clickCell: 'Klicka på rutan',
    noKeys: 'Går inte; bara verktygsfältet och sidoknapparna fungerar',
    dragFinger: 'Dra med ett finger',
    dragMouse: 'Dra med musknappen nedtryckt',
    pinch: 'Nyp ihop eller isär med två fingrar',
    zoomButtons: 'Använd zoomknapparna i inställningarna',
    holdFinger: { one: 'Håll in i {n} sekund', other: 'Håll in i {n} sekunder' },
    holdMouse: {
      one: 'Håll in i {n} sekund eller högerklicka',
      other: 'Håll in i {n} sekunder eller högerklicka',
    },
    shiftEnter: 'Tryck på Shift och Enter när knappen har fokus',
    tapAnywhere: 'Tryck var som helst på kartan',
    clickAnywhere: 'Klicka var som helst på kartan',
    esc: 'Tryck på Esc',
    tapOutside: 'Tryck utanför fönstret',
    clickOutside: 'Klicka utanför fönstret',
    menuButton: 'Tryck på menyknappen',
    clickMenuButton: 'Klicka på menyknappen',
    escMenu: 'Tryck på Esc när det inte finns något att avbryta',
    bagButton: 'Tryck på ryggsäcksknappen',
    clickBagButton: 'Klicka på ryggsäcksknappen',
    menuKey:
      'Tryck på snabbmenytangenten; den öppnar väskan du tittade i senast, och ett tryck till stänger den',
    tab: 'Tab och Shift med Tab; Enter eller blanksteg trycker på knappen. Bland flikar: piltangenterna, Home och End',
  },
  android:
    'Androids bakåtgest eller bakåtknapp fungerar som Esc när webbläsaren stöder det. På en iPhone lämnar du sidan om du sveper bakåt.',
  closableWhere:
    'Några få frågor kräver ett svar: de stängs inte om du trycker utanför eller trycker på Esc.',
  longPressWhere:
    'Bara knapparna för att vänta och för ryggsäcken, snabbplatserna och föremålen i ryggsäcken har en lång tryckning.',
  aiming: {
    first:
      'Med ett kastvapen eller en trollstav på snabbplatsen trycker du en gång på platsen för att sikta. Om en synlig fiende kan träffas visas ett hårkors på platsen och på fienden.',
    second:
      'Tryck på platsen igen för att kasta eller avfyra mot fienden, eller tryck själv på en ruta. Utan hårkors måste du välja en ruta.',
    which:
      'Det senaste målet behålls så länge det kan träffas; annars blir det den första fienden som kan träffas, inte alltid den närmaste.',
    cancel: 'Krysset i instruktionsfältet eller Esc avbryter.',
  },
  stopping: {
    text: 'Din hjälte stannar av sig själv när en ny fiende kommer i sikte; sedan fortsätter du med knappen {button}. Ett tryck eller Esc stoppar också hjälten.',
    rest: 'Håll in {button} för att vila. Under tiden visas ”Zz” över din hjälte.',
    windows:
      'Spelet pausas inte medan ett fönster är öppet. En hjälte som går en lång väg fortsätter, även ner för trappan, och fönstret visar läget som det var när det öppnades.',
  },
  camera: {
    text: 'När du har dragit vyn eller zoomat med två fingrar slutar den följa din hjälte; ett steg får den att följa igen. Du kan zooma kartan med två fingrar eller med knapparna i inställningarna.',
  },
  no: {
    bossBar:
      'Bossar har ingen egen mätare; deras hälsomätare sitter över huvudet som hos alla monster.',
    turns: 'Effekterna visar inte hur många turer som är kvar.',
    minimap: 'Det finns ingen minikarta; dra vyn för att se dig omkring.',
    keys: 'Tangentbordet kan inte förflytta din hjälte, och inga bokstavstangenter är kopplade till att söka eller vänta. Mushjulet zoomar inte. Handkontroller stöds inte.',
    tooltips: 'Ingen förklaring visas när muspekaren hålls över en knapp.',
    scrollback: 'Det går inte att bläddra tillbaka till gamla meddelanden.',
  },
  windows: {
    intro: 'Vad siffrorna i ryggsäcken betyder och vad varje fönster och meny innehåller.',
  },
  bag: {
    text: 'De fyra första platserna är vapen, rustning och två ringar; tomma platser visar formen. Den sista platsen är ditt guld. Påsar, hållare, fodral och nyckelringar som du äger ger fler flikar.',
    hold: 'Håll in ett föremål som kan ligga på en snabbplats för att lägga det på den första; ryggsäcken stängs.',
  },
  slot: {
    alt: 'Ett föremål med en siffra på var och en av fyra platser.',
    quantity:
      'Antal; en trollstavs kvarvarande laddningar och högsta antal laddningar (frågetecken när det är okänt); hur full daggflaskan är; vilken våning en nyckel hör till.',
    strength:
      'Styrka som ett vapen eller en rustning kräver. Efter ett kolon är värdet exakt, och rött när du är för svag; i orange med frågetecken är det bara det vanliga för den sorten.',
    level:
      'Uppgraderingsnivå: grön över noll, röd under, orange när föremålet är sönder. Vid noll visas inget, om det inte är känt att föremålet är förbannat.',
    durability:
      'Tre små rutor visar hållbarheten: ju färre gröna, desto mer slitet. De ritas inte medan nivån är okänd.',
    equipped: 'Ljusare bakgrund: du har föremålet på dig.',
    unidentified: 'Lila: inte identifierat.',
    cursed: 'Rött: känt som förbannat.',
    faded: 'Blek ikon och bleka siffror: föremålet kan inte väljas just nu.',
  },
  item: {
    text: 'Namnet har uppgraderingsnivåns färg och strecket under det är hållbarheten. Knapparna är det du kan göra; den gula gör det som snabbplatsen gör med föremålet.',
  },
  hero: {
    text: 'Styrka, hälsa, erfarenhet, insamlat guld och djupaste våning; en andra sida listar dina effekter. Härifrån öppnar du {catalogue} och {journal}.',
  },
  catalogue: {
    text: 'Alla drycker och skriftrullar. De kända visar sitt utseende och öppnas med ett tryck; de du bär visar antalet och kan användas härifrån. De okända visar ett frågetecken och sitt namn och kan inte öppnas.',
    busy: 'Medan din hjälte är upptagen gör handlingsknapparna som öppnas härifrån ingenting.',
  },
  journal: {
    text: 'Vilken våning de brunnar, alkemikrukor, trädgårdar, statyer, offereldar och uppdragsgivare som du har hittat finns på; den nuvarande våningen är markerad. En post försvinner när den är förbrukad eller avklarad. Butiker listas inte.',
  },
  examine: {
    text: 'För ett monster visas beskrivning, hälsa, effekter och vad det gör just nu. Din egen hjälte öppnar hjältefönstret. På andra ställen får du läsa om föremålet, växten eller marken. Utom synhåll får du bara veta vad det är för mark, och obesökta platser är okända.',
  },
  wikiLink: {
    text: 'Fönster om ett föremål, ett monster, en växt eller vissa sorters mark, även de som du öppnar från katalogen, har en liten grå knapp Wiki längst till höger på titelraden när den här wikin tar upp saken. Knappen öppnar den artikeln i en ny flik; ditt spel ligger kvar där det är.',
    unknown:
      'För en dryck, skriftrulle, trollstav eller ring som du inte har identifierat öppnar knappen bara sidan om den sortens föremål. Kistor, gravar, skelettdelar och fällor eller dörrar som du inte har hittat har ingen knapp. Butikens köp- och säljfönster har inte heller någon; när du undersöker varor till salu visas en.',
  },
  menu: {
    settings: 'Öppnar inställningarna.',
    challenges: 'Visar omgångens utmaningar; finns bara när någon är på.',
    wiki: 'Öppnar den här wikin i en ny flik.',
    start: 'Startar en ny omgång; bara när din hjälte har dött.',
    rankings: 'Öppnar topplistan; bara när din hjälte har dött.',
    mainMenu: 'Går till huvudmenyn. Spelet sparas.',
    return: 'Stänger menyn.',
  },
  settings: {
    inGame: 'Inne i spelet:',
    title: 'På huvudmenyn:',
  },
  set: {
    zoomOut: 'Gör kartan mindre.',
    defaultZoom: 'Tillbaka till vanlig storlek.',
    zoomIn: 'Gör kartan större.',
    scaleUp: 'Ritar gränssnittet en storlek större.',
    immersive: 'Helskärm. Finns inte med i listan när webbläsaren inte klarar det.',
    music: 'Musik på eller av.',
    sound: 'Ljudeffekter på eller av.',
    brightness: 'Gör fängelsehålan ljusare.',
    quickslot: 'Visar den andra snabbplatsen.',
    language: 'Byter språk i spelet.',
    agent: 'Om en AI i din webbläsare får se och spela spelet. På tills du stänger av det.',
  },
  title: {
    text: 'Fyra val: {play}, {rankings}, {badges} och {about}. Knappen {settings}, språkknappen och knappen {wiki}, som öppnar den här wikin i en ny flik, ligger i samma övre hörn. Pilen i det andra hörnet går tillbaka till webbplatsens startsida.',
  },
  choose: {
    text: 'Tryck på en klass för att välja den och tryck igen för att läsa om den. Varje klass har sin egen sparade omgång, och om du startar en ny raderas den. Knappen för utmaningar fungerar när du har vunnit en omgång. Vissa klasser måste låsas upp först. Första gången du startar ett nytt spel visas en berättelse på en svart sida; stäng den för att gå in i fängelsehålan.',
  },
  rankings: {
    text: 'De bästa omgångarna efter poäng, en per rad, med ett sken bakom den senaste. Tryck på en rad för att se omgångens siffror, utrustning och emblem.',
  },
  badges: {
    text: 'Emblemen du har står först; tryck på ett för att läsa hur du fick det. De andra är nedtonade och kan inte öppnas.',
  },
  pages: {
    back: 'På de här sidorna går pilen i hörnet tillbaka, och det gör Esc också. På huvudmenyn stänger Esc bara fönster.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Mer: {page}',
} satisfies WikiTranslation<typeof en>;
