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
  ToxicGas: {
    tileDesc: 'Uma nuvem esverdeada de gás tóxico está pairando aqui.',
  },
  WaterOfHealth: {
    procced: 'Ao tomar um gole, você sente seus ferimentos se curarem completamente.',
  },
  WaterOfTransmutation: {
    tileDesc:
      'O Poder da mudança irradia a partir da água deste poço. Jogue um item dentro do poço para transformá-lo em outra coisa.',
  },
  Web: {
    tileDesc: 'Tudo está coberto com uma fina rede aqui.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
