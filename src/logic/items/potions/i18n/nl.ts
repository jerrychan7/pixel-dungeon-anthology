// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Schadelijke toverdrank!',
    beneficialTitle: 'Heilzame toverdrank',
    yes: 'Ja, ik weet wat ik doe',
    no: 'Nee, ik heb me bedacht',
    sureDrink:
      'Weet je zeker dat je die wilt opdrinken? Meestal kun je zulke toverdranken beter naar je vijanden gooien.',
    sureThrow:
      'Weet je zeker dat je die wilt gooien? Meestal is het zinniger om hem op te drinken.',
    shatter: 'De fles barst en de {color} vloeistof spat onschadelijk rond',
    unknownName: '{color} toverdrank',
    unknownInfo:
      'Deze fles bevat een wervelende {color} vloeistof. Wie weet wat er gebeurt als je die drinkt of gooit?',
    colors: {
      turquoise: 'turkooizen',
      crimson: 'karmozijnrode',
      azure: 'azuurblauwe',
      jade: 'jadegroene',
      golden: 'gouden',
      magenta: 'magentarode',
      charcoal: 'antracietgrijze',
      ivory: 'ivoorwitte',
      amber: 'amberkleurige',
      bistre: 'bisterbruine',
      indigo: 'indigoblauwe',
      silver: 'zilveren',
    },
  },
  PotionOfExperience: {
    name: 'Toverdrank van ervaring',
    desc: 'De legendarische ervaringen van talloze veldslagen, teruggebracht tot vloeibare vorm. Deze drank verhoogt onmiddellijk je ervaringsniveau.',
  },
  PotionOfFrost: {
    name: 'Toverdrank van vorst',
    desc: 'Bij blootstelling aan open lucht zal deze stof verdampen tot een vriezende wolk, waardoor elk wezen dat ermee in contact komt op zijn plek bevriest, onbeweeglijk en onmachtig.',
  },
  PotionOfHealing: {
    name: 'Toverdrank van genezing',
    desc: 'Een elixer dat je onmiddellijk tot volledige gezondheid herstelt en vergiftiging geneest.',
    apply: 'Je wonden genezen volledig.',
  },
  PotionOfInvisibility: {
    name: 'Toverdrank van onzichtbaarheid',
    desc: 'Als je deze drank opdrinkt, word je tijdelijk onzichtbaar. Zolang je onzichtbaar bent, kunnen vijanden je niet zien. Een vijand aanvallen, of voor de ogen van een vijand een toverstaf of rol gebruiken, heft het effect op.',
    apply: 'Je ziet je handen voor je ogen verdwijnen!',
  },
  PotionOfLevitation: {
    name: 'Toverdrank van levitatie',
    desc: 'Als je deze merkwaardige vloeistof drinkt, ga je in de lucht zweven en glijd je moeiteloos over vallen heen. Vlammen en gassen vullen echter de lucht en kun je al zwevend niet ontwijken.',
    apply: 'Je zweeft de lucht in!',
  },
  PotionOfLiquidFlame: {
    name: 'Toverdrank van vloeibare vlam',
    desc: 'Deze fles bevat een onstabiel ingrediënt dat bij blootstelling aan open lucht met geweld vlam vat.',
  },
  PotionOfMight: {
    name: 'Toverdrank van macht',
    apply: 'Nieuwverkregen kracht stroomt door je lichaam.',
    desc: 'Deze krachtige vloeistof stroomt door je spieren en verhoogt permanent je kracht met één punt en je gezondheid met vijf punten.',
    status: '+1 kracht, +5 gezondheid',
  },
  PotionOfMindVision: {
    name: 'Toverdrank van geestzicht',
    desc: 'Nadat je dit hebt gedronken, wordt je geest afgestemd op de psychische signatuur van verre wezens, waardoor je biologische aanwezigheid door muren heen kunt voelen. Met dit drankje kun je ook door nabijgelegen muren en deuren kijken.',
    others:
      'Je kunt op de een of andere manier de aanwezigheid van de geest van andere wezens voelen!',
    alone: 'Op een of andere manier weet je dat je op dit moment alleen bent op deze verdieping.',
  },
  PotionOfParalyticGas: {
    name: 'Toverdrank van verlammend gas',
    desc: 'Bij blootstelling aan open lucht verdampt de vloeistof in deze fles tot een verdovende gele waas. Iedereen die de wolk inademt, is onmiddellijk verlamd en kan ook nadat de wolk is verdwenen nog enige tijd niet bewegen. Dit voorwerp kan naar verre vijanden worden gegooid om ze in het gas te vangen.',
  },
  PotionOfPurity: {
    name: 'Toverdrank van zuivering',
    desc: 'Dit reagens neutraliseert snel alle schadelijke gassen in het effectgebied. Het drinken ervan geeft je een tijdelijke immuniteit tegen dergelijke gassen.',
    freshness: 'Je voelt een ongewone frisheid in de lucht.',
    noSmell: 'Je ruikt niets meer!',
  },
  PotionOfStrength: {
    name: 'Toverdrank van kracht',
    desc: 'Deze krachtige vloeistof stroomt door je spieren en vergroot je kracht permanent met één punt.',
    apply: 'Nieuwe kracht stroomt door je lichaam.',
    status: '+1 kracht',
  },
  PotionOfToxicGas: {
    name: 'Toverdrank van giftig gas',
    desc: 'Als je dit glas onder druk ontkurkt of verbrijzelt, explodeert de inhoud in een dodelijke wolk van giftig groen gas. Je kunt ervoor kiezen om dit drankje naar verre vijanden te gooien in plaats van het met de hand te ontkurken.',
  },
} satisfies Translation<typeof en, 'nl'>;
