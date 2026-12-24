// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'Held',
    levelUp: 'Stufe gestiegen!',
    catchFire: 'Du hast Feuer gefangen!',
    paralysed: 'Du bist gelähmt!',
    poisoned: 'Du bist vergiftet!',
    ooze: 'Ätzender Schlamm frisst sich in dein Fleisch. Wasch ihn ab!',
    cantMove: 'Du kannst dich nicht bewegen!',
    weakened: 'Du fühlst dich geschwächt!',
    blinded: 'Du bist geblendet!',
    furious: 'Du wirst wütend!',
    furiousStatus: 'wütend',
    charmed: 'Du wurdest betört!',
    crippled: 'Du bist verkrüppelt!',
    bleeding: 'Du blutest!',
    spinning: 'Alles dreht sich um dich!',
    leave: 'Man verlässt Pixel Dungeon nicht einfach so.',
    somethingElse: 'Da liegt noch mehr',
    lockedChest: 'Die Truhe ist verschlossen, und du hast keinen passenden Schlüssel',
    lockedDoor: 'Du besitzt keinen passenden Schlüssel.',
    noticed: 'Du bemerkst etwas.',
    search: 'suchen',
    newLevel:
      'Willkommen auf Stufe {level}! Du bist nun gesünder und konzentrierter. Es fällt dir leichter, Gegner zu treffen und ihren Angriffen auszuweichen.',
    youNowHave: 'Erhalten: {item}',
  },
  WndResurrect: {
    message:
      'Du bist gestorben, aber du erhältst noch eine Chance, diesen Dungeon zu bezwingen. Nimmst du sie an?',
    yes: 'Ja, ich werde kämpfen!',
    no: 'Nein, ich gebe auf',
  },
  HeroClass: {
    warrior: 'Krieger',
    warriorPerk1: 'Krieger beginnen mit 11 Stärkepunkten.',
    warriorPerk2:
      'Krieger beginnen mit einem einzigartigen Kurzschwert. Es kann später „umgeschmiedet“ werden, um eine andere Nahkampfwaffe zu verbessern.',
    warriorPerk3: 'Krieger sind weniger effektiv im Umgang mit Fernkampfwaffen.',
    warriorPerk4: 'Jede Form von Nahrung gibt beim Verzehr etwas Gesundheit zurück.',
    warriorPerk5: 'Der Trank der Stärke ist von Beginn an identifiziert.',
    mage: 'Magier',
    magePerk1:
      'Magier beginnen mit einem einzigartigen Zauberstab der magischen Geschosse. Dieser kann später „entzaubert“ werden, um einen anderen Zauberstab zu verbessern.',
    magePerk2: 'Magier laden ihre Zauberstäbe schneller auf.',
    magePerk3:
      'Jedes gegessene Nahrungsmittel stellt 1 Ladung aller Zauberstäbe im Inventar wieder her.',
    magePerk4: 'Magier können Zauberstäbe als Nahkampfwaffe verwenden.',
    magePerk5: 'Die Schriftrolle der Identifizierung ist von Beginn an identifiziert.',
    rogue: 'Schurke',
    roguePerk1: 'Schurken beginnen mit einem Ring der Schatten +1.',
    roguePerk2: 'Schurken identifizieren den Typ eines Ringes, wenn sie ihn anlegen.',
    roguePerk3:
      'Schurken sind geübt im Umgang mit leichter Rüstung und weichen besser aus, wenn sie eine tragen.',
    roguePerk4: 'Schurken sind besser darin, versteckte Türen und Fallen zu finden.',
    roguePerk5: 'Schurken halten es länger ohne Essen aus.',
    roguePerk6: 'Die Schriftrolle der magischen Kartographie ist von Beginn an identifiziert.',
    huntress: 'Jägerin',
    huntressPerk1: 'Jägerinnen beginnen mit 15 Lebenspunkten.',
    huntressPerk2: 'Jägerinnen beginnen mit einem einzigartigen, aufwertbaren Bumerang.',
    huntressPerk3:
      'Jägerinnen sind effektiv im Umgang mit Fernkampfwaffen und erhalten einen Schadensbonus beim Benutzen, wenn ihre Stärke die erforderliche Stärke für die Waffe übersteigt.',
    huntressPerk4: 'Jägerinnen erhalten mehr Gesundheit von Tautropfen.',
    huntressPerk5:
      'Jägerinnen spüren benachbarte Monster sogar dann, wenn sie hinter Hindernissen versteckt sind.',
  },
  HeroSubClass: {
    gladiator: 'Gladiator',
    gladiatorDesc:
      'Ein erfolgreicher Angriff mit einer Nahkampfwaffe erlaubt es dem _Gladiator_, einen Komboangriff einzusetzen, in dem jeder erfolgreiche Treffer mehr Schaden verursacht.',
    berserker: 'Berserker',
    berserkerDesc:
      'Je mehr Gegner den _Berserker_ umzingeln, desto schneller greift er an. Wenn ein _Berserker_ schwer verletzt ist, erreicht er einen Zustand wilder Wut, in dem sein Schaden deutlich erhöht ist.',
    warlock: 'Hexenmeister',
    warlockDesc:
      'Wenn ein _Hexenmeister_ einen Gegner tötet, nimmt er dessen Seele in sich auf. Sie heilt seine Wunden und stillt seinen Hunger.',
    battlemage: 'Kampfmagier',
    battlemageDesc:
      'Wenn der _Kampfmagier_ mit einem Zauberstab in der Hand kämpft, verursacht er zusätzlichen Schaden, abhängig von der aktuellen Anzahl der Ladungen. Jeder erfolgreiche Treffer stellt 1 Ladung dieses Zauberstabs wieder her.',
    assassin: 'Attentäter',
    assassinDesc:
      'Der _Attentäter_ verursacht zusätzlichen Schaden an seinem Ziel, während er einen Überraschungsangriff ausführt.',
    freerunner: 'Freiläufer',
    freerunnerDesc:
      'Der _Freiläufer_ kann fast doppelt so schnell laufen wie die meisten Monster. Während er rennt, ist der Freiläufer deutlich schwerer zu treffen. Dafür darf er nicht überladen sein und nicht am Verhungern.',
    sniper: 'Scharfschützin',
    sniperDesc:
      '_Scharfschützinnen_ sind dazu in der Lage, Schwachpunkte in der gegnerischen Rüstung zu erkennen und diese effektiv zu umgehen, wenn sie eine Fernkampfwaffe nutzen.',
    warden: 'Wächterin',
    wardenDesc:
      '_Wächterinnen_ haben eine starke Bindung zu den Kräften der Natur. Sie besitzen die Fähigkeit, Tautropfen und Samen von Pflanzen zu sammeln. Zusätzlich erhalten sie eine temporäre Rüstungsverbesserung, wenn sie hohes Gras niedertreten.',
  },
  Backpack: {
    name: 'Rucksack',
  },
} satisfies Translation<typeof en, 'de'>;
