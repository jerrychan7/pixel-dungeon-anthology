// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Schädlicher Trank!',
    beneficialTitle: 'Nützlicher Trank',
    yes: 'Ja, ich weiß was ich tue',
    no: 'Nein, lieber doch nicht...',
    sureDrink:
      'Willst du ihn wirklich trinken? Normalerweise sollte dieser Trank auf deine Gegner geworfen werden.',
    sureThrow:
      'Willst du ihn wirklich werfen? In den meisten Fällen macht es mehr Sinn, diesen zu konsumieren.',
    shatter: 'Das Glas zerbricht und {color}e Flüssigkeit breitet sich harmlos aus',
    unknownName: '{color}er Trank',
    unknownInfo:
      'Diese Flasche enthält eine {color}e Flüssigkeit. Wer weiß, was sie tun wird, wenn du sie trinkst oder wirfst?',
    colors: {
      turquoise: 'Türkis',
      crimson: 'Purpurn',
      azure: 'Himmelblau',
      jade: 'Grün',
      golden: 'Golden',
      magenta: 'Violett',
      charcoal: 'Dunkelgrau',
      ivory: 'Elfenbeinfarben',
      amber: 'Bernsteinfarben',
      bistre: 'Braun',
      indigo: 'Indigoblau',
      silver: 'Silbern',
    },
  },
  PotionOfExperience: {
    name: 'Trank der Erfahrung',
    desc: 'Die angesammelte Erfahrung vieler Kämpfe reduziert zu einer Flüssigkeit. Wenn dies getrunken wird, steigert er deine aktuelle Stufe.',
  },
  PotionOfFrost: {
    name: 'Trank des Frosts',
    desc: 'Sobald diese Chemikalie mit Luft in Berührung kommt, verwandelt sie sich in eine Frostwolke die jegliche Kreatur die sie umgibt auf der Stelle einfriert - und ihr damit jegliche Möglichkeit der Bewegung oder Handelns nimmt.',
  },
  PotionOfHealing: {
    name: 'Heiltrank',
    desc: 'Ein Elixier das deine Gesundheit vollständig wiederherstellt und jegliche Vergiftung neutralisiert.',
    apply: 'Deine Wunden heilen vollständig.',
  },
  PotionOfInvisibility: {
    name: 'Trank der Unsichtbarkeit',
    desc: 'Dieser Trank macht dich vorübergehend unsichtbar. Solange du unsichtbar bist, können dich deine Feinde nicht erkennen. Sobald du einen Feind attackierst, einen Zauberstab oder eine Schriftrolle benutzt, wird die Wirkung dieses Effekts verpuffen.',
    apply: 'Du siehst, wie deine Hände unsichtbar werden!',
  },
  PotionOfLevitation: {
    name: 'Trank der Schwerelosigkeit',
    desc: 'Der Genuss dieser wunderlichen Flüssigkeit erlaubt es dir zu schweben und unbeschadet über Fallen zu gelangen. Flammen und Gase können jedoch nicht ohne Schaden schwebend überwunden werden.',
    apply: 'Du schwebst!',
  },
  PotionOfLiquidFlame: {
    name: 'Trank der flüssigen Flamme',
    desc: 'Dieser Trank beinhaltet eine instabile Mischung, welche bei Kontakt mit der Luft in gewaltige Flammen ausbrechen wird.',
  },
  PotionOfMight: {
    name: 'Trank der Macht',
    apply: 'Neu entdeckte Stärke flutet durch deinen Körper.',
    desc: 'Dieser kräftigende Trank wird durch deine Muskeln strömen und deine Stärke um einen und deine Gesundheit um fünf Punkte erhöhen.',
    status: '+1 Stä, +5 TP',
  },
  PotionOfMindVision: {
    name: 'Trank der übersinnlichen Wahrnehmung',
    desc: 'Nachdem dies getrunken wurde erlangt dein Geist die Fähigkeit die Anwesenheit entfernter Kreaturen durch Wände hindurch wahrzunehmen. Dieser Trank gestattet es dir ebenfalls durch benachbarte Wände oder Türen hindurch zu sehen.',
    others: 'Irgendwie kannst du die Präsenz der Gedanken anderer Kreaturen wahrnehmen!',
    alone: 'Irgendwie weißt du, dass du im Moment auf dieser Ebene alleine bist.',
  },
  PotionOfParalyticGas: {
    name: 'Trank des Lähmungsgases',
    desc: 'Wenn die Flüssigkeit in dieser Flasche mit der Luft in Kontakt gerät, verdunstet sie in eine gelbe Wolke. Jeder, der diese Wolke einatmet, wird sofort gelähmt und ist für eine gewisse Zeit nicht in der Lage, sich zu bewegen. Dieser Gegenstand kann auf entfernte Gegner geworfen werden.',
  },
  PotionOfPurity: {
    name: 'Trank der Reinigung',
    desc: 'Dieses Gegengift wird schnell alle gefährlichen Gase im Wirkungsbereich neutralisieren. Wenn man es trinkt wird man einige Zeit gegen solche Gase immun.',
    freshness: 'Du spürst ungewöhnliche Frische in der Luft.',
    noSmell: 'Du kannst keine Gerüche mehr wahrnehmen!',
  },
  PotionOfStrength: {
    name: 'Trank der Stärke',
    desc: 'Diese mächtige Flüssigkeit durchströmt deinen Körper und verbessert deine Muskeln, was deine Stärke dauerhaft um einen Punkt erhöht.',
    apply: 'Neu entdeckte Stärke flutet durch deinen Körper.',
    status: '+1 Stä',
  },
  PotionOfToxicGas: {
    name: 'Trank des Giftgases',
    desc: 'Sobald dieses luftdichte Flasche geöffnet oder zerstört wird, entweicht eine grüne Wolke aus tödlich-toxischen Gasen. Du solltest erwägen, diesen Trank auf Gegner zu werfen anstatt ihn in deiner Hand zu entkorken.',
  },
} satisfies Translation<typeof en, 'de'>;
