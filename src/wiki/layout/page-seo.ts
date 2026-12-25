// 给搜索引擎看的文字：每个 wiki 页面的标题和描述，中文和英文。新写的。
//
// 页面的 <head> 只从这张表取文字。键按页面名列全：加了页面没有写它的标题和描述时编译不过。
// 标题和描述的长度、是否重复这些规则由打包时的检查查最后的 HTML，见 docs/architecture/wiki-seo.md。
//
// 除 home.title 和 directory.title 以外，页面上的标题还要在后面接网站名（home 是本页自己，
// 接 common['page.home']；directory 接 anthology.short），这里不写。
// {version} 是移植的原版版本号，{n} 是这一页在锚点表里的条目数（food 页是种子的个数）。

import { GAME_INFO } from '@content/game-info';
import type { LanguageCode } from '@shared/languages';
import { ANCHORS } from '../core/anchors';
import { type DraftEntry, draftText } from '../core/draft-format';
import type { PageId } from '../core/pages';

/** 表里的页面名：首页写作 home，wiki/ 下列出各个 wiki 的小页面写作 directory。 */
export type SeoPage = 'home' | 'directory' | Exclude<PageId, ''>;

const label = (en: string, zh: string): DraftEntry => ({ en, 'zh-Hans': zh });

export const pageSeo = {
  // 网站名（面包屑的第一项、目录页标题的结尾）和预览图的说明。
  'anthology.full': label('Pixel Dungeon Anthology: Web Edition', '像素地牢合集·网页版'),
  'anthology.short': label('Pixel Dungeon Anthology', '像素地牢合集'),
  'image.alt': label(
    'Heroes, monsters and items from Pixel Dungeon',
    '《像素地牢》里的英雄、怪物和物品',
  ),
  'directory.title': label('Wikis', 'Wiki 列表'),
  'directory.description': label(
    'Wikis for the games in Pixel Dungeon Anthology, each covering the items, monsters, floors and rules of one game.',
    '像素地牢合集·网页版里各个游戏的 Wiki，每个 Wiki 讲一个游戏的物品、怪物、楼层和规则，名字和数值取自游戏代码。',
  ),
  'home.title': label(
    'Pixel Dungeon Wiki: items, monsters and rules of version {version}',
    '像素地牢 Wiki：原版 {version} 的物品、怪物和规则',
  ),
  'home.description': label(
    'A guide to the original Pixel Dungeon {version}: items, monsters, floors, status effects and tactics, with numbers taken from the game code.',
    '《像素地牢》原版 {version} 的中文资料：物品、怪物、楼层、房间、状态和打法。名字和数值直接取自这款网页版游戏的代码。',
  ),
  'interface/screen.title': label(
    'The dungeon screen: every icon and button',
    '地牢画面：每个图标和按钮是什么',
  ),
  'interface/screen.description': label(
    'What every bar, icon, map mark and floating number on the Pixel Dungeon screen means and what tapping it does, with a labelled picture.',
    '《像素地牢》地牢画面上的状态栏、工具栏、图标、地图标记和飘字各是什么，点了会怎样，配有标注的截图。',
  ),
  'interface/controls.title': label(
    'Controls: touch, mouse and keyboard',
    '操作：触摸、鼠标和键盘怎样用',
  ),
  'interface/controls.description': label(
    'How to play Pixel Dungeon in the browser by touch, mouse or keyboard: what a tap does, resting, throwing, zapping, panning and zooming.',
    '《像素地牢》网页版用触摸、鼠标和键盘怎样操作：点一格会做什么，怎样休息、扔东西、用法杖、拖动和缩放。',
  ),
  'interface/windows.title': label(
    'Windows and menus: the backpack and every window',
    '窗口和菜单：背包数字和各个窗口',
  ),
  'interface/windows.description': label(
    'What the numbers and colours in the Pixel Dungeon backpack mean, and what the item, hero, Catalogus, journal and settings windows hold.',
    '《像素地牢》背包格上的数字和颜色是什么意思，物品、英雄、图鉴、日志、设置等窗口和菜单里各有什么。',
  ),
  'heroes.title': label(
    'Heroes: classes, subclasses and armor abilities',
    '英雄：四个职业、专精和护甲技能',
  ),
  'heroes.description': label(
    'Starting gear, class traits and armor abilities of the Warrior, Mage, Rogue and Huntress, their two subclasses each, and the Tome of Mastery.',
    '战士、法师、盗贼和女猎手的开局装备、职业特性和护甲技能，每个职业的两种专精，以及精通之书从哪里来。',
  ),
  'weapons.title': label('Weapons: damage, strength and accuracy', '武器：伤害、力量需求和命中'),
  'weapons.description': label(
    'Damage, strength needed, speed and accuracy of all {n} Pixel Dungeon weapons, with one table for melee and one for thrown, and where to find them.',
    '全部 {n} 种武器的伤害、力量需求、攻击速度和命中，近战和投掷各有一张总表，附各强化等级的数值和获得方式。',
  ),
  'armor.title': label(
    'Armor: damage reduction, strength and upgrades',
    '护甲：减伤、力量需求和强化',
  ),
  'armor.description': label(
    'How much damage each of the {n} armors in Pixel Dungeon absorbs, the strength it needs, how upgrades change it and where to find it.',
    '全部 {n} 种护甲每次减掉多少伤害、需要多少力量，强化以后怎样变化，力量不够时会怎样，以及获得方式。',
  ),
  'potions.title': label(
    'Potions: effects, prices and how common they are',
    '药剂：效果、价格和出现几率',
  ),
  'potions.description': label(
    'What each of the {n} Pixel Dungeon potions does when drunk or thrown, its price, how common it is and on which floors it can be found.',
    '全部 {n} 种药剂喝下和扔出去的效果、卖价和买价、随机生成时的占比，以及在哪些楼层和房间能捡到。',
  ),
  'scrolls.title': label(
    'Scrolls: effects, prices and how common they are',
    '卷轴：效果、价格和出现几率',
  ),
  'scrolls.description': label(
    'What each of the {n} Pixel Dungeon scrolls does, its price, how common it is, and how many Scrolls of Upgrade each region holds.',
    '全部 {n} 种卷轴读了以后的效果、卖价和买价、随机生成时的占比，以及升级卷轴在各个区域一共有几张。',
  ),
  'wands.title': label('Wands: damage and effects at each level', '法杖：各强化等级的伤害和效果'),
  'wands.description': label(
    'Damage, duration and recharge of all {n} Pixel Dungeon wands at each upgrade level, how their bolts travel and where to find them.',
    '全部 {n} 种法杖在各强化等级的伤害、持续时间和充能，飞弹怎样飞、会被什么挡住，以及获得方式。',
  ),
  'rings.title': label('Rings: bonuses at each upgrade level', '戒指：各强化等级的加成'),
  'rings.description': label(
    'The bonus each of the {n} Pixel Dungeon rings gives at every upgrade level, whether two of a kind add up, and where to find them.',
    '全部 {n} 种戒指在各强化等级给多少加成，戴两枚同样的戒指叠不叠加，有哪几种例外，以及获得方式。',
  ),
  'food.title': label(
    'Food and seeds: hunger, healing and plants',
    '食物和种子：饱食、回复和植物效果',
  ),
  'food.description': label(
    'How filling each food in Pixel Dungeon is and its side effects, what the plants from the {n} seeds do, and where to find them.',
    '口粮、馅饼和各种肉填多少饱食、有什么副作用，{n} 种种子长出的植物有什么效果，以及在哪里能得到。',
  ),
  'other-items.title': label(
    'Other items: keys, bags and quest items',
    '其他物品：钥匙、袋子和任务物品',
  ),
  'other-items.description': label(
    'What keys, bags, quest items, bombs, dewdrops and torches do in Pixel Dungeon, which survive an Ankh, which cannot be sold and where they come from.',
    '钥匙、袋子、任务物品、炸弹、露珠、火把等物品有什么用，哪些复活后还在、哪些不能卖，以及从哪里来。',
  ),
  'monsters.title': label(
    'Monsters: health, damage, hit chance and loot',
    '普通怪物：生命、伤害、命中和掉落',
  ),
  'monsters.description': label(
    'Health, damage, hit chance, armor and floors of all {n} ordinary Pixel Dungeon monsters, with their loot, resistances and special attacks.',
    '全部 {n} 种普通怪物的生命、伤害、命中率、护甲和出现楼层，附掉落、抗性、免疫和特殊攻击，开头有一张总表。',
  ),
  'bosses.title': label('Bosses: numbers, attacks and loot', '首领：数值、攻击方式和掉落'),
  'bosses.description': label(
    'Health, damage, attacks, immunities and loot of every boss in the original Pixel Dungeon. Contains spoilers; the page asks before showing them.',
    '《像素地牢》原版每个首领的生命、伤害、攻击方式、免疫和掉落。本页含剧透，打开后先看到提示。',
  ),
  'characters.title': label(
    'Characters: quests, rewards and shopkeepers',
    '角色：任务、奖励和店主',
  ),
  'characters.description': label(
    'Where the four quest givers of Pixel Dungeon appear, what they ask for and what they give, plus shopkeepers, the Rat King, bees and mirror images.',
    '地牢里给任务的四个角色在哪几层出现、要你做什么、给什么奖励，以及店主、鼠王、金色蜜蜂和镜像的规则。',
  ),
  'effects.title': label(
    'Status effects: causes and how long they last',
    '状态：由什么造成、持续多久',
  ),
  'effects.description': label(
    'What poison, burning, paralysis, invisibility and the other Pixel Dungeon effects do, what causes them, how long they last and what ends them.',
    '中毒、燃烧、麻痹、隐形等状态有什么效果，由哪些怪物、物品和陷阱造成，各持续多少回合，怎样提前解除。',
  ),
  'enchantments.title': label(
    'Enchantments and glyphs: chances and effects',
    '附魔和刻印：发动几率和效果',
  ),
  'enchantments.description': label(
    'What every weapon enchantment and armor glyph in Pixel Dungeon does, its chance to take effect at each level and how common it is.',
    '武器附魔和护甲刻印各有什么效果，在各强化等级有多大几率发动，随机出现时各占多少，负等级怎样算。',
  ),
  'floors.title': label(
    'Floors: monsters, traps and items on each floor',
    '楼层：每层的怪物、陷阱和物品',
  ),
  'floors.description': label(
    'Monsters, traps, shop goods and items on every floor of Pixel Dungeon, how often new monsters arrive and what changes at night.',
    '《像素地牢》五个区域每一层的怪物和数量、陷阱、商店货物和能捡到的东西，以及怪物多久补充、夜里有什么不同。',
  ),
  'rooms.title': label('Rooms: what each special room holds', '房间：特殊房间里有什么'),
  'rooms.description': label(
    'On which floors the shops, libraries, treasuries, crypts, magic wells and other special rooms of Pixel Dungeon appear, and what is inside.',
    '商店、图书馆、宝库、墓室、魔法井等特殊房间在哪些楼层出现，有多大机会遇到，里面有什么，怎样进去。',
  ),
  'badges.title': label('Badges: how to earn every badge', '徽章：全部徽章怎样获得'),
  'badges.description': label(
    'How to earn every badge of the original Pixel Dungeon, listed by group, and what badges unlock. Contains spoilers; the page asks before showing them.',
    '《像素地牢》原版全部徽章的获得条件，按类别列出，附徽章会解锁什么。本页含剧透，打开后先看到提示。',
  ),
  'challenges.title': label(
    'Challenges and score: every rule change',
    '挑战与得分：每项挑战和计分办法',
  ),
  'challenges.description': label(
    'What each Pixel Dungeon challenge changes, which badges it rules out and how the score is counted. Contains spoilers; the page asks before showing them.',
    '《像素地牢》每项挑战改了哪些规则、会让哪些徽章得不到，以及排行榜的得分怎样算。本页含剧透，打开后先看到提示。',
  ),
  'mechanics/combat.title': label(
    'Hitting and damage: hit chance and armor',
    '命中与伤害：命中率和减伤怎样算',
  ),
  'mechanics/combat.description': label(
    'How Pixel Dungeon decides whether an attack hits, how damage and armor are rolled, and what surprise attacks and missing strength change.',
    '《像素地牢》怎样决定打没打中，伤害怎样算、怎样被护甲减掉，偷袭、力量不够和攻击快慢各有什么影响。',
  ),
  'mechanics/hunger.title': label(
    'Hunger: when you get hungry and starve',
    '饥饿：多久会饿、挨饿掉多少生命',
  ),
  'mechanics/hunger.description': label(
    'How fast hunger grows in Pixel Dungeon, when you get hungry and start losing health, how far each food goes and what differs for the Rogue.',
    '《像素地牢》的饥饿值多久涨一次，多久开始饿、多久开始掉生命，各种食物能顶多久，盗贼有什么不同。',
  ),
  'mechanics/levelling.title': label(
    'Levelling up: experience, upgrades and durability',
    '升级：经验、强化物品和耐久',
  ),
  'mechanics/levelling.description': label(
    'Experience needed for each Pixel Dungeon level and what a level gives, plus how upgrading items, durability and curses work.',
    '《像素地牢》升到下一级要多少经验、每级加多少属性，怪物给多少经验，物品强化、耐久和诅咒怎样算。',
  ),
  'mechanics/identification.title': label(
    'Identification: potions, scrolls and equipment',
    '鉴定：怎样认出药剂、卷轴和装备',
  ),
  'mechanics/identification.description': label(
    'How to identify potions, scrolls, wands, rings, weapons and armor in Pixel Dungeon, what found items can be and how curses come off.',
    '《像素地牢》每局打乱药剂、卷轴、法杖和戒指的外观，怎样认出它们，装备多久知道等级，诅咒怎样解除。',
  ),
  'tactics/start.title': label(
    'Tactics: the first floors and how to survive them',
    '打法：开头几层怎样活下来',
  ),
  'tactics/start.description': label(
    'How to survive the first floors of Pixel Dungeon: surprise attacks, searching, resting and testing unknown potions, each tip with its rule.',
    '《像素地牢》开头几层怎样偷袭、搜索、休息，怎样试不认识的药剂和卷轴，每条建议都写明依据的游戏规则。',
  ),
  'tactics/regions.title': label(
    'Tactics: the five regions, dangers and quests',
    '打法：五个区域的危险和任务',
  ),
  'tactics/regions.description': label(
    'The dangers and quests of the five Pixel Dungeon regions and how to prepare, each tip with its rule. Contains spoilers; the page asks before showing them.',
    '《像素地牢》五个区域各有哪些危险和任务、该做什么准备，每条建议都写明依据的规则。本页含剧透，打开后先看到提示。',
  ),
  'tactics/bosses.title': label(
    'Tactics: bosses and how to fight them',
    '打法：首领怎样行动、怎样应付',
  ),
  'tactics/bosses.description': label(
    'How each Pixel Dungeon boss acts, how to fight it and which effects work on it, each tip with its rule. Contains spoilers; the page asks before showing them.',
    '《像素地牢》每个首领怎样行动、怎样应付、哪些状态对它有效，每条建议都写明依据的规则。本页含剧透，打开后先看到提示。',
  ),
  'tactics/classes.title': label('Tactics: classes and how to play them', '打法：职业的长处和用法'),
  'tactics/classes.description': label(
    'How to play the Warrior, Mage, Rogue and Huntress in Pixel Dungeon: strengths, openings and subclasses, each tip with its rule.',
    '《像素地牢》战士、法师、盗贼和女猎手各有什么长处、开局怎样打、专精选哪个，每条建议都写明依据的游戏规则。',
  ),
  // 示例页只在本地预览里生成。
  'example.title': label('Example: the parts a page can use', '示例：页面能用的各种部分'),
  'example.description': label(
    'A page that only exists in the local preview and shows the parts a wiki page can be built from.',
    '只在本地预览里生成的页面，用来展示 wiki 页面能用的各种部分，不会发布到网站上。',
  ),
} satisfies Readonly<
  Record<
    `${SeoPage}.${'title' | 'description'}` | 'anthology.full' | 'anthology.short' | 'image.alt',
    DraftEntry
  >
>;

/** {n} 数的是哪些条目：这一页的全部条目；food 页只数种子。 */
function count(page: string): number {
  return Object.entries(ANCHORS).filter(
    ([id, [owner]]) => owner === page && (page !== 'food' || id.startsWith('plants.')),
  ).length;
}

export type SeoKey = keyof typeof pageSeo;

export function isSeoKey(key: string): key is SeoKey {
  return Object.hasOwn(pageSeo, key);
}

/** 表里的一项在这种语言里的文字，占位符已经填好。 */
export function seoText(key: SeoKey, language: LanguageCode): string {
  const page = key.slice(0, key.lastIndexOf('.'));
  return draftText(pageSeo[key], language)
    .replaceAll('{version}', GAME_INFO.originalVersion)
    .replaceAll('{n}', () => String(count(page)));
}
