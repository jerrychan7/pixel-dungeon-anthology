import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    'Hungern kontrolleras när en omgång börjar och sedan med {interval} turers mellanrum ({rogue}: {rogueInterval}). Varje kontroll ökar den med {step}. Du blir hungrig vid {hungry} och svälter vid {starving}. Medan du svälter är chansen vid varje kontroll {chance} att du förlorar {damage} hälsa.',
  eating: 'Att äta mat tar {eat} turer.',
  seeds: {
    title: 'Frön och deras växter',
    use: 'Kasta ett frö, eller plantera det vid dina fötter, vilket tar {turns} tur, så växer växten upp. Den nya växten löser inte ut direkt, inte ens under en varelse eller under dig: något måste kliva eller landa på rutan efteråt. Den verkar en enda gång, när en varelse som går på marken eller ett föremål rör vid den, och vissnar sedan. Svävande och flygande varelser passerar över den.',
    alchemy:
      'Lägg minst tre frön i {pot} för att få en dryck. Chansen att få en slumpmässig dryck är ett delat med antalet frön ({random} med tre). Annars väljs sorten i proportion till hur många frön av varje sort du har lagt i.',
    grass:
      'Utan {ring} är chansen {chance} att {grass} släpper ett slumpmässigt frö när det trampas ner. En uppgraderad ring höjer chansen. Med en försämrad ring släpps varken frön eller dagg. Ingenting släpps i utmaningen ”{noHerbalism}”.',
    warden:
      'När du som {warden} kliver på en växt får du effekten {barkskin} med en styrka på en tredjedel av maxhälsan (avrundat nedåt), och en växt som vissnar kan lämna efter sig ett frö ({seed}) eller en daggdroppe ({dew}). Att trampa ner {grass} ger också effekten {barkskin} med samma styrka.',
    common:
      'Ett frö säljs för {price} guld. Ett slumpmässigt frö är av en viss sort med chansen {chance} (aldrig {rotberry}), och på en vanlig våning hittar du en viss sort i ungefär {found} av fallen.',
    shop: 'Om {shopkeeper} träffas av en växts eld, kyla eller gas lämnar han platsen och varorna försvinner.',
  },
  restores: 'Minskad hunger',
  points: '{points}',
  warriorMage:
    'När du äter någon av matvarorna här får du som {warrior} även {heal} hälsa tillbaka, och som {mage} får dina trollstavar en laddning var.',
  perFloor:
    'Varje vanlig våning får en matbit, och chansen att just den är av den här sorten är {chance}. Chansen ovan att hitta den är räknad på många genererade omgångar och kan därför skilja sig något. I utmaningen ”{noFood}” görs maten om till guld.',
  alchemy: 'Tre sådana frön i {pot} ger {potion} med chansen {chance}.',
  alchemyRotberry:
    'Ett sådant frö och två andra frön i {pot} ger {potion} med chansen {chance}. Det är ett uppdragsföremål: om du kokar en dryck på det går uppdraget inte att slutföra.',
  startsWith: 'Alla hjältar börjar med en.',
  unsellable: 'Kan inte säljas: {list}.',
  kept: 'Behålls när {ankh} väcker dig till liv igen: {list}.',
  poisonByDepth: 'Skada av giftet efter våning:',
  poisonByHealth: 'Skada av giftet efter din maxhälsa:',
  head: {
    effect: 'Det som händer',
    maxHealth: 'Maxhälsa',
    pile: 'Guld i en hög',
    healed: 'Läkt hälsa',
    drops: 'Droppar i flaskan',
    healedShare: 'Läkt (andel av maxhälsan)',
    class: 'Klass',
    ways: 'Välj en av',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Inget annat',
    upTo: '{buff} i upp till {turns}',
    heal: 'Läker {percent} av maxhälsan',
    cure: 'Tar bort {list}',
    barkskin: '{buff} (styrka {percent} av maxhälsan, avtar varje tur)',
  },
  rules: 'Allmänna regler',
  found: {
    normal: 'vanliga våningar',
    depth: 'våning {list}',
    depths: 'våningarna {list}',
    others: 'övriga våningar',
    about: '{where}, ungefär {chance}',
    sure: '{where}, alltid',
  },
  bagSlot: 'En väska tar själv upp en plats i din ryggsäck.',
  slots: 'Platser',
  holds: 'Rymmer: {list}.',
  byHealthPoison: 'längre med högre maxhälsa',
  byHealthBarkskin: 'styrkan beror på maxhälsan',
  byDepth: 'längre på djupare våningar',
  bombSurvivor: 'om varelsen överlever explosionen',
  tomeFury: 'vid val av bärsärk när hjälten är svårt skadad',
  untilMoved: 'medan varelsen står stilla',
  wardenAnyPlant: 'en väktare kliver på valfri växt',
  ChargrilledMeat: {
    '1': 'Görs av {meat} som bränns: om det ligger i eld tillagas det alltid. Medan du har effekten {burning} väljs varje tur en slumpmässig sak i din ryggsäck (inte inuti en väska), och köttet tillagas bara om just det väljs.',
  },
  OverpricedRation: {
    '1': 'I utmaningen ”{noFood}” säljer butiken guld i stället för den.',
  },
  FrozenCarpaccio: {
    '1': 'Görs av {meat} som fryses: om det ligger i sträng kyla fryser det alltid. När du får effekten {frost} väljs en slumpmässig sak i din ryggsäck (inte inuti en väska), och köttet fryser bara om just det väljs.',
  },
  MysteryMeat: {
    '1': 'Att äta det rått kan skada dig. Bränner du det får du {grilled} och fryser du det får du {carpaccio}. Ingetdera är skadligt.',
  },
  Firebloom: {
    Seed: {
      '1': 'Sätter sin ruta i brand, vilket ger en varelse där effekten {burning} i upp till {burnTurns} turer. Elden sprider sig till sådant som kan brinna.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Fryser sin ruta och rutorna omkring som inte skymmer sikten (högst {cells}): varelser där får effekten {frost} i {frostTurns} turer, eller tills de tar skada. Den släcker också eld och förvandlar {meat} på marken till {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'Varelsen som kliver på den får effekten {poisoned}. Ett föremål får den bara att vissna.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'När en varelse kliver på den släpper den ut ett moln som sprider sig. Alla som är i molnet får effekten {vertigo} i {vertigoTurns} turer. Ett föremål utlöser inte molnet.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'Varelsen som kliver på den får effekten {herbal}: den läker {healPercent} av maxhälsan med {every} turers mellanrum, tills den flyttar sig eller har full hälsa.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'Varelsen som kliver på den får effekten {herbalArmor}, som varar så länge den inte flyttar sig. Hos hjälten absorberar den skada från attacker, sammanlagt upp till {blockPercent} av maxhälsan. Den stoppar inte gift eller eld och gör ingenting för monster.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Teleporterar varelsen som kliver på den till en slumpmässig plats på samma våning. Det fungerar även på monster.',
      '2': 'Ingenting teleporteras på {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} eller den sista våningen.',
    },
  },
  Rotberry: {
    Seed: {
      '1': 'Ett uppdragsföremål för {wandmaker}: lämna fröet till honom i utbyte mot en trollstav. När du plockar upp det börjar alla monster på våningen gå mot dig.',
      '2': 'Den uppvuxna växten släpper ut giftig gas och tappar sitt frö igen, och en varelse som rörde vid den får effekten {roots} i {rootsTurns} turer.',
    },
  },
  IronKey: {
    '1': 'Öppnar en låst dörr på våningen där den hittades. Den ligger på samma våning som dörren till {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue} eller {armory}. Nyckeln i {pit} ligger bland skelettdelarna och släpper ut dig.',
    '2': 'Dörren till bossarenan på {floor10} är också låst. Nyckeln ligger i en kista i rummet före arenan.',
  },
  GoldenKey: {
    '1': 'Öppnar en låst kista eller en kristallkista på samma våning. Den finns bara när {vault} har en låst kista eller kristallkistor. I vissa valv ligger priset i stället bara på en piedestal. Med två kristallkistor finns det ändå bara en nyckel, så du får en av de två.',
  },
  SkeletonKey: {
    '1': 'Släpps av en boss och öppnar den låsta vägen ner på bossvåningen.',
  },
  Keyring: {
    '1': 'Nycklar hamnar i den av sig själva.',
    '2': 'När {ankh} väcker dig till liv igen går nyckelringen och alla nycklar på den förlorade.',
  },
  ScrollHolder: {
    '1': 'Skriftrullar i den kan inte brinna upp när du fattar eld.',
    '2': 'I utmaningen ”{noScrolls}” säljer butiken guld i stället för den.',
  },
  SeedPouch: {
    '1': 'När du köper den flyttas fröna du redan bär dit, och nya hamnar där av sig själva.',
    '2': 'I utmaningen ”{noHerbalism}” säljer butiken guld i stället för den.',
  },
  WandHolster: {
    '1': 'Trollstavar i det fortsätter att laddas.',
  },
  CorpseDust: {
    '1': 'Efterfrågas av {wandmaker}, som ger en av två trollstavar för det. Det ligger bland skelettdelar på våningen.',
    '2': 'Det är förbannat: när du öppnar skelettdelarna där det ligger släpps {wraith} lös. Om det inte finns plats för den förlorar du {curseDamage} av din nuvarande hälsa.',
  },
  PhantomFish: {
    '1': 'Efterfrågas av {wandmaker}, som ger en av två trollstavar för den. Den är gömd i vatten på våningen.',
    '2': 'Du kan äta den i stället och få effekten {invisibility} i {invisibilityTurns} turer, men då är den borta.',
  },
  DriedRose: {
    '1': 'Efterfrågas av {ghost}, som ger ett vapen eller en rustning för den. När du har tagit uppdraget släpps den av {rat}, {gnoll} eller {crab} på den våningen, senast efter {maxKills} dödade monster.',
  },
  RatSkull: {
    '1': 'Efterfrågas av {ghost}, som ger ett vapen eller en rustning för den. När du har tagit uppdraget lockar du fram {fetidRat} genom att döda {rat}, {gnoll} eller {crab} på den våningen, och den släpper skallen.',
  },
  Pickaxe: {
    '1': 'Du får låna den av {blacksmith} för hans uppdrag, och han tar sedan tillbaka den. Den bryter mörk guldmalm ur ådrorna i grottornas väggar. Brytningen tar {mineTurns} turer (att plocka upp malmen inräknat) och ökar hungern med {mineHunger}.',
    '2': 'Som vapen gör den {damage} i skada och kräver {strength} styrka. Den andra versionen av uppdraget går ut på att fläcka den med blod genom att döda {bat} med den.',
  },
  DarkGold: {
    '1': 'När {blacksmith} ber om mörk guldmalm, ta med {wanted} stycken och {pickaxe}. Han tar allihop, även de överflödiga. Som tack kan han smida om en enda gång: du väljer två föremål av samma sort, det med högre nivå uppgraderas och det andra försvinner. Båda måste vara identifierade, och inget av dem får vara förbannat eller försämrat.',
  },
  DwarfToken: {
    '1': 'När du har tagit uppdraget från {imp} släpps de av det monster han namnger, {golem} eller {monk}. Ta med {golems} stycken om uppdraget gäller {golem}, eller {monks} om det gäller {monk}.',
    '2': 'Belöningen är en förbannad ring på nivå +{rewardLow} eller +{rewardHigh}. Bara en pollett tas, resten får du behålla.',
  },
  Amulet: {
    '1': 'Den ligger på {lastFloor}. När du har plockat upp den kan du avsluta omgången från föremålet, eller klättra tillbaka och lämna via trappan på den första våningen.',
  },
  Ankh: {
    '1': 'När du är på väg att dö dricks {vial} först om den är full. Annars får du frågan om du vill använda {ankh}. Du återvänder med full hälsa och hungern nollställd, och behåller det du har utrustat samt uppdragsföremål och andra speciella föremål (men inte {rotberry}). Allt annat går förlorat: allt guld, framstegen mot nästa nivå och dina väskor med allt i dem, så även nycklarna i {keyring} försvinner. Förbannelser på utrustade föremål tas bort.',
    '2': 'På en vanlig våning kommer du tillbaka vid ingången och monstren återställs. Nycklar som gick förlorade med {keyring} dyker inte upp igen, så dörrarna och kistorna på våningen som krävde dem förblir stängda. På en bossvåning skapas hela våningen på nytt och du börjar vid ingången.',
  },
  ArmorKit: {
    '1': 'Släpps av {king}. Det tar {useTurns} turer att använda den. Den nya klassrustningen behåller den gamla rustningens styrkekrav, absorption och glyf, och låter dig använda din rustningsförmåga.',
    '2': 'Värdet för absorberad skada kopieras som det är just då: om du använder satsen på en trasig rustning behåller klassrustningen det lägre värdet för gott. Reparera rustningen först.',
  },
  Bomb: {
    '1': 'Exploderar där den landar, skadar det som finns på den rutan och rutorna omkring, även dig, och förstör sådant som kan brinna. De som skadas utan att dö får effekten {paralysis} i {paralysisTurns} turer. Rustning minskar skadan, och om all skada absorberas slipper du också effekten {paralysis}. Om {shopkeeper} hamnar i explosionen lämnar han platsen och varorna försvinner.',
    '2': 'Hittas i grupper om {quantity}.',
    '3': 'Du hittar den i {armory}, och den dyker även upp bland slumpmässiga föremål på vanliga våningar (på marken eller i kistor). Skadan nedan gäller en varelse utan rustning.',
  },
  Dewdrop: {
    '1': 'Plockas upp när du går över den och används direkt: den läker dig. Om du har full hälsa och bär {vial} med plats kvar hamnar den i flaskan i stället.',
  },
  DewVial: {
    '1': 'Exakt en dyker upp per omgång och ligger på marken på en av våningarna från {firstFloor} till {vialFloor}. Den rymmer {size} droppar. Att dricka tar {useTurns} tur och tömmer den, och fler droppar läker oproportionerligt mycket mer. En full flaska dricks automatiskt när du är på väg att dö.',
    '2': 'Mängden läkt hälsa avrundas uppåt.',
  },
  Gold: {
    '1': 'Läggs i din börs när du plockar upp det. Används i butiker.',
  },
  Honeypot: {
    '1': 'Kasta eller krossa den för att släppa ut {bee}, som slåss mot monster åt dig. Det förlorar en hälsa varje gång det agerar, så det lever inte länge.',
    '2': 'I {garden} finns det en i {inGarden} av fallen. Den dyker även upp bland slumpmässiga föremål på vanliga våningar (på marken eller i kistor).',
  },
  LloydsBeacon: {
    '1': 'Ställ först in den så att den märker ut platsen där du står, vilket tar {useTurns} tur. Sedan kan du återvända dit, även från en annan våning. När du återvänder rensas markeringen, och fyren kan ställas in på nytt.',
    '2': 'Den fungerar inte på bossvåningar eller med en varelse intill dig.',
  },
  TomeOfMastery: {
    '1': 'Att läsa den ger din hjälte en inriktning och tar {turns} turer. Du kan inte läsa medan du är bländad. Med en andra bok kan du byta till den andra inriktningen.',
    '2': 'Hjältar som redan har fått klassens mästerskapsemblem börjar med en. {tengu} släpper också en, såvida du inte har emblemet och ännu inte har valt inriktning.',
    '3': 'Om du väljer inriktningen {berserker} när din hälsa är högst {furyBelow} hamnar du genast i raseri.',
  },
  Torch: {
    '1': 'Det tar {useTurns} tur att tända den, och den ger effekten {light} i {lightTurns} turer: du ser minst {viewDistance} rutor. Det spelar roll i Demonhallarna, där du ser sämre ju djupare du går. En ligger på varje våning där utom butiksvåningen och bossvåningen.',
  },
  Weightstone: {
    '1': 'Använd den på ett närstridsvapen eller en bumerang, vilket tar {useTurns} turer, och välj: {accuracy} högre träffsäkerhet, eller attacker som tar {delay} kortare tid. Den återställer också vapnets hållbarhet, och ett nytt val ersätter det gamla.',
  },
  grassDew:
    'Utan {ring} är chansen {chance} att {grass} släpper en daggdroppe när det trampas ner. En uppgraderad ring höjer chansen. Med en försämrad ring släpps ingenting. Ingenting släpps heller i utmaningen ”{noHerbalism}”.',
} satisfies WikiTranslation<typeof en>;
