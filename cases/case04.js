window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case04"] = {
  id: "case04",
  order: 4,
  menuTitle: "Vụ 04: Con Tàu Đêm Trên Vịnh Sương Mù (Du thuyền cổ)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #04 • DU THUYỀN CỔ 'HẢI ÂU ĐEN'",
      title: "CON TÀU ĐÊM TRÊN VỊNH SƯƠNG MÙ",
      intro: "Sương mù dày đặc nuốt chửng con tàu gỗ cải hoán 'Hải Âu Đen' đang neo đậu cách đất liền hơn 2 hải lý, sóng bộ đàm bị nhiễu rè rợn người. Nhà sưu tầm cổ vật kiêm chủ tàu trục vớt Triệu Hải (55 tuổi) vừa vớt được một cổ vật triều Minh vô giá trong chuyến lặn chiều nay. Đúng 23:30, thấy ông mãi không trở lên cabin, mọi người xuống khoang kỹ thuật hẹp sát hầm máy thì cửa thép bị khép chặt bên ngoài. Khi mở chốt xông vào, ông Hải đã tử vong dưới sàn sắt ẩm ướt hơi nước, tay phải siết gần chiếc bình khí lặn dự phòng đang lăn lóc, cạnh đó là chiếc két đồng đựng cổ vật đã bị cạy xước mép khóa.",
      timeline: [
        "20:00 — Tàu neo đậu cố định giữa vịnh sương mù sau chuyến lặn chiều; cả 4 người (Tuấn, Châu, Nghĩa, My) dùng bữa tối cùng ông Hải tại phòng ăn boong chính.",
        "21:20 — Ông Hải uống rượu mạnh, tuyên bố giữ độc quyền món cổ vật vừa trục vớt và bóng gió sẽ lật lại 'sự cố lặn chết người 6 năm trước' ngay khi cập bờ sáng mai.",
        "21:50 — Ông Hải xách đèn pin đi xuống khoang kỹ thuật hẹp (nơi đặt van ống hơi sưởi và bộ đồ lặn dự phòng) để kiểm tra thiết bị trước khi ngủ.",
        "22:30 — Tiếng còi sương mù trên boong lái đột ngột hú vang dài 15 giây đầy ám ảnh dù radar báo không hề có tàu lạ nào đi qua.",
        "23:30 — Mọi người gọi cửa khoang kỹ thuật không thấy đáp, mở chốt ngoài phát hiện thi thể ông Hải."
      ],
      suspects: [
        { id: "Tuan", name: "Tuấn (Thuyền trưởng kiêm thợ máy)", desc: "Gắn bó 10 năm nhưng bị ông Hải quỵt tiền chia cổ vật và dọa bán tàu trả nợ. Là người thông thạo nhất hệ thống ống dẫn hơi nước nóng và van áp suất hầm máy." },
        { id: "Chau", name: "Châu (Chuyên gia thẩm định cổ vật)", desc: "Bị ông Hải lật kèo bán món cổ vật cho đầu mối khác; mang theo bộ dụng cụ cạy khóa tinh xảo trong vali và bị nhìn thấy đi xuống cầu thang khoang máy lúc 22:05." },
        { id: "Nghia", name: "Nghĩa (Thợ lặn trưởng)", desc: "Em trai người thợ lặn tử nạn bí ẩn trong chuyến trục vớt 6 năm trước của ông Hải. Chịu trách nhiệm trực tiếp nạp khí và bảo dưỡng toàn bộ bình khí lặn trên tàu." },
        { id: "My", name: "My (Thư ký riêng của ông Hải)", desc: "Giữ bản sao mật mã két phụ và mang thuốc ngủ liều cao theo người vì say sóng. Đang bị ông Hải nghi ngờ sao chép hồ sơ buôn lậu cổ vật vào USB để tống tiền." }
      ],
      methods: [
        { id: "SteamLock", label: "Chốt chặn cửa thép khoang máy rồi xả van hơi nước áp suất cao gây sốc nhiệt đường thở" },
        { id: "DiveGas", label: "Bơm pha khí gây mê đậm đặc vào bình khí lặn dự phòng khi nạn nhân thử van thở" },
        { id: "RumSedative", label: "Pha quá liều thuốc ngủ vào bình rượu rum rồi đẩy nạn nhân xuống khoang máy" }
      ],
      motives: [
        { id: "Artifact", label: "Chiếm đoạt món cổ vật triều Minh vô giá và xóa món nợ chia chác trục vớt" },
        { id: "DiveRevenge", label: "Trả thù cho anh trai bị cắt dây khí 6 năm trước và ngăn bị đổ tội che đậy án cũ" },
        { id: "Blackmail", label: "Tránh bị tố cáo việc đánh cắp sổ sách buôn lậu để tống tiền ông Hải" }
      ],
      locations: [
        { id: "loc1", name: "1. Khoang kỹ thuật hẹp, van hơi nước & quanh thi thể ông Hải" },
        { id: "loc2", name: "2. Hành lang hầm máy, van phụ ngoài cửa & cầu thang boong chính" },
        { id: "loc3", name: "3. Giá để bình khí lặn, máy nén khí & tủ y tế trên tàu" },
        { id: "loc4", name: "4. Cabin lái tàu (còi sương mù) & hành lý của Châu, My" },
        { id: "loc5", name: "5. Phòng ăn boong chính, bình rượu rum & phòng ngủ ông Hải" }
      ],
      lock1Title: "Két đồng khóa số trong khoang kỹ thuật (Khóa 4 chữ số)",
      lock1Prompt: "Ghép đúng 4 chữ số mật mã nằm rải rác trên tàu (chú ý quy tắc vị trí, tránh số 6 năm gây nhiễu):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2215",
        solution: { suspect: "Tuan", method: "SteamLock", motive: "Artifact" },
        twistText: "Con tàu bỗng nghiêng mạnh vì sóng ngầm! Cánh tủ đồ nghề hầm máy bật tung làm rơi ra một chiếc cờ-lê thép cỡ lớn còn nóng ấm lạ thường cùng đôi găng tay chống nhiệt bị cháy sém lòng bàn tay! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được két đồng (mã ${code1})! Bên trong món cổ vật triều Minh đã bị đánh tráo bằng một chiếc bình giả rẻ tiền, kèm tờ giấy biên nhận chuyển nợ chứng minh ông Hải sắp bán tàu 'Hải Âu Đen' vào tuần tới và đá trắng tay <strong>thuyền trưởng Tuấn</strong> không chia một xu tiền trục vớt! Dưới đáy két còn có <strong>hộp đen hành trình cầm tay khóa 4 số</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Hải ngừng tim."</em>`,
        lock2Title: "Hộp đen hành trình mini trong két đồng (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc còi sương mù hú (22:30) và kết quả pháp y:",
        lock2Unlocked: "Giải mã hộp đen (22:15)! Micro giám sát khoang máy thu lại âm thanh rợn người lúc 22:10: tiếng thanh sắt chặn sập cửa thép bên ngoài, tiếng <strong>Tuấn</strong> gằn giọng qua khe cửa: <em>'Mười năm tôi liều mạng tìm tàu đắm cho ông, giờ ông định bán tàu hất tôi ra đường sao?!'</em>, tiếp theo là tiếng hơi nước áp suất cao phun rít chói tai, tiếng ông Hải đập cửa tuyệt vọng rồi gục hẳn lúc 22:15!",
        fullTruth: "<strong>Tuấn (Thuyền trưởng kiêm thợ máy)</strong> là hung thủ. Bị ông Hải quỵt phần chia cổ vật triều Minh và sắp bán luôn con tàu gắn bó 10 năm, Tuấn lén tráo cổ vật thật từ trước rồi chờ lúc ông Hải xuống khoang kỹ thuật một mình. Lợi dụng lúc Châu vừa xuống cạy thử két bất thành lúc 22:05 để làm bia đỡ đạn, lúc 22:10 Tuấn dùng cờ-lê chêm chặt chốt cửa thép khoang kỹ thuật từ hành lang ngoài rồi mở hết cỡ van xả phụ bơm hơi nước 110°C tràn ngập căn phòng chật hẹp, khiến ông Hải sốc nhiệt bỏng đường thở tử vong lúc <strong>22:15</strong>. Đến 22:30, Tuấn cố tình ấn còi sương mù kéo dài 15 giây để át tiếng rít chói tai khi hắn xả áp hồi hơi và rút thanh chêm cửa nhằm ngụy tạo hiện trường như tai nạn rò rỉ đường ống.",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm khoang máy & dấu vết cơ khí",
            brief: "Bạn phụ trách kiểm tra hệ thống van hơi nước, chốt cửa thép, vết cạy két và đồ nghề trên tàu.",
            secret: "Châu từng dính líu một vụ buôn bán cổ vật lậu mà bạn theo dõi năm ngoái — đừng vội kết tội anh ta chỉ vì thấy bộ đồ cạy khóa trong vali!",
            clues: {
              loc1: "Bức tường sắt trong khoang kỹ thuật tuy đã nguội bớt nhưng vẫn ấm nóng bất thường, lớp sơn quanh đầu xả hơi bị phồng rộp tươi mới và nước ngưng tụ nhỏ giọt kín trần! Mặt trong cửa thép dày đặc vết cào móng tay hoảng loạn. Khắc chìm dưới chân đế chiếc két đồng là ký hiệu đóng tàu: '2 số đầu mã két là số hiệu thân tàu Hải Âu: " + p12 + "'.",
              loc2: "Bất ngờ lớn: Bên ngoài hành lang đối diện cửa khoang kỹ thuật có một VAN XẢ PHỤ nối thẳng ống hơi nước 110°C vào phòng kín — đầu ốc van còn vết trầy kim loại sáng loáng vừa bị vặn bằng cờ-lê lớn! Thanh chốt cửa bên ngoài cũng có vết mài sắt mới như vừa bị chêm cứng rồi rút ra.",
              loc3: "Bộ bình khí lặn dự phòng bên cạnh xác vẫn đầy áp suất, van thở còn nguyên bụi muối khô — chưa hề có dấu hiệu ai ngậm thử ống thở tối nay.",
              loc4: "Trong vali của Châu đúng là có bộ dụng cụ mở khóa chuyên nghiệp; trên túi áo My có vỉ thuốc ngủ thiếu 2 viên và chiếc USB chứa ảnh chụp sổ sách. Riêng trong ngăn kéo cabin lái của Tuấn có đôi găng tay vải amiăng chống nhiệt bị ám vết cháy sém mới và mùi dầu máy nồng nặc.",
              loc5: "Khám kỹ khoang đồ cá nhân của Tuấn thấy giấu sâu dưới cuộn dây thừng là món cổ vật gốm triều Minh thật bọc trong vải dầu chống thấm!"
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách xác định nguyên nhân tử vong (bỏng hơi nước, khí gây mê hay thuốc ngủ) và tính chính xác giờ chết.",
            secret: "CẢNH BÁO: Khoang máy luôn ẩm ướt nên rất dễ đánh giá nhầm mức độ bỏng hơi nước — hãy soi kỹ đường hô hấp trên và mẫu máu của nạn nhân!",
            clues: {
              loc1: "Kết luận đanh thép: Toàn bộ da mặt, cổ và đặc biệt là niêm mạc mũi, hầu họng cùng khí quản nạn nhân bị PHỒNG RỘP BỎNG NHIỆT CẤP ĐỘ 2 — dấu hiệu điển hình của việc hít phải luồng hơi nước quá nhiệt trên 100°C trong không gian đóng kín gây phù nề thanh quản và sốc nhiệt tử vong! Dựa vào nhiệt độ trực tràng và tiến triển co cứng, nạn nhân chết TRƯỚC lúc còi sương mù hú (22:30) đúng 15 phút!",
              loc2: "Kiểm tra bàn tay nạn nhân: đầu các ngón tay đỏ rộp, dưới móng tay dính vảy sơn xanh từ mặt trong cánh cửa thép do cố đập và cào cửa cầu cứu.",
              loc3: "Mẫu máu nhanh của ông Hải hoàn toàn KHÔNG có dấu hiệu khí gây mê Halothane hay thuốc ngủ liều cao; trong khoang miệng không có vết hằn răng của việc ngậm van lặn. Dán dưới nắp hộp tủ y tế là tờ ghi chú cũ của ông Hải: 'Chữ số thứ 3 mã két đồng là " + p3 + "'.",
              loc4: "Kiểm tra cổ tay thuyền trưởng Tuấn thấy một vệt bỏng hơi nước đỏ ửng dài 4cm ngay mép găng tay chống nhiệt — ông ta chống chế là bị bắn nước sôi khi pha cà phê.",
              loc5: "Rượu rum trong bình trên bàn ăn hoàn toàn sạch, không có bất kỳ tạp chất an thần hay độc tố nào."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai từng khoảng thời gian và bóc tách động cơ thật của 4 nghi phạm.",
            secret: "Thợ lặn Nghĩa tỏ ra cực kỳ căm thù nạn nhân và từ chối hợp tác lúc đầu — hãy kiểm chứng kỹ ngoại phạm của anh ta thay vì vội quy kết!",
            clues: {
              loc1: "Châu toát mồ hôi thừa nhận lúc 22:05 có lén xuống khoang kỹ thuật định cạy két đồng kiểm tra cổ vật, nhưng nghe tiếng ông Hải đi xuống nên vội bỏ lên boong ngay lúc 22:08. My xác nhận thấy Châu hớt hải bước vào phòng ăn lúc 22:09.",
              loc2: "My khóc thừa nhận đã copy sổ sách buôn lậu vào USB để phòng thân và uống 2 viên thuốc ngủ vì say sóng, nhưng từ 22:05 đến 22:35 cô, Châu và Nghĩa ngồi cùng nhau ngay phòng ăn boong chính đánh bài chờ hết sương mù — chỉ riêng thuyền trưởng Tuấn viện cớ 'xuống kiểm tra máy phát và trực cabin lái' biến mất hoàn toàn từ 22:08 đến 22:33!",
              loc3: "Nghĩa thẳng thắn thừa nhận mình hận ông Hải chuyện anh trai chết 6 năm trước, nhưng khẳng định: 'Nếu tôi muốn giết ông ta, tôi đã cắt dây khí giữa đáy biển chiều nay chứ không phải ngồi đánh bài trên boong!'",
              loc4: "Người phụ bếp lên bờ hồi chiều từng nghe ông Hải dặn: 'Số cuối mã két đồng là số lần con tàu Hải Âu đã trục vớt thành công — đúng " + p4 + " lần'. Ngoài ra khi tiếng còi sương mù hú vang lúc 22:30, cả 3 người trong phòng ăn đều nhìn thấy qua cửa kính rằng cabin lái sáng đèn và Tuấn đang đứng ngay cần gạt còi!",
              loc5: "Bà chủ xưởng sửa tàu qua tin nhắn cũ tiết lộ sáng nay ông Hải đã ký giấy đặt cọc bán thanh lý tàu 'Hải Âu Đen' — đồng nghĩa 10 năm công sức và món tiền chia cổ vật của Tuấn coi như mất trắng."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Cảm biến nồi hơi, radar & dữ liệu tàu",
            brief: "Bạn phụ trách đọc cảm biến áp suất hầm máy, nhật ký cabin lái và camera boong chính.",
            secret: "Bộ định tuyến vệ tinh trên tàu bị nhiễu nhưng toàn bộ cảm biến nội bộ hầm máy vẫn ghi nhận chính xác đến từng giây!",
            clues: {
              loc1: "Cảm biến nhiệt độ gắn trần khoang kỹ thuật ghi nhận nhiệt độ tăng vọt khủng khiếp từ 28°C lên 98°C vào lúc 22:10, duy trì tới 22:15 (thời điểm đồng hồ sức khỏe ông Hải ngừng nhịp tim — trước tiếng còi 22:30 đúng 15 phút) rồi hạ đột ngột khi van hồi xả lúc 22:30!",
              loc2: "Radar hàng hải xác nhận trong bán kính 5 hải lý lúc 22:30 HOÀN TOÀN KHÔNG có bất kỳ tàu thuyền nào khác — tiếng còi sương mù kéo dài 15 giây là do người trong cabin lái chủ động bấm để át tiếng xả hơi hầm máy!",
              loc3: "Nhật ký máy nén khí lặn trên tàu cho thấy lần nạp khí gần nhất là từ 14:00 chiều nay, không có bất kỳ thao tác mở xả khí lạ nào trong buổi tối.",
              loc4: "Camera giám sát phòng ăn boong chính ghi hình đầy đủ Châu, Nghĩa và My ngồi trong tầm nhìn liên tục từ 22:09 đến 22:35 — hoàn toàn ngoại phạm trong khung giờ gây án!",
              loc5: "Ghi chú trong máy tính bảng hàng hải của ông Hải ghi quy tắc mã két đồng: '2 số hiệu thân tàu Hải Âu + số dán nắp tủ y tế + số chuyến trục vớt thành công'."
            }
          }
        }
      };
    }

    // NHÁNH B: NGHĨA (THỢ LẶN TRƯỞNG) — BƠM KHÍ GÂY MÊ VÀO BÌNH KHÍ LẶN DỰ PHÒNG
    return {
      ...base,
      code1,
      code2: "2220",
      solution: { suspect: "Nghia", method: "DiveGas", motive: "DiveRevenge" },
      twistText: "Một đợt sóng đánh mạnh làm bình khí lặn dự phòng cạnh thi thể lăn đập vào thành sắt, xì ra một luồng khí lạnh có mùi hăng ngọt kỳ lạ khác hẳn không khí thường! Cả đội giật mình nhận ra đây không phải hơi nước hầm máy. Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được két đồng (mã ${code1})! Bên trong món cổ vật triều Minh vẫn còn nguyên vẹn (vết xước bên ngoài chỉ do Châu cạy hụt), kèm theo là <strong>cuốn sổ nhật ký lặn 6 năm trước</strong> và một van thở cũ bị cắt khía bằng dao: chính ông Hải đã cắt rách dây khí của anh trai <strong>Nghĩa</strong> dưới đáy biển để độc chiếm kho báu và định sáng mai vu ngược vụ tai nạn đó cho lỗi bảo dưỡng của Nghĩa! Dưới đáy két là <strong>hộp đen hành trình cầm tay khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Hải ngừng thở."</em>`,
      lock2Title: "Hộp đen hành trình mini trong két đồng (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc còi sương mù hú (22:30) và kết quả pháp y:",
      lock2Unlocked: "Giải mã hộp đen (22:20)! Nghe rõ tiếng ông Hải kiểm tra chốt bình khí lặn dự phòng lúc 22:18, tiếng hít sâu thử van thở vài nhịp rồi giọng ông lịm dần ngơ ngác: <em>'Mùi gì ngọt hắc thế này... đầu choáng quá...'</em> và tiếng cơ thể đổ rầm xuống sàn sắt lúc 22:20! Chín phút sau có tiếng mở cửa khẽ và giọng <strong>Nghĩa</strong> thì thầm lạnh toát: <em>'Anh tôi cũng tắt thở dưới đáy biển đúng như thế này đấy, ông Hải ạ!'</em>",
      fullTruth: "<strong>Nghĩa (Thợ lặn trưởng)</strong> là hung thủ. Sáu năm trước ông Hải cố tình cắt dây khí giết anh trai Nghĩa dưới đáy biển để chiếm cổ vật và tối nay lại bóng gió định đổ vấy lỗi kỹ thuật cũ cho Nghĩa. Biết thói quen cố hữu của ông Hải luôn xuống khoang kỹ thuật hít thử 3–4 hơi từ bình khí lặn dự phòng mỗi tối trước khi lặn tiếp, Nghĩa lấy trộm lọ thuốc gây mê bay hơi Halothane từ tủ y tế hàng hải (dùng gây mê khẩn cấp/cá lớn) bơm nạp nồng độ cực cao vào cổ van bình dự phòng từ 21:35. Lúc 22:18, ông Hải ngậm van hít sâu thử áp suất và gục chết vì suy hô hấp cấp lúc <strong>22:20</strong>. Đến 22:29, Nghĩa lẻn xuống xả nốt khí gây mê thừa trong bình (dùng tiếng còi sương mù bấm nhờ chế độ hẹn giờ lúc 22:30 để át tiếng xì khí), rồi mở hé đường ống nước xả sàn tạo cảnh ẩm ướt nhằm đổ nghi ngờ sang hệ thống hơi nước của thuyền trưởng Tuấn.",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm khoang máy & dấu vết cơ khí",
          brief: "Bạn phụ trách kiểm tra hệ thống van hơi nước, bình khí lặn, cửa thép và đồ đạc của 4 nghi phạm.",
          secret: "Đôi găng tay chống nhiệt của thuyền trưởng Tuấn nằm ngay trong tầm mắt rất dễ đánh lạc hướng — hãy kiểm tra thật kỹ cả van hơi nước lẫn hệ thống máy nén khí lặn!",
          clues: {
            loc1: "Bức tường khoang kỹ thuật hoàn toàn mát lạnh, lớp sơn quanh ống hơi nước KHÔNG hề phồng rộp! Vũng nước dưới sàn chỉ chảy từ một khớp nối nước làm mát lỏng ốc nhỏ giọt. Điều kỳ lạ nhất là chiếc bình khí lặn dự phòng cạnh tay nạn nhân bị xả gần cạn áp suất dù chiều nay vừa nạp đầy! Khắc chìm dưới đế két đồng: '2 số đầu mã két là số hiệu thân tàu Hải Âu: " + p12 + "'.",
            loc2: "Van xả phụ ống hơi nước 110°C ngoài hành lang phủ dày bụi dầu cũ và rỉ sét cứng — hoàn toàn KHÔNG có dấu vết cờ-lê mới vặn! Mặt trong cửa thép không hề có vết móng tay cào cấu.",
            loc3: "Kiểm tra máy nén khí nạp bình lặn do Nghĩa phụ trách: trên đầu nối ống nạp có mùi dung môi ngọt hắc nồng nặc và 1 miếng bông gạc dính hóa chất bay hơi bị giấu sâu sau bầu lọc khí! Tủ y tế trên tàu cũng bị mất đúng 1 lọ chất gây mê bay hơi dự phòng.",
            loc4: "Trong vali Châu có bộ đồ cạy khóa (nhưng két đồng vẫn khóa kín chưa mở được); túi My có vỉ thuốc ngủ thiếu 2 viên và USB sao chép sổ sách. Đôi găng tay của Tuấn trong cabin lái sạch nguyên, không hề cháy sém.",
            loc5: "Dưới đáy tủ đồ lặn cá nhân của Nghĩa giấu một mảnh dây khí lặn cũ bị cắt khía bằng dao kèm bức ảnh mờ chụp anh trai cậu ta chụp chung với ông Hải 6 năm trước."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách xác định nguyên nhân tử vong (bỏng hơi nước, khí gây mê hay thuốc ngủ) và tính chính xác giờ chết.",
          secret: "CẢNH BÁO: Khoang máy ẩm ướt dễ khiến mọi người đoán bừa là bỏng hơi nước — chỉ kết quả đường thở và khí tồn lưu trong phổi mới nói lên sự thật!",
          clues: {
            loc1: "Kết luận chấn động: Toàn bộ da mặt và niêm mạc đường thở nạn nhân HOÀN TOÀN KHÔNG có vết bỏng nhiệt hay phồng rộp hơi nước! Thay vào đó, răng hàm nạn nhân còn dính vụn cao su đen từ đầu ngậm van thở, đồng thời mẫu khí phế nang và máu dương tính cực mạnh với chất gây mê bay hơi Halothane nồng độ gây liệt trung khu hô hấp! Dựa vào thân nhiệt, nạn nhân đã ngừng thở TRƯỚC lúc còi sương mù hú (22:30) đúng 10 phút!",
            loc2: "Lấy mẫu khí còn sót lại trong bình khí lặn dự phòng cạnh xác: tỏa ra mùi ngọt hăng đặc trưng của Halothane pha lẫn oxy nén!",
            loc3: "Kiểm tra bình rượu rum và dịch dạ dày nạn nhân: hoàn toàn sạch, KHÔNG có thuốc ngủ hay độc tố đường tiêu hóa! Dán dưới nắp tủ y tế là ghi chú cũ của ông Hải: 'Chữ số thứ 3 mã két đồng là " + p3 + "'.",
            loc4: "Trên đầu ngón tay và ống tay áo bảo hộ của Nghĩa phảng phất mùi dung môi ngọt hăng trùng khớp hoàn toàn với lọ thuốc gây mê mất tích ở tủ y tế.",
            loc5: "Cổ tay và bàn tay của thuyền trưởng Tuấn không có bất kỳ vết bỏng hơi nước hay hóa chất nào."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách khai thác lời khai, khoảng trống ngoại phạm và động cơ sâu kín của 4 nghi phạm.",
          secret: "Châu và My đều đang giấu chuyện sai trái cá nhân nên trả lời cực kỳ ấp úng — hãy phân biệt rõ kẻ phạm tội vặt với kẻ sát nhân!",
          clues: {
            loc1: "Châu thừa nhận 22:05 có xuống khoang kỹ thuật định cạy két đồng kiểm tra cổ vật nhưng bất thành, vội chạy lên lúc 22:08. My cũng thú nhận lén copy sổ sách vào USB và uống 2 viên thuốc ngủ chống say sóng.",
            loc2: "Thuyền trưởng Tuấn có ngoại phạm cực kỳ vững chắc: từ 21:55 đến 22:35 ông ngồi trực cùng Châu và My ngay tại phòng ăn kiêm cabin phụ trên boong chính để theo dõi radar sương mù — cả ba người xác nhận không rời mắt khỏi nhau! Duy nhất Nghĩa lấy cớ 'ra boong sau kiểm tra dây neo và bơm bình lặn cho sáng mai' vắng mặt từ 21:30 đến 21:50 và tiếp tục mất hút từ 22:15 đến 22:32!",
            loc3: "Khi được hỏi về tiếng còi sương mù hú bất thường lúc 22:30, Tuấn ngạc nhiên khẳng định mình không bấm — nhưng Nghĩa lại là người vừa đi ngang qua bảng điện ngoài hành lang cabin lái lúc 22:28!",
            loc4: "Người phụ bếp lên bờ hồi chiều kể ông Hải từng dặn: 'Số cuối mã két đồng là số lần con tàu Hải Âu đã trục vớt thành công — đúng " + p4 + " lần'. Ngoài ra Tuấn kể chính ông Hải có thói quen tối nào cũng xuống khoang kỹ thuật ngậm thử bình khí lặn dự phòng khoảng 22:18.",
            loc5: "Khi bị hỏi về cái chết của anh trai 6 năm trước, mắt Nghĩa đỏ ngầu lạnh lẽo: 'Sáu năm trước anh tôi chết vì hết khí dưới đáy vịnh này. Ông Hải định sáng mai đổ lỗi đó lên đầu tôi... thử xem mùi khí chết chóc thế nào!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Cảm biến hầm máy, bình khí & camera",
          brief: "Bạn phụ trách đọc dữ liệu cảm biến nhiệt độ, đồng hồ thông minh nạn nhân, lịch sử máy nén khí và camera boong.",
          secret: "Dữ liệu áp suất điện tử của máy nén khí và đồng hồ sức khỏe nạn nhân sẽ bóc trần hoàn toàn màn kịch xả hơi giả!",
          clues: {
            loc1: "Cảm biến nhiệt độ khoang kỹ thuật ổn định suốt đêm ở mức 26–27°C (bác bỏ hoàn toàn giả thuyết xả hơi nước nóng!). Trong khi đó, đồng hồ sức khỏe trên tay ông Hải ghi nhận SpO2 tụt đột ngột lúc 22:18 và tim ngừng đập vào đúng 22:20 (trước lúc còi sương mù 22:30 đúng 10 phút).",
            loc2: "Đồng hồ điện tử của máy nén khí lặn ghi nhận một lượt mở van nạp phụ bất thường vào lúc 21:35 (đúng khung giờ Nghĩa xuống khu đồ lặn một mình) và một lượt xả áp khẩn cấp lúc 22:29!",
            loc3: "Nhật ký bảng điện cabin lái cho thấy còi sương mù lúc 22:30 được kích hoạt từ công tắc phụ hành lang ngoài (nơi Nghĩa vừa đi qua) với chế độ trễ 60 giây!",
            loc4: "Camera giám sát phòng ăn boong chính ghi hình đầy đủ Tuấn, Châu và My ngồi cùng nhau liên tục từ 22:09 đến 22:35 — cả ba hoàn toàn ngoại phạm trong thời điểm nạn nhân tử vong và xả khí!",
            loc5: "Ghi chú trong máy tính bảng hàng hải của ông Hải ghi quy tắc mã két đồng: '2 số hiệu thân tàu Hải Âu + số dán nắp tủ y tế + số chuyến trục vớt thành công'."
          }
        }
      }
    };
  }
};
