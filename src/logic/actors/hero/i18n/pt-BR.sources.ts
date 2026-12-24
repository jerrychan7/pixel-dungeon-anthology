// 每条 pt-BR 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Hero.name': {
    from: ['shattered', 'actors.hero.hero.name'],
    edits: [['você', 'herói']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Hero.levelUp': ['shattered', 'actors.hero.hero.level_up'],
  'Hero.catchFire': ['shattered', 'actors.buffs.burning.heromsg'],
  'Hero.paralysed': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Hero.poisoned': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Hero.ooze': {
    own: '自译，未经母语者审校',
  },
  'Hero.cantMove': ['shattered', 'actors.buffs.roots.heromsg'],
  'Hero.weakened': {
    from: ['shattered', 'actors.buffs.weakness.heromsg'],
    edits: [['enfraquecido!', 'fraquejar!']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Hero.blinded': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Hero.furious': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Hero.furiousStatus': ['remixed', 'Hero_StaFurious'],
  'Hero.charmed': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Hero.crippled': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Hero.bleeding': ['remixed', 'Hero_StaBleeding'],
  'Hero.spinning': ['remixed', 'Hero_StaVertigo'],
  'Hero.leave': {
    own: '自译，未经母语者审校',
  },
  'Hero.somethingElse': ['remixed', 'Hero_SomethingElse'],
  'Hero.lockedChest': {
    from: ['remixed', 'Hero_LockedChest'],
    edits: [['bloqueado', 'trancado']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Hero.lockedDoor': ['shattered', 'actors.hero.hero.locked_door'],
  'Hero.noticed': ['shattered', 'actors.hero.hero.noticed_smth'],
  'Hero.search': ['shattered', 'actors.hero.hero.search'],
  'Hero.newLevel': { own: '自译，未经母语者审校' },
  'Hero.youNowHave': {
    own: '自译，未经母语者审校',
  },
  'WndResurrect.message': {
    own: '自译，未经母语者审校',
  },
  'WndResurrect.yes': ['remixed', 'WndResurrect_Yes'],
  'WndResurrect.no': ['remixed', 'WndResurrect_No'],
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': ['remixed', 'HeroClass_WarPerks_0'],
  'HeroClass.warriorPerk2': ['remixed', 'HeroClass_WarPerks_1'],
  'HeroClass.warriorPerk3': ['remixed', 'HeroClass_WarPerks_2'],
  'HeroClass.warriorPerk4': {
    from: ['remixed', 'HeroClass_WarPerks_3'],
    edits: [['quando comidos.', 'ao ser comido.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HeroClass.warriorPerk5': {
    from: ['remixed', 'HeroClass_WarPerks_4'],
    edits: [['Poções de Força são identificadas', 'A poção da força é identificada']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [
      ['Varinha de Mísseis Mágicos.', 'varinha de míssil mágico.'],
      ['única varinha de míssil mágico.', 'varinha de míssil mágico exclusiva.'],
    ],
    reason:
      '按术语对照表统一，顺带改错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HeroClass.magePerk2': ['remixed', 'HeroClass_MagPerks_1'],
  'HeroClass.magePerk3': ['remixed', 'HeroClass_MagPerks_2'],
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [['de combate.', 'corpo a corpo.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [
      [
        'Pergaminhos de Identificação são identificados',
        'O pergaminho de identificação é identificado',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [['Ladrões começam com um Anel de', 'Ladinos começam com um Anel das']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.roguePerk2': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.roguePerk3': {
    own: '自译，未经母语者审校',
  },
  'HeroClass.roguePerk4': {
    from: ['remixed', 'HeroClass_RogPerks_3'],
    edits: [['Ladrões', 'Ladinos']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.roguePerk5': {
    from: ['remixed', 'HeroClass_RogPerks_4'],
    edits: [['Ladrões', 'Ladinos']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [
      [
        'Pergaminhos de Mapeamento de Magia são identificados',
        'O pergaminho de mapeamento mágico é identificado',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': ['remixed', 'HeroClass_HunPerks_0'],
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [['Bumerangue, mas ele é atualizável.', 'bumerangue único que pode ser aprimorado.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HeroClass.huntressPerk3': {
    from: ['remixed', 'HeroClass_HunPerks_2'],
    edits: [
      [
        'aremesso, e tem bonus de ataque quando usadas.',
        'arremesso e ganham dano adicional pelo excesso de força ao usá-las.',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.huntressPerk4': {
    from: ['remixed', 'HeroClass_HunPerks_3'],
    edits: [['a partir de gotas', 'com cada gota']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.huntressPerk5': ['remixed', 'HeroClass_HunPerks_4'],
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    from: ['remixed', 'HeroSubClass_DescGlad'],
    edits: [
      [
        'bem sucedido com arma branca permite que o _Gladiador_ inicie um combo, onde no próximo ataque causa mais danos',
        'bem-sucedido com arma corpo a corpo permite que o _Gladiador_ inicie um combo, em que cada golpe seguinte bem-sucedido causa mais dano.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HeroSubClass.berserker': {
    from: ['remixed', 'HeroSubClass_NameBers'],
    edits: [['furia', 'berserker']],
    reason:
      '按译名表（remixed:HeroSubClass_NameBers）；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [
      ['_Furia_', '_Berserker_'],
      ['Quando g', 'Quanto mais inimigos cercam o _Berserker_, mais rápido ele ataca. Quando g'],
    ],
    reason:
      '按术语对照表、对照英文核对意思，改错译、错字和语法；1.9.2a 在前面加了一句，这一句自译，未经母语者审校',
  },
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': {
    from: ['remixed', 'HeroSubClass_DescWarL'],
    edits: [
      [
        'inimigo o _Bruxo_ consome a sua alma. Ele cura as feridas e preenche',
        'inimigo, o _Bruxo_ consome a alma dele. Isso cura suas feridas e sacia',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': {
    from: ['remixed', 'HeroSubClass_DescBatM'],
    edits: [
      [
        '_Mago_ causa dano adicional, dependendo do número atual de cargas. Cada ataque bem sucedido restaura 1 carga para esta',
        '_Mago de Batalha_ causa dano adicional, dependendo do número atual de cargas. Cada ataque bem-sucedido restaura 1 carga desta',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': ['remixed', 'HeroSubClass_DescAssa'],
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': {
    from: ['remixed', 'HeroSubClass_DescFreR'],
    edits: [
      [
        'do que a maioria dos monstros. Quando ele estiver em correndo, é muito mais difícil de acertá-lo. Para isso, ele deve estar livre e não ficar com',
        'que a maioria dos monstros. Quando está correndo, é muito mais difícil acertá-lo. Para isso, ele não pode estar sobrecarregado nem morrendo de',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.sniperDesc': {
    from: ['remixed', 'HeroSubClass_DescSnip'],
    edits: [
      [
        '_Atirador_ é capaz de detectar pontos fracos na armadura de um inimigo mais efetivamente quando estiver usando uma arma de mísseis.',
        'A _Atiradora_ é capaz de detectar pontos fracos na armadura do inimigo, ignorando-a ao usar armas de arremesso.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [
      [
        'Tendo uma forte ligação com as forças da natureza o _Guarda_ tem uma capacidade de conseguir gotas de orvalho e sementes de plantas. Também, pisar em grama alta concede um escudo temporário.',
        'A forte ligação com as forças da natureza permite à _Guardiã_ colher das plantas sementes e gotas de orvalho. Além disso, pisar em grama alta lhe concede um bônus temporário de armadura.',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
