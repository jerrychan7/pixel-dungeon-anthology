// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify:
      'nu känner du ditt föremål ({item}) tillräckligt väl för att identifiera det. Det är: {result}.',
    unequipTitle: 'Ta av en ring',
    unequipMessage: 'Du kan bara ha på dig två ringar åt gången. Ta av en av dina ringar.',
    known: 'Det här är: {item}',
    tightens: 'ditt föremål ({item}) stramar smärtsamt åt om fingret',
    broken: '{item} (sönder)',
    unknownName: 'ring med {gem}',
    unknownInfo:
      'Detta metallband är prytt med en stor ädelsten ({gem}) som glittrar i mörkret. Vem vet vilken effekt den har när den bärs?',
    onFinger: '{desc}\n\n{name}: sitter på ditt finger.',
    onFingerCursed:
      '{desc}\n\n{name}: sitter på ditt finger, och eftersom den är förbannad kan du inte ta av den.',
    lurking: '{desc}\n\nDu känner en illvillig magi som lurar i föremålet ({name}).',
    gems: {
      diamond: 'diamant',
      opal: 'opal',
      garnet: 'granat',
      ruby: 'rubin',
      amethyst: 'ametist',
      topaz: 'topas',
      onyx: 'onyx',
      tourmaline: 'turmalin',
      emerald: 'smaragd',
      sapphire: 'safir',
      quartz: 'kvarts',
      agate: 'agat',
    },
  },
  RingOfAccuracy: {
    name: 'ring av noggrannhet',
    info: 'Den här ringen ökar din chans att träffa fienden.',
  },
  RingOfDetection: {
    name: 'spårningens ring',
    info: 'Den som bär ringen lägger märke till hemligheter - fällor och lönndörrar - utan att behöva leta. En försämrad ring av det här slaget trubbar av sinnena och gör det svårare att upptäcka hemligheter även när man letar.',
  },
  RingOfElements: {
    name: 'ring av element',
    info: 'Den här ringen ger motstånd mot olika element, såsom eld, elektricitet, gaser och så vidare. Den förkortar också negativa effekter.',
  },
  RingOfEvasion: {
    name: 'ring för undvikande',
    info: 'Den här ringen ökar din chans att undvika fiendens attacker.',
  },
  RingOfHaggler: {
    name: 'schackrarens ring',
    info: 'Den här ringen har egentligen ingen magisk effekt, men den visar handlare och försäljare att ägaren tillhör Tjuvarnas gille. Oftast ger de gärna rabatt i utbyte mot en tillfällig garanti om immunitet. Att uppgradera ringen ger ingen ytterligare bonus.',
  },
  RingOfHaste: {
    name: 'ring av hast',
    info: 'Den här ringen påskyndar bärarens tid, så att alla handlingar kan utföras lite snabbare.',
  },
  RingOfHerbalism: {
    name: 'örtkunskapens ring',
    info: 'Den här ringen ökar din chans att få dagg och frön från nertrampat gräs.',
  },
  RingOfMending: {
    name: 'läkandets ring',
    info: 'Den här ringen stärker kroppens förmåga att läka, så att förlorad hälsa återfås snabbare. En försämrad ring minskar eller till och med stoppar den naturliga läkningen.',
  },
  RingOfPower: {
    name: 'kraftens ring',
    info: 'Dina trollstavar blir mäktigare i energifältet från den här ringen. En försämrad ring av det här slaget försvagar dem i stället.',
  },
  RingOfSatiety: {
    name: 'mättnadens ring',
    info: 'Med den här ringen klarar du dig längre utan mat. En försämrad ring av det här slaget har motsatt effekt.',
  },
  RingOfShadows: {
    name: 'skuggornas ring',
    info: 'Fiender är mindre benägna att upptäcka dig om du bär den här ringen. En försämrad ring av det här slaget varnar fiender som annars kanske inte hade märkt dig.',
  },
  RingOfThorns: {
    name: 'törnenas ring',
    info: 'Ringen ger inga riktiga törnen, men en fiende som angriper dig skadas själv med en del av den skada den gör. Att uppgradera ringen ger ingen ytterligare bonus.',
  },
} satisfies Translation<typeof en, 'sv'>;
