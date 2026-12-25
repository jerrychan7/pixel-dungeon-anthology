// 给搜索引擎看的文字：每个 wiki 页面的标题和描述，中文和英文。新写的。
// 页面的 <head> 只从这张表取文字。键按页面名列全：加了页面没有写它的标题和描述时编译不过。
// 标题和描述的长度、是否重复这些规则由打包时的检查查最后的 HTML，见 docs/architecture/wiki-seo.md。
// 除 home.title 和 directory.title 以外，页面上的标题还要在后面接网站名（home 是本页自己，
// 接 common['page.home']；directory 接 anthology.short），这里不写。
// {version} 是移植的原版版本号，{n} 是这一页在锚点表里的条目数（food 页是种子的个数）。

export const en = {
  // 网站名（面包屑的第一项、目录页标题的结尾）和预览图的说明。
  anthology: {
    // 网站名（面包屑的第一项、目录页标题的结尾）和预览图的说明。
    full: 'Pixel Dungeon Anthology: Web Edition',
    short: 'Pixel Dungeon Anthology',
  },
  image: {
    alt: 'Heroes, monsters and items from Pixel Dungeon',
  },
  directory: {
    title: 'Wikis',
    description:
      'Wikis for the games in Pixel Dungeon Anthology, each covering the items, monsters, floors and rules of one game.',
  },
  home: {
    title: 'Pixel Dungeon Wiki: items, monsters and rules of version {version}',
    description:
      'A guide to the original Pixel Dungeon {version}: items, monsters, floors, status effects and tactics, with numbers taken from the game code.',
  },
  'interface/screen': {
    title: 'The dungeon screen: every icon and button',
    description:
      'What every bar, icon, map mark and floating number on the Pixel Dungeon screen means and what tapping it does, with a labelled picture.',
  },
  'interface/controls': {
    title: 'Controls: touch, mouse and keyboard',
    description:
      'How to play Pixel Dungeon in the browser by touch, mouse or keyboard: what a tap does, resting, throwing, zapping, panning and zooming.',
  },
  'interface/windows': {
    title: 'Windows and menus: the backpack and every window',
    description:
      'What the numbers and colours in the Pixel Dungeon backpack mean, and what the item, hero, Catalogus, journal and settings windows hold.',
  },
  heroes: {
    title: 'Heroes: classes, subclasses and armor abilities',
    description:
      'Starting gear, class traits and armor abilities of the Warrior, Mage, Rogue and Huntress, their two subclasses each, and the Tome of Mastery.',
  },
  weapons: {
    title: 'Weapons: damage, strength and accuracy',
    description:
      'Damage, strength needed, speed and accuracy of all {n} Pixel Dungeon weapons, with one table for melee and one for thrown, and where to find them.',
  },
  armor: {
    title: 'Armor: damage reduction, strength and upgrades',
    description:
      'How much damage each of the {n} armors in Pixel Dungeon absorbs, the strength it needs, how upgrades change it and where to find it.',
  },
  potions: {
    title: 'Potions: effects, prices and how common they are',
    description:
      'What each of the {n} Pixel Dungeon potions does when drunk or thrown, its price, how common it is and on which floors it can be found.',
  },
  scrolls: {
    title: 'Scrolls: effects, prices and how common they are',
    description:
      'What each of the {n} Pixel Dungeon scrolls does, its price, how common it is, and how many Scrolls of Upgrade each region holds.',
  },
  wands: {
    title: 'Wands: damage and effects at each level',
    description:
      'Damage, duration and recharge of all {n} Pixel Dungeon wands at each upgrade level, how their bolts travel and where to find them.',
  },
  rings: {
    title: 'Rings: bonuses at each upgrade level',
    description:
      'The bonus each of the {n} Pixel Dungeon rings gives at every upgrade level, whether two of a kind add up, and where to find them.',
  },
  food: {
    title: 'Food and seeds: hunger, healing and plants',
    description:
      'How filling each food in Pixel Dungeon is and its side effects, what the plants from the {n} seeds do, and where to find them.',
  },
  'other-items': {
    title: 'Other items: keys, bags and quest items',
    description:
      'What keys, bags, quest items, bombs, dewdrops and torches do in Pixel Dungeon, which survive an Ankh, which cannot be sold and where they come from.',
  },
  monsters: {
    title: 'Monsters: health, damage, hit chance and loot',
    description:
      'Health, damage, hit chance, armor and floors of all {n} ordinary Pixel Dungeon monsters, with their loot, resistances and special attacks.',
  },
  bosses: {
    title: 'Bosses: numbers, attacks and loot',
    description:
      'Health, damage, attacks, immunities and loot of every boss in the original Pixel Dungeon. Contains spoilers; the page asks before showing them.',
  },
  characters: {
    title: 'Characters: quests, rewards and shopkeepers',
    description:
      'Where the four quest givers of Pixel Dungeon appear, what they ask for and what they give, plus shopkeepers, the Rat King, bees and mirror images.',
  },
  effects: {
    title: 'Status effects: causes and how long they last',
    description:
      'What poison, burning, paralysis, invisibility and the other Pixel Dungeon effects do, what causes them, how long they last and what ends them.',
  },
  enchantments: {
    title: 'Enchantments and glyphs: chances and effects',
    description:
      'What every weapon enchantment and armor glyph in Pixel Dungeon does, its chance to take effect at each level and how common it is.',
  },
  floors: {
    title: 'Floors: monsters, traps and items on each floor',
    description:
      'Monsters, traps, shop goods and items on every floor of Pixel Dungeon, how often new monsters arrive and what changes at night.',
  },
  rooms: {
    title: 'Rooms: what each special room holds',
    description:
      'On which floors the shops, libraries, treasuries, crypts, magic wells and other special rooms of Pixel Dungeon appear, and what is inside.',
  },
  badges: {
    title: 'Badges: how to earn every badge',
    description:
      'How to earn every badge of the original Pixel Dungeon, listed by group, and what badges unlock. Contains spoilers; the page asks before showing them.',
  },
  challenges: {
    title: 'Challenges and score: every rule change',
    description:
      'What each Pixel Dungeon challenge changes, which badges it rules out and how the score is counted. Contains spoilers; the page asks before showing them.',
  },
  'mechanics/combat': {
    title: 'Hitting and damage: hit chance and armor',
    description:
      'How Pixel Dungeon decides whether an attack hits, how damage and armor are rolled, and what surprise attacks and missing strength change.',
  },
  'mechanics/hunger': {
    title: 'Hunger: when you get hungry and starve',
    description:
      'How fast hunger grows in Pixel Dungeon, when you get hungry and start losing health, how far each food goes and what differs for the Rogue.',
  },
  'mechanics/levelling': {
    title: 'Levelling up: experience, upgrades and durability',
    description:
      'Experience needed for each Pixel Dungeon level and what a level gives, plus how upgrading items, durability and curses work.',
  },
  'mechanics/identification': {
    title: 'Identification: potions, scrolls and equipment',
    description:
      'How to identify potions, scrolls, wands, rings, weapons and armor in Pixel Dungeon, what found items can be and how curses come off.',
  },
  'tactics/start': {
    title: 'Tactics: the first floors and how to survive them',
    description:
      'How to survive the first floors of Pixel Dungeon: surprise attacks, searching, resting and testing unknown potions, each tip with its rule.',
  },
  'tactics/regions': {
    title: 'Tactics: the five regions, dangers and quests',
    description:
      'The dangers and quests of the five Pixel Dungeon regions and how to prepare, each tip with its rule. Contains spoilers; the page asks before showing them.',
  },
  'tactics/bosses': {
    title: 'Tactics: bosses and how to fight them',
    description:
      'How each Pixel Dungeon boss acts, how to fight it and which effects work on it, each tip with its rule. Contains spoilers; the page asks before showing them.',
  },
  'tactics/classes': {
    title: 'Tactics: classes and how to play them',
    description:
      'How to play the Warrior, Mage, Rogue and Huntress in Pixel Dungeon: strengths, openings and subclasses, each tip with its rule.',
  },
  // 示例页只在本地预览里生成。
  example: {
    // 示例页只在本地预览里生成。
    title: 'Example: the parts a page can use',
    description:
      'A page that only exists in the local preview and shows the parts a wiki page can be built from.',
  },
} as const;
