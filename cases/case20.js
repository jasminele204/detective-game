window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case20"] = {
  id: "case20",
  order: 20,
  noLocks: true,
  formatVersion: "v1",
  menuTitle: "Vụ 20: Xưởng Gốm Cổ & Bức Tượng Đất Nung Nhỏ Máu (Format v1)",
  build: function(variant, _legacyCode) {
    const base = {
      noLocks: true,
      tag: "HỒ SƠ #20 • XƯỞNG GỐM CỔ LÒ RỒNG • FORMAT V1",
      title: "LÒ RỒNG BỐC CHÁY & BỨC TƯỢNG ĐẤT NUNG KHÓC MÁU",
      intro: "Xưởng gốm cổ trăm năm ven đồi chìm trong sương mù đặc quánh, hắt lên ánh lửa đỏ rực từ miệng lò rồng đang nung mẻ gốm trấn trạch cuối cùng. Sương đồi làm mất sóng di động, nhưng đồng hồ cá nhân và cảm biến khu xưởng vẫn chạy bình thường. Đúng 23:35, sau vụ nổ nhỏ ở cửa lò rồng làm sập điện toàn xưởng, cả nhóm phá chốt phòng nặn tượng khóa kín thì sững sờ: giữa 7 bức tượng đất nung cao bằng người thật, nghệ nhân trưởng lão Vũ Đình Sơn (63 tuổi) gục chết dưới chân bức tượng thứ 4 — từ hai hốc mắt rỗng của bức tượng đang nhỏ tong tỏng từng giọt dịch đỏ quánh như khóc máu! Môi nạn nhân quệt vệt bùn đất sét xám, trên bàn là ấm trà thảo mộc cổ uống dở và chiếc lò sấy men mini vẫn tỏa hơi âm ấm.",
      timeline: [
        "20:30 — Cả 4 người (Hiếu, My, Trưởng, Lan) tập trung tại xưởng gốm chuẩn bị đốt mẻ 'men huyết đỏ' giao cho đơn hàng 10 tỷ.",
        "21:30 — Học trò cả Hiếu cãi nhau gay gắt với ông Sơn vì bị gạt tên truyền nhân sau 12 năm; thợ cả Trưởng cũng bị ông Sơn mắng lớn tiếng chuyện gốm giả mạo con dấu.",
        "22:10 — Con gái nuôi My bưng ấm trà thảo mộc nóng vào phòng nặn tượng kín cho ông Sơn rồi đi ra; ông Sơn khép chốt cửa làm lễ chấm mắt cho 7 bức tượng một mình.",
        "23:00 — Cửa lò nung rồng ngoài sân bất ngờ nổ 'ầm' một tiếng làm nứt vòm gạch, phun tro đỏ và làm sập toàn bộ điện lưới xưởng suốt 6 phút (23:00–23:06).",
        "23:35 — Dập xong lửa lò mà gọi mãi không thấy ông Sơn ra kiểm tra, cả nhóm phá cửa phòng nặn tượng và phát hiện thi thể."
      ],
      suspects: [
        {
          id: "Hieu",
          name: "Hiếu (Học trò cả chuyên pha men gốm)",
          desc: "Nắm trọn kho hóa chất pha men cổ (chì oxit, oxit sắt đỏ, bột thạch tín trắng As₂O₃ khử bọt men). Vừa bị gạt tên truyền nhân sau 12 năm và đang âm thầm điều tra cái chết 18 năm trước của cha mình (sư huynh cũ của ông Sơn)."
        },
        {
          id: "My",
          name: "My (Con gái nuôi kiêm quản lý trưng bày)",
          desc: "Chính tay pha và bưng ấm trà thảo mộc nóng vào phòng lúc 22:10, giữ chìa khóa tủ rửa men. Đang bị ông Sơn giữ toàn bộ giấy tờ tùy thân ép gả cho con trai chủ nợ để gán khoản nợ 30 tỷ."
        },
        {
          id: "Truong",
          name: "Trưởng (Thợ cả đốt lò rồng)",
          desc: "Quản lý toàn bộ ống gió lò rồng, can axit HCl tẩy cặn men và kho bột lưu huỳnh (Na₂S). Bị ông Sơn nghi nung bán gốm giả mạo con dấu trăm năm và dọa báo công an vào sáng mai."
        },
        {
          id: "Lan",
          name: "Lan (Nhà sưu tầm cổ vật kiêm thầy cúng)",
          desc: "Người chi 10 tỷ đặt nặn 7 bức tượng trấn yểm đêm nay, liên tục gieo lời nguyền 'bức tượng thứ 4 bị oan hồn sư huynh nhập sẽ khóc máu đòi mạng chủ lò đúng giờ nổ lò' để gây sức ép thương lượng."
        }
      ],
      methods: [
        { id: "H2SStatue", label: "Luồn ống rót axit HCl vào bột Natri Sulfua (Na₂S) giấu trong bụng rỗng bức tượng thứ 4 tạo khí độc H₂S làm liệt khứu giác và ngừng thở cấp" },
        { id: "ArsenicGlaze", label: "Pha bột Thạch tín trắng (As₂O₃) khử bọt men gốm vào ấm trà thảo mộc gây ngộ độc trụy tim rồi đặt nút sáp tan làm tượng nhỏ dịch đỏ" },
        { id: "ClaySuffocation", label: "Lợi dụng nạn nhân choáng thuốc rồi ép bùn đất sét chặn đường thở gây ngạt cơ học trong phòng kín" }
      ],
      motives: [
        { id: "FakeKilnPrison", label: "Ngăn ông Sơn nộp chứng cứ vụ nung bán gốm giả thương hiệu trăm năm để khởi tố hình sự vào sáng mai" },
        { id: "MasterBetrayal", label: "Trả thù việc bị cướp công đuổi tay trắng sau 12 năm và phát hiện ông Sơn năm xưa sát hại cha mình chiếm bí kíp men huyết" },
        { id: "ForcedMarriage", label: "Thoát khỏi cuộc hôn nhân ép buộc gán nợ 30 tỷ hoặc ép hạ giá đơn hàng 10 tỷ bức tượng cổ" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng nặn tượng kín, bức tượng thứ 4 khóc máu & quanh thi thể" },
        { id: "loc2", name: "2. Lò nung rồng ngoài sân, khe vách thông phòng tượng & kho axit" },
        { id: "loc3", name: "3. Xưởng pha men cổ của Hiếu, tủ Thạch tín & bàn pha trà của My" },
        { id: "loc4", name: "4. Phòng trưng bày cổ vật của My & chỗ nghỉ của bà Lan" },
        { id: "loc5", name: "5. Văn phòng xưởng, bàn thờ Tổ nghề gốm & hồ sơ tranh chấp" }
      ]
    };

    // =========================================================================
    // NHÁNH A: TRƯỞNG — H2S STATUE — FAKE KILN PRISON
    // =========================================================================
    if (variant === "A") {
      return {
        ...base,
        solution: { suspect: "Truong", method: "H2SStatue", motive: "FakeKilnPrison" },
        fullTruth: "<strong>Trưởng (Thợ cả đốt lò rồng)</strong> là hung thủ — chiều nay hắn giấu sẵn xô <strong>bột Natri Sulfua (Na₂S)</strong> hòa chút men oxit sắt đỏ trong lòng rỗng bức tượng thứ 4 nối ống nhựa xuyên khe tường sang kho axit, rồi cố tình nhét giẻ tạo nổ giả cửa lò lúc <strong>23:00</strong> làm sập điện để chui vào kho rót <strong>axit HCl</strong> giải phóng <strong>khí kịch độc H₂S</strong> khiến ông Sơn ngừng thở lúc <strong>23:03</strong>, nhằm <strong>chặn bộ chứng cứ khởi tố vụ nung bán hơn 4 tỷ tiền gốm giả sáng mai</strong>.",
        deductionSteps: [
          "Chốt thủ pháp (Pháp y + Hiện trường): Chiếc nhẫn bạc cổ trên tay ông Sơn và khóa đồng thắt lưng bất ngờ xỉn đen kịt thành Bạc Sulfua (Ag₂S), máu phổi chuyển sắc xanh lục sẫm (Sulfhemoglobin), giác mạc kích ứng đỏ rát — chữ ký hóa học tuyệt đối của ngộ độc khí Hydro Sulfua (H₂S) nồng độ cao, ngừng thở khung 23:02–23:05 (ngay SAU tiếng nổ lò 23:00). Miệng chỉ quệt bùn do ngã úp xuống bàn đất sét (khí quản sạch bùn); ấm trà và dạ dày sạch hoàn toàn. Trong bụng rỗng tượng thứ 4 có xô sứ sủi cặn vàng xám lẫn men sắt đỏ (trào lên hốc mắt tạo cảnh 'khóc máu') nối ống nhựa xuyên khe tường sang phòng lò.",
          "Gỡ bẫy Hiếu (mồi nhiễu mất cha & hóa chất men): Tủ pha men khóa kín, hũ Thạch tín trắng còn nguyên tem niêm phong phủ bụi; tập thư cũ trong văn phòng xác nhận cha Hiếu năm xưa qua đời vì bệnh lao phổi (không phải bị sát hại). Việc Hiếu lén rời phòng trưng bày 5 phút lúc 22:20 chỉ để đọc trộm hồ sơ cũ; từ 22:30–23:15 anh có mặt cùng My và bà Lan.",
          "Gỡ bẫy My & Bà Lan: Ấm trà My bưng vào sạch 100% (cô chỉ giấu sẵn balo định bỏ trốn sáng mai); bà Lan chỉ chụp trộm ảnh mẫu để mặc cả giá 10 tỷ; cả ba (Hiếu, My, Lan) ngồi chung tại phòng trưng bày từ 22:30–23:00 rồi cùng chạy ra sân giữa trước mặt bảo vệ lúc lò nổ.",
          "Bắt lỗi Trưởng bằng ghép chéo: Đầu ống nhựa xuyên tường nối thẳng tới phễu treo và can axit HCl vơi gần 2 lít trong kho đốt lò của Trưởng, bên cạnh bao bột Na₂S mới bị khoét rách; họng gió lò rồng có bó giẻ ướt trộn dầu cố tình tạo nổ áp suất giả lúc 23:00. Trưởng khai đúng 23:00 đang múc nước dập tro trước miệng lò — nhưng cậu phụ lò xác nhận từ 22:58–23:05 hắn chui tọt vào gian kho axit sát vách phòng tượng; chiều nay My thấy hắn khiêng xô đen nặng vào phòng tượng; giấy thử chì axetat phết qua tay áo bảo hộ và cổ tay Trưởng chuyển đen sẫm ngay lập tức.",
          "Chốt động cơ: Văn phòng xưởng đặt 4 tập hồ sơ tranh chấp — riêng phong bì đóng sẵn gửi công an sáng mai chứa đầy đủ hóa đơn và mẫu con dấu giả vạch trần Trưởng lén sản xuất hơn 4 tỷ tiền gốm nhái thương hiệu trăm năm."
        ],
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm vật chứng & dấu vết",
            brief: "Đọc dấu vết tại phòng tượng, hốc bụng tượng thứ 4, lò rồng, xưởng pha men và văn phòng.",
            secret: "Ấm trà My bưng vào và tủ Thạch tín trắng của Hiếu rất dễ kéo hướng điều tra — hãy soi kỹ lòng bụng bức tượng thứ 4 và chiếc nhẫn bạc trên tay nạn nhân.",
            clues: {
              loc1: "Chiếc nhẫn bạc cổ ông Sơn luôn đeo trên ngón áp út và khóa đồng thắt lưng bất ngờ bị xỉn đen kịt như phủ lớp muội kim loại dù chiều nay còn sáng loáng. Nhấc mũ đất trên đầu bức tượng thứ 4 soi vào bụng rỗng: bên dưới đặt một chiếc xô sứ còn cặn bọt vàng xám lẫn men sắt đỏ (trào lên hốc mắt tạo vệt nhỏ giọt) nối đoạn ống nhựa trong suốt luồn xuyên khe lỗ thông hơi tường sang khu lò rồng.",
              loc2: "Tại gian kho đốt lò liền kề vách tường phòng tượng: đầu ống nhựa từ khe tường nối thẳng vào một chiếc phễu treo bên cạnh can 'Hydrochloric Acid (HCl)' vừa vơi gần 2 lít và bao bột 'Sodium Sulfide (Na₂S)' bị khoét rách mới múc. Trong họng gió cửa lò rồng (nơi phát nổ lúc 23:00) còn kẹt bó giẻ ướt trộn dầu nặng cố tình nhét vào tạo tiếng nổ áp suất giả.",
              loc3: "Tủ hóa chất pha men cổ của Hiếu khóa kín nguyên vẹn; lọ bột Thạch tín trắng (As₂O₃) bên trong còn nguyên tem niêm phong phủ lớp bụi mỏng chưa hề bị xê dịch. Bàn pha trà của My sạch gọn, không có bột lạ rơi vãi.",
              loc4: "Dưới quầy phòng trưng bày của My giấu sẵn một chiếc ba lô nhét đầy quần áo và giấy tờ tùy thân chuẩn bị bỏ trốn. Trong túi xách bà Lan có vài tấm ảnh chụp trộm vết rạn men cũ của xưởng để ép giá.",
              loc5: "Trên bàn văn phòng đặt 4 hồ sơ: (1) Phong bì niêm phong ghi gửi công an '08:00 sáng mai' chứa hóa đơn và mẫu con dấu giả vạch trần Trưởng nung bán hơn 4 tỷ tiền gốm nhái; (2) Tập thư cũ xác nhận cha ruột Hiếu năm xưa qua đời vì bệnh lao phổi; (3) Hợp đồng gán nợ 30 tỷ liên quan tới My; (4) Hợp đồng đơn hàng 10 tỷ của bà Lan."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất",
            brief: "Phân biệt ngộ độc khí H₂S, ngộ độc Thạch tín trắng (As₂O₃) hay ngạt bùn đất và ước tính giờ chết.",
            secret: "Sắc máu phổi cùng phản ứng hóa đen trên chiếc nhẫn bạc của tử thi là dấu ấn hóa học không thể nhầm lẫn — hãy đối chiếu ngay với kết quả xét nghiệm ấm trà.",
            clues: {
              loc1: "Mẫu máu phổi và nội tạng nạn nhân chuyển sang sắc xanh lục sẫm bất thường (Sulfhemoglobin), giác mạc mắt kích ứng đỏ rát, còn lớp bạc trên nhẫn đeo tay bị ăn mòn tạo màng Bạc Sulfua (Ag₂S) đen kịt — bằng chứng đặc hiệu của ngộ độc khí Hydro Sulfua (H₂S) nồng độ cao làm liệt khứu giác và ngừng hô hấp thần kinh. Nạn nhân ngừng thở trong khung 23:02–23:05.",
              loc2: "Vệt bùn đất sét xám quanh môi nạn nhân chỉ là vết quệt ngoài da do ngã úp mặt xuống bàn nặn tượng; khoang miệng và khí quản hoàn toàn sạch bùn, bác bỏ giả thuyết ngạt cơ học.",
              loc3: "Xét nghiệm nhanh ấm trà thảo mộc uống dở và dịch dạ dày ông Sơn: 100% là nước trà sạch, không có mùi tỏi hắc và âm tính hoàn toàn với Thạch tín trắng (As₂O₃) hay độc tố đường uống.",
              loc4: "Thử nhanh bằng giấy tẩm chì axetat phết qua cổ tay áo bảo hộ và kẽ tay của thợ cả Trưởng: giấy lập tức chuyển màu đen sẫm, khẳng định mới tiếp xúc trực tiếp với nguồn bột Na₂S và khí H₂S.",
              loc5: "Kiểm tra nhanh bàn tay của Hiếu, My và bà Lan: cả ba đều sạch hoàn toàn, không dính vết axit, tinh thể Asen hay hợp chất lưu huỳnh."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn & đối chiếu ngoại phạm",
            brief: "Đối chiếu lời khai trong 6 phút sập điện (23:00–23:06) và kiểm chứng từng bí mật riêng của 4 vị khách.",
            secret: "Hiếu có trận cãi nhau nảy lửa lúc 21:30 còn My bưng trà lúc 22:10 — hãy kiểm tra xem ai đã biến mất khỏi vị trí trực ngay đúng phút cửa lò rồng phát nổ 23:00.",
            clues: {
              loc1: "Hiếu ban đầu giấu chuyện mình rời phòng trưng bày 5 phút lúc 22:20 để lén vào văn phòng đọc tập thư cũ về cha mình, nhưng từ 22:30 đến 23:15 anh ngồi chung với My và bà Lan ngay tại sảnh trưng bày đối chiếu danh sách tượng; đúng lúc lò nổ 23:00 cả ba cùng chạy ra sân giữa trước mặt bác bảo vệ cổng.",
              loc2: "Trưởng khẳng định chắc nịch từ 22:45 đến 23:06 mình đứng ngay trước miệng lò rồng múc nước dập tro khi lò nổ. Tuy nhiên cậu phụ lò trực ca tối xác nhận từ 22:58 đến 23:05 Trưởng không hề đứng trước miệng lò mà đi thẳng vào gian kho axit áp sát vách tường phòng nặn tượng.",
              loc3: "My thừa nhận đã xếp sẵn hành lý định sáng mai bỏ trốn khỏi cuộc hôn nhân ép buộc chứ không hề bỏ thuốc vào ấm trà. Cô cũng nhớ rất rõ hồi 16:30 chiều nay, khi ông Sơn ra ngoài đón bà Lan, cô thấy Trưởng lén khiêng một chiếc xô đen khá nặng đi vào phòng nặn tượng.",
              loc4: "Bà Lan phân bua rằng lời nguyền 'tượng thứ 4 khóc máu' chỉ là chiêu gây sức ép để giảm giá đơn hàng 10 tỷ, còn việc chụp trộm vết rạn men là để mặc cả — bà không biết chút gì về hóa chất lò nung. Hiếu cũng xác nhận chỉ có Trưởng mới nắm rõ kích thước khe thông hơi cũ giữa kho lò và phòng tượng.",
              loc5: "Khi đối chiếu phản ứng trước hồ sơ: Hiếu thở phào lẫn bần thần khi biết cha mình mất vì lao phổi chứ không bị hạ độc; My chỉ lo tìm cách rời xưởng; riêng Trưởng mặt tối sầm, bàn tay siết chặt khi nghe nhắc tới phong bì chứa mẫu con dấu giả chuẩn bị nộp công an sáng mai."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Đồng hồ sức khỏe, camera sân xưởng & cảm biến lò",
            brief: "Đọc dữ liệu lạnh lùng từ đồng hồ thông minh nạn nhân, camera sảnh và cảm biến khu lò rồng.",
            secret: "Nhịp tim nạn nhân ngừng đập sau tiếng nổ cửa lò đúng 3 phút — hãy ghép mốc 23:00–23:04 với vị trí của từng người trong xưởng.",
            clues: {
              loc1: "Đồng hồ thông minh trên tay ông Sơn ghi nhận nhịp tim hoàn toàn bình thường suốt từ 22:10 đến 23:00:45, sau đó tụt đột ngột trạng thái co giật ngất lịm lúc 23:01 và ngừng đập vĩnh viễn vào đúng 23:03 — ngay sau tiếng nổ cửa lò 23:00 đúng 3 phút.",
              loc2: "Cảm biến áp suất họng gió lò rồng ghi nhận luồng khí thoát bị bít nghẽn đột ngột từ 22:56 (tạo tích áp dẫn tới tiếng nổ cửa lò lúc 23:00); cùng lúc cảm biến cửa gian kho axit sát tường phòng tượng bật mở lúc 22:59 và đóng lại lúc 23:04.",
              loc3: "Camera góc hành lang phòng trưng bày ghi rõ Hiếu (quay lại sau 5 phút vắng mặt lúc 22:25), My và bà Lan ngồi chung một bàn liên tục từ 22:30 đến 23:00, rồi cả ba cùng chạy thẳng ra giữa sân trước mặt bảo vệ tới tận 23:15.",
              loc4: "Nhật ký khóa cửa điện tử tủ pha men cổ của Hiếu hiển thị lần mở gần nhất là 17:15 chiều nay, không có bất kỳ thao tác mở khóa nào vào buổi tối.",
              loc5: "Trên điện thoại ông Sơn lưu sẵn bản nháp đơn tố giác đính kèm bảng kê 4,2 tỷ tiền gốm giả mạo con dấu xưởng cổ, đặt lịch nhắc gọi trực ban công an vào đúng 08:00 sáng mai."
            }
          }
        }
      };
    }

    // =========================================================================
    // NHÁNH B: HIẾU — ARSENIC GLAZE — MASTER BETRAYAL
    // =========================================================================
    return {
      ...base,
      solution: { suspect: "Hieu", method: "ArsenicGlaze", motive: "MasterBetrayal" },
      fullTruth: "<strong>Hiếu (Học trò cả pha men gốm)</strong> là hung thủ — biết ông Sơn chính là kẻ 18 năm trước hạ độc cha mình chiếm xưởng và vừa gạt tên mình khỏi quyền truyền nhân, lúc <strong>21:56</strong> anh đặt sẵn phễu men đỏ chặn bằng <strong>nút sáp ong</strong> sau hốc mắt tượng thứ 4 gần lò sấy mini, rồi lúc <strong>22:05</strong> nhân lúc My quay đi lấy chén liền pha 400mg <strong>bột Thạch tín trắng (As₂O₃)</strong> vào ấm trà thảo mộc, khiến ông Sơn trụy tim tử vong lúc <strong>22:48</strong> (12 phút trước vụ nổ lò rồng tự nhiên).",
      deductionSteps: [
        "Chốt thủ pháp (Pháp y + Hiện trường): Chiếc nhẫn bạc cổ trên tay ông Sơn vẫn sáng bóng nguyên vẹn, máu phổi bình thường (không có Sulfhemoglobin), bụng tượng thứ 4 khô sạch không có xô hóa chất hay ống nhựa, can HCl & bao Na₂S của Trưởng còn nguyên bụi niêm phong; vụ nổ gạch lò 23:00 chỉ do gạch vòm ẩm mưa nứt tự nhiên. Ngược lại, dịch nôn đỏ sẫm trên cổ áo bốc mùi tỏi hắc, niêm mạc dạ dày xung huyết đỏ rực và phản ứng lá đồng Reinsch trên cặn tinh thể trắng đáy ấm trà dương tính cực mạnh với Thạch tín trắng (As₂O₃); sau hai hốc mắt tượng thứ 4 gắn phễu men sắt đỏ chặn nút sáp ong tan chảy nhờ lò sấy men mini. Nạn nhân ngừng tim khung 22:46–22:50 (trước tiếng nổ lò 23:00 hơn 10 phút).",
        "Gỡ bẫy Trưởng (mồi nhiễu nổ lò & hóa chất lò): Trưởng đứng trực trước miệng lò rồng cùng 2 cậu phụ lò suốt từ 22:00 đến 23:20 (hai phụ lò và camera khu lò xác nhận); hồ sơ kiểm định mới cũng xác nhận vụ gốm giả là do xưởng khác mạo danh chứ Trưởng trong sạch.",
        "Gỡ bẫy My & Bà Lan (mồi nhiễu người bưng trà & lời nguyền): Tuy My là người pha và bưng ấm trà lúc 22:10, nhưng từ 22:03–22:07 cô quay vào kho lấy hộp chén, và tay cô hoàn toàn sạch Asen lẫn sáp ong; từ 22:15–23:10 My và bà Lan ngồi đối chiếu đơn hàng cùng nhau trong phòng trưng bày.",
        "Bắt lỗi Hiếu bằng ghép chéo: Hiếu khẳng định sau trận cãi nhau 21:30 đã về thẳng phòng ngủ khóa cửa không bước chân ra ngoài — nhưng (1) Hũ sứ 'Arsenic Trioxide (As₂O₃)' trong xưởng pha men bị mở nắp vương hạt tinh thể trắng gần bàn trà, dưới gầm tủ Hiếu giấu mẩu sáp ong thừa trùng khớp nút sáp tan sau hốc mắt tượng; (2) Kẽ móng tay phải Hiếu bám tinh thể trắng dương tính Asen và vệt sáp ong vàng; (3) Bà Lan thấy Hiếu cầm phễu dính men đỏ đi vào phòng tượng lúc 21:56, còn My bắt gặp Hiếu đứng sát ấm trà mới pha với nắp ấm xê dịch lúc 22:06 (khớp đúng cảm biến hành lang xưởng men bật lúc 21:56 và 22:05).",
        "Chốt động cơ: Trang nhật ký 18 năm trước giấu trong văn phòng vạch trần chính ông Sơn đã đầu độc cha ruột Hiếu (vị sư huynh đồng môn năm xưa) để chiếm xưởng gốm và bí kíp 'Men Huyết Đỏ', cộng thêm danh sách loại tên Hiếu sau 12 năm cống hiến."
      ],
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm vật chứng & dấu vết",
          brief: "Đọc dấu vết tại phòng tượng, hốc mắt tượng thứ 4, khu lò rồng, xưởng pha men và văn phòng.",
          secret: "Tiếng nổ lò rồng lúc 23:00 và bàn tay bưng ấm trà của My là hai cái bẫy lớn — hãy kiểm tra trực tiếp lòng bức tượng thứ 4, đáy ấm trà và tủ pha men cổ.",
          clues: {
            loc1: "Chiếc nhẫn bạc cổ trên tay ông Sơn và khóa đồng thắt lưng vẫn sáng bóng hoàn toàn, không bị hóa đen. Bụng rỗng bức tượng thứ 4 khô sạch, không có xô hóa chất hay ống nhựa xuyên tường nào; nhưng soi sát sau hai hốc mắt tượng lại lộ ra chiếc phễu đất nhỏ đựng nước men sắt đỏ gắn một mẩu nút sáp ong vừa tan chảy nhờ sức nóng của chiếc lò sấy men mini đặt ngay sát chân tượng. Dưới đáy ấm trà cổ còn đọng lớp cặn tinh thể trắng nặng.",
            loc2: "Kho đốt lò của Trưởng nguyên vẹn: can axit HCl và bao bột Na₂S vẫn phủ lớp bụi cũ chưa khui. Kiểm tra họng gió lò rồng không có giẻ nhét — vết nứt cửa lò lúc 23:00 là do vòm gạch cổ bị thấm ẩm mưa gây nổ áp suất tự nhiên.",
            loc3: "Trong xưởng pha men cổ của Hiếu, hũ sứ đựng bột khử bọt men trắng mịn 'Arsenic Trioxide (As₂O₃ — Thạch tín trắng)' vừa bị mở nắp và vương vài hạt tinh thể trắng cách khay pha trà của My chưa đầy một mét. Kẹp sâu dưới gầm tủ đồ của Hiếu là một mẩu sáp ong vàng cắt dở giống hệt nút sáp tan sau hốc mắt bức tượng thứ 4.",
            loc4: "Phòng trưng bày của My không có sáp ong hay chất độc; dưới quầy cô chỉ cất sẵn chiếc ba lô quần áo định sáng mai bỏ trốn. Túi bà Lan chỉ có máy ảnh cũ và bản hợp đồng đơn hàng 10 tỷ.",
            loc5: "Trong ngăn khóa văn phòng xếp 4 hồ sơ: (1) Trang nhật ký 18 năm trước vạch trần ông Sơn từng đầu độc sư huynh đồng môn (cha ruột Hiếu) để chiếm xưởng & bí kíp 'Men Huyết Đỏ', kèm tờ danh sách gạch tên Hiếu khỏi quyền truyền nhân; (2) Kết quả kiểm định mới chứng minh vụ gốm giả là do xưởng khác làm, Trưởng vô can; (3) Hợp đồng gán nợ 30 tỷ với My; (4) Đơn đặt hàng 10 tỷ của bà Lan."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất",
          brief: "Phân biệt ngộ độc Thạch tín trắng (As₂O₃), khí H₂S hay ngạt bùn đất và tính khung giờ tử vong.",
          secret: "CẢNH BÁO PHÁP Y: Hãy chú ý mùi dịch dạ dày, sắc máu phổi và phản ứng dây đồng Reinsch trên cặn ấm trà — Thạch tín trắng để lại dấu vết rất rõ so với khí độc lò nung.",
          clues: {
            loc1: "Phổi và máu nạn nhân có sắc đỏ bình thường (không có màu xanh lục Sulfhemoglobin của khí H₂S, khí quản sạch bùn). Trái lại, khoang miệng và vệt dịch nôn đỏ sẫm trên cổ áo bốc lên mùi tỏi hắc đặc trưng, niêm mạc dạ dày xung huyết đỏ rực kèm dấu hiệu mất nước trụy tim cấp tính — dấu ấn điển hình của ngộ độc Thạch tín trắng cấp tính (As₂O₃). Nạn nhân ngừng tim trong khung 22:46–22:50.",
            loc2: "Thử nghiệm Reinsch với lá đồng nóng trên cặn tinh thể trắng dưới đáy ấm trà thảo mộc và dịch dạ dày ông Sơn: bề mặt lá đồng lập tức phủ lớp xám đen ánh thép, dương tính cực mạnh với hàm lượng tử thần Asen (As₂O₃, khoảng 400mg).",
            loc3: "Vệt bùn xám quanh môi nạn nhân chỉ do cơn đau bụng dữ dội khiến ông ngã úp mặt xuống bàn đất sét; không có dấu hiệu bị khống chế hay giằng co tay đôi.",
            loc4: "Mẩu sáp ong vàng thu dưới gầm tủ xưởng pha men có nhiệt độ nóng chảy (~62°C) và thành phần tạp chất trùng khớp hoàn toàn lớp sáp vừa chảy phía sau hai hốc mắt bức tượng thứ 4.",
            loc5: "Kiểm tra nhanh bàn tay 4 nghi phạm: Trưởng, My và bà Lan sạch hoàn toàn không dính Asen hay sáp ong; riêng kẽ móng tay phải của học trò Hiếu bám tinh thể bột trắng dương tính với Asen (As₂O₃) và một vệt sáp ong vàng."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn & đối chiếu ngoại phạm",
          brief: "Đối chiếu từng mốc phút quanh bàn pha trà lúc 22:05 và kiểm chứng lời khai sau trận cãi nhau 21:30.",
          secret: "My là người bưng ấm trà vào phòng lúc 22:10 nên dễ bị đổ tội nhất — hãy hỏi kỹ cô rời mắt khỏi ấm trà đúng phút nào và ai đã nói dối rằng mình khóa cửa ngủ sớm.",
          clues: {
            loc1: "Trưởng đứng trông lửa trước miệng lò rồng cùng 2 cậu phụ lò suốt từ 22:00 đến 23:20 (hai phụ lò xác nhận Trưởng không rời mặt lò nửa bước). Trong khi đó, My và bà Lan ngồi đối chiếu hóa đơn 7 bức tượng tại phòng trưng bày liên tục từ 22:15 đến 23:10.",
            loc2: "My run rẩy kể lại chi tiết then chốt: lúc 22:03 cô pha xong ấm trà thảo mộc đặt ngay mép bàn sát xưởng pha men rồi quay vào kho trong tìm hộp chén đúng 4 phút; lúc bước ra (22:07) cô bắt gặp Hiếu đang đứng sát ấm trà với nắp ấm hơi xê dịch, anh ta vội bảo chỉ 'ngửi thử mùi thảo mộc' rồi đi nhanh về khu nhà ở.",
            loc3: "Khi đối chất, Hiếu khẳng định chắc nịch sau trận cãi nhau lúc 21:30 anh đã về thẳng phòng ngủ khóa cửa nằm im tới lúc nghe tiếng nổ lò 23:00 mới chạy ra, tuyệt đối không hề quay lại phòng nặn tượng hay chạm gần bàn pha trà.",
            loc4: "Lời khai của Hiếu lập tức mâu thuẫn nặng với bà Lan: bà xác nhận lúc 21:56 khi đi ngang sân trong, bà thấy rõ Hiếu cầm một chiếc phễu đất dính men đỏ và chiếc lò sấy men mini bước vào phòng nặn tượng chỉnh sửa quanh bức tượng thứ 4 (trước lúc ông Sơn vào phòng làm lễ).",
            loc5: "Nhắc đến mối quan hệ cũ trong xưởng: bác thợ già ngoài cổng kể cha ruột Hiếu từng là vị sư huynh tài hoa chết đột ngột đầy uẩn khúc 18 năm trước ngay trước khi ông Sơn lên làm chủ xưởng; khi nghe nhắc trang nhật ký 18 năm trước và tờ danh sách gạt tên truyền nhân, ánh mắt Hiếu tối sầm và im lặng hoàn toàn."
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Đồng hồ sức khỏe, cảm biến cửa & camera khu lò",
          brief: "Đọc dữ liệu lạnh lùng từ đồng hồ thông minh nạn nhân, cảm biến hành lang xưởng men và camera ngoài sân.",
          secret: "Mốc tử vong 22:48 (trước tiếng nổ lò rồng 23:00 đúng 12 phút) chứng minh vụ nổ lò chỉ là trùng hợp — hãy khóa chặt khung giờ 21:55–22:10.",
          clues: {
            loc1: "Đồng hồ thông minh trên tay ông Sơn ghi nhận nhịp tim bắt đầu tăng loạn dữ dội kèm co giật từ 22:32 rồi tụt thẳng ngừng đập vĩnh viễn vào đúng 22:48 — sớm hơn tiếng nổ cửa lò rồng lúc 23:00 đúng 12 phút.",
            loc2: "Camera khu miệng lò rồng ngoài sân ghi hình Trưởng đứng cùng 2 cậu phụ lò chụm củi suốt từ 22:00 đến 23:20. Camera phòng trưng bày cũng ghi rõ My và bà Lan ngồi liên tục từ 22:15 đến 23:10.",
            loc3: "Cảm biến chuyển động hành lang nối khu nhà ở tới xưởng pha men (nơi chỉ đặt phòng ở của Hiếu và tủ nguyên liệu) bật sáng vào đúng hai mốc: 21:55 (đi hướng phòng nặn tượng) và 22:05 (dừng gần bàn pha trà 25 giây rồi quay lại khu nhà ở).",
            loc4: "Nhật ký khóa điện tử tủ hóa chất pha men cổ của Hiếu ghi nhận 1 lần mở bằng mã riêng của anh vào đúng 22:01 tối nay — hoàn toàn bác bỏ lời khai khóa cửa phòng ngủ từ 21:30.",
            loc5: "Ảnh chụp trên điện thoại Hiếu lưu 2 tuần trước cho thấy anh đã lén chụp lại trang nhật ký phai mực từ 18 năm trước ghi cảnh sư huynh cũ trúng độc tử vong tại xưởng, cùng bản nháp danh sách truyền nhân đã gạch tên anh."
          }
        }
      }
    };
  }
};
