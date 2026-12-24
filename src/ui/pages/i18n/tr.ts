// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Hakkında',
    text: "Kod ve grafikler: Watabou\nMüzik: Cube_Code\n\nBu oyun Brian Walker'ın Brogue oyunundan esinlendi. Windows, Mac OS veya Linux'ta dene, harika! ;)\n\nEk bilgi için lütfen resmî siteyi ziyaret et:",
    portedFrom: '{game} sürümünden uyarlandı',
    edition:
      "Bu sürüm, Pixel Dungeon'ın TypeScript ile baştan yazılmış halidir ve GPLv3 ile yayımlanmıştır. Grafikler Watabou'nun Pixel Dungeon'ından (GPLv3) alınıp tek görselde birleştirilmiş ve WebP'ye dönüştürülmüştür.",
    translations:
      "Çeviriler Shattered Pixel Dungeon, Easier Sprouted PD ve Remixed Dungeon'dan alınmış, değişiklik ve eklemeler yapılmıştır.",
  },
  AmuletScene: {
    amulet: "Yendor'un Muskası",
    text: "Sonunda o ellerinde: Yendor'un Muskası. Gücüyle dünyayı ele geçirebilir, insanlara barış ve refah getirebilir ya da her neyse, onu yapabilirsin. Ne olursa olsun, hayatın sonsuza dek değişecek ve bu oyun burada bitecek. Ya da biraz daha sıradan bir ölümlü olarak kalabilirsin.",
    exit: 'Bugünlük bu kadar',
    stay: 'Henüz işim bitmedi',
  },
  BadgesScene: { title: 'Rozetlerin', locked: 'Kilitli rozet' },
  ExitButton: { back: 'Geri' },
  InterlevelScene: {
    descending: 'İniliyor...',
    ascending: 'Çıkılıyor...',
    loading: 'Yükleniyor...',
    resurrecting: 'Diriliyor...',
    returning: 'Geri dönülüyor...',
    falling: 'Düşülüyor...',
    fileNotFound: 'Dosya bulunamadı. Bir nedenden ötürü...',
    error: 'Bir şeyler ters gitti...',
  },
  RankingsScene: {
    title: 'Yüksek Skorlar',
    noGames: 'Henüz hiç oyun oynanmadı.',
    total: 'Oynanan Oyunlar: ',
    noInfo: 'Ek bilgi yok',
    unreadable: 'Sıralama okunamadı.',
  },
  StartScene: {
    selectHero: 'Kahramanını seç',
    challenges: 'Meydan Okumalar',
    unlock: 'Bu kahraman sınıfını açmak için 3. baş düşmanı başka bir sınıfla yen',
    load: 'Oyunu Yükle',
    newGame: 'Yeni Oyun',
    erase: 'Şu anki oyunu sil',
    depthLevel: 'Kat: {depth}, seviye: {level}',
    really: 'Gerçekten yeni oyuna başlamak istiyor musun?',
    warning: 'Şu anki oyun ilerlemen silinecek.',
    yes: 'Evet, yeni oyun başlat',
    no: 'Hayır, ana menüye dön',
    winTheGame: '"Meydan Okumalar"ı açmak için oyunu herhangi bir kahraman sınıfıyla kazan.',
    damagedSave:
      'Bu sınıfın kayıtlı oyunu okunamıyor. Yeni oyun başlattığında bir kopyası saklanacak.',
  },
  SurfaceScene: { pet: 'Evcil hayvan', gameOver: 'Oyun Bitti' },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Oyna',
    rankings: 'Sıralama',
    badges: 'Rozetler',
    about: 'Hakkında',
    settings: 'Ayarlar',
    exit: 'Oyundan Çık',
    stay: 'Kal',
    leaveAnyway: 'Yine de çık',
  },
} satisfies Translation<typeof en, 'tr'>;
