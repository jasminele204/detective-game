window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case19"] = {
  id: "case19",
  order: 19,
  menuTitle: "Vụ 19: Rạp Hát Tuồng Cổ & Xác Con Rối Sống (Hậu Trường)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #19 • RẠP HÁT TUỒNG CỔ TRĂM NĂM — PHÒNG HẬU TRƯỜNG",
      title: "ĐÊM CÚNG TỔ NGHỀ & MÀN MÚA RỐI KHÓC ĐÊM",
      intro: "Cơn mưa đêm tầm tã đập ầm ầm lên mái ngói rêu phong của rạp hát tuồng cổ sắp bị san phẳng vào sáng mai. Giữa hành lang hậu trường ẩm mục treo lủng lẳng hơn 30 con rối gỗ mặc áo bào vẽ mặt phấn trắng trợn mắt vô hồn, bầu gánh độc đoán Trần Lệ Quân (58 tuổi) tự đóng cửa làm lễ cúng Tổ nghề cuối cùng. Đúng 23:20, phá tung cánh cửa chính hậu trường bị chốt then gỗ từ bên trong, cả đoàn chết lặng: ông Quân ngồi cứng đờ trên chiếc ghế hóa trang trước tấm gương nứt đôi, mặt còn nguyên lớp phấn tuồng trắng bệch vẽ môi đỏ lòm, hai cánh tay bị những sợi dây tơ rối buộc treo giật ngược lên cao như một con rối gỗ sống! Ngay sát tay nạn nhân là chén trà sâm nóng uống dở và bức tượng rối gỗ 'Cô Đào Bạc Mệnh' đã nứt toác đôi mắt.",
      timeline: [
        "21:00 — Cả 4 người (Nghĩa, Đào, Toàn, Bình) có mặt tại rạp hát cổ để dọn dẹp đạo cụ đêm cuối trước khi bàn giao đất sáng mai.",
        "21:40 — Nhạc công Toàn cãi nhau kịch liệt với ông Quân ngay trên sân khấu chính vì bị cướp trắng bản quyền vở tuồng cổ; quản lý Bình cũng tranh cãi chuyện chia tiền bán đất rạp hát 60 tỷ.",
        "22:15 — Nữ đào chính Đào bưng chén trà sâm nóng đặt lên bàn hóa trang cho ông Quân rồi rời ra ngoài; lúc 22:20 ông Quân tự chốt then gỗ cửa chính hậu trường để hóa trang tạ Tổ một mình.",
        "22:50 — Giữa đêm vắng, chiếc trống chầu cổ đặt giữa sân khấu chính bỗng tự vang lên 3 hồi dồn dập rợn tóc gáy, cùng lúc dàn đèn chiếu hậu trường chập nổ tối om suốt 5 phút (22:50–22:55).",
        "23:20 — Gọi mãi không thấy tiếng trả lời sau làn khói hương dày đặc, cả nhóm hợp sức phá chốt cửa chính hậu trường và phát hiện thi thể ông Quân."
      ],
      suspects: [
        { id: "Nghia", name: "Nghĩa (Nghệ nhân chạm rối gỗ & điều khiển dây — 45 tuổi)", desc: "Thông thạo toàn bộ hệ thống giàn giáo ròng rọc trên trần hậu trường và là người tạc bức rối 'Cô Đào Bạc Mệnh'. Vợ ruột anh từng bị ông Quân cướp kịch bản, vu oan rồi chết treo cổ ngay trên xà sân khấu cách đây 6 năm." },
        { id: "Dao", name: "Đào (Nữ đào chính của gánh hát — 31 tuổi)", desc: "Người trực tiếp pha chén trà sâm nóng lúc 22:15 và giữ chìa khóa cửa ngách phòng phục trang nữ thông sang hậu trường. Suốt 4 năm qua bị ông Quân nắm giữ bằng chứng vụ tai nạn bỏ trốn năm xưa để ép ký hợp đồng nô lệ." },
        { id: "Toan", name: "Toàn (Nhạc công đánh trống chầu — 50 tuổi)", desc: "Phụ trách phòng nhạc cụ và chiếc trống chầu cổ giữa sân khấu. Vừa bị ông Quân cướp trắng bản viết tay vở tuồng gia truyền đem bán cho hãng phim và vừa cãi nhau nảy lửa lúc 21:40." },
        { id: "Binh", name: "Bình (Quản lý rạp kiêm cháu nuôi nạn nhân — 29 tuổi)", desc: "Giữ chìa khóa tủ hóa chất xi mạ đạo cụ, hộp cầu dao sân khấu và là người duy nhất thừa kế trọn vẹn hợp đồng bán đất rạp hát 60 tỷ nếu ông Quân qua đời trước lễ ký sáng mai." }
      ],
      methods: [
        { id: "CyanideTea", label: "Pha muối Natri Xyanua (NaCN) lấy từ dung dịch đánh bóng mũ mão tuồng vào trà sâm nóng rồi lẻn qua cửa ngách treo tay xác giả ma" },
        { id: "PulleyGarrote", label: "Kích bẫy nước đánh 3 hồi trống chầu át tiếng lúc 22:50, từ giàn giáo trần thả thòng lọng dây thép rối siết cổ rồi móc treo hai tay xác" },
        { id: "StageCurse", label: "Hít bụi sơn chì mặt nạ cổ kết hợp hoảng loạn nghe tiếng trống Tổ nghề đòi mạng dẫn tới đột quỵ xuất huyết não" }
      ],
      motives: [
        { id: "BlackmailEscape", label: "Đoạt lại bằng chứng vụ tai nạn 4 năm trước để thoát khỏi xiềng xích bị tống tiền và ép làm con rối kiếm tiền suốt đời" },
        { id: "WifePuppetRevenge", label: "Trả thù việc ông Quân cướp kịch bản và treo cổ sát hại người vợ quá cố 6 năm trước ngay trên xà sân khấu này" },
        { id: "TheaterSale", label: "Chiếm trọn hợp đồng bán đất rạp hát 60 tỷ hoặc trả thù vụ cướp bản quyền vở tuồng cổ gia truyền" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng hậu trường, bàn gương hóa trang, dây rối & thi thể ông Quân" },
        { id: "loc2", name: "2. Giàn giáo ròng rọc trên trần hậu trường & xưởng chạm rối của Nghĩa" },
        { id: "loc3", name: "3. Phòng phục trang nữ có cửa ngách khóa sập & tủ hóa chất đánh bóng mũ mão" },
        { id: "loc4", name: "4. Sân khấu chính đặt trống chầu cổ, phòng nhạc cụ & tủ cầu dao điện" },
        { id: "loc5", name: "5. Phòng bán vé đầu rạp & bàn thờ Tổ nghề đặt rương mặt nạ cổ" }
      ],
      lock1Title: "Rương gỗ sơn son thếp vàng đựng mặt nạ Tổ nghề (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ các thành viên (tránh nhầm với 30 con rối hay 60 tỷ):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2243",
        solution: { suspect: "Dao", method: "CyanideTea", motive: "BlackmailEscape" },
        twistText: "Khi điều tra viên nhấc chiếc khăn nhung che góc hẹp sát tủ áo bào phía sau ghế hóa trang, một cánh CỬA NGÁCH GỖ MÀU TỐI khóa lò xo tự sập nối thẳng sang phòng phục trang nữ của Đào lộ ra hoàn toàn — và mắc ngay bản lề là mảnh tua rua màu đỏ từ tay áo diễn của cô! Đồng thời thoang thoảng dưới đáy chén trà sâm là một mùi hạnh nhân đắng cực kỳ sắc lạnh ẩn sau mùi dầu trầm hương! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được rương mặt nạ Tổ nghề (mã ${code1})! Bên trong phơi bày 2 sự thật gây chấn động: (1) Tập hồ sơ công an cũ xác nhận vợ của nghệ nhân Nghĩa 6 năm trước đúng là tự tử vì trầm cảm sau khi mất giọng hát (ông Quân còn âm thầm gửi tiền nuôi con nhỏ cho gia đình bên ngoại cô ấy!); (2) Ngược lại, giấu sâu dưới đáy rương là chiếc USB ghi hình vụ tai nạn 4 năm trước cùng bản hợp đồng nô lệ ông Quân vừa soạn để tiếp tục ép <strong>nữ đào chính Đào</strong> hầu rượu các đại gia mua đất và dọa sáng mai nộp USB cho công an nếu cô dám rời gánh hát! Kèm theo là <strong>chiếc máy ghi âm cassette cổ giấu trong bụng con rối 'Cô Đào Bạc Mệnh' khóa 4 số</strong> dán bùa giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Quân ngừng tim."</em>`,
        lock2Title: "Máy ghi âm cassette trong bụng con rối cổ (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc trống chầu tự vang 3 hồi (22:50) và kết quả pháp y:",
        lock2Unlocked: "Giải mã cuộn băng (22:43)! Lúc 22:36 vang lên tiếng ông Quân nhấp liền hai ngụm lớn chén trà sâm nóng, rồi chỉ 3 phút sau (22:39) là tiếng thở gấp gáp kinh hoàng xen tiếng cào bàn gỗ: <em>'Trà sâm... sao có mùi hạnh nhân đắng ngắt... cổ nóng rát... ngực không hút được hơi... con Đào...'</em> — tiếng đổ gục đập đầu lên gương vỡ im bặt lúc 22:43! Bốn phút sau (22:47) vang lên tiếng cửa ngách phòng phục trang mở khẽ, tiếng kéo dây rối treo hai tay xác lên cao và giọng <strong>Đào</strong> thì thầm lạnh toát: <em>'Bốn năm qua ông giật dây biến tôi thành con rối... đêm nay tới lượt ông treo tay trước gương!'</em> — rồi tiếng chạy ra kéo dây trống chầu lúc 22:50!",
        fullTruth: "<strong>Đào (Nữ đào chính)</strong> là hung thủ. Bốn năm liền bị ông Quân giữ USB vụ tai nạn để ép hầu khách và biến thành công cụ kiếm tiền, lại nghe tin sáng mai ông ta chuẩn bị bán rạp rồi đẩy cô vào đường cùng, Đào quyết định tự tay cắt đứt sợi dây khống chế. Hồi chiều cô lén lấy một muỗng nhỏ <strong>muối Natri Xyanua (NaCN)</strong> từ tủ hóa chất xi mạ đánh bóng mũ mão kim loại của đoàn, pha kín vào chén trà sâm nóng rồi đốt thật nhiều dầu trầm hương quanh bàn hóa trang để che mùi hạnh nhân đắng! Ông Quân tự chốt then cửa chính lúc 22:20, uống trà lúc 22:36 và tử vong do <strong>ngộ độc Xyanua cấp tính</strong> vào đúng <strong>22:43</strong> (7 phút TRƯỚC lúc trống chầu kêu!). Tới 22:47, Đào dùng chìa phụ mở cửa ngách khóa tự sập từ phòng phục trang nữ bước vào hậu trường, lấy lại chiếc USB không kịp mở rương nên đành buộc dây rối treo hai tay xác dựng cảnh 'Tổ nghề đòi mạng', khép cửa ngách tự khóa lại rồi lẻn ra sảnh giật dây cước đánh 3 hồi trống chầu và gạt sập cầu dao lúc 22:50!",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm hậu trường, cửa ngách & giàn giáo",
            brief: "Bạn phụ trách kiểm tra cửa sập giàn giáo trần, cửa ngách phòng phục trang, tủ hóa chất và trống chầu.",
            secret: "Cánh cửa chính hậu trường chốt then gỗ bên trong và 2 tay bị treo dây rối cực kỳ dễ đổ tội cho nghệ nhân Nghĩa — hãy kiểm tra xem giàn giáo trần có dấu chân hay không và sau tủ áo bào có lối phụ nào không!",
            clues: {
              loc1: "Phát hiện lật kèo: Mắc trên bản lề cánh CỬA NGÁCH KHÓA TỰ SẬP ẩn sau tủ áo bào nối sang phòng phục trang nữ là một sợi tua rua màu đỏ vừa bị đứt từ tay áo của Đào! Nút buộc dây tơ rối trên hai cổ tay ông Quân là nút thắt đơn giản vụng về (không phải nút thắt chuyên nghiệp của nghệ nhân rối!). Khắc chìm dưới mặt gỗ bàn hóa trang: '2 số đầu rương mặt nạ Tổ nghề là 2 số cuối năm dựng rạp hát tuồng cổ: " + p12 + "' (tránh nhầm 30 con rối hay 60 tỷ).",
              loc2: "Trèo lên kiểm tra giàn giáo ròng rọc trên trần hậu trường: cửa sập phủ đầy lớp bụi dày trắng xóa và mạng nhện giăng kín nguyên vẹn — KHÔNG hề có ai trèo lên trần hậu trường đêm nay! Xưởng chạm rối của Nghĩa hoàn toàn sạch sẽ!",
              loc3: "Trong tủ hóa chất đánh bóng mũ mão kim loại ở cuối phòng phục trang nữ, lọ dung dịch muối 'Sodium Cyanide (NaCN)' chuyên dùng xi mạ đồng bạc bị vơi mất một góc rõ rệt; dưới đáy túi đồ trang điểm của Đào giấu chiếc thìa inox nhỏ còn dính tinh thể trắng mùi hạnh nhân đắng!",
              loc4: "Quanh dùi trống chầu trên sân khấu chính buộc một đoạn dây cước kéo luồn ra sát hành lang phòng phục trang nữ (nơi Đào chạy tới giật 3 hồi rồi gạt sập cầu dao sân khấu lúc 22:50!).",
              loc5: "Bản viết tay vở tuồng cổ của nhạc công Toàn vẫn nằm nguyên trong ngăn kéo bàn ông Quân với tờ giấy ghi chú 'trả lại ông Toàn sau lễ cúng Tổ'."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt ngộ độc Xyanua cấp, siết cổ dây thép hay đột quỵ sơn chì và tính chính xác giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Đừng nhầm vết hoen tử thi màu đỏ tươi là khí CO — hãy kiểm tra ngay chỉ số COHb, mùi hạnh nhân trong dạ dày và xem vùng cổ có rãnh dây thép không!",
            clues: {
              loc1: "Kết luận chấn động: Vùng cổ nạn nhân HOÀN TOÀN LÀNH LẶN, KHÔNG hề có vết hằn dây thép hay gãy xương móng (loại trừ 100% án siết cổ từ trần!). Trái lại, toàn bộ vết hoen tử thi và máu tĩnh mạch nạn nhân có màu ĐỎ HỒNG TƯƠI RỰC RỠ nhưng chỉ số COHb hoàn toàn bình thường (1,1%!) — dấu ấn pháp y đặc trưng tuyệt đối của NGỘ ĐỘC XYANUA (NaCN) CẤP TÍNH (tế bào mất khả năng hấp thụ oxy nên máu tĩnh mạch vẫn giữ nguyên màu đỏ tươi!). Mở khoang miệng thoang thoảng mùi HẠNH NHÂN ĐẮNG rõ rệt! Dựa vào thân nhiệt, nạn nhân đã ngừng tim TRƯỚC tiếng trống chầu (22:50) đúng 7 phút!",
              loc2: "Xét nghiệm nhanh chén trà sâm nóng còn dở trên bàn hóa trang và dịch dạ dày ông Quân: dương tính cực mạnh với ion Xyanua (CN⁻) nồng độ tử thần (250mg — gây ngừng thở và ngừng tim chỉ sau 6–8 phút uống)!",
              loc3: "Hai cổ tay nạn nhân bị buộc dây tơ rối treo lên nhưng vết hằn hoàn toàn KHÔNG có tụ máu phản ứng sống — khẳng định xác bị treo lên SAU khi nạn nhân đã chết ít nhất vài phút! Dán dưới nắp hộp son phấn Tổ nghề tại bàn hóa trang có ghi: 'Chữ số thứ 3 rương mặt nạ là " + p3 + "'.",
              loc4: "Kiểm tra nhanh đầu ngón tay 4 nghi phạm: riêng móng tay trỏ của Đào còn dính vi lượng muối Natri Xyanua và vết dầu trầm hương đậm đặc!",
              loc5: "Bác bỏ hoàn toàn giả thuyết đột quỵ xuất huyết não hay nhiễm độc sơn chì — mạch máu não nạn nhân hoàn toàn bình thường."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai quanh mốc 22:35–23:00 và vạch trần kế hoạch thoát thân trong im lặng.",
            secret: "Nghệ nhân Nghĩa có mối thù vợ chết 6 năm trước còn Toàn vừa cãi nhau lớn lúc 21:40 — hãy hỏi thật kỹ xem AI đang đứng cùng nhau ở sân sau lúc trống chầu vang lên!",
            clues: {
              loc1: "Nghệ nhân Nghĩa, nhạc công Toàn và quản lý Bình có chứng cứ ngoại phạm vững chắc bảo vệ lẫn nhau: từ 22:35 đến 23:00 cả ba ngồi chung trong phòng bảo vệ gần sân sau cùng kiểm kê hóa đơn tháo dỡ sân khấu và bàn chuyện chuyển đồ rối đi gửi kho (bác bảo vệ gác cổng xác nhận không một ai rời khỏi phòng!).",
              loc2: "Kẻ duy nhất biến mất hoàn toàn không một nhân chứng từ 22:30 đến 23:00 chính là nữ đào chính Đào! Cô khai mình ngồi khóa cửa phòng phục trang nữ tẩy trang một mình — đúng căn phòng có cửa ngách nối thẳng sang hậu trường và có lối hành lang dẫn thẳng ra dây kéo trống chầu lẫn hộp cầu dao!",
              loc3: "Quản lý Bình sực nhớ chi tiết chí mạng: khoảng 19:30 tối nay chính mắt anh thấy Đào lúi húi mở tủ hóa chất xi mạ mũ mão kim loại dù bình thường diễn viên tuyệt đối không bao giờ đụng vào dung dịch Xyanua đánh bóng đó!",
              loc4: "Ông thủ từ giữ rạp cũ kể với vẻ tự hào: 'Chữ số cuối mật mã rương Tổ nghề là số vở tuồng cổ kinh điển làm nên tên tuổi gánh hát — đúng " + p4 + " vở'. Ngoài ra Toàn tiết lộ lúc 21:55 anh nghe Đào khóc van xin ông Quân trả lại chiếc USB 4 năm trước nhưng bị ông ta tát thẳng mặt!",
              loc5: "Khi bị đối chất với mảnh tua rua đỏ kẹt cửa ngách và chiếc thìa dính muối Xyanua, nước mắt Đào khô cong đầy uất hận: 'Bốn năm ông ta biến tôi thành con rối không hơn không kém. Một chén trà sâm đổi lại tự do cho tôi, tôi không hối hận!'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Đồng hồ sức khỏe, camera cổng sau & lịch sử tìm kiếm",
            brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, camera phòng bảo vệ và dữ liệu điện thoại.",
            secret: "Nhịp tim nạn nhân ngừng đập lúc 22:43 — sớm hơn 7 phút so với tiếng trống chầu ma lúc 22:50 — sẽ đập tan màn kịch phòng kín!",
            clues: {
              loc1: "Đồng hồ thông minh trên tay ông Quân ghi nhận nhịp tim bỗng tăng vọt kịch phát lúc 22:39 kèm cơn co giật ngắn rồi ngừng đập vĩnh viễn vào đúng 22:43 (TRƯỚC tiếng trống chầu tự vang 22:50 đúng 7 phút!).",
              loc2: "Camera hồng ngoại gắn tại phòng bảo vệ sân sau xác nhận Nghĩa, Toàn và Bình ngồi làm việc cùng bác bảo vệ liên tục từ 22:35 đến 23:00 — cả ba hoàn toàn ngoại phạm!",
              loc3: "Camera hành lang cánh gà phía nam ghi nhận một bóng nữ mặc áo khoác tối màu (dáng Đào) chạy vọt từ hành lang phòng phục trang ra sát hộp cầu dao điện lúc 22:49:40 — đúng 20 giây trước khi đèn phụt tắt và trống chầu vang lên!",
              loc4: "Lịch sử tìm kiếm bị xóa trên điện thoại Đào 2 ngày trước: 'natri xyanua xi mạ bạc pha trà nóng gây chết trong bao lâu' và 'dầu trầm hương có che được mùi hạnh nhân không'.",
              loc5: "Ghi chú trong điện thoại ông Quân nêu quy tắc mở rương Tổ nghề: '2 số cuối năm dựng rạp hát tuồng cổ + số dán nắp hộp son phấn bàn hóa trang + số vở tuồng cổ kinh điển của gánh hát'."
            }
          }
        }
      };
    }

    // NHÁNH B: NGHĨA (NGHỆ NHÂN CHẠM RỐI GỖ) — BẪY NƯỚC ĐÁNH TRỐNG CHẦU LÚC 22:50 + THÒNG LỌNG DÂY THÉP RỐI TỪ GIÀN GIÁO TRẦN SIẾT CỔ LÚC 22:52
    return {
      ...base,
      code1,
      code2: "2252",
      solution: { suspect: "Nghia", method: "PulleyGarrote", motive: "WifePuppetRevenge" },
      twistText: "Một hạt bụi gỗ mịn rơi lả tả từ tấm bạt đen trên trần xuống trúng mặt gương vỡ! Soi đèn pin ngược lên cao, cả đội lạnh buốt sống lưng: ngay thẳng đỉnh đầu chiếc ghế hóa trang là một CỬA SẬP GIÀN GIÁO THẢ RỐI vừa mới được kéo hé trượt êm trên ray mỡ, và vắt ngang trục gỗ trên cao là một sợi DÂY THÉP ĐIỀU KHIỂN RỐI SIÊU MẢNH còn dính mấy sợi tóc bạc lẫn vệt máu cổ của ông Quân! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được rương mặt nạ Tổ nghề (mã ${code1})! Bên trong đảo lộn hoàn toàn sự thật: (1) Chiếc USB vụ tai nạn của Đào thực ra chỉ là ảnh cắt ghép dọa nạt chứ ông Quân không hề có bằng chứng thật nào; (2) Ngược lại, kẹp sâu dưới lớp nhung đỏ là cuốn nhật ký thú tội bị xé dở từ 6 năm trước của chính ông Quân: năm xưa vì muốn chiếm kịch bản và ép vợ của <strong>nghệ nhân Nghĩa</strong> khuất phục không thành, ông ta đã đánh thuốc ngủ rồi chính tay treo cổ cô lên xà sân khấu dàn dựng cảnh tự tử — khiến bức rối 'Cô Đào Bạc Mệnh' Nghĩa tạc theo mặt vợ mãi mang nỗi oan khuất! Kèm theo là <strong>chiếc máy ghi âm cassette cổ giấu trong bụng con rối khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Quân ngừng tim."</em>`,
      lock2Title: "Máy ghi âm cassette trong bụng con rối cổ (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc trống chầu tự vang 3 hồi (22:50) và kết quả pháp y:",
      lock2Unlocked: "Giải mã cuộn băng (22:52)! Đúng 22:50, tiếng trống chầu cổ ngoài sân khấu dội ầm 3 hồi át sạch tiếng động đúng lúc đèn hậu trường vụt tắt; ngay giây đó micro gần ghế hóa trang thu được tiếng cửa sập trên trần trượt mở, tiếng sợi dây thép rít xẹt xuống quấn cổ ông Quân kéo giật ngược ra sau! Giữa tiếng chân đá đổ ghế, giọng ông Quân nghẹn tắc không ra hơi xen giọng <strong>Nghĩa</strong> thì thầm lạnh rợn từ bóng tối trên trần: <em>'Sáu năm trước mày treo cổ vợ tao trên xà gỗ này... đêm nay chính sợi dây rối của cô ấy siết họng mày!'</em> — tiếng giãy giụa im bặt lúc 22:52!",
      fullTruth: "<strong>Nghĩa (Nghệ nhân chạm rối gỗ)</strong> là hung thủ. Tình cờ phát hiện bí mật kinh hoàng rằng chính ông Quân đã sát hại vợ mình và dựng cảnh treo cổ tự tử 6 năm trước trên chính xà gỗ sân khấu này, Nghĩa quyết định biến phòng hậu trường chốt cửa thành phòng hành quyết hoàn hảo. Trước 22:40, anh cài một <strong>bẫy nước nhỏ giọt đòn bẩy</strong> đánh 3 hồi trống chầu cổ và làm chập đoản mạch cầu dao đúng lúc 22:50, sau đó leo kín lên <strong>giàn giáo ròng rọc trên trần hậu trường</strong>. Đúng 22:50 khi trống chầu gầm vang và đèn phụt tắt, Nghĩa kéo mở cửa sập trần ngay đỉnh đầu chiếc ghế hóa trang (trong khi cửa chính hậu trường vẫn chốt then gỗ kín mít!), thả thòng lọng <strong>dây thép điều khiển rối siêu mảnh</strong> chụp qua đầu ông Quân rồi dùng lực đòn bẩy ròng rọc kéo thốc lên siết cổ khiến nạn nhân ngạt chết lúc <strong>22:52</strong> (2 phút SAU tiếng trống chầu!). Xong việc, Nghĩa dùng kỹ thuật thắt nút rối điêu luyện cột hai cổ tay nạn nhân treo giật lên trục dây như con rối sống rồi đóng sập cửa trần rút êm về xưởng gỗ!",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm hậu trường, giàn giáo trần & trống chầu",
          brief: "Bạn phụ trách kiểm tra cửa sập trần, dây thép rối, bẫy trống chầu và tủ hóa chất phòng phục trang.",
          secret: "Chén trà sâm nóng do Đào bưng vào lúc 22:15 nằm ngay trước xác là cái bẫy cực kỳ khéo — hãy rọi đèn thẳng lên trần hậu trường phía trên ghế hóa trang và kiểm tra trống chầu!",
          clues: {
            loc1: "Phát hiện chí mạng: Ngay phía trên ghế hóa trang, cửa sập giàn giáo thả rối vừa bị đẩy trượt làm rơi bụi gỗ xuống mặt gương vỡ; hai cổ tay ông Quân bị buộc bằng 'nút thắt cổ ngỗng kép' — kiểu nút cực kỳ đặc trưng chỉ nghệ nhân rối lành nghề mới thắt được trong bóng tối! Cánh cửa ngách phòng phục trang bị kẹt rỉ gỉ sắt đóng cứng nhiều năm không hề mở! Khắc chìm dưới mặt gỗ bàn hóa trang: '2 số đầu rương mặt nạ Tổ nghề là 2 số cuối năm dựng rạp hát tuồng cổ: " + p12 + "' (tránh nhầm 30 con rối hay 60 tỷ).",
            loc2: "Trèo lên giàn giáo ròng rọc trên trần hậu trường: trên thanh xà gỗ ngay mép cửa sập có vết tì cứa sâu mới tinh của dây thép chịu tải nặng và một cuộn dây thép mảnh điều khiển rối còn dính 3 sợi tóc bạc cùng vết máu cổ ông Quân! Dấu giày vải dính mạt cưa gỗ dẫn thẳng về xưởng chạm rối của Nghĩa!",
            loc3: "Tủ hóa chất đánh bóng mũ mão kim loại ở phòng phục trang nữ vẫn khóa nguyên vẹn, lọ dung dịch Natri Xyanua còn đầy niêm phong phủ bụi dày — không ai mở!",
            loc4: "Gắn dưới gầm giá đỡ trống chầu cổ là một cơ cấu bẫy nước nhỏ giọt tự chế bằng ống tre và dây thừng — khi xô nước đầy đúng 22:50 sẽ bật đòn bẩy đánh 3 hồi trống và kéo chập cầu chì đèn hậu trường!",
            loc5: "Trong xưởng chạm rối của Nghĩa giấu chiếc găng tay da dày bị cứa hai vệt hằn dây thép rách sâu dọc lòng bàn tay!"
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách kiểm tra rãnh siết dây thép vùng cổ, xét nghiệm chén trà sâm và tính chính xác giờ chết.",
          secret: "CẢNH BÁO PHÁP Y: Hãy lau sạch lớp phấn tuồng trắng bệch dày cộp bôi quanh vùng cổ tử thi — bạn sẽ thấy ngay bằng chứng hung khí rợn người ẩn bên dưới!",
          clues: {
            loc1: "Kết luận đanh thép: Lau sạch lớp phấn hóa trang quanh cổ ông Quân lộ ra một RÃNH SIẾT DÂY THÉP SIÊU MẢNH (rộng chỉ 1,5mm) ăn sâu sắc nét rỉ máu chạy vòng từ trước thanh quản XẾCH CHẾCH LÊN CAO VỀ PHÍA SAU GÁY (hướng lực kéo giật từ trên trần xuống!), xương móng và sụn giáp gãy vỡ hoàn toàn kèm xuất huyết kết mạc dày đặc! Da thịt không có màu đỏ hồng Xyanua! Dựa vào thân nhiệt, nạn nhân đã ngừng tim SAU tiếng trống chầu tự vang (22:50) đúng 2 phút!",
            loc2: "Xét nghiệm nhanh chén trà sâm nóng uống dở và dịch dạ dày ông Quân: 100% là trà sâm sạch nguyên chất, HOÀN TOÀN ÂM TÍNH với Natri Xyanua (NaCN) và mọi độc chất uống!",
            loc3: "Không có dấu hiệu xuất huyết não hay ngộ độc bụi chì. Dán dưới nắp hộp son phấn Tổ nghề tại bàn hóa trang có ghi: 'Chữ số thứ 3 rương mặt nạ là " + p3 + "'.",
            loc4: "Khám nhanh bàn tay và cánh tay 4 nghi phạm: Đào, Toàn và Bình sạch nguyên; riêng mặt trong cổ tay và kẽ ngón tay phải của nghệ nhân Nghĩa hằn sâu vết đỏ bầm tì dây thép dù đã đeo găng da!",
            loc5: "Tổn thương rãnh siết cổ có phản ứng xuất huyết sống dữ dội
