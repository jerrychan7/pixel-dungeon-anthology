import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'De fyra klasserna',
  classColumn: 'Klass',
  health: 'Hälsa',
  strength: 'Styrka',
  weapon: 'Vapen',
  carried: 'Övrig utrustning',
  quickslot: 'Snabbplats',
  known: 'Känt från början',
  unlock: 'Upplåsning',
  none: 'inget',
  always: 'från början',
  unlockShort: 'efter {boss}',
  quantity: '{item} × {n}',
  common:
    'Alla klasser börjar dessutom med {armor} (påtagen), {food} och {keyring}. All utrustning du börjar med är identifierad.',
  unlockHuntress:
    '{huntress} är låst tills {boss} (våning {depth}) har dödats en gång, i valfri omgång med valfri klass.',
  traits: 'Klassens egenskaper',
  quoted: '”{text}”',
  warrior1: 'Styrkan är {str}. De andra börjar med {base}.',
  warrior2: '{sword} kan smidas om: se {upgrading}.',
  warrior3:
    'När du kastar räknas träffsäkerheten som om vapnet krävde {points} styrkepoäng mer. Skadan och kasttiden påverkas inte.',
  warrior4: 'All mat du äter återställer dessutom upp till {heal} hälsopoäng.',
  warrior5: '{potion} är identifierad från början.',
  mage1: '{wand} kan avförtrollas: se {upgrading}.',
  mage2:
    'För en magiker är det bara uppgraderade trollstavar som laddas snabbare: tiden för en laddning är {base} turer delat med kvadratroten ur (trollstavens nivå plus ett). En trollstav som inte har uppgraderats laddas precis lika snabbt som för alla andra, även den du börjar med, fast spelets text inte säger det. En trasig trollstav räknas som ej uppgraderad.',
  chargeLevel: 'Trollstavens nivå',
  chargeMage: 'Magiker: turer per laddning',
  chargeOther: 'Andra',
  mage3:
    'All mat du äter återställer {charge} laddning på varje trollstav du har med dig, både utrustad och i packningen.',
  mage4:
    'Bara en magiker kan utrusta en trollstav som vapen. Den har inget styrkekrav. Skadan i närstrid finns på {wands}.',
  mage5: '{scroll} är identifierad från början.',
  rogue1: 'Ringen du börjar med är {ring} +{level}, och den sitter redan på.',
  rogue2: 'När du sätter på en ring av okänd sort får du veta sorten, men inte nivån.',
  rogue3:
    'Varje styrkepoäng utöver vad rustningen du bär kräver ger {bonus} mer i undvikande. Det gäller alla rustningar, en lättare rustning ger bara fler överflödiga styrkepoäng. Spelets text nämner bara lätt rustning.',
  rogue4:
    'Chansen att upptäcka en dold ruta medan du går är högre: {low} på nivå {first} och {high} från nivå {last}, mot {otherLow} och {otherHigh} för de andra klasserna. Efter att du har läst in ett sparat spel räknas chansen som på nivå {first}: se {noticing}.',
  rogue5:
    'Hungern ökar med {rogue} turers mellanrum, för andra klasser med {other} turers mellanrum. Se {hunger}.',
  rogue6: '{scroll} är identifierad från början.',
  huntress1: 'Hälsan är {health} från början i stället för {base}.',
  huntress2:
    '{boomerang} kommer tillbaka när den har kastats och kan, till skillnad från andra kastvapen, uppgraderas.',
  huntress3:
    'Överflödig styrka ger extra skada med kastvapen men inte med närstridsvapen, tvärtom mot de andra klasserna. När du kastar räknas dessutom träffsäkerheten och hastigheten som om vapnet krävde {points} styrkepoäng mindre.',
  huntress4:
    'En daggdroppe läker {extra} hälsopoäng mer: {near} på våning {first}–{every} och {far} från våning {from}, där andra får {otherNear} och {otherFar}.',
  huntress5: 'Monster på exakt {distance} rutors avstånd syns även genom väggar.',
  throwEquip:
    '{rogue} och {huntress} kan även utrusta kastvapen på vapenplatsen, vilket andra klasser inte kan.',
  armorTitle: 'Rustningsförmåga',
  armorFrom: 'Förmågan hör till {armor}.',
  subclassTitle: 'Inriktningar och mästerskapets bok',
  tomeWhere:
    'En inriktning får du genom att läsa {tome}. Varje klass har två att välja mellan. {tengu}, bossen på våning {depth}, släpper boken, med undantaget nedan.',
  tomeBadge: 'Första gången du plockar upp boken får du klassens mästerskapsemblem.',
  choices: 'Inriktningar: {first}, {second}.',
  gladiator:
    'Bara träffar med ett närstridsvapen räknas (inte bara händer, trollstavar eller kastvapen). Från och med träff nummer {from} i en kedja lägger varje träff till en andel av sin skada efter rustningen: {bonus} först och sedan {step} mer för varje ytterligare träff. Kedjan bryts om nästa träff kommer för sent. Se {combo}.',
  berserkerFury:
    'Om du förlorar hälsa och högst {share} av din maxhälsa är kvar får du effekten {fury}: skada × {factor}, med närstridsvapen, bara händer och kastvapen, tills hälsan är över {share} igen. Du får den också om du väljer den här inriktningen medan du har högst {share}, eller om det hjältemodiga språnget kostar så mycket hälsa att du hamnar där.',
  berserkerSpeed:
    'Med minst {from} varelser på rutorna runt dig, vänner inräknade (spelets text säger fiender), går närstridsattackerna snabbare: {two} kortare tid med {from}, {each} kortare för varje varelse till och {eight} kortare när alla åtta rutor är upptagna. Kast påverkas inte. Se {speed}.',
  warlock:
    'Utlöses varje gång du får erfarenhet, även av {experience}. Spelets text säger att det sker efter att du har dödat en fiende, men att döda något som inte ger erfarenhet gör ingenting. Du får tillbaka {min} hälsopoäng på våning {first}–{every}, {step} mer för varje ytterligare {every} våningar och {max} från våning {from}. Hungern går dessutom tillbaka med {hunger} turer.',
  battlemage:
    'Kräver en trollstav på vapenplatsen. En träff som gör skada ger först trollstaven {charge} laddning tillbaka och lägger sedan dess nuvarande antal laddningar till skadan: från {empty} med en tom trollstav upp till trollstavens högsta antal laddningar ({cap} för den du börjar med, högst {most} efter uppgraderingar). En full trollstav får ingen laddning, och om den är uppgraderad förlorar den en poäng hållbarhet.',
  battlemageMark: 'Ett kast som träffar märker dessutom målet, precis som hos {sniper}.',
  assassin:
    'Närstridsattacker (även med bara händerna) och kastvapen gör extra skada mot ett monster som inte har upptäckt dig, och en hårdare träff kan ge mer: en träff som skulle göra {damage} får till exempel {min}–{max} extra. Att avfyra en trollstav ger ingen bonus, och {exempt} tar inte den här extra skadan. Se {surprise}.',
  freerunnerSpeed:
    'Medan du inte svälter och din styrka räcker för rustningen rör du dig {speed} gånger så fort som normalt.',
  freerunnerEvasion:
    'Under samma villkor är undvikandet × {evasion} medan du är på väg någonstans, även när du går fram för att attackera eller plocka upp något. Om du blir träffad stannar du, och bonusen är borta tills du går igen. Står du still eller attackerar där du står får du ingen bonus.',
  sniper:
    'Kastvapen ignorerar målets rustning. Ett kast som träffar märker målet under {mark} gånger vapnets vanliga attacktid. Om ditt nästa kast går mot det märkta målet tar det {half} av den vanliga tiden. Ditt nästa kast mot vilken varelse som helst förbrukar den gamla märkningen. Närstridsattacker, även spektralblad, får ingenting.',
  wardenBark:
    'När du kliver in i högt gräs eller på en växt får du effekten {barkskin} med en tredjedel av din maxhälsa (avrundat nedåt). Den läggs till rustningen och minskar med ett varje tur.',
  wardenLoot:
    'Varje gång en växt utlöses, oavsett av vem eller vad, kan den lämna ett frö ({seed}) och en daggdroppe ({dew}). Högt gräs ger inget extra.',
  allTitle: 'Gemensamt för alla hjältar',
  growth:
    'Varje nivå höjer maxhälsan, träffsäkerheten och undvikandet, inte styrkan. Hur mycket de ökar och hur mycket erfarenhet varje nivå kräver står i {levels}.',
  cap: 'Det finns ingen högsta nivå. När du är över nivå {limit} ger inga monster längre erfarenhet. {experience} ger dig ändå en nivå till.',
  searching:
    'Sökning undersöker rutorna upp till avståndet {distance} och hittar alltid det som är gömt där. Den tar {turns} turer om inget hittas. När något hittas kan den ta {long} turer: chansen är {low} på nivå {first} och {high} från nivå {last} ({rogueLow} och {rogueHigh} för {rogue}). {ring} ändrar avståndet. Att märka saker medan du går: {noticing}.',
  regeneration:
    'Om du inte svälter får du tillbaka {health} hälsopoäng med {turns} turers mellanrum. Se {regen}.',
  strengthLinks: 'Styrka: {potion} höjer den. Se {short} och {damage}.',
  lowStrength: 'för lite styrka',
  spareStrength: 'din skada',
  comboLink: 'kombinationstabellen',
  armorShared: 'Alla rustningsförmågor',
  armorKit: 'Klassrustning görs med {kit}, som {king} släpper på våning {depth}.',
  upgradingSection: '”Uppgradera föremål”',
  noticingSection: '”Upptäcka dolda saker”',
  levelsSection: '”Erfarenhet och hjältenivåer”',
  wandsLink: 'sidan om trollstavar',
} satisfies WikiTranslation<typeof en>;
