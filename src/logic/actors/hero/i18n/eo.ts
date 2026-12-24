// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'vi',
    levelUp: 'Nivelo pli!',
    catchFire: 'Vi flamas!',
    paralysed: 'Vi estas paralizita!',
    poisoned: 'Vi estas venenita!',
    ooze: 'Morda ŝlimo mordas vian karnon. Forlavu ĝin!',
    cantMove: 'Vi ne povas moviĝi!',
    weakened: 'Vi sentas vin senfortigita!',
    blinded: 'Vi estas blindumata!',
    furious: 'Vi furiozas!',
    furiousStatus: 'furioza',
    charmed: 'Vi estas ĉarmata!',
    crippled: 'Vi estas kripligita!',
    bleeding: 'Vi sangadas!',
    spinning: 'Ĉio turniĝas ĉirkaŭ vi!',
    leave: 'Oni ne simple foriras el Pixel Dungeon.',
    somethingElse: 'Estas io alia ĉi tie',
    lockedChest: 'Ĉi tiu kofro estas ŝlosita kaj vi ne havas kongruan ŝlosilon',
    lockedDoor: 'Vi ne havas kongruan ŝlosilon.',
    noticed: 'Vi rimarkis ion.',
    search: 'priserĉi',
    newLevel:
      'Bonvenon al nivelo {level}! Nun vi estas pli sana kaj pli koncentrita. Estas pli facile por vi trafi malamikojn kaj eviti iliajn atakojn.',
    youNowHave: 'Nun vi havas: {item}',
  },
  WndResurrect: {
    message: 'Vi mortis, sed vi ricevis alian ŝancon venki ĉi tiun labirinton. Ĉu vi akceptas ĝin?',
    yes: 'Jes, mi batalos!',
    no: 'Ne, mi rezignas',
  },
  HeroClass: {
    warrior: 'batalisto',
    warriorPerk1: 'Batalistoj komencas kun 11 poentoj de povo.',
    warriorPerk2:
      'Batalistoj komencas kun unika glaveto. Ĉi tiu glaveto poste povas esti “reforĝita” por plibonigi alian proksimbatalan armilon.',
    warriorPerk3: 'Batalistoj estas malpli lertaj pri ĵetarmiloj.',
    warriorPerk4: 'Ĉiu manĝita peco da manĝaĵo restarigas iom da sano.',
    warriorPerk5: 'Eliksiroj de povo estas identigitaj de la komenco.',
    mage: 'magiisto',
    magePerk1:
      'Magiistoj komencas kun unika vergo de magia kuglo. Ĉi tiu vergo poste povas esti “malsorĉita” por plibonigi alian vergon.',
    magePerk2: 'La vergoj de magiistoj reŝargiĝas pli rapide.',
    magePerk3: 'Ĉiu manĝita peco da manĝaĵo restarigas 1 ŝargon al ĉiuj vergoj en la dorsosako.',
    magePerk4: 'Magiistoj povas uzi vergojn kiel proksimbatalajn armilojn.',
    magePerk5: 'Skribrulaĵoj de identigo estas identigitaj de la komenco.',
    rogue: 'fripono',
    roguePerk1: 'Friponoj komencas kun ringo de ombroj+1.',
    roguePerk2: 'Friponoj identigas la specon de ringo, kiam ili surmetas ĝin.',
    roguePerk3: 'Friponoj lertas pri malpezaj defendaĵoj kaj pli bone evitas, portante ilin.',
    roguePerk4: 'Friponoj lertas en la trovado de kaŝitaj pordoj kaj kaptiloj.',
    roguePerk5: 'Friponoj povas pli longe elteni sen manĝaĵo.',
    roguePerk6: 'Skribrulaĵoj de magia mapado estas identigitaj de la komenco.',
    huntress: 'ĉasistino',
    huntressPerk1: 'Ĉasistinoj komencas kun 15 poentoj de sano.',
    huntressPerk2: 'Ĉasistinoj komencas kun unika plibonigebla bumerango.',
    huntressPerk3:
      'Ĉasistinoj lertas pri ĵetarmiloj kaj ricevas aldonan damaĝon pro superflua povo, kiam ili uzas ilin.',
    huntressPerk4: 'Ĉasistinoj ricevas pli da sano el roseroj.',
    huntressPerk5:
      'Ĉasistinoj perceptas proksimajn monstrojn, eĉ se ili estas kaŝitaj malantaŭ obstakloj.',
  },
  HeroSubClass: {
    gladiator: 'gladiatoro',
    gladiatorDesc:
      'Sukcesa atako per proksimbatala armilo permesas al la _gladiatoro_ komenci fraparon, en kiu ĉiu sekva sukcesa bato kaŭzas pli da damaĝo.',
    berserker: 'berserko',
    berserkerDesc:
      'Ju pli da malamikoj ĉirkaŭas la _berserkon_, des pli rapide li atakas. Grave vundita, la _berserko_ eniras staton de sovaĝa furiozo, kio konsiderinde pliigas la damaĝon, kiun li kaŭzas.',
    warlock: 'sorĉisto',
    warlockDesc:
      'Mortiginte malamikon, la _sorĉisto_ konsumas ĝian animon. Tio sanigas liajn vundojn kaj satigas lin.',
    battlemage: 'batalmagiisto',
    battlemageDesc:
      'Batalante kun vergo en la manoj, la _batalmagiisto_ kaŭzas aldonan damaĝon depende de la nuna nombro de ŝargoj. Ĉiu sukcesa bato restarigas 1 ŝargon al tiu vergo.',
    assassin: 'kaŝmortigisto',
    assassinDesc:
      'Farante surprizan atakon, la _kaŝmortigisto_ kaŭzas aldonan damaĝon al sia celo.',
    freerunner: 'sprintisto',
    freerunnerDesc:
      'La _sprintisto_ povas moviĝi preskaŭ duoble pli rapide ol la plej multaj monstroj. Kiam li kuras, estas multe pli malfacile trafi lin. Por tio li devas ne esti tro ŝarĝita nek malsatega.',
    sniper: 'celpafistino',
    sniperDesc:
      '_Celpafistinoj_ kapablas trovi malfortajn punktojn en la defendaĵo de malamiko kaj efektive ignoras ĝin, uzante ĵetarmilon.',
    warden: 'gardistino',
    wardenDesc:
      'Forta ligo kun la fortoj de la naturo donas al _gardistinoj_ la kapablon kolekti roserojn kaj semojn el plantoj. Ankaŭ, tretante altan herbon, ili ricevas provizoran protekton.',
  },
  Backpack: {
    name: 'dorsosako',
  },
} satisfies Translation<typeof en, 'eo'>;
