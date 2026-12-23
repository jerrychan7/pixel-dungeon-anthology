// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Item.packFull': { own: '自译，未经母语者审校' },
  'Item.throwPrompt': ['shattered', 'items.item.prompt'],
  'Item.broken': { own: '自译，未经母语者审校' },
  'Item.goingToBreak': { own: '自译，未经母语者审校' },
  'Amulet.name': ['shattered', 'items.amulet.name'],
  'Amulet.info': { own: '自译，未经母语者审校' },
  'Ankh.name': {
    from: ['shattered', 'items.ankh.name'],
    edits: [['مفتاح الحياه', 'مفتاح الحياة']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Ankh.info': { own: '自译，未经母语者审校' },
  'ArmorKit.selectArmor': ['remixed', 'ArmorKit_SelectArmor'],
  'ArmorKit.upgraded': {
    from: ['remixed', 'ArmorKit_Upgraded'],
    edits: [['لقد قمت بتطبيق مجموعة الدروع لترقية %s', 'استخدمت عدة الدروع لترقية {item}']],
    reason: '对照英文通读后改正语法和用词',
  },
  'ArmorKit.name': {
    from: ['remixed', 'ArmorKit_Name'],
    edits: [['مجموعة دروع', 'عدة الدروع']],
    reason: '对照英文通读后改正语法和用词',
  },
  'ArmorKit.info': { own: '自译，未经母语者审校' },
  'Bomb.name': {
    from: ['shattered', 'items.bombs.bomb.name'],
    edits: [['قنبله', 'قنبلة']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Bomb.killed': { own: '自译，未经母语者审校' },
  'Bomb.info': { own: '自译，未经母语者审校' },
  'DewVial.autoDrink': { own: '自译，未经母语者审校' },
  'DewVial.collected': { own: '自译，未经母语者审校' },
  'DewVial.full': { own: '自译，未经母语者审校' },
  'DewVial.empty': { own: '自译，未经母语者审校' },
  'DewVial.name': ['remixed', 'DewVial_Name'],
  'DewVial.info': { own: '自译，未经母语者审校' },
  'Dewdrop.name': ['shattered', 'items.dewdrop.name'],
  'Dewdrop.info': { own: '自译，未经母语者审校' },
  'EquipableItem.unequipCursed': { own: '自译，未经母语者审校' },
  'Gold.name': {
    from: ['shattered', 'items.gold.name'],
    edits: [['ذهب', 'الذهب']],
    reason: '术语统一',
  },
  'Gold.collect': { own: '自译，未经母语者审校' },
  'Gold.pile': { own: '自译，未经母语者审校' },
  'Gold.one': { own: '自译，未经母语者审校' },
  'Heap.mimic': { own: '自译，未经母语者审校' },
  'Honeypot.name': ['shattered', 'items.honeypot.name'],
  'Honeypot.info': { own: '自译，未经母语者审校' },
  'KindOfWeapon.equipCursed': { own: '自译，未经母语者审校' },
  'LloydsBeacon.preventing': ['shattered', 'items.artifacts.lloydsbeacon.preventing'],
  'LloydsBeacon.creatures': ['shattered', 'items.artifacts.lloydsbeacon.creatures'],
  'LloydsBeacon.set': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.return'],
    edits: [
      [
        'تم ضبط منارة لويد بنجاح في موقعك الحالي, يمكنك الآن العودة إلى هنا في أي وقت.',
        'تم ضبط منارة لويد بنجاح في موقعك الحالي، يمكنك الآن العودة إلى هنا في أي وقت.',
      ],
    ],
    reason: '标点用阿拉伯语的写法',
  },
  'LloydsBeacon.info': { own: '自译，未经母语者审校' },
  'LloydsBeacon.setAt': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.desc_set'],
    edits: [
      [
        'تم ضبط هذه المنارة في مكان ما في المستوى %d من زنزانة البكسل.',
        '\n\nضُبطت هذه المنارة في مكان ما في الطابق {depth} من Pixel Dungeon.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'LloydsBeacon.name': ['shattered', 'items.artifacts.lloydsbeacon.name'],
  'TomeOfMastery.blinded': {
    from: ['remixed', 'TomeOfMastery_Blinded'],
    edits: [['لا يمكنك القراءة وأنت أعمى', 'لا يمكنك القراءة وقد أصابك العمى']],
    reason: '对照英文通读后改正语法和用词',
  },
  'TomeOfMastery.mastery': { own: '自译，未经母语者审校' },
  'TomeOfMastery.decideLater': {
    from: ['shattered', 'windows.wndchooseability.cancel'],
    edits: [['سوف اقرر لاحقا', 'سأقرر لاحقًا']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'TomeOfMastery.remastery': { own: '自译，未经母语者审校' },
  'TomeOfMastery.ok': { own: '自译，未经母语者审校' },
  'TomeOfMastery.maybeLater': { own: '自译，未经母语者审校' },
  'TomeOfMastery.remasteryName': { own: '自译，未经母语者审校' },
  'TomeOfMastery.name': { own: '自译，未经母语者审校' },
  'TomeOfMastery.info': {
    from: ['remixed', 'TomeOfMastery_Info'],
    edits: [
      [
        'هذا الكتاب الجلدي البالي ليس سميكاً جداً، لكنك تشعر بطريقة ما أنه يمكنك تعلم الكثير منه. تذكر مع ذلك أن قراءة هذا الكتاب قد تتطلب بعض الوقت.',
        'هذا الكتاب الجلدي البالي ليس سميكًا جدًا، لكنك تشعر بأن فيه الكثير مما يمكن تعلمه. وتذكر أن قراءته قد تستغرق بعض الوقت.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'TomeOfMastery.chosen': { own: '自译，未经母语者审校' },
  'Torch.name': {
    from: ['shattered', 'items.torch.name'],
    edits: [['شعله', 'شعلة']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Torch.info': {
    from: ['remixed', 'Torch_Info'],
    edits: [
      [
        'إنه عنصر لا غنى عنه في قاعات الشياطين، المشهورة بإضاءتها الضعيفة.',
        'غرض لا غنى عنه في قاعات الشياطين، المعروفة بضعف إضاءتها.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Weightstone.selectWeapon': { own: '自译，未经母语者审校' },
  'Weightstone.fast': { own: '自译，未经母语者审校' },
  'Weightstone.accurate': { own: '自译，未经母语者审校' },
  'Weightstone.choice': { own: '自译，未经母语者审校' },
  'Weightstone.forSpeed': ['remixed', 'Weightstone_WndSpeed'],
  'Weightstone.forAccuracy': { own: '自译，未经母语者审校' },
  'Weightstone.cancel': { own: '自译，未经母语者审校' },
  'Weightstone.name': {
    from: ['remixed', 'Weightstone_Name'],
    edits: [['حجر الوزن', 'حجر الموازنة']],
    reason: '术语统一',
  },
  'Weightstone.info': {
    from: ['remixed', 'Weightstone_Info'],
    edits: [
      [
        'باستخدام حجر الوزن، يمكنك موازنة سلاحك القتالي القريب لزيادة سرعته أو دقته.',
        'باستخدام حجر الموازنة يمكنك موازنة سلاح القتال القريب لزيادة سرعته أو دقته.',
      ],
    ],
    reason: '术语统一',
  },
  'Trade.sale': { own: '自译，未经母语者审校' },
  'Trade.buy': { own: '自译，未经母语者审校' },
  'Trade.sell': { own: '自译，未经母语者审校' },
  'Trade.sellOne': { own: '自译，未经母语者审校' },
  'Trade.sellAll': { own: '自译，未经母语者审校' },
  'Trade.cancel': { own: '自译，未经母语者审校' },
  'Trade.sold': { own: '自译，未经母语者审校' },
  'Trade.bought': { own: '自译，未经母语者审校' },
  'Trade.selectItem': {
    from: ['remixed', 'Shopkeeper_Sell'],
    edits: [['اختر عنصرًا لبيعه', 'اختر غرضًا لبيعه']],
    reason: '术语统一',
  },
} satisfies TranslationSources<typeof en>;
