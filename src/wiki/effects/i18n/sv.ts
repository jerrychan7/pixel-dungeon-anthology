import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'Ett monster attackerar andra monster som det ser; finns inget i sikte går det fortfarande på dig.',
    Barkskin: 'Extra rustning som avtar.',
    Bleeding: 'Du förlorar hälsa varje tur, mindre och mindre.',
    Blindness: 'Du ser bara rutorna intill dig och kan inte läsa skriftrullar.',
    Burning: 'Du tar eldskada.',
    Charm:
      'Du kan inte slå den som tjusade dig i närstrid; kastvapen och trollstavar fungerar som vanligt.',
    Combo: 'En gladiators träffar i snabb följd gör extra skada.',
    Cripple: 'Du rör dig långsammare.',
    Disguise: 'Du ser ut som en annan klass. Bara utseendet ändras.',
    Frost: 'Djupfrusen: du kan inte agera.',
    Hunger: 'Du behöver äta.',
    Invisibility: 'Monster kan inte se dig.',
    Levitation: 'Du svävar över fällor, klyftor och vatten.',
    Light: 'Du ser längre på mörka platser.',
    MindVision: 'Du förnimmer alla monster på våningen.',
    Ooze: 'Frätande gyttja äter på dig tills du tvättar bort den.',
    Paralysis: 'Du kan inte agera.',
    Poison: 'Du förlorar hälsa varje tur; ju mer tid som återstår, desto mer förlorar du.',
    Rage: 'Ett monster rusar mot oljudet och går även över rutor som det annars undviker, till exempel fällor.',
    Roots: 'Du kan inte förflytta dig, men du kan fortfarande attackera.',
    Shadows: 'Monster kan inte se dig, och du ser bara rutorna intill dig.',
    Terror: 'Ett monster flyr från den som skrämde det.',
    Vertigo: 'Varje steg går i en slumpmässig riktning; är vägen spärrad står du kvar.',
    Slow: 'Allt du gör tar längre tid.',
    Health: 'Örter läker dig långsamt medan du står still.',
    HerbalArmor: 'Rötter runt dig absorberar skada medan du står still.',
    Marked: 'Märkt för offerelden.',
    DeferedDamage: 'Skada som en glyf har hållit tillbaka och som betalas av lite i taget.',
  },
  does: {
    barkskin:
      'Intensiteten minskar med ett varje tur. Vid intensitet {level} ger effekten till exempel upp till {armor} mer i absorberad skada och varar {turns} turer.',
    barkskinFrom:
      'En väktare som kliver in i högt gräs eller på en planta får intensiteten en tredjedel av maxhälsan (avrundat nedåt). Att äta {carpaccio} ger ibland en fjärdedel (avrundat nedåt). Får du effekten igen höjs intensiteten bara till det nya värdet om det är högre; värdena läggs inte ihop.',
    bleeding:
      'Varje tur sjunker intensiteten till ett slumpmässigt värde mellan hälften av och strax under den nuvarande, och du förlorar så mycket hälsa.',
    burning:
      'Elden kan förstöra en skriftrulle i packningen eller tillaga mysteriekött, och den sätter eld på brännbar mark. Ju mer hälsa du har förlorat, desto troligare är det att elden slocknar i förtid. Med full hälsa händer det aldrig.',
    charm:
      'Ett tjusat monster kan oftast inte attackera den som tjusade det, men en del gör det ändå. De står listade under {glyph}.',
    combo: 'Kedjan bryts om nästa träff kommer för sent. Tabellen finns på sidan {page}.',
    cripple: 'Attackerna påverkas inte.',
    disguise:
      'Om du dricker ur {well} igen läggs {again} turer till och du byter till en annan förklädnad, aldrig din egen klass.',
    fury: 'Bara en bärsärk får effekten, när hälsan är högst {health}.',
    gases:
      'Giftig gas gör ingen skada, och du får ingen av de här effekterna: {list}. Effekter som du redan har finns kvar.',
    hunger:
      'Hungern kontrolleras i början och därefter med intervallet nedan. Medan du svälter upphör den naturliga läkningen, och vid varje kontroll är chansen {chance} att du tar {damage} skada. Intervallet är längre medan du har effekten {shadows}.',
    paralysis:
      'Medan du är förlamad eller frusen är ditt undvikande {evasion} av det vanliga; ett förlamat monster kan inte undvika alls. Skada kan häva förlamningen: ju större skadan är jämfört med din hälsa, desto troligare.',
    shadows:
      'Du får effekten genom att stå i ljuset i rummet {garden} utan någon fiende i synfältet. Den försvinner {turns} turer efter att du har gått därifrån. Medan du är gömd ökar hungern {slower} gånger långsammare.',
    slowness:
      'Ju fler turer som återstår, desto långsammare är du. Farten går tillbaka mot det vanliga när effekten klingar av.',
    sniper: 'Nästa kast med ett kastvapen mot fienden i siktet tar {time} av den vanliga tiden.',
    terror: 'Skada häver effekten, om det inte återstår minst {turns} turer.',
    weakness: 'Alla trollstavar töms när effekten börjar.',
    marked:
      'Att dö med märket räknas som ett offer till en offereld på våningen. Ett monster räknas bara om det fortfarande skulle ge dig erfarenhet. En märkt hjälte för märket vidare till den som träffas av hjältens närstridsattack eller kastvapen, men inte genom att avfyra en trollstav.',
    herbalArmor:
      'Effekten från plantan kan absorbera skada motsvarande {share} av din maxhälsa. Den gör ingenting för monster.',
    deferred:
      'Det fortsätter tills all uppskjuten skada har betalats av. Ny uppskjuten skada läggs till.',
    amok: 'Precis som ett monster med effekten {rage} går det över rutor som det annars undviker, till exempel fällor.',
    blindness: 'Ett bländat monster ser också bara rutorna intill sig.',
    frost: 'Mysteriekött i din ryggsäck kan förvandlas till fryst carpaccio.',
    levitation:
      'När effekten upphör landar du och utlöser det som finns under dig: en fälla löser ut, och över en klyfta faller du.',
  },
  value: {
    upTo: 'upp till {turns}',
    ofNormal: '{speed} av det vanliga',
    atLeast: 'minst {distance} rutor',
    ofMaximum: '{share} av maxhälsan',
  },
  ends: {
    reload: 'Försvinner när en sparad omgång laddas.',
    burningWater: 'Att kliva ner i vatten, om du inte svävar.',
    burningFrost: 'Att bli frusen.',
    anyDamage: 'Att ta skada av något slag.',
    fury: 'Hälsan stiger över gränsen.',
    invisibility:
      'Med en fiende i synfältet: en närstridsattack, att använda en trollstav, att läsa en skriftrulle eller språnget från krigarrustningen. Att kasta avslutar inte effekten.',
    ooze: 'Att kliva ner i vatten.',
    roots: 'Att börja sväva. Det som redan svävar kan inte bli fastrotat.',
    shadows: 'En fiende kommer i sikte.',
    sniper: 'Att kasta ett vapen mot vilken fiende som helst förbrukar effekten.',
    herbalHealing: 'Att förflytta sig eller att få full hälsa.',
    herbalArmor: 'Att förflytta sig eller att ha förbrukat det som kan absorberas.',
  },
  ring: 'Den förkortar vissa negativa effekter (källor märkta ◆) och kan minska skadan från eld, förgiftning, giftig gas, blixtar och vissa monsters magi till ett slumpmässigt lägre värde.',
  ringCursed: 'En ring med negativ nivå förkortar ingenting.',
  stack: {
    adds: 'tiden läggs ihop',
    replaces: 'ersätter det gamla värdet',
    larger: 'det högsta värdet behålls',
  },
  from: {
    always: 'Hjälten har alltid effekten',
    berserker: 'Bärsärk vars hälsa sjunker till högst {percent}%',
    gladiator: 'Gladiatorns närstridsträffar',
    sniper: 'Träff med kastvapen som krypskytt eller stridsmagiker',
    markedHero: 'Att träffas av en märkt hjälte',
    warlock: 'Häxmästare som får erfarenhet',
  },
  condition: {
    heroOnly: 'bara hjälten',
    sniperTime: 'varar {factor} gånger vapnets vanliga attacktid',
  },
  strength: 'intensitet',
  damageOf: '{damage} skada vid {health} i hälsa',
  hero: {
    rogue: 'Skurk',
    others: 'Andra klasser',
  },
  head: {
    ringDuration: 'Effektens längd',
    ringResist: 'Chans att stå emot skada',
    ends: 'Upphör i förtid',
    immune: 'Immuna',
    level: 'Startintensitet',
    total: 'Total skada',
    average: 'Genomsnitt',
    healthLeft: 'Återstående hälsa',
    goesOut: 'Slocknar per tur',
    hero: 'Hjälte',
    hungry: 'Hungrig efter',
    starving: 'Svälter efter',
    damageTaken: 'Tagen skada',
    breaks: 'Chans att hävas',
    left: 'Turer kvar',
    now: 'Skada den här turen',
    actionTime: 'Tid per handling',
    every: 'Kontrollintervall',
    food: 'Mat',
    restores: 'Hungern skjuts upp',
  },
  rules: {
    title: 'När en effekt upprepas, och {ring}',
    repeat:
      'Om källan inte säger något annat gäller följande när du får en effekt som du redan har:',
  },
  food: {
    all: 'helt',
  },
  hunger: {
    more: 'Mer på sidan {page}.',
  },
  fact: {
    damagePerTurn: 'Skada per tur',
    damageDealt: 'Utdelad skada',
    speed: 'Rörelsehastighet',
    view: 'Synvidd',
    strength: 'Styrka',
    restores: 'Återställd hälsa per gång',
    restoresEvery: 'Återställningsintervall',
  },
} satisfies WikiTranslation<typeof en>;
