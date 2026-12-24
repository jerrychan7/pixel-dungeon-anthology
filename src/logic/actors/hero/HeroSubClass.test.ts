// 覆盖：[HeroSubClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#NONE,GLADIATOR,BERSERKER,WARLOCK,BATTLEMAGE,ASSASSIN,FREERUNNER,SNIPER,WARDEN,title,desc)。
// 存取的测试在 src/ui/statistics-subclass-bundle.test.ts，要用到平台服务的存档容器。
// 1.9.2a 的改动见 [HeroSubClass.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#BERSERKER)。

import { expect, test } from 'vitest';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';

// 每行是名字、标题、说明，按原版的声明次序排列。
const SUB_CLASSES = [
  ['NONE', null, null],
  [
    'GLADIATOR',
    'gladiator',
    'A successful attack with a melee weapon allows the _Gladiator_ to start a combo, in which every next successful hit inflicts more damage.',
  ],
  [
    'BERSERKER',
    'berserker',
    'The more enemies surround the _Berserker_, the faster he performs his attacks. When severely wounded, the _Berserker_ enters a state of wild fury significantly increasing his damage output.',
  ],
  [
    'WARLOCK',
    'warlock',
    'After killing an enemy the _Warlock_ consumes its soul. It heals his wounds and satisfies his hunger.',
  ],
  [
    'BATTLEMAGE',
    'battlemage',
    'When fighting with a wand in his hands, the _Battlemage_ inflicts additional damage depending on the current number of charges. Every successful hit restores 1 charge to this wand.',
  ],
  [
    'ASSASSIN',
    'assassin',
    'When performing a surprise attack, the _Assassin_ inflicts additional damage to his target.',
  ],
  [
    'FREERUNNER',
    'freerunner',
    'The _Freerunner_ can move almost twice faster, than most of the monsters. When he is running, the Freerunner is much harder to hit. For that he must be unencumbered and not starving.',
  ],
  [
    'SNIPER',
    'sniper',
    "_Snipers_ are able to detect weak points in an enemy's armor, effectively ignoring it when using a missile weapon.",
  ],
  [
    'WARDEN',
    'warden',
    'Having a strong connection with forces of nature gives _Wardens_ an ability to gather dewdrops and seeds from plants. Also trampling a high grass grants them a temporary armor buff.',
  ],
] as const;

test('values 按原版的声明次序列出全部子职业', () => {
  expect(HeroSubClass.values).toEqual(SUB_CLASSES.map(([name]) => name));
});

test.each(SUB_CLASSES)('%s 的值、标题和说明与原版一致', (name, title, desc) => {
  expect(HeroSubClass[name]).toBe(name);
  expect(HeroSubClass.title(name)).toBe(title);
  expect(HeroSubClass.desc(name)).toBe(desc);
});

test('排除了 NONE 以后，标题和说明的类型是 string', () => {
  const chosen: string = HeroSubClass.title(HeroSubClass.WARDEN);
  const description: string = HeroSubClass.desc(HeroSubClass.WARDEN);
  expect(`${chosen}: ${description}`).toContain('warden: ');
});
