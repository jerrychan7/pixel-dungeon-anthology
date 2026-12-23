// 巴西葡萄牙语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Baú de cristal',
    inside: 'Você consegue ver {item} lá dentro, mas para abrir o baú é preciso uma chave dourada.',
    unknown: 'Você não sabe o que há ali.',
    nothing: 'Não há nada aqui!',
    sale: 'À VENDA: {item} - {price} de ouro',
    chest: 'Baú',
    lockedChest: 'Baú trancado',
    tomb: 'Tumba',
    skeleton: 'Restos de esqueleto',
    wontKnow: 'Você não conseguirá saber o que tem dentro até abri-lo!',
    owner:
      'Esta tumba antiga pode conter algo útil, mas seu dono certamente irá se opor à sua perturbação.',
    remains:
      'Isto é tudo o que resta de algum de seus predecessores. Talvez valha a pena verificar se há algo de valor.',
    needKey:
      'Você não saberá o que há dentro até abri-lo! Mas, para abrir, é preciso uma chave dourada.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: 'Nível {level} {className}',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
