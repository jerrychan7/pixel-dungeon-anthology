// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Thông tin',
    text: 'Mã nguồn & đồ họa: Watabou\nÂm nhạc: Cube_Code\n\nTrò chơi này lấy cảm hứng từ Brogue của Brian Walker. Hãy thử nó trên Windows, Mac OS hoặc Linux - tuyệt lắm! ;)\n\nMời ghé trang web chính thức để biết thêm:',
    portedFrom: 'Chuyển thể từ {game}',
    edition:
      'Bản này là bản viết lại từ đầu Pixel Dungeon bằng TypeScript, phát hành theo GPLv3. Đồ họa lấy từ Pixel Dungeon của Watabou (GPLv3), được gộp vào một hình và chuyển sang WebP.',
    translations:
      'Bản dịch lấy từ Shattered Pixel Dungeon, Easier Sprouted PD và Remixed Dungeon, có sửa đổi và bổ sung.',
  },
  AmuletScene: {
    amulet: 'Bùa Yendor',
    text: 'Cuối cùng bạn đã cầm được nó trong tay, Bùa Yendor. Dùng sức mạnh của nó bạn có thể chiếm lấy thế giới hoặc mang lại hòa bình và thịnh vượng cho mọi người hoặc bất cứ điều gì khác. Dù sao, cuộc sống của bạn sẽ thay đổi mãi mãi và trò chơi này sẽ kết thúc tại đây. Hoặc bạn có thể tiếp tục là một người phàm một chút nữa.',
    exit: 'Kết thúc thôi nào',
    stay: 'Tôi chưa xong',
  },
  BadgesScene: {
    title: 'Huy hiệu của bạn',
    locked: 'Huy hiệu chưa mở',
  },
  ExitButton: {
    back: 'Quay lại',
  },
  InterlevelScene: {
    descending: 'Đang đi xuống...',
    ascending: 'Đang đi lên...',
    loading: 'Đang tải...',
    resurrecting: 'Đang hồi sinh...',
    returning: 'Đang quay lại...',
    falling: 'Đang rơi...',
    fileNotFound: 'Không tìm thấy tập tin. Vì lý do nào đó.',
    error: 'Đã có lỗi xảy ra...',
  },
  RankingsScene: {
    title: 'Bảng xếp hạng',
    noGames: 'Không có lần chơi nào.',
    total: 'Số lần chơi: ',
    noInfo: 'Không có thông tin thêm',
    unreadable: 'Không đọc được bảng xếp hạng.',
  },
  StartScene: {
    selectHero: 'Chọn nhân vật',
    challenges: 'Thử thách',
    unlock: 'Để mở khóa lớp nhân vật này, hãy hạ con trùm thứ 3 bằng bất kỳ lớp nào khác',
    load: 'Tải Trò Chơi',
    newGame: 'Trò chơi mới',
    erase: 'Xóa trò chơi hiện tại',
    depthLevel: 'Tầng: {depth}, cấp: {level}',
    really: 'Bạn có thực sự muốn bắt đầu một trò chơi mới không?',
    warning: 'Tiến trình trò chơi hiện tại sẽ bị xóa.',
    yes: 'Có, bắt đầu trò chơi mới',
    no: 'Không, quay về menu chính',
    winTheGame: 'Để mở khóa "Thử thách", hãy thắng trò chơi với bất kỳ lớp nhân vật nào.',
    damagedSave:
      'Không đọc được trò chơi đã lưu của lớp này. Một bản sao sẽ được giữ lại khi bạn bắt đầu trò chơi mới.',
  },
  SurfaceScene: {
    pet: 'Thú cưng',
    gameOver: 'Trò chơi kết thúc',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Chơi',
    rankings: 'Xếp hạng',
    badges: 'Huy hiệu',
    about: 'Thông tin',
    settings: 'Cài đặt',
    exit: 'Thoát trò chơi',
    stay: 'Ở lại',
    leaveAnyway: 'Vẫn rời đi',
  },
} satisfies Translation<typeof en, 'vi'>;
