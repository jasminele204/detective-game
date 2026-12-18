window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case18"] = {
  id: "case18",
  order: 18,
  menuTitle: "Vụ 18: Bệnh Viện Tâm Thần Bỏ Hoang (Phòng Cách Ly Số 04)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #18 • BỆNH VIỆN TÂM THẦN PHÁP CỔ — PHÒNG CÁCH LY SỐ 04",
      title: "ĐÊM CÚP ĐIỆN & BỆNH NHÂN SỐ 04 TRỞ VỀ",
      intro: "Khu bệnh viện tâm thần thời Pháp bỏ hoang suốt 20 năm chìm giữa màn sương núi dày đặc; dọc bức tường vôi hành lang tầng 3 loang lổ hàng trăm vết móng tay cào xước đếm đi đếm lại dòng số '4 - 4 - 4 - 4'. Nhóm 5 người (nhà đầu tư và ê-kíp livestream khám phá tâm linh) tổ chức đêm thử thách quay phim trực tiếp tại Phòng Cách Ly Số 04 — căn phòng bọc đệm da mục nát nơi 'Bệnh nhân số 0' từng gào thét chết bí ẩn 20 năm trước. Đúng 01:10, quá giờ thử thách nhưng không thấy nhà đầu tư Đặng Minh Triết (39 tuổi — kẻ vừa mua lại khu đất bệnh viện) mở cửa, cả nhóm phá chốt sắt cánh cửa nặng trịch thì chết đứng: Triết nằm gục giữa vòng phấn sao năm cánh, cả 4 móng tay bàn tay phải rách toạc rỉ máu vì cào nát vách đệm, cạnh chân là chiếc lọ ete cổ vỡ nắp và máy cassette vẫn rè rè lặp lại đoạn băng rợn người: 'Đừng quay đầu... số 04 đang đứng sau lưng mày...'",
      timeline: [
        "23:30 — Cả nhóm 5 người (Triết, Bác sĩ Khánh, Mai, Tùng, Thư) tập kết ở hành lang tầng 3 khu bệnh viện tâm thần bỏ hoang.",
        "23:45 — Triết (người bị tiểu đường lâu năm luôn mang theo bút tiêm cá nhân) thấy choáng nhẹ nên nhờ Bác sĩ Khánh kiểm tra hộp bút tiêm; cùng lúc Mai đưa cốc trà gừng nóng còn Thư vẽ vòng phấn trấn hồn.",
        "00:00 — Triết tự bước vào Phòng Cách Ly Số 04 thực hiện thử thách ở một mình 30 phút (đem theo máy cassette đạo cụ, bút tiêm tiểu đường và camera ngực); cánh cửa sắt nặng khép kín từ ngoài.",
        "00:30 — Một tiếng rít kim loại chói óc vang vọng dọc tầng 3 khi nắp ống thông gió cũ trên trần bật mở, cùng lúc máy phát điện dự phòng gầm lên quá tải làm cả dãy nhà chìm trong ánh đèn đỏ khẩn cấp chớp tắt suốt 7 phút (00:30–00:37).",
        "01:10 — Quá giờ kết thúc nhưng gọi qua ô kính lưới không thấy động tĩnh, cả nhóm dùng xà beng cạy chốt sắt mở cửa và phát hiện thi thể Triết."
      ],
      suspects: [
        { id: "BacSiKhanh", name: "Bác sĩ Khánh (Con trai cố Viện trưởng cũ — 44 tuổi)", desc: "Giữ chùm chìa khóa bảo trì bệnh viện cũ và hiểu rõ đường ống thông gió nối từ Phòng 03 sang Phòng 04. Chính tay kiểm tra hộp bút tiêm tiểu đường của Triết lúc 23:45; cha ông từng tự tử cách đây 20 năm sau bê bối quanh Bệnh nhân số 0." },
        { id: "Mai", name: "Mai (Nữ streamer kinh dị nổi tiếng — 27 tuổi)", desc: "Người thách thức Triết quay solo trong Phòng 04 và đưa cốc trà gừng nóng lúc 23:45. Đang bị Triết giữ video riêng tư ép quảng cáo dự án bất động sản lừa đảo nếu không sẽ tung lên mạng." },
        { id: "Tung", name: "Tùng (Thợ quay phim kiêm kỹ thuật âm thanh — 32 tuổi)", desc: "Quản lý toàn bộ đạo cụ kinh dị gồm băng cassette lặp tiếng ma, lọ ete cổ và thùng băng khô CO₂ tạo khói trắng. Bị Triết quỵt 1,5 tỷ tiền công và sỉ nhục ngay trước đoàn quay." },
        { id: "Thu", name: "Thư (Nhà ngoại cảm kiêm biên kịch ma quái — 35 tuổi)", desc: "Vẽ vòng phấn sao năm cánh rợn người trước cửa Phòng 04 và mang lọ dầu trừ tà bên mình. Ít ai biết chị gái ruột của Thư chính là 'Bệnh nhân số 0' từng chết thảm trong căn phòng này 20 năm trước!" }
      ],
      methods: [
        { id: "InsulinOverdose", label: "Tráo bút tiêm tiểu đường bằng Insulin liều cực đại (500 IU) gây hạ đường huyết ảo giác kinh hoàng rồi hôn mê ngừng thở" },
        { id: "DryIceCO2", label: "Chèn chốt ngoài rồi đổ 15kg băng khô CO₂ xuống ống thông gió trần Phòng 04 tạo khói lạnh ngạt thở thiếu oxy cấp tính" },
        { id: "GhostPanic", label: "Bị ám ảnh vòng phấn, tiếng băng cassette và linh hồn Bệnh nhân số 0 hù dọa phát điên cào tường vỡ tim" }
      ],
      motives: [
        { id: "FatherScandal", label: "Ngăn Triết công bố hồ sơ gốc phơi bày việc người cha cố Viện trưởng làm giả bệnh án giết chết Bệnh nhân số 0" },
        { id: "PatientZeroSister", label: "Trả thù cho chị gái ruột (Bệnh nhân số 0) bị gia đình Triết bỏ mặc chết thảm và mua rẻ cả khu bệnh viện 20 năm trước" },
        { id: "DebtBlackmail", label: "Thoát khỏi video uy hiếp sự nghiệp streamer hoặc trả thù chuyện bị quỵt 1,5 tỷ tiền công kỹ thuật" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng Cách Ly Số 04, vách đệm cào rách, rãnh thoát sàn & thi thể" },
        { id: "loc2", name: "2. Phòng 03 liền kề, đường ống thông gió trần & thùng đạo cụ băng khô" },
        { id: "loc3", name: "3. Hộp bút tiêm của Triết, túi thuốc Bác sĩ Khánh & cốc trà gừng" },
        { id: "loc4", name: "4. Phòng máy phát điện tầng 2 & hành lang đặt camera góc rộng" },
        { id: "loc5", name: "5. Phòng lưu trữ bệnh án cũ tầng 3 & hòm sắt Bệnh nhân số 0" }
      ],
      lock1Title: "Hòm sắt hồ sơ mật 'Bệnh nhân số 0' tại phòng lưu trữ (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ nhóm điều tra (tránh nhầm với Phòng 04 hay 20 năm):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "0022",
        solution: { suspect: "BacSiKhanh", method: "InsulinOverdose", motive: "FatherScandal" },
        twistText: "Khi điều tra viên nhặt hộp bút tiêm tiểu đường rơi lăn sát chân bàn gãy trong Phòng 04, dưới ánh đèn pin rọi ngang lộ ra thân ống thuốc bên trong có nhãn mờ dán đè bằng băng keo y tế trắng — bóc ra là vạch đỏ đậm 'INSULIN ULTRA-RAPID CONCENTRATED (500 IU/mL)' còn trống rỗng hoàn toàn! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được hòm sắt Bệnh nhân số 0 (mã ${code1})! Bên trong lộ ra 2 bí mật kinh hoàng: (1) Tập giấy khai sinh chứng minh gia đình Triết năm xưa chỉ mới mua lại tòa nhà qua đấu giá năm ngoái chứ không liên quan tới cái chết của chị gái Thư (Thư hoàn toàn oán nhầm người!); (2) Ngược lại, hồ sơ gốc năm 2006 vạch trần chính cha ruột của <strong>Bác sĩ Khánh</strong> (cố Viện trưởng) đã tiêm nhầm thuốc thí nghiệm làm chết Bệnh nhân số 0 rồi làm giả giấy chứng tử để che đậy — và Triết vừa đe dọa công bố hồ sơ này sáng mai để ép Khánh bán rẻ đất cổ! Kèm theo là <strong>chiếc máy ghi âm mini trong bìa hồ sơ khóa 4 số</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc Triết ngừng thở."</em>`,
        lock2Title: "Máy ghi âm mini trong hòm sắt bệnh án (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc ống gió rít mở & đèn đỏ chớp (00:30) và kết quả pháp y:",
        lock2Unlocked: "Giải mã máy ghi âm (00:22)! Lúc 00:05 vang lên tiếng Triết bấm 'tách' chiếc bút tiêm trước khi ngồi xuống ghế. Tới 00:14, hơi thở hắn bắt đầu rối loạn hoảng sợ dữ dội, giọng run lẩy bẩy giữa tiếng băng cassette rè rè: <em>'Mồ hôi lạnh vã hết rồi... mắt mờ... bóng đen cao nghêu đang bò từ trần xuống... cút ra... không!'</em> — tiếng cào cấu điên cuồng toạc cả 4 móng tay lên vách đệm da vang rát rồi đổ gục ngừng thở lúc 00:22! Tám phút sau (00:30), ngoài hành lang mới vang tiếng máy phát quá tải chớp đèn đỏ và tiếng cửa phòng lưu trữ bên cạnh khép lại kèm giọng <strong>Bác sĩ Khánh</strong> trầm lạnh: <em>'Quỷ ám hay Insulin thì khi mày chết đi cũng chẳng ai moi được bệnh án của bố tao nữa!'</em>",
        fullTruth: "<strong>Bác sĩ Khánh (Con trai cố Viện trưởng)</strong> là hung thủ. Bị Triết dùng hồ sơ gốc bê bối năm 2006 của người cha uy hiếp danh dự gia đình, Khánh đã chuẩn bị một cú ám sát y khoa hoàn hảo lợi dụng không khí ma quái của bệnh viện tâm thần. Lúc 23:45 khi Triết nhờ kiểm tra hộp bút tiêm tiểu đường dự phòng, Khánh lén đánh tráo lõi thuốc thường bằng dung dịch <strong>Insulin tác dụng cực nhanh liều tử thần (500 IU)</strong>! Đúng 00:05 trong Phòng 04 khóa kín, Triết tự tiêm liều quen thuộc. Hạ đường huyết cực đoan (<em>dịch kính nhãn cầu tụt xuống 0,7 mmol/L!</em>) gây vã mồ hôi lạnh, rối loạn tâm thần và <strong>ảo giác thị giác kinh hoàng</strong> khiến nạn nhân thực sự nhìn thấy 'ma quỷ bò quanh phòng', điên cuồng cào rách 4 móng tay lên vách đệm trước khi hôn mê co giật tử vong lúc <strong>00:22</strong> (8 phút TRƯỚC cú nổ đèn đỏ 00:30!). Chiếc lọ ete cũ và vòng phấn trên sàn chỉ là đạo cụ dựng cảnh ma quái đánh lạc hướng!",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm Phòng 04, đường ống & bút tiêm",
            brief: "Bạn phụ trách kiểm tra vách đệm, ống thông gió Phòng 03, hộp bút tiêm và hồ sơ các nghi phạm.",
            secret: "Nhà ngoại cảm Thư có chị gái chết trong phòng này còn thùng băng khô CO₂ của Tùng nằm ngay sát bên — hãy kiểm tra trực tiếp lòng ống thông gió và hộp bút tiêm của Triết trước!",
            clues: {
              loc1: "Phát hiện lật mặt ma quái: Sàn đá dưới rãnh thoát nước Phòng 04 hoàn toàn ấm bình thường (KHÔNG có vết sương giá băng khô nào!) và trên cổ chân nạn nhân cũng không có bỏng lạnh. Thay vào đó, kẹp dưới chiếc ghế gỗ là thân bút tiêm tiểu đường vừa bị tráo ống thuốc nhãn đỏ đậm 'INSULIN 500 IU/mL'! Khắc chìm dưới mặt trong cửa sắt Phòng 04: '2 số đầu hòm sắt bệnh án là 2 số cuối năm xảy ra thảm kịch Bệnh nhân số 0: " + p12 + "' (tránh nhầm Phòng 04 hay 20 năm).",
              loc2: "Kiểm tra thùng băng khô CO₂ đạo cụ ở Phòng 03: thùng còn nguyên niêm phong lạnh và nặng đủ 15kg (hoàn toàn chưa bị đổ đi!); lòng ống thông gió trần phủ kín mạng nhện nguyên vẹn!",
              loc3: "Trong túi thuốc da của Bác sĩ Khánh cất giấu một ống thuốc Insulin nguyên bản chưa dùng của chính Triết (vỏ bút mới tinh vẫn còn tên Triết dán trên thân) và 1 hộp kim tiêm vừa bóc!",
              loc4: "Chiếc lọ ete cổ vỡ nắp cạnh chân Triết đã bay hơi khô kiệt bụi bám nhiều năm — chỉ là đạo cụ Tùng nhặt ở kho đặt vào quay phim cho ghê rợn!",
              loc5: "Dưới gầm tủ bệnh án tầng 3 có bản photo email Triết gửi đe dọa Khánh: 'Sáng mai tao tung hồ sơ giả mạo của bố mày ra báo chí nếu không nhượng toàn bộ phần đất này!'"
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách xét nghiệm dịch kính nhãn cầu, phân biệt sốc Insulin với ngạt khí CO₂ hay ngộ độc ete và tính giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Xét nghiệm ĐƯỜNG HUYẾT TRONG DỊCH KÍNH MẮT (Vitreous Humor) là chìa khóa vàng duy nhất để bắt tại trận thủ phạm dùng Insulin giấu xác trong màn kịch ma ám!",
            clues: {
              loc1: "Kết luận chấn động: Quanh mũi miệng và phổi nạn nhân sạch sẽ, KHÔNG có dư lượng hơi ete hay dấu hiệu ngạt thiếu oxy CO₂, trên cổ chân không có vết bỏng lạnh! Thay vào đó, cơ thể Triết đẫm mồ hôi lạnh đặc quánh; chọc hút xét nghiệm nhanh DỊCH KÍNH NHÃN CẦU (Vitreous Humor) phát hiện nồng độ đường huyết rơi thẳng về mức tử thần 0,7 mmol/L (trong khi bình thường phải 4–6 mmol/L!), kèm mức Insulin ngoại sinh trong máu cao gấp 40 lần bình thường! Hạ đường huyết cấp gây ảo giác thị giác khủng khiếp khiến ông TỰ CÀO RÁCH 4 MÓNG TAY! Dựa vào thân nhiệt, nạn nhân đã ngừng thở TRƯỚC cú sập đèn đỏ (00:30) đúng 8 phút!",
              loc2: "Xét nghiệm nhanh cốc trà gừng nóng Mai đưa lúc 23:45 và dịch dạ dày nạn nhân: 100% là trà gừng đường sạch, hoàn toàn không có chất độc hay thuốc an thần!",
              loc3: "Trên vùng da bụng phải phát hiện một nốt kim tiêm siêu nhỏ mới tinh còn rỉ giọt huyết thanh (vị trí Triết tự bấm bút tiêm lúc 00:05!). Dán dưới nắp hộp đựng găng y tế tại quầy hành lang ghi: 'Chữ số thứ 3 hòm sắt bệnh án là " + p3 + "'.",
              loc4: "Các mảnh móng tay nạn nhân rách toạc dính toàn vải đệm da mục của tường Phòng 04 chứ không dính da người — khẳng định không hề có giằng co tay đôi trong phòng!",
              loc5: "Khám bàn tay của cả 4 nghi phạm không ai có vết cào hay bỏng lạnh băng khô."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai quanh mốc 23:45 và 00:20, đồng thời bóc tách vết nhơ 20 năm của cố Viện trưởng.",
            secret: "Nhà ngoại cảm Thư nhìn đầy ma mị và đầy thù hận — hãy kiểm tra xem AI có ngoại phạm sắt đá từ 00:02 đến 00:45 qua camera góc rộng của Tùng!",
            clues: {
              loc1: "Mai, Tùng và nhà ngoại cảm Thư có chứng cứ ngoại phạm vững chắc: từ 00:02 đến 00:45 cả ba ngồi ngay trước ống kính máy quay góc rộng đặt ở bàn dựng đạo cụ cuối hành lang tầng 3 tranh luận kịch bản và kiểm tra micro (không một ai bước lại gần Phòng 04 hay Phòng 03!).",
              loc2: "Bác sĩ Khánh là người duy nhất không ngồi trước máy quay từ 23:45 đến 00:35: ông ta khai mình xuống phòng lưu trữ đối diện sửa chốt tủ thuốc — và cũng chính ông là người cầm riêng hộp bút tiêm của Triết suốt 5 phút trước khi Triết bước vào Phòng 04 lúc 00:00!",
              loc3: "Nữ streamer Mai khóc lóc thú nhận đúng là bị Triết ép quảng cáo dự án, nhưng khẳng định cốc trà gừng sạch hoàn toàn; còn Thư lạnh lùng giải thích cô vẽ vòng phấn chỉ để tự trấn an và dọa Triết chứ không hề biết Triết bị tráo thuốc!",
              loc4: "Bác bảo vệ già canh cổng khu bỏ hoang nhớ rõ: 'Chữ số cuối mật mã hòm sắt bệnh án là số chiếc giường sắt còn nguyên vẹn ở Phòng 04 cũ trước khi tháo — đúng " + p4 + " chiếc'. Ngoài ra Tùng nhớ rõ lúc 23:42 thấy Bác sĩ Khánh rút từ túi áo ra một lọ thủy tinh nhỏ nhãn đỏ khi Triết quay lưng nghe điện thoại!",
              loc5: "Khi bị đặt ống Insulin nguyên bản thật của Triết trước mặt, ánh mắt điềm tĩnh của Bác sĩ Khánh tối sầm lại: 'Bố tôi cống hiến cả đời cho bệnh viện này rồi chết trong nhục nhã... tôi không để thằng đầu cơ đó đào mồ cha tôi lên lần thứ hai!'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Camera ngực nạn nhân, livestream góc rộng & tin nhắn",
            brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, đoạn thẻ nhớ camera hành lang và lịch sử mua thuốc.",
            secret: "Đoạn thẻ nhớ máy quay góc rộng hành lang sẽ xác minh ngoại phạm hoàn hảo của cả ê-kíp trẻ và chỉ ra duy nhất ai vắng mặt!",
            clues: {
              loc1: "Đồng hồ thông minh trên tay Triết ghi nhận nhịp tim tăng đột ngột kèm vã mồ hôi run rẩy dữ dội lúc 00:15 (cơn hạ đường huyết ảo giác!), sau đó hôn mê tụt thẳng về 0 vào đúng 00:22 (TRƯỚC mốc ống gió rít mở & đèn đỏ chớp 00:30 đúng 8 phút!).",
              loc2: "Camera góc rộng gắn trên chân máy của Tùng ghi hình liên tục Mai, Tùng và Thư ngồi trước màn hình đạo cụ từ 00:02 đến 00:45 — cả ba hoàn toàn ngoại phạm! Chỉ riêng Bác sĩ Khánh đứng khuất sau góc tường phòng lưu trữ!",
              loc3: "Cảm biến oxy và CO₂ tích hợp trong máy đo môi trường đặt ở Phòng 04 (phục vụ livestream) vẫn hiển thị O₂ bình thường ở mức 20,8% suốt cả đêm — bác bỏ hoàn toàn giả thuyết ngạt khí CO₂!",
              loc4: "Hóa đơn ví điện tử trên điện thoại Bác sĩ Khánh 3 ngày trước: mua chui 1 ống Insulin đậm đặc tốc độ nhanh 500 IU/mL từ hiệu thuốc tư nhân ngoại thành!",
              loc5: "Ghi chú trong điện thoại Triết nêu quy tắc mở hòm sắt Bệnh nhân số 0: '2 số cuối năm xảy ra thảm kịch Bệnh nhân số 0 + số dán hộp găng y tế hành lang + số chiếc giường sắt cũ từng đặt ở Phòng 04'."
            }
          }
        }
      };
    }

    // NHÁNH B: THƯ (NHÀ NGOẠI CẢM — EM GÁI BỆNH NHÂN SỐ 0) — 15KG BĂNG KHÔ CO2 ĐỔ ỐNG GIÓ LÚC 00:30 TẠO KHÓI MA NGẠT THỞ
    return {
      ...base,
      code1,
      code2: "0034",
      solution: { suspect: "Thu", method: "DryIceCO2", motive: "PatientZeroSister" },
      twistText: "Khi điều tra viên cúi sát đèn xuống rãnh thoát sàn ẩm ướt bên trong Phòng Cách Ly Số 04, một luồng khí lạnh buốt vẫn còn bốc là là sát mặt gạch — và bám dày quanh lưới ống thông gió trần nhà là những TINH THỂ BĂNG TRẮNG ĐỤC VỪA TAN HẾT của Băng Khô (CO₂ rắn)! Cánh cửa sắt nặng bên ngoài còn mắc một chiếc nêm thép bị gõ chặt giữ kín hoàn toàn khe gió! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được hòm sắt Bệnh nhân số 0 (mã ${code1})! Bên trong phơi bày 2 sự thật rợn tóc gáy: (1) Giấy chứng tử cũ xác nhận cố Viện trưởng (bố Bác sĩ Khánh) thực ra đã cố cứu chữa Bệnh nhân số 0 nhưng bị gia đình nhà đầu tư cũ ép ỉm vụ việc (Bác sĩ Khánh đã minh oan cho cha từ lâu!); (2) Ngược lại, hồ sơ hành chính phanh phui chính công ty địa ốc của cha con <strong>Triết</strong> đã chi tiền bưng bít vụ tai nạn sập ống thông gió khiến cô gái trẻ <strong>Bệnh nhân số 0 — chị gái ruột của nhà ngoại cảm Thư</strong> — chết ngạt thảm thương trong Phòng 04 cách đây 20 năm rồi thâu tóm cả khu đất bệnh viện với giá rẻ mạt! Kèm theo là <strong>chiếc máy ghi âm mini trong bìa hồ sơ khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc Triết ngừng thở."</em>`,
      lock2Title: "Máy ghi âm mini trong hòm sắt bệnh án (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc ống gió rít mở & đèn đỏ chớp (00:30) và kết quả pháp y:",
      lock2Unlocked: "Giải mã máy ghi âm (00:34)! Đúng 00:30 khi nắp ống thông gió rỉ sét trên trần bật mở với tiếng rít kim loại rợn người, vang lên tiếng đá rơi lộp bộp vào xô nước và làn khói lạnh trắng xóa xì ồ ạt xuống sàn phòng! Chỉ 1 phút sau (00:31) tiếng Triết gào thét cào toạc cả 4 móng tay lên cửa bọc đệm trong cơn đói khí kinh hoàng: <em>'Lạnh buốt quá... không thở được... ngực nổ tung rồi... ai chèn cửa sắt...'</em> — rồi tiếng lịm dần tắt thở lúc 00:34! Từ khe cửa sắt bên ngoài vọng vào giọng <strong>Thư</strong> thì thầm lạnh gáy giữa tiếng băng rè: <em>'Hai mươi năm trước chị tao cũng cào cửa căn phòng này gọi cứu mạng trong vô vọng y như mày đêm nay!'</em>",
      fullTruth: "<strong>Thư (Nhà ngoại cảm — em gái ruột Bệnh nhân số 0)</strong> là hung thủ. Phát hiện chính gia đình Triết đã bưng bít cái chết thảm của chị gái mình 20 năm trước trong Phòng 04 để thâu tóm mảnh đất bệnh viện giá rẻ, Thư đã tự xin viết kịch bản livestream để dụ Triết tự khóa mình vào đúng căn phòng cũ. Chờ lúc Tùng, Mai và Bác sĩ Khánh cùng xuống tầng 2 kiểm tra máy phát điện quá tải lúc 00:25, Thư lén lấy nguyên <strong>15kg băng khô (CO₂ rắn)</strong> từ thùng đạo cụ tạo khói ma quái của đoàn! Đúng 00:29, cô đóng chặt nêm thép chặn cửa sắt Phòng 04, rồi chui vào Phòng 03 trèo lên ống bảo trì dội thẳng cả 15kg băng khô xuống thùng nước đọng trên cửa gió trần Phòng 04 (làm bung nắp ống rỉ sét phát tiếng rít rợn người lúc <strong>00:30</strong>!). Khí <strong>CO₂ đặc nặng hơn không khí</strong> hóa hơi trắng xóa dày đặc đẩy toàn bộ Oxy dưới 6%, gây cảm giác <em>'đói khí ngạt thở kinh hoàng'</em> khiến Triết cào rách 4 móng tay lên cửa sắt trước khi gục chết vì ngạt cấp tính lúc <strong>00:34</strong>!",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm Phòng 04, Phòng 03 & chốt cửa sắt",
          brief: "Bạn phụ trách kiểm tra vách đệm, ống thông gió trần, thùng đạo cụ băng khô và rãnh thoát sàn.",
          secret: "Hộp bút tiêm tiểu đường của Triết và đôi tay của Bác sĩ Khánh nhìn cực kỳ đáng ngờ — hãy trèo lên soi trực tiếp nắp ống thông gió Phòng 03 và thùng băng khô đạo cụ!",
          clues: {
            loc1: "Phát hiện chí mạng: Quanh miệng lưới ống thông gió trần Phòng 04 và sàn đá đọng sương trắng lạnh buốt khác thường, dưới rãnh thoát nước còn sót những mảnh băng khô trắng đục nhỏ bằng đầu ngón tay chưa tan hết! Bên ngoài mép dưới cánh cửa sắt có vết kẹt của một chiếc NÊM THÉP cố tình chèn chặt bít kín cửa! Khắc chìm dưới mặt trong cửa sắt Phòng 04: '2 số đầu hòm sắt bệnh án là 2 số cuối năm xảy ra thảm kịch Bệnh nhân số 0: " + p12 + "' (tránh nhầm Phòng 04 hay 20 năm).",
            loc2: "Mở thùng đạo cụ tạo khói của Tùng đặt ở Phòng 03: thùng ĐÃ BỊ ĐỔ TRỐNG SẠCH toàn bộ 15kg băng khô CO₂! Nối từ miệng thùng tới cửa gió thông sang Phòng 04 là một vệt đá lạnh rơi rải rác kèm in rõ dấu giày bốt đế mỏng cỡ 36!",
            loc3: "Hộp bút tiêm tiểu đường trong túi áo Triết hoàn toàn nguyên bản đúng đơn bác sĩ kê (không hề bị tráo nhãn hay thuốc!). Cốc trà gừng của Mai sạch bình thường!",
            loc4: "Chiếc túi vải ma mị của nhà ngoại cảm Thư giấu đôi găng tay len dày sũng nước ẩm đông lạnh và mảnh nêm thép thứ hai trùng khớp vết cấn ngoài cửa Phòng 04!",
            loc5: "Chiếc lọ ete cổ vỡ nắp cạnh chân Triết đã khô khốc bụi đóng nhiều năm — chỉ là đạo cụ quay phim."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách kiểm tra đường huyết dịch kính mắt, vết bỏng lạnh trên da và dấu hiệu ngạt khí CO₂.",
          secret: "CẢNH BÁO PHÁP Y: Đừng vội quy kết cho bút tiêm tiểu đường hay hơi ete — hãy kiểm tra nồng độ đường huyết mắt VÀ tìm ngay vết bỏng lạnh trên da nạn nhân!",
          clues: {
            loc1: "Kết luận đanh thép: Xét nghiệm nhanh dịch kính nhãn cầu cho kết quả ĐƯỜNG HUYẾT BÌNH THƯỜNG (6,1 mmol/L — bác bỏ 100% giả thuyết sốc Insulin!), phổi sạch hơi ete! Trái lại, hai mắt và môi nạn nhân tím sẫm dữ dội, xuất hiện nhiều chấm xuất huyết dưới màng phổi và trên da cổ chân lẫn lưng áp sát sàn đá lạnh có những MẢNG BỎNG LẠNH (FROSTBITE) ĐỎ PHỒNG — bằng chứng tuyệt đối của NGẠT KHÍ CO₂ ĐẬM ĐẶC TỪ BĂNG KHÔ! Dựa vào thân nhiệt, nạn nhân ngừng thở SAU tiếng ống gió rít mở & đèn đỏ chớp (00:30) đúng 4 phút!",
            loc2: "Lượng khí CO₂ nặng chìm dưới sàn gây cơn 'đói khí ngạt thở' khủng khiếp khiến nạn nhân điên cuồng cào rách cả 4 móng tay lên vách đệm tìm đường thoát!",
            loc3: "Vết kim cũ ở bụng Triết hoàn toàn bình thường khớp liều buổi sáng chứ không có vết tiêm mới lúc 00:05. Dán dưới nắp hộp đựng găng y tế tại quầy hành lang ghi: 'Chữ số thứ 3 hòm sắt bệnh án là " + p3 + "'.",
            loc4: "Khám hai bàn tay của 4 nghi phạm: riêng đầu ngón trỏ và ngón cái của nhà ngoại cảm Thư có vết đỏ rộp bỏng lạnh (do bốc vội khối băng khô -78°C qua găng len mỏng!)!",
            loc5: "Nạn nhân không hề có vết thương do giằng co tay đôi."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai quanh mốc 00:22–00:40 và vạch trần động cơ trả thù 20 năm của người sống sót cuối cùng.",
          secret: "Bác sĩ Khánh có quyền kiểm tra bút tiêm còn Tùng là chủ thùng băng khô — hãy kiểm tra xem AI đã ở một mình trên tầng 3 suốt lúc 3 người kia đi sửa máy phát!",
          clues: {
            loc1: "Bác sĩ Khánh, nữ streamer Mai và anh thợ quay Tùng có chứng cứ ngoại phạm vững chắc: đúng lúc đèn hành lang chập chờn từ 00:22, cả ba rủ nhau đi xuống phòng máy phát điện tầng 2 sửa lại bình xăng và cầu dao quá tải liên tục tới tận 00:40 (cả ba xác nhận đứng cạnh nhau trong phòng máy tối om!).",
            loc2: "Kẻ duy nhất hoàn toàn một mình trên tầng 3 suốt từ 00:22 đến 00:40 chính là nhà ngoại cảm Thư! Cô khai ngồi trước vòng phấn tụng chú cầu an một mình — nhưng cô lại quên mất dưới gấu áo choàng vẫn còn vương mảnh sương băng trắng tan chảy và hai đầu ngón tay đỏ rộp bỏng lạnh!",
            loc3: "Thợ quay Tùng sững sờ xác nhận lúc 23:50 chính Thư là người hỏi kỹ anh ta: 'Mười lăm ký băng khô CO₂ này đổ vào phòng kín thì mất bao lâu để đầy khói tới thắt lưng?' — lúc đó anh cứ tưởng cô hỏi để canh góc quay ma quái!",
            loc4: "Bác bảo vệ già canh cổng khu bỏ hoang nhớ rõ: 'Chữ số cuối mật mã hòm sắt bệnh án là số chiếc giường sắt còn nguyên vẹn ở Phòng 04 cũ trước khi tháo — đúng " + p4 + " chiếc'. Ngoài ra chính Bác sĩ Khánh bất ngờ nhận ra khuôn mặt Thư giống hệt bức ảnh cũ của cô gái Bệnh nhân số 0 bị kẹp trong tủ lưu trữ 20 năm trước!",
            loc5: "Khi bị đối chất với hai ngón tay bỏng lạnh và bức ảnh chị gái, nụ cười bí hiểm của Thư tắt hẳn, giọng cô vang vọng như từ cõi âm: 'Hai mươi năm trước nhà hắn khóa chị tôi chết ngạt ở đây rồi xây biệt thự trên xương máu nó. Đêm nay khói lạnh CO₂ trả lại cho hắn đúng cái cảm giác đó!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Cảm biến O₂/CO₂ phòng kín, đồng hồ sức khỏe & clip tầng 2",
          brief: "Bạn phụ trách đọc dữ liệu máy đo không khí, đồng hồ thông minh nạn nhân và video phòng máy tầng 2.",
          secret: "Biểu đồ cảm biến O₂ và nhiệt độ trong Phòng 04 tụt thẳng đứng đúng lúc 00:30 sẽ lật tẩy trọn vẹn cú đổ băng khô CO₂!",
          clues: {
            loc1: "Đồng hồ thông minh trên tay Triết ghi nhận nhịp tim bình thường suốt tới 00:29, sau đó đột ngột tăng vọt 185 nhịp/phút do cơn ngạt đói khí lúc 00:31 và ngừng đập vĩnh viễn vào đúng 00:34 (SAU mốc ống gió rít mở & đèn đỏ chớp 00:30 đúng 4 phút!).",
            loc2: "Nhật ký máy đo môi trường không khí đặt trong Phòng 04 (lưu vào thẻ nhớ phục vụ livestream) cho thấy một cú rơi lạnh kinh hoàng vào đúng 00:30:15: nhiệt độ sàn lao xuống 4°C, nồng độ O₂ tụt thẳng từ 20,8% xuống còn 5,3% trong khi khí CO₂ vọt vượt ngưỡng đo (trên 18%!)!",
            loc3: "Đoạn clip quay đèn flash điện thoại của Mai dưới tầng 2 ghi rõ mặt Bác sĩ Khánh, Tùng và Mai đang loay hoay cạnh máy phát điện từ 00:23 đến 00:40 — cả ba hoàn toàn ngoại phạm!",
            loc4: "Lịch sử tìm kiếm bị xóa trên điện thoại Thư 1 tuần trước: 'băng khô CO₂ trong phòng kín 12m2 gây ngạt thở sau bao nhiêu phút' và 'dấu hiệu da tiếp xúc lạnh trực tiếp với băng khô'.",
            loc5: "Ghi chú trong điện thoại Triết nêu quy tắc mở hòm sắt Bệnh nhân số 0: '2 số cuối năm xảy ra thảm kịch Bệnh nhân số 0 + số dán hộp găng y tế hành lang + số chiếc giường sắt cũ từng đặt ở Phòng 04'."
          }
        }
      }
    };
  }
};
