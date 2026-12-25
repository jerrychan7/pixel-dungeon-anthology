// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'UỐNG',
    drop: 'THẢ',
    throw: 'NÉM',
    endTheGame: 'KẾT THÚC TRÒ CHƠI',
    apply: 'DÙNG',
    equip: 'TRANG BỊ',
    unequip: 'THÁO',
    shatter: 'LÀM VỠ',
    set: 'ĐẶT',
    return: 'VỀ',
    read: 'ĐỌC',
    light: 'THẮP',
    spectralBlades: 'DAO MA',
    moltenEarth: 'ĐẤT NÓNG CHẢY',
    smokeBomb: 'BOM KHÓI',
    heroicLeap: 'NHẢY ANH DŨNG',
    open: 'MỞ',
    eat: 'ĂN',
    mine: 'ĐÀO MỎ',
    zap: 'BẮN',
    merge: 'HỢP NHẤT',
    disenchant: 'GIẢI PHÉP',
    reforge: 'RÈN LẠI',
    plant: 'TRỒNG',
  },
  About: {
    sourceCode: 'Mã nguồn của bản này',
    licenses: 'Giấy phép',
  },
  Language: {
    loadFailed: 'Không tải được {name}. Đang hiển thị tiếng Anh.',
    retry: 'Thử lại',
    retrying: 'Đang thử lại…',
    connectionFailed: 'Không tải được {name}. Hãy kiểm tra kết nối.',
    refresh: 'Trò chơi đã được cập nhật. Hãy tải lại trang.',
    close: 'Đóng',
  },
  App: {
    newVersion: 'Phiên bản mới đã sẵn sàng.',
    update: 'Cập nhật',
    pageTitle: 'Pixel Dungeon Anthology: Bản web',
    readingSaves: 'Đang đọc các trò chơi đã lưu...',
    loadingImages: 'Đang tải hình ảnh',
    imageProgress: 'Tiến độ tải hình ảnh',
    retry: 'Thử lại',
    slow: 'Việc này đang mất nhiều thời gian. Bạn có thể đợi tiếp hoặc tải lại trang.',
    saveFailed: 'Không lưu được trò chơi. Nếu đóng trang bây giờ, bạn sẽ mất tiến trình.',
    saveFull:
      'Không lưu được: bộ nhớ của trình duyệt đã đầy. Hãy giải phóng bớt dung lượng. Đừng xóa dữ liệu của trang này, nếu không bạn sẽ mất bản lưu.',
    close: 'Đóng',
    pageFailed: 'Không tải được trang. Hãy kiểm tra kết nối rồi thử lại.',
    newerSave:
      'Bản lưu này được ghi bởi một phiên bản mới hơn của trò chơi. Hãy tải lại trang để nhận phiên bản mới nhất. Bản lưu của bạn không bị thay đổi. Nếu tải lại rồi vẫn thấy thông báo này, hãy thử lại sau.',
    refresh: 'Tải lại',
  },
  Failure: {
    openSavesDetail: 'Trình duyệt không mở được cơ sở dữ liệu lưu trò chơi.',
    saveSlowDetail: 'Việc lưu trò chơi đang mất quá nhiều thời gian.',
    seeConsole: 'Chi tiết có trong bảng điều khiển của trình duyệt.',
    startFailed: 'Trò chơi không khởi động được. Hãy tải lại trang.',
    unsupported: 'Trình duyệt này không chạy được trò chơi.',
    unsupportedDetail:
      'Trình duyệt thiếu những tính năng cần để lưu trò chơi (navigator.locks và IndexedDB). Điều này xảy ra khi trình duyệt quá cũ, hoặc khi mở trò chơi từ địa chỉ http trong mạng nội bộ: hãy dùng https hoặc localhost.',
    tooOldDetail: 'Trình duyệt này quá cũ. Hãy cập nhật hoặc dùng trình duyệt khác.',
    readSaves: 'Không đọc được các trò chơi đã lưu.',
    openElsewhere: 'Trò chơi đang mở ở một thẻ khác. Hãy đóng thẻ đó rồi nhấn Thử lại.',
    images: 'Không tải được hình ảnh. Nếu thử lại không được, hãy tải lại trang.',
    imagesDetail: 'Hình ảnh không tải được: {count} ({names}).',
    crashed: 'Trò chơi đã gặp lỗi. Hãy tải lại trang.',
    screen: 'Màn hình đã gặp lỗi. Hãy tải lại trang.',
    screenStart: 'Không khởi động được màn hình.',
    webgl2:
      'Trình duyệt này không mở được WebGL2 nên không thể vẽ hầm ngục. Hãy dùng trình duyệt mới hơn, hoặc bật tăng tốc phần cứng trong cài đặt trình duyệt.',
    endRun: 'Đã xảy ra lỗi khi kết thúc lượt chơi này. Hãy tải lại trang.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'vi'>;
