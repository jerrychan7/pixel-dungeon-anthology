<!-- en: 8a37b421b978 -->
## Thứ tự của một đòn tấn công {#attack-order}

Đòn cận chiến và đòn ném đều diễn ra như sau:

- Tung xem có đánh trúng không. Nếu trượt, đòn tấn công kết thúc.
- Tung giáp của mục tiêu: lần này nó hấp thụ bao nhiêu.
- Tung sát thương của bên tấn công rồi trừ đi phần bị hấp thụ, thấp nhất là bằng không.
- Phần thêm của bên tấn công: phù phép trên vũ khí, sát thương chuỗi tấn công của {gladiator}, sát thương từ lượt dùng đũa phép của {battlemageName}, v.v.
- Hiệu ứng ở phía mục tiêu: sát thương thêm của {assassinName} lên quái chưa phát hiện ra mình; khi nhân vật bị đánh trúng là {ringThorns}, {earthroot} và khắc ấn trên giáp.
- Khả năng kháng hoặc miễn nhiễm với nguồn sát thương này làm giảm sát thương, rồi máu mới bị trừ.

Đũa phép không cần tung số để trúng, và giáp không làm giảm sát thương của chúng.

## Có đánh trúng không {#hit-chance}

Mỗi bên lấy một số ngẫu nhiên từ không đến độ chính xác (hoặc né tránh) của mình. Đòn đánh trúng nếu số của bên tấn công không thấp hơn số của bên phòng thủ.

| Né tránh so với độ chính xác | Tấn công thường | Tấn công phép thuật |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

Công thức, với độ chính xác A và né tránh D:

- Khi A lớn hơn hoặc bằng D, xác suất đánh trúng là 1 − D ÷ (2 × A). Ví dụ, độ chính xác {ex.hit.attack} đấu với né tránh {ex.hit.defense} đánh trúng với xác suất {ex.hit.chance}.
- Khi A nhỏ hơn D, xác suất đánh trúng là A ÷ (2 × D). Ví dụ, độ chính xác {ex.hit.attack} đấu với né tránh {ex.miss.defense} cho {ex.miss.chance}; nếu là tấn công phép thuật thì là {ex.miss.magic}.

Với tấn công phép thuật của quái, số của bên tấn công được tính {magicFactor}: ánh nhìn của {eye} (kể cả khi ở ô bên cạnh), cùng với tia sét của {shaman}, tia bóng tối của {warlock} và đòn đánh từ xa của {burningFist} (ba loại này tấn công bình thường khi ở ô bên cạnh). Giáp không làm giảm sát thương của tấn công phép thuật, và {ringThorns}, {earthroot} cùng khắc ấn trên giáp không tác dụng lên chúng.

Xác suất bạn đánh trúng và bị đánh trúng đối với từng loại quái có ở [trang Quái vật](page:monsters).

## Tấn công bất ngờ {#surprise}

Nếu ở lượt gần nhất của mình quái chưa phát hiện ra bạn, né tránh của nó được tính bằng không và bạn luôn đánh trúng. Điều này bao gồm quái đang ngủ, quái không nhìn thấy bạn vì cửa hoặc góc tường, và những đòn đánh khi bạn có hiệu ứng {invisibility}. Bị đánh trúng không làm nó phát hiện ra bạn ngay: nó phải đến lượt của mình đã. Quái có hiệu ứng {paralysis} hoặc {frost} cũng có né tránh bằng không. Riêng {mimic} và {wraith} phát hiện ra bạn ngay khi xuất hiện.

Nhân vật {assassinName} gây thêm sát thương lên quái chưa phát hiện ra mình. Sát thương ở đây là phần còn lại sau khi trừ giáp và tính phần thêm của bên tấn công. Phần thêm là một số từ một đến sát thương đó trừ đi một, ví dụ {assassin.extra} khi sát thương là {assassin.damage}; khi sát thương rất nhỏ thì phần thêm là {assassin.small}, kể cả khi giáp đã chặn hết. Những quái sau không chịu phần thêm này: {exempt}.

Bản thân {yog} luôn được coi là chưa phát hiện ra bạn: mọi đòn tấn công vào nó đều trúng.

## Độ chính xác và né tránh của bạn {#accuracy-evasion}

