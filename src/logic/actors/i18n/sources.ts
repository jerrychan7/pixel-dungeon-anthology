// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Char.name': ['actors/Char', 'name'],
  'Char.youMissed': ['actors/Char', 'TXT_YOU_MISSED', 0, ['enemy', 'verb']],
  'Char.smbMissed': ['actors/Char', 'TXT_SMB_MISSED', 0, ['enemy', 'verb', 'attacker']],
  'Char.outOfParalysis': ['actors/Char', 'TXT_OUT_OF_PARALYSIS'],
  'Char.hit': ['actors/Char', 'TXT_HIT', 0, ['attacker', 'defender']],
  'Char.kill': ['actors/Char', 'TXT_KILL'],
  'Char.defeat': ['actors/Char', 'TXT_DEFEAT', 0, ['attacker', 'defender']],
  'Char.dodged': ['actors/Char', 'defenseVerb()'],
  'Char.poisoned': ['actors/Char', 'add()'],
  'Char.amok': ['actors/Char', 'add()', 1],
  'Char.slowed': ['actors/Char', 'add()', 2],
  'Char.mind': ['actors/Char', 'add()', 3],
  'Char.vision': ['actors/Char', 'add()', 4],
  'Char.paralysed': ['actors/Char', 'add()', 5],
  'Char.frightened': ['actors/Char', 'add()', 6],
  'Char.rooted': ['actors/Char', 'add()', 7],
  'Char.crippled': ['actors/Char', 'add()', 8],
  'Char.bleeding': ['actors/Char', 'add()', 9],
  'Char.dizzy': ['actors/Char', 'add()', 10],
  'Char.invisible': ['actors/Char', 'add()', 11],
} satisfies JavaSources<typeof en>;
