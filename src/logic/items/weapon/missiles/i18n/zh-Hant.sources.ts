// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': {
    from: ['shattered', 'items.weapon.missiles.boomerang.desc'],
    edits: [
      ['投向', '將這支扁平彎曲的木製投向'],
      ['投向', '投擲武器擲向'],
      ['這具扁平的曲狀木製投擲物能夠自動', '它會'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'CurareDart.name': {
    from: ['remixed', 'CurareDart_Name'],
    edits: [['麻痹', '麻痺']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': {
    from: ['remixed', 'IncendiaryDart_Info'],
    edits: [
      ['鏢頭', '每支飛鏢頭'],
      ['頭牢牢插', '的尖刺會將它固定'],
      ['敵人', '目標'],
      ['而鏢', '而綁在鏢'],
      ['無機熔點低分子', ''],
      ['（燃料）繼以起燃', '會爆出明亮的火焰'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'MissileWeapon.title': ['remixed', 'MissileWeapon_Missiles'],
  'MissileWeapon.yes': ['remixed', 'MissileWeapon_Yes'],
  'MissileWeapon.no': ['remixed', 'MissileWeapon_No'],
  'MissileWeapon.sure': {
    from: ['remixed', 'MissileWeapon_Sure'],
    edits: [['您確定要將其用作近戰武器？', '你確定要把它當作近戰武器裝備嗎？']],
    reason: '按术语表统一称呼和写法',
  },
  'MissileWeapon.average': {
    from: ['remixed', 'MissileWeapon_Info1'],
    reason: '把 MissileWeapon_Info1 几段拼成整句',
  },
  'MissileWeapon.encumbered': {
    from: ['remixed', 'MissileWeapon_Info2'],
    edits: [
      [
        '因為你的力量不足，您在使用這把%s攻擊時，精準度和攻速因而下降。',
        '因為你的力量不足，你在使用這把{name}攻擊時，精準度和攻速因而下降。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'MissileWeapon.strong': {
    from: ['remixed', 'MissileWeapon_Info3'],
    edits: [
      [
        '因為您的力量已遠遠高過武器所需，您在使用這把%s攻擊時傷害會增加。',
        '因為你的力量已遠遠高過武器所需，你在使用這把{name}攻擊時傷害會增加。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'MissileWeapon.held': {
    from: ['remixed', 'MissileWeapon_Info4'],
    edits: [['您已經握著這件%s。', '\n\n你正握著{name}，隨時準備出手。']],
    reason: '只差引号和空白；对着英文复读后改正，统一用字、标点和术语',
  },
  'Shuriken.name': {
    from: ['shattered', 'items.weapon.missiles.shuriken.name'],
    edits: [['手裏', '手裡']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Tamahawk.name': {
    from: ['remixed', 'Tamahawk_Name'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'CurareDart.info': { own: '自译，未经母语者审校' },
  'Dart.info': { own: '自译，未经母语者审校' },
  'Javelin.info': { own: '自译，未经母语者审校' },
  'Shuriken.info': { own: '自译，未经母语者审校' },
  'Tamahawk.info': ['remixed', 'Tamahawk_Info'],
} satisfies TranslationSources<typeof en>;
