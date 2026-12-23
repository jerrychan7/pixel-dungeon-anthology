// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'pó de cadáver',
    info: 'Por fora, a bola de pó de cadáver não é diferente de uma bola de poeira normal. No entanto, você sabe de alguma forma que é melhor se livrar dela o mais rápido possível.',
  },
  DarkGold: {
    name: 'minério de ouro escuro',
    info: 'Este metal não é chamado de escuro por causa de sua cor (que não é diferente de ouro normal), mas porque ele derrete na luz do sol, tornando-o inútil na superfície.',
  },
  DriedRose: {
    name: 'rosa murcha',
    info: 'A rosa secou há muito tempo, mas manteve todas as suas pétalas de alguma forma.',
  },
  DwarfToken: {
    name: 'insígnia do anão',
    info: 'Muitos anões e algumas de suas criações maiores carregam estas pequenas peças de metal de propósito desconhecido. Talvez sejam algum tipo de joalheria ou um documento de identificação. Anões são um povo estranho.',
  },
  PhantomFish: {
    name: 'peixe fantasma',
    invisible: 'Você vê suas mãos tornarem-se invisíveis!',
    info: 'Você mal consegue ver este minúsculo peixe translúcido no ar. Na água ele fica praticamente invisível.',
  },
  Pickaxe: {
    noVein: 'Não há nenhum veio de ouro escuro perto de você para minerar',
    name: 'picareta',
    info: 'Esta é uma ferramenta grande e resistente para quebrar rochas. Provavelmente isto pode ser usado como uma arma.',
  },
  RatSkull: {
    name: 'crânio de rato gigante',
    info: 'Poderia ser um bom troféu de caça, mas cheira muito mal para colocá-lo em uma parede.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
