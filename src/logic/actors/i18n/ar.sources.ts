// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Char.name': { own: '自译，未经母语者审校' },
  'Char.youMissed': { own: '自译，未经母语者审校' },
  'Char.smbMissed': { own: '自译，未经母语者审校' },
  'Char.outOfParalysis': {
    from: ['remixed', 'Char_OutParalysis'],
    edits: [['كسر الألم شلل %s', '{name}: زال الشلل بفعل الألم']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Char.hit': { own: '自译，未经母语者审校' },
  'Char.kill': {
    from: ['shattered', 'actors.char.kill'],
    edits: [['%s قتلك...', 'لقيت حتفك على يد {name}...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Char.defeat': { own: '自译，未经母语者审校' },
  'Char.dodged': {
    from: ['shattered', 'actors.char.def_verb'],
    edits: [['تفادي', 'تفادٍ']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Char.poisoned': {
    from: ['shattered', 'actors.buffs.poison.name'],
    edits: [['مسموم', 'تسمم']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Char.amok': {
    from: ['shattered', 'actors.buffs.amok.name'],
    edits: [['همج', 'هياج']],
    reason: '术语统一',
  },
  'Char.slowed': ['shattered', 'actors.buffs.slow.name'],
  'Char.mind': ['remixed', 'Char_StaMind'],
  'Char.vision': ['remixed', 'Char_StaVision'],
  'Char.paralysed': ['shattered', 'actors.buffs.paralysis.name'],
  'Char.frightened': {
    from: ['remixed', 'Char_StaFrightened'],
    edits: [['مرعوب', 'رعب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Char.rooted': {
    from: ['shattered', 'actors.buffs.roots.name'],
    edits: [['متجزر', 'تقيّد']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Char.crippled': {
    from: ['shattered', 'actors.buffs.cripple.name'],
    edits: [['شلل', 'عرج']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Char.bleeding': ['shattered', 'actors.buffs.bleeding.name'],
  'Char.dizzy': { own: '自译，未经母语者审校' },
  'Char.invisible': {
    from: ['shattered', 'actors.buffs.invisibility.name'],
    edits: [['غير مرئي', 'اختفاء']],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
