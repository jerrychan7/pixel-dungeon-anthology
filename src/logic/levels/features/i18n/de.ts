// 德语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 de.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Was machst du hier?!',
    tip1: 'Überschätze nicht deine Stärke und benutze Waffen und Rüstungen, die du auch beherrschst!',
    tip2: 'Nicht alle Türen sind auf den ersten Blick sichtbar. Wenn du feststeckst, suche nach versteckten Türen.',
    tip5: 'Vorsicht! Ein Schleim bewacht diese Ebene des Dungeons!',
    tip6: 'Pixel-Mart - alles was man für ein erfolgreiches Abenteuer braucht!',
    tip7: 'Identifiziere deine Tränke und Schriftrollen so schnell wie möglich. Tue es nicht erst, wenn du sie wirklich brauchst.',
    tip8: 'Hungrig zu sein verletzt dich nicht, außer du bist gerade am verhungern.',
    tip10: 'Lass Der Tengu nicht heraus!',
    tip11: 'Pixel-Mart. Verbrauche dein Geld. Lebe länger.',
    tip12:
      'Wenn du von mehreren Monstern gleichzeitig angegriffen wirst, versuche dich hinter eine Tür zurückzuziehen.',
    tip14:
      "Es ergibt keinen Sinn, mehrere Ankh's zu besitzen, da du sie beim Wiederbeleben verlierst.",
    tip15:
      'WARNUNG! Schwere Maschienerie kann Verletzungen, das Verlieren von Gliedmaßen oder den Tod herbeiführen.',
    tip16: 'Pixel-Mart. Ein sichereres Leben im Dungeon.',
    tip17:
      'Wenn du eine verzauberte Waffe aufwertest, besteht die Chance dass die Verzauberung zerstört wird.',
    tip20: 'Es sind keine Waffen in der Gegenwart der Majestät erlaubt!',
    tip21: 'Pixel-Mart. Besondere Preise für Dämonenjäger!',
  },
  Chasm: {
    title: 'Abgrund',
    yes: 'Ja, ich weiß was ich tue',
    no: 'Nein, lieber doch nicht...',
    jump: 'Willst du wirklich in den Abgrund springen? Du stirbst möglicherweise.',
    onDeath: 'Du bist zu Tode gestürzt...',
  },
  AlchemyPot: { selectSeed: 'Wähle einen Samen aus um ihn zu werfen.' },
} satisfies Translation<typeof en, 'de'>;
