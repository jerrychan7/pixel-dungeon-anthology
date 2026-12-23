// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'gyllene bi',
    desc: 'Trots sin ringa storlek brukar gyllene bin försvara sin herre ursinnigt. Men de lever inte länge.',
  },
  Blacksmith: {
    name: 'trollsmed',
    gold1:
      "Hörru, människa! Vill'u göra lite nytta, va? Ta den här hackan och gräv fram lite _mörk guldmalm_ åt mig, _15 bitar_ borde räcka. Hur jag ska betala, menar'u? Din snikna...\nJa, ja, jag har inga pengar att betala med, men jag kan smida lite åt dig. Skatta dig lycklig, jag är den ende smeden här omkring.",
    blood1:
      "Hörru, människa! Vill'u göra lite nytta, va? Ta den här hackan och _döda en fladdermus_ med den, jag behöver dess blod på hackan. Hur jag ska betala, menar'u? Din snikna...\nJa, ja, jag har inga pengar att betala med, men jag kan smida lite åt dig. Skatta dig lycklig, jag är den ende smeden här omkring.",
    noPickaxe: "Skojar'u? Var är min hacka?!",
    gold2: 'Mörk guldmalm. 15 bitar. Ärligt talat, är det så svårt?',
    blood2: 'Jag sa att jag behöver fladdermusblod på hackan. Raska på!',
    completed: 'Jaha, du är tillbaka... Bättre sent än aldrig.',
    getLost: 'Jag är upptagen! Stick och brinn!',
    looksBetter: 'ditt föremål ({item}) ser verkligen bättre ut nu',
    differentItems: 'Välj 2 olika föremål, inte samma föremål två gånger!',
    sameType: 'Välj 2 föremål av samma sort!',
    identify: 'Jag måste veta vad jag jobbar med, identifiera dem först!',
    cursed: 'Jag jobbar inte med förbannade föremål!',
    junk: 'Det är skräp, kvaliteten är för dålig!',
    cannotReforge: 'Jag kan inte smida om de här föremålen!',
    desc: 'Den här trollsmeden ser ut som alla troll: han är lång och mager, och hans hud liknar sten både i färg och struktur. Trollsmeden pysslar med oproportionerligt små verktyg.',
  },
  Ghost: {
    name: 'sorgset spöke',
    defenseVerb: 'undvek',
    desc: 'Spöket är knappt synligt. Det ser ut som en formlös fläck av svagt ljus med ett sorgset ansikte.',
    rose1:
      'Var hälsad, äventyrare... En gång var jag som du - stark och självsäker... Och nu är jag död... Men jag kan inte lämna den här platsen... Inte förrän jag har min _torkade ros_... Den betyder så mycket för mig... Något monster stal den från min kropp...',
    rose2: 'Snälla... Hjälp mig... _Hitta rosen_...',
    rose3:
      'Ja! Ja!!! Det är den! Snälla, ge mig den! Och du kan ta ett av de här föremålen, de kanske kommer till nytta på din färd...',
    rat1: 'Var hälsad, äventyrare... En gång var jag som du - stark och självsäker... Och nu är jag död... Men jag kan inte lämna den här platsen... Inte förrän jag har fått min hämnd... Dräp den _stinkande råttan_ som tog mitt liv...',
    rat2: 'Snälla... Hjälp mig... _Dräp vidundret_...',
    rat3: 'Ja! Den fula besten är död och jag kan äntligen få ro... Snälla, ta ett av de här föremålen, de kanske kommer till nytta på din färd...',
    curse1:
      'Var hälsad, äventyrare... En gång var jag som du - stark och självsäker... Och nu är jag död... Men jag kan inte lämna den här platsen, för jag är bunden av en ohygglig förbannelse... Snälla... Hjälp mig... _Krossa förbannelsen_...',
    curse2:
      'Tack, {hero}! Förbannelsen är bruten och jag kan äntligen få ro... Snälla, ta ett av de här föremålen, de kanske kommer till nytta på din färd...',
    yes: 'Ja, jag ska göra det åt dig',
    no: 'Nej, jag kan inte hjälpa dig',
    weapon: 'Spökets vapen',
    armor: 'Spökets rustning',
    farewell: 'Adjö, äventyrare!',
  },
  Imp: {
    name: 'ambitiös smådjävul',
    defenseVerb: 'undvek',
    desc: 'Smådjävlar är lägre demoner. De utmärker sig varken för styrka eller magisk begåvning, men de är ganska klipska och sällskapliga. Många smådjävlar lever hellre bland icke-demoner.',
    golems1:
      'Är du äventyrare? Jag älskar äventyrare! Man kan alltid lita på dem när något behöver dödas. Har jag rätt? Mot en belöning, förstås ;)\nI mitt fall är det _golemer_ som måste dödas. Du förstår, jag ska starta en liten affär här, men de dumma golemerna är dåliga för affärerna! Det är mycket svårt att förhandla med vandrande granitklumpar, fördömt! Så snälla, döda... låt oss säga _6 av dem_ så får du en belöning.',
    monks1:
      'Är du äventyrare? Jag älskar äventyrare! Man kan alltid lita på dem när något behöver dödas. Har jag rätt? Mot en belöning, förstås ;)\nI mitt fall är det _munkar_ som måste dödas. Du förstår, jag ska starta en liten affär här, men de där galningarna köper ingenting själva och skrämmer bort andra kunder. Så snälla, döda... låt oss säga _8 av dem_ så får du en belöning.',
    golems2: 'Hur går din golemsafari?',
    monks2:
      'Åh, du lever fortfarande! Jag visste att din kung-fu var starkare ;) Glöm bara inte att ta munkarnas polletter.',
    cya: 'Vi ses, {hero}!',
    hey: 'Psst, {hero}!',
    message:
      'Åh ja! Du är min hjälte!\nNär det gäller din belöning har jag inte kontanter på mig just nu, men jag har något bättre åt dig. Det här är min familjs arvsring: min farfar tog den från en död paladins finger.',
    reward: 'Ta ringen',
  },
  ImpShopkeeper: {
    greetings: 'Hej, min vän!',
    name: 'ambitiös smådjävul',
    desc: 'Smådjävlar är lägre demoner. De utmärker sig varken för styrka eller magisk begåvning. Men de är ganska klipska och sällskapliga, och många av dem lever och gör affärer hellre bland icke-demoner.',
  },
  MirrorImage: {
    name: 'spegelbild',
    desc: 'Den här illusionen liknar dig väldigt mycket, men är blekare och rycker lite.',
  },
  RatKing: {
    name: 'råttkungen',
    notSleeping: 'Jag sover inte!',
    nonsense:
      'Vad är det? Jag har inte tid med sådant här nonsens, mitt rike kommer inte att regera sig självt!',
    desc: 'Den här råttan är lite större än en vanlig kloakråtta och har en liten krona på huvudet.',
  },
  Shopkeeper: {
    name: 'köpman',
    desc: 'Denna kraftiga man passar bättre i ett handelsdistrikt i en storstad än i en fängelsehåla. Hans priser förklarar varför han föredrar att göra affärer här.',
  },
  Wandmaker: {
    name: 'gammal trollstavsmakare',
    defenseVerb: 'absorberade',
    desc: 'Denna gamle men pigge herre ser lite förvirrad ut. Han skyddas av en magisk sköld.',
    message:
      'Åh, jag ser att du har lyckats! Jag hoppas att det inte var för besvärligt. Som jag lovade kan du välja en av mina fina trollstavar.',
    battle: 'Trollstav för strid',
    nonBattle: 'Fredlig trollstav',
    farewell: 'Lycka till på ditt uppdrag, {hero}!',
    berry1:
      'Å, vilken trevlig överraskning att möta en hygglig människa på en sådan plats! Jag har kommit hit för en sällsynt ingrediens - ett _rötbärsfrö_. Som magikunnig kan jag försvara mig mot monstren här, men jag går vilse på ett ögonblick, det är mycket pinsamt. Kanske kan du hjälpa mig? Jag betalar gärna för tjänsten med en av mina bästa trollstavar.',
    berry2: 'Någon tur med ett _rötbärsfrö_, {hero}? Nej? Ingen fara, jag har inte bråttom.',
    dust1:
      'Å, vilken trevlig överraskning att möta en hygglig människa på en sådan plats! Jag har kommit hit för en sällsynt ingrediens - _likdamm_. Det kan samlas från kvarlevor av skelett, och sådana finns det gott om i fängelsehålan. Som magikunnig kan jag försvara mig mot monstren här, men jag går vilse på ett ögonblick, det är mycket pinsamt. Kanske kan du hjälpa mig? Jag betalar gärna för tjänsten med en av mina bästa trollstavar.',
    dust2: 'Någon tur med _likdamm_, {hero}? Benhögar är det mest självklara stället att leta.',
    fish1:
      'Å, vilken trevlig överraskning att möta en hygglig människa på en sådan plats! Jag har kommit hit för en sällsynt ingrediens: en _fantomfisk_. Man kan fånga den med bara händerna, men den är mycket svår att se i vattnet. Som magikunnig kan jag försvara mig mot monstren här, men jag går vilse på ett ögonblick, det är mycket pinsamt. Kanske kan du hjälpa mig? Jag betalar gärna för tjänsten med en av mina bästa trollstavar.',
    fish2: 'Någon tur med en _fantomfisk_, {hero}? Du kan försöka leta i en av pölarna här.',
  },
} satisfies Translation<typeof en, 'sv'>;
