window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case11"] = {
  id: "case11",
  order: 11,
  menuTitle: "Vụ 11: Trạm Khí Tượng Trên Đỉnh Núi Mù (Bão cô lập)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #11 • TRẠM KHÍ TƯỢNG ĐỈNH MÙ SƯƠNG (2.400M)",
      title: "TRẠM KHÍ TƯỢNG BỊ BÃO TUYẾT CÔ LẬP",
      intro: "Cơn bão tuyết giật cấp 11 quét qua đỉnh núi cao 2.400m làm gãy gập cột ăng-ten liên lạc, cắt đứt trạm khí tượng với thế giới bên ngoài giữa cái lạnh -6°C. Đúng 06:15 sáng, không thấy trạm trưởng — Tiến sĩ Lê Hùng (56 tuổi, mắc tiểu đường tuýp 1 phải tiêm insulin mỗi tối) — ra đo thông số gió như thường lệ, cả nhóm phá cửa buồng ngủ kín gió thì bàng hoàng: một đám cháy cục bộ đã bùng lên quanh chiếc máy sưởi dầu hỏa trong đêm rồi tự lụi tắt do hết oxy. Nửa tấm chăn bông và góc thảm dưới chân giường cháy đen thành than, trần phòng phủ muội đen nồng mùi dầu khét. Tiến sĩ Hùng nằm cứng đờ trên giường, cổ chân có mảng bỏng sém, trên tủ đầu giường là chiếc bút tiêm insulin rơi lăn lóc cạnh cốc ca cao nguội.",
      timeline: [
        "20:30 — Bão tuyết làm đổ cột ăng-ten radio; cả 4 người (Thắng, Diệp, Hòa, Trinh) ăn tối cùng TS Hùng tại phòng sinh hoạt chung.",
        "21:30 — TS Hùng tranh cãi căng thẳng với kỹ sư Thắng về sổ sách mua nhiên liệu mùa đông, đồng thời có lời qua tiếng lại với trợ lý Diệp chuyện đứng tên tác giả công trình nghiên cứu 4 năm.",
        "21:50 — Kỹ sư Thắng xách can nhiên liệu vào châm đầy bình chiếc máy sưởi dầu hỏa trong buồng ngủ của TS Hùng trước giờ nghỉ.",
        "22:15 — TS Hùng uống cốc ca cao nóng do Trinh pha, tự tiêm liều insulin tối quen thuộc (8 đơn vị) rồi vào buồng ngủ đóng kín cửa tránh gió lùa.",
        "01:20 — Chuông báo khói hành lang khu ngủ kêu rít đúng 4 giây rồi tắt ngấm vì pin dự phòng yếu và lửa trong buồng kín nhanh chóng lụi tắt.",
        "06:15 — Cả nhóm phá cửa buồng ngủ riêng và phát hiện thi thể TS Hùng."
      ],
      suspects: [
        { id: "Thang", name: "Thắng (Kỹ sư cơ điện & kho nhiên liệu)", desc: "Giữ chìa khóa kho xăng máy phát và dầu hỏa sưởi ấm; đang bị TS Hùng thanh tra nghi rút ruột hàng trăm triệu tiền nhiên liệu mùa đông. Chính tay châm bình máy sưởi phòng nạn nhân lúc 21:50; tay áo nồng mùi xăng hắc." },
        { id: "Diep", name: "Diệp (Nghiên cứu sinh — trợ lý chính)", desc: "4 năm liền chịu khổ trên đỉnh núi thu thập số liệu nhưng vừa nghe tin TS Hùng định gạch tên cô khỏi vị trí tác giả chính để nhường cho con trai ông. Am hiểu sinh hóa và nắm rõ lịch tiêm insulin của thầy." },
        { id: "Hoa", name: "Hòa (Bác sĩ quân y kiêm y tế trạm)", desc: "Phụ trách tủ lạnh bảo quản insulin dự trữ và tủ thuốc an thần. Mới bị TS Hùng lập biên bản đề nghị kỷ luật tháng trước vì làm thất thoát thuốc ngủ và ghi sai hồ sơ y tế." },
        { id: "Trinh", name: "Trinh (Kỹ thuật viên đo đạc & thủ quỹ)", desc: "Giữ chìa khóa dự phòng tất cả các buồng ngủ và trực tiếp pha cốc ca cao nóng lúc 22:15. Bị bắt gặp lén bước ra hành lang ngay trước cửa phòng TS Hùng lúc 01:15." }
      ],
      methods: [
        { id: "FuelSwap", label: "Tráo dầu hỏa máy sưởi bằng xăng pha dung môi gây bùng lửa cục bộ và ngạt khói CO" },
        { id: "InsulinOverdose", label: "Lẻn tiêm quá liều insulin tác dụng nhanh gây hôn mê hạ đường huyết rồi châm lửa nhỏ quanh máy sưởi che dấu vết" },
        { id: "CocoaPoison", label: "Pha quá liều thuốc ngủ vào cốc ca cao nóng rồi dựng hiện trường cháy máy sưởi" }
      ],
      motives: [
        { id: "FuelFraud", label: "Che giấu hành vi rút ruột hàng trăm triệu tiền nhiên liệu và làm giả sổ bảo trì trạm" },
        { id: "StealResearch", label: "Giành lại công trình nghiên cứu 4 năm bị trạm trưởng gạch tên đưa con trai vào thay" },
        { id: "MedicalDiscipline", label: "Trả thù việc bị lập biên bản kỷ luật y tế hoặc che giấu thâm hụt quỹ chi tiêu trạm" }
      ],
      locations: [
        { id: "loc1", name: "1. Buồng ngủ TS Hùng, máy sưởi dầu cháy đen & thi thể" },
        { id: "loc2", name: "2. Kho nhiên liệu (xăng máy phát & dầu hỏa) ở nhà phụ ngoài trời" },
        { id: "loc3", name: "3. Phòng y tế trạm, tủ lạnh bảo quản insulin & thùng rác y tế" },
        { id: "loc4", name: "4. Hành lang khu ngủ, phòng máy tính dữ liệu & buồng Diệp, Trinh" },
        { id: "loc5", name: "5. Văn phòng trạm trưởng, tủ sổ sách & nhà máy phát điện" }
      ],
      lock1Title: "Két dữ liệu chống cháy trong văn phòng trạm trưởng (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ các điều tra viên (tránh nhầm với độ cao 2400m hay 8 đơn vị insulin):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "0125",
        solution: { suspect: "Thang", method: "FuelSwap", motive: "FuelFraud" },
        twistText: "Một cơn gió giật hất tung cánh cửa kho nhiên liệu ngoài trời! Cả đội rùng mình thấy chiếc ống nhựa hút xăng dài hơn một mét còn ướt sũng mùi xăng pha dung môi cay xè bị giấu sâu sau phuy dầu hỏa, cạnh đó là một nắm giẻ ướt dính muội đen giống hệt khe cửa buồng ngủ nạn nhân! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được két chống cháy (mã ${code1})! Bên trong phơi bày 2 sự thật bất ngờ: (1) Bản thảo cuối cùng của công trình nghiên cứu khí hậu ghi rõ tên <strong>Diệp</strong> ở vị trí đồng tác giả chính đứng đầu (việc gạch tên chỉ là tin đồn thất thiệt!); (2) Tập hóa đơn đối chiếu cùng biên bản niêm phong vạch trần <strong>kỹ sư Thắng</strong> đã thông đồng với nhà cung cấp rút ruột hơn 450 triệu tiền dầu sưởi suốt 2 mùa đông và làm giả nhật ký bảo trì, hẹn gửi về Viện ngay khi trực thăng tiếp tế lên núi tuần tới! Kèm theo là <strong>hộp đen khí tượng tích hợp ghi âm văn phòng khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc TS Hùng ngừng tim."</em>`,
        lock2Title: "Hộp đen ghi âm trong két chống cháy (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa trên mốc chuông báo khói (01:20) và kết quả pháp y:",
        lock2Unlocked: "Giải mã hộp đen (01:25)! Micro giám sát hành lang bắt được tiếng máy sưởi tự bật rơ-le lúc 01:19 kèm tiếng 'bùng' nổ hơi xăng dữ dội, tiếng TS Hùng ho sặc sụa đập cửa kêu cứu tuyệt vọng: <em>'Cháy... sao lửa bùng mạnh thế này... khói đặc quá... chốt cửa bị ai chèn cứng rồi...'</em> rồi tiếng ho lịm dần và im bặt lúc 01:25! Sáu phút sau vang lên tiếng rút nêm gỗ ngoài khe cửa và bước chân ủng cao su nặng nề của <strong>Thắng</strong> lùi về nhà máy phát!",
        fullTruth: "<strong>Thắng (Kỹ sư cơ điện)</strong> là hung thủ. Đứng trước nguy cơ ngồi tù vì bị TS Hùng phát hiện rút ruột 450 triệu tiền nhiên liệu mùa đông, lúc 21:42 Thắng lén hút 5 lít xăng máy phát pha thêm dung môi acetone đổ trộn vào chiếc can dầu hỏa rồi mang vào châm đầy bình máy sưởi trong buồng TS Hùng lúc 21:50! Biết rơ-le máy sưởi tự kích hoạt mạnh vào khoảng 01:20 khi nhiệt độ ngoài trời xuống thấp nhất đêm, lúc 01:12 Thắng lén ra hành lang nhét giẻ ướt bịt kín khe dưới cửa phòng nạn nhân (và chèn nêm gỗ tạm ngoài tay nắm) để khói độc không thoát ra ngoài. Đúng 01:19 hơi xăng tích tụ gặp bấc lửa bùng cháy dữ dội đốt cháy chăn thảm và sinh khí CO đậm đặc giết chết TS Hùng lúc <strong>01:25</strong> trước khi đám cháy tự lụi vì hết oxy. Lúc 01:31 Thắng rút nêm và giẻ ướt mang ra kho phi tang để tạo hiện trường tai nạn cháy máy sưởi!",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm đám cháy & kho nhiên liệu",
            brief: "Bạn phụ trách kiểm tra bình máy sưởi, kho xăng dầu, khe cửa buồng ngủ và các dấu vết hóa chất.",
            secret: "Trinh bị nhìn thấy đứng ngay cửa phòng lúc 01:15 còn Diệp đang mang hiềm khích chuyện công trình — hãy kiểm tra trực tiếp nhiên liệu trong bình máy sưởi trước tiên!",
            clues: {
              loc1: "Bằng chứng đanh thép: Mở nắp phần bình chứa dưới đáy chiếc máy sưởi dầu hỏa cháy đen, chất lỏng còn sót lại bốc lên mùi XĂNG PHA DUNG MÔI ACETONE nồng nặc cay xè mắt (tuyệt đối không phải dầu hỏa an toàn vốn có điểm chớp cháy cao!). Dưới sàn hoàn toàn không có vỏ que diêm hay bật lửa — lửa bùng trực tiếp từ bấc máy sưởi! Dọc khe dưới khung cửa gỗ có vệt ẩm và sợi vải giẻ bị kéo rút vội. Khắc trên bảng đồng gắn cửa buồng trạm trưởng: '2 số đầu két chống cháy là 2 số cuối mã hiệu trạm khí tượng: " + p12 + "' (tránh nhầm 2400m).",
              loc2: "Trong kho nhiên liệu ngoài trời, thùng phuy xăng máy phát bị hụt bất thường khoảng 5 lít so với sổ đo chiều nay; cạnh chiếc can đỏ Thắng xách vào phòng TS Hùng lúc 21:50 có mùi acetone hòa lẫn xăng dầu rõ rệt!",
              loc3: "Kiểm tra tủ lạnh bảo quản thuốc phòng y tế: toàn bộ số ống tiêm insulin dự trữ khớp chính xác từng ống theo sổ theo dõi của bác sĩ Hòa, thùng rác y tế hoàn toàn sạch sẽ không có ống insulin rỗng bất thường!",
              loc4: "Chiếc hộp dữ liệu Trinh cất trong tủ cá nhân chỉ là ổ cứng dự phòng sao lưu số liệu gió mưa theo đúng lệnh của TS Hùng để tránh bão làm hỏng máy chủ.",
              loc5: "Trong ngăn kéo bàn làm việc của Thắng ở nhà máy phát điện có một mẩu nêm gỗ mới bị ám nhẹ mùi khói dầu và một xấp hóa đơn nhiên liệu sửa số bằng bút xóa."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt ngạt khói cháy sống, quá liều insulin hay thuốc ngủ và tính chính xác giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Bút tiêm insulin nằm ngay trên tủ đầu giường là cái bẫy tâm lý cực lớn — chỉ nồng độ đường trong dịch mắt (vitreous humor), muội than khí quản và chỉ số COHb mới phơi bày chân tướng!",
            clues: {
              loc1: "Kết luận đanh thép: Soi sâu trong khí quản và phế quản nạn nhân phủ DÀY ĐẶC MUỘI THAN ĐEN, máu đỏ tươi với chỉ số COHb lên tới 74% và mảng bỏng sém ở cổ chân có PHỒNG RỘP PHẢN ỨNG SỐNG — khẳng định 100% TS Hùng CÒN SỐNG khi đám cháy bùng lên và tử vong do NGẠT KHÓI & KHÍ CO CẤP TÍNH! Dựa vào thân nhiệt, nạn nhân đã ngừng tim SAU lúc chuông báo khói kêu (01:20) đúng 5 phút!",
              loc2: "Kiểm tra nhanh dịch kính mắt (vitreous humor) và mẫu máu nạn nhân: chỉ số đường huyết hoàn toàn bình thường (5,6 mmol/L), nồng độ insulin khớp chính xác với liều 8 đơn vị quen thuộc ông tự tiêm lúc 22:15 — bác bỏ hoàn toàn giả thuyết sốc insulin!",
              loc3: "Xét nghiệm cốc ca cao nguội và dịch dạ dày: hoàn toàn sạch, KHÔNG có thuốc ngủ hay chất độc nào! Dán mặt trong cánh tủ lạnh y tế có ghi: 'Chữ số thứ 3 két chống cháy là " + p3 + "'.",
              loc4: "Trên các đầu ngón tay TS Hùng có vết trầy và mùn gỗ nhỏ do cố giật tay nắm cửa khi bị chèn cứng từ bên ngoài.",
              loc5: "Lông mu bàn tay phải của kỹ sư Thắng không bị bỏng nhưng đầu ngón tay ám mùi dung môi acetone khó rửa sạch."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai từng khoảng thời gian và kiểm chứng ngoại phạm của 4 nghi phạm.",
            secret: "Diệp và bác sĩ Hòa đều có mâu thuẫn công khai với nạn nhân — hãy xác minh kỹ xem AI vắng mặt đúng khung 01:05–01:35!",
            clues: {
              loc1: "Diệp và thủ quỹ Trinh có chứng cứ ngoại phạm hỗ trợ lẫn nhau rất rõ: từ 23:30 đến 02:00 cả hai thức cùng nhau trong phòng máy tính trung tâm sao lưu dữ liệu bão! Trinh giải thích lúc 01:15 cô chỉ bước ra hành lang 2 phút đóng lại chốt cửa gió đang đập ầm ầm (khi đi qua cửa phòng TS Hùng thấy bên trong vẫn tối im lìm) rồi quay ngay vào phòng máy với Diệp lúc 01:17!",
              loc2: "Bác sĩ Hòa khẳng định mình trực tại phòng y tế và đã liên lạc qua bộ đàm nội bộ với Trinh lúc 01:10 để hỏi nhiệt độ ngoài trời (Trinh xác nhận đúng!), sau đó ngủ ngay trên giường trực cửa mở nhìn thẳng ra sảnh.",
              loc3: "Kẻ duy nhất có khoảng trống thời gian đáng ngờ ở cả 2 mốc chính là kỹ sư Thắng! Chính Trinh đã nhìn thấy Thắng xách chiếc can đỏ từ kho nhiên liệu vào châm máy sưởi phòng TS Hùng lúc 21:50; còn lúc 01:05–01:35 Thắng khai mình ở ngoài nhà máy phát điện một mình nên không có ai làm chứng!",
              loc4: "Chú tiếp tế lương thực dưới chân núi từng nghe TS Hùng tự hào khoe: 'Chữ số cuối mật mã két chống cháy là số năm ông ấy bám trụ làm trạm trưởng trên đỉnh núi này — đúng " + p4 + " năm'. Ngoài ra Diệp kể chiều nay chính cô nghe TS Hùng mắng Thắng rằng 'hóa đơn dầu mùa đông lệch 450 triệu, tuần sau trực thăng lên tôi giao công an kiểm toán!'",
              loc5: "Khi bị hỏi tại sao trong bình máy sưởi dầu hỏa lại nồng mùi xăng và acetone, mặt Thắng tái mét lắp bắp đổ thừa 'chắc do kho tối lấy nhầm can' — nhưng hai loại can ở kho khác hẳn màu sắc và kích cỡ!"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Đồng hồ sức khỏe, cảm biến nhiệt & lưu lượng nhiên liệu",
            brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, cảm biến nhiệt độ buồng ngủ và đồng hồ đo bồn xăng điện tử.",
            secret: "Bồn chứa xăng máy phát của trạm có gắn van đo lưu lượng điện tử quẹt thẻ từ — nó sẽ chỉ thẳng ai đã rút xăng đêm qua!",
            clues: {
              loc1: "Đồng hồ thông minh trên tay TS Hùng ghi nhận ông đột ngột bừng tỉnh với nhịp tim tăng vọt lúc 01:19, nồng độ oxy máu (SpO2) sụt thảm hại rồi tim ngừng đập vĩnh viễn vào đúng 01:25 (SAU mốc chuông báo khói 01:20 đúng 5 phút!). Cảm biến nhiệt độ hành lang sát cửa phòng cũng nhảy vọt đúng lúc 01:19 khi rơ-le máy sưởi kích hoạt!",
              loc2: "Nhật ký van đo lưu lượng điện tử tại bồn xăng máy phát vạch trần Thắng hoàn toàn: lúc 21:42 (chỉ 8 phút trước khi đi châm máy sưởi cho TS Hùng!), thẻ từ của Thắng đã quẹt rút đúng 5 lít xăng dù máy phát điện lúc đó đã đầy bình!",
              loc3: "Nhật ký đăng nhập phòng máy tính trung tâm ghi nhận tài khoản của Diệp và Trinh thao tác liên tục xử lý biểu đồ gió suốt từ 23:30 đến 02:00 — cả hai hoàn toàn ngoại phạm!",
              loc4: "Tin nhắn nháp lưu trên điện thoại Thắng lúc 22:30 gửi cho tay đầu nậu bán dầu: 'Đêm nay bão to, lão Hùng chắc chắn không qua nổi vụ cháy máy sưởi đâu, ông cứ yên tâm xóa sổ nợ 450 triệu đi!'",
              loc5: "Ghi chú trong máy tính bảng TS Hùng nêu quy tắc mở két chống cháy: '2 số cuối mã hiệu trạm khí tượng + số dán cánh tủ lạnh y tế + số năm làm trạm trưởng'."
            }
          }
        }
      };
    }

    // NHÁNH B: DIỆP (NGHIÊN CỨU SINH) — TIÊM INSULIN QUÁ LIỀU + CHÂM LỬA NHỎ CHE DẤU VẾT
    return {
      ...base,
      code1,
      code2: "0105",
      solution: { suspect: "Diep", method: "InsulinOverdose", motive: "StealResearch" },
      twistText: "Khi khám kỹ dưới góc thảm cháy đen cạnh chân giường, ánh đèn pin bắt trúng một que diêm gỗ cháy dở bị nóng chảy dính chặt vào sợi thảm — điều hoàn toàn vô lý nếu đám cháy tự bùng phát từ máy sưởi dầu! Đồng thời, trong thùng rác phòng y tế lộ ra một ống lõi insulin tác dụng nhanh dung tích 100 đơn vị vừa bị bắn cạn sạch! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được két chống cháy (mã ${code1})! Bên trong có 2 sự thật gây chấn động: (1) Sổ sách nhiên liệu của Thắng thực ra chỉ là lỗi chậm xuất hóa đơn đỏ của nhà cung cấp chứ hoàn toàn không có hành vi rút ruột; (2) Ngược lại, bản thảo cuối cùng công trình nghiên cứu khí hậu 4 năm vừa được TS Hùng ký duyệt chiều nay đã GẠCH THẲNG TÊN <strong>Diệp</strong> khỏi vị trí tác giả chính để điền tên con trai ông (người chưa từng đặt chân lên đỉnh núi một ngày nào!) vào nhận giải thưởng quốc gia! Kèm theo là <strong>hộp đen khí tượng tích hợp ghi âm văn phòng khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc TS Hùng ngừng tim."</em>`,
      lock2Title: "Hộp đen ghi âm trong két chống cháy (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa trên mốc chuông báo khói (01:20) và kết quả pháp y:",
      lock2Unlocked: "Giải mã hộp đen (01:05)! Từ 00:50 vang lên tiếng thở rít mơ hồ và tiếng rên yếu ớt do co giật hạ đường huyết của TS Hùng trong giấc ngủ, rồi im bặt hoàn toàn lúc 01:05! Mười bốn phút sau (01:19), có tiếng mở khóa nhẹ bằng chìa dự phòng, tiếng chất lỏng đổ rào rào xuống góc thảm, tiếng quẹt que diêm 'xẹt' sắc lạnh và giọng <strong>Diệp</strong> thì thầm lạnh buốt: <em>'Bốn năm thanh xuân của em trên đỉnh núi tuyết này... thầy nghĩ thầy dễ dàng cướp cho con trai thầy sao?!'</em>",
      fullTruth: "<strong>Diệp (Nghiên cứu sinh — trợ lý chính)</strong> là hung thủ. Suốt 4 năm dầm mình trong băng tuyết xây dựng công trình nghiên cứu nhưng vừa phát hiện TS Hùng gạt tên mình để đưa con trai ông lên nhận giải thưởng, Diệp quyết định ra tay. Chiều tối cô lén mượn chìa khóa dự phòng từ bàn thủ quỹ Trinh và lấy trộm 1 ống insulin tác dụng nhanh (100 đơn vị) từ tủ lạnh y tế. Đợi đến 00:42 khi TS Hùng đã ngủ say sau liều tiêm tối quen thuộc, Diệp lẻn vào phòng dùng bút tiêm bắn trọn 100 đơn vị insulin vào mặt trong đùi trái nạn nhân (chỗ khuất ít ai để ý khi khám bụng!). Cơn hạ đường huyết cấp tính kéo ông vào hôn mê sâu và tử vong êm ái lúc <strong>01:05</strong>. Đến 01:18 (sau khi ông đã chết 13 phút!), Diệp quay lại đổ chút dầu hỏa từ bình máy sưởi ra góc thảm, quẹt diêm châm một đám cháy nhỏ rồi đóng kín cửa rời đi lúc 01:21 nhằm đốt xóa mọi dấu vết và ngụy tạo tai nạn cháy máy sưởi đổ tội sang kỹ sư Thắng!",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm đám cháy & kho nhiên liệu",
          brief: "Bạn phụ trách kiểm tra bình máy sưởi, kho nhiên liệu, thùng rác y tế và dấu vết phóng hỏa.",
          secret: "Kỹ sư Thắng cãi nhau chuyện tiền dầu và chính tay châm bình máy sưởi lúc 21:50 — hãy kiểm tra xem thứ trong bình máy sưởi có thực sự là xăng không!",
          clues: {
            loc1: "Phát hiện lật kèo: Mở nắp phần bình chứa máy sưởi dầu hỏa kiểm tra — chất lỏng bên trong là DẦU HỎA TINH KHIẾT 100%, hoàn toàn KHÔNG pha xăng hay acetone! Điều bất thường là thân máy sưởi vẫn nguyên vẹn không hề nổ bấc; tâm đám cháy lại xuất phát từ vũng dầu bị đổ ra ở góc thảm cách máy sưởi gần nửa mét, nơi bạn nhặt được một đầu que diêm gỗ cháy dở! Khắc trên bảng đồng gắn cửa buồng trạm trưởng: '2 số đầu két chống cháy là 2 số cuối mã hiệu trạm khí tượng: " + p12 + "' (tránh nhầm 2400m).",
            loc2: "Kiểm tra kho nhiên liệu ngoài trời: thùng phuy xăng máy phát còn nguyên chỉ số chuẩn, can dầu hỏa đỏ của Thắng hoàn toàn sạch sẽ không có mùi xăng hay dung môi.",
            loc3: "Kiểm tra tủ lạnh bảo quản thuốc phòng y tế: sổ theo dõi của bác sĩ Hòa báo THIẾU ĐÚNG 1 ỐNG LÕI INSULIN TÁC DỤNG NHANH loại 100 đơn vị! Bới sâu thùng rác phòng y tế thấy ống lõi rỗng bị vứt vội, gói trong mảnh khăn giấy dính một vệt mực bút máy màu tím đặc trưng — đúng màu mực Diệp luôn dùng ghi sổ nghiên cứu!",
            loc4: "Trên bàn ngủ của Diệp có một bao diêm gỗ nhãn hiệu bếp trạm bị mất 2 que và bản sao chìa khóa dự phòng phòng TS Hùng giấu dưới chồng báo cáo!",
            loc5: "Hóa đơn nhiên liệu trong văn phòng Thắng thực ra đầy đủ chứng từ hợp lệ, chỉ chậm gửi về Viện do lỗi mạng vệ tinh."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt ngạt khói cháy sống, quá liều insulin hay thuốc ngủ và tính chính xác giờ chết.",
          secret: "CẢNH BÁO PHÁP Y: Đừng để căn phòng đen kịt muội khói đánh lừa — hãy soi ngay khí quản, mảng bỏng ở cổ chân và chỉ số đường huyết trong dịch kính mắt nạn nhân!",
          clues: {
            loc1: "Phát hiện chấn động: Khí quản và phế quản sâu của nạn nhân HOÀN TOÀN SẠCH MUỘI THAN, chỉ số COHb trong máu chỉ ở mức 2,8% (bình thường!) và mảng bỏng sém ở cổ chân KHÔNG HỀ CÓ PHỒNG RỘP PHẢN ỨNG SỐNG — khẳng định 100% TS Hùng ĐÃ TỬ VONG TRƯỚC KHI ĐÁM CHÁY XẢY RA! Dựa vào thân nhiệt đặc thù, nạn nhân đã ngừng tim TRƯỚC lúc chuông báo khói kêu (01:20) đúng 15 phút!",
            loc2: "Xét nghiệm dịch kính mắt (vitreous humor) và máu nạn nhân vạch trần thủ pháp rùng rợn: đường huyết tụt xuống mức tử thần 0,5 mmol/L, nồng độ insulin ngoại sinh tăng vọt khủng khiếp (>180 µU/mL) trong khi C-peptide gần bằng 0! Soi kính lúp vùng MẶT TRONG ĐÙI TRÁI (nơi khuất khác hẳn vùng bụng nạn nhân hay tự tiêm) phát hiện một chấm kim tiêm mới tinh còn rỉ một giọt máu mờ — nạn nhân bị tiêm quá liều insulin gây hôn mê hạ đường huyết tử vong!",
            loc3: "Xét nghiệm cốc ca cao nguội và dịch dạ dày: hoàn toàn sạch, không có thuốc ngủ! Dán mặt trong cánh tủ lạnh y tế có ghi: 'Chữ số thứ 3 két chống cháy là " + p3 + "'.",
            loc4: "Trên thân ống lõi insulin 100 đơn vị bị vứt trong thùng rác có dấu vân tay rõ nét ở phần đuôi nhựa — trùng khớp hoàn toàn với vân tay của nghiên cứu sinh Diệp!",
            loc5: "Cơ thể nạn nhân không có vết cào cửa hay dấu hiệu vật lộn nào vì ông rơi vào hôn mê sâu ngay trong giấc ngủ."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai từng phút và vạch trần lời nói dối của 4 nghi phạm.",
          secret: "Kỹ sư Thắng hôi mùi xăng còn Trinh ra hành lang lúc 01:15 — nhưng hãy kiểm tra xem AI đã biến mất suốt khung 00:40–01:22!",
          clues: {
            loc1: "Kỹ sư Thắng và bác sĩ Hòa có chứng cứ ngoại phạm vững chắc bảo vệ lẫn nhau: vì bão tuyết làm đóng băng đường ống xăng máy phát lúc 22:45, Thắng phải nhờ bác sĩ Hòa mặc áo ấm ra nhà máy phát cầm đèn pin và hỗ trợ sưởi ống cùng mình liên tục suốt từ 22:45 đến tận 01:30! (Đó cũng là lý do tay áo Thắng ám mùi xăng!)",
            loc2: "Thủ quỹ Trinh thừa nhận lúc 01:15 cô bước ra hành lang đóng cửa gió, nhưng khẳng định lúc 01:21 vừa nghe tiếng chuông báo khói tắt phụt, cô mở hé cửa phòng máy nhìn ra thì thoáng thấy cánh cửa buồng ngủ của Diệp vừa khép lại cực khẽ!",
            loc3: "Lời khai của Diệp lập tức sụp đổ: cô khẳng định mình thức cùng Trinh trong phòng máy tính suốt từ 23:30 đến 02:00. Nhưng Trinh vạch trần rằng thực tế Diệp đã bỏ rời khỏi phòng máy tính lấy cớ 'đau bụng về phòng nằm' suốt từ 00:40 đến tận 01:22 — đúng trọn vẹn khung giờ tiêm insulin lẫn châm lửa đốt thảm!",
            loc4: "Chú tiếp tế lương thực dưới chân núi từng nghe TS Hùng tự hào khoe: 'Chữ số cuối mật mã két chống cháy là số năm ông ấy bám trụ làm trạm trưởng trên đỉnh núi này — đúng " + p4 + " năm'. Ngoài ra bác sĩ Hòa nhớ rõ lúc 20:00 Diệp từng mượn vào phòng y tế lấy thuốc đau đầu một mình khoảng 5 phút!",
            loc5: "Khi bị đối chất với bản thảo công trình bị gạch tên, đôi mắt Diệp đỏ rực đầy oán hận: 'Bốn năm tôi đóng băng tuổi trẻ trên đỉnh núi này để ông ấy gạch tên tôi trong một nét bút... tôi chỉ lấy lại những gì thuộc về tôi!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Đồng hồ sức khỏe, nhật ký máy chủ & cảm biến nhiệt",
          brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, cảm biến nhiệt độ và log máy chủ phòng dữ liệu.",
          secret: "Độ lệch 14 phút giữa thời điểm ngừng tim trên đồng hồ nạn nhân và thời điểm tăng nhiệt đám cháy sẽ vạch trần ngay màn kịch phóng hỏa!",
          clues: {
            loc1: "Đồng hồ thông minh trên tay TS Hùng vạch trần hoàn toàn màn dàn dựng: nhịp tim ông rơi vào loạn nhịp hạ đường huyết lúc 00:55 và ngừng đập vĩnh viễn vào đúng 01:05 (TRƯỚC mốc chuông báo khói 01:20 đúng 15 phút!). Trong khi đó, cảm biến nhiệt độ buồng ngủ chỉ bắt đầu tăng đột biến lúc 01:19 — tức là đám cháy xảy ra SAU khi ông đã chết 14 phút!",
            loc2: "Camera cửa nhà máy phát điện ngoài trời xác nhận kỹ sư Thắng và bác sĩ Hòa đứng sửa ống dẫn đông đá cùng nhau liên tục từ 22:45 đến 01:30 — cả hai hoàn toàn ngoại phạm!",
            loc3: "Nhật ký máy chủ phòng máy tính cho thấy lúc 00:35 tài khoản của TS Hùng bị đăng nhập lén từ máy của Diệp để sao chép toàn bộ thư mục dữ liệu gốc và xóa bản thảo ghi tên con trai ông, sau đó bàn phím máy của Diệp ngừng hoạt động hoàn toàn từ 00:40 đến 01:22!",
            loc4: "Lịch sử tìm kiếm bị xóa trên điện thoại Diệp 2 ngày trước: 'liều insulin tác dụng nhanh gây tử vong qua đường tiêm dưới da' và 'vết tiêm mặt trong đùi có dễ bị bỏ sót không'.",
            loc5: "Ghi chú trong máy tính bảng TS Hùng nêu quy tắc mở két chống cháy: '2 số cuối mã hiệu trạm khí tượng + số dán cánh tủ lạnh y tế + số năm làm trạm trưởng'."
          }
        }
      }
    };
  }
};
