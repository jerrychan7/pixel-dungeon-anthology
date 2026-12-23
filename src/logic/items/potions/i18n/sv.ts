// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Skadlig trolldryck!',
    beneficialTitle: 'Fördelaktig dryck',
    yes: 'Ja, jag vet vad jag gör',
    no: 'Nej, jag ändrade mig',
    sureDrink:
      'Är du säker på att du vill dricka den? I de flesta fall bör du kasta sådana drycker på dina fiender.',
    sureThrow:
      'Är du säker på att du vill kasta den? I de flesta fall är det vettigt att dricka den.',
    shatter: 'Kolven splittras och en {color} vätska stänker ofarligt omkring',
    unknownName: '{color} dryck',
    unknownInfo:
      'Den här kolven innehåller en virvlande {color} vätska. Vem vet vad den gör när man dricker eller kastar den?',
    colors: {
      turquoise: 'turkos',
      crimson: 'karmosinröd',
      azure: 'azurblå',
      jade: 'jadegrön',
      golden: 'gyllene',
      magenta: 'magentafärgad',
      charcoal: 'kolsvart',
      ivory: 'elfenbensvit',
      amber: 'bärnstensfärgad',
      bistre: 'mörkbrun',
      indigo: 'indigoblå',
      silver: 'silverfärgad',
    },
  },
  PotionOfExperience: {
    name: 'erfarenhetsdryck',
    desc: 'De mytomspunna erfarenheterna från mängder av strider reducerade till flytande form, denna dryck kommer omedelbart att höja din erfarenhetsnivå.',
  },
  PotionOfFrost: {
    name: 'Dryck av frost',
    desc: 'Vid kontakt med öppen luft förångas den här kemikalien till ett iskallt moln, som får varje varelse som rör vid det att frysa fast, oförmögen att handla och röra sig.',
  },
  PotionOfHealing: {
    name: 'läkande dryck',
    desc: 'Ett elixir som omedelbart ger dig full hälsa och botar förgiftning.',
    apply: 'Dina sår läker helt.',
  },
  PotionOfInvisibility: {
    name: 'Dryck för osynlighet',
    desc: 'Den som dricker denna dryck blir tillfälligt osynlig. Medan du är osynlig kan fiender inte se dig. Att angripa en fiende, liksom att använda en trollstav eller skriftrulle framför fiendens ögon, bryter effekten.',
    apply: 'Du ser dina händer bli osynliga!',
  },
  PotionOfLevitation: {
    name: 'trolldryck för levitation',
    desc: 'Den som dricker denna märkliga vätska svävar i luften och kan obehindrat glida över fällor. Men lågor och gaser fyller luften och går inte att undvika ens när man svävar.',
    apply: 'Du svävar upp i luften!',
  },
  PotionOfLiquidFlame: {
    name: 'dryck med flytande flamma',
    desc: 'Den här flaskan innehåller en instabil förening som kommer att brinna upp våldsamt vid exponering för öppen luft.',
  },
  PotionOfMight: {
    name: 'maktens dryck',
    apply: 'Nyvunnen styrka strömmar genom din kropp.',
    desc: 'Den här kraftfulla vätskan rinner genom dina muskler och ökar din styrka permanent med en poäng och din hälsa med fem poäng.',
    status: '+1 styrka, +5 hälsa',
  },
  PotionOfMindVision: {
    name: 'Dryck för sinnesvision',
    desc: 'Efter att ha druckit detta kommer ditt sinne att bli anpassat till den psykiska signaturen hos avlägsna varelser, vilket gör att du kan känna biologisk närvaro genom väggar. Denna dryck kommer också att tillåta dig att se genom närliggande väggar och dörrar.',
    others: 'Du kan på något sätt känna närvaron av andra varelsers sinnen!',
    alone: 'Du kan på något sätt se att du är ensam på den här nivån just nu.',
  },
  PotionOfParalyticGas: {
    name: 'dryck av paralytisk gas',
    desc: 'Vid exponering för utomhusluft kommer vätskan i denna kolv att förångas till en bedövande gul dimma. Den som andas in molnet blir omedelbart förlamad och kan inte röra sig under en tid efter att molnet har skingrats. Detta föremål kan kastas mot avlägsna fiender för att fånga dem inom gasens effekt.',
  },
  PotionOfPurity: {
    name: 'renande dryck',
    desc: 'Denna reagens neutraliserar snabbt alla skadliga gaser i närheten. Att dricka den ger dig tillfällig immunitet mot sådana gaser.',
    freshness: 'Du känner en ovanlig friskhet i luften.',
    noSmell: 'Du har slutat känna några dofter!',
  },
  PotionOfStrength: {
    name: 'styrkans dryck',
    desc: 'Den här kraftfulla vätskan rinner genom dina muskler och ökar din styrka permanent med en poäng.',
    apply: 'Nyvunnen styrka strömmar genom din kropp.',
    status: '+1 styrka',
  },
  PotionOfToxicGas: {
    name: 'Dryck av giftig gas',
    desc: 'Om du korkar upp eller krossar den här trycksatta glasflaskan exploderar innehållet i ett dödligt moln av giftig grön gas. Du kanske vill kasta drycken mot avlägsna fiender istället för att korka upp den för hand.',
  },
} satisfies Translation<typeof en, 'sv'>;
