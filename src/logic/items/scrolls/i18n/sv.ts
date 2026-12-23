// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Du kan inte läsa en skriftrulle vid blindhet.',
    unknownName: 'skriftrulle ”{rune}”',
    unknownInfo:
      'Detta pergament är täckt av outgrundlig skrift och bär runan {rune} som titel. Vem vet vad som händer när man läser den högt?',
  },
  InventoryScroll: {
    warning: 'Vill du verkligen avbryta användningen av skriftrullen? Den förbrukas ändå.',
    yes: 'Ja, jag är säker',
    no: 'Nej, jag ändrade mig',
    title: 'Välj ett föremål',
  },
  ScrollOfChallenge: {
    name: 'utmaningens skriftrulle',
    roar: 'Skriftrullen avger ett utmanande vrål som ekar genom hela fängelsehålan!',
    info: 'När den läses högt släpper skriftrullen lös ett utmanande vrål som väcker alla monster och avslöjar var läsaren är.',
  },
  ScrollOfEnchantment: {
    glows: 'ditt föremål ({item}) glöder i mörkret',
    name: 'förtrollningens skriftrulle',
    title: 'Välj ett föremål att förtrolla',
    info: 'Den här skriftrullen kan ge ett vapen eller en rustning en slumpvis förtrollning med en särskild kraft.',
  },
  ScrollOfIdentify: {
    name: 'skriftrulle för identifiering',
    title: 'Välj ett föremål att identifiera',
    itIs: 'Det är {item}',
    info: 'Avslöjar permanent alla hemligheter hos ett enda föremål.',
  },
  ScrollOfLullaby: {
    name: 'skriftrulle med vaggvisa',
    melody: 'Skriftrullen framför en lugnande melodi.',
    one: 'Skriftrullen framför en lugnande melodi och {name} somnar!',
    many: 'Skriftrullen framför en lugnande melodi och monstren somnar!',
    info: 'En lugnande melodi försänker alla varelser i ditt synfält i djup sömn och ger dig en chans att fly eller överraska dem med en attack.',
  },
  ScrollOfMagicMapping: {
    layout: 'Du är nu medveten om nivåns layout.',
    name: 'Skriftrulle med magisk kartläggning',
    info: 'När denna skriftrulle läses kommer en kristallklar bild att etsas in i ditt minne, varna dig för den exakta utformningen av nivån och avslöja alla dolda hemligheter. Platserna för föremål och varelser kommer att förbli okända.',
  },
  ScrollOfMirrorImage: {
    name: 'spegelbildsrulle',
    info: 'Besvärjelsen på skriftrullen skapar skenbilder av läsaren som jagar fienderna.',
  },
  ScrollOfPsionicBlast: {
    name: 'skriftrulle för psionisk stöt',
    info: 'Den här skriftrullen innehåller en förstörande energi som kan styras med tankekraft och göra enorm skada på alla varelser i synfältet. En ljusblixt bländar samtidigt tillfälligt alla i närheten, även den som läser.',
  },
  ScrollOfRecharging: {
    name: 'Skriftrulle för uppladdning',
    nothing: 'en våg av energi far genom din ryggsäck, men ingenting händer',
    info: 'Den råa magiska kraft som är bunden i detta pergament laddar, när den släpps lös, alla läsarens trollstavar fullt.',
    charged: {
      one: 'en våg av energi far genom din ryggsäck och laddar din trollstav',
      other: 'en våg av energi far genom din ryggsäck och laddar dina trollstavar',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: 'Din ryggsäck lyser med ett renande ljus och en illvillig energi skingras.',
    notCleansed: 'Din ryggsäck lyser med ett renande ljus, men ingenting händer.',
    name: 'skriftrulle för att ta bort förbannelse',
    info: 'Besvärjelsen på skriftrullen befriar genast läsarens vapen, rustning, ringar och burna föremål från alla onda förtrollningar som skulle kunna hindra bäraren från att ta av dem.',
  },
  ScrollOfTeleportation: {
    teleported: 'På ett ögonblick blev du teleporterad till en annan plats på nivån.',
    noTeleport: 'Platsens starka magiska aura hindrar dig från att teleportera!',
    name: 'skriftrulle för teleportation',
    info: 'Besvärjelsen på detta pergament förflyttar genast läsaren till en slumpvis plats på våningen. Den kan användas för att fly ur en farlig situation, men en oturlig läsare kan hamna på en ännu farligare plats.',
  },
  ScrollOfTerror: {
    name: 'skriftrulle av skräck',
    flash: 'Skriftrullen avger en lysande blixt av rött ljus.',
    one: 'Skriftrullen avger en lysande blixt av rött ljus och {name} flyr!',
    many: 'Skriftrullen avger en lysande blixt av rött ljus och monstren flyr!',
    info: 'En blixt av rött ljus fyller alla varelser i ditt synfält med skräck, så att de vänder och flyr. Att angripa en flyende fiende bryter effekten.',
  },
  ScrollOfUpgrade: {
    looksBetter: 'ditt föremål ({item}) ser verkligen bättre ut nu',
    name: 'skriftrulle av uppgradering',
    title: 'Välj ett föremål att uppgradera',
    info: 'Den här skriftrullen uppgraderar ett föremål och förbättrar dess kvalitet. En trollstav får mer kraft och fler laddningar; ett vapen gör mer skada eller träffar oftare; en rustning avvärjer fler slag; en rings effekt på bäraren förstärks. Vapen och rustningar kräver dessutom mindre styrka, och förbannelser på föremålet hävs.',
  },
  ScrollOfWipeOut: {
    blinded: 'Du kan inte läsa en skriftrulle vid blindhet.',
    name: 'utplåningens skriftrulle',
    info: 'Läs denna skriftrulle för att släppa lös fängelseandarnas vrede, som dödar allt på den nuvarande våningen. Nåja, nästan allt. Några av de mäktigare varelserna kanske inte påverkas.',
  },
} satisfies Translation<typeof en, 'sv'>;
