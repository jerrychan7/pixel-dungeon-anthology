// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Ngôn ngữ',
    saveFailed: 'Không lưu được trò chơi nên chưa đổi ngôn ngữ.',
    unreviewed: 'Một phần chưa được người bản ngữ rà soát',
    cancel: 'Hủy',
    keep: 'Không đổi ngôn ngữ',
    reload: 'Tải lại trang',
  },
  WndItem: {
    durability: 'Độ bền',
  },
  WndHero: {
    catalogus: 'Danh mục',
    hero: 'Nhân vật',
    stats: 'Chỉ số',
    buffs: 'Hiệu ứng',
    journal: 'Sổ tay',
    strength: 'Sức mạnh',
    health: 'Máu',
    experience: 'Kinh nghiệm',
    goldCollected: 'Tổng vàng',
    maximumDepth: 'Tầng sâu nhất',
  },
  WndCatalogus: {
    title: 'Danh mục',
    potions: 'Thuốc',
    scrolls: 'Cuộn giấy',
  },
  BadgesList: {
    title: 'Huy hiệu',
  },
  WndBag: {
    bags: 'Túi',
    backpack: 'Ba lô',
    noWeapon: 'không có vũ khí',
    noArmor: 'không có giáp',
    noRing: 'không có nhẫn',
  },
  WndBlacksmith: {
    name: 'Thợ rèn troll',
    prompt:
      'Được, thỏa thuận là thỏa thuận, ta có thể làm thế này cho ngươi: ta rèn lại 2 vật phẩm thành 1 vật phẩm chất lượng tốt hơn.',
    select: 'Chọn vật phẩm để rèn lại',
    firstItem: 'vật phẩm thứ nhất',
    secondItem: 'vật phẩm thứ hai',
    reforge: 'Rèn lại chúng',
  },
  WndChallenges: {
    title: 'Thử thách',
  },
  WndClass: {
    mastery: 'Tinh thông',
  },
  WndError: {
    title: 'LỖI',
  },
  WndGame: {
    menuLabel: 'Menu',
    settings: 'Cài đặt',
    challenges: 'Thử thách',
    start: 'Bắt đầu trò chơi mới',
    rankings: 'Xếp hạng',
    mainMenu: 'Menu chính',
    return: 'Trở lại trò chơi',
  },
  WndJournal: {
    title: 'Sổ tay',
  },
  WndStory: {
    label: 'Cốt truyện',
  },
  WndRanking: {
    label: 'Xếp hạng',
    stats: 'Chỉ số',
    items: 'Đồ',
    badges: 'Huy hiệu',
    levelTitle: 'Cấp {level} {className}',
    challenges: 'Thử thách',
    strength: 'Sức mạnh',
    health: 'Máu',
    gameDuration: 'Thời lượng trò chơi',
    maximumDepth: 'Tầng sâu nhất',
    mobsKilled: 'Sinh vật đã tiêu diệt',
    goldCollected: 'Tổng vàng',
    foodEaten: 'Thức ăn đã ăn',
    potionsCooked: 'Thuốc đã nấu',
    ankhsUsed: 'Số Ankh đã dùng',
    error: 'Không thể tải thêm thông tin',
  },
  WndSettings: {
    label: 'Cài đặt',
    zoomOut: 'Thu nhỏ',
    defaultZoom: 'Thu phóng mặc định',
    zoomIn: 'Phóng to',
    scaleUp: 'Phóng to giao diện',
    immersive: 'Chế độ toàn màn hình',
    brightness: 'Độ sáng',
    quickslot: 'Ô dùng nhanh thứ hai',
    music: 'Nhạc',
    sound: 'Hiệu ứng âm thanh',
    agent: 'Cho AI trong trình duyệt xem và chơi',
  },
  WndLicenses: {
    originalGame: 'Trò chơi gốc',
    translations: 'Bản dịch',
    languageIcon: 'Biểu tượng nút ngôn ngữ',
    fonts: 'Phông chữ',
    libraries: 'Thư viện',
    fullRecord: 'Bản ghi giấy phép đầy đủ',
    loading: 'Đang tải…',
    loadFailed: 'Không tải được nội dung giấy phép.',
    openFile: 'Mở tệp',
  },
} satisfies Translation<typeof en, 'vi'>;
