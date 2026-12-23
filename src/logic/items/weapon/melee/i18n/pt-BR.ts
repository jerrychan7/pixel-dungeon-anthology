// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: 'Arma corpo a corpo de categoria {tier}: {name}. ',
      upgraded: 'Arma corpo a corpo aprimorada de categoria {tier}: {name}. ',
      degraded: 'Arma corpo a corpo degradada de categoria {tier}: {name}. ',
      broken: 'Arma corpo a corpo quebrada de categoria {tier}: {name}. ',
    },
    damage: 'O dano médio é de {damage} pontos por acerto. ',
    typicalDamage:
      'O dano médio normal é de {damage} pontos por acerto e, geralmente, requer {str} pontos de força. ',
    tooHeavy: 'Provavelmente, esta arma é muito pesada para você. ',
    balance: {
      fast: 'É uma arma bastante rápida. ',
      slow: 'É uma arma bastante lenta. ',
      accurate: 'É uma arma bastante precisa. ',
      inaccurate: 'É uma arma bastante imprecisa. ',
      fastAccurate: 'É uma arma bastante rápida e precisa. ',
      fastInaccurate: 'É uma arma bastante rápida, mas imprecisa. ',
      slowAccurate: 'É uma arma bastante lenta, mas precisa. ',
      slowInaccurate: 'É uma arma bastante lenta e imprecisa. ',
    },
    balancedSpeed: 'Foi balanceada para deixá-la mais rápida. ',
    balancedAccuracy: 'Foi balanceada para deixá-la mais precisa. ',
    enchanted: 'Está encantada.',
    encumbered:
      '\n\nFalta força: você ataca com menos precisão e velocidade com esta arma: {name}.',
    strong: '\n\nGraças à sua força excedente, seu dano de ataque aumenta com este item: {name}.',
    held: '\n\nVocê está empunhando: {name}.',
    heldCursed:
      '\n\nVocê está empunhando: {name}. Como há uma maldição nesta arma, você não consegue soltá-la.',
    lurking: '\n\nVocê sente uma magia malévola à espreita neste item: {name}.',
  },
  BattleAxe: {
    name: 'machado de batalha',
    info: 'A enorme cabeça de aço deste machado de batalha dá um peso considerável a cada golpe.',
  },
  Dagger: {
    name: 'adaga',
    info: 'Uma adaga de ferro simples com um cabo de madeira bem gasto.',
  },
  Glaive: {
    name: 'glaive',
    info: 'Uma arma de haste que consiste numa lâmina de espada na extremidade de uma vara.',
  },
  Knuckles: {
    name: 'Soco Inglês',
    info: 'Uma peça de ferro moldada para se ajustar aos nós dos dedos.',
  },
  Longsword: {
    name: 'espada longa',
    info: 'Esta lâmina imponente causa danos graves ao investir seu peso em cada corte.',
  },
  Mace: {
    name: 'clava',
    info: 'A cabeça de ferro desta arma causa danos substanciais.',
  },
  Quarterstaff: {
    name: 'bastão',
    info: 'Um bastão de madeira dura, suas pontas são revestidas de ferro.',
  },
  ShortSword: {
    selectWeapon: 'Selecione uma arma para aprimorar',
    reforged: 'você reforjou a espada curta para aprimorar este item: {item}',
    notBoomerang: 'você não pode aprimorar um bumerangue dessa forma',
    name: 'Espada Curta',
    info: 'Na verdade, é bastante curta, apenas alguns centímetros mais longa do que uma adaga.',
  },
  Spear: {
    name: 'lança',
    info: 'Um bastão de madeira com ferro afiado na ponta.',
  },
  Sword: {
    name: 'espada',
    info: 'A lâmina de aço, afiada como uma navalha, brilha de forma tranquilizadora.',
  },
  WarHammer: {
    name: 'martelo de guerra',
    info: 'Poucas criaturas podem suportar o golpe esmagador desta grande massa de chumbo e aço, mas só os aventureiros mais fortes conseguem usá-la com eficácia.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
