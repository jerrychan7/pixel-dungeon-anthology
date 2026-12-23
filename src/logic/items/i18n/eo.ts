// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Via dorsosako estas tro plena por la aĵo: {item}',
    throwPrompt: 'Elektu kien ĵeti',
    broken: 'Pro ofta uzado rompiĝis via aĵo: {item}.',
    goingToBreak: 'Pro ofta uzado via aĵo baldaŭ rompiĝos: {item}.',
  },
  Amulet: {
    name: 'amuleto de Jendor’',
    info: 'La amuleto de Jendor’ estas la plej potenca konata artefakto de nekonata deveno. Oni diras, ke la amuleto povas plenumi ĉian deziron, se la volforto de ĝia posedanto sufiĉas por “persvadi” ĝin fari tion.',
  },
  Ankh: {
    name: 'anĥo',
    info: 'La antikva simbolo de senmorteco donas la kapablon reveni al la vivo post la morto. Ĉe la releviĝo ĉiuj nesurmetitaj aĵoj perdiĝas.',
  },
  ArmorKit: {
    selectArmor: 'Elektu defendaĵon por plibonigi',
    upgraded: 'vi uzis la ilaron kaj plibonigis vian aĵon: {item}',
    name: 'ilaro por defendaĵo',
    info: 'Uzante ĉi tiun ilaron de etaj iloj kaj materialoj, ĉiu povas transformi ajnan defendaĵon en “epopean defendaĵon”, kiu konservos ĉiujn ecojn de la originala, sed ankaŭ donos al la portanto specialan kapablon depende de lia klaso. Nenia lerteco pri tajlorado, ledlaboro aŭ forĝado estas bezonata.',
  },
  Bomb: {
    name: 'bombo',
    killed: 'Vi mortigis vin per bombo…',
    info: 'Ĉi tio estas relative malgranda bombo, plena de nigra pulvo. Oportune, ĝia meĉo ekbrulas aŭtomate, kiam la bombo estas ĵetita.',
  },
  DewVial: {
    autoDrink: 'La rosflakono estis malplenigita por sanigi viajn vundojn.',
    collected: 'Vi kolektis roseron en vian rosflakonon.',
    full: 'Via rosflakono estas plena!',
    empty: 'Via rosflakono estas malplena!',
    name: 'rosflakono',
    info: 'En ĉi tiu eta ujo vi povas konservi troan roson por trinki ĝin poste. Se la flakono estas plena, en momento de mortiga danĝero la roso estos konsumita aŭtomate.',
  },
  Dewdrop: {
    name: 'rosero',
    info: 'Kristale klara rosero.',
  },
  EquipableItem: {
    unequipCursed: 'Vi ne povas demeti la malbenitan aĵon: {item}!',
  },
  Gold: {
    name: 'oro',
    collect: 'Kolektu orajn monerojn por poste elspezi ilin en vendejo.',
    pile: 'Stako de oraj moneroj: {amount}. {hint}',
    one: 'Unu ora monero. {hint}',
  },
  Heap: {
    mimic: 'Ĉi tio estas imitulo!',
  },
  Honeypot: {
    name: 'mielujo',
    info: 'En ĉi tiu malgranda mielujo ne estas multe da mielo, sed tie estas ora abelo, kiu ne volas forlasi ĝin.',
  },
  KindOfWeapon: {
    equipCursed: 'vi grimacas, ĉar via mano nevole premiĝas ĉirkaŭ la aĵo: {item}',
  },
  LloydsBeacon: {
    preventing: 'Fortega magia etoso de tiu ĉi ejo malebligas al vi uzi markilon de Lloyd!',
    creatures:
      'Magia etoso de proksimaj bestaĉoj malebligas al vi uzi markilon de Lloyd tiumomente.',
    set: 'La markilo de Lloyd estas sukcese agordita ĉe tiu ĉi loko, de nun vi ĉiam povos reveni tien ĉi.',
    info: 'La markilo de Lloyd estas komplika magia aparato, kiu permesas reveni al loko, kie vi jam estis.',
    setAt: '\n\nMarkilo estas agordita ie en la {depth}-a keletaĝo de la labirinto.',
    name: 'markilo de Lloyd',
  },
  TomeOfMastery: {
    blinded: 'Vi ne povas legi dum vi estas blindumita',
    mastery: 'Kiun vojon vi sekvos?',
    decideLater: 'Mi decidos poste',
    remastery: 'Ĉu vi volas ŝanĝi vian specialiĝon al {way}?',
    ok: 'Jes, mi volas ŝanĝi ĝin',
    maybeLater: 'Eble poste',
    remasteryName: 'Tomo de remajstrado',
    name: 'Tomo de majstreco',
    info: 'Ĉi tiu eluzita leda libro ne estas tre dika, sed vi iel sentas, ke vi povas multon lerni el ĝi. Memoru tamen, ke legado de ĉi tiu tomo povas postuli iom da tempo.',
    chosen: 'Vi elektis la vojon de {way}!',
  },
  Torch: {
    name: 'torĉo',
    info: 'Ĝi estas nemalhavebla aĵo en la Demonaj Haloj, fifamaj pro sia malbona prilumado.',
  },
  Weightstone: {
    selectWeapon: 'Elektu armilon por ekvilibrigi',
    fast: 'vi ekvilibrigis vian aĵon, kaj ĝi iĝis pli rapida: {item}',
    accurate: 'vi ekvilibrigis vian aĵon, kaj ĝi iĝis pli preciza: {item}',
    choice: 'Kiel vi volas ekvilibrigi la armilon: {item}?',
    forSpeed: 'Por rapido',
    forAccuracy: 'Por precizo',
    cancel: 'Rezigni',
    name: 'ekvilibroŝtono',
    info: 'Per ekvilibroŝtono vi povas ekvilibrigi vian proksimbatalan armilon por pliigi ĝian rapidon aŭ precizon.',
  },
  Trade: {
    sale: 'VENDATA: {item} - {price} or.',
    buy: 'Aĉeti por {price} or.',
    sell: 'Vendi por {price} or.',
    sellOne: 'Vendi 1 por {price} or.',
    sellAll: 'Vendi ĉiujn por {price} or.',
    cancel: 'Rezigni',
    sold: 'Vi vendis vian aĵon “{item}” por {price} or.',
    bought: 'Vi aĉetis la aĵon “{item}” por {price} or.',
    selectItem: 'Elektu aĵon por vendi',
  },
} satisfies Translation<typeof en, 'eo'>;
