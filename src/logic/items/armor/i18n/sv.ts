// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: 'ditt föremål ({item}) snörper smärtsamt åt om dig',
    identify:
      'nu känner du ditt föremål ({item}) tillräckligt väl för att identifiera det. Det är: {result}.',
    broken: '{item} (sönder) :{str}',
    incompatible:
      'Olika slags magi har påverkat varandra och raderat glyfen på den här rustningen!',
    enchanted: 'Den är förtrollad.',
    absorb: '\n\n{name}: absorberar upp till {absorb} poäng skada per attack. ',
    encumberedWorn:
      '\n\nEftersom du inte är stark nog minskar din rörelsehastighet och försvarsförmåga. ',
    encumberedUnworn:
      '\n\nEftersom du inte är stark nog skulle den här rustningen minska din rörelsehastighet och försvarsförmåga. ',
    typical:
      '\n\nEtt typiskt exemplar ({name}) absorberar upp till {absorb} poäng skada per attack och kräver {str} poäng styrka. ',
    tooHeavy: 'Den här rustningen är nog för tung för dig. ',
    wearing: '\n\nDu har på dig: {name}.',
    wearingCursed: '\n\nDu har på dig: {name}. Eftersom den är förbannad kan du inte ta av den.',
    lurking: '\n\nDu känner en illvillig magi som lurar i föremålet ({name}).',
  },
  ClassArmor: {
    lowHealth: 'Din hälsa är för låg!',
    notEquipped: 'Du måste bära den här rustningen för att kunna använda dess speciella kraft!',
    info: 'Den här ser fantastisk ut!',
  },
  ClothArmor: {
    name: 'tygrustning',
    info: 'Den här lätta rustningen ger ett grundläggande skydd.',
  },
  HuntressArmor: {
    noEnemies: 'Inga fiender i sikte',
    notHuntress: 'Bara en jägare kan använda den här rustningen!',
    name: 'jägarmantel',
    info: 'En jägare i en sådan mantel kan skapa en solfjäder av spöklika klingor. Varje klinga siktar på en fiende i jägarens synfält och gör skada beroende på närstridsvapnet hon har på sig.',
  },
  LeatherArmor: {
    name: 'läderrustning',
    info: 'Rustning av garvat monsterskinn. Inte lika lätt som en tygrustning men ger bättre skydd.',
  },
  MageArmor: {
    notMage: 'Bara en magiker kan använda den här rustningen!',
    name: 'magikerkåpa',
    info: 'I denna praktfulla kåpa kan en magiker kasta en besvärjelse av smält jord: alla fiender i hans synfält fattar eld och kan samtidigt inte röra sig.',
  },
  MailArmor: {
    name: 'ringbrynja',
    info: 'Sammanlänkade metallringar ger en tålig men smidig rustning.',
  },
  PlateArmor: {
    name: 'plåtrustning',
    info: 'Enorma metallplattor sammanfogas till en dräkt som ger oöverträffat skydd åt alla äventyrare som är starka nog att bära dess svindlande vikt.',
  },
  RogueArmor: {
    fov: 'Du kan bara hoppa till en tom plats i ditt synfält.',
    notRogue: 'Bara en skurk kan använda den här rustningen!',
    name: 'skurkdräkt',
    prompt: 'Välj en plats att hoppa till',
    info: 'I denna mörka dräkt kan en skurk utföra ett trick som kallas ”rökbomb” (även om inga riktiga sprängämnen används): han bländar fiender som kan se honom och hoppar åt sidan.',
  },
  ScaleArmor: {
    name: 'fjällpansar',
    info: 'Metallfjäll fastsydda på en läderväst ger en smidig men skyddande rustning.',
  },
  WarriorArmor: {
    notWarrior: 'Bara en krigare kan använda den här rustningen!',
    name: 'krigarrustning',
    prompt: 'Välj riktning att hoppa',
    info: 'Den här rustningen ser tung ut, men den låter en krigare göra ett hjältemodigt språng mot en vald plats och slå ner så att alla fiender intill bedövas.',
  },
} satisfies Translation<typeof en, 'sv'>;
