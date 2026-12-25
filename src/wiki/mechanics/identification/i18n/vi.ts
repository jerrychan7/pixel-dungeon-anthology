import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Lớp',
  knows: 'Biết sẵn từ đầu',
  nothing: 'không có',
  potion: 'Thuốc',
  thrown: 'Ném vào chỗ bạn nhìn thấy',
  yes: 'được nhận diện',
  no: 'vẫn chưa biết',
  onlyGas: 'chỉ khi nó xua tan khí hoặc bạn nằm trong tầm của nó',
  upgradeLevel: 'Cấp',
  weapon: 'Vũ khí',
  armor: 'Áo giáp',
  ring: 'Nhẫn',
  wand: 'Đũa phép',
} satisfies WikiTranslation<typeof en>;
