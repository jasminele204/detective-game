window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case09"] = {
  id: "case09",
  order: 9,
  menuTitle: "Vụ 09: Toa Giường Nằm Số 7 Chuyến Tàu Đêm (Xuyên đèo)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #09 • CHUYẾN TÀU ĐÊM SE-99 — TOA GIƯỜNG NẰM SỐ 7",
      title: "TOA GIƯỜNG NẰM SỐ 7 XUYÊN ĐÈO ĐÊM MƯA",
      intro: "Chuyến tàu đêm SE-99 lao ầm ầm qua cung đường đèo sương mù dày đặc. Đúng 01:30 rạng sáng, trưởng toa số 7 (toa VIP cuối đoàn nối sát toa hàng hóa khóa kín) đi tuần thì phát hiện cửa khoang số 4 hé mở, chiếc cặp da bên trong bị rạch toạc. Lần theo hành lang tối mờ ra khoang nối đầu toa lộng gió mưa tạt, mọi người lạnh sống lưng khi thấy ông Trịnh Bách (54 tuổi, Giám đốc công ty kiểm toán tài chính — người có tiền sử dị ứng chết người với kháng sinh nhóm Penicillin và luôn mang bút tiêm cấp cứu EpiPen bên mình) nằm gục cứng đờ bên cánh cửa thép lên xuống đang bật tung chốt an toàn. Thái dương trái ông bầm tím rỉ máu, khóe miệng sùi bọt hồng, còn trong khoang riêng là ly rượu vang đỏ uống dở và vỉ thuốc rơi vãi.",
      timeline: [
        "22:30 — Tàu SE-99 rời ga chính tiến vào cung đường đèo mưa bão; cả 4 người (Khánh, Ngân, Long, Cường) đều có mặt trên toa giường nằm số 7.",
        "23:50 — Ông Bách than đau đầu sau cuộc tranh cãi nhỏ; nữ bác sĩ Ngân ở khoang đối diện sang đưa 2 viên thuốc con nhộng giảm đau kèm nước lọc.",
        "00:35 — Đối tác Long kết thúc chầu rượu vang đỏ trong khoang số 4 của ông Bách rồi trở về khoang số 3.",
        "00:50 — Tàu chui vào hầm xuyên núi dài, đèn hành lang toa cuối chập chờn rồi phụt tắt tối đen suốt 10 phút (00:50–01:00) do sự cố máy phát phụ.",
        "01:15 — Đầu máy phanh gấp đột ngột tránh đá lở trên đèo khiến hành khách và hành lý trong toa xô lệch mạnh.",
        "01:30 — Trưởng toa Cường đi kiểm tra dọc hành lang và phát hiện thi thể ông Bách tại khoang nối đầu toa."
      ],
      suspects: [
        { id: "Khanh", name: "Khánh (Trợ lý kiểm toán riêng)", desc: "Giữ chìa khóa phụ khoang hành lý, bị ông Bách nghi ngờ lén chụp hồ sơ đấu thầu mật đem bán cho đối thủ. Bị nhìn thấy bước ra hành lang lúc 00:45 xách chiếc cặp da y hệt cặp của ông Bách." },
        { id: "Ngan", name: "Ngân (Nữ bác sĩ khoang đối diện)", desc: "Cha ruột cô từng tự tử 4 năm trước sau khi trắng tay vì vụ lừa đảo trái phiếu mà công ty ông Bách ký duyệt kiểm toán gian dối. Là người am hiểu nhất dược lý dị ứng lẫn thuốc mê và trực tiếp đưa 2 viên thuốc cho nạn nhân lúc 23:50." },
        { id: "Long", name: "Long (Đối tác doanh nghiệp — khoang 3)", desc: "Bị ông Bách nắm bằng chứng biển thủ 30 tỷ và dọa nộp cơ quan điều tra ngay khi tàu cập ga sáng mai. Ngồi uống rượu vang cùng ông Bách tới 00:35; trong túi áo khoác có chiếc khăn tay dính vết máu mới." },
        { id: "Cuong", name: "Cường (Trưởng toa giường nằm số 7)", desc: "Đang ngập nợ cờ bạc, giữ chìa khóa vạn năng mở được mọi khoang ngủ lẫn chốt cửa lên xuống đầu toa. Bị nhìn thấy loanh quanh gần khoang nối lúc 01:05 và mũi giày da dính vệt rượu vang đỏ." }
      ],
      methods: [
        { id: "SedativePush", label: "Pha thuốc mê mạnh vào ly rượu rồi kéo ra khoang nối đập đầu vào khung cửa thép dựng tai nạn" },
        { id: "AllergyTrap", label: "Tráo thuốc uống kèm rượu thành bột kháng sinh gây sốc phản vệ nặng và tráo ruột bút tiêm cấp cứu" },
        { id: "DrunkFall", label: "Nạn nhân say rượu kết hợp thuốc đau đầu nên tự trượt ngã đập đầu khi tàu phanh gấp" }
      ],
      motives: [
        { id: "StealFiles", label: "Đánh cắp hồ sơ kiểm toán mật buộc tội biển thủ 30 tỷ trước khi tàu cập ga sáng mai" },
        { id: "BondRevenge", label: "Trả thù vụ ký duyệt trái phiếu gian dối khiến cha ruột phá sản tự tử 4 năm trước" },
        { id: "SellSecrets", label: "Cướp dữ liệu đấu thầu đem bán cho đối thủ hoặc bịt miệng chuyện nợ cờ bạc" }
      ],
      locations: [
        { id: "loc1", name: "1. Khoang nối đầu toa 7, cửa thép lên xuống & thi thể ông Bách" },
        { id: "loc2", name: "2. Khoang VIP số 4, bàn uống rượu & chiếc cặp da bị rạch" },
        { id: "loc3", name: "3. Khoang số 3 (Long), khoang đối diện (Ngân) & túi thuốc y tế" },
        { id: "loc4", name: "4. Buồng trực trưởng toa (Cường) & giá để hành lý cuối toa" },
        { id: "loc5", name: "5. Hành lang toa 7, thùng rác cuối toa & lối nối sang toa ăn số 6" }
      ],
      lock1Title: "Hộp khóa số bảo mật giấu dưới gầm giường khoang số 4 (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ các thành viên (tránh nhầm với toa số 7 hay khoang số 4):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "0055",
        solution: { suspect: "Long", method: "SedativePush", motive: "StealFiles" },
        twistText: "Con tàu lắc mạnh khi qua khúc cua tay áo! Từ kẽ hở bên dưới tấm thảm cao su khoang nối bật ra một chiếc khuy măng-sét bằng thép đen đứt chỉ kèm một tờ hóa đơn kiểm toán cháy góc in con số '30.000.000.000 đồng' vừa bị vò nát! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được hộp bảo mật (mã ${code1})! Bên trong có 2 tập tài liệu chấn động: (1) Đơn tố cáo cũ 4 năm trước ghi rõ công ty ông Bách thực chất đã từ chối ký duyệt lô trái phiếu gian dối đó (chính một đơn vị khác giả mạo con dấu); (2) Bản sao lưu USB và biên bản đối chất chứng minh <strong>Long</strong> đã lập công ty ma biển thủ đúng 30 tỷ đồng, kèm thư hẹn bàn giao toàn bộ hồ sơ gốc cho công an kinh tế lúc 07:00 sáng nay! Dưới đáy hộp là <strong>máy ghi âm nhỏ khóa mã 4 số</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Bách ngừng tim."</em>`,
        lock2Title: "Máy ghi âm trong hộp bảo mật khoang 4 (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau, bắt đầu bằng 00...) lúc nạn nhân tử vong từ mốc tàu chui hầm mất điện (00:50) và kết quả pháp y:",
        lock2Unlocked: "Giải mã bản ghi âm (00:55)! Trong tiếng bánh tàu gầm vang khi vừa lao vào hầm tối lúc 00:50, micro thu rõ tiếng mở cửa khoang 4, tiếng kéo lê nặng nhọc, giọng ông Bách lè nhè mơ màng: <em>'Long... anh bỏ thuốc gì vào rượu... đầu tôi nặng quá...'</em> rồi tiếng <strong>Long</strong> gằn lạnh giữa bóng tối: <em>'Tập hồ sơ 30 tỷ đó không được phép tới ga sáng mai!'</em> — tiếp theo là tiếng đập đầu nặng nề vào khung cửa thép lúc 00:55!",
        fullTruth: "<strong>Long (Đối tác doanh nghiệp)</strong> là hung thủ. Biết ông Bách mang theo bộ hồ sơ gốc buộc tội mình biển thủ 30 tỷ để nộp công an sáng mai, lúc 00:33 khi ngồi uống rượu chung, Long lén pha ống thuốc ngủ liều cực mạnh (Midazolam) vào ly vang cuối cùng của ông Bách rồi rời khoang lúc 00:35. Canh đúng 00:50 khi tàu lao vào đường hầm tối om và đèn hành lang toa cuối phụt tắt, Long quay lại khoang 4 rạch cặp lấy tập hồ sơ gốc, rồi lôi nạn nhân đang mê man bất tỉnh ra khoang nối đầu toa. Lúc <strong>00:55</strong>, hắn đập mạnh thái dương trái nạn nhân vào mép khung cửa thép gây vỡ sọ tử vong tại chỗ (dính máu lên khăn tay khi vội lau dấu vân tay), rồi mở tung chốt cửa lên xuống để ngụy tạo tai nạn say rượu trượt ngã khi tàu rung lắc.",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm toa tàu & dấu vết xô xát",
            brief: "Bạn phụ trách kiểm tra khung cửa thép, vết kéo lê, hành lý các khoang và tang vật trong thùng rác toa 7.",
            secret: "Bác sĩ Ngân có mối thù cha tự tử và vừa đưa thuốc cho nạn nhân lúc 23:50 — hãy bám sát dấu vết vật lý ở hành lang và khung cửa thép trước khi suy diễn!",
            clues: {
              loc1: "Trên mép góc sắc của khung cửa thép khoang nối có vết lõm nhẹ dính sợi tóc bạc và vệt sơn thép bị tróc mới tinh — đúng tầm cao nếu ai đó đập mạnh đầu nạn nhân vào cửa! Thảm cao su nối từ cửa khoang 4 ra khoang nối có 2 vệt trượt dài của gót giày da (dấu hiệu thi thể bị kéo lê!). Dán dưới gờ bàn gấp khoang 4 có nhãn kỹ thuật cũ: '2 số đầu hộp bảo mật là số hiệu phòng làm việc cũ của ông Bách: " + p12 + "' (khác toa 7 hay khoang 4).",
              loc2: "Chiếc cặp da của ông Bách bị rạch ngọt lấy mất đúng tập bìa đỏ mang nhãn 'Hồ sơ đối soát 30 tỷ — Doanh nghiệp Long'. Ly rượu vang trên bàn còn đọng một lớp váng trắng đục không tan hết dưới đáy ly.",
              loc3: "Khám kỹ khoang số 3 của Long: giấu sâu bên trong lớp lót áo gối là tập bìa đỏ 'Hồ sơ đối soát 30 tỷ' vừa bị đánh cắp, còn cổ tay áo sơ mi trái của Long bị đứt mất đúng 1 chiếc khuy măng-sét thép đen! Túi thuốc y tế của bác sĩ Ngân chỉ có paracetamol thường và bông băng sạch.",
              loc4: "Chiếc cặp Khánh cầm lúc 00:45 chỉ là cặp cá nhân chứa laptop của cậu ta; vết rượu vang trên mũi giày trưởng toa Cường nằm ở mép giày phải (do vô tình giẫm phải vài giọt rượu rơi trên hành lang lúc 01:05 khi đi đóng cửa gió cuối toa).",
              loc5: "Bới thùng rác inox cuối toa 7, bạn nhặt được một ống thủy tinh đựng thuốc an thần tiêm/uống liều cao Midazolam đã bẻ đầu rỗng bọc trong giấy ăn in logo khoang VIP."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt chấn thương sọ sống, sốc phản vệ hay tai nạn say rượu và xác định chính xác giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Bọt hồng ở khóe miệng xuất hiện trong cả chấn thương sọ não nặng lẫn phù phổi sốc phản vệ — chỉ soi đường thở, vết thương thái dương và bút EpiPen mới phân biệt được!",
            clues: {
              loc1: "Kết luận cốt lõi: Vết rách vỡ xương thái dương trái có PHẢN ỨNG SỐNG CỰC MẠNH (tụ máu bầm sâu, mô mềm sưng nề, tia máu bắn lên mép khung thép) kèm xuất huyết nội sọ ồ ạt — chứng tỏ nạn nhân CÒN SỐNG khi đầu bị đập mạnh vào khung cửa thép! Ngược lại, thanh quản và đường thở hoàn toàn thông thoáng, da ngực sạch không có mảng mề đay đỏ — bác bỏ hoàn toàn giả thuyết sốc phản vệ! Dựa vào thân nhiệt và độ đông máu, nạn nhân đã chết SAU lúc tàu chui hầm mất điện (00:50) đúng 5 phút!",
              loc2: "Kiểm tra chiếc bút tiêm cấp cứu EpiPen trong túi áo ngực ông Bách: tem niêm phong bảo vệ còn nguyên vẹn 100%, chưa hề được rút ra sử dụng và dung dịch bên trong đúng là Adrenaline nguyên chất!",
              loc3: "Xét nghiệm nhanh cặn đáy ly rượu vang đỏ và mẫu máu nạn nhân: phát hiện nồng độ cực cao thuốc mê tác dụng nhanh Midazolam (liều đủ khiến nạn nhân mất ý thức mềm nhũn sau 15 phút)! Hai viên thuốc bác sĩ Ngân đưa lúc 23:50 trong dạ dày hoàn toàn chỉ là Paracetamol giảm đau thông thường. Dán dưới nắp hộp thuốc sơ cứu toa 7 là ghi chú kiểm toán: 'Chữ số thứ 3 hộp bảo mật là " + p3 + "'.",
              loc4: "Xét nghiệm nhanh vết máu trên chiếc khăn tay trong túi áo khoác Long: trùng 100% nhóm máu AB hiếm của ông Bách (trong khi Long mang nhóm máu O) — bác bỏ lời chống chế 'máu chảy cam' của hắn!",
              loc5: "Cơ thể nạn nhân không có bất kỳ vết kim tiêm mới nào trên đùi hay cánh tay."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai từng khoảng thời gian và kiểm chứng ngoại phạm giữa toa 6 và toa 7.",
            secret: "Trưởng toa Cường nợ cờ bạc còn Khánh lén lục hành lý — đừng để những tội lỗi vặt che mất khoảng trống thời gian hoàn hảo của hung thủ thật!",
            clues: {
              loc1: "Khánh thừa nhận mình từng có ý định xem trộm tài liệu đấu thầu nhưng chưa dám làm, lúc 00:45 cậu chỉ ra giá hành lý lấy cặp laptop rồi đi thẳng sang toa ăn số 6 ngồi uống trà nóng nói chuyện với cô phục vụ liên tục từ 00:48 đến 01:18!",
              loc2: "Bác sĩ Ngân thẳng thắn thừa nhận gia đình từng hận vụ trái phiếu 4 năm trước, nhưng cô chỉ đưa 2 viên paracetamol lúc 23:50 khi thấy ông Bách đau đầu. Hai nữ hành khách khó ngủ ở khoang số 2 xác nhận Ngân ngồi đọc sách dưới đèn pin cầm tay và trò chuyện với họ suốt từ 00:45 đến 01:12!",
              loc3: "Trưởng toa Cường có chứng cứ ngoại phạm sắt đá vào đúng lúc mất điện: ngay khi đèn toa 7 tắt phụt lúc 00:50, Cường chạy sang buồng máy toa 6 cùng trưởng tàu chính kiểm tra cầu dao máy phát suốt từ 00:50 đến 01:02 (trưởng tàu xác nhận không rời nửa bước!).",
              loc4: "Thư ký cũ ở công ty kể ông Bách luôn giữ thói quen: 'Chữ số cuối hộp bảo mật là số năm ông ấy làm Giám đốc kiểm toán — đúng " + p4 + " năm'. Đáng ngờ nhất là Long: hắn khẳng định về khoang 3 ngủ say từ 00:35 đến 01:30, nhưng một hành khách khoang 5 lại nghe rõ tiếng cửa khoang 3 mở khẽ trong bóng tối lúc 00:51 rồi đóng lại lúc 00:58!",
              loc5: "Khi bị đối chất với chiếc khăn tay dính máu nhóm AB và chiếc khuy áo bị đứt, Long lập tức tái mặt gắt gỏng đòi gọi luật sư và từ chối trả lời thêm."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Đồng hồ thông minh, camera nối toa & dữ liệu số",
            brief: "Bạn phụ trách đọc đồng hồ sức khỏe nạn nhân, camera hành lang toa ăn và tin nhắn đã xóa.",
            secret: "Đèn toa 7 tắt trong hầm suốt 10 phút khiến camera nội bộ toa 7 mất hình, nhưng đồng hồ trên cổ tay ông Bách và camera nối toa 6 vẫn ghi nhận chính xác đến từng giây!",
            clues: {
              loc1: "Đồng hồ thông minh trên cổ tay ông Bách ghi nhận nhịp tim chậm dần bất thường từ 00:46 (ngấm thuốc mê), rồi một cú va đập gia tốc cực đại kèm ngừng tim vĩnh viễn vào đúng 00:55 (SAU lúc tàu chui hầm mất điện 00:50 đúng 5 phút — trước cú phanh gấp 01:15 tới 20 phút!).",
              loc2: "Camera cửa nối toa ăn số 6 xác nhận Khánh ngồi tại toa ăn liên tục từ 00:48 đến 01:18 và trưởng toa Cường đứng sửa bảng điện cùng trưởng tàu chính từ 00:50 đến 01:02!",
              loc3: "Tệp ghi âm học ngoại ngữ vô tình bật trên điện thoại nữ hành khách khoang 2 thu rõ giọng bác sĩ Ngân trò chuyện xuyên suốt từ 00:45 đến 01:12 — cô hoàn toàn ngoại phạm trong khung giờ gây án!",
              loc4: "Tin nhắn đã xóa trên điện thoại Long gửi cho kế toán trưởng lúc 21:15: 'Lão Bách mang bản gốc 30 tỷ lên tàu đêm nay. Nếu thương lượng rượu chè không xong, tao buộc phải xử lý lão ngay khi tàu qua đèo!'",
              loc5: "Ghi chú mã hóa trong điện thoại ông Bách nêu quy tắc hộp bảo mật: '2 số phòng làm việc cũ + số dán nắp hộp thuốc sơ cứu toa 7 + số năm làm Giám đốc kiểm toán'."
            }
          }
        }
      };
    }

    // NHÁNH B: NGÂN (NỮ BÁC SĨ) — TRÁO THUỐC KHÁNG SINH GÂY SỐC PHẢN VỆ + TRÁO RUỘT BÚT EPIPEN
    return {
      ...base,
      code1,
      code2: "0105",
      solution: { suspect: "Ngan", method: "AllergyTrap", motive: "BondRevenge" },
      twistText: "Khi nhân viên đường sắt nâng tấm thảm góc khoang nối lên, một chiếc bút tiêm cấp cứu EpiPen đã bật nắp an toàn lăn ra sát mép cửa — phần ống thủy tinh trong suốt bên trong hoàn toàn rỗng tuếch, kèm một chiếc kim tiêm siêu mảnh rời rạc vương trong hộc rác buồng rửa mặt cuối toa! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được hộp bảo mật (mã ${code1})! Bên trong phơi bày 2 sự thật ngược hẳn suy đoán ban đầu: (1) Báo cáo đối soát 30 tỷ của Long thực ra mới xác nhận lỗi hạch toán của kế toán cũ chứ Long KHÔNG hề biển thủ; (2) Ngược lại, kẹp sâu dưới đáy hộp là bản thỏa thuận nhận 5 tỷ tiền lót tay cách đây 4 năm của chính ông Bách để ký duyệt khống lô trái phiếu ma — vụ lừa đảo đã đẩy cha ruột <strong>bác sĩ Ngân</strong> tới đường cùng phải treo cổ tự tử! Kèm theo là <strong>máy ghi âm nhỏ khóa mã 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Bách tắt thở."</em>`,
      lock2Title: "Máy ghi âm trong hộp bảo mật khoang 4 (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc tàu phanh gấp (01:15) và kết quả pháp y:",
      lock2Unlocked: "Giải mã bản ghi âm (01:05)! Từ 01:00 khi tàu vừa thoát khỏi đường hầm, micro thu rõ tiếng thở rít thanh quản cực kỳ kinh hãi của ông Bách, tiếng ông lảo đảo mở cửa khoang lao ra khoang nối tìm không khí kèm tiếng bấm bút tiêm 'tạch' tuyệt vọng vào đùi: <em>'Không... không có tác dụng... cổ họng tắc rồi... con Ngân... hai viên thuốc lúc nãy...'</em> rồi tiếng gục xuống sàn sắt lặng ngắt lúc 01:05! Đúng 10 phút sau (01:15), tàu phanh gấp khiến đầu xác chết đập mạnh vào mép khung cửa thép!",
      fullTruth: "<strong>Ngân (Nữ bác sĩ khoang đối diện)</strong> là hung thủ. Cha cô từng tự tử vì bị lừa sạch tài sản trong vụ trái phiếu gian dối mà ông Bách nhận hối lộ ký duyệt 4 năm trước. Nghiên cứu kỹ hồ sơ bệnh án của kẻ thù và biết ông Bách dị ứng chết người với kháng sinh nhóm Penicillin (luôn mang bút EpiPen phòng thân), Ngân cố tình đặt vé khoang đối diện. Lúc 23:50, cô đưa ông Bách 2 viên con nhộng giải phóng chậm đã bị cô khéo léo rút ruột thay bằng bột Amoxicillin (nhóm Penicillin) nồng độ cao — tính giờ thuốc tan vỏ ngay sau khi ông uống rượu vang với Long để rượu đẩy nhanh sốc phản vệ! Chưa dừng lại, lúc 00:38 nhân lúc ông Bách ra nhà vệ sinh sau khi Long vừa về khoang, Ngân lẻn vào khoang 4 dùng ống tiêm rút sạch dung dịch Adrenaline trong bút EpiPen của nạn nhân và bơm thay bằng nước muối sinh lý NaCl 0.9%! Lúc 01:01 cơn sốc phản vệ bùng phát dữ dội, ông Bách lao ra khoang nối mở cửa tìm không khí, tự bấm bút tiêm giả vào đùi trong vô vọng rồi chết ngạt do phù nề thanh quản lúc <strong>01:05</strong>. Đến 01:15 cú phanh gấp tránh đá lở hất xác ông đập thái dương vào khung thép tạo vết bầm sau chết cực kỳ đánh lừa! (Còn chiếc cặp bị rạch là do trợ lý Khánh lén rạch lúc 00:45 tìm tài liệu đấu thầu khi ông Bách còn chưa phát bệnh!)",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm toa tàu & dấu vết xô xát",
          brief: "Bạn phụ trách kiểm tra hành lang, khoang 4, khoang các nghi phạm và các dụng cụ y tế bị vứt bỏ.",
          secret: "Chiếc cặp da của ông Bách bị rạch toạc còn Long có khăn dính máu — hãy kiểm tra xem có thực sự có vết kéo lê và vết đập đầu sống hay không!",
          clues: {
            loc1: "Bất ngờ lớn: Trên thảm cao su từ khoang 4 ra khoang nối KHÔNG hề có vệt kéo lê gót giày, mà chỉ có dấu bàn tay bấu víu loạng choạng dọc vách tường gỗ như người đang cố tự lết ra cửa hít thở! Chốt cửa lên xuống có dấu vân tay chính ông Bách giật mở từ trong. Dán dưới gờ bàn gấp khoang 4: '2 số đầu hộp bảo mật là số hiệu phòng làm việc cũ của ông Bách: " + p12 + "' (khác toa 7 hay khoang 4).",
            loc2: "Trong khoang 4, tập hồ sơ đối soát của Long vẫn nằm nguyên trên bàn — thứ bị rạch mất trong cặp chỉ là 1 tờ bảng giá dự thầu (mà Khánh vừa thú nhận lén rạch lúc 00:45!). Ly rượu vang trên bàn sạch trong, không có váng bột thuốc mê.",
            loc3: "Khám kỹ túi đồ y tế trong khoang của bác sĩ Ngân: ở đáy hộp bông cồn giấu 2 vỏ viên con nhộng rỗng có bụi bột trắng mịn mùi kháng sinh hăng đặc trưng, một ống nước muối sinh lý NaCl 0.9% đã bẻ đầu dở và một bơm tiêm nhỏ dính dung dịch trong suốt! Trong khoang của Long hoàn toàn không có hồ sơ đánh cắp nào.",
            loc4: "Cổ tay áo sơ mi của Long nguyên vẹn khuy áo; vết rượu trên mũi giày trưởng toa Cường là do ông Bách lúc hoảng loạn lao ra hành lang làm rơi giọt rượu bám từ tay áo.",
            loc5: "Trong thùng rác buồng rửa mặt cuối toa 7 có một vỏ vỉ thuốc kháng sinh Amoxicillin 500mg bị xé nát giấu sâu dưới giấy lau tay."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt chấn thương sọ sống, sốc phản vệ hay say rượu và tính chính xác giờ chết.",
          secret: "CẢNH BÁO PHÁP Y: Vết bầm ở thái dương rất dễ đánh lừa rằng nạn nhân bị đập đầu chết — hãy kiểm tra ngay phản ứng sống ở vết bầm, thanh quản và dung dịch bên trong bút EpiPen!",
          clues: {
            loc1: "Phát hiện chấn động: Vết bầm ở thái dương trái nạn nhân hoàn toàn NHỢT NHẠT, KHÔNG CÓ PHẢN ỨNG SỐNG (không sưng nề, không tia máu phun) — chứng tỏ cú va đầu vào khung thép xảy ra SAU KHI NẠN NHÂN ĐÃ CHẾT! Trái lại, soi họng phát hiện PHÙ NỀ THANH QUẢN CẤP TÍNH BÍT KÍN ĐƯỜNG THỞ, vùng ngực và cổ nổi dày mảng ban đỏ mề đay, và mặt ngoài đùi phải có một lỗ kim mới bấm còn rỉ giọt dịch trong — dấu hiệu 100% của SỐC PHẢN VỆ GÂY NGẠT! Dựa vào thân nhiệt, nạn nhân đã chết TRƯỚC cú phanh gấp (01:15) đúng 10 phút!",
            loc2: "Kiểm tra chiếc bút tiêm cấp cứu EpiPen rơi cạnh xác: kim đã bật bắn nhưng xét nghiệm nhanh giọt dịch còn đọng trong ống kính cho thấy đó KHÔNG phải Adrenaline mà chỉ là NƯỚC MUỐI SINH LÝ NaCl 0.9% bị ai đó tinh vi tráo ruột!",
            loc3: "Xét nghiệm nhanh dịch dạ dày và máu ông Bách: dương tính cực mạnh với kháng sinh Amoxicillin (nhóm Penicillin — hoạt chất gây dị ứng chết người với nạn nhân) chứa trong vỏ con nhộng giải phóng chậm! Hoàn toàn KHÔNG có thuốc mê Midazolam! Dán dưới nắp hộp thuốc sơ cứu toa 7: 'Chữ số thứ 3 hộp bảo mật là " + p3 + "'.",
            loc4: "Xét nghiệm vết máu trên chiếc khăn tay của Long: đúng nhóm máu O của chính Long (vết cắt nhỏ ở cằm do cạo râu trước khi lên tàu), KHÔNG phải máu nhóm AB của nạn nhân!",
            loc5: "Nồng độ cồn từ rượu vang giúp giãn mạch, đẩy tốc độ sốc phản vệ diễn ra kịch liệt hơn chỉ trong vòng 4 phút kể từ khi vỏ viên thuốc tan ra."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai từng phút và bóc tách mối thù 4 năm bị che giấu khéo léo.",
          secret: "Khánh thú nhận rạch cặp còn Long cãi nhau chuyện 30 tỷ — nhưng hãy nhìn thật kỹ ai là người đã đưa 2 viên con nhộng lúc 23:50 và lẻn vào khoang 4 lúc 00:38!",
          clues: {
            loc1: "Long có chứng cứ ngoại phạm vững chắc từ 00:40 đến 01:20: ngay sau khi rời khoang ông Bách lúc 00:35, anh về khoang 3 rửa mặt rồi sang khoang số 5 đánh bài giải trí với hai doanh nhân cùng đoàn liên tục tới tận sau cú phanh gấp 01:15!",
            loc2: "Khánh tái mặt thừa nhận lúc 00:45 thấy ông Bách đang ngủ say (thực ra mới uống thuốc chưa phát bệnh) đã lén rạch cặp lấy tờ bảng giá dự thầu rồi bỏ sang toa ăn số 6 ngồi uống trà từ 00:48 đến 01:18 — cậu hoàn toàn không giết người! Trưởng toa Cường cũng có trưởng tàu xác nhận ở toa 6 từ 00:50 đến 01:02.",
            loc3: "Lỗ hổng chí mạng của bác sĩ Ngân: cô khai sau khi đưa thuốc lúc 23:50 thì không bao giờ quay lại khoang 4 nữa. Thế nhưng một hành khách ở khoang số 2 nhớ rõ lúc 00:38 (đúng lúc ông Bách vừa bước sang buồng vệ sinh cuối toa), anh thấy chính Ngân mở khẽ cửa khoang 4 bước vào khoảng 2 phút rồi vội vã trở ra!",
            loc4: "Thư ký cũ ở công ty kể ông Bách luôn giữ thói quen: 'Chữ số cuối hộp bảo mật là số năm ông ấy làm Giám đốc kiểm toán — đúng " + p4 + " năm'. Ngoài ra cô y tá quen biết xác nhận Ngân làm khoa hồi sức cấp cứu nên cực kỳ thành thục cấu trúc bút tiêm EpiPen và thuốc viên giải phóng chậm!",
            loc5: "Khi bị đối chất với tờ thỏa thuận hối lộ 5 tỷ 4 năm trước, ánh mắt bình tĩnh của bác sĩ Ngân bỗng lạnh băng đến rợn người: 'Bốn năm trước bố tôi gọi cứu trong tuyệt vọng chẳng ai nghe. Đêm nay tôi cho ông ta tự tay bấm chiếc bút cứu mạng trống rỗng để nếm thử cảm giác tuyệt vọng đó!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Đồng hồ thông minh, camera nối toa & dữ liệu số",
          brief: "Bạn phụ trách đọc đồng hồ sức khỏe nạn nhân, camera hành lang và lịch sử tra cứu dược lý.",
          secret: "Cảm biến va đập trên đồng hồ thông minh nạn nhân sẽ chứng minh cú đập đầu xảy ra SAU khi tim đã ngừng đập tới 10 phút!",
          clues: {
            loc1: "Đồng hồ thông minh trên cổ tay ông Bách vạch trần tất cả: lúc 01:01 chỉ số oxy máu (SpO2) lao dốc kinh hoàng kèm nhịp tim tăng vọt 175 nhịp/phút rồi tim ngừng đập vĩnh viễn vào đúng 01:05 (TRƯỚC cú phanh gấp 01:15 đúng 10 phút!). Mãi tới 01:15 cảm biến gia tốc mới báo va đập mạnh vào khung thép — chứng tỏ vết thương đầu hoàn toàn sau khi chết!",
            loc2: "Camera hành lang đầu toa ăn xác nhận Khánh ở toa 6 từ 00:48–01:18 và trưởng toa Cường ở buồng máy từ 00:50–01:02; ảnh chụp bàn bài trên máy hành khách khoang 5 có mặt Long lúc 00:52 và 01:08!",
            loc3: "Camera hành lang đầu toa 7 (lúc đèn chưa tắt!) ghi hình rõ nét vào lúc 00:38 — khi ông Bách vừa đi về phía buồng vệ sinh — bác sĩ Ngân đã lén mở cửa bước vào khoang số 4 và rời ra lúc 00:40!",
            loc4: "Ghi chú trong điện thoại bác sĩ Ngân (khôi phục từ thùng rác): 'Viên nang bao tan chậm giải phóng sau 70 phút + nồng độ cồn làm giãn mạch + rút lõi adrenaline bơm NaCl 0.9%'.",
            loc5: "Ghi chú mã hóa trong điện thoại ông Bách nêu quy tắc hộp bảo mật: '2 số phòng làm việc cũ + số dán nắp hộp thuốc sơ cứu toa 7 + số năm làm Giám đốc kiểm toán'."
          }
        }
      }
    };
  }
};
