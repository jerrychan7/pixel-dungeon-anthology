// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Ring.identify': { own: '自译，未经母语者审校' },
  'Ring.unequipTitle': { own: '自译，未经母语者审校' },
  'Ring.unequipMessage': { own: '自译，未经母语者审校' },
  'Ring.known': { own: '自译，未经母语者审校' },
  'Ring.tightens': { own: '自译，未经母语者审校' },
  'Ring.broken': { own: '自译，未经母语者审校' },
  'Ring.unknownName': { own: '自译，未经母语者审校' },
  'Ring.unknownInfo': { own: '自译，未经母语者审校' },
  'Ring.onFinger': { own: '自译，未经母语者审校' },
  'Ring.onFingerCursed': { own: '自译，未经母语者审校' },
  'Ring.lurking': { own: '自译，未经母语者审校' },
  'Ring.gems.diamond': ['remixed', 'Ring_Gems_0'],
  'Ring.gems.opal': ['remixed', 'Ring_Gems_1'],
  'Ring.gems.garnet': { own: '自译，未经母语者审校' },
  'Ring.gems.ruby': ['remixed', 'WndDonate_ruby'],
  'Ring.gems.amethyst': { own: '自译，未经母语者审校' },
  'Ring.gems.topaz': { own: '自译，未经母语者审校' },
  'Ring.gems.onyx': { own: '自译，未经母语者审校' },
  'Ring.gems.tourmaline': { own: '自译，未经母语者审校' },
  'Ring.gems.emerald': { own: '自译，未经母语者审校' },
  'Ring.gems.sapphire': { own: '自译，未经母语者审校' },
  'Ring.gems.quartz': { own: '自译，未经母语者审校' },
  'Ring.gems.agate': { own: '自译，未经母语者审校' },
  'RingOfAccuracy.name': { own: '自译，未经母语者审校' },
  'RingOfAccuracy.info': { own: '自译，未经母语者审校' },
  'RingOfDetection.name': { own: '自译，未经母语者审校' },
  'RingOfDetection.info': { own: '自译，未经母语者审校' },
  'RingOfElements.name': { own: '自译，未经母语者审校' },
  'RingOfElements.info': { own: '自译，未经母语者审校' },
  'RingOfEvasion.name': { own: '自译，未经母语者审校' },
  'RingOfEvasion.info': {
    from: ['remixed', 'RingOfEvasion_Info'],
    edits: [
      [
        'טבעת זו מגדילה את הסיכוי שלך להתחמק מהתקפת אויב.',
        'הטבעת הזו מגדילה את הסיכוי שלך להתחמק מהתקפות אויב.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'RingOfHaggler.name': { own: '自译，未经母语者审校' },
  'RingOfHaggler.info': { own: '自译，未经母语者审校' },
  'RingOfHaste.name': { own: '自译，未经母语者审校' },
  'RingOfHaste.info': { own: '自译，未经母语者审校' },
  'RingOfHerbalism.name': { own: '自译，未经母语者审校' },
  'RingOfHerbalism.info': {
    from: ['remixed', 'RingOfHerbalism_Info'],
    edits: [
      [
        'טבעת זו מגדילה את הסיכוי שלך לאסוף טל וזרעים מעשב רמוס.',
        'הטבעת הזו מגדילה את הסיכוי שלך לאסוף טל וזרעים מעשב רמוס.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'RingOfMending.name': { own: '自译，未经母语者审校' },
  'RingOfMending.info': {
    from: ['remixed', 'RingOfMending_Info'],
    edits: [
      [
        'טבעת זו מגבירה את תכונות ההתחדשות של הגוף, ומאפשרת החלמה מהירה יותר של חיים אבודים. טבעות מוחלשות יפחיתו ואף יעצרו התחדשות טבעית.',
        'הטבעת הזו מגבירה את יכולת ההתחדשות של הגוף, ומאפשרת להשיב בריאות אבודה בקצב מהיר יותר. טבעות פגומות יפחיתו ואף יעצרו את ההתחדשות הטבעית.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'RingOfPower.name': { own: '自译，未经母语者审校' },
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [
      [
        'השרביטים שלך יהפכו לחזקים יותר בשדה האנרגיה שמקרינה טבעת זו. טבעות כוח מוחלשות דווקא יחלישו את השרביטים שלך.',
        'השרביטים שלך יתחזקו בשדה האנרגיה שקורנת הטבעת הזו. טבעות עוצמה פגומות דווקא יחלישו את השרביטים שלך.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'RingOfSatiety.name': { own: '自译，未经母语者审校' },
  'RingOfSatiety.info': { own: '自译，未经母语者审校' },
  'RingOfShadows.name': { own: '自译，未经母语者审校' },
  'RingOfShadows.info': {
    from: ['remixed', 'RingOfShadows_Info'],
    edits: [
      [
        'אויבים יהיו פחות סביר שיבחינו בך אם תענוד את הטבעת הזו. טבעות צללים מוחלשות יזהירו אויבים שאולי לא היו מבחינים בנוכחותך אחרת.',
        'ענידת הטבעת הזו תקטין את הסיכוי שאויבים יבחינו בך. טבעות צללים פגומות יזהירו אויבים שאולי לא היו מבחינים בנוכחותך אחרת.',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'RingOfThorns.name': ['remixed', 'RingOfThorns_Name'],
  'RingOfThorns.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
