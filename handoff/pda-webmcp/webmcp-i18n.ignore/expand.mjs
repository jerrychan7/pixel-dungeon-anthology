import { strict as assert } from 'node:assert';
import { readFileSync, writeFileSync } from 'node:fs';
import { LANGUAGE_CODES } from '../src/shared/languages.ts';

const reasons = {
  trial: '标明临时测试局不会存档',
  custom: '按操作分别授予 WebMCP 权限',
  allow: '允许所选的 WebMCP 操作',
  budget: '设置本次授权允许的最多操作次数',
  auto: '说明可自动打开背包和查看详情，其他操作仍需逐次确认',
  riskAction: '在执行操作前提醒玩家可能消耗物品或金币、受伤或死亡',
  approve: '确认执行 WebMCP 本次请求的操作',
  nearby: '允许工具点击相邻格子',
  openBag: '允许工具打开背包',
  chooseItem: '允许工具查看物品详情',
  useItem: '允许工具使用物品',
  target: '允许工具选择目标格',
  answer: '允许工具回答当前问题',
  pick: '允许工具选择物品来回答当前问题',
  remaining: '显示本次授权剩余的操作次数',
  trialHint: '提示其他操作只在隔离测试局中开放',
};
const rows = {
  en: [
    'For 5 minutes on this floor only, tools can read your health, adjacent tiles and the current window if you allow access to it. Actions may hurt or kill you. The client may send data elsewhere or log it. Stopping cannot undo this. Use only in test games.',
    'Temporary test game · Not saved', 'Custom permissions', 'Allow', 'Action limit',
    'Allow tools to open the backpack and view item details automatically. Confirm each other action.',
    'This may use up items or gold. You could get hurt or die. Continue?',
    'Confirm action', 'Tap adjacent tile', 'Open backpack', 'View item details', 'Use item', 'Choose target tile', 'Answer question', 'Choose item as answer', 'Actions left',
    'More actions are available only in isolated test games.',
  ],
  'zh-Hans': [
    '仅限本层，5 分钟内工具可读取生命值、邻格和已授权的当前窗口。操作可能使你受伤或死亡。客户端可能将数据发往外部或记入日志，停止授权也无法收回。请只在测试局中使用。',
    '临时测试局 · 不存档', '按项授权', '允许', '操作次数上限',
    '允许自动打开背包和查看详情；其余逐次确认',
    '此操作可能消耗物品或金币、受伤或死亡。继续吗？',
    '确认执行', '点邻格', '打开背包', '查看物品详情', '使用物品', '选择目标格', '回答问题', '选择物品作答', '剩余次数',
    '更多操作仅在隔离测试局开放。',
  ],
  'zh-Hant': [
    '僅限本樓層，5 分鐘內工具可讀取生命值、相鄰格子和已授權的目前視窗。操作可能讓你受傷或死亡。用戶端可能將資料傳到外部或記錄下來，停止授權也無法收回。請只在測試局中使用。',
    '臨時測試局 · 不存檔', '逐項授權', '允許', '操作次數上限',
    '允許自動開啟背包和查看詳細資訊；其餘操作逐次確認',
    '此操作可能消耗物品或金幣，也可能讓你受傷或死亡。要繼續嗎？',
    '確認執行', '點選相鄰格子', '開啟背包', '查看物品詳情', '使用物品', '選擇目標格', '回答問題', '選擇物品作答', '剩餘次數',
    '更多操作只在隔離的測試局中開放。',
  ],
  ja: [
    'この階でのみ、5分間、ツールは体力と隣のマス、許可した場合は現在のウィンドウも読み取れます。操作でダメージを受けたり死亡したりすることがあります。クライアントがデータを外部に送信または記録する場合があり、停止しても取り消せません。テスト用のゲームでのみ使用してください。',
    '一時テストプレイ・保存なし', '操作別に許可', '許可', '操作回数の上限',
    '背嚢を開く操作と詳細の表示は自動で許可し、他の操作は毎回確認する',
    'アイテムやゴールドを消費したり、ダメージを受けたり、死亡したりするおそれがあります。続けますか？',
    '実行する', '隣のマスをタップ', '背嚢を開く', 'アイテムの詳細を見る', 'アイテムを使う', '対象のマスを選ぶ', '質問に答える', 'アイテムを選んで答える', '残り回数',
    '他の操作は通常のプレイから隔離したテスト用のゲームでのみ使えます。',
  ],
  ko: [
    '이 층에서만 5분 동안 도구가 체력과 옆 칸을 읽을 수 있습니다. 허용한 경우 현재 창도 읽습니다. 조작으로 피해를 입거나 사망할 수 있습니다. 클라이언트가 데이터를 외부로 보내거나 기록할 수 있으며 중지해도 되돌릴 수 없습니다. 테스트용 게임에서만 사용하세요.',
    '임시 테스트 게임 · 저장 안 함', '항목별 허용', '허용', '최대 조작 횟수',
    '배낭 열기와 상세 정보 보기는 자동으로 허용하고 나머지는 매번 확인',
    '아이템이나 금화를 소모하거나 피해를 입거나 사망할 수 있습니다. 계속하시겠습니까?',
    '실행 확인', '옆 칸 누르기', '배낭 열기', '아이템 상세 정보 보기', '아이템 사용', '대상 칸 선택', '질문에 답하기', '아이템을 선택해 답하기', '남은 횟수',
    '다른 조작은 격리된 테스트 게임에서만 가능합니다.',
  ],
  ru: [
    'Только на этом этаже в течение 5 минут инструменты видят ваше здоровье, соседние клетки и с вашего разрешения текущее окно. Вы можете получить урон или погибнуть. Клиент может передать данные третьим лицам или записать их. Остановка этого не отменит. Только для пробной игры.',
    'Временная пробная игра · Без сохранения', 'Выбрать разрешения', 'Разрешить', 'Лимит действий',
    'Разрешить автоматически открывать рюкзак и сведения о предметах. Остальные действия подтверждать каждый раз.',
    'Можно потратить предметы или золото, получить урон или погибнуть. Продолжить?',
    'Подтвердить действие', 'Нажать на соседнюю клетку', 'Открыть рюкзак', 'Сведения о предмете', 'Использовать предмет', 'Выбрать клетку цели', 'Ответить на вопрос', 'Выбрать предмет в ответ', 'Осталось действий',
    'Другие действия доступны только в изолированной пробной игре.',
  ],
  de: [
    'Nur auf dieser Ebene, für 5 Minuten: Tools sehen deine Lebenspunkte, Nachbarfelder und mit deiner Erlaubnis das aktuelle Fenster. Du kannst Schaden nehmen oder sterben. Der Client kann Daten weitergeben oder speichern. Ein Stopp macht das nicht rückgängig. Nur in Testspielen nutzen.',
    'Temporäres Testspiel · Wird nicht gespeichert', 'Rechte auswählen', 'Erlauben', 'Maximale Aktionen',
    'Rucksack und Gegenstandsdetails automatisch öffnen lassen. Jede andere Aktion einzeln bestätigen.',
    'Du könntest Gegenstände oder Gold verbrauchen, Schaden nehmen oder sterben. Fortfahren?',
    'Aktion bestätigen', 'Nachbarfeld antippen', 'Rucksack öffnen', 'Gegenstandsdetails ansehen', 'Gegenstand verwenden', 'Zielfeld wählen', 'Frage beantworten', 'Gegenstand als Antwort wählen', 'Aktionen übrig',
    'Weitere Aktionen gibt es nur in isolierten Testspielen.',
  ],
  fr: [
    "Pendant 5 minutes à cet étage seulement, les outils voient vos PV, les cases voisines et, si vous l'autorisez, la fenêtre active. Vous risquez des dégâts ou la mort. Le client peut transmettre ou enregistrer ces données. L'arrêt ne les efface pas. Uniquement en partie de test.",
    'Test temporaire · Sans sauvegarde', 'Choisir les autorisations', 'Autoriser', "Nombre maximal d'actions",
    "Autoriser l'ouverture automatique du sac à dos et des fiches des objets. Confirmer chaque autre action.",
    "Vous pourriez consommer des objets ou de l'or, subir des dégâts ou mourir. Continuer ?",
    "Confirmer l'action", 'Toucher une case voisine', 'Ouvrir le sac à dos', "Voir les détails de l'objet", "Utiliser l'objet", 'Choisir la case cible', 'Répondre à la question', 'Choisir un objet pour répondre', 'Actions restantes',
    "Les autres actions ne sont disponibles qu'en partie de test isolée.",
  ],
  es: [
    'Solo en este piso y durante 5 minutos, las herramientas pueden ver tu vida, las casillas adyacentes y, con tu permiso, la ventana actual. Puedes sufrir daño o morir. El cliente puede enviar datos a terceros o registrarlos. Detenerlo no lo deshace. Solo para partidas de prueba.',
    'Prueba temporal · Sin guardado', 'Elegir permisos', 'Permitir', 'Límite de acciones',
    'Permitir abrir la mochila y ver detalles automáticamente. Confirmar las demás acciones una por una.',
    'Podrías gastar objetos u oro, sufrir daño o morir. ¿Continuar?',
    'Confirmar acción', 'Tocar casilla adyacente', 'Abrir mochila', 'Ver detalles del objeto', 'Usar objeto', 'Elegir casilla objetivo', 'Responder a la pregunta', 'Elegir un objeto para responder', 'Acciones restantes',
    'Solo hay más acciones en partidas de prueba aisladas.',
  ],
  'pt-BR': [
    'Só neste andar, por 5 minutos, as ferramentas podem ver sua vida, as células vizinhas e, com sua permissão, a janela atual. Você pode sofrer dano ou morrer. O cliente pode enviar dados a terceiros ou registrá-los. Parar não desfaz isso. Use só em partidas de teste.',
    'Teste temporário · Sem salvamento', 'Escolher permissões', 'Permitir', 'Limite de ações',
    'Permitir abrir a mochila e ver detalhes automaticamente. Confirmar as demais ações uma por vez.',
    'Você pode gastar itens ou ouro, sofrer dano ou morrer. Continuar?',
    'Confirmar ação', 'Tocar na célula vizinha', 'Abrir mochila', 'Ver detalhes do item', 'Usar item', 'Escolher célula alvo', 'Responder à pergunta', 'Escolher item para responder', 'Ações restantes',
    'Mais ações só estão disponíveis em partidas de teste isoladas.',
  ],
  it: [
    "Solo su questo piano, per 5 minuti, gli strumenti vedono la tua salute, le caselle adiacenti e, se lo consenti, la finestra attuale. Puoi subire danni o morire. Il client può inviare i dati a terzi o registrarli. Interrompere l'accesso non li cancella. Solo per partite di prova.",
    'Prova temporanea · Nessun salvataggio', 'Scegli permessi', 'Consenti', 'Limite di azioni',
    "Consenti l'apertura automatica dello zaino e dei dettagli degli oggetti. Conferma ogni altra azione.",
    'Potresti consumare oggetti o oro, subire danni o morire. Continuare?',
    'Conferma azione', 'Tocca casella adiacente', 'Apri lo zaino', "Vedi dettagli dell'oggetto", 'Usa oggetto', 'Scegli casella bersaglio', 'Rispondi alla domanda', 'Scegli oggetto come risposta', 'Azioni rimaste',
    'Altre azioni sono disponibili solo nelle partite di prova isolate.',
  ],
  nl: [
    'Alleen op deze verdieping, 5 minuten lang, zien tools je gezondheid, aangrenzende vakjes en met je toestemming het huidige venster. Je kunt schade oplopen of sterven. De client kan gegevens doorsturen of opslaan. Stoppen maakt dit niet ongedaan. Alleen voor testspellen.',
    'Tijdelijk testspel · Niet opgeslagen', 'Rechten kiezen', 'Toestaan', 'Actielimiet',
    'Sta toe dat tools de rugzak en voorwerpdetails automatisch openen. Bevestig elke andere actie apart.',
    'Je kunt voorwerpen of goud verbruiken, schade oplopen of sterven. Doorgaan?',
    'Actie bevestigen', 'Aangrenzend vakje aantikken', 'Rugzak openen', 'Voorwerpdetails bekijken', 'Voorwerp gebruiken', 'Doelvakje kiezen', 'Vraag beantwoorden', 'Voorwerp als antwoord kiezen', 'Acties over',
    'Meer acties zijn alleen beschikbaar in een geïsoleerd testspel.',
  ],
  pl: [
    'Tylko na tym piętrze przez 5 minut narzędzia widzą twój stan zdrowia, sąsiednie pola i za twoją zgodą bieżące okno. Możesz odnieść obrażenia lub zginąć. Klient może przesłać dane dalej lub je zapisać. Zatrzymanie tego nie cofnie. Tylko do gry testowej.',
    'Tymczasowa gra testowa · Bez zapisu', 'Wybierz uprawnienia', 'Zezwól', 'Limit działań',
    'Zezwól na automatyczne otwieranie plecaka i szczegółów przedmiotów. Potwierdzaj każde inne działanie.',
    'Możesz zużyć przedmioty lub złoto, odnieść obrażenia lub zginąć. Kontynuować?',
    'Potwierdź działanie', 'Dotknij sąsiedniego pola', 'Otwórz plecak', 'Pokaż szczegóły przedmiotu', 'Użyj przedmiotu', 'Wybierz pole celu', 'Odpowiedz na pytanie', 'Wybierz przedmiot w odpowiedzi', 'Pozostałe działania',
    'Więcej działań jest dostępnych tylko w odizolowanej grze testowej.',
  ],
  uk: [
    "Лише на цьому поверсі протягом 5 хвилин інструменти бачать ваше здоров'я, сусідні клітинки й з вашого дозволу поточне вікно. Ви можете зазнати шкоди або загинути. Клієнт може передати дані іншим або записати їх. Зупинка цього не скасує. Лише для тестової гри.",
    'Тимчасова тестова гра · Без збереження', 'Вибрати дозволи', 'Дозволити', 'Ліміт дій',
    'Дозволити автоматично відкривати рюкзак і відомості про предмети. Кожну іншу дію підтверджувати окремо.',
    'Можна витратити предмети чи золото, зазнати шкоди або загинути. Продовжити?',
    'Підтвердити дію', 'Натиснути на сусідню клітинку', 'Відкрити рюкзак', 'Переглянути опис предмета', 'Використати предмет', 'Вибрати цільову клітинку', 'Відповісти на запитання', 'Вибрати предмет для відповіді', 'Залишилося дій',
    'Більше дій доступно лише в ізольованій тестовій грі.',
  ],
  tr: [
    'Araçlar yalnızca bu katta 5 dakika boyunca canını, bitişik kareleri ve izin verirsen geçerli pencereyi görebilir. Hasar alabilir veya ölebilirsin. İstemci verileri dışarı gönderebilir veya kaydedebilir. Durdurmak bunu geri almaz. Yalnızca deneme oyununda kullan.',
    'Geçici deneme oyunu · Kaydedilmez', 'İzinleri seç', 'İzin ver', 'Eylem sınırı',
    'Sırt çantasının ve eşya ayrıntılarının otomatik açılmasına izin ver. Diğer eylemleri tek tek onayla.',
    'Eşya veya altın harcayabilir, hasar alabilir veya ölebilirsin. Devam edilsin mi?',
    'Eylemi onayla', 'Bitişik kareye dokun', 'Sırt çantasını aç', 'Eşya ayrıntılarını gör', 'Eşya kullan', 'Hedef kareyi seç', 'Soruyu yanıtla', 'Yanıt olarak eşya seç', 'Kalan eylem sayısı',
    'Diğer eylemler yalnızca yalıtılmış deneme oyunlarında kullanılabilir.',
  ],
  el: [
    'Μόνο σε αυτόν τον όροφο, για 5 λεπτά, τα εργαλεία βλέπουν τη ζωή σου, τα διπλανά τετράγωνα και, αν το επιτρέψεις, το τρέχον παράθυρο. Μπορεί να δεχτείς ζημιά ή να πεθάνεις. Ο πελάτης μπορεί να στείλει αλλού ή να καταγράψει δεδομένα. Η διακοπή δεν το αναιρεί. Μόνο για δοκιμαστικά παιχνίδια.',
    'Προσωρινή δοκιμή · Χωρίς αποθήκευση', 'Επιλογή αδειών', 'Να επιτρέπεται', 'Όριο ενεργειών',
    'Αυτόματο άνοιγμα σακιδίου και προβολή λεπτομερειών αντικειμένων. Επιβεβαίωση για κάθε άλλη ενέργεια.',
    'Μπορεί να ξοδέψεις αντικείμενα ή χρυσό, να δεχτείς ζημιά ή να πεθάνεις. Συνέχεια;',
    'Επιβεβαίωση ενέργειας', 'Πάτημα σε διπλανό τετράγωνο', 'Άνοιγμα σακιδίου', 'Λεπτομέρειες αντικειμένου', 'Χρήση αντικειμένου', 'Επιλογή τετραγώνου για στόχο', 'Απάντηση σε ερώτηση', 'Επιλογή αντικειμένου ως απάντηση', 'Ενέργειες που απομένουν',
    'Περισσότερες ενέργειες μόνο σε απομονωμένα δοκιμαστικά παιχνίδια.',
  ],
  hu: [
    'Csak ezen az emeleten, 5 percig látják az eszközök az életerődet, a szomszédos mezőket és engedélyeddel az aktuális ablakot. Sebzést kaphatsz vagy meghalhatsz. A kliens továbbíthatja vagy naplózhatja az adatokat. A leállítás ezt nem vonja vissza. Csak próbajátékban használd.',
    'Ideiglenes próbajáték · Mentés nélkül', 'Engedélyek kiválasztása', 'Engedélyezés', 'Műveletek felső határa',
    'A hátizsák és a tárgyak adatlapja automatikusan megnyílhat. Minden más művelethez külön jóváhagyás kell.',
    'Tárgyakat vagy aranyat használhatsz el, sebzést kaphatsz vagy meghalhatsz. Folytatod?',
    'Művelet jóváhagyása', 'Szomszédos mező megérintése', 'Hátizsák megnyitása', 'Tárgy adatainak megtekintése', 'Tárgy használata', 'Célmező kiválasztása', 'Válasz a kérdésre', 'Tárgy kiválasztása válaszként', 'Hátralévő műveletek',
    'További műveletek csak elkülönített próbajátékban érhetők el.',
  ],
  id: [
    'Hanya di lantai ini selama 5 menit, alat dapat melihat HP-mu, petak di sebelahmu dan, jika kamu izinkan, jendela aktif. Kamu bisa terluka atau mati. Klien dapat mengirim data ke luar atau mencatatnya. Menghentikan akses tidak membatalkannya. Hanya untuk game uji coba.',
    'Game uji coba sementara · Tidak disimpan', 'Pilih izin', 'Izinkan', 'Batas jumlah aksi',
    'Izinkan alat membuka tas punggung dan melihat detail barang secara otomatis. Konfirmasikan tiap aksi lainnya.',
    'Barang atau emas bisa terpakai. Kamu bisa terluka atau mati. Lanjutkan?',
    'Konfirmasi aksi', 'Ketuk petak di sebelahmu', 'Buka tas punggung', 'Lihat detail barang', 'Gunakan barang', 'Pilih petak sasaran', 'Jawab pertanyaan', 'Pilih barang sebagai jawaban', 'Sisa aksi',
    'Aksi lainnya hanya tersedia di game uji coba yang terisolasi.',
  ],
  ms: [
    'Hanya di aras ini selama 5 minit, alat boleh melihat mata hayat anda, petak bersebelahan dan, dengan izin anda, tetingkap semasa. Anda mungkin cedera atau mati. Klien boleh menghantar data ke luar atau merekodkannya. Menghentikan akses tidak memadamkan data itu. Untuk permainan ujian sahaja.',
    'Permainan ujian sementara · Tidak disimpan', 'Pilih kebenaran', 'Benarkan', 'Had bilangan tindakan',
    'Benarkan alat membuka beg galas dan melihat butiran barang secara automatik. Sahkan setiap tindakan lain.',
    'Barang atau emas mungkin digunakan. Anda mungkin cedera atau mati. Teruskan?',
    'Sahkan tindakan', 'Ketik petak bersebelahan', 'Buka beg galas', 'Lihat butiran barang', 'Gunakan barang', 'Pilih petak sasaran', 'Jawab soalan', 'Pilih barang sebagai jawapan', 'Baki tindakan',
    'Tindakan lain hanya tersedia dalam permainan ujian yang diasingkan.',
  ],
  vi: [
    'Chỉ ở tầng này trong 5 phút, công cụ có thể xem lượng máu, các ô liền kề và cửa sổ hiện tại nếu bạn cho phép. Bạn có thể chịu sát thương hoặc chết. Máy khách có thể gửi dữ liệu ra ngoài hoặc ghi lại. Dừng lại cũng không thể thu hồi dữ liệu đó. Chỉ dùng trong ván chơi thử.',
    'Ván thử tạm thời · Không lưu', 'Chọn từng quyền', 'Cho phép', 'Số thao tác tối đa',
    'Cho phép tự động mở ba lô và xem chi tiết vật phẩm. Xác nhận từng thao tác khác.',
    'Thao tác này có thể tiêu tốn vật phẩm hoặc vàng. Bạn có thể chịu sát thương hoặc chết. Tiếp tục?',
    'Xác nhận thực hiện', 'Chạm vào ô liền kề', 'Mở ba lô', 'Xem chi tiết vật phẩm', 'Dùng vật phẩm', 'Chọn ô mục tiêu', 'Trả lời câu hỏi', 'Chọn vật phẩm để trả lời', 'Số lần còn lại',
    'Chỉ ván chơi thử được tách biệt mới có thêm thao tác.',
  ],
  cs: [
    'Pouze na tomto podlaží po dobu 5 minut nástroje vidí tvé zdraví, sousední políčka a s tvým svolením i aktuální okno. Můžeš utrpět poškození nebo zemřít. Klient může data odeslat jinam či zaznamenat. Zastavením to nevrátíš zpět. Jen pro zkušební hry.',
    'Dočasná zkušební hra · Bez ukládání', 'Vybrat oprávnění', 'Povolit', 'Limit akcí',
    'Povolit automatické otevření batohu a zobrazení podrobností o předmětech. Ostatní akce potvrzovat jednotlivě.',
    'Můžeš spotřebovat předměty či zlato, utrpět poškození nebo zemřít. Pokračovat?',
    'Potvrdit akci', 'Klepnout na sousední políčko', 'Otevřít batoh', 'Zobrazit podrobnosti předmětu', 'Použít předmět', 'Vybrat cílové políčko', 'Odpovědět na otázku', 'Vybrat předmět jako odpověď', 'Zbývající akce',
    'Další akce jsou dostupné jen v oddělené zkušební hře.',
  ],
  sv: [
    'Bara på den här våningen och i 5 minuter kan verktyg se din hälsa, angränsande rutor och, om du tillåter det, det aktuella fönstret. Du kan ta skada eller dö. Klienten kan skicka data vidare eller logga dem. Ett stopp gör inte detta ogjort. Bara för testspel.',
    'Tillfälligt testspel · Sparas inte', 'Välj behörigheter', 'Tillåt', 'Max antal åtgärder',
    'Tillåt att ryggsäcken öppnas och föremålsdetaljer visas automatiskt. Bekräfta varje annan åtgärd.',
    'Du kan förbruka föremål eller guld, ta skada eller dö. Fortsätta?',
    'Bekräfta åtgärd', 'Tryck på angränsande ruta', 'Öppna ryggsäcken', 'Visa föremålsdetaljer', 'Använd föremål', 'Välj målruta', 'Svara på frågan', 'Välj föremål som svar', 'Åtgärder kvar',
    'Fler åtgärder är bara tillgängliga i isolerade testspel.',
  ],
  be: [
    'Толькі на гэтым паверсе на працягу 5 хвілін інструменты бачаць ваша здароўе, суседнія клеткі і з вашага дазволу бягучае акно. Вы можаце атрымаць шкоду або загінуць. Кліент можа перадаць даныя іншым або запісаць іх. Спыненне гэтага не адменіць. Толькі для пробнай гульні.',
    'Часовая пробная гульня · Без захавання', 'Выбраць дазволы', 'Дазволіць', 'Ліміт дзеянняў',
    'Дазволіць аўтаматычна адкрываць заплечнік і звесткі пра прадметы. Кожнае іншае дзеянне пацвярджаць асобна.',
    'Можна выдаткаваць прадметы ці золата, атрымаць шкоду або загінуць. Працягнуць?',
    'Пацвердзіць дзеянне', 'Націснуць на суседнюю клетку', 'Адкрыць заплечнік', 'Паглядзець звесткі пра прадмет', 'Выкарыстаць прадмет', 'Выбраць мэтавую клетку', 'Адказаць на пытанне', 'Выбраць прадмет у адказ', 'Засталося дзеянняў',
    'Больш дзеянняў даступна толькі ў ізаляванай пробнай гульні.',
  ],
  eo: [
    'Nur en ĉi tiu keletaĝo dum 5 minutoj, iloj povas vidi vian sanon, apudajn ĉelojn kaj, se vi permesas, la nunan fenestron. Vi povas suferi damaĝon aŭ morti. La kliento povas plusendi aŭ registri datumojn. Ĉesigo ne malfaras tion. Uzu nur en provludo.',
    'Provizora provludo · Ne konservata', 'Elekti permesojn', 'Permesi', 'Maksimuma nombro de agoj',
    'Permesi aŭtomate malfermi la dorsosakon kaj vidi detalojn de objektoj. Konfirmi ĉiun alian agon aparte.',
    'Vi povas elspezi oron aŭ konsumi objektojn, suferi damaĝon aŭ morti. Ĉu daŭrigi?',
    'Konfirmi agon', 'Tuŝi apudan ĉelon', 'Malfermi dorsosakon', 'Vidi detalojn de objekto', 'Uzi objekton', 'Elekti celan ĉelon', 'Respondi demandon', 'Elekti objekton kiel respondon', 'Restantaj agoj',
    'Pliaj agoj disponeblas nur en izolita provludo.',
  ],
  ar: [
    'في هذا الطابق فقط ولمدة 5 دقائق، يمكن للأدوات رؤية نقاط الصحة والخانات المجاورة، والنافذة الحالية إذا سمحت بذلك. قد تتعرض لضرر أو تموت. قد يرسل برنامج العميل البيانات إلى جهة أخرى أو يسجلها. لا يمكنك استردادها بإيقاف الوصول. استخدم هذه الميزة في جولة تجريبية فقط.',
    'جولة تجريبية مؤقتة · بلا حفظ', 'اختيار الأذونات', 'سماح', 'الحد الأقصى للإجراءات',
    'السماح بفتح حقيبة الظهر وعرض تفاصيل الأغراض تلقائيا. يلزم تأكيد كل إجراء آخر على حدة.',
    'قد تستهلك أغراضا أو ذهبا، أو تتعرض لضرر أو تموت. هل تريد المتابعة؟',
    'تأكيد التنفيذ', 'النقر على خانة مجاورة', 'فتح حقيبة الظهر', 'عرض تفاصيل الغرض', 'استخدام غرض', 'اختيار خانة الهدف', 'الإجابة عن السؤال', 'اختيار غرض للإجابة', 'عدد الإجراءات المتبقية',
    'تتوفر إجراءات إضافية في الجولات التجريبية المعزولة فقط.',
  ],
  he: [
    'בקומה זו בלבד, למשך 5 דקות, הכלים יכולים לראות את נקודות הבריאות, את המשבצות הסמוכות ובאישורך גם את החלון הנוכחי. פעולות עלולות לגרום לנזק או למוות. תוכנת הלקוח עשויה להעביר נתונים לגורם אחר או לתעד אותם. עצירת הגישה לא תמחק אותם. רק למשחקי ניסיון.',
    'משחק ניסיון זמני · ללא שמירה', 'בחירת הרשאות', 'אישור גישה', 'מספר פעולות מרבי',
    'לאפשר פתיחה אוטומטית של התרמיל והצגת פרטי חפצים. כל פעולה אחרת דורשת אישור נפרד.',
    'הפעולה עלולה לצרוך חפצים או זהב ולגרום לנזק או למוות. להמשיך?',
    'אישור ביצוע', 'לחיצה על משבצת סמוכה', 'פתיחת התרמיל', 'הצגת פרטי החפץ', 'שימוש בחפץ', 'בחירת משבצת מטרה', 'מענה על שאלה', 'בחירת חפץ כתשובה', 'פעולות שנותרו',
    'פעולות נוספות זמינות רק במשחק ניסיון מבודד.',
  ],
};

