import { strict as assert } from 'node:assert';
import { readFileSync, writeFileSync } from 'node:fs';
import { LANGUAGE_CODES } from '../src/shared/languages.ts';

const lines = {
  en: 'This setting appears only when you open the dungeon directly in a browser that supports WebMCP. It is off by default. Allowing actions may cause your death or change your saved game.',
  'zh-Hans': '只有支持 WebMCP 的浏览器在直接打开地牢时才提供这一项。默认关闭，允许操作可能导致死亡或改动存档。',
  'zh-Hant': '只有在支援 WebMCP 的瀏覽器中直接開啟地牢，才會顯示此選項。預設關閉，允許操作可能導致死亡或變更存檔。',
  ja: 'WebMCP 対応のブラウザでダンジョンを直接開いたときだけ表示されます。初期設定はオフです。操作を許可すると、死亡やセーブデータの変更につながるおそれがあります。',
  ko: 'WebMCP를 지원하는 브라우저에서 던전을 직접 열 때만 이 설정이 표시됩니다. 기본값은 끔입니다. 조작을 허용하면 사망하거나 저장 데이터가 바뀔 수 있습니다.',
  ru: 'Эта настройка видна, только если открыть подземелье напрямую в браузере с поддержкой WebMCP. По умолчанию выключена. Разрешив действия, вы рискуете погибнуть или изменить сохранение.',
  de: 'Diese Option erscheint nur, wenn du den Dungeon direkt in einem Browser mit WebMCP-Unterstützung öffnest. Sie ist standardmäßig aus. Erlaubte Aktionen können zum Tod führen oder deinen Spielstand ändern.',
  fr: "Cette option apparaît uniquement si vous ouvrez le donjon directement dans un navigateur compatible avec WebMCP. Elle est désactivée par défaut. Autoriser les actions peut causer votre mort ou modifier votre sauvegarde.",
  es: 'Esta opción solo aparece si abres la mazmorra directamente en un navegador compatible con WebMCP. Está desactivada por defecto. Permitir acciones puede causar tu muerte o cambiar la partida guardada.',
  'pt-BR': 'Esta opção só aparece ao abrir a masmorra diretamente em um navegador com suporte a WebMCP. Vem desativada por padrão. Permitir ações pode causar sua morte ou alterar o jogo salvo.',
  it: 'Questa opzione appare solo se apri il dungeon direttamente in un browser che supporta WebMCP. È disattivata per impostazione predefinita. Consentire azioni può causare la tua morte o modificare il salvataggio.',
  nl: 'Deze optie verschijnt alleen als je de kerker rechtstreeks opent in een browser die WebMCP ondersteunt. Standaard uit. Acties toestaan kan je dood betekenen of je opgeslagen spel wijzigen.',
  pl: 'Ta opcja pojawia się tylko po otwarciu lochów bezpośrednio w przeglądarce obsługującej WebMCP. Domyślnie jest wyłączona. Zezwolenie na działania może spowodować twoją śmierć lub zmienić zapis gry.',
  uk: 'Цей параметр видно, лише якщо відкрити підземелля напряму в браузері з підтримкою WebMCP. За замовчуванням вимкнено. Дозвіл на дії може призвести до загибелі або зміни збереженої гри.',
  tr: 'Bu seçenek yalnızca zindanı doğrudan WebMCP destekleyen bir tarayıcıda açtığında görünür. Varsayılan olarak kapalıdır. Eylemlere izin vermek ölmene veya oyun kaydının değişmesine yol açabilir.',
  el: 'Η επιλογή εμφανίζεται μόνο αν ανοίξεις την κατακόμβη απευθείας σε πρόγραμμα περιήγησης που υποστηρίζει WebMCP. Είναι ανενεργή από προεπιλογή. Αν επιτρέψεις ενέργειες, μπορεί να πεθάνεις ή να αλλάξει η αποθηκευμένη παρτίδα.',
  hu: 'Ez a beállítás csak akkor látható, ha közvetlenül egy WebMCP-t támogató böngészőben nyitod meg a kazamatát. Alapból ki van kapcsolva. A műveletek engedélyezése a halálodat okozhatja vagy módosíthatja a mentésedet.',
  id: 'Opsi ini hanya muncul jika kamu membuka dungeon langsung di browser yang mendukung WebMCP. Secara bawaan, opsi ini nonaktif. Mengizinkan aksi bisa membuatmu mati atau mengubah data simpanan.',
  ms: 'Pilihan ini hanya muncul jika anda membuka kurungan bawah tanah terus dalam pelayar yang menyokong WebMCP. Secara lalai, pilihan ini dimatikan. Membenarkan tindakan boleh menyebabkan kematian atau mengubah data permainan yang disimpan.',
  vi: 'Tùy chọn này chỉ hiện khi bạn mở trực tiếp hầm ngục trong trình duyệt hỗ trợ WebMCP. Mặc định là tắt. Cho phép thao tác có thể khiến bạn chết hoặc thay đổi bản lưu.',
  cs: 'Tato volba se zobrazí, jen když otevřeš kobku přímo v prohlížeči s podporou WebMCP. Ve výchozím stavu je vypnutá. Povolení akcí může způsobit tvou smrt nebo změnit uloženou hru.',
  sv: 'Alternativet visas bara om du öppnar fängelsehålan direkt i en webbläsare som stöder WebMCP. Det är avstängt som standard. Tillåtna åtgärder kan orsaka din död eller ändra ditt sparade spel.',
  be: 'Гэта налада бачная, толькі калі адкрыць падзямелле наўпрост у браўзеры з падтрымкай WebMCP. Па змаўчанні яна выключана. Дазвол на дзеянні можа прывесці да гібелі або змены захаванай гульні.',
  eo: 'Ĉi tiu opcio aperas nur se vi malfermas la labirinton rekte en retumilo kiu subtenas WebMCP. Ĝi estas defaŭlte malŝaltita. Permesi agojn povas kaŭzi vian morton aŭ ŝanĝi la konservitan ludon.',
  ar: 'لا يظهر هذا الخيار إلا عند فتح الزنزانة مباشرة في متصفح يدعم WebMCP. وهو متوقف افتراضيا. قد يؤدي السماح بالإجراءات إلى موتك أو تغيير اللعبة المحفوظة.',
  he: 'האפשרות מוצגת רק כשפותחים את המבוך ישירות בדפדפן שתומך ב־WebMCP. היא כבויה כברירת מחדל. מתן הרשאה לפעולות עלול לגרום למותך או לשנות את המשחק השמור.',
};

assert.deepEqual(Object.keys(lines),LANGUAGE_CODES);
const dir = 'src/ui/webmcp/i18n';
const changes = new Map();
for (const code of LANGUAGE_CODES) {
  const file = `${dir}/${code}.ts`, src = `${dir}/${code==='en'?'':code+'.'}sources.ts`;
  const text = readFileSync(file,'utf8'), meta = readFileSync(src,'utf8');
  assert.ok(!text.includes('availability:') && !meta.includes('WebMcp.availability'));
  const reason = code==='en' ? '说明 WebMCP 设置的显示条件、默认关闭状态和允许操作的风险' : code==='zh-Hans' ? '本项目自写的文字' : '自译，未经母语者审校';
  const next = text.replace(/(    trial: [^\r\n]+,\r?\n)/,`$1    availability: ${JSON.stringify(lines[code])},\n`);
  const info = meta.replace(/(  'WebMcp.trial': [^\r\n]+,\r?\n)/,`$1  'WebMcp.availability': { own: '${reason}' },\n`);
  assert.ok(next.includes('    availability:') && info.includes('WebMcp.availability'));
  changes.set(file,next);
  changes.set(src,info);
}
for (const [file,text] of changes) writeFileSync(file,text);
