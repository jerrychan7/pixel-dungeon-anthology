// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'gouden bij',
    desc: 'Hoewel ze klein zijn, beschermen gouden bijen hun meester fel. Ze leven alleen niet lang.',
  },
  Blacksmith: {
    name: 'trollensmid',
    gold1:
      'Hé, mens! Wil je je nuttig maken, hè? Pak dit houweel en hak wat _donker gouderts_ voor me uit, _15 stukken_ moet genoeg zijn. Wat bedoel je, hoe ik ga betalen? Jij hebberige...\nOké, oké, geld om te betalen heb ik niet, maar ik kan wat smeedwerk voor je doen. Prijs jezelf gelukkig, ik ben de enige smid in de buurt.',
    blood1:
      'Hé, mens! Wil je je nuttig maken, hè? Pak dit houweel en _dood er een vleermuis_ mee, ik heb haar bloed op de punt nodig. Wat bedoel je, hoe ik ga betalen? Jij hebberige...\nOké, oké, geld om te betalen heb ik niet, maar ik kan wat smeedwerk voor je doen. Prijs jezelf gelukkig, ik ben de enige smid in de buurt.',
    noPickaxe: 'Hou je me voor de gek? Waar is mijn houweel?!',
    gold2: 'Donker gouderts. 15 stukken. Echt nu, is dat zo moeilijk?',
    blood2: 'Ik zei dat ik vleermuisbloed op het houweel nodig heb. Hup, hup!',
    completed: 'Oh, je bent terug... Beter laat dan nooit.',
    getLost: 'Ik ben druk. Verdwijn!',
    looksBetter: 'dat ziet er nu zeker beter uit: {item}',
    differentItems: 'Kies 2 verschillende voorwerpen, niet twee keer hetzelfde!',
    sameType: 'Kies 2 voorwerpen van hetzelfde type!',
    identify: 'Ik moet weten waarmee ik werk, identificeer ze eerst!',
    cursed: 'Ik werk niet met vervloekte voorwerpen!',
    junk: 'Dat is rommel, de kwaliteit is te slecht!',
    cannotReforge: 'Deze voorwerpen kan ik niet hersmeden!',
    desc: 'Deze trollensmid ziet eruit zoals alle trollen: hij is lang en mager, en zijn huid lijkt qua kleur en textuur op steen. De smid prutst met onevenredig klein gereedschap.',
  },
  Ghost: {
    name: 'droevige geest',
    defenseVerb: 'ontweken',
    desc: 'De geest is nauwelijks zichtbaar. Het lijkt op een vormloze vlek van zwak licht met een jammerlijk gezicht.',
    rose1:
      'Hallo, avonturier... Ooit was ik zoals jij: sterk en zelfverzekerd... En nu ben ik dood... Maar ik kan deze plek niet verlaten... Niet voordat ik mijn _gedroogde roos_ terugheb... Ze is heel belangrijk voor me... Een of ander monster heeft haar van mijn lichaam gestolen...',
    rose2: 'Alsjeblieft... Help me... _Vind de roos_...',
    rose3:
      'Ja! Ja!!! Dit is het! Alsjeblieft, geef het aan mij! En je mag een van deze voorwerpen nemen, misschien zijn ze nuttig voor je op je reis...',
    rat1: 'Hallo, avonturier... Ooit was ik zoals jij: sterk en zelfverzekerd... En nu ben ik dood... Maar ik kan deze plek niet verlaten... Niet voordat ik wraak heb... Dood de _stinkende rat_ die mij het leven heeft ontnomen...',
    rat2: 'Alsjeblieft... Help me... _Versla het gedrocht_...',
    rat3: 'Ja! Het lelijke wezen is gedood en ik kan eindelijk rusten... Neem alsjeblieft een van deze voorwerpen, misschien zijn ze nuttig voor je op je reis...',
    curse1:
      'Hallo, avonturier... Ooit was ik zoals jij: sterk en zelfverzekerd... En nu ben ik dood... Maar ik kan deze plek niet verlaten, want ik ben gebonden door een vreselijke vloek... Alsjeblieft... Help me... _Vernietig de vloek_...',
    curse2:
      'Dank je, {hero}! De vloek is verbroken en ik kan eindelijk rusten... Neem alsjeblieft een van deze voorwerpen, misschien komen ze van pas op je reis...',
    yes: 'Ja, ik doe het voor je',
    no: 'Nee, ik kan je niet helpen',
    weapon: 'Wapen van de geest',
    armor: 'Harnas van de geest',
    farewell: 'Vaarwel, avonturier!',
  },
  Imp: {
    name: 'ambitieuze imp',
    defenseVerb: 'ontweken',
    desc: 'Imps zijn lagere demonen. Ze blinken niet uit in kracht of magisch talent, maar ze zijn best slim en gezellig. Veel imps wonen liever tussen niet-demonen.',
    golems1:
      'Ben je een avonturier? Ik ben dol op avonturiers! Je kunt altijd op ze rekenen als er iets gedood moet worden. Heb ik gelijk? Tegen een beloning, natuurlijk ;)\nIn mijn geval moeten er _golems_ gedood worden. Kijk, ik ga hier een zaakje beginnen, maar die domme golems zijn slecht voor de handel! Het is erg lastig onderhandelen met rondwandelende brokken graniet, vervloekt nog aan toe! Dus dood er alsjeblieft... laten we zeggen _6_, en de beloning is voor jou.',
    monks1:
      'Ben je een avonturier? Ik ben dol op avonturiers! Je kunt altijd op ze rekenen als er iets gedood moet worden. Heb ik gelijk? Tegen een beloning, natuurlijk ;)\nIn mijn geval moeten er _monniken_ gedood worden. Kijk, ik ga hier een zaakje beginnen, maar die gekken kopen zelf niets en jagen andere klanten weg. Dus dood er alsjeblieft... laten we zeggen _8_, en de beloning is voor jou.',
    golems2: 'Hoe gaat het met je golem-safari?',
    monks2:
      'O, je leeft nog! Ik wist wel dat jouw kung-fu sterker is ;) Vergeet alleen de penningen van die monniken niet.',
    cya: 'Tot ziens, {hero}!',
    hey: 'Psst, {hero}!',
    message:
      'O ja! Je bent mijn held!\nWat je beloning betreft: ik heb nu geen contant geld bij me, maar ik heb iets beters voor je. Deze ring is een familie-erfstuk: mijn opa heeft hem van de vinger van een dode paladijn gehaald.',
    reward: 'Neem de ring',
  },
  ImpShopkeeper: {
    greetings: 'Hallo, vriend!',
    name: 'ambitieuze imp',
    desc: 'Imps zijn lagere demonen. Ze blinken niet uit in kracht of magisch talent. Maar ze zijn best slim en gezellig, en veel imps wonen en doen liever zaken tussen niet-demonen.',
  },
  MirrorImage: {
    name: 'spiegelbeeld',
    desc: 'Deze illusie lijkt sterk op jou, maar is bleker en trilt een beetje.',
  },
  RatKing: {
    name: 'rattenkoning',
    notSleeping: 'Ik ben niet aan het slapen!',
    nonsense:
      'Wat is dit? Ik heb geen tijd voor deze onzin. Mijn koninkrijk regeert zich niet vanzelf!!',
    desc: 'Deze rat is een beetje groter dan een gewone buidelrat en draagt een klein kroontje op zijn hoofd.',
  },
  Shopkeeper: {
    name: 'winkelier',
    desc: 'Deze stevige kerel lijkt meer te passen in een handelswijk in een of andere grote stad in plaats van een kerker. Zijn prijzen verklaren waarom hij hier het liefst zaken doet.',
  },
  Wandmaker: {
    name: 'oude toverstafmaker',
    defenseVerb: 'geabsorbeerd',
    desc: 'Deze oude maar kerngezonde heer draagt een lichtelijk verwarde uitdrukking. Hij wordt beschermd door een magisch schild.',
    message:
      'O, ik zie dat het je gelukt is! Ik hoop dat het niet te veel moeite was. Zoals beloofd mag je een van mijn hoogwaardige toverstaven kiezen.',
    battle: 'Gevechtsstaf',
    nonBattle: 'Niet-gevechtsstaf',
    farewell: 'Succes met je zoektocht, {hero}!',
    berry1:
      "O, wat een aangename verrassing om op zo'n plek een fatsoenlijk mens te ontmoeten! Ik ben hier voor een zeldzaam ingrediënt: een _rotbeszaad_. Als magiër kan ik me prima verdedigen tegen de monsters hier, maar ik verdwaal in een mum van tijd, heel gênant. Zou je me misschien kunnen helpen? Ik beloon je dienst graag met een van mijn beste toverstaven.",
    berry2: 'Al iets gevonden van een _rotbeszaad_, {hero}? Nee? Geen zorgen, ik heb geen haast.',
    dust1:
      "O, wat een aangename verrassing om op zo'n plek een fatsoenlijk mens te ontmoeten! Ik ben hier voor een zeldzaam ingrediënt: _lijkenstof_. Dat kun je verzamelen uit skeletresten, en daar zijn er genoeg van in de kerker. Als magiër kan ik me prima verdedigen tegen de monsters hier, maar ik verdwaal in een mum van tijd, heel gênant. Zou je me misschien kunnen helpen? Ik beloon je dienst graag met een van mijn beste toverstaven.",
    dust2:
      'Al _lijkenstof_ gevonden, {hero}? Bottenhopen zijn de meest voor de hand liggende plek om te zoeken.',
    fish1:
      "O, wat een aangename verrassing om op zo'n plek een fatsoenlijk mens te ontmoeten! Ik ben hier voor een zeldzaam ingrediënt: een _spookvis_. Je kunt hem met blote handen vangen, maar in het water is hij erg moeilijk te zien. Als magiër kan ik me prima verdedigen tegen de monsters hier, maar ik verdwaal in een mum van tijd, heel gênant. Zou je me misschien kunnen helpen? Ik beloon je dienst graag met een van mijn beste toverstaven.",
    fish2:
      'Al iets gevonden van een _spookvis_, {hero}? Probeer eens in een van de poelen hier te zoeken.',
  },
} satisfies Translation<typeof en, 'nl'>;
