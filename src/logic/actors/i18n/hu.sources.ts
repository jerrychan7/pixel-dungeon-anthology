// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Char.name': ['remixed', 'Char_Name'],
  'Char.youMissed': {
    from: ['remixed', 'Char_YouMissed'],
    edits: [['%1$s %2$s a támadásodat.', '{enemy}: {verb} – nem találtad el']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Char.smbMissed': {
    from: ['remixed', 'Char_SmbMissed'],
    edits: [['%1$s %2$s %3$s támadását.', '{enemy}: {verb} – a támadó ({attacker}) nem talált']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Char.outOfParalysis': {
    from: ['remixed', 'Char_OutParalysis'],
    edits: [
      ['A fájdalom kizökkentette %s-t a bénulásból', 'A fájdalom kirántotta a bénulásból: {name}'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Char.hit': {
    from: ['remixed', 'Char_Hit_0'],
    edits: [['%1$s eltalálta %2$s-t', '{attacker} eltalálta a célpontját: {defender}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Char.kill': {
    from: ['shattered', 'actors.char.kill'],
    edits: [['Egy %s végzett veled...', '{name} végzett veled...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Char.defeat': {
    from: ['remixed', 'Char_Defeat_0'],
    edits: [['%1$s legyőzte %2$s-t.', '{attacker} legyőzte az ellenfelét: {defender}.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Char.dodged': {
    from: ['shattered', 'actors.char.def_verb'],
    edits: [['elhajolt', 'kitért']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Char.poisoned': ['shattered', 'actors.buffs.poison.name'],
  'Char.amok': ['shattered', 'actors.buffs.amok.name'],
  'Char.slowed': ['shattered', 'actors.buffs.slow.name'],
  'Char.mind': {
    from: ['remixed', 'Char_StaMind'],
    edits: [['elme', 'belső']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Char.vision': {
    from: ['remixed', 'Char_StaVision'],
    edits: [['látomás', 'látás']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Char.paralysed': ['shattered', 'actors.buffs.paralysis.name'],
  'Char.frightened': {
    from: ['remixed', 'Char_StaFrightened'],
    edits: [['megilyesztve', 'megrémült']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Char.rooted': ['shattered', 'actors.buffs.roots.name'],
  'Char.crippled': ['shattered', 'actors.buffs.cripple.name'],
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': ['remixed', 'Char_StaDizzy'],
  'Char.invisible': ['shattered', 'actors.buffs.invisibility.name'],
} satisfies TranslationSources<typeof en>;
