window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case18"] = {
  id: "case18",
  order: 18,
  noLocks: true,
  formatVersion: "v1",
  menuTitle: "Vụ 18: Bệnh Viện Tâm Thần Bỏ Hoang (Format v1)",
  build: function(variant, _legacyCode) {
    const base = {
      noLocks: true,
      tag: "HỒ SƠ #18 • BỆNH VIỆN TÂM THẦN BỎ HOANG • FORMAT V1",
      title: "ĐÊM CÚP ĐIỆN & PHÒNG CÁCH LY SỐ 04",
      intro: "Khu bệnh viện tâm thần thời Pháp bỏ hoang suốt 20 năm chìm giữa màn sương núi đặc quánh; dọc bức tường vôi hành lang tầng 3 còn loang lổ nhiều vết móng tay cũ cào số '4'. Nhóm 5 người (nhà đầu tư và ê-kíp quay khám phá) tổ chức đêm ghi hình tại Phòng Cách Ly Số 04 — căn phòng bọc đệm da mục nát nơi 'Bệnh nhân số 0' từng chết bí ẩn 20 năm trước. Sương núi cắt sóng di động, nhưng thiết bị ghi hình, cảm biến môi trường và đồng hồ cá nhân vẫn lưu nhật ký ngoại tuyến. Đúng 01:10, quá giờ thử thách mà không thấy nhà đầu tư Đặng Minh Triết (39 tuổi, mắc tiểu đường lâu năm) đáp lời, cả nhóm phá chốt sắt cánh cửa nặng thì chết lặng: Triết gục chết giữa vòng phấn sao năm cánh, 4 móng tay phải rách toạc rỉ máu vì cào nát vách đệm, cạnh chân là chiếc lọ ete cổ vỡ nắp và máy cassette vẫn rè rè lặp tiếng thì thầm.",
      timeline: [
        "23:30 — Cả 4 thành viên (Bác sĩ Khánh, Mai, Tùng, Thư) tập kết cùng Triết tại hành lang tầng 3 khu bệnh viện bỏ hoang.",
        "23:45 — Triết thấy hơi choáng nên nhờ Bác sĩ Khánh kiểm tra hộp bút tiêm tiểu đường dự phòng; cùng lúc Mai đưa cốc trà gừng nóng còn Thư vẽ vòng phấn trước cửa Phòng 04.",
        "00:00 — Triết bước vào Phòng Cách Ly Số 04 quay thử thách một mình (mang theo máy cassette đạo cụ, bút tiêm tiểu đường và máy đo môi trường); cánh cửa sắt khép kín từ ngoài.",
        "00:30 — Một tiếng rít kim loại chói óc vang dọc tầng 3 khi nắp ống thông gió cũ bật nhẹ, cùng lúc máy phát tầng 2 quá tải khiến cả hành lang chớp đèn đỏ khẩn cấp suốt 7 phút (00:30–00:37).",
        "01:10 — Gọi qua ô kính lưới không thấy động tĩnh, cả nhóm dùng xà beng cạy chốt sắt mở cửa và phát hiện thi thể."
      ],
      suspects: [
        {
          id: "BacSiKhanh",
          name: "Bác sĩ Khánh (Con trai cố Viện trưởng cũ)",
          desc: "Giữ chùm chìa khóa bảo trì, rành cấu trúc ống gió nối Phòng 03 sang Phòng 04. Chính tay cầm hộp bút tiêm tiểu đường của Triết lúc 23:45; cha ông từng tự tử sau bê bối Bệnh nhân số 0 cách đây 20 năm."
        },
        {
          id: "Mai",
          name: "Mai (Nữ streamer kinh dị)",
          desc: "Người thách Triết quay một mình trong Phòng 04 và trực tiếp đưa cốc trà gừng nóng lúc 23:45. Đang bị Triết giữ đoạn video riêng tư ép quảng cáo dự án bất động sản tai tiếng nếu không sẽ tung ra sáng mai."
        },
        {
          id: "Tung",
          name: "Tùng (Thợ quay phim kiêm kỹ thuật)",
          desc: "Quản lý toàn bộ đạo cụ gồm băng cassette ma, lọ ete cổ và thùng 15kg băng khô CO₂ tạo khói. Bị Triết quỵt 1,5 tỷ tiền công kỹ thuật và dọa khởi kiện vi phạm hợp đồng vào sáng mai."
        },
        {
          id: "Thu",
          name: "Thư (Nhà ngoại cảm kiêm biên kịch)",
          desc: "Vẽ vòng phấn sao năm cánh trước cửa Phòng 04 và mang đôi găng len cùng lọ dầu trừ tà trong túi vải. Ít ai biết chị gái ruột của cô chính là 'Bệnh nhân số 0' từng chết thảm tại chính căn phòng này 20 năm trước."
        }
      ],
      methods: [
        { id: "InsulinOverdose", label: "Đánh tráo lõi bút tiêm tiểu đường bằng Insulin tác dụng cực nhanh liều tử thần (500 IU/mL) gây hạ đường huyết ảo giác rồi hôn mê ngừng thở" },
        { id: "DryIceCO2", label: "Chèn nêm cửa sắt rồi đổ 15kg băng khô CO₂ qua ống thông gió trần Phòng 04 tạo khí nặng đẩy sạch oxy gây ngạt cấp tính" },
        { id: "EtherInhalation", label: "Khuếch tán hơi ete công nghiệp kết hợp thuốc an thần trong trà gừng gây ức chế hô hấp sâu trong phòng kín" }
      ],
      motives: [
        { id: "FatherScandal", label: "Ngăn Triết công bố hồ sơ gốc phơi bày việc cố Viện trưởng làm giả bệnh án giết chết Bệnh nhân số 0" },
        { id: "PatientZeroSister", label: "Trả thù cho chị gái ruột (Bệnh nhân số 0) bị gia đình Triết bưng bít cái chết thảm để thâu tóm đất bệnh viện" },
        { id: "DebtBlackmail", label: "Chặn video uy hiếp sự nghiệp streamer hoặc trả thù chuyện bị quỵt 1,5 tỷ tiền công kỹ thuật" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng Cách Ly Số 04, vách đệm cào rách & quanh thi thể" },
        { id: "loc2", name: "2. Phòng 03 liền kề, ống thông gió trần & thùng đạo cụ băng khô" },
        { id: "loc3", name: "3. Hộp bút tiêm của Triết, túi thuốc Bác sĩ Khánh & cốc trà gừng" },
        { id: "loc4", name: "4. Phòng máy phát tầng 2, bàn dựng & góc đặt máy quay hành lang" },
        { id: "loc5", name: "5. Phòng lưu trữ bệnh án tầng 3 & hồ sơ các nghi phạm" }
      ]
    };

    // =========================================================================
    // NHÁNH A: BÁC SĨ KHÁNH — INSULIN OVERDOSE — FATHER SCANDAL
    // =========================================================================
    if (variant === "A") {
      return {
        ...base,
        solution: { suspect: "BacSiKhanh", method: "InsulinOverdose", motive: "FatherScandal" },
        fullTruth: "<strong>Bác sĩ Khánh (Con trai cố Viện trưởng)</strong> là hung thủ — lúc <strong>23:45–23:49</strong> khi cầm riêng hộp bút tiêm của Triết ra góc hành lang, ông lén đánh tráo lõi thuốc thường bằng <strong>Insulin tác dụng cực nhanh liều tử thần (500 IU/mL)</strong> dán đè băng keo y tế che vạch đỏ, khiến Triết tự tiêm lúc 00:05 rồi rơi vào cơn hạ đường huyết ảo giác tự cào rách móng tay và tử vong lúc <strong>00:22</strong>, nhằm <strong>ngăn Triết tung hồ sơ gốc vụ cha mình làm giả bệnh án Bệnh nhân số 0 vào sáng mai</strong>.",
        deductionSteps: [
          "Chốt thủ pháp (Pháp y + Hiện trường): Phổi sạch hơi ete, không có bỏng lạnh CO₂, sàn Phòng 04 ấm khô và thùng 15kg băng khô ở Phòng 03 còn nguyên niêm phong. Ngược lại, xét nghiệm dịch kính nhãn cầu thấy đường huyết tụt về mức tử thần 0,7 mmol/L kèm Insulin ngoại sinh tăng vọt và nốt kim mới rỉ huyết thanh trên bụng phải; nạn nhân ngừng thở khung 00:20–00:24 (trước cú chớp đèn đỏ 00:30). Dưới ghế Phòng 04 rơi thân bút tiêm có mảnh băng keo trắng dán đè lên vạch đỏ '500 IU/mL'.",
          "Gỡ bẫy Mai (mồi nhiễu đồ uống): Cốc trà gừng và dịch dạ dày sạch hoàn toàn không có thuốc an thần; việc Mai rời bàn dựng lúc 00:08–00:11 chỉ để xóa đoạn clip cãi nhau nháp trong thẻ máy quay dự phòng.",
          "Gỡ bẫy Tùng (mồi nhiễu đạo cụ): Lọ ete cổ đã bay hơi khô bụi nhiều năm chỉ là đạo cụ quay phim; thùng băng khô 15kg còn nguyên vẹn; Tùng xuống kiểm tra máy phát tầng 2 từ 00:24 (sau khi nạn nhân đã gục chết).",
          "Gỡ bẫy Thư (mồi nhiễu mất người thân): Dù chị gái cô là Bệnh nhân số 0 và cô nói dối đã lẻn vào phòng lưu trữ lúc 00:18–00:26, hồ sơ lưu trữ xác nhận gia đình Triết chỉ mới mua lại tòa nhà qua đấu giá năm ngoái (không dính líu thảm kịch 20 năm trước) và Thư chưa từng chạm vào hộp bút tiêm của Triết.",
          "Bắt lỗi Bác sĩ Khánh bằng ghép chéo: Khánh khẳng định chỉ nhìn lướt hộp bút tiêm 30 giây ngay trước mặt mọi người — nhưng cả Mai và Tùng nhớ rõ ông cầm riêng hộp bút ra góc khuất hành lang suốt 4 phút (23:45–23:49). Trong túi thuốc da của Khánh cất giấu đúng lõi Insulin tiêu chuẩn có dán mã đơn của Triết và cuộn băng keo y tế trắng xé nham nhở trùng khớp mép băng dán đè trên thân bút trong Phòng 04.",
          "Chốt động cơ: Phòng lưu trữ có cả 4 tài liệu hẹn giải quyết sáng mai; riêng hồ sơ gốc năm 2006 vạch trần cố Viện trưởng (cha Khánh) tiêm nhầm thuốc thí nghiệm làm chết Bệnh nhân số 0 rồi sửa bệnh án, kèm bản in email Triết đòi công bố sáng mai."
        ],
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm vật chứng & dấu vết",
            brief: "Đọc dấu vết vật lý tại Phòng 04, ống gió Phòng 03, hộp bút tiêm, phòng máy và tủ lưu trữ.",
            secret: "Đừng bị lọ ete vỡ nắp hay vòng phấn ma quái đánh lạc hướng — hãy đối chiếu xem món đạo cụ nào thực sự còn nguyên vẹn và vật nào đã bị tráo đổi.",
            clues: {
              loc1: "Sàn đá và rãnh thoát nước Phòng 04 hoàn toàn ấm khô, không có sương lạnh hay dấu nêm cấn dưới mép cửa sắt. Chiếc lọ ete cổ vỡ nắp cạnh chân nạn nhân khô cong, đáy đóng lớp bụi dày nhiều năm. Kẹp sâu dưới chân ghế gỗ là thân bút tiêm tiểu đường rỗng ruột, trên thân bị dán đè một mẩu băng keo y tế trắng xé nham nhở che vạch đỏ '500 IU/mL'.",
              loc2: "Thùng giữ nhiệt đạo cụ của Tùng ở Phòng 03 vẫn còn nguyên tem dán lạnh và nặng đủ 15kg băng khô CO₂ chưa hề bị mở. Soi đèn vào lòng ống thông gió trần nối sang Phòng 04 thấy màng mạng nhện cũ bám dày đặc không có dấu vết cọ quẹt.",
              loc3: "Ngăn đáy túi thuốc da của Bác sĩ Khánh cất 1 lõi ống Insulin liều tiêu chuẩn còn nguyên nắp, trên thân vẫn dán mã đơn thuốc ghi tên 'Đặng Minh Triết', nằm cạnh một cuộn băng keo y tế trắng có đầu băng xé nham nhở cùng kích cỡ với mẩu băng trên bút tiêm trong Phòng 04.",
              loc4: "Dưới phòng máy phát tầng 2, dây curoa cũ bị trượt gây quá tải lúc 00:30 hoàn toàn tự nhiên, không có dấu vết phá hoại. Ở bàn dựng tầng 3, một thẻ nhớ máy quay phụ bị rút vội nằm lẫn dưới tập kịch bản.",
              loc5: "Trong phòng lưu trữ tầng 3 đặt 4 bìa hồ sơ Triết đánh dấu hạn '09:00 sáng mai': (1) Hồ sơ gốc năm 2006 ghi cố Viện trưởng tiêm nhầm thuốc thí nghiệm làm chết Bệnh nhân số 0 rồi làm giả giấy chứng tử (kèm bản in email đe dọa Khánh); (2) Biên bản đấu giá năm ngoái chứng minh nhà Triết mới mua khu đất gần đây; (3) Hợp đồng phạt 1,5 tỷ nhắm vào Tùng; (4) Ảnh cắt từ video riêng tư của Mai."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất",
            brief: "Phân tích dịch kính nhãn cầu, nguyên nhân ảo giác cào tường và xác định chính xác khung giờ tử vong.",
            secret: "Ba giả thuyết (sốc Insulin, ngạt CO₂, hít ete) để lại dấu ấn sinh học hoàn toàn khác nhau — đặc biệt hãy nhìn kỹ kết quả đường huyết dịch kính mắt và giờ chết.",
            clues: {
              loc1: "Đường thở và phổi nạn nhân sạch, không có mùi ete hay chấm xuất huyết ngạt thiếu oxy; cổ chân và lưng hoàn toàn không có vết bỏng lạnh. Trái lại, cơ thể Triết đẫm mồ hôi lạnh đặc quánh; chọc hút dịch kính nhãn cầu (Vitreous Humor) cho thấy đường huyết tụt xuống mức tử thần 0,7 mmol/L (bình thường 4–6 mmol/L) kèm nồng độ Insulin ngoại sinh tăng vọt. Nạn nhân ngừng thở trong khung 00:20–00:24.",
              loc2: "Các mảnh móng tay nạn nhân rách toạc chỉ kẹt vụn da đệm mục của tường Phòng 04, không có tế bào da người lạ. Hạ đường huyết kịch phát gây rối loạn tâm thần và ảo giác thị giác dữ dội khiến nạn nhân tự cào tường trong cơn hoảng loạn rồi hôn mê.",
              loc3: "Thử nhanh cốc trà gừng còn thừa của Mai và dịch dạ dày nạn nhân: hoàn toàn là trà gừng đường thông thường, âm tính với thuốc an thần, ete hay độc chất đường uống. Riêng vùng da bụng phải nạn nhân có một nốt kim tiêm siêu nhỏ mới tinh còn rỉ giọt huyết thanh.",
              loc4: "Chiếc lọ dầu trừ tà trong túi vải Thư chỉ là tinh dầu tràm pha vỏ quế, hoàn toàn vô hại. Kiểm tra áo khoác và balo Tùng chỉ thấy pin dự phòng, cuộn băng cassette và dây nối micro.",
              loc5: "Quan sát hai bàn tay của 4 nghi phạm dưới ánh đèn pin: không ai có vết cào giằng co hay vết đỏ rộp bỏng lạnh; riêng đầu ngón trỏ phải của Bác sĩ Khánh còn dính một vệt keo dính mảnh kiểu băng keo y tế mới xé."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn & đối chiếu ngoại phạm",
            brief: "Khai thác lời khai từng mốc phút — cả 4 người đều có việc giấu kín trong đêm quay phim.",
            secret: "Cả Thư, Mai lẫn Tùng đều có hành tung đáng ngờ ở những khung giờ khác nhau — hãy kiểm tra xem ai nói dối về khoảng thời gian cầm hộp bút tiêm lúc 23:45.",
            clues: {
              loc1: "Bác sĩ Khánh khẳng định điềm tĩnh: 'Lúc 23:45 Triết đưa hộp bút tiêm nhờ kiểm tra, tôi chỉ mở nắp nhìn lướt khoảng 30 giây ngay trước mặt mọi người rồi trả lại nguyên vẹn. Từ lúc Triết vào phòng lúc 00:00 tôi đứng gần cửa phòng lưu trữ chứ không đi đâu xa.'",
              loc2: "Mai thú nhận mình đã nói dối lúc đầu khi bảo không rời bàn dựng: từ 00:08 đến 00:11 cô lẻn ra sau tủ đạo cụ rút thẻ nhớ máy quay phụ xóa đoạn clip cãi nhau với Triết. Cô nhớ rất rõ lúc 23:45, khi Triết quay lưng nghe điện thoại, Bác sĩ Khánh đã cầm riêng hộp bút tiêm đi hẳn ra góc khuất hành lang chừng 4 phút mới quay lại.",
              loc3: "Tùng thừa nhận chính anh đặt chiếc lọ ete khô cũ vào Phòng 04 để lên hình cho rợn người và đi xuống tầng 2 xem máy phát đang kêu gằn từ 00:24 đến 00:36. Anh cũng xác nhận lời Mai: lúc 23:47 anh thấy Bác sĩ Khánh lúi húi xé băng keo trong góc hành lang cạnh túi thuốc da.",
              loc4: "Thư ban đầu khai ngồi yên trước vòng phấn suốt đêm, nhưng khi bị gặn hỏi mới thừa nhận từ 00:18 đến 00:26 cô lẻn vào phòng lưu trữ tầng 3 tìm hồ sơ cũ của chị gái mình — nhưng cô thề chưa từng chạm tay vào hộp bút tiêm hay đồ uống của Triết.",
              loc5: "Nhắc đến lịch hẹn 09:00 sáng mai, cả 4 người đều biến sắc: Mai mếu máo sợ mất sạch sự nghiệp streamer; Tùng gằn giọng tức món nợ 1,5 tỷ; Thư siết chặt bàn tay khi nhắc chị gái nhưng lại khựng người ngỡ ngàng khi nghe nói nhà Triết mới đấu giá mua đất năm ngoái; riêng Bác sĩ Khánh siết chặt quai túi da, trầm giọng bảo không ai được phép đào bới danh dự người cha đã khuất của ông."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Nhật ký đồng hồ, cảm biến & thiết bị ghi hình",
            brief: "Đọc dữ liệu lạnh lùng từ đồng hồ sức khỏe, máy đo không khí, thẻ nhớ hành lang và điện thoại ngoại tuyến.",
            secret: "Thiết bị đo môi trường và đồng hồ sức khỏe sẽ khóa chặt mốc phút tử vong — hãy ghép nó với lời khai về khoảng thời gian trước 00:00.",
            clues: {
              loc1: "Đồng hồ sức khỏe trên tay Triết ghi nhận nhịp tim bình thường tới 00:13, đột ngột tăng vọt kèm rung lắc mạnh lúc 00:15, rồi tụt sâu về trạng thái hôn mê và ngừng tim hẳn vào đúng 00:22 — sớm hơn cú chớp đèn đỏ 00:30 đúng 8 phút.",
              loc2: "Nhật ký máy đo môi trường đặt trong Phòng 04 ghi nhận nhiệt độ duy trì ổn định 21°C, nồng độ O₂ suốt đêm giữ mức 20,8% và khí CO₂ dưới 0,06% — hoàn toàn không có sự tụt oxy hay sương lạnh nào vào khung 00:00–01:10.",
              loc3: "Đoạn âm thanh thu được từ micro gắn ngực của Triết trước khi bị tiếng băng cassette lấn át có tiếng 'tách' quen thuộc của bút tiêm tiểu đường vào đúng 00:05, kèm tiếng lẩm bẩm 'tiêm sớm một mũi cho đỡ chóng mặt'.",
              loc4: "Máy quay góc rộng gắn chân máy tại bàn dựng hành lang ghi rõ Tùng, Mai và Thư thay nhau đi lại quanh bàn dựng (Mai rời khung 00:08–00:11, Thư rời khung 00:18–00:26, Tùng xuống cầu thang lúc 00:24), trong khi góc đứng của Bác sĩ Khánh lúc 23:45–23:49 khuất sau cột tường cạnh túi thuốc da.",
              loc5: "Trên điện thoại Triết lưu sẵn 3 bản nháp gửi lúc 09:00 sáng mai khi có sóng: (1) Tập ảnh scan hồ sơ gốc 2006 về cố Viện trưởng kèm dòng nhắn gửi Khánh; (2) Đơn khởi kiện tranh chấp hợp đồng gửi Tùng; (3) Đoạn video nháp dùng ép Mai ký hợp đồng quảng cáo."
            }
          }
        }
      };
    }

    // =========================================================================
    // NHÁNH B: THƯ — DRY ICE CO2 — PATIENT ZERO SISTER
    // =========================================================================
    return {
      ...base,
      solution: { suspect: "Thu", method: "DryIceCO2", motive: "PatientZeroSister" },
      fullTruth: "<strong>Thư (Nhà ngoại cảm — em gái ruột Bệnh nhân số 0)</strong> là hung thủ — nhân lúc Khánh, Mai và Tùng cùng xuống tầng 2 sửa máy phát điện từ <strong>00:23–00:40</strong>, cô đóng nêm thép chèn cửa Phòng 04 rồi đổ sạch <strong>15kg băng khô CO₂</strong> từ thùng đạo cụ qua ống thông gió trần Phòng 03 lúc <strong>00:30</strong>, đẩy sạch oxy khiến Triết ngạt thở tử vong lúc <strong>00:34</strong> để <strong>trả thù cho chị gái từng bị gia đình Triết bưng bít cái chết thảm 20 năm trước</strong>.",
      deductionSteps: [
        "Chốt thủ pháp (Pháp y + Hiện trường): Đường huyết dịch kính mắt bình thường (6,1 mmol/L — loại Insulin), bút tiêm nguyên bản, trà gừng sạch, lọ ete khô bụi. Ngược lại, cổ chân và lưng áp sàn đá của tử thi có mảng bỏng lạnh (frostbite) đỏ phồng kèm chấm xuất huyết ngạt thiếu oxy; nạn nhân ngừng thở khung 00:32–00:36 (ngay SAU tiếng rít nắp ống gió & chớp đèn đỏ 00:30). Sàn Phòng 04 còn mảnh băng khô chưa tan hết, mép cửa sắt có vết cấn nêm thép và thùng 15kg băng khô ở Phòng 03 đã bị đổ trống sạch.",
        "Gỡ bẫy Bác sĩ Khánh (mồi nhiễu y khoa & mất cha): Bút tiêm đúng liều gốc không bị tráo; hồ sơ lưu trữ xác nhận cố Viện trưởng đã cố cứu Bệnh nhân số 0 và được minh oan từ lâu; Khánh chỉ lén vào phòng lưu trữ lúc 23:55 cất sổ cũ khỏi ống kính livestream, còn từ 00:23–00:40 ông ở tầng 2 sửa máy phát cùng Mai và Tùng.",
        "Gỡ bẫy Tùng & Mai (mồi nhiễu chủ đạo cụ & trà gừng): Cả Tùng (chủ thùng băng khô, giày cỡ 42) và Mai (đưa trà sạch, giày thể thao đế dày cỡ 37) đều có mặt tại phòng máy phát tầng 2 từ 00:23–00:40 cùng Khánh — có lời khai chéo và clip quay đèn flash điện thoại xác nhận; đôi giày của họ không khớp dấu bốt đế mỏng cỡ 36 trong Phòng 03.",
        "Bắt lỗi Thư bằng ghép chéo: Thư khai suốt 00:22–00:40 chỉ ngồi yên trước vòng phấn tụng chú ngoài hành lang — nhưng (1) Dấu bốt đế mỏng cỡ 36 cạnh thùng băng khô Phòng 03 khớp đúng đôi bốt cô đang đi; (2) Túi vải của Thư giấu đôi găng len ẩm lạnh bất thường và chiếc nêm thép dự phòng khớp vết cấn cửa sắt; (3) Đầu ngón trỏ và ngón cái tay phải Thư bị đỏ rộp bỏng lạnh mới tinh do bốc khối băng khô -78°C; (4) Trước giờ quay (23:50), cô từng hỏi kỹ Tùng tốc độ tràn khói của 15kg băng khô trong phòng kín.",
        "Chốt động cơ: Phòng lưu trữ tầng 3 có ảnh Bệnh nhân số 0 giống hệt Thư kèm biên bản công ty địa ốc nhà Triết 20 năm trước từng bưng bít vụ sập ống gió làm chị gái cô chết ngạt trong Phòng 04 để thâu tóm khu đất giá rẻ."
      ],
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm vật chứng & dấu vết",
          brief: "Đọc dấu vết vật lý tại Phòng 04, ống gió Phòng 03, chốt cửa sắt, túi đồ khách và tủ lưu trữ.",
          secret: "Bút tiêm của Triết và thùng băng khô của Tùng dễ kéo sự chú ý sang hai người đàn ông — hãy soi thật kỹ kích cỡ dấu giày quanh thùng băng khô và dấu vết dưới mép cửa sắt.",
          clues: {
            loc1: "Sàn đá và rãnh thoát nước Phòng 04 lạnh buốt khác thường, đọng lớp sương ẩm cùng vài hạt tinh thể băng khô trắng đục nhỏ bằng đầu ngón tay chưa kịp tan hết. Mép dưới bên ngoài cánh cửa sắt hằn vết cấn kim loại mới toanh như vừa bị đóng chặt một chiếc nêm thép. Lọ ete cổ cạnh chân xác khô kiệt bụi bám lâu năm.",
            loc2: "Thùng giữ nhiệt đạo cụ của Tùng ở Phòng 03 đã bị đổ trống sạch toàn bộ 15kg băng khô CO₂. Từ miệng thùng dẫn tới bệ kê dưới cửa gió trần thông sang Phòng 04 vương vãi tinh thể băng trắng và in rõ dấu giày bốt đế mỏng cỡ nhỏ (~36) dẫm lên lớp bụi vôi cũ.",
            loc3: "Hộp bút tiêm tiểu đường của Triết còn nguyên tem niêm phong của nhà thuốc, đúng chủng loại liều tiêu chuẩn (không có băng keo dán đè). Cốc trà gừng của Mai nguội sạch. Riêng trong túi vải tối màu của Thư giấu một đôi găng tay len dày ẩm lạnh khác thường và một chiếc nêm thép dẹt có vết trầy khớp mép cửa Phòng 04.",
            loc4: "Tại phòng máy phát điện tầng 2, bình xăng phụ bị nghẹt cặn dầu và vết cờ-lê vặn ốc còn mới tinh — chứng tỏ nhóm sửa máy đã phải mở nắp máy khá lâu. Bàn dựng tầng 3 không bị xáo trộn.",
            loc5: "Trong phòng lưu trữ tầng 3 có 4 tập hồ sơ: (1) Hồ sơ hành chính 20 năm trước ghi công ty địa ốc nhà Triết chi tiền bưng bít vụ sập ống gió khiến 'Bệnh nhân số 0' (kèm ảnh chân dung giống hệt Thư) chết ngạt trong Phòng 04 để mua rẻ khu đất; (2) Biên bản cũ đã minh oan cho cố Viện trưởng (cha Khánh); (3) Hợp đồng phạt 1,5 tỷ với Tùng; (4) Ảnh cắt từ video uy hiếp Mai."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất",
          brief: "Phân tích đường huyết dịch kính mắt, dấu hiệu ngạt khí CO₂, vết bỏng lạnh và khung giờ chết.",
          secret: "Đừng vội kết luận sốc Insulin chỉ vì nạn nhân bị tiểu đường — hãy đối chiếu đường huyết dịch kính mắt với vết thương trên da vùng tiếp xúc sàn đá.",
          clues: {
            loc1: "Xét nghiệm dịch kính nhãn cầu cho mức đường huyết hoàn toàn bình thường (6,1 mmol/L), bác bỏ giả thuyết sốc Insulin; phổi sạch hơi ete. Trái lại, môi và móng tay tím sẫm dữ dội, màng phổi có nhiều chấm xuất huyết ngạt cấp tính, đặc biệt da cổ chân và lưng áp sát sàn đá xuất hiện các mảng bỏng lạnh (frostbite) đỏ phồng. Nạn nhân ngừng thở khung 00:32–00:36.",
            loc2: "Khí CO₂ đặc nặng hơn không khí chìm sát sàn nhà, vừa gây bỏng lạnh vùng da tiếp xúc vừa kích hoạt cơn 'đói khí ngạt thở' cực độ — giải thích vì sao nạn nhân điên cuồng cào toạc cả 4 móng tay lên vách đệm tìm lối thoát trong vài phút cuối.",
            loc3: "Cốc trà gừng và dịch dạ dày nạn nhân hoàn toàn sạch, âm tính với thuốc an thần. Vùng da bụng Triết chỉ có vết kim cũ đã khép miệng từ liều buổi sáng, không có nốt tiêm mới lúc 00:05.",
            loc4: "Chiếc găng tay len ẩm trong túi vải Thư có lớp sợi phía trong mặt ngón bị đông cứng nhẹ do vừa tiếp xúc nguồn nhiệt âm sâu (khoảng -78°C của băng khô CO₂) trong vài phút liên tục.",
            loc5: "Quan sát nhanh 4 vị khách: Khánh đi giày da cỡ 41, Tùng đi giày cỡ 42, Mai đi giày thể thao đế dày cỡ 37 và tay cả ba sạch vết thương; riêng Thư đi đôi bốt đế mỏng cỡ 36, đầu ngón trỏ và ngón cái bàn tay phải có vết đỏ rộp bỏng lạnh mới tinh."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn & đối chiếu ngoại phạm",
          brief: "Đối chiếu từng mốc phút quanh sự cố máy phát tầng 2 (00:23–00:40) và phát hiện người ở lại tầng 3 một mình.",
          secret: "Cả Bác sĩ Khánh, Tùng lẫn Mai đều có việc giấu kín trước 00:20 — hãy tách bạch xem ai mới thực sự ở một mình trên tầng 3 vào đúng lúc nắp ống gió bật mở lúc 00:30.",
          clues: {
            loc1: "Bác sĩ Khánh ban đầu ngại thừa nhận việc mình lẻn vào phòng lưu trữ lúc 23:55 để cất quyển sổ cũ khỏi lọt vào ống kính livestream, nhưng ông khẳng định từ 00:23 đến 00:40 ông cùng Tùng và Mai xuống tận phòng máy phát tầng 2 sửa bình xăng nghẹt và cầu dao quá tải.",
            loc2: "Mai và Tùng xác nhận chéo hoàn toàn lời Khánh: khi đèn hành lang bắt đầu chập chờn lúc 00:22, cả ba rủ nhau đi xuống phòng máy tầng 2 và đứng sát nhau trong ánh đèn pin tới tận 00:40 mới lên lại tầng 3. Tùng còn sững sờ nhớ lại lúc 23:50 chính Thư hỏi rất kỹ anh: '15kg băng khô đổ vào phòng kín thì mất mấy phút đầy khói tới thắt lưng?'",
            loc3: "Thư bình thản khai rằng từ 00:22 đến 00:40 cô ở lại tầng 3 một mình, chỉ ngồi yên trước vòng phấn ngoài cửa Phòng 04 tụng chú trấn hồn chứ chưa hề bước chân vào Phòng 03 hay chạm vào thùng đạo cụ của Tùng.",
            loc4: "Khi bị hỏi về vết đỏ rộp ở đầu ngón tay phải và chiếc gấu áo choàng còn ẩm nước lạnh, Thư lập tức giấu tay vào tay áo, đổi giọng bảo mình bị bỏng do cầm cốc trà gừng quá nóng lúc 23:45 — nhưng Mai khẳng định Thư chưa từng chạm tay vào cốc trà đó.",
            loc5: "Khi đối chất động cơ: Khánh cho biết cha ông đã được minh oan từ nhiều năm trước nên ông không còn hận nhà Triết; Mai và Tùng vẫn gay gắt chuyện bị chèn ép; riêng Thư thoáng lạnh người, ánh mắt tối sầm khi nghe nhắc đến bức ảnh 'Bệnh nhân số 0' kẹt trong phòng lưu trữ tầng 3."
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Nhật ký cảm biến O₂/CO₂, đồng hồ & clip tầng 2",
          brief: "Đọc dữ liệu cảm biến không khí Phòng 04, đồng hồ sức khỏe nạn nhân và đoạn clip điện thoại dưới phòng máy.",
          secret: "Sự sụt giảm đột ngột của nhiệt độ và O₂ lúc 00:30 là mốc thời gian không thể cãi — hãy đối chiếu ngay với đoạn video ghi lại ai đang ở tầng 2.",
          clues: {
            loc1: "Đồng hồ sức khỏe trên tay Triết ghi nhận nhịp tim hoàn toàn ổn định tới 00:29, đột ngột tăng vọt lên 185 nhịp/phút kèm cử động vùng vẫy dữ dội lúc 00:31 và ngừng đập vĩnh viễn vào đúng 00:34 — ngay sau tiếng rít ống gió 00:30 đúng 4 phút.",
            loc2: "Nhật ký máy đo môi trường đặt trong Phòng 04 ghi lại cú rơi lạnh đột ngột vào lúc 00:30:15: nhiệt độ sát sàn lao thẳng từ 21°C xuống 4°C, nồng độ O₂ tụt từ 20,8% xuống còn 5,3% trong khi khí CO₂ vượt ngưỡng đo trên 18%.",
            loc3: "Đoạn video ngắn quay bằng đèn flash điện thoại của Mai (dùng làm tư liệu hậu trường) ghi rõ mặt Bác sĩ Khánh, Tùng và Mai đang loay hoay mở nắp bình xăng máy phát điện tầng 2 xuyên suốt từ 00:23 đến 00:40.",
            loc4: "Cảm biến chuyển động gắn cửa Phòng 03 (phục vụ kích đèn quay) bật sáng lúc 00:27 (có người đi vào mang vật nặng) và tắt lúc 00:32; cùng lúc đèn hành lang trước cửa Phòng 04 ghi nhận chuyển động lúc 00:26 (chặn cửa) và 00:35.",
            loc5: "Trên điện thoại Triết lưu bản ghi nhớ cũ về thương vụ mua khu bệnh viện, đính kèm thư điện tử của công ty cha anh cách đây 20 năm bàn chuyện chi tiền khép lại hồ sơ tai nạn sập ống gió Phòng 04 của 'Bệnh nhân số 0'."
          }
        }
      }
    };
  }
};
