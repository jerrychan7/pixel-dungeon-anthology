// 德语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 de.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Was machst du hier?!',
    tip1: 'Überschätze nicht deine Stärke und benutze Waffen und Rüstungen, die du auch beherrschst!',
    tip2: 'Nicht alle Türen im Dungeon sind auf den ersten Blick sichtbar. Wenn du feststeckst, suche nach versteckten Türen.',
    tip3: 'Denk daran: Mehr Stärke ist nicht der einzige Weg zu besserer Ausrüstung. Du kannst auch andersherum vorgehen und ihre Stärkeanforderung mit Schriftrollen der Verbesserung senken.',
    tip4: 'Du kannst dein Gold in Läden auf tieferen Ebenen des Dungeons ausgeben. Der erste befindet sich auf Ebene 6.',
    tip5: 'Vorsicht! Ein Schleim bewacht diese Ebene des Dungeons!',
    tip6: 'Pixel-Mart - alles was man für ein erfolgreiches Abenteuer braucht!',
    tip7: 'Identifiziere deine Tränke und Schriftrollen so schnell wie möglich. Tue es nicht erst, wenn du sie wirklich brauchst.',
    tip8: 'Hungrig zu sein verletzt dich nicht, außer du bist gerade am verhungern.',
    tip9: 'Überraschungsangriffe treffen mit höherer Wahrscheinlichkeit. Du kannst zum Beispiel deinem Gegner hinter einer geschlossenen Tür auflauern, wenn du weißt, dass er sich nähert.',
    tip10: 'Lass Der Tengu nicht heraus!',
    tip11: 'Pixel-Mart. Verbrauche dein Geld. Lebe länger.',
    tip12:
      'Wenn du von mehreren Monstern gleichzeitig angegriffen wirst, versuche dich hinter eine Tür zurückzuziehen.',
    tip13: 'Wenn du brennst, kannst du das Feuer nicht im Wasser löschen, während du schwebst.',
    tip14:
      'Es ergibt keinen Sinn, mehr als ein Anch zu besitzen, da du die anderen beim Wiederbeleben verlierst.',
    tip15:
      'WARNUNG! Schwere Maschienerie kann Verletzungen, das Verlieren von Gliedmaßen oder den Tod herbeiführen.',
    tip16: 'Pixel-Mart. Ein sichereres Leben im Dungeon.',
    tip17:
      'Wenn du eine verzauberte Waffe aufwertest, besteht die Chance dass die Verzauberung zerstört wird.',
    tip18:
      'Waffen und Rüstungen nutzen sich schneller ab als Zauberstäbe und Ringe, aber es gibt mehr Wege, sie zu reparieren.',
    tip19:
      'Die einzige Möglichkeit, eine Schriftrolle der Auslöschung zu bekommen, ist, sie als Geschenk der Geister des Dungeons zu erhalten.',
    tip20: 'Es sind keine Waffen in der Gegenwart der Majestät erlaubt!',
    tip21: 'Pixel-Mart. Besondere Preise für Dämonenjäger!',
    burn: 'Als du versuchst, das Schild zu lesen, geht es in grünlichen Flammen auf.',
  },
  Chasm: {
    title: 'Abgrund',
    yes: 'Ja, ich weiß was ich tue',
    no: 'Nein, lieber doch nicht...',
    jump: 'Willst du wirklich in den Abgrund springen? Du stirbst möglicherweise.',
    onDeath: 'Du bist zu Tode gestürzt...',
  },
  AlchemyPot: {
    selectSeed: 'Wähle einen Samen aus um ihn zu werfen.',
  },
} satisfies Translation<typeof en, 'de'>;
