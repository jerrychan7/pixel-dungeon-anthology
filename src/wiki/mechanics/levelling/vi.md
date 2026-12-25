<!-- en: 845a82434625 -->
## Kinh nghiệm và cấp nhân vật {#hero-levels}

Để từ cấp L lên cấp tiếp theo cần {xp.base} + {xp.step} × L kinh nghiệm: lúc bắt đầu là {xp.first}. Kinh nghiệm dư được chuyển sang cấp sau. {experiencePotion} cho đúng số còn thiếu để lên cấp tiếp. Khi được {ankh} hồi sinh, kinh nghiệm đã tích cho cấp tiếp theo bị mất. Bảng chỉ liệt kê một số cấp; các cấp còn lại tính theo công thức.

{table.xp}

Mỗi cấp cho +{gain.health} máu tối đa (và hồi số máu đó), +{gain.attack} độ chính xác và +{gain.defense} né tránh. Nhân vật bắt đầu với độ chính xác {start.attack} và né tránh {start.defense}. Lên cấp không cho thêm sức mạnh.

Máu lúc bắt đầu tùy vào lớp nhân vật: xem [trang Nhân vật](page:heroes#compare).

## Phát hiện những thứ bị giấu {#noticing}

Khi đi, nhân vật có thể phát hiện cửa ẩn hoặc bẫy ẩn ở gần. Xác suất cho mỗi ô ẩn tăng dần đến cấp {awareness.last} rồi giữ nguyên. Chủ động tìm kiếm luôn tìm ra những thứ bị giấu ở ô bên cạnh.

Khi tải bản lưu, xác suất này được tính như thể nhân vật đang ở cấp {awareness.first}. Chỉ một lần lên cấp sau đó, đến cấp {awareness.last} hoặc thấp hơn, mới sửa lại nó, nên từ cấp {awareness.last} trở lên nó giữ ở giá trị ban đầu.

{table.awareness}

## Kinh nghiệm từ quái {#monster-experience}

Quái chỉ cho kinh nghiệm khi cấp nhân vật không cao hơn giới hạn của nó. Bạn nhận được dù quái bị bạn hay thứ khác giết. Vật phẩm rơi ngẫu nhiên vẫn còn khi cấp nhân vật cao hơn giới hạn đó tối đa {loot.margin} cấp, và dừng hẳn khi cao hơn nữa; cấp đem so là cấp sau khi nhận kinh nghiệm của con quái này.

{table.mobs}

{mimic} mạnh lên theo tầng và cho nhiều kinh nghiệm hơn:

{table.mimic}

Không cho kinh nghiệm: {none}.

## Lớp phụ {#subclasses}

Đọc {tomeItem} để nhận lớp phụ; {tengu} ở tầng {tome.depth} làm rơi ra nó. Cách lấy sách và tác dụng của từng lớp trong tám lớp phụ: xem [trang Nhân vật](page:heroes#subclasses).

## Nâng cấp vật phẩm {#upgrading}

{upgradeScroll} dùng được cho vũ khí, giáp, đũa phép và nhẫn. Những thứ sau không nâng cấp được: {notUpgradable}, và các vũ khí ném trừ bumerang. Nâng cấp còn giải nguyền, khôi phục độ bền và cho biết vật phẩm không bị nguyền. Nó không cho biết cấp của vật phẩm chưa nhận diện. Với vật phẩm hỏng, cuộn giấy chỉ sửa chữa và giải nguyền, không thêm cấp.

{table.upgrade}

Các cách khác để thêm một cấp:

- Sau nhiệm vụ, {blacksmith} rèn lại một lần: đưa hai vật phẩm cùng loại, cả hai đã nhận diện, không bị nguyền và cấp không dưới không. Món có cấp cao hơn được nâng cấp, món kia bị hủy.
- Có thể rèn lại để bỏ {shortSword} đã nâng cấp: kiếm bị dùng mất và một vũ khí cận chiến khác (không phải {boomerang}) được nâng cấp. Việc này mất {reforge.turns} lượt.
- Đũa phép có thể hợp nhất khi bạn mang hơn một cây cùng loại. Không cần nhiệm vụ hay nhận diện. Cây đũa mà bạn dùng để hợp nhất biến mất; cây bạn chọn được giữ lại, cao hơn một cấp so với cấp cao hơn trong hai cây. Việc này mất {merge.turns} lượt. Cấp của kết quả chỉ hiện nếu đã biết cấp của cả hai.
- Có thể giải phép {magicMissile} đã nâng cấp: nó biến mất và một đũa phép khác do bạn chọn được nâng cấp. Việc này mất {disenchant.turns} lượt.

## Mất phù phép {#enchantment-loss}

Nâng cấp vũ khí có phù phép hoặc áo giáp có khắc ấn có thể làm mất phù phép hoặc khắc ấn. Với cấp trước khi nâng là L, xác suất là (L − {loss.one}) / L. Điều này không bao giờ xảy ra ở cấp {loss.one} trở xuống. Những cấp cao hơn các cấp có trong bảng cũng theo quy tắc này. Rèn lại bằng {shortSword} luôn giữ phù phép; còn khi {blacksmith} rèn lại thì có thể mất như mọi lần nâng cấp khác. {enchantScroll} chỉ dùng được cho vũ khí cận chiến, {boomerang} và giáp: nó cho một phù phép hoặc khắc ấn mới mà không đổi cấp.

{table.loss}

## Độ bền {#durability}

Chỉ vật phẩm đã nâng cấp mới hao mòn. Vũ khí mất một lần dùng mỗi đòn trúng, giáp mỗi đòn phải chịu, đũa phép mỗi lần bắn và nhẫn mỗi lượt đeo. Khi đã biết cấp của vật phẩm, bạn được cảnh báo lúc nó sắp hỏng và lúc nó hỏng; vật phẩm chưa biết cấp không có cảnh báo nào cả. Cho đến khi được sửa chữa, vũ khí, giáp hoặc đũa phép hỏng có tác dụng như chưa nâng cấp, dù yêu cầu sức mạnh và số lượt dùng tối đa của đũa phép vẫn giữ như sau khi nâng cấp; nhẫn hỏng hoạt động như nhẫn cấp một. {upgradeScroll} sửa được bất kỳ loại nào trong số đó. {enchantScroll} sửa được vũ khí cận chiến, {boomerang} và giáp. {weightstone} sửa được vũ khí cận chiến hoặc {boomerang}, và bạn phải chọn kiểu cân chỉnh khác với hiện tại. Mỗi cấp cao thêm làm vật phẩm hỏng sớm hơn cùng một số lần dùng, cho đến mức tối thiểu đạt được ở cấp +{durability.floor}. Số lần dùng cho đến khi hỏng:

{table.durability}

## Lời nguyền: cách tháo trang bị bị nguyền {#curses}

Vũ khí, giáp hoặc nhẫn bị nguyền không thể tháo ra sau khi đã trang bị. Các cách giải nguyền:

- Đọc {removeCurse}. Nó tác dụng lên mọi thứ bạn đang trang bị và vật phẩm trong ba lô, nhưng không lên vật phẩm trong các túi khác.
- Nâng cấp vật phẩm. Mọi lần nâng cấp đều giải nguyền cho món đó: {upgradeScroll}, rèn lại bằng {shortSword}, hợp nhất, hoặc giải phép {magicMissile}.
- Dùng {enchantScroll} lên vũ khí cận chiến, {boomerang} hoặc giáp.
- Uống từ {wellOfHealth}, hoặc được {ankh} hồi sinh: cả hai đều giải nguyền mọi thứ bạn đang trang bị.
