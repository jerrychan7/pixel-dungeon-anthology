// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Eine Wolke aus Verwirrungsgas wirbelt hier herum.',
  },
  Fire: {
    tileDesc: 'Hier wütet ein Feuer.',
  },
  Foliage: {
    tileDesc: 'Lichtstrahlen durchbrechen die Finsternis des unterirdischen Gartens.',
  },
  ParalyticGas: {
    tileDesc: 'Eine Wolke aus Lähmungsgas wirbelt hier herum.',
  },
  SacrificialFire: {
    worthy: '„Dein Opfer ist würdig...“ ',
    unworthy: '„Dein Opfer ist unwürdig...“ ',
    reward: '„Dein Opfer ist würdig, und du bist es auch!“ ',
    tileDesc:
      'Hier brennt ein Opferfeuer. Jedes Wesen, das dieses Feuer berührt, wird als Opfergabe für die Geister des Dungeons markiert.',
  },
  Marked: {
    name: 'als Opfer markiert',
  },
  ToxicGas: {
    tileDesc: 'Eine grünliche Wolke aus toxischen Gasen wirbelt hier herum.',
    died: 'Du bist durch giftiges Gas gestorben...',
  },
  WaterOfAwareness: {
    procced:
      'Als du einen Schluck nimmst, fühlst du, wie Wissen in deinen Geist strömt. Du weißt nun alles über deine ausgerüsteten Gegenstände. Außerdem spürst du alle Gegenstände auf dieser Ebene und kennst all ihre Geheimnisse.',
    tileDesc:
      'Die Kraft des Wissens strahlt aus dem Wasser dieses Brunnens. Nimm einen Schluck, um alle Geheimnisse deiner ausgerüsteten Gegenstände zu enthüllen.',
  },
  WaterOfHealth: {
    procced: 'Als du einen Schluck nimmst, fühlst du, wie alle deine Wunden verheilen.',
    tileDesc:
      'Die Kraft der Gesundheit strahlt aus dem Wasser dieses Brunnens. Nimm einen Schluck, um deine Wunden zu heilen und deinen Hunger zu stillen.',
  },
  WaterOfTransmutation: {
    procced: 'Als du einen Schluck nimmst, fühlst du, wie sich etwas in dir verändert.',
    tileDesc:
      'Die Kraft der Veränderung strömt durch das Wasser dieses Brunnens. Wirf einen Gegenstand in den Brunnen, um ihn in etwas anderes zu verwandeln.',
  },
  Web: {
    tileDesc: 'Hier ist alles mit dicken Spinnennetzen bedeckt.',
  },
} satisfies Translation<typeof en, 'de'>;
