// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'bumerangue',
    info: 'Ao ser jogado no inimigo, este projétil de madeira curvada irá retornar às mãos do jogador.',
  },
  CurareDart: {
    name: 'dardo paralisante',
    info: 'Estes pequenos dardos malignos não causam muito dano, mas eles podem paralisar o alvo deixando-o indefeso e imóvel por algum tempo.',
  },
  Dart: {
    name: 'dardo',
    info: 'Estas simples pontas de metal têm o peso calculado para voar em linha reta e ferroar a presa com um giro do pulso.',
  },
  IncendiaryDart: {
    name: 'dardo incendiário',
    info: 'A ponta de cada um desses dardos é projetada para fixar-se no alvo, enquanto os compostos instáveis amarrados em sua extensão explodem em chamas brilhantes.',
  },
  Javelin: {
    name: 'azagaia',
    info: 'Este pedaço comprido de metal tem o peso calculado para manter a ponta sempre à frente enquanto corta o ar.',
  },
  MissileWeapon: {
    title: 'Arma de arremesso',
    yes: 'Sim, tenho certeza',
    no: 'Não, eu mudei de ideia',
    sure: 'Você realmente quer equipar isto como uma arma?',
    average: '\n\nA média de dano desta arma é igual a {damage} pontos por acerto. ',
    encumbered: 'Falta força: você ataca com menos precisão e velocidade com esta arma: {name}.',
    strong: 'Graças à sua força excedente, seu dano de ataque aumenta com este item: {name}.',
    held: '\n\nVocê está com esta arma pronta: {name}.',
  },
  Shuriken: {
    name: 'shuriken',
    info: 'Peças de metal em forma de estrela com lâminas afiadas podem causar danos significativos quando atingem o alvo. Elas podem ser arremessadas em ritmo muito rápido.',
  },
  Tamahawk: {
    name: 'machadinha',
    info: 'Este machado de arremesso não é tão pesado, mas ainda exige força significativa para ser usado de forma eficaz.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
