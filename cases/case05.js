window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case05"] = {
  id: "case05",
  order: 5,
  noLocks: true,
  menuTitle: "Vụ 05: Phòng Hát Kín Tầng Hầm Quán Jazz",
  build: function(variant, _legacyCode) {
    const base = {
      noLocks: true,
      tag: "HỒ SƠ #05 • QUÁN JAZZ NGẦM 'NỐT ĐEN'",
      title: "PHÒNG HÁT KÍN DƯỚI TẦNG HẦM",
      intro: "Tầng hầm quán Jazz 'Nốt Đen' có một phòng thu cách âm dày đến mức tiếng gào thét bên trong cũng chết lặng. 00:30, nhân viên phá khóa cửa trong thì thấy chủ quán — nhạc sĩ Đặng Sơn (46 tuổi) — gục cứng bên chân micro và cây đàn piano. Sàn gỗ quanh chân ướt sũng nước đá đổ. Một sợi dây cáp âm thanh nằm xoắn cạnh ghế. Sau gáy ông vẫn dính miếng cao dán giảm đau, còn bản nhạc mới bị vò nát rơi sát ổ điện.",
      timeline: [
        "21:00 — Đêm nhạc bắt đầu; Minh, Hà, Quang và bà Lan đều có mặt.",
        "22:30 — Ông Sơn cãi lớn với Minh sau cánh gà chuyện bản quyền và dọa đuổi việc.",
        "22:45 — Ông Sơn đau vai gáy, để Hà dán miếng cao lên cổ rồi xách ly đá vào phòng thu, chốt khóa trong.",
        "22:55 — Set nhạc thứ 2 bắt đầu (đến 23:17); nghỉ giải lao từ 23:18 đến 23:28.",
        "23:05 — Bà Lan (vợ ông Sơn, từng học dược) đứng lặng ngoài cửa phòng thu rồi quay đi.",
        "23:25 — Đèn chùm sảnh hầm bất ngờ chớp tắt 3 giây vì ai đó gạt cầu dao hành lang.",
        "00:30 — Phá khóa cửa phòng thu, phát hiện ông Sơn đã chết cứng."
      ],
      suspects: [
        { id: "Minh", name: "Minh (Kỹ thuật âm thanh)", desc: "Mâu thuẫn gay gắt chuyện bản quyền bài mới, vừa bị dọa đuổi việc lúc 22:30. Rành toàn bộ đường điện phòng thu." },
        { id: "Ha", name: "Hà (Ca sĩ chính)", desc: "Người tình bí mật 2 năm của ông Sơn, bị ràng buộc bởi hợp đồng khắt khe. Chính tay dán cao lên gáy ông lúc 22:45." },
        { id: "Quang", name: "Quang (Quản lý & Saxophone)", desc: "Nợ cờ bạc nặng, đang bị nghi sửa sổ quỹ quán. Có thể lấy chìa khóa phụ phòng thu treo sau quầy bar." },
        { id: "Lan", name: "Lan (Vợ nạn nhân)", desc: "Từng học ngành dược; vừa biết chồng cặp với Hà. Đứng sát cửa phòng thu lúc 23:05 rồi bỏ đi vội." }
      ],
      methods: [
        { id: "ElectroMic", label: "Cắt dây tiếp địa, câu điện 220V vào vỏ micro trên sàn ướt gây điện giật" },
        { id: "ToxicPatch", label: "Tráo cao dán thường thành miếng dán thuốc giảm đau cực mạnh rồi dựng cảnh điện giật" },
        { id: "CableChoke", label: "Dùng dây cáp âm thanh siết cổ từ sau rồi hất đổ nước giả tai nạn" }
      ],
      motives: [
        { id: "Copyright", label: "Trả thù vì bị cướp trắng bản quyền ca khúc và ép nghỉ việc" },
        { id: "AffairControl", label: "Thoát khỏi clip quay lén khống chế và mối quan hệ ngột ngạt" },
        { id: "MoneyDivorce", label: "Che giấu việc rút ruột tiền quán hoặc ngăn chia tài sản ly hôn" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng thu cách âm & thi thể ông Sơn" },
        { id: "loc2", name: "2. Tủ điện hành lang & bàn chỉnh âm" },
        { id: "loc3", name: "3. Phòng hóa trang của Hà & thùng rác" },
        { id: "loc4", name: "4. Quầy bar, két quỹ & cầu thang lên phố" },
        { id: "loc5", name: "5. Bàn làm việc & hộp đàn piano" }
      ]
    };

    if (variant === "A") {
      return {
        ...base,
        solution: { suspect: "Minh", method: "ElectroMic", motive: "Copyright" },
        fullTruth: "<strong>Minh</strong> là hung thủ. Biết sáng mai ông Sơn sẽ gạt sạch tên mình khỏi bài hát chung, lúc <strong>22:40</strong> Minh lẻn ra tủ điện hành lang cắt dây tiếp địa, câu điện 220V qua công tắc vào vỏ micro phòng thu. Đúng <strong>23:20</strong>, thấy qua khe kính ông Sơn làm đổ nước ướt sàn, Minh bật nguồn giật chết ông tại chỗ. Đến <strong>23:25</strong> hắn gạt cầu dao (làm chớp đèn 3 giây) để rút vội dây câu rồi chuồn lên phố lúc <strong>23:28</strong>.",
        deductionSteps: [
          "Loại trừ độc dán &amp; siết cổ: Cổ không có vết hằn dây; dây cáp dưới sàn không có dấu kéo căng. Miếng cao dán sau gáy 100% thảo dược thường, máu âm tính thuốc độc.",
          "Chốt hung khí điện giật (ElectroMic): Lòng bàn tay phải và gót chân trái có 2 chấm cháy điện xám trắng. Sau tủ điện hành lang, dây tiếp địa bị cắt ngọt, vỏ dây 220V có vết kẹp mới; máy đo điện bắt cú chập đúng 23:20 (trùng giờ tim ngừng đập).",
          "Loại bà Lan: Dù học dược và đứng ở cửa lúc 23:05, cửa phòng thu không hề mở. Bà chỉ nhét đơn ly hôn qua khe, nghe ông Sơn quát tỉnh táo rồi lên taxi đi lúc 23:08.",
          "Loại Hà &amp; Quang: Cả hai đều nói dối khúc 22:46–22:54 (Hà đi xóa tin nhắn, Quang đi giấu sổ biển thủ 120 triệu). Nhưng từ 22:55 đến 23:29, camera sảnh quay rõ Hà ở sân khấu/bàn VIP còn Quang ở sân khấu/quầy bar.",
          "Khóa chết Minh (4 chi tiết giao nhau): (1) Khai rời quán lúc 22:45 nhưng Wi-Fi tầng hầm vẫn bắt máy anh ta tới 23:28 và hóa đơn cửa hàng tiện lợi tận 23:32; (2) Kìm chung dính mạt đồng mới, băng keo thiếu 30 cm khớp mẩu dính trong tủ điện; (3) Ngón trỏ phải Minh có vết cứa tươi dính nhọ đen, gấu áo dính bụi vữa hốc tủ điện; (4) Minh buột miệng nhắc 'cắt dây tiếp địa' trước khi cảnh sát công bố, còn trong cặp ông Sơn có hợp đồng gạch sạch 0% bản quyền của Minh."
        ],
        roles: {
          detective: {
            badge: "HIỆN TRƯỜNG",
            title: "Khám nghiệm phòng kín & mạch điện",
            brief: "Soi kỹ vết cháy, tủ điện, phòng hóa trang và giấy tờ nạn nhân.",
            secret: "Phòng khóa trong suốt đêm — hung khí có thể không nằm trong tay kẻ bước qua cửa.",
            clues: {
              loc1: "Chân micro ướt sũng, cổ nối dây có vết xém đen nhỏ xíu. Dây cáp bên ghế nằm lỏng, không có vết kéo căng. Dưới khe cửa kẹp phong bì đơn ly hôn đã ký của bà Lan.",
              loc2: "Sau tủ điện hành lang (khuất camera), dây tiếp địa phòng thu vừa bị cắt ngọt. Dây 220V hằn vết kẹp mới kèm mẩu băng keo đen, gờ tủ phủ bụi vữa xám. Trên giá đồ nghề chung, kìm cắt dính mạt đồng tươi và cuộn băng keo bị hụt một đoạn.",
              loc3: "Thùng rác phòng Hà chỉ có vỏ cao dán thảo dược mua ở tiệm thuốc thường. Máy sấy mini trên bàn phủ bụi khô, sạch trơn.",
              loc4: "Chìa khóa phụ phòng thu vẫn treo yên trên móc sau quầy bar. Sổ quỹ trong két bị Quang tẩy xóa, hụt đúng 120 triệu.",
              loc5: "Trong cặp nạn nhân có USB bản demo cũ ghi tên tác giả Minh, kẹp cạnh hợp đồng sáng mai xóa sạch tên và chia Minh 0%. Cạnh đó có USB clip riêng với Hà, kèm điều khoản phạt tiền nặng."
            }
          },
          forensic: {
            badge: "PHÁP Y",
            title: "Khám nghiệm tử thi & vết tích cơ thể",
            brief: "Chốt nguyên nhân chết, giờ chết và soi dấu vết trên tay 4 nghi phạm.",
            secret: "Đừng để miếng cao dán sau gáy đánh lạc hướng khỏi những chấm cháy nhỏ trong lòng bàn tay.",
            clues: {
              loc1: "Lòng bàn tay phải (tư thế nắm micro) và gót chân trái có 2 chấm cháy điện viền xám trắng — chết chắc chắn do ĐIỆN GIẬT cao áp. Thân nhiệt cho thấy nạn nhân chết quanh 23:18–23:22, trước cú chớp đèn 23:25.",
              loc2: "Cổ nạn nhân trắng sạch, không có vết dây siết. Soi tay 4 người: ngón trỏ phải Minh có vết cứa mới còn rớm máu, dính nhọ đen; gấu áo và đế giày bám bụi vữa xám. Ba người kia không có dấu lạ.",
              loc3: "Bóc miếng cao dán sau gáy ông Sơn: 100% thảo dược và bạc hà thường, màng còn nguyên, không có chút thuốc độc nào.",
              loc4: "Máu nạn nhân âm tính hoàn toàn với thuốc ngủ, thuốc phiện hay chất độc. Túi xách bà Lan chỉ có vài vỉ thuốc cảm thường.",
              loc5: "Móng tay nạn nhân không có vết cào giằng co. Bản thảo rơi sát ổ điện bị vò nhàu nhưng không rách."
            }
          },
          profiler: {
            badge: "THẨM VẤN",
            title: "Bắt mâu thuẫn lời khai",
            brief: "Đêm nay ai cũng giấu một bí mật — hãy tách tội nhỏ khỏi tội giết người.",
            secret: "Kẻ nói dối trước chưa chắc là hung thủ. Hãy canh chặt khung giờ 23:18–23:28.",
            clues: {
              loc1: "Bà Lan ban đầu im lặng, sau khai 23:05 chỉ luồn đơn ly hôn qua khe cửa. Bà nghe rõ ông Sơn quát lớn từ bên trong: 'Để yên cho tôi!' rồi đi thẳng lên phố bắt taxi lúc 23:08.",
              loc2: "Minh khẳng định rời quán lúc 22:45, ngồi cửa hàng tiện lợi tới 23:40 và trả tiền mặt. Nhưng lúc bị hỏi về tủ điện, hắn gắt lên: 'Ông ta đổ nước thì chập điện, liên quan gì tôi cắt dây tiếp địa!' — cảnh sát chưa hề nói chi tiết đó.",
              loc3: "Hà nói dối khúc 22:47–22:54 rồi bật khóc thú nhận đã trốn vào phòng hóa trang xóa tin nhắn tình cảm. Suốt Set 2 (22:55–23:17) cô đứng hát, giờ nghỉ 23:18–23:29 ngồi bàn VIP nói chuyện với tay trống và 2 khách quen.",
              loc4: "Quang ấp úng thừa nhận lẻn vào văn phòng lúc 22:46–22:53 để giấu giấy tờ vụ biển thủ 120 triệu. Nhưng từ 22:55 đến 23:29 anh đứng sân khấu rồi chốt bill ngay quầy bar trước mặt phục vụ.",
              loc5: "Một nhạc công nghe rõ lúc 22:32, khi bị ông Sơn gạt tên khỏi bài mới, Minh cười lạnh: 'Ông cướp tên tôi thì cứ giữ lấy mà hát một mình!'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT SỐ",
            title: "Điện áp, Wi-Fi & camera",
            brief: "Đối chiếu đồng hồ thông minh, nhật ký Wi-Fi, camera và cảm biến cửa.",
            secret: "Điện thoại dưới tầng hầm không bao giờ biết nói dối về giờ rời đi.",
            clues: {
              loc1: "Máy đo điện phòng thu báo một cú chập 220V cực mạnh lúc 23:20 — đúng phút đồng hồ trên tay ông Sơn ngừng nhịp tim. Cú chớp đèn 23:25 là do ai đó gạt cầu dao ngắt điện.",
              loc2: "Lịch sử sửa chữa cho thấy Minh là người duy nhất ở quán từng mở thay cầu dao chống giật phòng thu và biết tủ điện hành lang luôn không khóa.",
              loc3: "Camera sảnh quay rõ Hà và Quang chơi trọn Set 2 (22:55–23:17). Suốt giờ nghỉ 23:18–23:29, Hà ngồi yên ở bàn VIP còn Quang đứng quầy bar; chìa khóa phụ không hề bị đụng tới.",
              loc4: "Camera cổng thấy bà Lan lên taxi lúc 23:09, hoàn toàn không thấy Minh đi lên lúc 22:45. Wi-Fi tầng hầm vẫn nối với máy Minh suốt qua 23:20–23:25, tới 23:28 mới rớt mạng; camera cửa hàng tiện lợi tận 23:32 mới thấy hắn mua nước.",
              loc5: "Cảm biến cửa phòng thu xác nhận cánh cửa khóa chết từ 22:46 đến tận 00:29 — không một ai bước vào trong."
            }
          }
        }
      };
    }

    // NHÁNH B: HÀ — MIẾNG DÁN THUỐC PHIỆN QUÁ LIỀU + DỰNG CẢNH ĐIỆN GIẬT
    return {
      ...base,
      solution: { suspect: "Ha", method: "ToxicPatch", motive: "AffairControl" },
      fullTruth: "<strong>Hà</strong> là hung thủ. Bị ông Sơn giữ clip quay lén và ép ký hợp đồng trói buộc 5 năm, trước <strong>22:45</strong> Hà sấy nóng rồi giấu <strong>2 miếng dán giảm đau cực mạnh bị rạch rìa</strong> sau vỏ cao thảo dược, áp thẳng lên gáy đang xoa dầu nóng của ông Sơn. Thuốc ngấm ồ ạt làm ông ngừng thở lúc <strong>23:10</strong> — ngay khi Hà đang hát trên sân khấu. Đến giờ nghỉ <strong>23:22</strong>, cô lấy trộm chìa khóa phụ, lẻn vào hất nước ra chân micro, khóa cửa lúc 23:25 rồi gạt cầu dao đánh lạc hướng sang điện giật.",
      deductionSteps: [
        "Loại trừ điện giật &amp; siết cổ: Không có vết cháy trên tay/chân hay cổ nối micro; dây tiếp địa và cầu dao chống giật nguyên vẹn; máy đo điện không hề báo chập mạch. Cổ nạn nhân không có vết siết dây.",
        "Chốt hung khí miếng dán độc (ToxicPatch): Hai đồng tử co nhỏ như đầu kim, môi tím ngắt, da sau gáy đỏ rộp bóng dầu nóng lẫn gel thuốc, dạ dày chỉ có nước lọc. Lõi miếng cao giấu 2 miếng dán giảm đau cực mạnh bị rạch rìa + sấy nóng khiến thuốc tràn ồ ạt, ngừng thở đúng 23:10 (trước cú chớp đèn 23:25 tới 15 phút!).",
        "Loại bà Lan: Học dược và đứng ngoài cửa lúc 23:05, nhưng cửa không hề mở. Bà nghe giọng ông Sơn đã lè nhè đứt hơi ('để... yên...') do thuốc ngấm, chỉ luồn đơn ly hôn rồi lên taxi về lúc 23:08.",
        "Loại Minh &amp; Quang: Minh tuy cộc cằn giấu biên lai nhưng Wi-Fi tầng hầm rớt mạng từ 22:46 và camera cửa hàng xác nhận anh ở đó từ 22:52 đến 23:35; ông Sơn cũng đã ký chia 40% bản quyền cho Minh. Quang chỉ lén vào văn phòng khúc 22:46–22:53 vì biển thủ, suốt 22:55–23:30 đứng trong camera sân khấu và quầy bar.",
        "Khóa chết Hà (4 chi tiết giao nhau): (1) Chính Hà xoa dầu nóng và dán miếng cao lấy từ túi riêng lúc 22:45; sau gương phòng cô giấu vỏ cao bị rạch, vỉ thuốc phiện rỗng và máy sấy dính keo chảy; (2) Hạt kim tuyến bạc pha san hô (trùng váy và sơn móng của Hà) bám cả trên mép miếng dán lẫn cần cầu dao phụ gạt lúc 23:25; (3) Cô khai đi vệ sinh từ 23:21–23:27 nhưng cảm biến nhà vệ sinh không bật, điện thoại nằm im ở bàn trang điểm, còn camera hành lang bắt vạt khăn choàng trượt sau móc chìa khóa lúc 23:22–23:26, khớp cảm biến cửa phòng thu mở 23:22 → 23:25; (4) Chuyển khoản 8 triệu cho điều dưỡng tư nhân 2 ngày trước, USB clip khống chế trong cặp ông Sơn, cộng cú lỡ miệng nhắc 'hai miếng dán' trước khi cảnh sát công bố."
      ],
      roles: {
        detective: {
          badge: "HIỆN TRƯỜNG",
          title: "Khám nghiệm phòng kín & dấu dàn dựng",
          brief: "Soi kỹ mạch điện, chìa khóa phụ, phòng hóa trang và giấy tờ nạn nhân.",
          secret: "Cú chớp điện lúc 23:25 rất ồn ào — hãy xem nó là hung khí thật hay chỉ là màn kịch che mắt.",
          clues: {
            loc1: "Chân micro và ổ điện nguyên vẹn, không có vết cháy xém; dây cáp dưới sàn không có dấu kéo căng. Lạ ở chỗ vũng nước và đá viên bắn văng từ phía cửa vào chân micro như bị ai cố tình hất. Khe cửa có đơn ly hôn đã ký của bà Lan.",
            loc2: "Tủ điện hành lang hoàn toàn bình thường: dây tiếp địa bắt chặt, cầu dao chống giật hoạt động tốt, kìm trên giá phủ bụi cũ. Riêng trên cần gạt cầu dao phụ (bị ngắt lúc 23:25) dính một hạt kim tuyến bạc pha sắc san hô rất mảnh.",
            loc3: "Giấu sau gương phòng hóa trang của Hà có: vỏ cao dán thảo dược bị rạch mép, một vỉ giấy bạc rỗng in cảnh báo đỏ 'Thuốc dán giảm đau cực mạnh — kiểm soát đặc biệt', và máy sấy mini dính vệt keo nóng dẻo ở đầu vòi.",
            loc4: "Chìa khóa phụ phòng thu treo hơi lệch mặt sau góc máy pha chế (phục vụ xác nhận có rời quầy vài chục giây quanh 23:22). Sổ quỹ trong két bị Quang sửa hụt 120 triệu.",
            loc5: "Trong cặp nạn nhân có hợp đồng ký từ hôm qua chia 40% bản quyền cho Minh (tối nay chỉ cãi vì chậm trả ứng). Kẹp bên dưới là USB đen chứa nhiều clip quay lén Hà và hợp đồng 5 năm dọa hủy sự nghiệp nếu cô bỏ quán."
          }
        },
        forensic: {
          badge: "PHÁP Y",
          title: "Khám nghiệm tử thi & độc chất",
          brief: "Tìm nguyên nhân tử vong thật và soi vết tích nhỏ nhất trên vật chứng.",
          secret: "Coi chừng: cái chết có thể xảy ra im ắng từ rất lâu trước khi đèn hành lang chớp tắt.",
          clues: {
            loc1: "Toàn thân nạn nhân KHÔNG có vết cháy điện nào. Ngược lại, hai đồng tử co nhỏ như đầu kim, môi tím ngắt, da sau gáy dưới miếng dán đỏ rộp bóng dầu nóng lẫn lớp gel lạ — dấu hiệu ngừng thở do ngộ độc thuốc giảm đau cực mạnh. Thân nhiệt báo giờ chết quanh 23:08–23:12, sớm hơn cú chớp đèn tới 15 phút!",
            loc2: "Vùng cổ nạn nhân sạch bóng, không có vết hằn dây cáp hay dấu bị siết cổ.",
            loc3: "Bóc tách miếng dán sau gáy: bên ngoài là vải thảo dược giả, bên trong kẹp 2 miếng dán giảm đau chứa thuốc phiện cực mạnh đã bị rạch rìa. Khi sấy nóng rồi dán lên da xoa dầu nóng, thuốc tràn ồ ạt vào máu làm chết ngạt chỉ sau khoảng 25 phút.",
            loc4: "Vỉ thuốc rỗng bị lau sạch vân tay. Nhưng ở mép keo lớp cao thảo dược bị rạch lại kẹt một hạt kim tuyến bạc pha san hô — trùng y hệt sơn móng và viền váy diễn của Hà (bà Lan mặc đồ đen trơn, tay mộc). Túi bà Lan chỉ có thuốc cảm.",
            loc5: "Dạ dày ông Sơn chỉ có nước lọc sạch — chất độc đi 100% qua vùng da sau gáy."
          }
        },
        profiler: {
          badge: "THẨM VẤN",
          title: "Bắt mâu thuẫn lời khai",
          brief: "Tách bạch lúc nạn nhân tắt thở và lúc hiện trường bị dàn dựng.",
          secret: "Hung thủ hoàn toàn có thể đứng hát dưới ánh đèn ngay khoảnh khắc nạn nhân trút hơi thở cuối.",
          clues: {
            loc1: "Bà Lan khai 23:05 chỉ luồn đơn ly hôn qua khe cửa rồi lên taxi lúc 23:08. Bà nhớ giọng ông Sơn lúc đó khàn đục, thều thào đứt hơi 'để... yên...' rồi im bặt — bà tưởng chồng say rượu.",
            loc2: "Minh tỏ ra cộc cằn và từ chối hợp tác vì bực chuyện bị chửi lúc 22:30. Lúc bị ép mới ném ra biên lai cửa hàng tiện lợi: hắn rời quán lúc 22:45, ngồi uống bia với bạn từ 22:52 đến 23:35.",
            loc3: "Quang thú nhận lén vào văn phòng lúc 22:46–22:53 vì vụ biển thủ, còn suốt 22:55–23:29 đứng sân khấu và quầy bar. Phục vụ nhớ rõ 22:45 chính tay Hà xoa dầu nóng rồi lấy miếng dán từ túi riêng của cô áp lên gáy ông Sơn.",
            loc4: "Hà khẳng định giờ nghỉ 23:21–23:27 chỉ vào nhà vệ sinh dặm phấn. Nhưng khi bị hỏi về bà Lan, cô bất ngờ gắt lên: 'Tôi ở trong nhà vệ sinh, làm sao biết bà Lan học dược có tráo hai miếng dán hay không!' — cảnh sát chưa hề công bố có 2 miếng dán.",
            loc5: "Nhân viên bar kể 2 hôm trước, lúc bị ông Sơn dọa giữ chân, Hà nghiến răng thì thầm: 'Anh không thả tôi ra thì cả hai cùng khổ'."
          }
        },
        cyber: {
          badge: "KỸ THUẬT SỐ",
          title: "Đồng hồ sức khỏe, camera & cảm biến",
          brief: "Lần theo nhịp tim nạn nhân, cảm biến cửa và dấu vết chuyển khoản.",
          secret: "Cú chớp điện 23:25 xảy ra trên một cái xác đã lạnh — hãy soi xem ai chạy vào hành lang từ 23:21 đến 23:26.",
          clues: {
            loc1: "Đồng hồ trên tay ông Sơn báo nhịp tim yếu dần từ 23:01 rồi dừng hẳn đúng 23:10 (trước cú chớp đèn 15 phút!). Máy đo điện phòng thu không hề có cú chập nào — chỉ có 1 lần gạt cầu dao bằng tay lúc 23:25.",
            loc2: "Wi-Fi tầng hầm báo máy Minh rớt mạng từ 22:46; camera và hóa đơn cửa hàng tiện lợi khớp việc anh ngồi với bạn từ 22:52 đến 23:35. Camera cổng thấy bà Lan lên taxi rời đi lúc 23:09.",
            loc3: "Camera quầy bar quay Quang đứng yên từ 23:18 đến 23:30. Cảm biến nhà vệ sinh nữ không bật lượt nào từ 23:21 đến 23:27! Trong khi đó, camera rìa hành lang thấy vạt khăn choàng giống của Hà lướt qua móc chìa khóa phụ lúc 23:22–23:26, khớp cảm biến cửa phòng thu mở lén đúng 23:22 → 23:25.",
            loc4: "Điện thoại Hà có lệnh chuyển 8 triệu cách đây 2 ngày cho một điều dưỡng phòng khám tư, nội dung vỏn vẹn: 'cám ơn em lo giúp thuốc đau lưng'.",
            loc5: "Cảm biến điện thoại cho thấy máy của Hà nằm im lìm trên bàn phòng hóa trang suốt 23:21–23:27 — cô không hề mang vào nhà vệ sinh."
          }
        }
      }
    };
  }
};
