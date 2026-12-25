// 楼层页上「新怪物与夜晚」一节的句子。

import type { Draft } from '../core/draft-format';

export const respawnDraft = {
  respawnTitle: { en: 'New monsters and night', 'zh-Hans': '新怪物与夜晚' },
  respawn: {
    en: 'Every {day} turns the dungeon checks the floor: if it has fewer monsters than its limit, one more appears in an ordinary room, out of your sight, and wanders. The limit is picked anew at each check from the same range as the floor’s monster count. Monsters in special rooms and characters count toward it.',
    'zh-Hans':
      '地牢每 {day} 回合看一次这一层：怪物不到上限，就在某个普通房间里、视野之外补一只，四处游荡。上限每次重新随机，范围和这一层的“怪物数”相同。特殊房间里的怪物和人物也占名额。',
    rules: {
      files: ['logic/levels/Level.ts', 'logic/levels/RegularLevel.ts'],
      digest: '0f7cf4b42a24',
    },
  },
  respawnNone: {
    en: 'No new monsters appear on floors {floors}.',
    'zh-Hans': '第 {floors} 层不补新怪物。',
    rules: {
      files: [
        'logic/levels/Level.ts',
        'logic/levels/LastShopLevel.ts',
        'logic/levels/SewerBossLevel.ts',
        'logic/levels/PrisonBossLevel.ts',
        'logic/levels/CavesBossLevel.ts',
        'logic/levels/CityBossLevel.ts',
        'logic/levels/HallsBossLevel.ts',
        'logic/levels/LastLevel.ts',
      ],
      digest: '32a6f7d9b797',
    },
  },
  night: {
    en: 'Whether it is night is decided each time you enter a floor, continuing a saved game included: it is night when your device’s clock is before {hour} in the morning, and stays so while you are on that floor. At night the check comes every {night} turns, you are warned on entering a floor without a boss, kills also count toward one of the badges, and the surface you return to is shown at night.',
    'zh-Hans':
      '每次进入一层（读档继续也算）时决定是不是夜里：设备时间不到 {hour} 点就算，留在这一层期间不变。夜里改成每 {night} 回合看一次；进入没有首领的层会提醒夜间更危险；打倒敌人还会算进一个徽章；离开地牢时看到的地面是夜景。',
    rules: {
      files: [
        'logic/DungeonSetup.ts',
        'logic/LevelChange.ts',
        'logic/levels/Level.ts',
        'logic/actors/mobs/Mob.ts',
      ],
      digest: '5085af6d41a1',
    },
  },
  respawnAmulet: {
    en: 'Once you hold the {amulet}, the night interval applies at any hour, and new monsters head for where you are.',
    'zh-Hans': '拿到{amulet}以后，不分昼夜都按夜里的间隔补，补出来的怪朝你当时的位置过去。',
    rules: { files: ['logic/levels/Level.ts', 'logic/items/Amulet.ts'], digest: 'f1faeabc992c' },
  },
} satisfies Draft;