Nhân vật cấp một có độ chính xác {hero.accuracy} và né tránh {hero.evasion}, mỗi cấp được thêm {level.accuracy} và {level.evasion}. Ví dụ, độ chính xác ở cấp {ex.level} là {ex.levelAccuracy}.

Cộng trước: {rogue} mặc giáp mà còn sức mạnh dư được thêm {rogueEvasion} né tránh cho mỗi điểm dư. Sau đó nhân với các hệ số dưới đây và làm tròn xuống:

- Mỗi cấp của {ringAccuracy}: độ chính xác {ring.accuracy}. Mỗi cấp của {ringEvasion}: né tránh {ring.evasion}. Các cấp nhân chồng lên nhau, ví dụ nhẫn chính xác +{ex.ringLevel} là {ex.ringTwice}.
- Độ chính xác riêng của từng vũ khí có ở [trang Vũ khí](page:weapons). Với vũ khí đã được cân chỉnh cho chính xác bằng {weightstone}, độ chính xác được nhân thêm một lần nữa: {imbue.accuracy}.
- Ném vào kẻ địch ở ô bên cạnh: độ chính xác {adjacentThrow}.
- Khi {warrior} ném, yêu cầu sức mạnh được tính cao hơn {warrior.throw} điểm đối với độ chính xác. Khi {huntress} ném, yêu cầu này được tính thấp hơn {huntress.throw} điểm đối với độ chính xác và tốc độ.
- Khi bạn có hiệu ứng {paralysis}: né tránh {paralysed}.
- Khi {freerunnerName} không chết đói, đủ sức mạnh cho bộ giáp đang mặc và đang thực hiện một hành động như di chuyển: né tránh {freerunner.evasion}.

Ví dụ tính:

- Nhân vật cấp {ex.level} đeo nhẫn chính xác +{ex.ringLevel} có độ chính xác {ex.ringAccuracy}.
- Một {rogue} cấp một có {ex.rogueSpare} điểm sức mạnh dư khi mặc giáp và đeo nhẫn né tránh cấp một có né tránh {ex.rogueEvasion}.

## Giáp {#armor}

Mỗi lần bạn bị đánh trúng, giáp hấp thụ một số nguyên từ không đến chỉ số giáp của nó, mọi số có xác suất như nhau. Chỉ số giáp = bậc × ({armor.tier} + cấp vật phẩm, cộng thêm {armor.glyph} nếu có khắc ấn). Ví dụ {plate} +{ex.plate.level} có khắc ấn, bậc {ex.plate.tier}, có chỉ số giáp {ex.plate.value}. Giáp hỏng được tính như chưa nâng cấp. Hiệu ứng {barkskin} cộng thêm vào chỉ số giáp.

Giáp của quái cũng được tung theo cách đó. Đòn ném của {sniper} bỏ qua giáp của mục tiêu.

Giáp không chặn sát thương không phải từ đòn đánh trúng: khí, cháy, độc, đói và những thứ tương tự. Có ba ngoại lệ cũng dùng đến chỉ số giáp:

- Bẫy bám: độ mạnh của chảy máu giảm đi một số từ không đến một nửa chỉ số giáp.
- Vụ nổ của {bomb}: sát thương giảm đi một số từ không đến dưới chỉ số giáp (không bao giờ bằng chỉ số giáp).
- Vụ nổ của {skeleton} khi chết: sát thương giảm đi một số từ không đến một nửa chỉ số giáp.

## Sát thương của bạn {#damage}

