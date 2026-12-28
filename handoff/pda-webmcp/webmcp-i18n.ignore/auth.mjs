import { strict as assert } from 'node:assert';
import { readFileSync, writeFileSync } from 'node:fs';
import { LANGUAGE_CODES } from '../src/shared/languages.ts';

const rows = {
  en: [
    'Off', 'Observe only', 'Allow actions', 'Confirm and enable',
    'Tools can read what you see: your health, adjacent tiles and the current window. The client may send this data elsewhere or log it. Stopping cannot take it back. Access lasts only for this run.',
    'Tools can keep acting in this run without asking again. They can use items and make choices. They may spend gold, get you killed or change your saved game. Enable now?',
  ],
  'zh-Hans': [
    '关闭', '仅观察', '允许操作', '确认开启',
    '工具可读取你能看到的生命值、邻格和当前窗口，客户端可能外发或记录；停止无法收回。仅本局有效。',
    '本局允许工具连续操作，包括使用物品和作出选择，不再逐项询问。可能消费金币、导致死亡或修改存档。确认开启吗？',
  ],
  'zh-Hant': [
    '關閉', '僅觀察', '允許操作', '確認啟用',
    '工具可讀取你看得到的生命值、相鄰格子和目前的視窗。用戶端可能將資料傳到外部或記錄下來，停止後也無法收回。僅限本局。',
    '本局允許工具連續操作，包括使用物品和做出選擇，不再逐一詢問。可能會花費金幣、導致死亡或變更存檔。確定要啟用嗎？',
  ],
  ja: [
    'オフ', '観察のみ', '操作を許可', '確認して有効にする',
    'ツールは画面に見えている体力、隣のマス、現在のウィンドウを読み取れます。クライアントがデータを外部に送信したり記録したりする場合があります。停止しても取り消せません。今回のプレイでのみ有効です。',
    '今回のプレイ中、ツールはその都度確認せずに連続で操作できます。アイテムの使用や選択も含みます。ゴールドの消費、死亡、セーブデータの変更につながるおそれがあります。有効にしますか？',
  ],
  ko: [
    '끔', '관찰만 허용', '조작 허용', '확인 후 켜기',
    '도구는 화면에 보이는 체력과 옆 칸, 현재 창을 읽을 수 있습니다. 클라이언트가 이 데이터를 외부로 보내거나 기록할 수 있습니다. 중지해도 되돌릴 수 없습니다. 이번 게임에만 적용됩니다.',
    '이번 게임에서는 도구가 매번 묻지 않고 연속으로 조작할 수 있습니다. 아이템을 사용하거나 선택을 내릴 수도 있습니다. 금화를 소모하거나 사망하거나 저장 데이터가 바뀔 수 있습니다. 켜시겠습니까?',
  ],
  ru: [
    'Выкл.', 'Только наблюдение', 'Разрешить действия', 'Подтвердить и включить',
    'Инструменты видят то же, что и вы: здоровье, соседние клетки и текущее окно. Клиент может передать эти данные другим или записать их. Остановка этого не отменит. Доступ действует только в этой игре.',
    'В этой игре инструменты смогут действовать подряд без новых подтверждений, в том числе использовать предметы и делать выбор. Это может привести к трате золота, гибели или изменению сохранения. Включить?',
  ],
  de: [
    'Aus', 'Nur beobachten', 'Aktionen erlauben', 'Bestätigen und aktivieren',
    'Tools sehen, was du siehst: deine Lebenspunkte, Nachbarfelder und das aktuelle Fenster. Der Client kann diese Daten weitergeben oder speichern. Ein Stopp macht das nicht rückgängig. Der Zugriff gilt nur für dieses Spiel.',
    'In diesem Spiel dürfen Tools ohne weitere Rückfragen nacheinander handeln, auch Gegenstände verwenden und Entscheidungen treffen. Das kann Gold kosten, zum Tod führen oder deinen Spielstand ändern. Aktivieren?',
  ],
  fr: [
    'Désactivé', 'Observation seule', 'Autoriser les actions', 'Confirmer et activer',
    "Les outils voient ce qui est affiché : vos PV, les cases voisines et la fenêtre active. Le client peut transmettre ou enregistrer ces données. L'arrêt ne les efface pas. Accès limité à cette partie.",
    "Dans cette partie, les outils pourront enchaîner les actions sans redemander votre accord, y compris utiliser des objets et faire des choix. Cela peut coûter de l'or, causer votre mort ou modifier votre sauvegarde. Activer ?",
  ],
  es: [
    'Desactivado', 'Solo observar', 'Permitir acciones', 'Confirmar y activar',
    'Las herramientas ven lo que ves: tu vida, las casillas adyacentes y la ventana actual. El cliente puede enviar estos datos a terceros o registrarlos. Detener el acceso no los borra. Solo para esta partida.',
    'En esta partida, las herramientas podrán actuar de forma continua sin volver a preguntar, incluso usar objetos y tomar decisiones. Podrían gastar oro, causar tu muerte o cambiar la partida guardada. ¿Activar?',
  ],
  'pt-BR': [
    'Desativado', 'Só observar', 'Permitir ações', 'Confirmar e ativar',
    'As ferramentas veem o que você vê: sua vida, as células vizinhas e a janela atual. O cliente pode enviar esses dados a terceiros ou registrá-los. Interromper o acesso não os apaga. Só vale nesta partida.',
    'Nesta partida, as ferramentas poderão agir em sequência sem perguntar de novo, inclusive usar itens e fazer escolhas. Isso pode gastar ouro, causar sua morte ou alterar o jogo salvo. Ativar?',
  ],
  it: [
    'Disattivato', 'Solo osservazione', 'Consenti azioni', 'Conferma e attiva',
    "Gli strumenti vedono ciò che vedi: la tua salute, le caselle adiacenti e la finestra attuale. Il client può inviare questi dati a terzi o registrarli. Interrompere l'accesso non li cancella. Vale solo per questa partita.",
    'In questa partita gli strumenti potranno agire in sequenza senza chiedere altre conferme, anche per usare oggetti e fare scelte. Potrebbero spendere oro, causare la tua morte o modificare il salvataggio. Attivare?',
  ],
  nl: [
    'Uit', 'Alleen kijken', 'Acties toestaan', 'Bevestigen en inschakelen',
    'Tools zien wat jij ziet: je gezondheid, aangrenzende vakjes en het huidige venster. De client kan die gegevens doorsturen of opslaan. Stoppen maakt dit niet ongedaan. Alleen voor dit spel.',
    'In dit spel mogen tools achter elkaar handelen zonder opnieuw te vragen. Ze mogen ook voorwerpen gebruiken en keuzes maken. Dat kan goud kosten, je dood betekenen of je opgeslagen spel wijzigen. Inschakelen?',
  ],
  pl: [
    'Wyłączone', 'Tylko obserwacja', 'Zezwól na działania', 'Potwierdź i włącz',
    'Narzędzia widzą to, co ty: stan zdrowia, sąsiednie pola i bieżące okno. Klient może przesłać te dane dalej lub je zapisać. Zatrzymanie tego nie cofnie. Dostęp tylko w tej grze.',
    'W tej grze narzędzia mogą wykonywać kolejne działania bez ponownego pytania o zgodę, w tym używać przedmiotów i dokonywać wyborów. Może to kosztować złoto, spowodować twoją śmierć lub zmienić zapis gry. Włączyć?',
  ],
  uk: [
    'Вимкнено', 'Лише спостереження', 'Дозволити дії', 'Підтвердити й увімкнути',
    "Інструменти бачать те ж, що й ви: здоров'я, сусідні клітинки й поточне вікно. Клієнт може передати ці дані іншим або записати їх. Зупинка цього не скасує. Доступ діє лише в цій грі.",
    'У цій грі інструменти зможуть діяти поспіль без повторного запиту згоди, зокрема використовувати предмети й робити вибір. Це може призвести до витрати золота, загибелі або зміни збереженої гри. Увімкнути?',
  ],
  tr: [
    'Kapalı', 'Yalnızca gözlem', 'Eylemlere izin ver', 'Onayla ve etkinleştir',
    'Araçlar ekranda gördüğün canı, bitişik kareleri ve geçerli pencereyi görebilir. İstemci bu verileri dışarı gönderebilir veya kaydedebilir. Erişimi durdurmak bunu geri almaz. Yalnızca bu oyun için geçerlidir.',
    'Bu oyunda araçlar tekrar sormadan art arda işlem yapabilir, eşya kullanabilir ve seçim yapabilir. Bu, altın harcanmasına, ölmene veya oyun kaydının değişmesine yol açabilir. Etkinleştirilsin mi?',
  ],
  el: [
    'Ανενεργό', 'Μόνο παρατήρηση', 'Να επιτρέπονται ενέργειες', 'Επιβεβαίωση και ενεργοποίηση',
    'Τα εργαλεία βλέπουν ό,τι βλέπεις: τη ζωή σου, τα διπλανά τετράγωνα και το τρέχον παράθυρο. Η εφαρμογή πελάτη μπορεί να στείλει αλλού ή να καταγράψει τα δεδομένα. Η διακοπή δεν το αναιρεί. Μόνο για αυτή την παρτίδα.',
    'Σε αυτή την παρτίδα τα εργαλεία μπορούν να ενεργούν διαδοχικά χωρίς να ξαναρωτούν, να χρησιμοποιούν αντικείμενα και να κάνουν επιλογές. Μπορεί να ξοδέψουν χρυσό, να προκαλέσουν τον θάνατό σου ή να αλλάξουν την αποθηκευμένη παρτίδα. Ενεργοποίηση;',
  ],
  hu: [
    'Ki', 'Csak megfigyelés', 'Műveletek engedélyezése', 'Jóváhagyás és bekapcsolás',
    'Az eszközök azt látják, amit te: az életerődet, a szomszédos mezőket és az aktuális ablakot. A kliens továbbíthatja vagy naplózhatja az adatokat. A leállítás ezt nem vonja vissza. Csak erre a játékra érvényes.',
    'Ebben a játékban az eszközök újabb kérdés nélkül sorban végezhetnek műveleteket, tárgyakat használhatnak és dönthetnek. Ez aranyba kerülhet, a halálodat okozhatja vagy módosíthatja a mentésedet. Bekapcsolod?',
  ],
  id: [
    'Nonaktif', 'Hanya amati', 'Izinkan aksi', 'Konfirmasi dan aktifkan',
    'Alat bisa melihat yang tampak di layar: HP-mu, petak di sebelahmu, dan jendela aktif. Klien bisa mengirim data ini ke luar atau mencatatnya. Menghentikan akses tidak membatalkannya. Hanya berlaku untuk permainan ini.',
    'Dalam permainan ini, alat bisa terus bertindak tanpa bertanya lagi, termasuk menggunakan barang dan membuat pilihan. Ini bisa menghabiskan emas, membuatmu mati, atau mengubah data simpanan. Aktifkan?',
  ],
  ms: [
    'Dimatikan', 'Pemerhatian sahaja', 'Benarkan tindakan', 'Sahkan dan aktifkan',
    'Alat boleh melihat apa yang anda lihat: mata hayat, petak bersebelahan dan tetingkap semasa. Klien boleh menghantar data ini ke luar atau merekodkannya. Menghentikan akses tidak memadamkan data itu. Untuk permainan ini sahaja.',
    'Dalam permainan ini, alat boleh terus bertindak tanpa bertanya lagi, termasuk menggunakan item dan membuat pilihan. Tindakan ini mungkin menggunakan emas, menyebabkan kematian atau mengubah data permainan yang disimpan. Aktifkan?',
  ],
  vi: [
    'Tắt', 'Chỉ quan sát', 'Cho phép thao tác', 'Xác nhận bật',
    'Công cụ có thể xem những gì bạn thấy: lượng máu, các ô liền kề và cửa sổ hiện tại. Máy khách có thể gửi dữ liệu này ra ngoài hoặc ghi lại. Dừng lại cũng không thể thu hồi dữ liệu. Chỉ có hiệu lực trong ván này.',
    'Trong ván này, công cụ có thể thao tác liên tục mà không hỏi lại, kể cả dùng vật phẩm và đưa ra lựa chọn. Việc này có thể tốn vàng, khiến bạn chết hoặc thay đổi bản lưu. Bật ngay?',
  ],
  cs: [
    'Vypnuto', 'Pouze pozorovat', 'Povolit akce', 'Potvrdit a zapnout',
    'Nástroje vidí to, co ty: zdraví, sousední políčka a aktuální okno. Klient může data odeslat jinam nebo je zaznamenat. Zastavením to nevrátíš zpět. Platí jen pro tuto hru.',
    'V této hře mohou nástroje provádět akce za sebou bez dalších dotazů, včetně používání předmětů a rozhodování. Mohou utratit zlato, způsobit tvou smrt nebo změnit uloženou hru. Zapnout?',
  ],
  sv: [
    'Av', 'Bara observera', 'Tillåt åtgärder', 'Bekräfta och aktivera',
    'Verktygen ser det du ser: din hälsa, angränsande rutor och det aktuella fönstret. Klienten kan skicka vidare eller logga dessa uppgifter. Ett stopp gör inte detta ogjort. Gäller bara den här omgången.',
    'Under den här omgången får verktygen fortsätta agera utan att fråga igen, även använda föremål och göra val. De kan spendera guld, orsaka din död eller ändra ditt sparade spel. Aktivera?',
  ],
  be: [
    'Выключана', 'Толькі назіранне', 'Дазволіць дзеянні', 'Пацвердзіць і ўключыць',
    'Інструменты бачаць тое ж, што і вы: здароўе, суседнія клеткі і бягучае акно. Кліент можа перадаць гэтыя даныя іншым або запісаць іх. Спыненне гэтага не адменіць. Доступ толькі на гэты забег.',
    'У гэтым забегу інструменты змогуць дзейнічаць запар без паўторных запытаў згоды, у тым ліку выкарыстоўваць прадметы і рабіць выбар. Гэта можа прывесці да выдаткаў золата, гібелі або змены захаванай гульні. Уключыць?',
  ],
  eo: [
    'Malŝaltita', 'Nur observi', 'Permesi agojn', 'Konfirmi kaj ŝalti',
    'La iloj vidas tion, kion vi vidas: vian sanon, apudajn ĉelojn kaj la nunan fenestron. La kliento povas plusendi aŭ registri la datumojn. Ĉesigo ne malfaras tion. Nur por ĉi tiu ludo.',
    'En ĉi tiu ludo la iloj povos agi sinsekve sen demandi denove, inkluzive de uzado de aĵoj kaj farado de elektoj. Ili povos elspezi oron, kaŭzi vian morton aŭ ŝanĝi la konservitan ludon. Ĉu ŝalti?',
  ],
  ar: [
    'متوقف', 'مراقبة فقط', 'السماح بالإجراءات', 'تأكيد التفعيل',
    'ترى الأدوات ما تراه على الشاشة: نقاط الصحة والخانات المجاورة والنافذة الحالية. قد يرسل برنامج العميل البيانات إلى جهة أخرى أو يسجلها. إيقاف الوصول لا يسترجعها. الإذن لهذه الجولة فقط.',
    'في هذه الجولة يمكن للأدوات تنفيذ إجراءات متتالية دون سؤالك مجددا، بما في ذلك استخدام الأغراض واتخاذ القرارات. قد تنفق الذهب أو تتسبب في موتك أو تغير اللعبة المحفوظة. هل تريد التفعيل؟',
  ],
  he: [
    'כבוי', 'צפייה בלבד', 'לאפשר פעולות', 'אישור והפעלה',
    'הכלים רואים את מה שמוצג לך: נקודות הבריאות, המשבצות הסמוכות והחלון הנוכחי. תוכנת הלקוח עשויה להעביר את הנתונים לגורם אחר או לתעד אותם. עצירת הגישה לא תמחק אותם. ההרשאה תקפה למשחק הזה בלבד.',
    'במשחק הזה הכלים יוכלו לפעול ברצף בלי לבקש אישור נוסף, כולל שימוש בפריטים וביצוע בחירות. הם עלולים לבזבז זהב, לגרום למותך או לשנות את המשחק השמור. להפעיל?',
  ],
};

