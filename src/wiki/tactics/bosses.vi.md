<!-- en: 32f80fce0698 -->
## Thứ gì có tác dụng lên trùm {#what-works}

Bảng chỉ so sánh tê liệt, khiếp sợ, hát ru, độc, lửa và khí độc; thứ nào không được ghi ở hàng nào thì vẫn có tác dụng.

{table.works}

Khiếp sợ khiến {actors.mobs.Goo}, {actors.mobs.Tengu} và {actors.mobs.King} không tấn công trong một lúc: đó là dịp để uống thuốc. Hát ru ít giúp ích: ở ngay cạnh bạn, chúng sớm tỉnh lại.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- Khi nó đã di chuyển, cầu thang lên bị ngập cho đến khi nó chết. Ở trong nước, nó hồi {goo.heal} máu mỗi lượt.
- Giai đoạn: trước khi tấn công, nó có thể dồn sức trong {goo.pumpTurns} lượt (“!!!”); đòn dồn sức với tới {goo.reach} ô.
- Đòn đánh trúng của nó có thể làm bạn dính [chất nhờn ăn mòn](entry:actors.buffs.Ooze).

{advice}

- Khi nó đang ngủ, hãy ném từ xa trước: [nó không thể né trước khi phát hiện ra bạn](page:mechanics/combat#surprise). Trừ khi bạn đeo {items.rings.RingOfShadows}, đang bay hoặc đang tàng hình, đi lại gần luôn đánh thức nó.
- Khi thấy “!!!”, hãy lùi ra cách ít nhất {goo.away} ô: [ngay khi nó phải bước đi, đòn dồn sức bị mất](entry:actors.mobs.Goo). Nếu không lùi được xa như vậy, hãy đứng lại và tiếp tục đánh.
- Hãy dụ nó lên chỗ đất khô: [nước hồi máu cho nó](entry:actors.mobs.Goo).
- Chất nhờn không tự hết: hãy bước xuống nước để [rửa sạch](entry:actors.buffs.Ooze), rồi lại dụ nó rời nước.
- {items.potions.PotionOfLiquidFlame} có tác dụng: [nó không miễn nhiễm với lửa](entry:actors.mobs.Goo), nhưng [nước dập được lửa](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- Nó đánh trúng được từ mọi khoảng cách theo một đường thẳng không bị chắn; khi nhìn thấy bạn mà không đánh được, nó dịch chuyển.
- Giai đoạn: từ lần tấn công thứ {tengu.attacks} trở đi, nếu đang ở ô bên cạnh thì nó dịch chuyển đi thay vì tấn công, rồi bắt đầu đếm lại. Mỗi lần dịch chuyển có thể biến sàn trong đấu trường thành bẫy phi tiêu độc nhìn thấy được. Các ô sát tường không bao giờ thay đổi.
- Cửa đấu trường bị khóa; {items.keys.IronKey} nằm trong một rương ở phòng bên ngoài.

{advice}

- Hãy lấy chìa khóa trước: [rương chứa nó ở phòng bên ngoài](entry:items.keys.IronKey).
- Đừng đi đường xa hơn chỉ để tránh bẫy: [bẫy mới đều nhìn thấy được](entry:actors.mobs.Tengu) và khi bạn chạm vào một ô ở xa, nhân vật tự đi vòng qua chúng; mỗi bước thừa là thêm một đòn bạn phải chịu.
- Nếu chỉ có cận chiến, cứ áp sát: [khoảng cách không ngăn được nó đánh trúng bạn](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- Mỗi lượt nó nhả khí độc ngay tại chỗ đang đứng.
- Giai đoạn: chỉ khi nó đi, đá mới rơi (đá có thể làm tê liệt kẻ ở ô bên cạnh nó), và bước lên bẫy đã vô hiệu thì nó tự sửa chữa.
- Lối vào đóng lại sau lưng bạn cho đến khi nó chết.

{advice}

- Hãy bám sát nó và đừng lùi: [ở ô bên cạnh thì nó không đi](entry:actors.mobs.DM300); lùi ra là nó đi theo, làm đá rơi và tự sửa chữa.
- Nên mang đồ hồi máu và uống ngay tại chỗ thay vì đi ra xa để hồi phục: [mỗi lượt nó lại nhả thêm khí](entry:actors.mobs.DM300).
- Hãy đánh từ xa khi nó đang đi tới, rồi đánh cận chiến. [Tê liệt có tác dụng](page:tactics/bosses#what-works): ném {items.potions.PotionOfParalyticGas} từ xa, đánh từ xa khi nó bị giữ chân, và đừng đứng trong khí.
- Đừng dùng khiếp sợ lên nó: nó bỏ đi, và trên bẫy đã vô hiệu thì nó [tự sửa chữa](entry:actors.mobs.DM300).
- Uống {items.potions.PotionOfPurity} [giúp bạn không bị khí độc và tê liệt](entry:actors.buffs.GasesImmunity) trong {purity.turns} lượt, hợp để kết thúc trận đánh giáp lá cà.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- Giáp của ông rất dày. Khi thiếu thuộc hạ, ông đi đến một cái bệ để triệu hồi {actors.mobs.King.Undead} thay vì tấn công; hai cái bệ được dùng luân phiên.
- Giai đoạn: máu ông càng thấp, số thuộc hạ có thể cùng tồn tại càng nhiều ([bảng số lượng](entry:actors.mobs.King)).

{advice}

- Khi đang đi đến bệ, ông không tấn công, nên hãy đuổi theo mà đánh: [thiếu thuộc hạ thì ông đi triệu hồi](entry:actors.mobs.King).
- Đừng dọn thuộc hạ trước: [ông chỉ triệu hồi thêm](entry:actors.mobs.King).
- Nếu có đũa phép thì hãy dùng: [đũa phép không cần tung số để trúng và giáp không làm giảm sát thương của nó](page:mechanics/combat#attack-order).
- Đừng để thuộc hạ vây quanh: đòn của chúng có thể [làm tê liệt](entry:actors.mobs.King.Undead).
- Thuộc hạ vẫn còn sau khi ông chết và tiếp tục tấn công: bạn cứ việc bỏ đi, vì giết chúng [không được kinh nghiệm](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- Khi bạn rời cầu thang, nó xuất hiện cùng hai nắm đấm và cầu thang biến mất. Nó không di chuyển cũng không tấn công.
- Giai đoạn: khi các nắm đấm còn sống, nó chịu ít sát thương hơn hẳn ([tỷ lệ](entry:actors.mobs.Yog)). Giết nó thì các nắm đấm cũng chết.
- Một đòn cận chiến hoặc đòn của vũ khí ném trúng nó sinh ra {actors.mobs.Yog.Larva} ở bên cạnh nó.
- {actors.mobs.Yog.RottingFist} hồi máu trong nước; {actors.mobs.Yog.BurningFist} tấn công từ xa và đốt cháy xung quanh.

{advice}

- Hãy giết các nắm đấm trước phần thân: [đánh vào thân khi chúng còn sống thì phần lớn là phí](entry:actors.mobs.Yog).
- Nên dùng đũa phép lên phần thân: [chỉ đòn cận chiến và đòn ném trúng mới sinh ấu trùng](entry:actors.mobs.Yog.Larva).
- Hãy dụ {actors.mobs.Yog.RottingFist} lên chỗ đất khô: [nước hồi máu cho nó](entry:actors.mobs.Yog.RottingFist).
- Nếu có đũa phép hoặc đồ ném, hãy đánh {actors.mobs.Yog.BurningFist} từ xa: [đòn đánh xa của nó tốn thời gian gấp đôi](entry:actors.mobs.Yog.BurningFist). Áp sát chỉ có lợi khi mặc giáp rất dày.
- Đứng cạnh nắm đấm thì nước không giúp được, vì mỗi lượt nắm đấm lại đốt sàn: hãy rời ra rồi [bước xuống nước](entry:actors.buffs.Burning).
- Đừng thoát ra màn hình tiêu đề giữa trận rồi tải lại: [một lỗi giữ nguyên từ bản gốc làm phần thân trâu hơn](entry:actors.mobs.Yog). Nếu buộc phải dừng, hãy đóng cả trang rồi mở lại.
