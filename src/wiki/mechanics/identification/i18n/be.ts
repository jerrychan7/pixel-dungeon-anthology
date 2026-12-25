import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Клас',
  knows: 'Ведае з пачатку',
  nothing: 'нічога',
  potion: 'Зелле',
  thrown: 'Калі кінуць там, дзе вам відаць',
  yes: 'апазнаецца',
  no: 'застаецца невядомым',
  onlyGas: 'толькі калі прыбірае газ або вы ў зоне яго дзеяння',
  upgradeLevel: 'Узровень',
  weapon: 'Зброя',
  armor: 'Даспех',
  ring: 'Пярсцёнак',
  wand: 'Палачка',
} satisfies WikiTranslation<typeof en>;
