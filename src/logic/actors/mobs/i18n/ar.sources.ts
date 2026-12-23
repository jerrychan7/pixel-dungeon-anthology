// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Mob.died': {
    from: ['remixed', 'Mob_Died'],
    edits: [['تسمع صوت شيء مات في البعيد', 'سمعت صوت شيء يموت في البعيد']],
    reason: '改成不分性别、通顺的说法',
  },
  'Mob.description': { own: '自译，未经母语者审校' },
  'Mob.yell': { own: '自译，未经母语者审校' },
  'Mob.exp': { own: '自译，未经母语者审校' },
  'Sleeping.status': { own: '自译，未经母语者审校' },
  'Wandering.status': { own: '自译，未经母语者审校' },
  'Hunting.status': { own: '自译，未经母语者审校' },
  'Fleeing.status': { own: '自译，未经母语者审校' },
  'Passive.status': { own: '自译，未经母语者审校' },
  'Acidic.name': ['shattered', 'actors.mobs.acidic.name'],
  'Albino.name': ['shattered', 'actors.mobs.albino.name'],
  'Bandit.name': {
    from: ['shattered', 'actors.mobs.bandit.name'],
    edits: [['لص مجنون', 'قاطع طريق مجنون']],
    reason: '术语统一',
  },
  'Bat.name': ['shattered', 'actors.mobs.bat.name'],
  'Bat.defenseVerb': {
    from: ['remixed', 'Ghost_Defense'],
    edits: [['تهرب', 'تهرّب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Bat.desc': {
    from: ['remixed', 'Bat_Desc'],
    edits: [
      [
        'هؤلاء السكان السريعون والعنيدون في قباب الكهوف قد يهزمون خصوماً أكبر بكثير من خلال تجديد صحتهم مع كل ضربة ناجحة.',
        'هؤلاء السكان السريعون والعنيدون في قباب الكهوف قد يهزمون خصومًا أكبر بكثير من خلال تجديد صحتهم مع كل ضربة ناجحة.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Brute.name': ['shattered', 'actors.mobs.brute.name'],
  'Brute.desc': {
    from: ['remixed', 'Brute_Desc'],
    edits: [
      [
        'الغوغاء هم الأكبر والأقوى والأكثر صلابة بين جميع الغنول. عندما يُصابون بجروح بالغة، يفقدون السيطرة ويلحقون ضرراً أكبر بأعدائهم.',
        'الغنول الضخام هم الأكبر والأقوى والأصلب بين جميع الغنول. وعندما يصابون بجروح خطيرة يدخلون في نوبة غضب يُلحقون فيها ضررًا أكبر بأعدائهم.',
      ],
    ],
    reason: 'brutes 译成“الغوغاء”（暴民），不是豺狼暴徒',
  },
  'Brute.enraged': { own: '自译，未经母语者审校' },
  'Brute.enragedStatus': {
    from: ['shattered', 'actors.mobs.brute.enraged'],
    edits: [['غاضب', 'غضب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Crab.name': ['shattered', 'actors.mobs.crab.name'],
  'Crab.defenseVerb': { own: '自译，未经母语者审校' },
  'Crab.desc': ['remixed', 'Crab_Desc'],
  'CursePersonification.name': { own: '自译，未经母语者审校' },
  'CursePersonification.desc': { own: '自译，未经母语者审校' },
  'DM300.name': ['shattered', 'actors.mobs.dm300.name'],
  'DM300.desc': { own: '自译，未经母语者审校' },
  'DM300.otherName': { own: '自译，未经母语者审校' },
  'DM300.repairs': {
    from: ['remixed', 'DM300_Info1'],
    edits: [['إصلاح DM-300 ذاتي!', 'DM-300 يصلح نفسه!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'DM300.missionFailed': { own: '自译，未经母语者审校' },
  'DM300.unauthorised': { own: '自译，未经母语者审校' },
  'Elemental.name': ['shattered', 'actors.mobs.elemental$fireelemental.name'],
  'Elemental.desc': ['remixed', 'FireElemental_Desc'],
  'Eye.name': {
    from: ['shattered', 'actors.mobs.eye.name'],
    edits: [['العين الشريره', 'عين شريرة']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Eye.desc': { own: '自译，未经母语者审校' },
  'Eye.deathgaze': {
    from: ['remixed', 'Eye_Kill'],
    edits: [['نظر الموت من %s قتلك...', 'لقيت حتفك بنظرة قاتلة من {name}...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'FetidRat.name': ['shattered', 'actors.mobs.fetidrat.name'],
  'FetidRat.defenseVerb': {
    from: ['remixed', 'Ghost_Defense'],
    edits: [['تهرب', 'تهرّب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'FetidRat.desc': {
    from: ['remixed', 'FetidRat_Desc'],
    edits: [
      [
        'هذا الجرذ الجرابي أكبر بكثير من الجرذ العادي. تحيط به سحابة كريهة الرائحة.',
        'هذا الجرذ الكيسي أكبر بكثير من الجرذ العادي، وتحيط به سحابة كريهة.',
      ],
    ],
    reason: '术语统一',
  },
  'Gnoll.name': ['shattered', 'actors.mobs.gnoll.name'],
  'Gnoll.desc': {
    from: ['shattered', 'actors.mobs.gnoll.desc'],
    edits: [
      [
        'الغنولز مخلوقات شبيهة بالضباع, تسكن المجاري والأبراج المحصنة, وتغامر بالصعود إلى السطح من حين لآخر لشن غارات. كشافة الغنولز أعضاء أساسيون في قطيعهم, وهم ليسوا بقوة الوحوش ولا بذكاء الشامان.',
        'الغنول كائنات بشرية الشكل تشبه الضباع، تسكن المجاري والزنازين وتصعد إلى السطح من حين لآخر للإغارة. وكشافة الغنول أفراد عاديون في قطيعهم، فليسوا بقوة الغنول الضخام ولا بذكاء الشامان.',
      ],
    ],
    reason: '术语统一',
  },
  'Golem.name': ['shattered', 'actors.mobs.golem.name'],
  'Golem.defenseVerb': { own: '自译，未经母语者审校' },
  'Golem.desc': {
    from: ['remixed', 'Golem_Desc'],
    edits: [
      [
        'حاول القزم دمج معرفتهم بالآليات مع قوتهم المكتشفة حديثاً في ربط العناصر. استخدموا أرواح الأرض كـ "روح" لأجساد الغوليم الميكانيكية، والتي كان يُعتقد أنها الأكثر قابلية للسيطرة. على الرغم من ذلك، فإن أصغر خطأ في الطقوس قد يتسبب في اندلاع.',
        'حاول الأقزام الجمع بين معرفتهم بالآليات وقدرتهم الجديدة على تقييد العناصر. فاستخدموا أرواح الأرض «روحًا» لأجساد الغولم الآلية، التي ظُن أنها الأسهل انقيادًا على الإطلاق. ومع ذلك كان أصغر خطأ في الطقس قادرًا على أن يسبب انفلاتها.',
      ],
    ],
    reason: 'outbreak 前后：来源用了不通的“اندلاع”，dwarves 写成单数',
  },
  'Goo.name': ['shattered', 'actors.mobs.goo.name'],
  'Goo.desc': { own: '自译，未经母语者审校' },
  'Goo.spawnName': { own: '自译，未经母语者审校' },
  'Goo.pumping': {
    from: ['shattered', 'actors.mobs.goo.pumpup'],
    edits: [['يبدأ غو بضخ نفسه!', 'غوو ينتفخ!']],
    reason: '术语统一',
  },
  'Goo.glurp': {
    from: ['shattered', 'actors.mobs.goo.defeated'],
    edits: [['غلرب... غلرب...', 'غلورب... غلورب...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Goo.glurpGlurp': {
    from: ['shattered', 'actors.mobs.goo.notice'],
    edits: [['غلورب غلرب', 'غلورب-غلورب!']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'King.name': ['shattered', 'actors.mobs.dwarfking.name'],
  'King.defenseVerb': { own: '自译，未经母语者审校' },
  'King.desc': {
    from: ['remixed', 'King_Desc'],
    edits: [
      [
        'كان آخر ملوك الأقزام معروفاً بفهمه العميق لعمليات الحياة والموت. لقد أقنع أعضاء بلاطه بالمشاركة في طقس كان من المفترض أن يمنحهم الشباب الأبدي. في النهاية كان هو الوحيد الذي حصل عليه - وجيش من الموتى الأحياء كمكافأة إضافية.',
        'عُرف آخر ملوك الأقزام بفهمه العميق لعمليتي الحياة والموت. وقد أقنع أفراد بلاطه بالمشاركة في طقس كان يُفترض أن يمنحهم الشباب الأبدي. وفي النهاية كان هو الوحيد الذي ناله، ومعه جيش من الموتى الأحياء مكافأةً إضافية.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'King.otherName': { own: '自译，未经母语者审校' },
  'King.cannotKill': { own: '自译，未经母语者审校' },
  'King.arise': { own: '自译，未经母语者审校' },
  'King.howDare': { own: '自译，未经母语者审校' },
  'Undead.name': { own: '自译，未经母语者审校' },
  'Undead.defenseVerb': { own: '自译，未经母语者审校' },
  'Undead.desc': { own: '自译，未经母语者审校' },
  'Mimic.name': ['shattered', 'actors.mobs.mimic.name'],
  'Mimic.desc': { own: '自译，未经母语者审校' },
  'Monk.name': ['shattered', 'actors.mobs.monk.name'],
  'Monk.defenseVerb': { own: '自译，未经母语者审校' },
  'Monk.desc': { own: '自译，未经母语者审校' },
  'Monk.disarm': { own: '自译，未经母语者审校' },
  'Piranha.name': {
    from: ['shattered', 'actors.mobs.piranha.name'],
    edits: [['بايرانا عملاقة', 'بيرانا عملاقة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Piranha.desc': { own: '自译，未经母语者审校' },
  'Rat.name': ['shattered', 'actors.mobs.rat.name'],
  'Rat.desc': { own: '自译，未经母语者审校' },
  'Scorpio.name': {
    from: ['shattered', 'actors.mobs.scorpio.name'],
    edits: [['برج العقرب', 'عقرب عملاق']],
    reason: 'scorpio 译成“برج العقرب”（天蝎座）',
  },
  'Scorpio.desc': {
    from: ['remixed', 'Scorpio_Desc'],
    edits: [
      [
        'تتجنب هذه المخلوقات الشيطانية الشبيهة بالعنكبوت العملاقة القتال القريب بكل وسيلة، مطلقة أشواكًا مسننة مشلولة من مسافات بعيدة.',
        'تتجنب هذه المخلوقات الشيطانية الضخمة الشبيهة بالعنكبوتيات القتال القريب بكل وسيلة، وتطلق من مسافات بعيدة أشواكًا مسننة تسبب العرج.',
      ],
    ],
    reason: 'crippling 译成“مشلولة”（瘫痪的刺）',
  },
  'Senior.name': {
    from: ['shattered', 'actors.mobs.senior.name'],
    edits: [['الراهب الأكبر', 'راهب أكبر']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Shaman.name': {
    from: ['shattered', 'actors.mobs.shaman.name'],
    edits: [['جنول شامان', 'شامان غنول']],
    reason: '术语统一',
  },
  'Shaman.desc': {
    from: ['remixed', 'Shaman_Desc'],
    edits: [
      [
        'يمكن لأذكى الغنول إتقان السحر الشاماني. يفضل الشامان الغنول تعويذات المعركة للتعويض عن نقص القوة، دون تردد في استخدامها على من يشككون في مكانتهم في القبيلة.',
        'يستطيع أذكى الغنول إتقان السحر الشاماني. ويفضل شامانات الغنول تعويذات القتال لتعويض نقص قوتهم، ولا يترددون في استخدامها على من يشكك في مكانتهم في القبيلة.',
      ],
    ],
    reason: '单复数和修饰关系都不通',
  },
  'Shaman.lightning': { own: '自译，未经母语者审校' },
  'Shielded.name': {
    from: ['remixed', 'Shielded_Name'],
    edits: [['الغريم المحمي بالدرع', 'غنول ضخم مدرّع']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Shielded.defenseVerb': { own: '自译，未经母语者审校' },
  'Skeleton.name': ['shattered', 'actors.mobs.skeleton.name'],
  'Skeleton.defenseVerb': { own: '自译，未经母语者审校' },
  'Skeleton.desc': { own: '自译，未经母语者审校' },
  'Skeleton.explosion': ['shattered', 'actors.mobs.skeleton.explo_kill'],
  'Spinner.name': {
    from: ['shattered', 'actors.mobs.spinner.name'],
    edits: [['نساج الكهف', 'نسّاج الكهف']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Spinner.desc': { own: '自译，未经母语者审校' },
  'Statue.name': ['shattered', 'actors.mobs.statue.name'],
  'Statue.desc': {
    from: ['remixed', 'Statue_Desc'],
    edits: [
      [
        'قد تظن أنها مجرد تمثال قبيح آخر في هذا الزنزانة، لكن عينيها الحمراء المتوهجة تكشف حقيقتهما. بينما التمثال نفسه مصنوع من الحجر، الـ _%s_ الذي يحمله يبدو حقيقياً.',
        'قد تظن أنه مجرد تمثال قبيح آخر في هذه الزنزانة، لكن عينيه الحمراوين المتوهجتين تفضحانه. ومع أن التمثال نفسه من الحجر، فإن سلاحه _{weapon}_ الذي يحمله يبدو حقيقيًا.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Succubus.name': {
    from: ['shattered', 'actors.mobs.succubus.name'],
    edits: [['شيطان الاغواء', 'شيطانة إغواء']],
    reason: '术语统一',
  },
  'Succubus.desc': {
    from: ['remixed', 'Succubus_Desc'],
    edits: [
      [
        'الشياطين المارقة هي شياطين تبدو كفتاة غواية (بطريقة قوطية قليلاً). باستخدام سحرها، تستطيع الساحرة أن تسحر البطل، الذي يصبح غير قادر على مهاجمة أي شيء حتى يزول تأثير السحر.',
        'شياطين الإغواء شياطين تبدو كفتيات فاتنات (بطابع قوطي قليلًا). وتستطيع بسحرها أن تفتن البطل، فيعجز عن مهاجمة أي شيء حتى يزول أثر السحر.',
      ],
    ],
    reason: 'succubi 译成“الشياطين المارقة”（叛逆恶魔），漏掉魅魔之名',
  },
  'Swarm.name': {
    from: ['shattered', 'actors.mobs.swarm.name'],
    edits: [['سرب الذباب', 'سرب ذباب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Swarm.defenseVerb': {
    from: ['remixed', 'Ghost_Defense'],
    edits: [['تهرب', 'تهرّب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Swarm.desc': {
    from: ['shattered', 'actors.mobs.swarm.desc'],
    edits: [
      [
        'يطن سرب الذباب القاتل بغضب. كل هجوم غير سحري سينقسمه إلى سربين أصغر, لكنهما خطيرين بالقدر نفسه.',
        'يطن سرب الذباب القاتل بغضب. وكل هجوم غير سحري سيقسمه إلى سربين أصغر، لكنهما بالقدر نفسه من الخطورة.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Tengu.name': ['shattered', 'actors.mobs.tengu.name'],
  'Tengu.desc': { own: '自译，未经母语者审校' },
  'Tengu.otherName': { own: '自译，未经母语者审校' },
  'Tengu.freeAtLast': {
    from: ['shattered', 'actors.mobs.tengu.defeated'],
    edits: [['حر أخيرا...', 'حر أخيرًا...']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Tengu.gotcha': { own: '自译，未经母语者审校' },
  'Thief.name': ['shattered', 'actors.mobs.thief.name'],
  'Thief.desc': {
    from: ['remixed', 'Thief_Desc'],
    edits: [
      [
        'المستويات الأعمق من الزنزانة كانت دائماً ملاذاً لجميع أنواع المجرمين. ليس كل منهم استطاع الحفاظ على عقله أثناء فترات طويلة بعيدة عن ضوء النهار. منذ زمن بعيد، نسي هؤلاء اللصوص وقطاع الطرق المجانين من هم ولماذا يسرقون.',
        'كانت الطوابق العميقة من الزنزانة دائمًا مخبأ لكل أنواع المجرمين. وقد عجز بعضهم عن الحفاظ على صفاء ذهنه خلال المدد الطويلة بعيدًا عن ضوء النهار. ومنذ زمن بعيد نسي هؤلاء اللصوص وقطاع الطرق المجانين من هم ولماذا يسرقون.',
      ],
    ],
    reason: '“不是所有人都能”译成了“全都没能”',
  },
  'Thief.stole': {
    from: ['remixed', 'Thief_Stole'],
    edits: [['%1$s سرق %2$s منك!', 'تعرضت لسرقة {item} على يد {name}!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Thief.carries': { own: '自译，未经母语者审校' },
  'Warlock.name': {
    from: ['shattered', 'actors.mobs.warlock.name'],
    edits: [['ساحر قزم', 'مشعوذ قزم']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Warlock.desc': { own: '自译，未经母语者审校' },
  'Warlock.shadowBolt': {
    from: ['remixed', 'Warlock_Killed'],
    edits: [['سهم الظل الخاص بـ %1$s قتلك...', 'لقيت حتفك بسهم الظل الذي أطلقه {name}...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wraith.name': ['shattered', 'actors.mobs.wraith.name'],
  'Wraith.defenseVerb': {
    from: ['remixed', 'Wraith_Defense'],
    edits: [['تهرب', 'تهرّب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wraith.desc': {
    from: ['shattered', 'actors.mobs.wraith.desc'],
    edits: [
      [
        'الشبح روح منتقم لشخص آثم, قبره أو ضريحه قد مس. وهو كيان أثيري, لذا يصعب جدا إصابته بسلاح عادي.',
        'الشبح روح منتقمة لشخص آثم أُزعج قبره أو ضريحه. ولأنه كيان أثيري يصعب جدًا إصابته بسلاح عادي.',
      ],
    ],
    reason: '术语统一',
  },
  'Yog.name': ['shattered', 'actors.mobs.yogdzewa.name'],
  'Yog.otherName': { own: '自译，未经母语者审校' },
  'Yog.desc': { own: '自译，未经母语者审校' },
  'Yog.hope': { own: '自译，未经母语者审校' },
  'RottingFist.name': ['shattered', 'actors.mobs.yogfist$rottingfist.name'],
  'BurningFist.name': ['shattered', 'actors.mobs.yogfist$burningfist.name'],
  'Larva.name': {
    from: ['shattered', 'actors.mobs.yogdzewa$larva.name'],
    edits: [['يرقة الإله', 'يرقة يوج']],
    reason: '用确指的 الإله 指怪物，对穆斯林玩家冒犯',
  },
} satisfies TranslationSources<typeof en>;
