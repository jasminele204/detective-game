window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case05"] = {
  id: "case05",
  order: 5,
  noLocks: true,
  menuTitle: "Vụ 05: Phòng Hát Kín Tầng Hầm Quán Jazz (Conan Hardcore)",
  build: function(variant, _legacyCode) {
    const base = {
      noLocks: true,
      tag: "HỒ SƠ #05 • QUÁN JAZZ NGẦM 'NỐT ĐEN' • CONAN MODE",
      title: "PHÒNG HÁT KÍN DƯỚI TẦNG HẦM QUÁN JAZZ",
      intro: "Quán Jazz ngầm 'Nốt Đen' nằm sâu dưới tầng hầm một tòa nhà Pháp cổ, nổi tiếng với căn phòng thu riêng ốp mút tiêu âm dày đặc đến mức tiếng hét bên trong cũng khó lọt ra ngoài. 00:30 rạng sáng, khi nhân viên phá khóa phòng thu vì chờ quá lâu, nhạc sĩ nổi tiếng kiêm chủ quán Đặng Sơn (46 tuổi) đã gục chết bên chân micro kim loại và cây đàn piano. Mặt sàn gỗ quanh chân ông ướt sũng vũng nước từ ly đá đổ, một sợi dây cáp âm thanh nằm xoắn lỏng bên ghế đàn, sau gáy vẫn dán một miếng cao giảm đau vai gáy, còn bản thảo ca khúc mới sắp đăng ký sáng mai bị vò nhàu rơi ngay sát mép ổ điện.",
      timeline: [
        "21:00 — Đêm nhạc tri ân tại tầng hầm bắt đầu; cả 4 người (Minh, Hà, Quang, Lan) đều có mặt tại quán.",
        "22:30 — Ông Sơn lớn tiếng tranh cãi với kỹ thuật viên Minh sau cánh gà về hợp đồng ca khúc mới và dọa cho nghỉ việc.",
        "22:45 — Ông Sơn than đau mỏi vai gáy, để ca sĩ Hà dán miếng cao giảm đau lên sau gáy rồi xách ly nước đá vào phòng thu cách âm luyện bài, khóa trong và dặn không ai làm phiền trước 00:30.",
        "22:55 — Set nhạc thứ 2 bắt đầu (kéo dài đến 23:17), tiếp theo là giờ nghỉ giải lao từ 23:18 đến 23:28.",
        "23:05 — Bà Lan (vợ ông Sơn, từng học ngành dược) bị phục vụ thoáng thấy đứng lặng lẽ ngoài cửa phòng thu rồi quay bước đi.",
        "23:25 — Đèn chùm sảnh chính tầng hầm bất ngờ chớp sụt áp 3 giây khi ai đó đóng ngắt cầu dao phụ ở tủ điện hành lang.",
        "00:30 — Quán vãn khách; nhân viên phá cửa phòng thu và phát hiện ông Sơn đã tử vong."
      ],
      suspects: [
        { id: "Minh", name: "Minh (Kỹ thuật viên âm thanh)", desc: "Từng cùng ông Sơn sản xuất bản hit của quán nhưng đang mâu thuẫn gay gắt về hợp đồng ca khúc mới và bị dọa đuổi việc lúc 22:30. Nắm rõ sơ đồ dây nối đất và hệ thống điện phòng thu." },
        { id: "Ha", name: "Hà (Ca sĩ chính của quán)", desc: "Có mối quan hệ tình cảm bí mật với ông Sơn suốt 2 năm giữa tin đồn bị ông ta ràng buộc hợp đồng riêng tư khắt khe. Chính tay cô dán miếng cao giảm đau lên cổ nạn nhân lúc 22:45." },
        { id: "Quang", name: "Quang (Nghệ sĩ saxophone & quản lý)", desc: "Nợ cờ bạc nặng, gần đây bị ông Sơn nghi ngờ sửa sổ quỹ quán. Là người giữ quyền tiếp cận chiếc chìa khóa phụ phòng thu treo sau góc quầy bar." },
        { id: "Lan", name: "Lan (Vợ của ông Sơn)", desc: "Từng tốt nghiệp ngành dược; bất ngờ tìm tới quán đêm nay sau khi biết chồng ngoại tình với Hà. Đứng ngay ngoài cửa phòng thu lúc 23:05 rồi rời đi khá vội." }
      ],
      methods: [
        { id: "ElectroMic", label: "Tháo dây tiếp địa và đấu nguồn 220V vào vỏ micro kim loại kết hợp sàn ướt gây điện giật" },
        { id: "ToxicPatch", label: "Tráo miếng dán giảm đau vai gáy thành miếng dán Fentanyl quá liều hấp thụ qua da rồi dựng hiện trường điện giật" },
        { id: "CableChoke", label: "Dùng dây cáp âm thanh siết cổ từ phía sau rồi hất đổ nước giả tai nạn" }
      ],
      motives: [
        { id: "Copyright", label: "Trả thù việc bị cướp trắng bản quyền ca khúc và bị chèn ép sa thải trắng tay" },
        { id: "AffairControl", label: "Thoát khỏi sự khống chế bằng clip riêng tư và trả thù nỗi nhục tình ái" },
        { id: "MoneyDivorce", label: "Che giấu sổ sách biển thủ tiền quán hoặc ngăn chia tài sản ly hôn" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng thu cách âm, chân micro kim loại & thi thể ông Sơn" },
        { id: "loc2", name: "2. Tủ điện hành lang, dây tiếp địa & bảng điều khiển âm thanh" },
        { id: "loc3", name: "3. Phòng hóa trang của Hà & thùng rác hậu trường" },
        { id: "loc4", name: "4. Quầy bar, két quỹ quản lý & khu vực cầu thang lên mặt phố" },
        { id: "loc5", name: "5. Bàn làm việc, cặp tài liệu & hộp đàn piano của nạn nhân" }
      ]
    };

    if (variant === "A") {
      return {
        ...base,
        solution: { suspect: "Minh", method: "ElectroMic", motive: "Copyright" },
        fullTruth: "<strong>Minh (Kỹ thuật viên âm thanh)</strong> là hung thủ — biết ông Sơn định gạch sạch tên và phần chia bản quyền ca khúc mới của mình để nộp đăng ký sáng mai, lúc <strong>22:40</strong> Minh lẻn vào tủ điện hành lang tháo dây tiếp địa và gài cầu nối 220V qua công tắc phụ vào vỏ micro kim loại phòng thu. Đúng <strong>23:20</strong>, thấy qua khe kính quan sát ông Sơn vừa làm đổ ly nước đá ướt sàn khi cúi nhặt bản thảo, Minh cấp nguồn gây điện giật rung thất; đến <strong>23:25</strong> hắn ngắt cầu dao phụ (làm đèn chùm sụt áp 3 giây) để rút vội dây câu rồi chuồn khỏi tầng hầm lúc <strong>23:28</strong>.",
        deductionSteps: [
          "Loại trừ miếng dán Fentanyl (ToxicPatch) &amp; siết cổ dây cáp (CableChoke): Vùng cổ nạn nhân không có vết hằn dây cáp hay xuất huyết siết cổ; sợi dây cáp dưới sàn không có dấu kéo căng. Miếng cao dán sau gáy xét nghiệm 100% thảo dược thông thường (vỏ gói trong phòng hóa trang trùng loại OTC, máy sấy sạch bụi), mẫu máu âm tính hoàn toàn Fentanyl lẫn thuốc ngủ.",
          "Khẳng định thủ pháp (ElectroMic): Lòng bàn tay phải và gót chân trái nạn nhân in rõ 2 vết bỏng điện Joule (vào/ra) kèm tụ máu kiểu rung thất. Trong tủ điện hành lang sau vách, dây tiếp địa phòng thu bị cắt ngọt, vỏ dây nguồn 220V hằn vết kẹp cá sấu mới, và bộ ghi dòng điện nhánh phòng thu bắt trọn cú đoản mạch đúng 23:20:04 (trùng lúc tim ngừng đập trên đồng hồ thông minh).",
          "Loại trừ bà Lan (nghi phạm thế thân #1): Bằng dược và sự xuất hiện lúc 23:05 rất dễ gây nghi, nhưng bà chỉ luồn đơn ly hôn đã ký qua khe cửa đóng kín (cảm biến cửa không hề mở từ 22:46 đến 00:29), nghe ông Sơn gắt rõ 'Để yên cho tôi!' chứng tỏ còn tỉnh táo, rồi bước thẳng lên phố bắt taxi lúc 23:08 (camera cổng &amp; cuốc xe xác nhận). Túi bà chỉ có thuốc cảm thường.",
          "Loại trừ Hà (nghi phạm thế thân #2): Hà nói dối việc rời sảnh lúc 22:47–22:54 (thực ra vào phòng hóa trang xóa tin nhắn vì sợ lộ clip riêng tư). Nhưng cô hát trọn Set 2 (22:55–23:17) và ngồi suốt giờ nghỉ (23:18–23:29) ở ghế VIP ngay trong góc camera sảnh chính cùng tay trống và 2 khách quen — hoàn toàn ngoại phạm đúng phút 23:20 và 23:25.",
          "Loại trừ Quang (nghi phạm thế thân #3): Quang giấu chuyện lẻn vào văn phòng lúc 22:46–22:53 để sửa/giấu chứng từ biển thủ 120 triệu. Nhưng anh đứng thổi saxophone suốt Set 2 (22:55–23:17) và ngồi chốt sổ quầy bar suốt 23:18–23:29 dưới camera; chiếc chìa khóa phụ phòng thu không hề rời móc từ 23:05 đến 23:40.",
          "Bắt lỗi Minh (chuỗi 4 chi tiết giao nhau): (1) Khai rời quán lúc 22:45 ra cửa hàng tiện lợi mặt phố, nhưng camera cầu thang không hề có bóng anh lúc 22:45, bộ định tuyến Wi-Fi hành lang tầng hầm vẫn kết nối máy Minh suốt qua 23:20–23:25 tới tận 23:28 mới ngắt, và hóa đơn/camera cửa hàng tiện lợi xác nhận anh chỉ mua nước lúc 23:32; (2) Kìm cắt dây trên giá đồ nghề chung dính mạt đồng 1,5 mm², gấu tay áo/đế giày Minh dính bụi vữa xám đặc trưng khoang hốc tường tủ điện, còn ngón trỏ phải in vết cứa dây đồng mới toanh kèm nhọ tia lửa; (3) Khi thẩm vấn, Minh buột miệng nhắc tới 'cắt dây tiếp địa' trước khi cảnh sát tiết lộ chi tiết đó; (4) Hồ sơ cặp ông Sơn có bản demo gốc 14 tháng trước mang tên Minh kẹp cạnh hợp đồng sáng mai tước sạch phần chia tác quyền xuống 0%!"
        ],
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm mạch điện & dấu vết phòng thu",
            brief: "Bạn phụ trách kiểm tra micro, ổ cắm, tủ điện, phòng hóa trang và hồ sơ trong văn phòng.",
            secret: "Đừng dừng ngay ở bằng dược của bà Lan hay sổ quỹ hụt tiền của Quang — trong căn phòng khóa kín từ bên trong, chính ổ đấu nối phía sau vách mới nói thật.",
            clues: {
              loc1: "Chân micro kim loại đứng giữa vũng nước đá có một vết xém đen rất nhỏ ngay cổ nối cáp. Sợi dây cáp âm thanh xoắn lỏng cạnh ghế đàn không có vết kéo giãn hay trầy xoắn bất thường. Dưới khe cửa phòng thu (chốt trong vẫn nguyên vẹn tới khi phá khóa lúc 00:30) kẹp một phong bì đơn ly hôn đã ký của bà Lan luồn từ ngoài vào.",
              loc2: "Mở hộp đấu nối âm thanh phía sau tủ điện hành lang (nằm trong lối hành lang kỹ thuật khuất sau sân khấu, ngoài tầm camera sảnh): dây tiếp địa phòng thu vừa bị cắt ngọt bằng kìm sắc, lớp nhựa dây nguồn 220V còn vết kẹp cá sấu mới kẹp rồi rút vội kèm một mẩu băng keo đen dính sát rãnh cáp, trên gờ tủ đọng lớp bụi vữa xám li ti. Trên giá đồ nghề chung sau cánh gà, chiếc kìm cắt cộng lực dính mạt đồng tiết diện 1,5 mm² mới tinh và cuộn băng keo cách điện bị thiếu khoảng 30 cm.",
              loc3: "Thùng rác phòng hóa trang của Hà chỉ có vỏ gói cao dán thảo dược bình thường bán phổ thông ở hiệu thuốc (không có vỏ bao thuốc kê đơn kiểm soát nào). Chiếc máy sấy mini trên bàn trang điểm bám bụi khô, sạch bóng dấu keo dán.",
              loc4: "Chiếc chìa khóa phụ phòng thu vẫn treo nguyên trên móc góc tường sau quầy bar. Két quỹ trong văn phòng quản lý cho thấy sổ thu chi bị Quang sửa tẩy làm hụt khoảng 120 triệu đồng.",
              loc5: "Trong cặp tài liệu khóa ở hộp đàn piano (mới mở niêm phong) có 2 tập giấy đáng chú ý: (1) Một chiếc USB chứa bản demo gốc thu cách đây 14 tháng mang tên tác giả Minh, kẹp cùng bản hợp đồng đăng ký sáng mai xóa sạch tên đồng tác giả và hạ phần chia lợi nhuận của Minh xuống 0%; (2) Một USB riêng chứa vài clip nhạy cảm giữa ông Sơn và Hà kèm điều khoản phạt nặng nếu đơn phương hủy hợp đồng (chưa ghi thời hạn phát tán hay đe dọa nào đêm nay)."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (điện giật, miếng dán độc hay siết cổ) và đối chiếu dấu vết cơ thể 4 nghi phạm.",
            secret: "Vết bỏng điện đầu vào (Joule) nhiều khi chỉ nhỏ bằng hạt đậu — đừng để miếng cao dán sau gáy làm lệch hướng khám nghiệm!",
            clues: {
              loc1: "Kết luận quyết định: Soi kỹ lòng bàn tay phải (tư thế nắm thân micro) và gót chân trái mang giày da ẩm nước phát hiện 2 vết bỏng điện tròn viền trắng xám đặc trưng (dấu Joule vào và ra) kèm tụ máu cơ tim kiểu rung thất — nạn nhân tử vong do ĐIỆN GIẬT CAO ÁP! Thân nhiệt và độ cứng hàm đặt mốc tử vong quanh 23:18–23:22 (khoảng 5 phút trước cú chớp đèn chùm 23:25).",
              loc2: "Vùng cổ nạn nhân sạch bóng, hoàn toàn không có vết hằn dây cáp hay chấm xuất huyết do siết cổ. Soi tay và cổ áo 4 người dưới đèn sáng: Quang dính ít mực in; Hà sạch (sơn móng nhũ bạc nguyên vẹn); Lan tay mộc không dấu hóa chất; riêng ngón trỏ tay phải của Minh có vết cứa mảnh 0,5 cm còn tươi (chưa đóng vảy) dính chấm nhọ đen, kèm bụi vữa xám bám mép ống tay áo và rãnh đế giày (anh ta bảo vết cứa do sửa mạch từ hôm qua).",
              loc3: "Bóc miếng cao dán giảm đau sau gáy ông Sơn kiểm tra: 100% thảo dược và tinh dầu bạc hà thông thường, không có dấu cắt rạch màng hay lớp keo kép, âm tính hoàn toàn với Fentanyl và độc chất thấm qua da.",
              loc4: "Mẫu máu nhanh của ông Sơn âm tính hoàn toàn với thuốc gây nghiện, thuốc ngủ hay độc tố tiêu hóa. Kiểm tra nhanh túi xách bà Lan chỉ thấy thuốc cảm cúm và viên ngậm ho phổ thông.",
              loc5: "Dưới đầu ngón tay trái nạn nhân chỉ bám bụi nhựa thông phím đàn và nước lạnh; bản thảo ca khúc rơi sát ổ điện không có vết xé giằng co."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách bóc tách mâu thuẫn lời khai — đêm nay ai trong quán Jazz này cũng đang giấu một sự thật riêng.",
            secret: "Đừng vội kết tội người đầu tiên ấp úng nói dối! Hãy đối chiếu lời thú nhận với đúng mốc 23:18–23:28.",
            clues: {
              loc1: "Bà Lan lúc đầu rất lạnh lùng từ chối giải thích việc đứng trước cửa phòng thu lúc 23:05, sau mới thú nhận bà chỉ luồn phong bì đơn ly hôn đã ký qua khe dưới cánh cửa (không hề mở khóa). Bà nhớ rõ nghe giọng ông Sơn từ trong phòng quát lớn rất tỉnh táo: 'Để yên cho tôi!' rồi lập tức bước thẳng lên mặt phố gọi xe về lúc 23:08.",
              loc2: "Minh khẳng định chắc nịch sau trận cãi vã lúc 22:30 anh đã gói đồ rời quán thẳng lên mặt phố lúc 22:45, ngồi uống nước bên cửa hàng tiện lợi gần đó tới tận 23:40 rồi mới quay lại lấy dây loa — nói mình trả tiền mặt nên không giữ biên lai. Thế nhưng khi nghe hỏi có từng chạm vào tủ điện hành lang tối nay không, Minh bất ngờ sừng sộ buột miệng: 'Ông ta làm đổ ly nước ngay chân micro thì đoản mạch, liên quan quái gì tôi cắt dây tiếp địa!' (cảnh sát chưa hề công bố việc dây tiếp địa bị cắt!).",
              loc3: "Hà ban đầu nói dối suốt từ 22:45 đến lúc hát chỉ đứng trong cánh gà, sau bật khóc thú nhận đã lẻn vào phòng hóa trang lúc 22:47–22:54 để xóa tin nhắn riêng vì sợ lộ chuyện tình cảm. Cô xác nhận cả Set 2 (22:55–23:17) cô đứng hát trước mặt khách, còn giờ nghỉ 23:18–23:29 ngồi nguyên ở bàn VIP phía trước nói chuyện với tay trống và 2 vị khách quen.",
              loc4: "Quang cũng lúng túng thú nhận đã nói dối về khoảng trống 22:46–22:53 — anh chỉ chui vào văn phòng giấu tờ phiếu chi chỉnh sửa vụ biển thủ 120 triệu. Cả nhân viên pha chế lẫn ban nhạc xác nhận suốt 22:55–23:17 Quang đứng sân khấu và 23:18–23:29 anh đứng ngay quầy bar chốt bill, không hề rẽ vào hành lang phòng thu.",
              loc5: "Một nhạc công trong ban nhạc xác nhận lúc 22:32 khi bị ông Sơn gạt phắt yêu cầu ký giấy tác quyền, Minh không gào khóc mà chỉ nén giọng đầy uất hận: 'Ông cướp tên tôi trên tờ đăng ký sáng mai thì cứ giữ lấy mà hát!'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Biểu đồ điện áp, Wi-Fi & camera sảnh",
            brief: "Bạn phụ trách đọc bộ ghi dòng điện nhánh, nhật ký Wi-Fi tầng hầm, camera sảnh và cảm biến cửa phòng thu.",
            secret: "Bộ định tuyến Wi-Fi tầng hầm âm thầm ghi lại thời điểm từng điện thoại rời khỏi vùng phủ sóng ngầm dưới đất!",
            clues: {
              loc1: "Bộ ghi dòng điện nhánh phòng thu ghi nhận một cú phóng dòng đoản mạch 220V cực gắt đúng lúc 23:20:04 (trùng khít giây đồng hồ thông minh ông Sơn ngừng nhịp tim — sớm hơn 5 phút so với cú chớp đèn chùm lúc 23:25:04 do thao tác đóng ngắt cầu dao phụ kéo dài 3 giây!).",
              loc2: "Nhật ký trao đổi kỹ thuật 3 tuần trước với thợ điện tòa nhà cho thấy Minh là nhân sự duy nhất của quán từng phụ thay cầu dao chống giật (ELCB) phòng thu và biết rõ ổ khóa tủ điện hành lang luôn để mở.",
              loc3: "Camera sảnh chính ghi hình trọn vẹn Hà và Quang biểu diễn trên sân khấu suốt Set 2 (22:55–23:17); sang giờ nghỉ 23:18–23:29, camera tiếp tục thấy rõ Hà ngồi trò chuyện tại bàn VIP cùng tay trống, còn Quang đứng chốt sổ tại quầy bar. Chiếc chìa khóa phụ ở góc máy pha chế hoàn toàn không bị chạm tới từ 23:05 đến 23:40.",
              loc4: "Camera cổng mặt phố xác nhận bà Lan lên taxi rời đi lúc 23:09 — và KHÔNG hề ghi nhận Minh bước lên lúc 22:45 như lời khai! Nhật ký trạm phát Wi-Fi nội bộ hành lang tầng hầm (AP_NotDen_Hallway) chỉ ra máy của Minh vẫn duy trì kết nối ngay dưới hầm qua suốt khung 23:20–23:25, đến đúng 23:28 mới ngắt sóng! Đối chiếu camera/hóa đơn cửa hàng tiện lợi trên phố cho thấy mãi 23:32 Minh mới vào mua chai nước.",
              loc5: "Cảm biến đóng/mở cửa phòng thu cách âm xác nhận cánh cửa KHÔNG hề mở lần nào suốt từ 22:46 đến 00:29 — khớp hoàn toàn việc bẫy điện được đấu từ tủ kỹ thuật ngoài hành lang chứ không cần đột nhập vào trong."
            }
          }
        }
      };
    }

    // NHÁNH B: HÀ (CA SĨ CHÍNH) — MIẾNG DÁN FENTANYL RẠCH MÀNG + LÀM NÓNG — DỰNG CẢNH ĐIỆN GIẬT
    return {
      ...base,
      solution: { suspect: "Ha", method: "ToxicPatch", motive: "AffairControl" },
      fullTruth: "<strong>Hà (Ca sĩ chính)</strong> là hung thủ — bị ông Sơn nắm giữ clip riêng tư cùng hợp đồng 5 năm ép buộc không cho rời quán, trước <strong>22:45</strong> Hà dùng máy sấy làm nóng và khéo léo tráo <strong>2 miếng dán Fentanyl 100 mcg/h bị rạch màng kiểm soát</strong> vào sau lớp cao dán thảo dược rồi dán lên vùng gáy đang xoa dầu nóng của ông Sơn (gây phóng thích độc tố dồn dập khiến ông ngừng thở lúc <strong>23:10</strong> — ngay lúc Hà đang đứng hát trên sân khấu!). Đến giờ nghỉ <strong>23:22</strong>, Hà mượn lén chìa khóa phụ lẻn vào phòng thu hất nước đá hướng về chân micro, khóa cửa lại lúc 23:25:01 rồi gạt cầu dao phụ lúc <strong>23:25:04</strong> để ngụy tạo tai nạn điện giật.",
      deductionSteps: [
        "Loại trừ điện giật (ElectroMic) &amp; siết cổ dây cáp (CableChoke): Chân micro và ổ cắm hoàn toàn không có vết cháy xém; dây tiếp địa phòng thu bắt ốc chặt nguyên, cầu dao chống giật (ELCB) hoạt động bình thường, bộ ghi điện nhánh không hề có cú đoản mạch nào lúc 23:10 hay 23:20. Cổ nạn nhân không có vết hằn dây cáp hay xuất huyết; bàn tay/chân hoàn toàn không có vết bỏng Joule.",
        "Khẳng định thủ pháp (ToxicPatch): Đồng tử co nhỏ như đầu kim, phổi phù nặng, vùng da sau gáy dưới miếng dán đỏ rộp bám gel thuốc trong khi dạ dày chỉ có nước lọc. Xét nghiệm lớp dán phát hiện 2 miếng Fentanyl 100 mcg/h xếp chồng bị rạch rìa màng kiểm soát giấu sau lớp thảo dược giả — kết hợp dầu nóng và nhiệt làm nóng trước khi dán gây phóng thích ồ ạt (dose dumping), tử vong do liệt hô hấp lúc 23:10 (sớm 15 phút so với cú sụt áp 23:25!).",
        "Loại trừ bà Lan (nghi phạm thế thân #1): Bà Lan từng học dược và đứng ở cửa lúc 23:05, nhưng cảm biến cửa chứng minh không mở lúc 23:05 (bà chỉ luồn đơn ly hôn qua khe cửa); bà nghe giọng ông Sơn nặng đục lè nhè ('để... yên...') do thuốc bắt đầu ngấm rồi bước thẳng lên taxi rời đi lúc 23:08 (camera &amp; cuốc xe xác nhận). Túi bà chỉ có thuốc cảm thường.",
        "Loại trừ Minh (nghi phạm thế thân #2): Minh ban đầu tỏ ra gai góc không chịu đưa biên lai vì hận chuyện trễ lương, nhưng Wi-Fi tầng hầm ngắt từ 22:46 và camera/hóa đơn cửa hàng tiện lợi xác nhận anh mua đồ lúc 22:52 rồi ngồi với bạn đến 23:35! Hợp đồng trong cặp ông Sơn cũng đã ký chia 40% bản quyền cho Minh từ hôm qua.",
        "Loại trừ Quang (nghi phạm thế thân #3): Quang giấu việc lẻn vào văn phòng lúc 22:46–22:53 vì biển thủ 120 triệu, nhưng camera sảnh/quầy bar ghi anh đứng thổi sax (22:55–23:17) và chốt bill liên tục suốt giờ nghỉ (23:18–23:30) — hoàn toàn ngoại phạm trong khung dàn dựng 23:22–23:25.",
        "Bắt lỗi Hà (chuỗi 4 chi tiết giao nhau): (1) Chính Hà tự lấy miếng dán từ túi riêng dán lên gáy ông Sơn lúc 22:45; sau gương phòng hóa trang giấu vỏ thảo dược bị rạch, vỉ Fentanyl rỗng (lau sạch vân tay) và máy sấy mini dính vệt keo nóng dẻo; (2) Hạt kim tuyến nhũ bạc pha san hô li ti (khớp sơn móng/váy diễn của Hà, khác hẳn bà Lan tay mộc áo len trơn) bám trên cả mép dính miếng dán lẫn cần cầu dao phụ gạt lúc 23:25; (3) Cô khai đi nhà vệ sinh từ 23:21–23:27, nhưng cảm biến cửa nhà vệ sinh không bật lượt nào, camera rìa hành lang bắt vạt khăn choàng tua rua trượt sau móc chìa khóa phụ lúc 23:22–23:26, và cảm biến cửa phòng thu bật đúng 23:22:35 → 23:25:01; (4) Giao dịch ẩn 8 triệu gửi điều dưỡng tư nhân 2 ngày trước ('thuốc đau lưng'), USB clip riêng tư kèm hợp đồng 5 năm ép buộc trong cặp ông Sơn, cộng cú lỡ lời khi Hà buột miệng nói 'hai miếng dán' trước lúc cảnh sát công bố!"
      ],
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm mạch điện & dấu vết phòng thu",
          brief: "Bạn phụ trách kiểm tra mạch điện, chìa khóa phụ, thùng rác phòng hóa trang và cặp hồ sơ văn phòng.",
          secret: "Đừng bị việc bà Lan học dược và cú sụt áp đèn chùm lúc 23:25 dắt mũi — hãy soi kỹ xem có thật sự tồn tại bẫy điện hay nước đá đổ tự nhiên không!",
          clues: {
            loc1: "Kiểm tra chân micro kim loại và ổ cắm sát vũng nước đá: lớp nhựa cách điện lành lặn, dây cáp không hề có vết cháy xém; sợi dây cáp âm thanh xoắn lỏng không có dấu siết căng. Kỳ lạ nhất là vũng nước và mảnh đá bắn văng hướng từ cửa phòng vào phía chân micro (như bị ai cố ý hất từ lối vào). Khe dưới cánh cửa có phong bì đơn ly hôn đã ký của bà Lan.",
            loc2: "Mở tủ điện hành lang và hộp đấu nối âm thanh: dây tiếp địa phòng thu vẫn bắt vít chặt cứng, cầu dao chống giật (ELCB) thử tải đạt chuẩn 100% — hoàn toàn không có bẫy đấu điện 220V! Chiếc kìm cắt trên giá đồ nghề chung phủ bụi cũ. Tuy nhiên trên cạnh nhựa công tắc cầu dao phụ (bị ngắt lúc 23:25) dính một hạt kim tuyến nhũ bạc pha sắc san hô rất mảnh.",
            loc3: "Bới sâu thùng rác và góc khuất sau gương phòng hóa trang của Hà phát hiện: một vỏ gói cao dán thảo dược bị rạch khéo theo đường mép, một vỉ bao giấy bạc rỗng in dòng chữ đỏ 'Fentanyl Transdermal System 100 mcg/h — kiểm soát đặc biệt', cùng chiếc máy sấy mini bám vệt keo sáp dẻo thoảng mùi thảo dược lẫn hóa chất ở đầu vòi.",
            loc4: "Chiếc chìa khóa phụ phòng thu treo hơi lệch mặt so với thói quen ở móc sau góc máy pha chế (phục vụ xác nhận có chạy ra bưng đồ vài chục giây quanh 23:22). Sổ quỹ văn phòng đúng là bị Quang chỉnh sửa hụt 120 triệu.",
            loc5: "Trong cặp tài liệu khóa ở hộp đàn piano (mới mở niêm phong) lộ ra 2 sự thật đảo chiều: (1) Hợp đồng bản quyền ký từ hôm qua ghi rõ ông Sơn đã đồng ý chia 40% tác quyền cho Minh (tranh cãi lúc 22:30 chỉ vì chậm ứng tiền); (2) Một chiếc USB đen chứa loạt clip riêng tư quay lén Hà kẹp cùng dự thảo hợp đồng ràng buộc 5 năm dọa phá hủy sự nghiệp nếu cô chuyển sang hãng đĩa khác!"
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách xác định nguyên nhân tử vong (điện giật, miếng dán độc hay siết cổ) và soi dấu vết vi thể trên bằng chứng.",
          secret: "Cú chớp điện lúc 23:25 rất dễ khiến người ta bỏ qua đồng tử co nhỏ và lớp gel thuốc lẩn sau lớp cao dán thảo dược trên gáy nạn nhân!",
          clues: {
            loc1: "Kết luận đảo ngược tình thế: Toàn thân nạn nhân (kể cả lòng bàn tay và gót chân) hoàn toàn KHÔNG có vết bỏng điện Joule hay dấu rung thất! Thay vào đó, đồng tử hai mắt co nhỏ li ti như đầu kim, phổi phù nặng, môi tím tái và vùng da sau gáy dưới miếng dán đỏ rộp bóng dầu nóng lẫn lớp gel thuốc trong suốt — dấu hiệu điển hình ngộ độc cấp Fentanyl qua da gây liệt trung khu hô hấp! Thân nhiệt và độ cứng hàm đặt mốc tử vong quanh 23:08–23:12 (khoảng 15 phút TRƯỚC cú sụt áp 23:25!).",
            loc2: "Vùng cổ nạn nhân hoàn toàn sạch bóng, không hề có vết hằn siết dây cáp hay xuất huyết do ngạt cơ học.",
            loc3: "Tách lớp miếng dán sau gáy nạn nhân gửi xét nghiệm nhanh: lớp ngoài chỉ là vải cao dán thảo dược ngụy trang, nhưng lõi trong giấu tới 2 miếng dán giảm đau gây nghiện Fentanyl 100 mcg/h xếp chồng và đã bị rạch rìa màng kiểm soát! Khi được sấy nóng trước rồi áp lên vùng da đã xoa dầu nóng sung huyết, màng hỏng gây phóng thích thuốc dồn dập (dose dumping), đủ làm liệt hô hấp chỉ sau khoảng 25 phút.",
            loc4: "Kiểm tra vi thể lớp giấy bạc Fentanyl rỗng: bề mặt bị lau sạch hoàn toàn không sót dấu vân tay của bà Lan hay ai khác. Riêng rìa keo phía dưới lớp cao dán thảo dược rạch mép lại kẹt dính một mảnh nhũ kim tuyến bạc pha sắc san hô siêu nhỏ — trùng khớp màu sơn móng và viền váy diễn của ca sĩ Hà (bà Lan mặc len đen trơn, tay mộc hoàn toàn không nhũ!). Túi xách bà Lan chỉ có thuốc cảm thường.",
            loc5: "Dịch dạ dày nạn nhân chỉ chứa nước lọc sạch, âm tính với thuốc ngủ và độc chất đường uống — chứng minh 100% độc tố đi qua da vùng sau gáy."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách khai thác mâu thuẫn lời khai — đừng bị vẻ bình tĩnh trên sân khấu hay bằng dược của bà Lan đánh lừa.",
          secret: "Phân biệt rõ lúc nạn nhân ngừng thở (23:10) với lúc hiện trường bị dàn dựng (23:22–23:25) — hung thủ hoàn toàn có thể có ngoại phạm sân khấu đúng lúc nạn nhân chết!",
          clues: {
            loc1: "Bà Lan thú nhận lúc 23:05 chỉ luồn phong bì đơn ly hôn qua khe cửa phòng thu rồi bỏ lên phố bắt taxi lúc 23:08 (không mở khóa). Khi được hỏi nạn nhân có đáp lại không, bà nhíu mày nhớ lại: 'Giọng ông ấy nghe nặng đục và lè nhè lắm — chỉ thều thào được chữ để... yên... rồi im bặt, tôi tưởng ông ấy say rượu'.",
            loc2: "Minh tỏ ra cực kỳ gai góc và ban đầu từ chối hợp tác vì bực chuyện bị chậm tiền lương và chửi mắng lúc 22:30, khiến ai cũng nghi. Khi bị ép đối chiếu, anh mới lạnh lùng ném ra hóa đơn cửa hàng tiện lợi mặt phố: anh bỏ đi từ 22:45 và ngồi uống bia với bạn suốt từ 22:52 đến 23:35.",
            loc3: "Quang cúi đầu nhận tội giấu chuyện lẻn vào văn phòng lúc 22:46–22:53 vì vụ biển thủ 120 triệu, nhưng cả Set 2 (22:55–23:17) anh đứng thổi sax cùng Hà và giờ nghỉ 23:18–23:29 đứng chốt sổ quầy bar. Phục vụ bàn nhớ rõ lúc 22:45 chính tay Hà xoa thêm dầu nóng rồi rút miếng dán từ túi trang điểm riêng của cô (chứ không lấy hộp sơ cứu quán) áp lên gáy ông Sơn; đồng thời một nhạc công kể hôm trước thấy Hà tranh cãi căng thẳng với ông Sơn đòi sang hãng đĩa mới.",
            loc4: "Hà khẳng định suốt giờ nghỉ giải lao cô chỉ đi vào nhà vệ sinh dặm phấn từ 23:21 đến 23:27, không hề đi ngang máy pha chế hay tủ điện. Thế nhưng khi nghe hỏi về bà Lan, Hà bất ngờ sẩy miệng cáu gắt: 'Lúc đó tôi đang trong nhà vệ sinh, làm sao biết được bà Lan học dược có lén tráo hai miếng dán hay không!' — trong khi cảnh sát chưa từng tiết lộ bên dưới vỏ cao dán có tới hai miếng Fentanyl!",
            loc5: "Nhân viên bar nhắc thêm: khi bị ông Sơn dọa giữ chân giữa quán 2 ngày trước, Hà từng nghiến giọng thì thầm 'Nếu anh không thả tôi ra, cả hai đều khổ'."
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Đồng hồ sức khỏe, camera & lịch sử giao dịch",
          brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, bộ ghi điện nhánh, cảm biến cửa phòng/nhà vệ sinh và giao dịch ẩn.",
          secret: "Cú chớp điện 23:25 thực chất diễn ra sau khi nhịp tim trên cổ tay nạn nhân đã dừng hẳn — hãy lần theo đúng dấu chân từ 23:21 đến 23:26!",
          clues: {
            loc1: "Đồng hồ sức khỏe trên tay ông Sơn ghi nhận nhịp thở và nhịp tim chậm dần từ 23:01 rồi ngừng đập hoàn toàn vào đúng 23:10 (TRƯỚC cú sụt áp cầu dao 23:25 tới 15 phút!). Đồng thời, bộ ghi điện nhánh phòng thu không hề có cú đoản mạch 220V nào lúc 23:10 hay 23:20 — chỉ có duy nhất một thao tác ngắt/bật cầu dao phụ thủ công lúc 23:25:04.",
            loc2: "Log trạm phát Wi-Fi tầng hầm xác nhận máy Minh ngắt sóng ngay từ 22:46, trùng khớp camera/hóa đơn quẹt thẻ cửa hàng tiện lợi trên phố lúc 22:52 và hình ảnh anh ngồi cùng bạn tới 23:35. Camera cổng mặt phố cũng ghi rõ bà Lan bước lên taxi rời quán lúc 23:09.",
            loc3: "Bộ ba dữ liệu khóa chặt màn dàn dựng: (1) Quang ở nguyên trong góc camera quầy bar suốt 23:18–23:30; (2) Cảm biến cửa nhà vệ sinh nữ không ghi nhận bất kỳ lượt ra vào nào từ 23:21 đến 23:27 (bác bỏ hoàn toàn lời khai của Hà!), còn camera rìa hành lang quầy bar bắt được vạt khăn choàng tua rua sáng màu giống trang phục Hà trượt sau góc móc chìa khóa phụ lúc 23:22 và quay ra lúc 23:26; (3) Cảm biến cửa phòng thu ghi nhận đúng 1 lần mở/đóng trái phép lúc 23:22:35 → 23:25:01 (3 giây trước cú ngắt cầu dao!).",
            loc4: "Lịch sử chuyển khoản ẩn trên điện thoại Hà có một giao dịch 8 triệu đồng cách đây 2 ngày gửi tới tài khoản một điều dưỡng phòng khám tư nhân với lời nhắn mơ hồ 'cám ơn em lo giúp thuốc đau lưng'.",
            loc5: "Dữ liệu thiết bị cho thấy điện thoại của Hà nằm yên bất động tại bệ gương phòng hóa trang suốt từ 23:21 đến 23:27 — không hề mang vào nhà vệ sinh như lời khai."
          }
        }
      }
    };
  }
};