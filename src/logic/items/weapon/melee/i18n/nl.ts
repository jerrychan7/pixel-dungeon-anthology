// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: '{name}: slagwapen van rang {tier}. ',
      upgraded: '{name}: verbeterd slagwapen van rang {tier}. ',
      degraded: '{name}: aangetast slagwapen van rang {tier}. ',
      broken: '{name}: kapot slagwapen van rang {tier}. ',
    },
    damage: 'De gemiddelde schade is {damage} punten per slag. ',
    typicalDamage:
      'De typische gemiddelde schade is {damage} punten per slag en vereist meestal {str} punten kracht. ',
    tooHeavy: 'Waarschijnlijk is dit wapen te zwaar voor je. ',
    balance: {
      fast: 'Dit is een vrij snel wapen. ',
      slow: 'Dit is een vrij traag wapen. ',
      accurate: 'Dit is een vrij nauwkeurig wapen. ',
      inaccurate: 'Dit is een vrij onnauwkeurig wapen. ',
      fastAccurate: 'Dit is een vrij snel en nauwkeurig wapen. ',
      fastInaccurate: 'Dit is een vrij snel maar onnauwkeurig wapen. ',
      slowAccurate: 'Dit is een vrij traag maar nauwkeurig wapen. ',
      slowInaccurate: 'Dit is een vrij traag en onnauwkeurig wapen. ',
    },
    balancedSpeed: 'Het is uitgebalanceerd om sneller te zijn. ',
    balancedAccuracy: 'Het is uitgebalanceerd om nauwkeuriger te zijn. ',
    enchanted: 'Het is betoverd.',
    encumbered:
      '\n\nDoor onvoldoende kracht zijn de nauwkeurigheid en snelheid van je aanvallen met dit wapen ({name}) verminderd.',
    strong:
      '\n\nDoor je overtollige kracht is de schade van je aanvallen met dit wapen ({name}) verhoogd.',
    held: '\n\nJe houdt je wapen gereed: {name}.',
    heldCursed:
      '\n\nJe houdt je wapen gereed: {name}. Het is vervloekt en je kunt het niet loslaten.',
    lurking: '\n\nJe voelt een kwaadaardige magie sluimeren in dit wapen: {name}.',
  },
  BattleAxe: {
    name: 'strijdbijl',
    info: 'De enorme stalen kop van deze strijdbijl geeft elke slag flink wat gewicht.',
  },
  Dagger: {
    name: 'dolk',
    info: 'Een eenvoudige ijzeren dolk met een goed versleten houten handvat.',
  },
  Glaive: {
    name: 'glaive',
    info: 'Een stokwapen met een zwaardkling aan het uiteinde van een stok.',
  },
  Knuckles: {
    name: 'boksbeugel',
    info: 'Een stuk ijzer gevormd om om de knokkels te passen.',
  },
  Longsword: {
    name: 'langzwaard',
    info: 'Dit massieve zwaard brengt zware schade toe door bij elke slag zijn gewicht in te zetten.',
  },
  Mace: {
    name: 'strijdknots',
    info: 'De ijzeren kop van dit wapen richt aanzienlijke schade aan.',
  },
  Quarterstaff: {
    name: 'vechtstok',
    info: 'Een staf van hardhout, waarvan de uiteinden zijn beslagen met ijzer.',
  },
  ShortSword: {
    selectWeapon: 'Kies een wapen om te verbeteren',
    reforged: 'je hebt het korte zwaard hersmeed om te verbeteren: {item}',
    notBoomerang: 'zo kun je een boemerang niet verbeteren',
    name: 'kort zwaard',
    info: 'Het is inderdaad vrij kort, maar een paar duim langer dan een dolk. !inches vertaald als centimeters',
  },
  Spear: {
    name: 'speer',
    info: 'Een slanke houten staaf met een punt van geslepen ijzer.',
  },
  Sword: {
    name: 'zwaard',
    info: 'Het vlijmscherpe stalen lemmet blinkt geruststellend.',
  },
  WarHammer: {
    name: 'oorlogshamer',
    info: 'Weinig wezens kunnen de verpletterende klap van deze torenhoge massa lood en staal weerstaan, maar alleen de sterkste avonturiers kunnen het effectief gebruiken.',
  },
} satisfies Translation<typeof en, 'nl'>;
