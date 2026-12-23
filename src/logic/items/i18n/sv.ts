// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Din ryggsäck är för full för det här: {item}',
    throwPrompt: 'Välj riktning för kast',
    broken: 'Efter flitig användning har ditt föremål ({item}) gått sönder.',
    goingToBreak: 'Efter flitig användning går ditt föremål ({item}) snart sönder.',
  },
  Amulet: {
    name: 'Yendors amulett',
    info: 'Yendors amulett är det mäktigaste kända föremålet av okänt ursprung. Det sägs att amuletten kan uppfylla vilken önskan som helst, om ägarens viljestyrka är stark nog att ”övertala” den.',
  },
  Ankh: {
    name: 'ankh',
    info: 'Den uråldriga symbolen för odödlighet ger förmågan att återvända till livet efter döden. Vid återuppståndelsen går alla föremål som inte används förlorade.',
  },
  ArmorKit: {
    selectArmor: 'Välj en rustning att uppgradera',
    upgraded: 'du uppgraderade ditt föremål med rustningssatsen: {item}',
    name: 'rustningssats',
    info: 'Med denna sats av små verktyg och material kan vem som helst förvandla en rustning till en ”episk rustning”, som behåller den ursprungliga rustningens alla egenskaper men också ger bäraren en särskild förmåga beroende på klass. Inga kunskaper i skrädderi, läderarbete eller smide krävs.',
  },
  Bomb: {
    name: 'bomb',
    killed: 'Du dödade dig själv med en bomb...',
    info: 'En ganska liten bomb fylld med svartkrut. Praktiskt nog tänds stubinen automatiskt när bomben kastas.',
  },
  DewVial: {
    autoDrink: 'Daggflaskan tömdes för att läka dina sår.',
    collected: 'Du samlade en daggdroppe i din daggflaska.',
    full: 'Din daggflaska är full!',
    empty: 'Din daggflaska är tom!',
    name: 'daggflaska',
    info: 'I detta lilla kärl kan du spara överbliven dagg och dricka den senare. Om flaskan är full förbrukas daggen automatiskt i ett ögonblick av dödlig fara.',
  },
  Dewdrop: {
    name: 'daggdroppe',
    info: 'En kristallklar daggdroppe.',
  },
  EquipableItem: {
    unequipCursed: 'Du kan inte ta av ett förbannat föremål ({item})!',
  },
  Gold: {
    name: 'guld',
    collect: 'Samla guldmynt för att spendera dem senare i en butik.',
    pile: 'En hög med {amount} guldmynt. {hint}',
    one: 'Ett guldmynt. {hint}',
  },
  Heap: {
    mimic: 'Det här är en mimare!',
  },
  Honeypot: {
    name: 'honungskruka',
    info: 'Det finns inte mycket honung i den här lilla krukan, men det finns ett gyllene bi där som inte vill lämna den.',
  },
  KindOfWeapon: {
    equipCursed: 'du grimaserar när ditt grepp ofrivilligt hårdnar om föremålet ({item})',
  },
  LloydsBeacon: {
    preventing: 'Den starka magiska auran på denna plats hindrar dig från att använda Lloyds fyr!',
    creatures:
      'Den psykiska auran från närliggande varelser tillåter dig inte att använda Lloyds fyr just nu.',
    set: 'Lloyds fyr har ställts in på din nuvarande plats, nu kan du återvända hit när som helst.',
    info: 'Lloyds fyr är en sinnrik magisk anordning som låter dig återvända till en plats du redan har varit på.',
    setAt: '\n\nDen här fyren ställdes in någonstans på våning {depth} i Pixel Dungeon.',
    name: 'Lloyds fyr',
  },
  TomeOfMastery: {
    blinded: 'Du kan inte läsa när du är bländad',
    mastery: 'Vilken väg ska du följa?',
    decideLater: 'Jag bestämmer mig senare',
    remastery: 'Vill du byta inriktning till {way}?',
    ok: 'Ja, jag vill byta inriktning',
    maybeLater: 'Kanske senare',
    remasteryName: 'Ombildningens bok',
    name: 'Mästerskapets bok',
    info: 'Den här slitna läderboken är inte så tjock, men du anar att du kan lära dig mycket av den. Kom dock ihåg att det kan ta tid att läsa den.',
    chosen: 'Du har valt vägen: {way}!',
  },
  Torch: {
    name: 'fackla',
    info: 'Ett oumbärligt föremål i Demonhallarna, som är ökända för sitt dåliga ljus.',
  },
  Weightstone: {
    selectWeapon: 'Välj ett vapen att balansera',
    fast: 'du balanserade ditt föremål ({item}) så att det blev snabbare',
    accurate: 'du balanserade ditt föremål ({item}) så att det blev träffsäkrare',
    choice: 'Hur vill du balansera ditt föremål ({item})?',
    forSpeed: 'För fart',
    forAccuracy: 'För precision',
    cancel: 'Strunt samma',
    name: 'balanssten',
    info: 'Med en balanssten kan du balansera ditt närstridsvapen för att öka dess fart eller precision.',
  },
  Trade: {
    sale: 'TILL SALU: {item} - {price}g',
    buy: 'Köp för {price}g',
    sell: 'Sälj för {price}g',
    sellOne: 'Sälj 1 för {price}g',
    sellAll: 'Sälj allt för {price}g',
    cancel: 'Strunt samma',
    sold: 'Du sålde {item} för {price}g',
    bought: 'Du köpte {item} för {price}g',
    selectItem: 'Välj ett föremål att sälja',
  },
} satisfies Translation<typeof en, 'sv'>;