- Tay không: luôn là {unarmed.weak} khi sức mạnh tối đa {unarmed.threshold}; khi sức mạnh {unarmed.strength} thì là {unarmed.strong}.
- Cầm vũ khí: từ sát thương tối thiểu đến tối đa của vũ khí, các giá trị ở giữa xuất hiện nhiều hơn ở hai đầu. Xem [trang Vũ khí](page:weapons).
- Khi có sức mạnh dư so với yêu cầu của vũ khí, cộng thêm một số từ không đến số điểm dư. Riêng {huntress} chỉ được phần này khi ném, các lớp khác chỉ được khi đánh cận chiến.
- Khi có hiệu ứng {fury}, sát thương tung được tính {fury.factor} (làm tròn xuống), sau đó mới trừ giáp. Ví dụ, tung được {ex.rolled} mà bị hấp thụ {ex.blocked} thì bình thường gây {ex.plain}, khi cuồng nộ gây {ex.furious}. Nhân vật {berserkerName} vào trạng thái này sau khi mất máu vì bất kỳ lý do gì mà chỉ còn không quá {fury.health} máu tối đa; trạng thái kết thúc khi máu lại cao hơn mức đó.
- Khi {battlemageName} đánh trúng bằng đũa phép, cộng thêm số lượt dùng hiện có của đũa. Khi đòn đó gây sát thương và đũa chưa đầy, một lượt dùng được hồi trước; đũa đã đầy thì thay vào đó mất thêm độ bền. Ví dụ {missileWand} đang đầy với {mage.charges} lượt dùng cộng thêm {mage.extra}.
- Khi {gladiator} đánh trúng liên tiếp bằng vũ khí cận chiến, đòn đánh gây thêm sát thương: xem bảng chuỗi tấn công bên dưới.

### Bảng chuỗi tấn công {#combo}

Khi {gladiator} đánh trúng liên tiếp bằng vũ khí cận chiến, từ đòn thứ {combo.from} trở đi được thêm sát thương. Nếu thời gian đến đòn trúng tiếp theo vượt quá số lượt trong bảng, việc đếm bắt đầu lại từ đầu.

| Đòn thứ | Thêm | Số lượt tối đa đến đòn sau |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Mỗi đòn trúng sau đó được thêm {combo.step} nữa và thời gian cho phép ngắn đi {combo.shrink} lượt. Ví dụ, {ex.combo.damage} sát thương ở đòn thứ {combo.last} được thêm {ex.combo.extra}. Nếu mỗi lượt đánh một đòn thì chuỗi dừng ở đòn thứ {combo.last}; vũ khí mất hơn {combo.window1} lượt mỗi đòn không thể tạo chuỗi.

## Không đủ sức mạnh {#low-strength}

Đếm xem yêu cầu của vật phẩm cao hơn sức mạnh của bạn bao nhiêu điểm; mỗi điểm được nhân chồng lên nhau. Vũ khí và giáp được tính riêng.

| Số điểm thiếu | Vũ khí: độ chính xác còn lại | Vũ khí: thời gian tấn công |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Số điểm thiếu | Giáp: né tránh còn lại | Giáp: thời gian đi |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Ví dụ, nhân vật cấp một thiếu hai điểm có độ chính xác {ex.shortAccuracy}. Không đủ sức mạnh không làm giảm sát thương của vũ khí hay chỉ số giáp.

## Tốc độ tấn công {#attack-speed}

Một đòn tấn công mất thời gian riêng của vũ khí (tay không là một lượt, xem [trang Vũ khí](page:weapons)), nhân với:

- Mức phạt do thiếu sức mạnh ở trên.
- Vũ khí được cân chỉnh cho tốc độ: {imbue.speed}.
- Với {berserkerName}, khi có ít nhất {berserker.from} sinh vật trong tám ô xung quanh, mỗi sinh vật bớt {berserker.share} thời gian đòn cận chiến, dù là bạn hay địch. Với hai sinh vật thời gian là {berserker.two}, khi cả tám ô đều có thì là {berserker.eight}.
- Mỗi cấp của {ringHaste} làm tốc độ của mọi việc bạn làm {ring.haste}.
- Khi bạn có hiệu ứng {slowName}, thời gian được nhân với (1 + số lượt còn lại ÷ {slow.divisor}): {slow.factor} khi còn {slow.turns} lượt, {slow.halfFactor} khi còn {slow.half}.
- Đòn ném trúng của {sniper} hoặc {battlemageName} đánh dấu mục tiêu; lần ném tiếp theo vào nó mất {sniperMark} thời gian. Dấu chỉ tồn tại trong {markLasts} thời gian tấn công thường của vũ khí đó, nên hãy ném tiếp ngay.

Ví dụ {spear} mất {ex.spear.fit} lượt mỗi đòn khi đủ sức mạnh và {ex.spear.short} lượt khi thiếu một điểm.

Hiệu ứng {crippleName} chỉ ảnh hưởng đến việc đi (thời gian {cripple}), không ảnh hưởng đến tấn công. Khi {freerunnerName} không chết đói và đủ sức mạnh cho bộ giáp đang mặc, tốc độ chạy là {freerunner.speed}.
