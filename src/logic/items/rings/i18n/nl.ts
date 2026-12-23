// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify:
      'je bent nu vertrouwd genoeg met je ring ({item}) om hem te identificeren. Het is: {result}.',
    unequipTitle: 'Doe een ring af',
    unequipMessage: 'Je kunt maar twee ringen tegelijk dragen. Doe een van je ringen af.',
    known: 'Dit is: {item}',
    tightens: 'de ring knelt pijnlijk om je vinger: {item}',
    broken: '{item} (kapot)',
    unknownName: 'ring met {gem}',
    unknownInfo:
      'Deze metalen band is versierd met een grote edelsteen ({gem}) die glinstert in het donker. Wie weet wat het effect is als je hem draagt?',
    onFinger: '{desc}\n\nAan je vinger zit: {name}.',
    onFingerCursed:
      '{desc}\n\nAan je vinger zit: {name}. De ring is vervloekt en je krijgt hem niet af.',
    lurking: '{desc}\n\nJe voelt een kwaadaardige magie sluimeren in deze ring: {name}.',
    gems: {
      diamond: 'diamant',
      opal: 'opaal',
      garnet: 'granaat',
      ruby: 'robijn',
      amethyst: 'amethist',
      topaz: 'topaas',
      onyx: 'onyx',
      tourmaline: 'toermalijn',
      emerald: 'smaragd',
      sapphire: 'saffier',
      quartz: 'kwarts',
      agate: 'agaat',
    },
  },
  RingOfAccuracy: {
    name: 'Ring van nauwkeurigheid',
    info: 'Deze ring verhoogt je kans om de vijand te raken.',
  },
  RingOfDetection: {
    name: 'Ring van detectie',
    info: 'Wie deze ring draagt, merkt verborgen geheimen, zoals vallen en geheime deuren, op zonder te hoeven zoeken. Beschadigde ringen van detectie verdoven je zintuigen, zodat geheimen moeilijker op te merken zijn, zelfs als je ernaar zoekt.',
  },
  RingOfElements: {
    name: 'Ring van de elementen',
    info: 'Deze ring biedt weerstand tegen verschillende elementen, zoals vuur, elektriciteit, gassen, etc. Ook vermindert hij de duur van negatieve effecten.',
  },
  RingOfEvasion: {
    name: 'Ring van ontwijking',
    info: 'Deze ring vergroot je kans om een aanval van een vijand te ontwijken.',
  },
  RingOfHaggler: {
    name: 'Ring van de Afdinger !haggler vertaald als handelaar',
    info: 'Eigenlijk heeft deze ring geen enkel magisch effect, maar hij laat winkeliers en handelaren zien dat de eigenaar lid is van het Dievengilde. Meestal geven ze graag korting in ruil voor een tijdelijke garantie van onschendbaarheid. Deze ring verbeteren levert geen extra bonus op.',
  },
  RingOfHaste: {
    name: 'Ring van haast',
    info: 'Deze ring versnelt de tijdsstroom van de drager, waardoor alle acties een beetje sneller uitgevoerd kunnen worden.',
  },
  RingOfHerbalism: {
    name: 'Ring van kruidkunde',
    info: 'Deze ring vergroot je kans om dauw en zaden te verzamelen van vertrapt gras.',
  },
  RingOfMending: {
    name: 'Ring van herstel',
    info: 'Deze ring versterkt het herstellend vermogen van het lichaam, waardoor verloren gezondheid sneller terugkomt. Beschadigde ringen verminderen de natuurlijke genezing of leggen die zelfs stil.',
  },
  RingOfPower: {
    name: 'Ring van macht',
    info: 'Je toverstaven worden krachtiger in het energieveld dat van deze ring uitgaat. Beschadigde ringen van macht verzwakken je toverstaven juist.',
  },
  RingOfSatiety: {
    name: 'Ring van verzadiging',
    info: 'Met deze ring kun je langer zonder voedsel. Beschadigde ringen van verzadiging hebben het tegenovergestelde effect.',
  },
  RingOfShadows: {
    name: 'Ring van schaduwen',
    info: 'Vijanden merken je minder snel op als je deze ring draagt. Beschadigde ringen van schaduwen waarschuwen vijanden die je anders misschien niet hadden opgemerkt.',
  },
  RingOfThorns: {
    name: 'Ring van doornen',
    info: 'Hoewel deze ring geen echte doornen heeft, raakt een vijand die je aanvalt zelf gewond door een deel van de schade die hij toebrengt. Deze ring verbeteren levert geen extra bonus op.',
  },
} satisfies Translation<typeof en, 'nl'>;
