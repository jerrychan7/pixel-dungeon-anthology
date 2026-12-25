<!-- en: 861ac6730dc1 -->
## Cơn đói tăng thế nào {#growth}

Mỗi nhân vật có một chỉ số đói. Chỉ số này bắt đầu từ không, cứ {interval} lượt lại tăng {gain} và giảm khi nhân vật ăn.

| Giai đoạn | Chỉ số | Ở lượt | {rogue} |
|---|---|---|---|
| Đói | {hungry} | {hungryAfter} | {rogue.hungry} |
| Chết đói | {starving} | {starvingAfter} | {rogue.starving} |

Với {rogue}, chỉ số này chỉ tăng mỗi {rogue.interval} lượt. Bảng cho biết lượt mà một nhân vật mới bước vào từng giai đoạn. Lần tăng đầu tiên ở lượt số không; khi đếm lại sau khi ăn đến mức không thì lâu hơn tối đa một khoảng tăng. Khi bạn có hiệu ứng {shadows} (đứng trong ánh sáng của {garden} và không có kẻ địch trong tầm nhìn), khoảng tăng là {shadows.interval} lượt thay vì {interval} ({rogue}: {shadows.rogue}).

## Tác động của từng giai đoạn {#stages}

**Đói**: một thông báo và một biểu tượng, ngoài ra không có gì.

**Chết đói**:

- Cứ {interval} lượt ({rogue}: {rogue.interval}) có xác suất {starve.chance} bị mất {starve.damage} máu, đồng thời việc bạn đang làm bị gián đoạn. Bạn có thể chết đói. Ngoại lệ duy nhất: khi bạn có hiệu ứng {paralysis} và chỉ còn một máu thì cơn đói không gây sát thương. Trung bình khoảng {starve.average} lượt mất một máu ({rogue} mất chậm hơn).
- Không còn tự hồi máu, và việc nghỉ cho đến khi đầy máu dừng lại.
- Phần tăng né tránh và tốc độ của {freerunner} bị mất.

## Tự hồi máu {#regeneration}

Khi không chết đói và chưa đầy máu, bạn hồi một máu mỗi {regen.interval} lượt. Đeo {ringMending} thì khoảng cách này ngắn lại; nhẫn có cấp âm thì làm nó dài ra:

| Cấp nhẫn | Số lượt mỗi máu |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Thức ăn nào no bao nhiêu {#food}

Ăn mất {eat.turns} lượt. Bảng cho biết chỉ số đói giảm bao nhiêu. Chỉ số không thể xuống dưới không; phần thừa bị phí. Ví dụ, ăn {ration.name} khi chỉ số là {meal.before} thì còn {meal.after}.

| Thức ăn | Giảm đói |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: xác suất {mystery.side} gặp điều xấu ({burning}, {roots}, {poison} hoặc {slowName}). Nướng chín hoặc làm đông nó thì hết nguy cơ này.
- {carpaccio.name}: xác suất {carpaccio.side} gặp điều tốt ({invisibility}, {barkskin}, giải trừ trạng thái xấu hoặc hồi máu).
- Mỗi bữa ăn, {warrior} được hồi tối đa {warrior.heal} máu. Còn {mage} ăn thì đũa phép được nạp lại.

## Những thứ khác làm thay đổi chỉ số đói {#other-changes}

- Uống từ Giếng sinh lực: chỉ số đói về không.
- Sống lại nhờ {ankh}: chỉ số đói bắt đầu lại từ không, dù bạn chết vì gì.
- Khi {warlock} nhận kinh nghiệm (nhờ giết quái hoặc uống thuốc kinh nghiệm): chỉ số đói giảm {warlock.energy} và được hồi máu (tối đa {warlock.heal} ở tầng {warlock.depth}, nhiều hơn ở tầng sâu hơn).
- Đi cầu thang lên hoặc xuống: chỉ số đói tăng {stairs}.
- Đào quặng vàng tối bằng {pickaxe}: tăng {pickaxeCost}.
- {metabolism} hồi máu cho bạn qua khắc ấn của nó: tăng {metabolismCost}.

Ba mục cuối không làm tăng thêm khi bạn đã chết đói, và lúc đó khắc ấn cũng không hồi máu.

## {ringSatiety} {#ring-of-satiety}

Mỗi lần tăng bằng {gain} trừ đi cấp nhẫn, và hai chiếc nhẫn được cộng dồn. Ví dụ, nhẫn +{satiety.example} làm mỗi lần tăng là {satiety.exampleGain}. Nhẫn có cấp âm làm bạn đói nhanh hơn. Các cấp cao hơn theo cùng quy tắc. Bảng này dành cho các nhân vật không phải {rogue}.

| Cấp nhẫn | Mỗi lần tăng | Đói ở lượt | Chết đói ở lượt |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Thức ăn đến từ đâu {#food-sources}

- Mỗi nhân vật bắt đầu với một {ration.name}.
- Mỗi tầng có một phần thức ăn khi được tạo ra ({floor.ration} là {ration.name}, {floor.pasty} là {pasty.name}), trừ các tầng sau: {floors.none}.
- Kho chứa và phòng đáy hố có thể có thêm thức ăn.
- Cửa hàng ở các tầng {shops.all} bán {overpriced.name}, mỗi nơi {shops.rations} phần; toàn bộ hàng bày bán có ở [trang Tầng](page:floors). {shopFloor21}
- Một số quái làm rơi ra thức ăn: xem [trang Quái vật](page:monsters).
- Với Thử thách “{noFood}”, thức ăn lẽ ra nằm trên sàn biến thành vàng.
