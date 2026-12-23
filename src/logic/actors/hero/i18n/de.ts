// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'du',
    levelUp: 'Level Up!',
    catchFire: 'Du hast Feuer gefangen!',
    paralysed: 'Du bist gelähmt!',
    poisoned: 'Du bist vergiftet!',
    cantMove: 'Du kannst dich nicht bewegen!',
    weakened: 'Du fühlst dich geschwächt!',
    blinded: 'Du bist geblendet!',
    furious: 'Du wirst wütend!',
    furiousStatus: 'wütend',
    charmed: 'Du wurdest betört!',
    crippled: 'Du bist verkrüppelt!',
    bleeding: 'Du blutest!',
    spinning: 'Alles dreht sich um dich!',
    somethingElse: 'Da liegt noch mehr',
    lockedChest: 'Die Truhe ist verschlossen, und du hast keinen passenden Schlüssel',
    lockedDoor: 'Du besitzt keinen passenden Schlüssel.',
    noticed: 'Du bemerkst etwas.',
  },
  WndResurrect: {
    yes: 'Ja, ich werde kämpfen!',
    no: 'Nein, ich gebe auf',
  },
  HeroClass: {
    warrior: 'Krieger',
    warriorPerk1: 'Krieger beginnen mit 11 Stärkepunkten.',
    warriorPerk2:
      'Krieger starten mit einem einzigartigen Schwert. Dieses Schwert kann später "umgeschmiedet" werden um eine andere Nahkampfwaffe zu verbessern.',
    warriorPerk3: 'Krieger sind weniger effektiv im Umgang mit Fernkampfwaffen.',
    warriorPerk4: 'Jede Form von Nahrung gibt beim Verzehr etwas Gesundheit zurück.',
    warriorPerk5: 'Stärketränke sind von Beginn an bekannt.',
    mage: 'Magier',
    magePerk1:
      'Magier beginnen mit einem einzigartigen Wand of Magic Missile. Dieser Stab kann später "entzaubert" werden, um einen andereb Stab zu verbessern.',
    magePerk2: 'Magier können schneller nach ihren Stäben greifen.',
    magePerk4: 'Magier können Stäbe als Nahkampfwaffe verwenden.',
    magePerk5: 'Schriftrollen der Identifikation sind von Beginn an identifiziert.',
    rogue: 'Schurke',
    roguePerk1: 'Schurken beginnen mit einem Schattenring+1.',
    roguePerk4: 'Schurken sind am besten im versteckte Türen und Fallen finden',
    roguePerk5: 'Schurken können es länger ohne Essen aushalten ',
    roguePerk6: 'Schriftrollen des Vermessens sind schon zu Beginn bekannt. ',
    huntress: 'Jägerin',
    huntressPerk1: 'Jägerinnen beginnen mit 15 Lebenspunkten.',
    huntressPerk2: 'Jägerinnen beginnen mit einem einzigartigen aufwertbaren Bummerang.',
    huntressPerk3:
      'Jägerinnen sind effektiv im Umgang mit Fernkampfwaffen und erhalten einen Schadensbonus beim Benutzen, wenn ihre Stärke die erforderliche Stärke für die Waffe übersteigt.',
    huntressPerk4: 'Jägerinnen erhalten mehr Gesundheit von Tautropfen.',
    huntressPerk5:
      'Jägerinnen spüren benachbarte Monster sogar dann, wenn sie hinter Hindernissen versteckt sind.',
  },
  HeroSubClass: {
    gladiator: 'Gladiator',
    gladiatorDesc:
      'Ein erfolgreicher Angriff mit einer Nahkampfwaffe erlaubt es dem _Gladiator_ , einen Komboangriff einzusetzen, in dem jeder erfolgreiche Treffer mehr Schaden verursacht.',
    berserker: 'Berserker',
    berserkerDesc:
      'Wenn ein _Berserker_ schwer verletzt ist, erreicht er einen Zustand wilder Wut, in dem sein Schaden deutlich erhöht ist.',
    warlock: 'Hexenmeister',
    warlockDesc:
      'Wenn ein _Hexenmeister_ einen Gegner tötet nimmt er seine Seele in sich auf. Sie heilt seine Wunden und sättigt ihn.',
    battlemage: 'Kampfmagier',
    assassin: 'Attentäter',
    assassinDesc:
      'Der _Assassine_ verursacht zusätzlichen Schaden an seinem Ziel während er einen Überraschungsangriff ausführt.',
    freerunner: 'Freiläufer',
    freerunnerDesc:
      'Der _Windläufer_ kann fast doppelt so schnell laufen wie die meisten Monster. Während er rennt ist der Windläufer deutlich schwerer zu treffen. Dafür darf er nicht überladen und am Verhungern sein.',
    sniper: 'Scharfschützin',
    sniperDesc:
      '_Scharfschützen_ sind dazu in der Lage, Schwachpunkte in der gegnerischen Rüstung zu erkennen und diese effektiv zu umgehen wenn sie eine Fernkampfwaffe nutzen.',
    warden: 'Wächterin',
    wardenDesc:
      '_Bewahrer_ haben eine starke Bindung zu den Kräften der Natur. Sie besitzen die Fähigkeit, Tautropfen und Samen von Pflanzen zu sammeln. Zusätzlich erhalten sie eine temporäre Rüstungsverbesserung, wenn sie hohes Gras niedertreten.',
  },
  Backpack: {
    name: 'Rucksack',
  },
} satisfies Translation<typeof en, 'de'>;
