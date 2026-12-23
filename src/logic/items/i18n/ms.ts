// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Beg galas anda terlalu penuh untuk {item}',
    throwPrompt: 'Pilih arah lontaran',
    broken: 'Kerana terlalu kerap digunakan, {item} anda telah rosak.',
    goingToBreak: 'Kerana terlalu kerap digunakan, {item} anda akan rosak tidak lama lagi.',
  },
  Amulet: {
    name: 'Azimat Yendor',
    info: 'Azimat Yendor ialah artifak paling berkuasa yang diketahui, tetapi asal usulnya tidak diketahui. Dikatakan azimat ini mampu menunaikan apa jua hajat jika tekad pemiliknya cukup kuat untuk "memujuknya".',
  },
  Ankh: {
    name: 'Ankh',
    info: 'Lambang keabadian purba ini memberi keupayaan untuk hidup semula selepas mati. Apabila dibangkitkan, semua item yang tidak dipakai akan hilang.',
  },
  ArmorKit: {
    selectArmor: 'Pilih zirah untuk dinaik taraf',
    upgraded: 'anda menggunakan kit zirah untuk menaik taraf {item} anda',
    name: 'kit zirah',
    info: 'Dengan kit alatan dan bahan kecil ini, sesiapa pun boleh mengubah apa jua zirah menjadi "zirah epik", yang mengekalkan semua sifat zirah asal di samping memberi pemakainya keupayaan istimewa mengikut kelasnya. Tidak perlu kemahiran menjahit, mengolah kulit atau menempa.',
  },
  Bomb: {
    name: 'bom',
    killed: 'Anda membunuh diri sendiri dengan bom...',
    info: 'Ini bom yang agak kecil, diisi serbuk letupan hitam. Mudahnya, sumbunya menyala sendiri apabila bom dilontarkan.',
  },
  DewVial: {
    autoDrink: 'Bebuli embun telah dihabiskan untuk memulihkan luka anda.',
    collected: 'Anda mengumpul setitis embun ke dalam bebuli embun anda.',
    full: 'Bebuli embun anda telah penuh!',
    empty: 'Bebuli embun telah kosong!',
    name: 'bebuli embun',
    info: 'Anda boleh menyimpan lebihan embun ke dalam bebuli kecil ini untuk diminum jika diperlukan. Jika bebuli penuh, embunnya akan diminum secara automatik ketika nyawa anda terancam.',
  },
  Dewdrop: {
    name: 'titisan embun',
    info: 'Titisan embun yang jernih.',
  },
  EquipableItem: {
    unequipCursed: 'Anda tidak boleh menanggalkan {item} yang disumpah!',
  },
  Gold: {
    name: 'emas',
    collect: 'Kutip syiling emas untuk digunakan semasa membeli-belah di kedai.',
    pile: 'Selonggok {amount} syiling emas. {hint}',
    one: 'Sekeping syiling emas. {hint}',
  },
  Heap: {
    mimic: 'Ini ialah mimik!',
  },
  Honeypot: {
    name: 'pot madu',
    info: 'Tidak banyak madu dalam pot kecil ini, tetapi ada seekor lebah emas di dalamnya yang enggan keluar.',
  },
  KindOfWeapon: {
    equipCursed: 'anda mengerenyit apabila genggaman anda tanpa sengaja mencengkam {item} anda',
  },
  LloydsBeacon: {
    preventing: 'Aura sihir kuat di tempat ini menghalang anda menggunakan suar Lloyd!',
    creatures:
      'Aura batin makhluk berhampiran tidak membenarkan anda menggunakan suar Lloyd buat masa ini.',
    set: 'Suar Lloyd berjaya ditetapkan di lokasi semasa anda; kini anda boleh kembali ke sini bila-bila masa.',
    info: 'Suar Lloyd ialah peranti sihir rumit, yang membolehkan anda kembali ke tempat yang pernah anda lalui.',
    setAt: '\n\nSuar ini telah ditetapkan di suatu tempat di aras {depth} Pixel Dungeon.',
    name: 'suar Lloyd',
  },
  TomeOfMastery: {
    blinded: 'Anda tidak boleh membaca semasa buta',
    mastery: 'Laluan mana yang anda mahu ikut?',
    decideLater: 'Saya fikirkan kemudian',
    remastery: 'Mahu bertukar pengkhususan kepada {way}?',
    ok: 'Ya, saya mahu bertukar',
    maybeLater: 'Mungkin nanti',
    remasteryName: 'Buku Kepakaran Semula',
    name: 'Buku Besar Kepakaran',
    info: 'Buku bersalut kulit lusuh ini tidaklah begitu tebal, tetapi entah mengapa anda rasa banyak yang boleh dipelajari daripadanya. Ingat, membacanya mungkin mengambil masa.',
    chosen: 'Anda telah memilih laluan {way}!',
  },
  Torch: {
    name: 'obor',
    info: 'Item yang amat diperlukan di Balai Setan, yang terkenal dengan pencahayaannya yang malap.',
  },
  Weightstone: {
    selectWeapon: 'Pilih satu senjata untuk diimbangkan',
    fast: 'anda mengimbangkan {item} anda supaya lebih pantas',
    accurate: 'anda mengimbangkan {item} anda supaya lebih tepat',
    choice: 'Bagaimana anda mahu seimbangkan {item} anda?',
    forSpeed: 'Untuk kelajuan',
    forAccuracy: 'Untuk ketepatan',
    cancel: 'Tak payah',
    name: 'batu timbang',
    info: 'Dengan batu timbang, anda boleh mengimbangkan senjata jarak dekat anda untuk menambah kelajuan atau ketepatannya.',
  },
  Trade: {
    sale: 'UNTUK DIJUAL: {item} - {price}g',
    buy: 'Beli dengan harga {price}g',
    sell: 'Jual dengan harga {price}g',
    sellOne: 'Jual 1 dengan harga {price}g',
    sellAll: 'Jual semua dengan harga {price}g',
    cancel: 'Tak payah',
    sold: 'Anda menjual {item} anda dengan harga {price} emas',
    bought: 'Anda membeli {item} dengan harga {price} emas',
    selectItem: 'Pilih satu item untuk dijual',
  },
} satisfies Translation<typeof en, 'ms'>;
