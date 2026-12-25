import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer: 'Monster som du dödar ersätts långsamt, snabbare på natten. Se {page}.',
  introHit:
    'Träffchanserna gäller en krigare utan utrustning vars hjältenivå är lika med den angivna våningens nummer. Ett monster som inte har upptäckt dig kan inte undvika.',
  introResist:
    'En källa som monstret har motstånd mot gör en slumpmässig mängd skada, från ingen alls upp till full skada. Ett immunt monster tar ingen skada från källan och får inte heller dess effekt.',
  introLevel:
    'Nivån efter erfarenheten är den högsta hjältenivå som fortfarande får erfarenheten. När hjälten är mer än {n} nivåer över den slutar också det vanliga bytet att släppas.',
  monster: 'Monster',
  variantTag: 'Sällsynt variant',
  rangedTag: 'På avstånd',
  byWeapon: 'Beror på vapnet',
  notSpawned:
    'Dessa ingår inte bland de vanliga monstren på någon våning. Varje avsnitt säger hur du möter dem.',
  hitAgainst:
    'Träffchanserna gäller en krigare utan utrustning, med en hjältenivå som motsvarar våningen där monstret börjar bli vanligt. Varje avsnitt anger våningen.',
  meleeDamage: 'Närstridsskada',
  attackTime: 'Turer per attack',
  speed: 'Rörelsehastighet',
  speedValue: '{n} × hjältens',
  flying: 'Flyger',
  yes: 'Ja',
  resists: 'Motstånd mot',
  immune: 'Immun mot',
  experienceValue: '{n}, upp till hjältenivå {level}',
  none: 'Ingen',
  byDepth: 'Per våning',
  weapon: 'Vapen',
  accuracy: 'Träffsäkerhet',
  anyScroll: 'En slumpmässig skriftrulle',
  anyPotion: 'En slumpmässig dryck',
  anyWeapon: 'Ett slumpmässigt vapen',
  gold: '{n} guld',
  variant:
    'En sällsynt variant av {base}. Den dyker bara upp bland monster som tillkommer efter att du har kommit in på en våning: varje gång {base} skulle tillkomma är chansen {chance} att det blir den här varianten i stället.',
  hasVariant: 'Sällsynt variant: {variant}.',
  bleed:
    'Varje träff har {chance} chans att ge effekten {effect}, lika stark som skadan från träffen.',
  steal:
    'Så länge monstret inte bär på något stjäl en träff något som du inte har på dig, och sedan flyr det. Det tar hela högen, eller en hel väska med allt som finns i den. Det släpper bytet när det dör.',
  fleeGold: 'Medan det flyr släpper det {n} guld varje gång det träffas av ett vapen.',
  blind: 'En lyckad stöld ger dig också effekten {effect} i {turns} turer.',
  batHeal: 'Det läker lika mycket som skadan det gör, upp till full hälsa.',
  enraged:
    'När hälsan sjunker under {health} blir det rasande och gör {damage} skada. Att bli rasande kostar det en tur.',
  poison:
    'Varje träff har {chance} chans att ge effekten {effect} i {turns} turer. Sedan drar det sig undan och spinner nät bakom sig, tills effekten upphör eller det blir inträngt.',
  burn: 'Varje träff har {chance} chans att ge effekten {effect} i upp till {burn} turer. Elden kan slockna tidigare, och det är troligare ju mindre hälsa du har. Vatten släcker den.',
  frost: 'Om det fryses tar det {damage} skada.',
  disarm:
    'Varje träff har {chance} chans att slå ner ditt vapen på golvet vid dina fötter. {knuckles} och förbannade vapen stannar i händerna.',
  paralyse: 'Varje träff har {chance} chans att ge effekten {effect} i {turns} turer.',
  charm:
    'Varje träff har {chance} chans att ge effekten {effect} i {turns} turer. Tills den upphör kan du inte slå det här monstret i närstrid. Kastvapen och trollstavar fungerar som vanligt.',
  blink:
    'När det kan se dit det är på väg och det är längre dit än {n} rutor teleporterar det dit i stället för att gå. Det tar ingen tid, så det kan attackera direkt. Sedan måste det gå {steps} rutor innan det teleporterar igen.',
  keepAway:
    'Det kan inte attackera en intilliggande ruta: det skjuter på avstånd och backar undan från dig.',
  cripple: 'Varje träff har {chance} chans att ge effekten {effect} i {turns} turer.',
  splash:
    'När du träffar det med ett vapen stänker syra tillbaka på dig. Skadan är allt från ingen alls upp till hela skadan från din träff.',
  gas: 'Varje träff med ett vapen får det att släppa ut förlamande gas.',
  explosion:
    'När det dör sprängs det och gör {damage} skada på alla intill, även dig. Rustningen absorberar en del av skadan.',
  split:
    'En vapenträff som varken dödar det eller lämnar det nästan dött klyver det i två, om en ruta intill är ledig. De delar på den hälsa som återstår. Effekterna {burning} och {poison} följer med.',
  shamanZap:
    'På avstånd avfyrar det blixtar som gör {damage} skada ({wet} om du står i vatten) och går förbi rustningen. Turer per blixt: {time}. Träffchans: {hit}. Intill dig avfyrar det inga blixtar utan slår bara i närstrid.',
  warlockZap:
    'På avstånd avfyrar det ett skuggskott som gör {damage} skada och går förbi rustningen. Turer per skott: {time}. Träffchans: {hit}. Intill dig slår det bara i närstrid.',
  weaken: 'Ett skott som träffar har {chance} chans att ge effekten {effect} i {turns} turer.',
  gaze: 'Dödsblicken är dess enda attack: {damage} skada som går förbi rustningen. Turer per användning: {time}. Träffchans: {hit}. Strålen kan träffa alla längs linjen, även andra monster och varelser.',
  curse:
    'Det återfår {n} i hälsa varje gång det agerar: varje tur medan det attackerar eller står still, men bara med {turns} turers mellanrum medan det går. Dess träffar knuffar dig en ruta bakåt om den rutan är ledig. När det dör kommer {ghost} tillbaka i dess ställe.',
  mimicGold: 'Varje träff har {chance} chans att slå ner {share} av ditt guld på golvet.',
  statueHit:
    'Det står stilla tills det tar skada, får effekten {terror} eller {amok}, eller sövs av {lullaby}. Dess skada, hastighet och träffsäkerhet kommer från vapnet det håller, som är förtrollat.',
  whereStatue: 'Står i rummet {room}.',
  wherePiranha: 'Lever i vattnet i rummet {room} och dör utanför vatten.',
  whereWraith:
    'När du öppnar en grav reser sig en på varje ledig ruta ovanför, nedanför och bredvid dig. Skelettdelar med ett förbannat föremål släpper ut en där de ligger.',
  whereMimic:
    'En del kistor är mimare: vanliga kistor från våning {from} och nedåt, vissa i rummet {treasury} (även på våning {first}) och en i rummet {ratKing} på våning {king}. Den släpper det som fanns i kistan.',
  whereFetid:
    'När du har tackat ja till uppdraget från {ghost} att hämta {skull} dyker monstret upp nästa gång du dödar {rat}, {gnoll} eller {crab} på den våningen.',
  whereCurse: 'Dyker upp i stället för {ghost} när du går med på att hjälpa till med förbannelsen.',
  ifLevel: 'upp till hjältenivå {level}',
  ifSkeletonWeapon: 'upp till hjältenivå {level}',
  ifStatueWeapon: 'vapnet det höll i',
  ifRose:
    'bara under uppdraget från {ghost} att hämta {rose}; chansen gäller det första monstret du dödar och stiger sedan tills den är säker',
  ifImp: 'bara medan du gör uppdraget från {imp} som gäller den här sortens monster',
  onHit: 'vid träff',
  source: {
    Electricity: 'blixtar (från {wand}, förtrollningen {shock}, glyfen {potential} och {trap})',
    ToxicGas: 'giftig gas',
    Sleep: 'magisk sömn',
  },
  aboutFigures: 'Om siffrorna',
  introDuration: 'Varaktigheterna anges utan {ring}, som förkortar en del av dem.',
  statueDrop: 'Det släpper vapnet det höll i (chanserna står i tabellen ovan).',
  ifSkull:
    'bara under uppdraget från {ghost} att hämta {skull}, den enda gången det här monstret dyker upp',
  statueTable:
    'Tabellen visar vapen utan uppgraderingar. Chansen att en staty håller ett uppgraderat vapen är {chance}, och då gör den mer skada. Siffrorna förutsätter att {count} exemplar av {potion} har dykt upp hittills.',
  betweenRows: 'Bara vissa våningar visas. De andra ligger nära raderna intill. ',
  healthStep: 'Hälsan ökar med {n} för varje våning.',
  pieces: '{n} st',
  enchantEffect: 'effekten av förtrollningen {name}',
  hitRow: 'Träffchanser',
  hitValue: 'våning {depth}: träffchansen mot dig är {hitsYou}, din träffchans är {youHit}',
  floors: 'Våningar',
  sameAsBase: 'Allt som inte anges här är likadant som hos {base}.',
  sameDrops: 'Släpper samma byte som {base}.',
  skeletonWeapon:
    'Flera vapen lottas fram och det minst uppgraderade behålls. Vapen nära din styrka är vanligare. Siffrorna förutsätter att {count} exemplar av {potion} har dykt upp hittills.',
  splitChance: 'Chans att få {potion} från en svärm som har klyvts {times} gånger: {list}.',
} satisfies WikiTranslation<typeof en>;
