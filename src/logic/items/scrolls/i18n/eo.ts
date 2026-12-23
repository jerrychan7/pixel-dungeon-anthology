// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Vi ne povas legi skribrulaĵon dum vi estas blindumita.',
    unknownName: 'skribrulaĵo “{rune}”',
    unknownInfo:
      'Ĉi tiun pergamenon kovras nedeĉifrebla skribo, kaj ĝia titolo estas la runo {rune}. Kiu scias, kio okazos, se oni voĉlegos ĝin?',
  },
  InventoryScroll: {
    warning: 'Ĉu vi vere volas nuligi la uzon de ĉi tiu skribrulaĵo? Ĝi ĉiuokaze estos konsumita.',
    yes: 'Jes, mi certas',
    no: 'Ne, mi ŝanĝis mian opinion',
    title: 'Elektu aĵon',
  },
  ScrollOfChallenge: {
    name: 'skribrulaĵo de defio',
    roar: 'La skribrulaĵo eligas defian muĝon, kiu eĥiĝas tra la labirinto!',
    info: 'Voĉlegita, ĉi tiu skribrulaĵo eligos defian muĝon, kiu vekos ĉiujn monstrojn kaj sciigos al ili, kie estas la leganto.',
  },
  ScrollOfEnchantment: {
    glows: 'via aĵo brilas en la mallumo: {item}',
    name: 'skribrulaĵo de ensorĉado',
    title: 'Elektu ensorĉeblan aĵon',
    info: 'Ĉi tiu skribrulaĵo povas doni al armilo aŭ defendaĵo hazardan ensorĉon, provizante ĝin per speciala povo.',
  },
  ScrollOfIdentify: {
    name: 'skribrulaĵo de identigo',
    title: 'Elektu aĵon por identigi',
    itIs: 'Ĝi estas {item}',
    info: 'Por ĉiam malkaŝas ĉiujn sekretojn de unu aĵo.',
  },
  ScrollOfLullaby: {
    name: 'skribrulaĵo de dormkanto',
    melody: 'La skribrulaĵo eligas trankviligan melodion.',
    one: 'La skribrulaĵo eligas trankviligan melodion, kaj {name} ekdormas!',
    many: 'La skribrulaĵo eligas trankviligan melodion, kaj la monstroj ekdormas!',
    info: 'Trankviliga melodio dormigos profunde ĉiujn kreaĵojn en via vidkampo, donante al vi ŝancon fuĝi aŭ surprize ataki ilin.',
  },
  ScrollOfMagicMapping: {
    layout: 'Vi ĵus ekkonis strukturon de keletaĝo.',
    name: 'skribrulaĵo de magia mapado',
    info: 'Kiam tiu ĉi skribrulaĵo estos legita, bildo de kristala klareco estos enigita al via menso kaj vi estos scianta pri preciza strukturo de la keletaĝo kaj ĉiuj ĝiaj kaŝaĵoj. Pozicioj de aĵoj kaj kreaĵoj daŭros nekonataj.',
  },
  ScrollOfMirrorImage: {
    name: 'skribrulaĵo de spegula figuro',
    info: 'La sorĉformulo sur ĉi tiu skribrulaĵo kreos iluziajn ĝemelojn de la leganto, kiuj ĉasos liajn malamikojn.',
  },
  ScrollOfPsionicBlast: {
    name: 'skribrulaĵo de psionika eksplodo',
    info: 'Ĉi tiu skribrulaĵo enhavas detruan energion, kiun oni povas psionike direkti por kaŭzi grandegan damaĝon al ĉiuj kreaĵoj en la vidkampo. La akompananta ekbrilo provizore blindigos ĉiujn en la agadkampo, ankaŭ la leganton de la skribrulaĵo.',
  },
  ScrollOfRecharging: {
    name: 'skribrulaĵo de ŝargiĝo',
    nothing: 'ondo de energio trakuras vian dorsosakon, sed nenio okazas',
    info: 'La kruda magia povo ligita en ĉi tiu pergameno, liberigite, plene reŝargos ĉiujn vergojn de la leganto.',
    charged: {
      one: 'ondo de energio trakuras vian dorsosakon, reŝargante vian vergon',
      other: 'ondo de energio trakuras vian dorsosakon, reŝargante viajn vergojn',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: 'Via dorsosako ekbrilas per puriga lumo, kaj malica energio disiĝas.',
    notCleansed: 'Via dorsosako ekbrilas per puriga lumo, sed nenio okazas.',
    name: 'skribrulaĵo de senmalbenigo',
    info: 'La sorĉformulo sur ĉi tiu skribrulaĵo tuj forigos de la armilo, defendaĵo, ringoj kaj portataj aĵoj de la leganto ĉiujn malbonajn ensorĉojn, kiuj povus malhelpi demeti ilin.',
  },
  ScrollOfTeleportation: {
    teleported: 'En palpebruma daŭro vi estis teleportita al alia loko de la keletaĝo.',
    noTeleport: 'Forta magia aŭro de ĉi tiu loko malhelpas vin teleportiĝi!',
    name: 'skribrulaĵo de teleportiĝo',
    info: 'La sorĉo sur ĉi tiu pergameno tuj transportas la leganton al hazarda loko en la keletaĝo de la labirinto. Ĝi povas servi por eskapi el danĝera situacio, sed malbonŝanca leganto povas trovi sin en eĉ pli danĝera loko.',
  },
  ScrollOfTerror: {
    name: 'skribrulaĵo de timo',
    flash: 'La skribrulaĵo eligas helegan brilon de ruĝa lumo.',
    one: 'La skribrulaĵo eligas helegan brilon de ruĝa lumo kaj {name} forkuras!',
    many: 'La skribrulaĵo eligas helegan brilon de ruĝa lumo kaj monstroj forkuras!',
    info: 'Ekbrilo de ruĝa lumo plenigos per teruro ĉiujn kreaĵojn en via vidkampo, kaj ili turnos sin kaj fuĝos. Atako al fuĝanta malamiko nuligos la efikon.',
  },
  ScrollOfUpgrade: {
    looksBetter: 'via aĵo nun certe aspektas pli bone: {item}',
    name: 'skribrulaĵo de plibonigo',
    title: 'Elektu aĵon por plibonigi',
    info: 'Ĉi tiu skribrulaĵo plibonigos unu aĵon, altigante ĝian kvaliton. Vergo gajnos potencon kaj nombron da ŝargoj; armilo kaŭzos pli da damaĝo aŭ pli ofte trafos; defendaĵo deturnos pliajn batojn; la efiko de ringo al ĝia portanto intensiĝos. Armiloj kaj defendaĵoj ankaŭ postulos malpli da povo, kaj ĉiuj malbenoj de la aĵo estos forigitaj.',
  },
  ScrollOfWipeOut: {
    blinded: 'Vi ne povas legi skribrulaĵon dum vi estas blindumita.',
    name: 'skribrulaĵo de ekstermo',
    info: 'Legu ĉi tiun skribrulaĵon por liberigi la koleregon de la spiritoj de la labirinto, kiu mortigos ĉion en la nuna keletaĝo. Nu, preskaŭ ĉion. Kelkaj el la pli potencaj kreaĵoj eble ne estos trafitaj.',
  },
} satisfies Translation<typeof en, 'eo'>;
