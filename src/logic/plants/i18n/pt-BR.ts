// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Jogue a semente de {plant} no lugar que você deseja planta-la.\n\n{desc}',
    seedOf: 'Semente de {plant}',
  },
  Dreamweed: {
    name: 'planta da confusão',
    desc: 'Ao ser tocada, a planta da confusão secreta uma nuvem brilhante de gás da confusão.',
  },
  Earthroot: {
    name: 'terraíz',
    desc: 'Quando uma criatura toca uma terraíz, suas raízes criam uma espécie de armadura natural ao seu redor.',
  },
  EarthrootArmor: {
    name: 'armadura herbácea',
  },
  Fadeleaf: {
    name: 'folha-fantasma',
    desc: 'Tocar uma folha-fantasma teletransportará qualquer criatura a um lugar aleatório no andar atual.',
  },
  Firebloom: {
    name: 'flor-de-fogo',
    desc: 'Quando algo toca a flor-de-fogo, ela explode em chamas.',
  },
  Icecap: {
    name: 'muda-de-gelo',
    desc: 'Ao tocar uma muda-de-gelo, ela excreta um pólen, que congela tudo em sua vizinhança.',
  },
  Rotberry: {
    name: 'putrifruta',
    desc: 'Berries deste arbusto tem gosto de doce, doce morte.',
    roar: 'A semente emite um rugido que ecoa em todo o calabouço!',
  },
  Sorrowmoss: {
    name: 'sofrimusgo',
    desc: 'O sofrimusgo é uma flor (não um musgo) com pétalas afiadas, cobertas por um veneno mortal.',
  },
  Sungrass: {
    name: 'grama-solar',
    desc: 'A grama-solar é conhecida pelas propriedades curativas da sua seiva.',
  },
  SungrassHealth: {
    name: 'cura herbácea',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
