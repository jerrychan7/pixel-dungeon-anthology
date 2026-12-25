// 第一页（地牢画面）的句子，中文和英文。新写的。

import type { Draft } from '../core/draft-format';

export const screenDraft = {
  // 图的说明和小标题
  'screen.intro': {
    en: 'What each thing on the screen is, and what tapping it does.',
    'zh-Hans': '画面上的每样东西是什么，点了会怎样。',
  },
  'screen.alt': {
    en: 'The dungeon screen with numbered parts. The list below explains each number.',
    'zh-Hans': '标了编号的地牢画面，编号的说明在下面的列表里。',
  },
  'head.parts': { en: 'The parts of the screen', 'zh-Hans': '画面上的各个部分' },
  'head.more': { en: 'Shown only sometimes', 'zh-Hans': '有时才出现的' },
  'head.icons': { en: 'Find by icon', 'zh-Hans': '按图标找' },
  'head.marks': { en: 'Marks on the map', 'zh-Hans': '地图上的标记' },
  'head.numbers': { en: 'Colours of floating text', 'zh-Hans': '飘字的颜色' },
  'head.messageColors': { en: 'Colours of messages', 'zh-Hans': '消息的颜色' },
  'next.controls': { en: 'Next: {page}', 'zh-Hans': '下一页：{page}' },
  // 名字
  'name.hero': { en: 'Portrait', 'zh-Hans': '头像' },
  'name.compass': { en: 'Compass', 'zh-Hans': '指南针' },
  'name.level': { en: 'Level', 'zh-Hans': '等级' },
  'name.experience': { en: 'Experience bar', 'zh-Hans': '经验条' },
  'name.health': { en: 'Health bar', 'zh-Hans': '生命条' },
  'name.statusIcons': { en: 'Status icons', 'zh-Hans': '状态图标' },
  'name.depth': { en: 'Floor number', 'zh-Hans': '层数' },
  'name.keys': { en: 'Keys', 'zh-Hans': '钥匙' },
  'name.menu': { en: 'Menu', 'zh-Hans': '菜单' },
  'name.enemies': { en: 'Visible enemies', 'zh-Hans': '看得见的敌人' },
  'name.pickup': { en: 'Pick up', 'zh-Hans': '捡东西' },
  'name.resume': { en: 'Resume', 'zh-Hans': '继续行动' },
  'name.attack': { en: 'Attack', 'zh-Hans': '攻击' },
  'name.messages': { en: 'Messages', 'zh-Hans': '消息' },
  'name.wait': { en: 'Wait', 'zh-Hans': '等待' },
  'name.search': { en: 'Search', 'zh-Hans': '搜索' },
  'name.examine': { en: 'Examine', 'zh-Hans': '检视' },
  'name.backpack': { en: 'Backpack', 'zh-Hans': '背包' },
  'name.secondQuickslot': { en: 'Second quickslot', 'zh-Hans': '第二格快捷栏' },
  'name.quickslot': { en: 'Quickslot', 'zh-Hans': '快捷栏' },
  'name.busy': { en: 'Busy', 'zh-Hans': '正在忙' },
  'name.prompt': { en: 'Prompt bar', 'zh-Hans': '提示条' },
  'name.cancel': { en: 'Cancel', 'zh-Hans': '取消' },
  'name.gold': { en: 'Gold', 'zh-Hans': '金币' },
  'name.banners': { en: 'Banners and notices', 'zh-Hans': '横幅和提示' },
  'name.crosshair': { en: 'Crosshair', 'zh-Hans': '准星' },
  'name.asleep': { en: 'Asleep', 'zh-Hans': '睡着' },
  'name.alert': { en: 'Noticed you', 'zh-Hans': '发现了你' },
  'name.targetHealth': { en: 'Health bar over a head', 'zh-Hans': '头上的血条' },
  'name.searched': { en: 'Searched cell', 'zh-Hans': '搜过的格子' },
  'name.fog': { en: 'Dark and dimmed cells', 'zh-Hans': '黑的和变暗的格子' },
  'name.tab-backpack': { en: 'Backpack tab', 'zh-Hans': '背包标签' },
  'name.tab-seeds': { en: 'Seed pouch tab', 'zh-Hans': '种子包标签' },
  'name.tab-scrolls': { en: 'Scroll holder tab', 'zh-Hans': '卷轴筒标签' },
  'name.tab-wands': { en: 'Wand holster tab', 'zh-Hans': '法杖套标签' },
  'name.tab-keys': { en: 'Key ring tab', 'zh-Hans': '钥匙环标签' },
  'name.journal-depth': { en: 'Floor in the journal', 'zh-Hans': '日志里的层数' },
  'name.title-settings': { en: 'Settings on the title page', 'zh-Hans': '标题页的设置' },
  'name.exit': { en: 'Back or leave', 'zh-Hans': '返回或离开' },
  'name.challenges-off': { en: 'Challenges, none on', 'zh-Hans': '挑战，没有开' },
  'name.challenges-on': { en: 'Challenges, some on', 'zh-Hans': '挑战，开着' },
  'name.starving': { en: 'Starving', 'zh-Hans': '饿坏了' },
  // 编号列表
  'part.hero': {
    en: 'Your hero as they look now; it changes with armor. It turns red and drips when health is very low. Tap it to open the hero window.',
    'zh-Hans': '英雄现在的样子，随护甲变化。生命很低时变红、滴血。点它打开英雄窗口。',
    rules: { files: ['ui/hud/StatusPane.tsx', 'ui/hud/hud-data.ts'], digest: '49290859008c' },
  },
  'part.compass': {
    en: 'Points from the middle of the view towards the stairs down. It appears once you have seen them or a scroll of magic mapping has revealed them.',
    'zh-Hans': '从画面中心指向下楼的出口。看见过出口，或者用探地卷轴知道以后才出现。',
    rules: {
      files: ['ui/hud/Compass.tsx', 'ui/hud/hud-data.ts', 'logic/queries/hud.ts'],
      digest: 'a18f6d053e42',
    },
  },
  'part.level': {
    en: "Your hero's level.",
    'zh-Hans': '英雄的等级。',
    rules: { files: ['ui/hud/StatusPane.tsx'], digest: 'f9297c6088eb' },
  },
  'part.experience': {
    en: 'The thin line along the top. When it is full you gain a level.',
    'zh-Hans': '最上面的细线。满了就升级。',
    rules: { files: ['ui/hud/StatusPane.tsx'], digest: 'f9297c6088eb' },
  },
  'part.health': {
    en: 'Your health. It has no number; the hero window has one.',
    'zh-Hans': '剩下的生命。这里没有数字，数字在英雄窗口里。',
    rules: { files: ['ui/hud/StatusPane.tsx'], digest: 'f9297c6088eb' },
  },
  'part.statusIcons': {
    en: 'What is affecting your hero now. It does not show how long is left. The names are on the {tab} page of the hero window.',
    'zh-Hans': '英雄身上现在的状态，不显示还剩多久。名字在英雄窗口的“{tab}”一页。',
    rules: {
      files: ['ui/hud/BuffIndicator.tsx', 'ui/windows/WndHero.tsx'],
      digest: '4b32f8d30cc5',
    },
  },
  'part.depth': {
    en: 'The floor you are on.',
    'zh-Hans': '现在在第几层。',
    rules: { files: ['ui/hud/StatusPane.tsx'], digest: 'f9297c6088eb' },
  },
  'part.keys': {
    en: 'How many iron keys for this floor you carry. Other keys are not counted here; look in the backpack.',
    'zh-Hans': '身上有几把这一层的铁钥匙。别的钥匙不算在这里，要在背包里看。',
    rules: { files: ['logic/queries/hud.ts'], digest: '35d39ad57af7' },
  },
  'part.menu': {
    en: 'Opens the game menu.',
    'zh-Hans': '打开游戏菜单。',
    rules: { files: ['ui/windows/WndGame.tsx', 'ui/hud/StatusPane.tsx'], digest: '3ef840fc7d76' },
  },
  'part.enemies': {
    en: 'How many enemies you can see, sleeping ones too. Each tap moves the view to the next one and puts a health bar over it; tapping when it already has the bar removes the bar.',
    'zh-Hans':
      '看得见几个敌人，睡着的也算。每点一次画面移到下一个敌人身上，它头上出现血条；点到已经有血条的那个，血条去掉。',
    rules: {
      files: ['ui/hud/DangerIndicator.tsx', 'ui/hud/hud-state.ts', 'logic/actors/hero/Hero.ts'],
      digest: 'f70ff16a96c1',
    },
  },
  'part.pickup': {
    en: 'Something is under your feet. Tap to pick it up or open it.',
    'zh-Hans': '脚下有东西。点了捡起或打开。',
    rules: {
      files: ['ui/hud/LootIndicator.tsx', 'ui/hud/hud-state.ts', 'logic/queries/hud.ts'],
      digest: '2161abc8e5e6',
    },
  },
  'part.resume': {
    en: 'Appears when the game stopped your hero, for example because a new enemy came into view. Tap to carry on. Stopping by your own tap does not show it.',
    'zh-Hans':
      '游戏让英雄停下时出现，例如走路时看见了新的敌人。点了接着做刚才的事。自己点一下停住的不出现。',
    rules: {
      files: ['ui/hud/ResumeButton.tsx', 'logic/actors/hero/Hero.ts', 'logic/queries/hud.ts'],
      digest: '9b0234a688de',
    },
  },
  'part.attack': {
    en: 'Attacks the monster shown, which is next to your hero. With several next to you one is picked at random; it stays until it leaves your side or you hit another.',
    'zh-Hans':
      '攻击画着的怪物，它就在英雄旁边。旁边有几个时随机挑一个，之后一直是它，直到它离开身边或者你打了别的。',
    rules: {
      files: ['ui/hud/AttackIndicator.tsx', 'ui/hud/hud-data.ts', 'ui/hud/hud-state.ts'],
      digest: '1c4b67c652c4',
    },
  },
  'part.messages': {
    en: 'What just happened. New lines push old ones out, and you cannot scroll back. The picture shows no message.',
    'zh-Hans': '刚发生的事。新的几行把旧的顶掉，不能往回翻。图里没有画出消息。',
    rules: { files: ['ui/hud/GameLog.tsx', 'ui/hud/log-lines.ts'], digest: 'd87cc1356b2f' },
  },
  'part.wait': {
    en: 'Tap to let one turn pass. Hold to rest until your health is full, you are starving, you are hurt or a new enemy comes into view.',
    'zh-Hans': '点一下原地过一回合。按住一直休息，到生命满了、饿坏了、受伤或者看见新的敌人为止。',
    rules: { files: ['ui/hud/Toolbar.tsx', 'logic/actors/hero/Hero.ts'], digest: '11aa53af2730' },
  },
  'part.search': {
    en: {
      one: 'Searches around your hero for hidden doors, traps and objects. What is in range and in view is always found. It takes at least {n} turn.',
      other:
        'Searches around your hero for hidden doors, traps and objects. What is in range and in view is always found. It takes at least {n} turns.',
    },
    'zh-Hans':
      '搜身边的一圈，找出暗门、陷阱和藏着的东西。范围里看得见的格子一定找得到。至少花 {n} 回合。',
    rules: {
      files: ['ui/hud/Toolbar.tsx', 'logic/actors/hero/HeroSearch.ts'],
      digest: 'ea143dd36865',
    },
  },
  'part.examine': {
    en: 'Tap it, then a cell, to read what is there. It takes no turn.',
    'zh-Hans': '点它，再点地图上的一格，看那里是什么。不花回合。',
    rules: {
      files: ['ui/hud/Toolbar.tsx', 'ui/cell-selection.ts', 'logic/queries/describe-cell.ts'],
      digest: '32cbf6ea9770',
    },
  },
  'part.backpack': {
    en: 'Tap to open the backpack. Hold to open the catalogue of potions and scrolls.',
    'zh-Hans': '点一下打开背包。按住打开药剂和卷轴的图鉴。',
    rules: { files: ['ui/hud/Toolbar.tsx'], digest: '6956cad30d9e' },
  },
  'part.secondQuickslot': {
    en: 'Turn it on in the settings inside the game. If it stays empty, it is off again after you leave the game and continue.',
    'zh-Hans': '在游戏里的设置打开。一直空着时，离开以后再继续，它又关上了。',
    rules: { files: ['logic/QuickSlot.ts', 'ui/windows/WndSettings.tsx'], digest: '1ec9b9e000db' },
  },
  'part.quickslot': {
    en: 'Uses the item in it. When it is empty or used up, tapping lets you choose one. Hold to change it.',
    'zh-Hans': '用放在里面的物品。空着或者用完时，点了选一件放进去。按住换一件。',
    rules: {
      files: ['ui/hud/QuickSlot.tsx', 'logic/items/bag-mode.ts', 'logic/GameInput.ts'],
      digest: '225660d5a294',
    },
  },
  'part.busy': {
    en: 'Turning dots under the portrait mean your hero is busy; the toolbar is dimmed and does not respond.',
    'zh-Hans': '头像下面转动的圆点表示英雄正在做事，这时工具栏变暗，点了没有用。',
    rules: { files: ['ui/hud/BusyIndicator.tsx', 'ui/hud/hud-data.ts'], digest: 'e58f71b9857d' },
  },
  'part.prompt': {
    en: 'Appears when you need to pick a cell, and says what for. The cross cancels.',
    'zh-Hans': '要在地图上点一格时出现，写着选什么。点叉取消。',
    rules: { files: ['ui/hud/Toast.tsx', 'ui/cell-selection.ts'], digest: '54d817384f29' },
  },
  'part.gold': {
    en: 'When your gold changes, the amount shows over the backpack button for a moment. Things you pick up fly into that button.',
    'zh-Hans': '金币变化以后，数目在背包按钮上显示一小会儿。捡起的东西飞进这个按钮。',
    rules: {
      files: ['ui/hud/GoldIndicator.tsx', 'ui/hud/PickedUpItem.tsx'],
      digest: '90670f3c25c1',
    },
  },
  'part.banners': {
    en: 'Large banners mark a defeated boss and the end of the game, and a button under the last one starts again. A banner also appears when you earn a badge. A failed save is reported under the status bar.',
    'zh-Hans':
      '打败首领和游戏结束时有大横幅，游戏结束时下面还有重新开局的按钮。得到徽章时也有横幅。存档没有写成时，状态栏下面会提示。',
    rules: {
      files: [
        'ui/hud/Banner.tsx',
        'ui/hud/BadgeBanner.tsx',
        'ui/hud/Hud.tsx',
        'ui/BottomNotices.tsx',
      ],
      digest: '490ee5e0dd14',
    },
  },
  // 地图上的标记
  'mark.asleep': {
    en: 'Over a monster: it is asleep. Over your hero: resting.',
    'zh-Hans': '在怪物头上：它睡着了。在英雄头上：正在休息。',
    rules: {
      files: ['render/sprites/MobSprite.ts', 'render/sprites/HeroSprite.ts'],
      digest: '48738688f567',
    },
  },
  'mark.alert': {
    en: 'The monster has just noticed something: it saw your hero or was drawn by a noise. It goes when the monster takes its turn.',
    'zh-Hans': '怪物刚被惊动：它发现了英雄，或者被声音叫来。轮到它行动时消失。',
    rules: { files: ['logic/actors/mobs/Mob.ts'], digest: 'f55532e0aeee' },
  },
  'mark.targetHealth': {
    en: 'Green is the health left. It appears on the monster you hit up close, threw or zapped at, or picked with the enemy button. Only one monster has it at a time.',
    'zh-Hans':
      '绿色是剩下的生命。近战打中它、朝它扔东西或施法、用敌人按钮点到它以后出现，一次只有一个。',
    rules: { files: ['render/HealthIndicator.ts', 'ui/hud/hud-state.ts'], digest: 'e6af67afe9da' },
  },
  'mark.crosshair': {
    en: 'The quickslot is aiming at this monster.',
    'zh-Hans': '快捷栏正在瞄准它。',
    rules: { files: ['logic/QuickSlot.ts', 'render/scenes/GameScene.ts'], digest: 'bd07e96f98b1' },
  },
  'mark.searched': {
    en: 'Cells you have just searched flash blue.',
    'zh-Hans': '刚搜过的格子闪一下蓝色。',
    rules: { files: ['render/effects/CheckedCell.ts'], digest: '7ac5420a63c3' },
  },
  'mark.fog': {
    en: 'Black: not visited and unknown. Dimmed: visited but out of sight, and monsters there are not shown. Dimmed and bluish: not visited, but revealed by a scroll of magic mapping.',
    'zh-Hans':
      '全黑：没去过，也不知道有什么。变暗：去过但现在看不见，那里的怪物不显示。变暗并且发蓝：没去过，是探地卷轴告诉你的。',
    rules: { files: ['render/FogOfWar.ts'], digest: 'eb4500ced745' },
  },
  'mark.noLost': {
    en: 'There is no mark for a monster that has lost track of you. Use {button} to see what it is doing.',
    'zh-Hans': '怪物跟丢了英雄没有标记。用“{button}”看它现在在做什么。',
    rules: {
      files: ['logic/actors/mobs/AiState.ts', 'logic/queries/describe-cell.ts'],
      digest: 'bb653e59bfb8',
    },
  },
  // 颜色
  'numbers.intro': { en: 'Text that rises over a head:', 'zh-Hans': '头上飘起的字：' },
  'floating.default': {
    en: 'White: waiting and searching.',
    'zh-Hans': '白色：等待时的省略号、搜索。',
    rules: {
      files: [
        'logic/actors/Char.ts',
        'logic/actors/hero/HeroSearch.ts',
        'logic/actors/hero/Hero.ts',
      ],
      digest: 'f9cd389b5b16',
    },
  },
  'floating.positive': {
    en: 'Green: healing, experience, a new level and good effects.',
    'zh-Hans': '绿色：回复生命、得到经验、升级和好的状态。',
    rules: { files: ['content/interface-values.ts'], digest: '7de9bab70de8' },
  },
  'floating.neutral': {
    en: 'Yellow: a dodged or blocked attack, and gold picked up.',
    'zh-Hans': '黄色：躲开或挡住，得到金币。',
    rules: {
      files: ['logic/actors/Char.ts', 'content/interface-values.ts'],
      digest: 'b2284adcd64d',
    },
  },
  'floating.warning': {
    en: 'Orange: damage that leaves more than half of the health. The colour tells what is left, not how hard the hit was.',
    'zh-Hans': '橙色：挨打以后剩下的生命超过一半时的伤害。颜色说的是还剩多少，不是这一下有多重。',
    rules: { files: ['logic/actors/Char.ts'], digest: '168acf9659e9' },
  },
  'floating.negative': {
    en: 'Red: damage that leaves half of the health or less, and bad effects.',
    'zh-Hans': '红色：挨打以后剩下的生命不超过一半时的伤害，还有坏的状态。',
    rules: { files: ['logic/actors/Char.ts'], digest: '168acf9659e9' },
  },
  'log.info': {
    en: 'White: an ordinary event.',
    'zh-Hans': '白色：普通的事。',
    rules: { files: ['logic/GLog.ts', 'ui/hud/hud.css'], digest: 'f3f940c0ea5b' },
  },
  'log.positive': {
    en: 'Green: something good.',
    'zh-Hans': '绿色：好事。',
    rules: { files: ['logic/GLog.ts', 'ui/hud/hud.css'], digest: 'f3f940c0ea5b' },
  },
  'log.warning': {
    en: 'Orange: a warning.',
    'zh-Hans': '橙色：警告。',
    rules: { files: ['logic/GLog.ts', 'ui/hud/hud.css'], digest: 'f3f940c0ea5b' },
  },
  'log.negative': {
    en: 'Red: something bad.',
    'zh-Hans': '红色：坏事。',
    rules: { files: ['logic/GLog.ts', 'ui/hud/hud.css'], digest: 'f3f940c0ea5b' },
  },
  'log.highlight': {
    en: 'Yellow: something to take note of.',
    'zh-Hans': '黄色：要留意的事。',
    rules: { files: ['logic/GLog.ts', 'ui/hud/hud.css'], digest: 'f3f940c0ea5b' },
  },
} satisfies Draft;
