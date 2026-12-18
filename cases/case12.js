window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case12"] = {
  id: "case12",
  order: 12,
  menuTitle: "Vụ 12: Ký Túc Xá Cũ Đêm Họp Lớp 10 Năm (Phòng 509)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #12 • KÝ TÚC XÁ CŨ TẦNG 5 — PHÒNG 509",
      title: "ĐÊM HỌP LỚP 10 NĂM TẠI PHÒNG KÝ TÚC XÁ BỎ HOANG",
      intro: "Dãy ký túc xá 5 tầng cũ nát chờ ngày xe ủi san phẳng chìm trong cơn mưa rào đêm cuối thu. Nhóm 5 người bạn thân thời đại học lén xin bác bảo vệ lên tầng 5 ôn lại kỷ niệm 10 năm ra trường — đúng nơi cô bạn thứ 6 tên Linh từng rơi ban công tử vong đầy bí ẩn vào ngày 14/11 năm xưa. Đúng 23:30, thấy cựu lớp trưởng Nam (32 tuổi, hiện là doanh nhân bất động sản) vào phòng cũ 509 nghỉ quá lâu không ra, cả nhóm phá cánh cửa gỗ kẹt cứng thì lạnh toát sống lưng: Nam nằm úp mặt bất động cạnh góc giường tầng bằng sắt rỉ sét, trán rách một đường rỉ máu. Trong căn phòng đóng chặt cửa sổ nồng nặc mùi nước tẩy Javel hắc xộc, một chén rượu trắng đổ lênh láng trên sàn, còn trên mảng tường ẩm ai đó vừa vạch dòng số '14/11' bằng mảnh gạch vỡ.",
      timeline: [
        "20:00 — Nhóm 5 người bạn cũ (Nam, Tuấn, Quỳnh, Hoàng, Duy) tụ tập uống rượu tại sảnh sinh hoạt chung tầng 5 ký túc xá cũ.",
        "21:40 — Nhà báo Hoàng lớn tiếng tranh cãi với Nam về bài điều tra lật lại cái chết của Linh ngày 14/11 cách đây 10 năm; Tuấn và Duy cũng căng thẳng ra mặt khi Nam bóng gió nhắc tới các hợp đồng làm ăn.",
        "21:55 — Dược sĩ Quỳnh rót chén rượu trắng cuối cùng cho Nam uống; Nam kêu choáng váng say rượu rồi tự bước vào phòng cũ 509 nghỉ ngơi lúc 22:00.",
        "22:10 — Duy mang áo khoác vào phòng 509 đắp cho Nam, xác nhận Nam đang ngủ ngáy trên giường sắt tầng dưới rồi khép cửa đi ra.",
        "22:45 — Một tiếng sét nổ rền làm sập cầu dao đèn pha công trường hành lang tầng 5, cả tầng chìm trong bóng tối đặc quánh suốt 10 phút (22:45–22:55).",
        "23:30 — Cả nhóm tới gọi cửa phòng 509 ra về nhưng cửa kẹt cứng, phá cửa xông vào phát hiện thi thể Nam."
      ],
      suspects: [
        { id: "Tuan", name: "Tuấn (Kỹ sư xây dựng — bạn cùng phòng cũ)", desc: "Đang bị Nam nắm bằng chứng rút ruột thép công trình chung cư vừa xuất hiện vết nứt nghiêm trọng và dọa gửi thanh tra sáng mai. Từng trực tiếp tham gia bảo trì tòa nhà cũ này nên rất rành sơ đồ cầu dao." },
        { id: "Quynh", name: "Quỳnh (Dược sĩ — bạn thân nhất của Linh)", desc: "Suốt 10 năm không nguôi ám ảnh về cái chết của Linh ngày 14/11 và vừa tìm được quyển nhật ký cũ của bạn. Là người am hiểu nhất hóa chất pha chế và chính tay rót chén rượu cuối cùng cho Nam lúc 21:55." },
        { id: "Hoang", name: "Hoàng (Nhà báo điều tra)", desc: "Vừa cãi nhau gay gắt với Nam lúc 21:40 vì bị Nam đe dọa kiện tụng và mua chuộc dừng bài điều tra về vụ án 10 năm trước. Luôn mang theo chiếc đèn pin hợp kim hạng nặng có vết trầy mới." },
        { id: "Duy", name: "Duy (Nhân viên môi giới dưới quyền Nam)", desc: "Bị Nam ép ký đứng tên hợp đồng đất đai khống trị giá 12 tỷ đứng trước nguy cơ ngồi tù thay sếp. Là người cuối cùng vào phòng 509 lúc 22:10; đế giày dính bụi gạch đỏ." }
      ],
      methods: [
        { id: "ChlorineGas", label: "Trộn nước tẩy Javel với axit tẩy bồn cầu giải phóng khí Clo độc trong phòng đóng kín" },
        { id: "IronBlunt", label: "Lẻn vào lúc mất điện đập đầu nạn nhân vào góc giường sắt rồi đổ nước tẩy xóa dấu vết" },
        { id: "WinePoison", label: "Pha thuốc trừ sâu hoặc độc chất vào chén rượu trắng uống lúc 21:55 gây ngộ độc" }
      ],
      motives: [
        { id: "LinhRevenge", label: "Trả thù việc Nam chính là kẻ đẩy Linh rơi lầu ngày 14/11 cách đây 10 năm để bịt miệng" },
        { id: "ProjectFraud", label: "Ngăn Nam giao bằng chứng rút ruột thép công trình chung cư cho thanh tra sáng mai" },
        { id: "DebtSecret", label: "Thoát khỏi việc bị ép gánh tội hợp đồng khống 12 tỷ hoặc bị đe dọa phá nát sự nghiệp báo chí" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng 509, giường sắt tầng dưới, cửa gỗ & thi thể Nam" },
        { id: "loc2", name: "2. Nhà vệ sinh cuối hành lang tầng 5 & thùng rác công trường" },
        { id: "loc3", name: "3. Sảnh sinh hoạt chung tầng 5, bàn rượu & hành lý của 4 người" },
        { id: "loc4", name: "4. Cầu thang bộ tầng 4–5, hộp cầu dao & chốt bảo vệ tầng 1" },
        { id: "loc5", name: "5. Bàn học mục nát phòng 509 & tủ tôn kỷ vật của lớp" }
      ],
      lock1Title: "Hộp sắt kỷ vật lớp khóa số giấu trong tủ tôn phòng 509 (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ nhóm điều tra (tránh nhầm với ngày 14/11 hay số phòng 509):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2230",
        solution: { suspect: "Quynh", method: "ChlorineGas", motive: "LinhRevenge" },
        twistText: "Gió mưa hất bật cánh cửa nhà vệ sinh cuối hành lang tầng 5! Lăn từ gầm bồn rửa ra sàn là một chiếc xô nhựa còn đọng thứ nước vàng xanh sủi bọt cay xè mắt cùng hai vỏ chai vừa bóc sạch: một chai nước tẩy Javel nồng độ cao và một chai dung dịch tẩy cặn gốc Axit Clohydric (HCl)! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được hộp sắt kỷ vật (mã ${code1})! Bên trong có 2 sự thật gây chấn động: (1) Tập hồ sơ công trình của Tuấn thực ra chỉ là báo cáo kiểm định đã được khắc phục đạt chuẩn tháng trước; (2) Giấu dưới đáy hộp là chiếc thẻ nhớ máy ảnh cũ bị Nam chôn suốt 10 năm cùng mảnh giấy thú tội viết dở của chính Nam: đêm 14/11 năm xưa, khi Linh phát hiện Nam biển thủ quỹ lớp và dọa tố cáo, Nam đã xô mạnh khiến Linh ngã qua lan can tầng 5 — và chính <strong>Quỳnh</strong> vừa tìm thấy bản sao nhật ký của Linh nhắc tới chiếc hộp sắt này! Kèm theo là <strong>máy ghi âm mini khóa mã 4 số</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc Nam ngừng thở."</em>`,
        lock2Title: "Máy ghi âm bỏ túi trong hộp sắt kỷ vật (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc sét đánh cúp đèn (22:45) và kết quả pháp y:",
        lock2Unlocked: "Giải mã máy ghi âm (22:30)! Từ 22:22 vang lên tiếng ho sặc sụa đầy đau đớn và tiếng Nam đập tay yếu ớt vào cánh cửa gỗ bị chèn chặt: <em>'Mùi gì cay cháy cổ họng thế này... mắt tôi không mở ra được... Quỳnh ơi mở cửa ra... tao xin lỗi chuyện con Linh...'</em>, còn bên ngoài khe cửa chỉ vang lên giọng <strong>Quỳnh</strong> lạnh buốt: <em>'Mười năm trước mày đẩy nó xuống rồi dựng chuyện nó tự tử... đêm nay tao cho mày nghẹt thở ngay trong căn phòng này!'</em> — rồi tiếng Nam ngã đập trán xuống góc giường im bặt lúc 22:30!",
        fullTruth: "<strong>Quỳnh (Dược sĩ)</strong> là hung thủ. Vừa đọc được nhật ký cũ của Linh biết rõ Nam mới là kẻ đẩy bạn thân mình rơi lầu ngày 14/11 cách đây 10 năm, Quỳnh lập kế hoạch kết liễu hắn ngay trong đêm họp lớp. Khi rót chén rượu cuối lúc 21:55, cô lén nhỏ vài giọt thuốc ngủ nhẹ (không đủ gây chết người, chỉ để Nam ngủ say không phản xạ kịp). Chờ Duy rời phòng 509 lúc 22:10, lúc 22:18 Quỳnh rời sảnh chung lấy cớ xuống tầng 4 đi vệ sinh, lẻn vào phòng 509 đóng chặt cửa sổ gỗ, đặt chiếc xô trộn nước tẩy Javel ($NaClO$) với dung dịch tẩy bồn cầu axit ($HCl$) ngay gầm giường để giải phóng khí <strong>Clo ($Cl_2$)</strong> nặng hơn không khí tràn ngập sàn phòng! Cô rút ra ngoài nhét giẻ ướt bịt kín khe cửa và giữ chặt nêm chèn; Nam tỉnh dậy hít trọn khí Clo độc gây ăn mòn phế quản và phù phổi xuất huyết, lảo đảo va nhẹ trán vào góc giường sắt rồi tắt thở lúc <strong>22:30</strong>. Tới 22:46 nhân lúc sét đánh cúp đèn 10 phút, Quỳnh lén quay lại xách xô sang nhà vệ sinh đổ bỏ và vạch số '14/11' lên tường!",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm phòng 509 & dấu vết hóa chất",
            brief: "Bạn phụ trách kiểm tra cửa gỗ, giường sắt, nhà vệ sinh cuối hành lang và tang vật hóa học.",
            secret: "Duy vừa vào phòng lúc 22:10 và có bụi gạch đỏ ở đế giày, còn Tuấn có hiềm khích chuyện công trình — hãy soi thật kỹ cổ áo nạn nhân và nhà vệ sinh cuối hành lang!",
            clues: {
              loc1: "Chi tiết cực kỳ bất thường: Phần cổ áo sơ mi màu xanh đậm của Nam bị BẠC TRẮNG LỐM ĐỐM thành những mảng loang lổ như vừa tiếp xúc trực tiếp với luồng khí tẩy cực mạnh! Cửa sổ phòng 509 bị đóng đinh kín mít, còn dọc khe dưới cánh cửa gỗ có vệt ẩm của khăn ướt từng nhét chặn khí thoát ra! Mặt trong ngăn kéo bàn học cũ Nam dán chiếc thẻ sinh viên ép plastic: '2 số đầu hộp sắt kỷ vật là 2 số cuối niên khóa nhập học trên thẻ: " + p12 + "' (tránh nhầm 509 hay 14/11).",
              loc2: "Trong nhà vệ sinh cuối hành lang tầng 5 có mùi hắc nồng nặc đến chảy nước mắt; dưới gầm bồn rửa giấu chiếc xô nhựa đựng hỗn hợp nước tẩy Javel và dung dịch axit tẩy cặn HCl vừa phản ứng sinh khí Clo, bên cạnh là đôi găng tay cao su y tế màu trắng cỡ S (tay nữ) còn dính bột gạch đỏ của dòng chữ '14/11'!",
              loc3: "Trong túi xách của Quỳnh có một chiếc khẩu trang than hoạt tính lọc khí độc chuyên dụng còn ám mùi Clo hắc và một vỉ thuốc ngủ thiếu 2 viên! Chiếc đèn pin kim loại của Hoàng hoàn toàn sạch, vết trầy đã cũ từ lâu.",
              loc4: "Bụi gạch đỏ trên đế giày Duy chỉ do anh đi qua đống gạch vỡ ngay bậc cầu thang tầng 4 khi lên phòng. Bảng cầu dao hành lang tầng 5 hoàn toàn không có dấu tay người gạt — đèn tắt lúc 22:45 đúng là do sét đánh nhảy áp-tô-mát tự động!",
              loc5: "Dưới chân giường sắt phòng 509 còn một vòng tròn nước tẩy đọng in đúng đường kính đáy chiếc xô nhựa tìm thấy trong nhà vệ sinh!"
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt chết vì khí Clo ăn mòn, chấn thương sọ não hay trúng độc rượu và tính giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Vết rách chảy máu trên trán cạnh góc giường sắt cực kỳ đánh lừa — hãy kiểm tra độ sâu hộp sọ, giác mạc và khí quản nạn nhân trước tiên!",
            clues: {
              loc1: "Kết luận chấn động: Vết rách trên trán Nam hoàn toàn chỉ là vết xước da NÔNG do va đập nhẹ lúc ngã gục — hộp sọ nguyên vẹn 100%, KHÔNG hề có vỡ sọ hay tụ máu nội sọ! Nguyên nhân tử vong thật sự là NGẠT KHÍ CLO ($Cl_2$) CẤP TÍNH: giác mạc hai mắt đục bỏng hóa chất, niêm mạc mũi họng và khí quản bị ĂN MÒN HOẠI TỬ NẶNG, hai lá phổi ứ đầy dịch phù phổi bọt hồng xuất huyết! Dựa vào thân nhiệt, nạn nhân đã ngừng thở TRƯỚC lúc sét đánh cúp đèn (22:45) đúng 15 phút!",
              loc2: "Xét nghiệm nhanh chén rượu trắng đổ dưới sàn và dịch dạ dày Nam: hoàn toàn KHÔNG có thuốc trừ sâu hay xyanua! Chỉ phát hiện một liều rất nhẹ thuốc ngủ không kê đơn (gây buồn ngủ sâu nhưng hoàn toàn không gây tử vong).",
              loc3: "Chất lỏng đọng trong chiếc xô ở nhà vệ sinh có độ pH cực thấp kèm nồng độ khí Clo tự do hòa tan cực cao — khớp 100% tổn thương đường thở nạn nhân! Dán dưới nắp hộp y tế cũ ở góc sảnh tầng 5 có ghi: 'Chữ số thứ 3 hộp sắt kỷ vật là " + p3 + "'.",
              loc4: "Khám nhanh bàn tay 4 nghi phạm: hai bàn tay Tuấn, Hoàng và Duy hoàn toàn bình thường; riêng cổ tay phải của Quỳnh có một vết đỏ rát nhẹ do bắn giọt dung dịch tẩy rửa đậm đặc.",
              loc5: "Các đầu ngón tay nạn nhân dính mảnh dăm gỗ cửa do cào tuyệt vọng khi cố mở cánh cửa bị chèn kín lúc khí Clo tràn lên."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai từng khoảng thời gian và bóc tách mối thù âm ỉ 10 năm sau cái chết của Linh.",
            secret: "Hoàng cãi nhau to nhất lúc 21:40 còn Duy là người vào phòng cuối cùng lúc 22:10 — hãy kiểm chứng kỹ xem AI biến mất đúng khung 22:15–22:38!",
            clues: {
              loc1: "Tuấn, Hoàng và Duy có chứng cứ ngoại phạm vững chắc bảo vệ lẫn nhau: từ 22:12 đến 22:44 cả ba ngồi ngay sảnh chung tầng 5 đánh bài tiến lên uống bia — chính bác bảo vệ lên mang phích nước sôi lúc 22:25 xác nhận thấy đủ mặt 3 người đàn ông đang cãi nhau ầm ĩ trên chiếu bài!",
              loc2: "Kẻ duy nhất hoàn toàn vắng mặt khỏi sảnh chung từ 22:15 đến 22:38 chính là dược sĩ Quỳnh! Cô khai xuống tầng 4 tìm nhà vệ sinh và gọi điện cho con nhỏ, nhưng bác bảo vệ trực dưới chân cầu thang khẳng định KHÔNG HỀ thấy ai bước xuống tầng 4 trong suốt khung giờ đó!",
              loc3: "Hoàng kể rằng chiều nay Quỳnh từng gọi điện hỏi anh về vị trí chiếc hộp sắt kỷ vật trong phòng 509 và giọng cô đầy oán hận khi nhắc tới việc Nam sắp phá bỏ ký túc xá để xóa sạch dấu vết ngày 14/11!",
              loc4: "Bác bảo vệ ký túc xá lâu năm nhớ rõ câu Nam hay nhắc: 'Chữ số cuối mật mã hộp sắt kỷ vật là số chuyến đi tình nguyện vùng cao cả lớp từng đi chung — đúng " + p4 + " chuyến'. Ngoài ra Duy nhớ rõ lúc 22:46 (ngay khi đèn hành lang vừa tắt vì sét đánh), Quỳnh lại đứng bật dậy biến mất trong bóng tối khoảng 4 phút!",
              loc5: "Khi bị đối chất với chiếc khẩu trang than hoạt tính ám mùi Clo trong túi xách, nước mắt Quỳnh rơi lã chã nhưng giọng lại bình tĩnh đến rợn người: 'Mười năm qua nó sống nhởn nhơ trên tiền bẩn, còn Linh nằm lạnh dưới đất. Phản ứng Javel với axit chỉ mất 5 phút để trả công bằng!'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Đồng hồ thông minh, ghi âm sảnh & lịch sử giao dịch",
            brief: "Bạn phụ trách đọc đồng hồ sức khỏe nạn nhân, lịch sử cuộc gọi và giao dịch mua hóa chất.",
            secret: "Chiếc điện thoại phát livestream hỏng mạng của nhà báo Hoàng vô tình lưu lại toàn bộ âm thanh sảnh chung tầng 5 trong máy — đó là bằng chứng ngoại phạm sắt đá!",
            clues: {
              loc1: "Đồng hồ thông minh trên tay Nam ghi nhận ông bừng tỉnh hoảng loạn với chỉ số oxy máu (SpO2) lao dốc kinh hoàng lúc 22:23 rồi tim ngừng đập vĩnh viễn vào đúng 22:30 (TRƯỚC lúc sét đánh cúp đèn 22:45 đúng 15 phút!).",
              loc2: "Tệp quay video nháp lưu trong điện thoại nhà báo Hoàng ghi rõ giọng nói liên tục của Tuấn, Hoàng và Duy đánh bài ngoài sảnh suốt từ 22:13 đến 22:45 — hoàn toàn ngoại phạm trong khung giờ khí Clo giết chết Nam!",
              loc3: "Nhật ký cuộc gọi trên máy Quỳnh vạch trần lời khai gian: từ 22:15 đến 22:38 điện thoại cô HOÀN TOÀN KHÔNG thực hiện bất kỳ cuộc gọi nào cho gia đình như lời khai!",
              loc4: "Lịch sử thanh toán ví điện tử của Quỳnh lúc 18:40 chiều nay ghi rõ hóa đơn mua 2 chai nước tẩy Javel siêu đậm đặc, 1 chai axit tẩy cặn HCl và 1 khẩu trang than hoạt tính tại siêu thị gần ký túc xá!",
              loc5: "Ghi chú trong điện thoại Nam nêu công thức mở hộp sắt kỷ vật: '2 số cuối niên khóa nhập học trên thẻ sinh viên + số dán hộp y tế sảnh tầng 5 + số chuyến đi tình nguyện vùng cao'."
            }
          }
        }
      };
    }

    // NHÁNH B: TUẤN (KỸ SƯ XÂY DỰNG) — ĐẬP ĐẦU SỐNG VÀO GÓC GIƯỜNG SẮT LÚC CÚP ĐIỆN + ĐỔ JAVEL XÓA DẤU MÁU
    return {
      ...base,
      code1,
      code2: "2250",
      solution: { suspect: "Tuan", method: "IronBlunt", motive: "ProjectFraud" },
      twistText: "Khi kỹ thuật viên tắt đèn pha và phun dung dịch Luminol phát quang lên nền gạch phòng 509, cả đội rợn tóc gáy: một vệt máu rộng vừa bị ai đó đổ nước tẩy Javel chà rửa vội bỗng phát sáng xanh lè, kéo thành dấu đế giày bảo hộ lao động cỡ 42 chạy thẳng ra hành lang về phía hộp cầu dao tầng 5! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được hộp sắt kỷ vật (mã ${code1})! Bên trong đảo ngược toàn bộ câu chuyện: (1) Mảnh giấy cũ của Linh xác nhận 10 năm trước cô thực sự trượt chân vì lan can mục khi với lấy chiếc khăn gió thổi (Nam chỉ hối hận vì chạy tới cứu không kịp); (2) Thay vào đó, trong hộp sắt cất bộ hồ sơ kiểm định độc lập và USB quay lén công trường chứng minh <strong>Tuấn</strong> đã rút ruột hơn 30% thép chịu lực tại dự án chung cư 25 tầng sắp bàn giao khiến tòa nhà có nguy cơ đổ sập — Nam đã hẹn 08:00 sáng mai giao toàn bộ chứng cứ cho thanh tra! Kèm theo là <strong>máy ghi âm mini khóa mã 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc Nam ngừng tim."</em>`,
      lock2Title: "Máy ghi âm bỏ túi trong hộp sắt kỷ vật (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc sét đánh cúp đèn (22:45) và kết quả pháp y:",
      lock2Unlocked: "Giải mã máy ghi âm (22:50)! Ngay sau tiếng sét nổ và tiếng gạt cầu dao tắt đèn lúc 22:45 vang lên tiếng mở cửa phòng 509, giọng Nam tỉnh dậy ngơ ngác trong bóng tối: <em>'Tuấn? Mày lục tủ tìm hộp sắt của tao làm gì... dừng lại...'</em>, tiếp theo là tiếng giằng co dữ dội, giọng <strong>Tuấn</strong> gằn lạnh: <em>'Mày nộp bộ hồ sơ rút ruột thép đó thì tao đi tù mọt gông!'</em> và hai cú đập đầu khủng khiếp vào góc giường sắt lúc 22:50!",
      fullTruth: "<strong>Tuấn (Kỹ sư xây dựng)</strong> là hung thủ. Đối mặt án tù nặng vì bị Nam nắm bằng chứng rút ruột thép tại dự án chung cư đang nứt lún, lúc 22:45 lợi dụng tiếng sấm sét nổ lớn ngoài trời, Tuấn lén gạt sập cầu dao đèn pha hành lang tầng 5 (để mọi người tưởng sét đánh mất điện!) rồi mò vào phòng 509 lục tìm hộp sắt kỷ vật. Bị Nam tỉnh giấc bắt quả tang và xô xát trong bóng tối, lúc <strong>22:50</strong> Tuấn túm tóc đập mạnh trán Nam hai lần liên tiếp vào góc nhọn chiếc giường tầng bằng sắt gây vỡ lún hộp sọ tử vong tại chỗ! Sợ dấu giày dính máu bị phát hiện, Tuấn lấy ngay chai nước tẩy Javel vệ sinh công trường để góc hành lang đổ xuống sàn lau vội vệt máu (vô tình làm tràn mùi hắc khắp phòng!), dùng mảnh gạch vạch số '14/11' lên tường để đẩy tội sang vụ án của Linh và Quỳnh, rồi ra đóng lại cầu dao lúc 22:55!",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm phòng 509 & dấu vết xô xát",
          brief: "Bạn phụ trách kiểm tra góc giường sắt, vệt nước tẩy, cầu dao hành lang và đồ dùng 4 nghi phạm.",
          secret: "Mùi nước tẩy Javel nồng nặc và dòng số '14/11' trên tường cực kỳ dễ dẫn hướng sang dược sĩ Quỳnh — hãy soi kỹ góc giường sắt và hộp cầu dao!",
          clues: {
            loc1: "Phát hiện chí mạng: Trên góc nhọn thanh sắt giường tầng dưới dính rõ chùm tóc và tia máu bắn mạnh theo hướng từ trên đập xuống! Quanh vũng máu gần chân giường có vệt chà rửa nham nhở bằng giẻ lau thấm nước tẩy Javel — nhưng áo sơ mi của Nam KHÔNG hề bị bạc trắng bởi khí độc! Mặt trong ngăn kéo bàn học cũ dán thẻ sinh viên: '2 số đầu hộp sắt kỷ vật là 2 số cuối niên khóa nhập học trên thẻ: " + p12 + "' (tránh nhầm 509 hay 14/11).",
            loc2: "Trong nhà vệ sinh cuối hành lang chỉ có 1 chai nước tẩy Javel công trường (vẫn còn nửa chai) và một cây chổi lau sàn mới vắt ướt có vệt máu pha loãng — hoàn toàn KHÔNG có axit HCl hay hỗn hợp sinh khí Clo nào!",
            loc3: "Túi xách của dược sĩ Quỳnh hoàn toàn sạch sẽ, không có khẩu trang lọc khí hay thuốc ngủ. Ngược lại, trong cốp xe máy của Tuấn dưới sân giấu một chiếc áo khoác gió bị rách cúc và gấu tay áo dính vệt nước tẩy lẫn vết máu khô!",
            loc4: "Kiểm tra hộp cầu dao đèn pha hành lang tầng 5: công tắc KHÔNG hề bị cháy nổ do sét đánh mà bị ngắt thủ công! Trên cần gạt nhựa in dấu vân tay dính bụi gạch đỏ của dòng chữ '14/11' — trùng khớp 100% với ngón tay kỹ sư Tuấn!",
            loc5: "Mảnh khuy áo khoác gió màu đen bị đứt trong lúc giằng co nằm kẹt ngay dưới chân giường sắt phòng 509 — khớp chiếc áo khoác của Tuấn!"
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt chết vì khí Clo, chấn thương sọ não sống hay trúng độc rượu và tính giờ chết.",
          secret: "CẢNH BÁO PHÁP Y: Đừng bị mùi Javel hắc nồng đánh lừa sang án ngạt khí — hãy kiểm tra độ sâu vết vỡ xương trán và soi sạch phổi nạn nhân!",
          clues: {
            loc1: "Kết luận đanh thép: Giác mạc, khí quản và hai lá phổi nạn nhân HOÀN TOÀN SẠCH SẼ — KHÔNG có bỏng hóa chất ăn mòn hay phù phổi do khí Clo! Thay vào đó, xương trán bị VỠ LÚN THÀNH HÌNH GÓC VUÔNG sâu tới màng não cứng kèm PHẢN ỨNG SỐNG CỰC MẠNH (tụ máu da đầu lớn, xuất huyết nội sọ ồ ạt, hai vết đập chồng nhau loại trừ khả năng tự trượt ngã!) — khẳng định nạn nhân bị ĐẬP ĐẦU SỐNG VÀO GÓC GIƯỜNG SẮT! Dựa vào thân nhiệt, nạn nhân ngừng tim SAU lúc cúp đèn hành lang (22:45) đúng 5 phút!",
            loc2: "Xét nghiệm nhanh chén rượu trắng và dịch dạ dày: chỉ có cồn rượu gạo bình thường, hoàn toàn KHÔNG có thuốc ngủ hay chất độc!",
            loc3: "Trong kẽ móng tay phải của Nam mắc lại vài sợi vải dù màu đen và vảy da người (do cố cào xé hung thủ lúc vật lộn trong bóng tối!). Dán dưới nắp hộp y tế cũ góc sảnh tầng 5: 'Chữ số thứ 3 hộp sắt kỷ vật là " + p3 + "'.",
            loc4: "Kiểm tra cổ tay và cẳng tay 4 nghi phạm: Quỳnh, Hoàng và Duy hoàn toàn lành lặn; riêng cẳng tay trái của Tuấn có 3 vết móng tay cào dài rỉ máu mới tinh bị hắn kéo tay áo che kỹ!",
            loc5: "Chất lỏng gây mùi hắc trên sàn đơn thuần chỉ là nước tẩy Javel pha loãng đổ ra SAU khi nạn nhân đã chết để cố xóa dấu máu."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai trong 10 phút tối đen (22:45–22:55) và bóc tách động cơ thật.",
          secret: "Quỳnh vừa tìm được nhật ký của Linh nên thái độ cực kỳ lạnh lùng — nhưng hãy kiểm tra xem AI đã biến mất trong đúng 10 phút mất điện!",
          clues: {
            loc1: "Quỳnh, Hoàng và Duy có chứng cứ ngoại phạm cực kỳ vững chắc trong suốt 10 phút cúp điện: ngay khi đèn hành lang phụt tắt lúc 22:45, cả ba bật đèn flash điện thoại ngồi tụm lại ở đầu cầu thang tầng 5 nói chuyện với bác bảo vệ (bác lên kiểm tra xem sét có đánh hỏng đường dây không) liên tục từ 22:45 đến 22:56!",
            loc2: "Kẻ duy nhất biến mất hoàn toàn trong đúng 10 phút tối đen (22:45–22:55) chính là Tuấn! Hắn khai lúc 22:44 mình đi xuống tầng 1 kiểm tra máy phát điện dự phòng, nhưng bác bảo vệ khẳng định cầu thang bộ chỉ có một lối duy nhất và ông KHÔNG HỀ gặp Tuấn đi xuống!",
            loc3: "Duy thừa nhận mình có bị Nam ép chuyện hợp đồng nhưng khẳng định đã giải quyết bằng thỏa thuận rút tên từ chiều; vết bụi gạch trên giày Duy là do đi qua bậc thang tầng 4 lúc đầu tối.",
            loc4: "Bác bảo vệ ký túc xá lâu năm nhớ rõ câu Nam hay nhắc: 'Chữ số cuối mật mã hộp sắt kỷ vật là số chuyến đi tình nguyện vùng cao cả lớp từng đi chung — đúng " + p4 + " chuyến'. Ngoài ra Hoàng xác nhận lúc 21:45 anh nghe Tuấn năn nỉ Nam 'đừng nộp hồ sơ rút ruột thép chung cư sáng mai' nhưng bị Nam gạt phắt!",
            loc5: "Khi bị vạch trần 3 vết móng tay cào mới tinh trên cẳng tay trái, sắc mặt Tuấn cắt không còn giọt máu: 'Tôi chỉ định lấy lại tập hồ sơ trong tủ... tại nó tỉnh dậy túm cổ áo tôi trước!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Đồng hồ thông minh, dữ liệu điện áp & camera cổng",
          brief: "Bạn phụ trách đọc đồng hồ sức khỏe nạn nhân, nhật ký điện lực khu vực và video đèn flash.",
          secret: "Nhật ký trạm biến áp khu vực sẽ lật tẩy ngay chuyện 'sét đánh cúp điện' lúc 22:45 là giả tạo!",
          clues: {
            loc1: "Đồng hồ thông minh trên tay Nam ghi nhận ông đột ngột tỉnh giấc với nhịp tim vọt lên 168 nhịp/phút do vật lộn lúc 22:48, sau đó là 2 cú va đập gia tốc cực mạnh và tim ngừng đập vĩnh viễn vào đúng 22:50 (SAU lúc cúp đèn hành lang 22:45 đúng 5 phút!).",
            loc2: "Dữ liệu lưới điện khu vực xác nhận hoàn toàn KHÔNG có sự cố sét đánh ngắt nguồn tại tòa nhà lúc 22:45 — chỉ riêng nhánh cầu dao tầng 5 bị gạt ngắt thủ công lúc 22:45 và đóng lại lúc 22:55!",
            loc3: "Đoạn clip quay đèn flash điện thoại của nhà báo Hoàng lúc cúp điện ghi hình rõ mặt Quỳnh, Duy và bác bảo vệ đứng cùng nhau đầu cầu thang tầng 5 từ 22:46 đến 22:56 — cả ba hoàn toàn ngoại phạm! Còn camera tầng 1 xác nhận Tuấn KHÔNG hề bước xuống nhà máy phát lúc 22:45!",
            loc4: "Tin nhắn đã xóa trên điện thoại Tuấn gửi cho nhà thầu phụ lúc 21:50: 'Thằng Nam giữ toàn bộ hồ sơ rút ruột thép trong phòng 509. Đêm nay tao phải lấy bằng được, kể cả phải khóa miệng nó vĩnh viễn!'",
            loc5: "Ghi chú trong điện thoại Nam nêu công thức mở hộp sắt kỷ vật: '2 số cuối niên khóa nhập học trên thẻ sinh viên + số dán hộp y tế sảnh tầng 5 + số chuyến đi tình nguyện vùng cao'."
          }
        }
      }
    };
  }
};
