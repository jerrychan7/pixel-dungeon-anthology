// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Una nube de gas de confusión se arremolina aquí.',
  },
  Fire: {
    tileDesc: 'Un fuego está ardiendo aquí.',
  },
  Foliage: {
    tileDesc: 'Rayos de luz atraviesan la penumbra del jardín subterráneo.',
  },
  ParalyticGas: {
    tileDesc: 'Una nube de gas paralizante está arremolinándose aquí.',
  },
  ToxicGas: {
    tileDesc: 'Una nube verdosa de gas tóxico se arremolina aquí.',
  },
  WaterOfHealth: {
    procced: 'Al tomar un trago, sientes que tus heridas se curan completamente.',
  },
  WaterOfTransmutation: {
    tileDesc:
      'El poder del cambio irradia del agua de este pozo. Tira un objeto al pozo para convertirlo en otra cosa.',
  },
  Web: {
    tileDesc: 'Todo esta cubierto con una gruesa telaraña.',
  },
} satisfies Translation<typeof en, 'es'>;