const labels = ['off','read','operate','allow','notice','risk'];
const reasons = {
  title: '本项目新增的 WebMCP 权限入口和标题',
  notice: '说明本局读取范围、客户端可能外发或记录数据以及停止后无法收回',
  off: '关闭 WebMCP 工具',
  read: '仅允许 WebMCP 工具观察',
  operate: '允许 WebMCP 工具在本局连续操作',
  stop: '停止 WebMCP 授权',
  cancel: '取消开启 WebMCP',
  risk: '开启操作前说明工具不再逐项询问，可能花费金币、导致死亡或改动存档',
  allow: '确认开启所选的 WebMCP 权限',
  failed: '提示 WebMCP 不可用',
  pending: '提示正在连接 WebMCP',
  busy: '提示 WebMCP 正在等待操作完成',
  trial: '标明临时测试局不会存档',
};
const keys = Object.keys(reasons);
assert.equal(keys.length,13);
assert.deepEqual(Object.keys(rows),LANGUAGE_CODES);
const base = 'src/ui/webmcp/i18n';
const changes = new Map(), original = {};
for (const code of LANGUAGE_CODES) {
  const path = `${base}/${code}.ts`, src = `${base}/${code==='en'?'':code+'.'}sources.ts`;
  const t = await import(`../${path}`), m = await import(`../${src}`);
  const old = (t.en ?? t.default).WebMcp, orig = m.sources ?? m.default;
  assert.equal(Object.keys(old).length,27);
  assert.equal(Object.keys(orig).length,27);
  assert.equal(rows[code].length, labels.length);
  const updated = {...old, ...Object.fromEntries(labels.map((k,i) => [k, rows[code][i]]))};
  original[code] = Object.fromEntries(keys.filter(k=>!labels.includes(k)).map(k=>[k,old[k]]));
  const strings = keys.map(k=>`    ${k}: ${JSON.stringify(updated[k])},`).join('\n');
  const records = keys.map(k=>{
    const reason = code==='en' ? reasons[k] : orig['WebMcp.'+k]?.own ?? (code==='zh-Hans'?'本项目自写的文字':'自译，未经母语者审校');
    return `  'WebMcp.${k}': { own: '${reason}' },`;
  }).join('\n');
  const text = readFileSync(path,'utf8').replace(/(  WebMcp: \{\r?\n)[\s\S]+?(\r?\n  \},)/,`$1${strings}$2`);
  const meta = readFileSync(src,'utf8').replace(/  'WebMcp.title'[\s\S]+?(\r?\n\} satisfies )/,`${records}$1`);
  assert.ok(text.includes('    operate:') && meta.includes('WebMcp.operate'));
  assert.ok(!text.includes('trialHint') && !meta.includes('trialHint'));
  changes.set(path,text);
  changes.set(src,meta);
}
writeFileSync('webmcp-i18n.ignore/unchanged.json', JSON.stringify(original));
for (const [path,text] of changes) writeFileSync(path,text);
