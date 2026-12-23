// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': {
    from: ['shattered', 'items.weapon.missiles.boomerang.desc'],
    edits: [
      [
        'Wenn diese flach-gekrümmte Waffe auf den Feind geworfen wird, kehrt sie wieder',
        'Auf den Feind geworfen, kehrt dieses flache, gekrümmte Wurfholz',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'CurareDart.name': ['remixed', 'CurareDart_Name'],
  'CurareDart.info': {
    from: ['remixed', 'CurareDart_Info'],
    edits: [
      [
        'kleinen Pfeile machen nicht viel Schaden, dafür aber können sie den Gegner lähmen',
        'fiesen kleinen Pfeile machen nicht viel Schaden, können das Ziel aber lähmen, sodass es eine Weile hilflos und reglos bleibt',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'Dart.info': {
    own: '自译，未经母语者审校',
  },
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': {
    from: ['remixed', 'IncendiaryDart_Info'],
    edits: [
      [
        'Jede dieser Pfeilspitzen ist dafür gemacht, solange in einem Gegner zu verweilen, bis dieser in hellen Flammen aufgeht',
        'Die Spitze jedes dieser Pfeile soll ihn am Ziel festheften, während die an seinem Schaft befestigten instabilen Stoffe in hellen Flammen auflodern',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': {
    from: ['remixed', 'Javelin_Info'],
    edits: [
      [
        'baut, dass das spitze Ende im Flug immer nach vorne zeig',
        'wichtet, dass die Spitze beim Flug durch die Luft stets vorn bleib',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'MissileWeapon.title': ['remixed', 'MissileWeapon_Missiles'],
  'MissileWeapon.yes': {
    from: ['remixed', 'MissileWeapon_Yes'],
    edits: [[' was ich tue.', ', was ich tue']],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用；按评审意见订正拼写、标点、语法和误译',
  },
  'MissileWeapon.no': {
    from: ['remixed', 'MissileWeapon_No'],
    edits: [['meine Meinung geänder', 'es mir anders überleg']],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用；按评审意见订正拼写、标点、语法和误译',
  },
  'MissileWeapon.sure': {
    from: ['remixed', 'MissileWeapon_Sure'],
    edits: [['es', 'sie']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'MissileWeapon.average': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.encumbered': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.strong': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.held': {
    from: ['remixed', 'MissileWeapon_Info4'],
    edits: [['Du hast dein %s ausgerüstet', '\n\nIn deiner Hand: {name}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Shuriken.info': {
    from: ['remixed', 'Shuriken_Info'],
    edits: [
      [
        'enförmige Metallstücke mit rasiermesserscharfen Klingen machen erheblichen Schaden, wenn sie einen Gegner treffen. Sie können sehr schnell geworfen werd',
        'förmige Metallstücke mit rasiermesserscharfen Klingen richten beim Treffen erheblichen Schaden an. Man kann sie in sehr schneller Folge werf',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Tamahawk.name': ['remixed', 'Tamahawk_Name'],
  'Tamahawk.info': {
    from: ['remixed', 'Tamahawk_Info'],
    edits: [
      [
        'besonders schwer, aber benötigt dennoch relativ viel Kraft um effizient eingesetzt werden zu könn',
        'allzu schwer, braucht aber dennoch viel Stärke, um wirksam eingesetzt zu werd',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
} satisfies TranslationSources<typeof en>;
