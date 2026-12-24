// 首领和角色的规则文件里每处随机数、伤害和状态，取到了哪个字段，或者为什么不取。

import type { SiteTable } from '../core/scan';

export const sites: SiteTable = {
  'actors/mobs/DM300.ts': {
    'DM300.damageRoll: Random.NormalIntRange(18, 24)': { read: 'damage' },
    'DM300.move: Random.Int(1, this.HT - this.HP)': { read: 'repair' },
    'DM300.move: Random.Int(cells.length)': { read: 'rockChance' },
    'DM300.move: Buff.prolong(ch, Paralysis, 2)': { read: 'rockTurns' },
  },
  'actors/mobs/Goo.ts': {
    'Goo.damageRoll: Random.NormalIntRange(5, 30)': { read: 'pumpedDamage' },
    'Goo.damageRoll: Random.NormalIntRange(2, 12)': { read: 'damage' },
    'Goo.attackProc: Random.Int(3)': { read: 'ooze' },
    'Goo.attackProc: Buff.affect(enemy, Ooze)': { read: 'ooze' },
    'Goo.doAttack: Random.Int(3)': { read: 'pumpChance' },
  },
  'actors/mobs/King.ts': {
    'Undead.damageRoll: Random.NormalIntRange(12, 16)': { read: 'damage' },
    'Undead.attackProc: Random.Int(MAX_ARMY_SIZE)': { read: 'paralysis' },
    'Undead.attackProc: Buff.prolong(enemy, Paralysis, 1)': { read: 'paralysis' },
    'Undead.damage: super.damage(dmg, src)': { skip: '照常受伤，清掉毒气的规则写在草稿里' },
    'King.damageRoll: Random.NormalIntRange(20, 38)': { read: 'damage' },
  },
  'actors/mobs/npcs/Bee.ts': {
    'Bee.spawn: this.HT = (3 + level) * 5': { read: 'health' },
    'Bee.spawn: this.defenseSkillValue = 9 + level': {
      skip: '命中和闪避值要对照固定的对手才能换算，蜜蜂打的和挨打的都不固定，不列',
    },
    'Bee.damageRoll: Random.NormalIntRange(Math.trunc(this.HT / 10), Math.trunc(this.HT / 4))': {
      read: 'damage',
    },
    'Bee.chooseEnemy: Random.elementOfCollection(enemies)': { skip: '在看得见的敌人里随便挑一个' },
  },
  'actors/mobs/npcs/Blacksmith.ts': {
    'BlacksmithQuest.spawn: Random.Int(15 - Dungeon.depth)': { read: 'floors' },
    'BlacksmithQuest.spawn: Random.Int(2)': { read: 'questChance' },
  },
  'actors/mobs/npcs/Ghost.ts': {
    'GhostQuest.spawn: Random.Int(5 - Dungeon.depth)': { read: 'floors' },
    'GhostQuest.spawn: Random.Int(3)': { read: 'questChance' },
    'GhostQuest.processSewersKill: Random.Int(GhostQuest.left2kill)': { read: 'roseFirstChance' },
  },
  'actors/mobs/npcs/Imp.ts': {
    'ImpQuest.spawn: Random.Int(20 - Dungeon.depth)': { read: 'floors' },
    'ImpQuest.spawn: Random.Int(2)': { read: 'questChance' },
  },
  'actors/mobs/npcs/MirrorImage.ts': {
    'MirrorImage.chooseEnemy: Random.elementOfCollection(enemies)': {
      skip: '在看得见的敌人里随便挑一个',
    },
  },
  'actors/mobs/npcs/NPC.ts': {
    'NPC.throwItem: Random.Int(8)': { skip: '把脚下的物品挪到旁边哪一格' },
  },
  'actors/mobs/npcs/Wandmaker.ts': {
    'WandmakerQuest.spawn: Random.Int(10 - Dungeon.depth)': { read: 'floors' },
    'randomType: Random.Int(3)': { read: 'questChance' },
    'randomType: Random.Int(2)': { read: 'types' },
    'randomWand: Random.Int(kinds.length)': { read: 'battle' },
    'dustQuest: QuestHandler: Random.element(candidates)': { skip: '任务物品放在哪一堆遗骸' },
    'fishQuest: QuestHandler: Random.Int(LevelGrid.LENGTH)': { skip: '任务物品放在哪一格水里' },
  },
  'actors/mobs/Tengu.ts': {
    'Tengu.damageRoll: Random.NormalIntRange(8, 15)': { read: 'damage' },
    'Tengu.jump: Random.Int(LevelGrid.LENGTH)': { skip: '陷阱放在哪一格' },
    'Tengu.jump: Random.Int(LevelGrid.LENGTH) #2': { skip: '瞬移到哪一格' },
  },
  'actors/mobs/Yog.ts': {
    'RottingFist.damageRoll: Random.NormalIntRange(24, 36)': { read: 'damage' },
    'RottingFist.attackProc: Random.Int(3)': { read: 'ooze' },
    'RottingFist.attackProc: Buff.affect(enemy, Ooze)': { read: 'ooze' },
    'BurningFist.damageRoll: Random.NormalIntRange(20, 32)': { read: 'damage' },
    'BurningFist.attack: enemy.damage(dmg, this)': { read: 'damage' },
    'Larva.damageRoll: Random.NormalIntRange(15, 20)': { read: 'damage' },
    'Yog.spawnFists: Random.Int(8)': { skip: '拳头出现在身边哪一格' },
    'Yog.spawnFists: Random.Int(8) #2': { skip: '同上' },
    'Yog.damage: super.damage(shared, src)': { read: 'damageShare' },
    'Yog.defenseProc: Random.elementOfCollection(spawnPoints)': { read: 'larvaChance' },
  },
};
