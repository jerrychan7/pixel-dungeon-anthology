// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Hero.name': {
    from: ['shattered', 'actors.hero.hero.name'],
    edits: [['انت', 'أنت']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Hero.levelUp': {
    from: ['shattered', 'actors.hero.hero.level_up'],
    edits: [['مستوي اعلي', 'ارتفع المستوى!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Hero.catchFire': ['shattered', 'actors.buffs.burning.heromsg'],
  'Hero.paralysed': {
    from: ['shattered', 'actors.buffs.paralysis.heromsg'],
    edits: [['أنت مشلول!', 'أصابك الشلل!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Hero.poisoned': {
    from: ['shattered', 'actors.buffs.poison.heromsg'],
    edits: [['أنت مسموم!', 'أصابك التسمم!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Hero.ooze': { own: '自译，未经母语者审校' },
  'Hero.cantMove': ['shattered', 'actors.buffs.roots.heromsg'],
  'Hero.weakened': {
    from: ['shattered', 'actors.buffs.weakness.heromsg'],
    edits: [['تشعر بالوهن!', 'أصابك الوهن!']],
    reason: '改成不分性别、通顺的说法',
  },
  'Hero.blinded': {
    from: ['shattered', 'actors.buffs.blindness.heromsg'],
    edits: [['لقد فقدت بصرك!', 'أصابك العمى!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Hero.furious': {
    from: ['shattered', 'actors.buffs.fury.heromsg'],
    edits: [['أنت تغلي غضبًا!', 'تملّكك الغضب!']],
    reason: '改成不分性别、通顺的说法',
  },
  'Hero.furiousStatus': {
    from: ['shattered', 'actors.buffs.fury.name'],
    edits: [['غاضب', 'غضب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Hero.charmed': {
    from: ['shattered', 'actors.buffs.charm.heromsg'],
    edits: [['أنت مفتون!', 'أصابك الافتتان!']],
    reason: '改成不分性别、通顺的说法',
  },
  'Hero.crippled': {
    from: ['shattered', 'actors.buffs.cripple.heromsg'],
    edits: [['أنت معطّل الحركة!', 'أصابك العرج!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Hero.bleeding': {
    from: ['shattered', 'actors.buffs.bleeding.heromsg'],
    edits: [['أنت تنزف!', 'بدأت تنزف!']],
    reason: '改成不分性别、通顺的说法',
  },
  'Hero.spinning': ['remixed', 'Hero_StaVertigo'],
  'Hero.leave': { own: '自译，未经母语者审校' },
  'Hero.somethingElse': { own: '自译，未经母语者审校' },
  'Hero.lockedChest': { own: '自译，未经母语者审校' },
  'Hero.lockedDoor': {
    from: ['shattered', 'actors.hero.hero.locked_door'],
    edits: [['ليس لديك مفتاح مطابق.', 'ليس لديك مفتاح مطابق']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Hero.noticed': {
    from: ['shattered', 'actors.hero.hero.noticed_smth'],
    edits: [['لاحظت شيئاً ما.', 'لاحظت شيئًا ما']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Hero.search': ['shattered', 'actors.hero.hero.search'],
  'Hero.newLevel': { own: '自译，未经母语者审校' },
  'Hero.youNowHave': { own: '自译，未经母语者审校' },
  'WndResurrect.message': { own: '自译，未经母语者审校' },
  'WndResurrect.yes': { own: '自译，未经母语者审校' },
  'WndResurrect.no': ['remixed', 'WndResurrect_No'],
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': { own: '自译，未经母语者审校' },
  'HeroClass.warriorPerk2': { own: '自译，未经母语者审校' },
  'HeroClass.warriorPerk3': { own: '自译，未经母语者审校' },
  'HeroClass.warriorPerk4': {
    from: ['remixed', 'HeroClass_WarPerks_3'],
    edits: [
      ['أي قطعة طعام تستعيد بعض الصحة عند أكلها.', 'كل قطعة طعام تعيد شيئًا من الصحة عند أكلها.'],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'HeroClass.warriorPerk5': { own: '自译，未经母语者审校' },
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': { own: '自译，未经母语者审校' },
  'HeroClass.magePerk2': { own: '自译，未经母语者审校' },
  'HeroClass.magePerk3': { own: '自译，未经母语者审校' },
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [
      [
        'يمكن للسحرة استخدام العصي السحرية كسلاح قتال قريب.',
        'يمكن للساحر استخدام العصي سلاحًا للقتال القريب.',
      ],
    ],
    reason: '术语统一',
  },
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [['تتم التعرف على لفافات التعريف منذ البداية.', 'لفائف التعريف معروفة منذ البداية.']],
    reason: '对照英文通读后改正语法和用词',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk2': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk3': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk4': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk5': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [
      [
        'تتم معرفة لفائف رسم الخرائط السحرية من البداية.',
        'لفائف رسم الخرائط السحرية معروفة منذ البداية.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'HeroClass.huntress': {
    from: ['shattered', 'actors.hero.heroclass.huntress'],
    edits: [['صياده', 'صيادة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'HeroClass.huntressPerk1': { own: '自译，未经母语者审校' },
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [
      ['تبدأ الصيادات ببوميرانغ فريد قابل للترقية.', 'تبدأ الصيادة ببوميرانج فريد قابل للترقية.'],
    ],
    reason: '术语统一',
  },
  'HeroClass.huntressPerk3': { own: '自译，未经母语者审校' },
  'HeroClass.huntressPerk4': { own: '自译，未经母语者审校' },
  'HeroClass.huntressPerk5': {
    from: ['remixed', 'HeroClass_HunPerks_4'],
    edits: [
      [
        'تستطيع الصيادات الإحساس بالوحوش المجاورة حتى لو كانت مختبئة خلف العوائق.',
        'تحس الصيادة بالوحوش المجاورة حتى لو كانت مختبئة خلف العوائق.',
      ],
    ],
    reason: '术语统一',
  },
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.berserker': {
    from: ['shattered', 'actors.hero.herosubclass.berserker'],
    edits: [['بربري', 'هائج']],
    reason: 'بربري 同时是柏柏尔人的族称，有冒犯性',
  },
  'HeroSubClass.berserkerDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.warlock': {
    from: ['shattered', 'actors.hero.herosubclass.warlock'],
    edits: [['ساحراسود', 'مشعوذ']],
    reason: '对照英文通读后改正语法和用词',
  },
  'HeroSubClass.warlockDesc': {
    from: ['remixed', 'HeroSubClass_DescWarL'],
    edits: [
      [
        'بعد قتل العدو يلتهم _الساحر_ روحه. هذا يشفي جراحه ويسد جوعه.',
        'بعد قتل عدو يلتهم _المشعوذ_ روحه، فيشفي ذلك جراحه ويسد جوعه.',
      ],
    ],
    reason: '按来源英文是 Warlock，来源译成“الساحر”（法师），和另一个子职业/职业混淆',
  },
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.freerunner': { own: '自译，未经母语者审校' },
  'HeroSubClass.freerunnerDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.sniper': {
    from: ['shattered', 'actors.hero.herosubclass.sniper'],
    edits: [['قناص', 'قناصة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'HeroSubClass.sniperDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.warden': {
    from: ['shattered', 'actors.hero.herosubclass.warden'],
    edits: [['حارس', 'حارسة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [
      [
        'بفضل ارتباطها القوي بقوى الطبيعة، تتمكن _الحارسة_ من جمع قطرات الندى والبذور من النباتات. كما أن المشي عبر العشب الطويل يمنحها تعزيزاً مؤقتاً للدروع.',
        'صلة _الحارسة_ القوية بقوى الطبيعة تمنحها القدرة على جمع قطرات الندى والبذور من النباتات. كما أن دوس العشب الطويل يمنحها درعًا إضافيًا مؤقتًا.',
      ],
    ],
    reason:
      '按来源英文是 Wardens，来源另加了“高草上行走给护盾”以外的措辞无误，但把 trampling 说成走过',
  },
  'Backpack.name': {
    from: ['shattered', 'items.bags.bag.name'],
    edits: [['حقيبه ظهر', 'حقيبة الظهر']],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
