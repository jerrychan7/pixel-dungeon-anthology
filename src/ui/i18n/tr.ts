// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'İÇ',
    drop: 'BIRAK',
    throw: 'FIRLAT',
    endTheGame: 'OYUNU BİTİR',
    apply: 'KULLAN',
    equip: 'KUŞAN',
    unequip: 'ÇIKAR',
    shatter: 'PARÇALA',
    set: 'KUR',
    return: 'GERİ DÖN',
    read: 'OKU',
    light: 'YAK',
    spectralBlades: 'HAYALET BIÇAKLAR',
    moltenEarth: 'ERİMİŞ TOPRAK',
    smokeBomb: 'DUMAN BOMBASI',
    heroicLeap: 'KAHRAMANCA ATILMA',
    open: 'AÇ',
    eat: 'YE',
    mine: 'KAZ',
    zap: 'ATEŞLE',
    merge: 'BİRLEŞTİR',
    disenchant: 'BÜYÜYÜ BOZ',
    reforge: 'DÖV',
    plant: 'EK',
  },
  About: { sourceCode: 'Bu sürümün kaynak kodu', licenses: 'Lisanslar' },
  Language: {
    loadFailed: '{name} yüklenemedi. İngilizce gösteriliyor.',
    retry: 'Tekrar dene',
    retrying: 'Tekrar deneniyor…',
    connectionFailed: '{name} yüklenemedi. Bağlantını kontrol et.',
    refresh: 'Oyun güncellendi. Lütfen sayfayı yenile.',
    close: 'Kapat',
  },
  App: {
    newVersion: 'Yeni sürüm hazır.',
    update: 'Güncelle',
    pageTitle: 'Pixel Dungeon Anthology: Web Sürümü',
    readingSaves: 'Kayıtlı oyunlar okunuyor...',
    loadingImages: 'Görseller yükleniyor',
    imageProgress: 'Görsel yükleme durumu',
    retry: 'Tekrar dene',
    slow: 'Bu uzun sürüyor. Beklemeye devam edebilir veya sayfayı yenileyebilirsin.',
    saveFailed: 'Oyun kaydedilemedi. Sayfayı şimdi kapatırsan ilerlemeni kaybedersin.',
    saveFull:
      'Kaydedilemedi: tarayıcı depolama alanı dolu. Biraz yer açın. Bu sitenin verilerini silmeyin, yoksa kayıtlarınız kaybolur.',
    close: 'Kapat',
    pageFailed: 'Sayfa yüklenemedi. Bağlantını kontrol edip tekrar dene.',
    newerSave:
      'Bu kayıt, oyunun daha yeni bir sürümü tarafından yazılmış. En son sürümü almak için sayfayı yenileyin. Kaydınız değiştirilmedi. Yeniledikten sonra hâlâ bunu görüyorsanız daha sonra tekrar deneyin.',
    refresh: 'Yenile',
  },
  Failure: {
    openSavesDetail: 'Tarayıcı, kayıtlı oyunlar veritabanını açamadı.',
    saveSlowDetail: 'Oyunun kaydedilmesi çok uzun sürüyor.',
    seeConsole: 'Ayrıntılar tarayıcı konsolunda.',
    startFailed: 'Oyun başlatılamadı. Lütfen sayfayı yenile.',
    unsupported: 'Bu tarayıcı oyunu çalıştıramıyor.',
    unsupportedDetail:
      'Tarayıcıda kaydetme için gereken özellikler (navigator.locks ve IndexedDB) yok. Bu, tarayıcı çok eskiyse veya oyun yerel ağdaki bir http adresinden açıldıysa olur: https ya da localhost kullan.',
    tooOldDetail: 'Bu tarayıcı çok eski. Lütfen güncelle veya başka bir tarayıcı kullan.',
    readSaves: 'Kayıtlı oyunlar okunamadı.',
    openElsewhere: "Oyun zaten başka bir sekmede açık. Onu kapatıp Tekrar dene'ye bas.",
    images: 'Görseller yüklenemedi. Tekrar denemek işe yaramazsa lütfen sayfayı yenile.',
    imagesDetail: 'Yüklenemeyen görseller: {count} ({names}).',
    crashed: 'Oyunda bir sorun oluştu. Lütfen sayfayı yenile.',
    screen: 'Ekranda bir sorun oluştu. Lütfen sayfayı yenile.',
    screenStart: 'Ekran başlatılamadı.',
    webgl2:
      'Bu tarayıcı WebGL2 açamıyor, bu yüzden zindan çizilemiyor. Daha yeni bir tarayıcı kullan veya tarayıcı ayarlarından donanım hızlandırmayı aç.',
    endRun: 'Bu oyun sonlandırılırken bir sorun oluştu. Lütfen sayfayı yenile.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'tr'>;
