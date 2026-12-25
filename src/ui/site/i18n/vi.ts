import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: Bản web',
    pageTitle: 'Pixel Dungeon Anthology: Bản web',
    description:
      'Chơi Pixel Dungeon miễn phí trên trình duyệt, kèm Wiki đầy đủ bằng nhiều ngôn ngữ. Bộ sưu tập web không chính thức gồm Pixel Dungeon và các biến thể.',
    language: 'Ngôn ngữ',
    unreviewed: 'Một phần chưa được người bản ngữ rà soát',
    close: 'Đóng',
    sourceCode: 'Mã nguồn của bản này',
    licenses: 'Giấy phép',
    unofficial:
      'Đây là dự án không chính thức của người hâm mộ, không liên quan đến Watabou hay tác giả các biến thể.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Chơi',
    wiki: 'Wiki',
    portedFrom: 'Chuyển thể từ {game}',
  },
} satisfies Translation<typeof en, 'vi'>;
