<!-- en: fc420acaa43c -->
## Lúc đầu chưa biết gì {#unknown}

Trên trang này, nhận diện một lọ thuốc hay cuộn giấy nghĩa là biết nó thuộc loại nào. Đũa phép, nhẫn, vũ khí hoặc giáp chỉ được coi là đã nhận diện khi biết cả cấp và lời nguyền của nó.

Mỗi ván mới, vẻ ngoài được xáo trộn: màu thuốc, chữ rune trên cuộn giấy, loại gỗ của đũa phép và đá quý trên nhẫn. Cho đến khi nhận diện được một loại, bạn chỉ thấy vẻ ngoài của nó. Khi đã biết một vật phẩm thuộc loại nào, bạn nhận ra loại đó ở mọi nơi.

- Thuốc và cuộn giấy: nó thuộc loại nào.
- Đũa phép và nhẫn: nó thuộc loại nào, cùng với cấp, lời nguyền và (với đũa phép) số lượt dùng của riêng vật đó.
- Vũ khí và giáp: cấp và lời nguyền của riêng vật đó. Phù phép hoặc khắc ấn hiện trong tên ngay từ đầu.
- Luôn biết sẵn: vũ khí ném kể cả {boomerang}, thức ăn, hạt giống và chìa khóa. {magicMissile} luôn được nhận ra là loại đũa phép đó.

{table.start}

Loại cuối cùng còn chưa biết sẽ tự được nhận diện: sau khi biết {potions.after} trong {potions.kinds} loại thuốc, {scrolls.after} trong {scrolls.kinds} loại cuộn giấy, {wands.after} trong {wands.kinds} loại đũa phép hoặc {rings.after} trong {rings.kinds} loại nhẫn.

## Thuốc {#potions}

Uống bất kỳ lọ thuốc nào cũng nhận diện được nó. Ném đi thì chỉ nhận diện được một số loại:

{table.throwing}

## Cuộn giấy {#scrolls}

Đọc cuộn giấy sẽ nhận diện nó, trừ {mirrorImage} khi không có chỗ cho ảnh phản chiếu nào. Cuộn giấy yêu cầu bạn chọn vật phẩm được nhận diện ngay khi bạn đọc. Nếu chính lần đọc này làm nó được nhận diện mà bạn không chọn gì, bạn được hỏi xác nhận: hoặc cuộn giấy bị dùng mất, hoặc bạn quay lại để chọn. Nếu bạn đã biết loại đó từ trước, hủy bỏ sẽ trả cuộn giấy về ba lô.

## Đũa phép {#wands}

- Lần bắn đầu tiên cho biết nó thuộc loại nào.
- Bắn một cây đũa phép không còn lượt dùng còn cho biết cả cấp của nó.
- Sau {wand.uses} lần bắn có tốn lượt dùng, mọi thông tin về cây đũa phép đó đều được biết.

## Nhẫn {#rings}

- Đeo nhẫn vào thì biết nó có bị nguyền không.
- Một kẻ cướp biết ngay loại của nó.
- Sau khi đeo {ring.turns} lượt, mọi thông tin về chiếc nhẫn đó đều được biết.

## Vũ khí và giáp {#weapons-armor}

- Trang bị vào thì biết nó có bị nguyền không.
- Vũ khí cho biết cấp sau {weapon.hits} đòn đánh trúng.
- Giáp cho biết cấp sau khi bạn chịu {armor.hits} đòn vật lý trúng mình.

Số lần được tính theo vật phẩm và vẫn giữ khi bạn tháo ra.

## Các cách khác {#other-ways}

- {identifyScroll} cho biết mọi thông tin về một vật phẩm.
- {wellOfAwareness} chỉ có tác dụng một lần. Uống từ giếng nhận diện mọi thứ bạn đang trang bị, còn với đồ mang theo chỉ cho biết lời nguyền. Ném một vật phẩm vào giếng thì thay vào đó vật phẩm đó được nhận diện.
- {upgradeScroll} cho biết vật phẩm không bị nguyền, nhưng không cho biết cấp. Với vật phẩm hỏng, nó chỉ sửa chữa và giải nguyền.
- Đã được nhận diện sẵn: vũ khí và giáp bán trong cửa hàng, phần thưởng nhiệm vụ của {ghost}, {wandmaker} và {imp}, cùng vũ khí mà {statue} làm rơi ra.