const dir = 'src/ui/webmcp/i18n';
const keys = Object.keys(reasons);
assert.equal(keys.length, 16);
assert.deepEqual(Object.keys(rows), LANGUAGE_CODES);
const files = new Map();
for (const code of LANGUAGE_CODES) {
  const [notice,...additions] = rows[code];
  assert.equal(additions.length, keys.length, code);
  const path = `${dir}/${code}.ts`, sources = `${dir}/${code === 'en' ? '' : `${code}.`}sources.ts`;
  const original = readFileSync(path, 'utf8'), meta = readFileSync(sources, 'utf8');
  assert.ok(!original.includes('    trial:') && !meta.includes('WebMcp.trial'));
  const values = keys.map((key,i) => `    ${key}: ${JSON.stringify(additions[i])},`);
  const records = keys.map((key) => {
    const reason = code === 'en' ? reasons[key] : code === 'zh-Hans' ? '本项目自写的文字' : '自译，未经母语者审校';
    return `  'WebMcp.${key}': { own: '${reason}' },`;
  });
  const updated = original.replace(/    notice:\s*[^\r\n]+,\r?\n    read:/, `    notice: ${JSON.stringify(notice)},\n    read:`)
    .replace(/(    busy: [^\r\n]+,\r?\n)/, `$1${values.join('\n')}\n`);
  const metaUpdated = meta.replace('说明 WebMCP 授权范围和数据外发风险', '说明 WebMCP 授权期限、读取范围、操作和数据外发风险')
    .replace('} satisfies ', `${records.join('\n')}\n} satisfies `);
  assert.ok(updated.includes(notice) && updated.includes('    trial:') && metaUpdated.includes('WebMcp.trial'));
  files.set(path, updated);
  files.set(sources, metaUpdated);
}
for (const [file,text] of files) writeFileSync(file, text);
