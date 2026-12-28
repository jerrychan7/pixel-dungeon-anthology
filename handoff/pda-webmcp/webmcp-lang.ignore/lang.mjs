import { writeFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { LANGUAGE_CODES } from '../src/shared/languages.ts';
import { en } from '../src/ui/webmcp/i18n/en.ts';

// 每行依次为 notice、read、once、stop、risk、confirm、failed、pending、busy。
// 取消按钮沿用本项目语言窗口的译文。所有生成目标必须不存在。
const rows = {
  'zh-Hans': [
    '仅限本层，5 分钟内工具可读取你的生命值和当前能否行动。执行等待前，需你在游戏页确认。浏览器扩展和 AI 服务可能将这些数据发往外部或记入日志，停止授权也无法收回。请只在临时测试局中使用。',
    '只读', '读取＋等待一次', '停止',
    '短按一次等待，可能受伤或死亡。要继续吗？', '等待一次',
    'WebMCP 不可用', '连接中……', '等待中……',
  ],
  'zh-Hant': [
    '僅限本樓層，5 分鐘內工具可讀取你的生命值，以及目前能否行動。你必須在遊戲頁面確認才能執行等待。瀏覽器擴充功能和 AI 服務可能將這些資料傳到外部或記錄下來，停止授權也無法收回。請只在臨時開的測試局中使用。',
    '唯讀', '讀取＋等待一次', '停止',
    '短按一次「等待」可能會受到傷害，甚至死亡。要繼續嗎？', '等待一次',
    '無法使用 WebMCP', '連線中……', '等待中……',
  ],
  ja: [
    'この階に限り、5分間、ツールはあなたの体力と行動できるかどうかを読み取れます。待機にはゲーム画面での確認が必要です。拡張機能やAIサービスがこのデータを送信または記録することがあります。停止しても送信済みのデータや記録は消せません。テスト用のゲームでのみ使用してください。',
    '読み取り専用', '読み取り＋待機1回', '停止',
    '1回待機しますか？ダメージを受けたり、死亡したりするおそれがあります。', '1回待機',
    'WebMCP は利用できません', '接続中…', '待機中…',
  ],
  ko: [
    '이 층에서만 5분 동안 도구가 내 체력과 행동 가능 여부를 읽을 수 있습니다. 대기하려면 게임 화면에서 확인해야 합니다. 확장 프로그램과 AI 서비스가 이 데이터를 전송하거나 기록할 수 있습니다. 중지해도 이미 전송하거나 기록한 데이터는 지울 수 없습니다. 테스트용 게임에서만 사용하세요.',
    '읽기 전용', '읽기 + 대기 1회', '중지',
    '한 번 대기하시겠습니까? 피해를 입거나 사망할 수 있습니다.', '한 번 대기',
    'WebMCP 사용 불가', '연결 중…', '대기 중…',
  ],
  ru: [
    'На этом этаже в течение 5 минут инструменты могут узнать, сколько у вас здоровья и можете ли вы действовать. Ожидание нужно подтвердить на странице игры. Расширения и ИИ-сервисы могут передать или записать эти данные. Остановка их не удалит. Используйте только в пробной игре.',
    'Только чтение', 'Чтение + ждать 1 раз', 'Остановить',
    'Ждать один раз? Вы можете получить урон или погибнуть.', 'Ждать один раз',
    'WebMCP недоступен', 'Подключение…', 'Ожидание…',
  ],
  de: [
    'Auf dieser Ebene können Tools 5 Minuten lang deine Lebenspunkte ablesen und sehen, ob du handeln kannst. Warten musst du auf der Spielseite bestätigen. Erweiterungen und KI-Dienste können die Daten senden oder speichern. Ein Stopp löscht sie nicht. Nur in einem Testspiel nutzen.',
    'Nur lesen', 'Lesen + 1× warten', 'Stoppen',
    'Einmal warten? Du könntest Schaden nehmen oder sterben.', 'Einmal warten',
    'WebMCP nicht verfügbar', 'Verbinde…', 'Warte…',
  ],
  fr: [
    "À cet étage, pendant 5 minutes, les outils peuvent lire vos PV et vérifier si vous pouvez agir. Confirmez l'attente sur la page du jeu. Les extensions et services d'IA peuvent envoyer ou enregistrer ces données. L'arrêt ne les efface pas. Réservez cet accès aux parties de test.",
    'Lecture seule', 'Lecture + 1 attente', 'Arrêter',
    'Attendre une fois ? Vous risquez de subir des dégâts ou de mourir.', 'Attendre une fois',
    'WebMCP indisponible', 'Connexion…', 'Attente…',
  ],
  es: [
    'En este piso, durante 5 minutos, las herramientas pueden ver cuánta vida te queda y si puedes actuar. Debes confirmar la espera en la página del juego. Las extensiones y los servicios de IA pueden enviar o registrar estos datos. Detener el acceso no los borra. Úsalo solo en partidas de prueba.',
    'Solo lectura', 'Lectura + 1 espera', 'Detener',
    '¿Esperar una vez? Podrías sufrir daño o morir.', 'Esperar una vez',
    'WebMCP no disponible', 'Conectando…', 'Esperando…',
  ],
  'pt-BR': [
    'Neste andar, por 5 minutos, as ferramentas podem ver quanta vida resta e se você pode agir. É preciso confirmar a espera na página do jogo. Extensões e serviços de IA podem enviar ou registrar esses dados. Interromper o acesso não os apaga. Use só em partidas de teste.',
    'Só leitura', 'Leitura + 1 espera', 'Parar',
    'Esperar uma vez? Você pode sofrer dano ou morrer.', 'Esperar uma vez',
    'WebMCP indisponível', 'Conectando…', 'Esperando…',
  ],
  it: [
    "Su questo piano, per 5 minuti, gli strumenti possono vedere quanta salute ti resta e se puoi agire. Devi confermare l'attesa nella pagina di gioco. Le estensioni e i servizi di IA possono inviare o registrare i dati. Interrompere l'accesso non li cancella. Usalo solo in partite di prova.",
    'Sola lettura', 'Lettura + 1 attesa', 'Interrompi',
    'Attendere una volta? Potresti subire danni o morire.', 'Attendi una volta',
    'WebMCP non disponibile', 'Connessione…', 'In attesa…',
  ],
  nl: [
    'Op deze verdieping kunnen tools 5 minuten lang je gezondheid zien en nagaan of je kunt handelen. Bevestig wachten op de spelpagina. Extensies en AI-diensten kunnen deze gegevens verzenden of opslaan. Stoppen wist ze niet. Gebruik dit alleen in een testspel.',
    'Alleen lezen', 'Lezen + 1× wachten', 'Stoppen',
    'Eén keer wachten? Je kunt schade oplopen of sterven.', 'Eén keer wachten',
    'WebMCP niet beschikbaar', 'Verbinden…', 'Wachten…',
  ],
  pl: [
    'Na tym piętrze przez 5 minut narzędzia mogą sprawdzać twój stan zdrowia i to, czy możesz działać. Czekanie wymaga potwierdzenia na stronie gry. Rozszerzenia i usługi AI mogą wysłać lub zapisać te dane. Zatrzymanie dostępu ich nie usunie. Używaj tylko w grze testowej.',
    'Tylko odczyt', 'Odczyt + 1× czekaj', 'Zatrzymaj',
    'Czekać jeden raz? Możesz odnieść obrażenia lub zginąć.', 'Czekaj jeden raz',
    'WebMCP niedostępny', 'Łączenie…', 'Czekanie…',
  ],
  uk: [
    "На цьому поверсі протягом 5 хвилин інструменти можуть перевіряти ваше здоров'я й те, чи можете ви діяти. Очікування слід підтвердити на сторінці гри. Розширення й сервіси ШІ можуть надіслати або записати ці дані. Зупинка їх не видалить. Використовуйте лише в тестовій грі.",
    'Лише читання', 'Читання + чекати 1 раз', 'Зупинити',
    'Чекати один раз? Ви можете зазнати шкоди або загинути.', 'Чекати один раз',
    'WebMCP недоступний', 'Підключення…', 'Очікування…',
  ],
  tr: [
    'Araçlar sadece bu katta 5 dakika boyunca canını ve eylem yapıp yapamadığını görebilir. Beklemeyi oyun sayfasında onaylaman gerekir. Uzantılar ve yapay zekâ hizmetleri bu verileri gönderebilir veya kaydedebilir. Erişimi durdurmak verileri silmez. Yalnızca deneme oyununda kullan.',
    'Salt okunur', 'Oku + 1 kez bekle', 'Durdur',
    'Bir kez beklemek istiyor musun? Hasar alabilir veya ölebilirsin.', 'Bir kez bekle',
    'WebMCP kullanılamıyor', 'Bağlanıyor…', 'Bekleniyor…',
  ],
  el: [
    'Σε αυτόν τον όροφο, για 5 λεπτά, τα εργαλεία βλέπουν τη ζωή σου και αν μπορείς να δράσεις. Η αναμονή απαιτεί επιβεβαίωση στη σελίδα του παιχνιδιού. Οι επεκτάσεις και οι υπηρεσίες ΤΝ μπορεί να στείλουν ή να καταγράψουν τα δεδομένα. Η διακοπή δεν τα διαγράφει. Μόνο για δοκιμαστικά παιχνίδια.',
    'Μόνο ανάγνωση', 'Ανάγνωση + 1 αναμονή', 'Διακοπή',
    'Αναμονή μία φορά; Μπορεί να δεχτείς ζημιά ή να πεθάνεις.', 'Αναμονή μία φορά',
    'Το WebMCP δεν είναι διαθέσιμο', 'Σύνδεση…', 'Αναμονή…',
  ],
  hu: [
    'Ezen az emeleten 5 percig az eszközök láthatják az életerődet és azt, hogy tudsz-e cselekedni. A várakozást a játék oldalán kell jóváhagynod. A bővítmények és az MI-szolgáltatások elküldhetik vagy naplózhatják az adatokat. A leállítás nem törli őket. Csak próbajátékban használd.',
    'Csak olvasás', 'Olvasás + 1 várakozás', 'Leállítás',
    'Vársz egyszer? Sebzést kaphatsz vagy meghalhatsz.', 'Egyszeri várakozás',
    'A WebMCP nem érhető el', 'Kapcsolódás…', 'Várakozás…',
  ],
  id: [
    'Selama 5 menit di lantai ini, alat dapat melihat HP-mu dan apakah kamu bisa bertindak. Kamu harus mengonfirmasi aksi tunggu di halaman game. Ekstensi dan layanan AI dapat mengirim atau mencatat data ini. Menghentikan akses tidak menghapusnya. Gunakan hanya di game uji coba.',
    'Hanya baca', 'Baca + tunggu 1×', 'Hentikan',
    'Tunggu sekali? Kamu bisa terluka atau mati.', 'Tunggu sekali',
    'WebMCP tidak tersedia', 'Menghubungkan…', 'Menunggu…',
  ],
  ms: [
    'Selama 5 minit di aras ini, alat boleh melihat mata hayat anda dan sama ada anda boleh bertindak. Tindakan tunggu perlu disahkan di halaman permainan. Sambungan pelayar dan perkhidmatan AI mungkin menghantar atau merekod data ini. Menghentikan akses tidak memadamkannya. Gunakan untuk permainan ujian sahaja.',
    'Baca sahaja', 'Baca + tunggu 1×', 'Hentikan',
    'Tunggu sekali? Anda mungkin cedera atau mati.', 'Tunggu sekali',
    'WebMCP tidak tersedia', 'Menyambung…', 'Menunggu…',
  ],
  vi: [
    'Trong 5 phút ở tầng này, công cụ có thể xem lượng máu và biết bạn có thể hành động hay không. Bạn phải xác nhận việc chờ trên trang trò chơi. Tiện ích mở rộng và dịch vụ AI có thể gửi hoặc ghi lại dữ liệu này. Dừng lại không xóa được dữ liệu đó. Chỉ dùng trong ván chơi thử.',
    'Chỉ đọc', 'Đọc + chờ 1 lần', 'Dừng',
    'Chờ một lần? Bạn có thể chịu sát thương hoặc chết.', 'Chờ một lần',
    'WebMCP không khả dụng', 'Đang kết nối…', 'Đang chờ…',
  ],
  cs: [
    'Na tomto podlaží mohou nástroje po dobu 5 minut zjistit, kolik máš zdraví a zda můžeš jednat. Čekání musíš potvrdit na stránce hry. Rozšíření a služby AI mohou tato data odeslat nebo zaznamenat. Zastavením přístupu je nesmažeš. Používej jen ve zkušební hře.',
    'Jen čtení', 'Čtení + 1× čekat', 'Zastavit',
    'Jednou čekat? Můžeš utrpět poškození nebo zemřít.', 'Jednou čekat',
    'WebMCP není k dispozici', 'Připojování…', 'Čekání…',
  ],
  sv: [
    'På den här våningen kan verktyg i 5 minuter se din hälsa och om du kan agera. Du måste bekräfta väntan på spelsidan. Tillägg och AI-tjänster kan skicka eller logga dessa uppgifter. De raderas inte när du stoppar åtkomsten. Använd bara i ett testspel.',
    'Endast läsning', 'Läs + vänta 1 gång', 'Stoppa',
    'Vänta en gång? Du kan ta skada eller dö.', 'Vänta en gång',
    'WebMCP är inte tillgängligt', 'Ansluter…', 'Väntar…',
  ],
  be: [
    'На гэтым паверсе на працягу 5 хвілін інструменты могуць даведацца, колькі ў вас здароўя і ці можаце вы дзейнічаць. Чаканне трэба пацвердзіць на старонцы гульні. Пашырэнні і сэрвісы ШІ могуць перадаць ці запісаць гэтыя даныя. Спыненне доступу іх не выдаліць. Толькі для пробнай гульні.',
    'Толькі чытанне', 'Чытанне + чакаць 1 раз', 'Спыніць',
    'Чакаць адзін раз? Вы можаце атрымаць шкоду або загінуць.', 'Чакаць адзін раз',
    'WebMCP недаступны', 'Падключэнне…', 'Чаканне…',
  ],
  eo: [
    'En ĉi tiu keletaĝo, dum 5 minutoj, iloj povas vidi vian sanon kaj ĉu vi povas agi. Vi devas konfirmi la atendon sur la ludpaĝo. Kromaĵoj kaj servoj de artefarita intelekto povas sendi aŭ registri tiujn datumojn. Ĉesigo ne forviŝas ilin. Uzu nur en provludo.',
    'Nur legi', 'Legi + atendi 1 fojon', 'Ĉesigi',
    'Ĉu atendi unu fojon? Vi povas suferi damaĝon aŭ morti.', 'Atendi unu fojon',
    'WebMCP ne disponeblas', 'Konektado…', 'Atendado…',
  ],
  ar: [
    'في هذا الطابق فقط ولمدة 5 دقائق، يمكن للأدوات معرفة مقدار صحتك وما إذا كان بإمكانك التصرف. يجب تأكيد الانتظار في صفحة اللعبة. قد ترسل الإضافات وخدمات الذكاء الاصطناعي هذه البيانات أو تسجلها. إيقاف الوصول لا يمحوها. استخدم هذه الميزة في لعبة تجريبية فقط.',
    'قراءة فقط', 'قراءة + انتظار مرة', 'إيقاف',
    'هل تريد الانتظار مرة واحدة؟ قد تتعرض لضرر أو تموت.', 'انتظار مرة واحدة',
    'WebMCP غير متاح', 'جارٍ الاتصال…', 'جارٍ الانتظار…',
  ],
  he: [
    'בקומה זו בלבד, במשך 5 דקות, הכלים יכולים לראות כמה נקודות בריאות יש לך ואם באפשרותך לפעול. יש לאשר את ההמתנה בדף המשחק. תוספים ושירותי בינה מלאכותית עשויים לשלוח או לתעד את הנתונים. עצירת הגישה לא תמחק אותם. יש להשתמש רק במשחק ניסיון.',
    'קריאה בלבד', 'קריאה + המתנה אחת', 'עצירה',
    'להמתין פעם אחת? יש סכנה לספוג נזק או למות.', 'המתנה אחת',
    'WebMCP לא זמין', 'מתחבר…', 'ממתין…',
  ],
};

assert.deepEqual(Object.keys(rows), LANGUAGE_CODES.filter(c => c !== 'en'));
for (const [code, row] of Object.entries(rows)) {
  const {default: { Language: { cancel } }} = await import(`../src/ui/windows/i18n/${code}.ts`);
  const {default: source} = await import(`../src/ui/windows/i18n/${code}.sources.ts`);
  assert.ok(source['Language.cancel'].own);
  const [notice,read,once,stop,risk,confirm,failed,pending,busy] = row;
  const entries = {title:'WebMCP',notice,read,once,stop,cancel,risk,confirm,failed,pending,busy};
  assert.deepEqual(Object.keys(entries),Object.keys(en.WebMcp));
  assert.ok(Object.values(entries).every(v=>typeof v === 'string' && v.length));
  const lang = [
    "import type { Translation } from '@shared/i18n';", "import type { en } from './en';", '',
    'export default {', '  WebMcp: {',
    ...Object.entries(entries).map(([key, value])=> `    ${key}: ${JSON.stringify(value)},`),
    '  },', `} satisfies Translation<typeof en, '${code}'>;`, '',
  ];
  const own = code === 'zh-Hans' ? '本项目自写的文字' : '自译，未经母语者审校';
  const notes = {title:'WebMCP 是专名，各语言保留原名',cancel:`${own}，沿用语言窗口的取消按钮译文`};
  const credits = [
    "import type { TranslationSources } from '@shared/i18n';", "import type { en } from './en';", '',
    'export default {',
    ...Object.keys(entries).map(key=> `  'WebMcp.${key}': { own: '${notes[key] ?? own}' },`),
    '} satisfies TranslationSources<typeof en>;', '',
  ];
  for (const [suffix,lines] of [['.ts',lang],['.sources.ts',credits]]) {
    writeFileSync(new URL(`../src/ui/webmcp/i18n/${code}${suffix}`,import.meta.url),lines.join('\n'),{flag:'wx'});
  }
}