## Cấp của vật phẩm tìm được {#found-levels}

Vật phẩm được tạo ngẫu nhiên có thể cao hơn hoặc thấp hơn cấp bình thường. Với vũ khí, giáp và nhẫn, cấp dưới không từ lần tung này đi kèm lời nguyền. Đũa phép không bao giờ dưới không. Vũ khí và giáp nằm trong phòng của {ratKing} có thể có cấp dưới không mà không bị nguyền. Vũ khí và giáp rơi ngẫu nhiên được tạo thành từng cặp và món có yêu cầu sức mạnh phù hợp hơn được giữ lại; bảng cho xác suất của một vật phẩm đơn lẻ. {haggler} và {thorns} không bao giờ được tạo ngẫu nhiên: {thief}, {bandit} và {dm300} làm rơi chúng ra, và hài cốt của một nhân vật trước cũng có thể chứa chiếc mà nhân vật đó từng đeo, chiếc này bị nguyền. Chúng luôn là +{ring.fixed} và được nhận diện đầy đủ khi nhặt lên.

{table.found}

## Đồ bị nguyền: cách tháo ra {#cursed}

Vũ khí, giáp hoặc nhẫn bị nguyền không thể tháo ra. Để thoát khỏi nó:

- Đọc {removeCurse}. Nó tác dụng lên mọi thứ bạn đang trang bị và vật phẩm trong ba lô, nhưng không lên vật phẩm trong các túi khác.
- Nâng cấp vật phẩm: {upgradeScroll}, vũ khí được chọn khi rèn lại bằng {shortSword}, đũa phép còn lại sau khi hợp nhất, hoặc đũa phép được chọn khi giải phép {magicMissile}.
- Dùng {enchantScroll} lên vũ khí cận chiến, {boomerang} hoặc giáp.
- Uống từ {wellOfHealth}, hoặc được {ankh} hồi sinh: cả hai đều giải nguyền những gì bạn đang trang bị.

Về đồ bị nguyền:

- Bạn biết có lời nguyền khi trang bị vật phẩm, hoặc sớm hơn nhờ nhận diện.
- Khi đã biết nó bị nguyền, giá bán còn một nửa. Không thể bán khi đang trang bị. {blacksmith} từ chối nhận nó.
- Trang bị còn lại trong hài cốt của một nhân vật trước bị nguyền, trừ vũ khí ném đang cầm trên tay; riêng {boomerang} cũng bị nguyền. Cấp của nó chưa biết và tối đa là (tầng − {bones.plus}) × {bones.times} ÷ {bones.per}, làm tròn xuống, cộng {bones.plus}. Mở hài cốt chứa vật phẩm bị nguyền sẽ gọi {wraith} ra ở ô đó; nếu ô đã có người chiếm (chẳng hạn bạn đứng trên đó), thay vào đó bạn mất một nửa số máu hiện có, làm tròn xuống.
- {imp} tặng một chiếc nhẫn vừa được nâng cấp vừa bị nguyền.

## Cấp âm {#negative-level}

Lời nguyền và cấp âm là hai chuyện riêng: vật phẩm có thể có cái này mà không có cái kia. Mỗi cấp dưới không xóa đi một lần nâng cấp.

- Vũ khí bậc {weapon.tier}: sát thương tối thiểu −{weapon.min}, tối đa −{weapon.max}, yêu cầu sức mạnh +{weapon.str}.
- Giáp bậc {armor.tier}: sát thương hấp thụ tối đa −{armor.block}, không bao giờ xuống dưới mức không hấp thụ gì, yêu cầu sức mạnh +{armor.str}.
- Nhẫn: tác dụng bị đảo ngược. {accuracyRing} thấp hơn không hai cấp làm độ chính xác của bạn chỉ còn {ring.accuracy}.
- Chỉ vật phẩm đã nâng cấp mới hao mòn, nên những vật phẩm này không bao giờ hỏng.
