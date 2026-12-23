// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'eroe',
    levelUp: 'sali di livello!',
    catchFire: 'Prendi fuoco!',
    paralysed: 'La paralisi ti blocca!',
    poisoned: 'Hai del veleno in corpo!',
    ooze: 'La melma caustica ti divora la carne. Lavala via!',
    cantMove: 'Non puoi muoverti!',
    weakened: 'Ti senti senza forze!',
    blinded: 'Non ci vedi più!',
    furious: 'Vai su tutte le furie!',
    furiousStatus: 'furia',
    charmed: 'Il fascino ti rapisce!',
    crippled: 'Il colpo ti azzoppa!',
    bleeding: 'Stai sanguinando!',
    spinning: 'Tutto gira intorno a te!',
    leave: 'Non si lascia Pixel Dungeon così, semplicemente.',
    somethingElse: "C'è qualcos'altro qui",
    lockedChest: 'Questo forziere è chiuso a chiave e non hai la chiave adatta',
    lockedDoor: 'Non hai la chiave adatta',
    noticed: 'Hai notato qualcosa',
    search: 'cerco',
    newLevel:
      'Benvenuto al livello {level}! Ora hai più salute e più concentrazione. Ti è più facile colpire i nemici e schivarne gli attacchi.',
    youNowHave: 'Ora hai: {item}',
  },
  WndResurrect: {
    message:
      "Hai perso la vita, ma ti viene data un'altra possibilità di vincere questo dungeon. La cogli?",
    yes: 'Sì, mi batterò!',
    no: 'No, mi arrendo',
  },
  HeroClass: {
    warrior: 'guerriero',
    warriorPerk1: 'I guerrieri iniziano con 11 punti di forza.',
    warriorPerk2:
      'I guerrieri iniziano con una spada corta unica. Questa spada può essere "riforgiata" in seguito per migliorare un\'altra arma da mischia. !accordo sbagliato',
    warriorPerk3: 'I guerrieri sono meno abili con armi da lancio.',
    warriorPerk4: 'Ogni pezzo di cibo ripristina alcuni punti salute se consumato.',
    warriorPerk5: "Le pozioni della forza sono identificate fin dall'inizio.",
    mage: 'mago',
    magePerk1:
      "I maghi iniziano con un'unica bacchetta del missile magico. In seguito questa bacchetta può essere \"disincantata\" per migliorarne un'altra. !manca il miglioramento dell'altra bacchetta",
    magePerk2: 'I maghi ricaricano più velocemente le proprie bacchette.',
    magePerk3:
      "Quando viene mangiato, qualsiasi cibo ripristina 1 carica a tutte le bacchette nell'inventario.",
    magePerk4: 'I maghi possono usare le bacchette come armi da mischia.',
    magePerk5: "Le pergamene dell'identificazione sono identificate fin dall'inizio.",
    rogue: 'ladro',
    roguePerk1: "I ladri iniziano con un anello dell'ombra +1.",
    roguePerk2: 'I ladri identificano il tipo di un anello quando lo indossano.',
    roguePerk3: 'I ladri sono abili con le armature leggere e, indossandone una, schivano meglio.',
    roguePerk4: 'I ladri sono abili nello scoprire porte nascoste e trappole.',
    roguePerk5: 'I ladri possono resistere più a lungo senza cibo.',
    roguePerk6:
      "Le pergamene della mappatura magica sono identificate fin dall'inizio. !nome della pergamena sbagliato",
    huntress: 'cacciatrice',
    huntressPerk1: 'Le cacciatrici iniziano con 15 punti di salute.',
    huntressPerk2: 'Le cacciatrici iniziano con un boomerang unico e migliorabile.',
    huntressPerk3:
      'Le cacciatrici sono abili con le armi da lancio e ottengono un bonus al danno per la forza in eccesso quando le usano.',
    huntressPerk4: 'Le cacciatrici ricavano più salute dalle gocce di rugiada.',
    huntressPerk5:
      'Le cacciatrici percepiscono i mostri vicini anche se sono nascosti dietro ostacoli.',
  },
  HeroSubClass: {
    gladiator: 'gladiatore',
    gladiatorDesc:
      "Un attacco riuscito con un'arma da mischia permette al _Gladiatore_ di iniziare una combo, in cui ogni successivo colpo a segno infligge più danni.",
    berserker: 'berserker',
    berserkerDesc:
      'Quando è gravemente ferito, il _Berserker_ entra in uno stato di furia selvaggia che aumenta notevolmente i danni che infligge.',
    warlock: 'stregone',
    warlockDesc:
      "Dopo aver ucciso un nemico, lo _Stregone_ ne consuma l'anima. Questo gli guarisce le ferite e gli sazia la fame.",
    battlemage: 'mago da battaglia',
    battlemageDesc:
      'Quando combatte con una bacchetta in mano, il _Mago da battaglia_ infligge danni aggiuntivi in base al numero di cariche. Ogni colpo a segno restituisce 1 carica a questa bacchetta.',
    assassin: 'assassino',
    assassinDesc:
      "Quando attacca di sorpresa, l'_Assassino_ infligge danni aggiuntivi al bersaglio.",
    freerunner: 'corridore',
    freerunnerDesc:
      'Il _Corridore_ si muove quasi due volte più veloce della maggior parte dei mostri. Mentre corre, il Corridore è molto più difficile da colpire. Per riuscirci non deve essere appesantito né morire di fame.',
    sniper: 'cecchino',
    sniperDesc:
      "I _Cecchini_ sanno individuare i punti deboli dell'armatura di un nemico e di fatto la ignorano quando usano un'arma da lancio.",
    warden: 'guardiano',
    wardenDesc:
      "Il forte legame con le forze della natura permette ai _Guardiani_ di raccogliere gocce di rugiada e semi dalle piante. Inoltre calpestare l'erba alta dà loro un temporaneo bonus di armatura.",
  },
  Backpack: {
    name: 'zaino',
  },
} satisfies Translation<typeof en, 'it'>;
