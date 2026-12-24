// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Uma nuvem de gás da confusão está pairando aqui.',
  },
  Fire: {
    tileDesc: 'O fogo está crepitando aqui.',
  },
  Foliage: {
    tileDesc: 'Fachos de luz perfuram a escuridão do jardim subterrâneo.',
  },
  ParalyticGas: {
    tileDesc: 'Uma nuvem de gás paralisante está pairando aqui.',
  },
  SacrificialFire: {
    worthy: '"Seu sacrifício é digno..." ',
    unworthy: '"Seu sacrifício é indigno..." ',
    reward: '"Seu sacrifício é digno, e você também!" ',
    tileDesc:
      'Um fogo sacrificial arde aqui. Toda criatura tocada por suas chamas fica marcada como oferenda aos espíritos da masmorra.',
  },
  Marked: {
    name: 'Marcado para sacrifício',
  },
  ToxicGas: {
    tileDesc: 'Uma nuvem esverdeada de gás tóxico está pairando aqui.',
    died: 'Você morreu por causa de um gás tóxico..',
  },
  WaterOfAwareness: {
    procced:
      'Ao tomar um gole, você sente o conhecimento fluir para a sua mente. Agora você sabe tudo sobre os itens que está equipando. Além disso, você sente todos os itens do andar e conhece todos os seus segredos.',
    tileDesc:
      'O poder do conhecimento irradia da água deste poço. Tome um gole para revelar todos os segredos dos itens equipados.',
  },
  WaterOfHealth: {
    procced: 'Ao tomar um gole, você sente seus ferimentos se curarem completamente.',
    tileDesc:
      'O poder de saúde irradia a partir da água deste poço. Tome um gole dela para curar suas feridas e satisfazer a fome.',
  },
  WaterOfTransmutation: {
    procced: 'Ao tomar um gole, você sente algo mudar em você.',
    tileDesc:
      'O Poder da mudança irradia a partir da água deste poço. Jogue um item dentro do poço para transformá-lo em outra coisa.',
  },
  Web: {
    tileDesc: 'Tudo está coberto por uma teia grossa aqui.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
