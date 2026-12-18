window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case20"] = {
  id: "case20",
  order: 20,
  menuTitle: "Vụ 20: Xưởng Gốm Cổ & Bức Tượng Đất Nung Nhỏ Máu (Lò Rồng)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #20 • XƯỞNG GỐM CỔ TRĂM NĂM — PHÒNG NẶN TƯỢNG KÍN",
      title: "LÒ RỒNG BỐC CHÁY & BỨC TƯỢNG ĐẤT NUNG KHÓC MÁU",
      intro: "Xưởng gốm cổ trăm năm nằm sâu ven đồi vắng chìm trong sương mù đặc quánh, hắt lên ánh lửa đỏ rực ma quái từ miệng lò rồng đang nung mẻ gốm trấn trạch. Truyền thuyết vùng đồi truyền tai nhau rằng muốn nung ra nước 'men huyết đỏ' tuyệt thế, nghệ nhân xưa phải nhỏ máu người sống vào đất sét. Đúng 23:35, phá cửa phòng nặn tượng khóa kín sau vụ nổ lò rồng, cả xưởng rụng rời tay chân: giữa 7 bức tượng đất nung cao bằng người thật đang trợn mắt trơ trơ, nghệ nhân trưởng lão Vũ Đình Sơn (63 tuổi) nằm gục cứng đờ dưới chân bức tượng thứ 4 — và từ hai hốc mắt rỗng của bức tượng đất nung đó đang nhỏ tong tỏng từng giọt dịch đỏ quánh như khóc ra máu! Môi nạn nhân dính vệt bùn đất sét xám, bên cạnh là ấm trà thảo mộc cổ uống dở và chiếc lò sấy men mini vẫn đang tỏa nhiệt âm ấm.",
      timeline: [
        "20:30 — Cả 4 người (Hiếu, My, Trưởng, Lan) tập trung tại xưởng gốm chuẩn bị đốt mẻ 'men huyết đỏ' cuối cùng giao cho đơn đặt hàng 10 tỷ.",
        "21:30 — Học trò cả Hiếu cãi nhau kịch liệt với ông Sơn vì bị gạt tên khỏi danh sách truyền nhân sau 12 năm làm không công; thợ đốt lò Trưởng cũng bị ông Sơn mắng té tát chuyện hàng nhái.",
        "22:10 — Con gái nuôi My bưng ấm trà thảo mộc nóng vào phòng nặn tượng kín cho ông Sơn rồi đi ra; ông Sơn khép cửa làm lễ chấm mắt cho 7 bức tượng đất nung một mình.",
        "23:00 — Đúng 23:00, cửa lò nung rồng ngoài sân bất ngờ nổ 'ầm' một tiếng chấn động làm nứt vòm gạch, phun mưa tro đỏ rực trời và làm sập toàn bộ điện lưới xưởng gốm suốt 6 phút (23:00–23:06).",
        "23:35 — Sau khi dập lửa lò rồng mà gọi mãi không thấy ông Sơn ra kiểm tra, cả nhóm phá cửa phòng nặn tượng và phát hiện thi thể."
      ],
      suspects: [
        { id: "Hieu", name: "Hiếu (Học trò cả chuyên pha men gốm — 36 tuổi)", desc: "Nắm trọn kho hóa chất pha men cổ (chì oxit, oxit sắt đỏ, bột thạch tín trắng As₂O₃ khử bọt men). Vừa bị ông Sơn đuổi tay trắng sau 12 năm cống hiến và đang âm thầm điều tra cái chết bí ẩn năm xưa của cha mình (sư huynh cũ của ông Sơn)." },
        { id: "My", name: "My (Con gái nuôi kiêm quản lý trưng bày — 30 tuổi)", desc: "Chính tay bưng ấm trà thảo mộc nóng vào phòng lúc 22:10 và giữ chìa khóa tủ hóa chất rửa men. Đang bị ông Sơn giữ toàn bộ giấy tờ tùy thân ép gả cho con trai chủ nợ để gán khoản nợ 30 tỷ." },
        { id: "Truong", name: "Trưởng (Thợ cả đốt lò rồng — 52 tuổi)", desc: "Quản lý toàn bộ đường ống gió lò rồng, bình axit HCl tẩy cặn men và kho bột hóa chất tạo màu lưu huỳnh (Na₂S). Mới bị ông Sơn bắt quả tang nung bán gốm giả mạo con dấu trăm năm và dọa báo công an sáng mai." },
        { id: "Lan", name: "Lan (Bà thầy cúng kiêm nhà sưu tầm cổ vật — 46 tuổi)", desc: "Người chi 10 tỷ đặt nặn 7 bức tượng đất nung trấn yểm đêm nay và liên tục gieo lời nguyền 'bức tượng thứ 4 bị oan hồn sư huynh nhập sẽ tự khóc máu đòi mạng chủ lò vào đúng giờ nổ lò'." }
      ],
      methods: [
        { id: "H2SStatue", label: "Luồn ống rót axit HCl vào bột Natri Sulfua (Na₂S) giấu trong bụng bức tượng thứ 4 tạo khí độc H₂S làm liệt khứu giác và ngừng thở tức thì" },
        { id: "ArsenicGlaze", label: "Pha bột Thạch tín trắng (As₂O₃) khử bọt men gốm vào ấm trà thảo mộc gây ngộ độc trụy tim rồi dùng nút sáp tan làm tượng khóc máu" },
        { id: "ClayCurse", label: "Oan hồn sư huynh nhập vào bức tượng thứ 4 bóp nghẹt và nhét bùn đất sét vào miệng nạn nhân gây ngạt thở" }
      ],
      motives: [
        { id: "FakeKilnPrison", label: "Ngăn ông Sơn nộp bằng chứng vụ nung bán hàng giả mạo thương hiệu trăm năm để tống mình vào tù sáng mai" },
        { id: "MasterBetrayal", label: "Trả thù việc bị cướp công đuổi tay trắng sau 12 năm và phát hiện ông Sơn năm xưa giết cha mình chiếm bí kíp men huyết" },
        { id: "ForcedMarriage", label: "Thoát khỏi cuộc hôn nhân ép buộc gán nợ 30 tỷ hoặc cướp 7 bức tượng đất nung cùng sổ bí kíp men cổ" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng nặn tượng kín, bức tượng thứ 4 khóc máu & thi thể ông Sơn" },
        { id: "loc2", name: "2. Lò nung rồng ngoài sân, khe ống tường thông sang phòng tượng & kho axit của Trưởng" },
        { id: "loc3", name: "3. Xưởng pha men cổ của Hiếu, tủ bột Thạch tín & bàn pha trà của My" },
        { id: "loc4", name: "4. Phòng trưng bày cổ vật của My & chỗ nghỉ của bà thầy cúng Lan" },
        { id: "loc5", name: "5. Bàn thờ Tổ nghề gốm đặt rương đất nung bí kíp 'Men Huyết Đỏ'" }
      ],
      lock1Title: "Rương đất nung khóa sắt đựng sổ bí kíp 'Men Huyết Đỏ' (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ các thành viên (tránh nhầm với 7 bức tượng hay 10 tỷ):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2303",
        solution: { suspect: "Truong", method: "H2SStatue", motive: "FakeKilnPrison" },
        twistText: "Khi điều tra viên nhấc mũ đất trên đầu bức tượng thứ 4 đang nhỏ dịch đỏ ra soi đèn vào lòng bụng rỗng bên trong, một làn hơi hăng nồng khét lẹt còn vương sót lại bốc lên làm cay xè sống mũi! Nằm gọn dưới đáy lòng tượng là chiếc xô sứ còn cặn bọt vàng xám (phản ứng giữa Axit HCl và bột Natri Sulfua Na₂S!) nối với một đoạn ống nhựa trong suốt luồn xuyên khe lỗ thông hơi ra sát phòng lò rồng của Trưởng! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được rương đất nung bí kíp (mã ${code1})! Bên trong phơi bày 2 sự thật gây sốc: (1) Tập thư cũ xác nhận cha ruột học trò Hiếu năm xưa qua đời vì bệnh lao phổi chứ ông Sơn không hề sát hại (chỉ vì tính khí bảo thủ ông Sơn muốn thử thách Hiếu thêm trước khi giao xưởng!); (2) Ngược lại, kẹp dưới cuốn bí kíp là bộ chứng từ hóa đơn cùng mẫu dấu giả ông Sơn vừa thu thập xong để sáng mai khởi tố hình sự <strong>thợ cả đốt lò Trưởng</strong> về tội lén sản xuất và bán hơn 4 tỷ tiền gốm giả thương hiệu trăm năm! Kèm theo là <strong>máy ghi âm chống ẩm giấu dưới đế bức tượng thứ 4 khóa 4 số</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Sơn ngừng thở."</em>`,
        lock2Title: "Máy ghi âm dưới đế bức tượng thứ 4 (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc cửa lò rồng phát nổ sập điện (23:00) và kết quả pháp y:",
        lock2Unlocked: "Giải mã máy ghi âm (23:03)! Đúng 23:00 tiếng cửa lò rồng ngoài sân nổ 'ầm' vang trời làm sập điện, ngay lập tức từ trong bụng bức tượng thứ 4 vang lên tiếng chất lỏng rót 'xèo xèo' sôi sục cực mạnh qua ống nhựa dẫn xuyên tường! Chỉ 40 giây sau, vang lên tiếng ông Sơn ho sặc sụa ngã đập mặt xuống bàn đất sét: <em>'Mùi... trứng thối... sao đột nhiên mất hẳn mùi rồi... mắt cay xè... không nhấc tay lên nổi...'</em> — tiếng đổ gục tắt thở hoàn toàn lúc 23:03! Bên kia khe lỗ thông hơi tường phòng lò vọng sang tiếng <strong>Trưởng</strong> gằn lạnh: <em>'Mày định đẩy tao vào tù vì mấy cái bình gốm nhái hả? Hít sạch khí lưu huỳnh trong bụng con tượng mày yêu quý đi!'</em>",
        fullTruth: "<strong>Trưởng (Thợ cả đốt lò rồng)</strong> là hung thủ. Bị ông Sơn nắm trọn chứng cứ vụ nung bán gốm giả thương hiệu trăm năm chuẩn bị báo công an sáng mai, Trưởng tận dụng ngay hóa chất sẵn trong xưởng gốm để dàn dựng màn 'bức tượng khóc máu đòi mạng'. Hồi chiều hắn lén đặt sẵn một xô <strong>bột Natri Sulfua (Na₂S)</strong> (hòa chút men oxit sắt đỏ tạo nước nhỏ giọt khi sủi bọt!) vào lòng rỗng bức tượng đất nung thứ 4 rồi luồn ống nhựa mảnh qua khe thông hơi tường nối sang phòng đốt lò. Đúng 23:00, Trưởng cố tình đóng nghẹt ống khói gây nổ nhỏ cửa lò rồng làm sập điện hút hết sự chú ý của cả xưởng, rồi tranh thủ 3 phút chạy ngược vào phòng lò mở van rót <strong>axit HCl tẩy men</strong> chạy theo ống vào bụng tượng thứ 4! Phản ứng tức thì giải phóng luồng <strong>khí kịch độc Hydro Sulfua (H₂S > 800 ppm)</strong> làm tê liệt khứu giác ông Sơn chỉ sau vài giây và gây gục ngừng hô hấp thần kinh vào đúng <strong>23:03</strong> (3 phút SAU tiếng nổ lò!), đồng thời hơi khí H₂S đặc làm <strong>chiếc nhẫn bạc trên tay ông Sơn hóa đen kịt</strong>!",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm phòng tượng, bức tượng thứ 4 & lò rồng",
            brief: "Bạn phụ trách kiểm tra hốc bụng bức tượng thứ 4, khe tường lò rồng, ấm trà và kho pha men.",
            secret: "Ấm trà thảo mộc My bưng vào và tủ Thạch tín trắng của Hiếu cực kỳ dễ dẫn sai hướng — hãy kiểm tra chiếc nhẫn bạc trên tay xác và bên trong bụng rỗng bức tượng thứ 4!",
            clues: {
              loc1: "Phát hiện kinh điển: Chiếc NHẪN BẠC cổ ông Sơn luôn đeo trên ngón áp út và chiếc khóa đồng thắt lưng bất ngờ bị XỈN ĐEN KỊT thành lớp cặn sunfua đen bóng dù chiều nay còn sáng loáng! Trong hốc bụng rỗng bức tượng đất nung thứ 4 đặt một chiếc xô sứ sủi bọt cặn vàng xám có ống nhựa luồn xuyên qua khe tường sang phòng lò rồng (dịch đỏ nhỏ từ hốc mắt tượng chỉ là bọt men sắt đỏ trào lên khi phản ứng sôi mạnh!). Khắc dưới chân bàn thờ Tổ nghề gốm: '2 số đầu rương bí kíp là 2 số cuối năm mở lò rồng cổ đầu tiên của xưởng: " + p12 + "' (tránh nhầm 7 bức tượng hay 10 tỷ).",
              loc2: "Tại phòng lò rồng liền kề vách tường phòng tượng (nơi chỉ Trưởng vận hành): đầu ống nhựa nối thẳng vào một chiếc phễu treo và can axit 'Hydrochloric Acid (HCl)' vừa vơi mất gần 2 lít! Trên kệ kho đốt lò, bao bột hóa chất 'Sodium Sulfide (Na₂S)' bị khoét rách vừa múc đi một xô đầy!",
              loc3: "Tủ hóa chất pha men cổ của Hiếu khóa kín nguyên vẹn, lọ bột Thạch tín trắng (As₂O₃) còn nguyên tem niêm phong phủ bụi dày không hề bị đụng tới!",
              loc4: "Chiếc cửa lò rồng phát nổ lúc 23:00 thực chất bị ai đó cố tình nhét một bó giẻ ướt trộn dầu nặng vào họng gió tạo tiếng nổ áp suất giả đánh lạc hướng chứ không hỏng kết cấu lò!",
              loc5: "Bà thầy cúng Lan chỉ là kẻ mê tín thích hù dọa để ép giảm giá 10 tỷ tiền tượng chứ không biết chút gì về hóa chất công nghiệp."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt ngộ độc khí H₂S, ngộ độc Thạch tín trắng (As₂O₃) hay ngạt bùn đất và tính giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Màu sắc máu phổi và phản ứng hóa đen trên chiếc nhẫn bạc của tử thi là chữ ký hóa học không thể chối cãi của một loại khí độc cực mạnh!",
            clues: {
              loc1: "Kết luận chấn động giới pháp y: Mẫu máu phổi và nội tạng ông Sơn chuyển sang SẮC XANH LỤC SẪM BẤT THƯỜNG (Sulfhemoglobin!), kèm theo lớp màng bạc trên chiếc nhẫn đeo tay bị ăn mòn chuyển thành Bạc Sulfua (Ag₂S) đen kịt — bằng chứng khoa học 100% của TỬ VONG DO NGỘ ĐỘC KHÍ HYDRO SULFUA (H₂S) NỒNG ĐỘ CAO (gây tê liệt khứu giác tức thì và ngừng trung khu hô hấp trong vòng 2–3 phút)! Miệng nạn nhân chỉ dính vệt bùn đất sét do ngã úp mặt xuống bàn nặn tượng chứ đường thở KHÔNG bị nhét bùn! Dựa vào thân nhiệt, nạn nhân đã ngừng thở SAU tiếng nổ lò rồng (23:00) đúng 3 phút!",
              loc2: "Xét nghiệm nhanh ấm trà thảo mộc uống dở và dịch dạ dày ông Sơn: 100% là trà thảo mộc sạch, KHÔNG có mùi tỏi hắc và HOÀN TOÀN ÂM TÍNH với Thạch tín trắng (As₂O₃) hay mọi chất độc đường uống!",
              loc3: "Giác mạc mắt nạn nhân bị kích ứng đỏ rát (đặc trưng khi tiếp xúc khí H₂S đậm đặc). Khắc mờ dưới đáy chiếc bình trà thảo mộc cổ đặt trên bàn: 'Chữ số thứ 3 rương bí kíp là " + p3 + "'.",
              loc4: "Giấy thử chì axetat phết qua tay áo bảo hộ và cổ tay thợ cả Trưởng lập tức chuyển màu đen sẫm — khẳng định tiếp xúc trực tiếp với nguồn bột Na₂S và khí H₂S mới tinh!",
              loc5: "Đôi bàn tay của Hiếu, My và bà Lan hoàn toàn sạch, không dính axit hay hợp chất lưu huỳnh."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai trong 6 phút mất điện (23:00–23:06) và vạch trần kế hoạch tạo nổ lò giả.",
            secret: "Hiếu vừa cãi nhau lớn lúc 21:30 còn My bưng trà vào lúc 22:10 — hãy kiểm tra xem AI đã tách đoàn chạy vòng ra sau phòng lò rồng ngay lúc nổ 23:00!",
            clues: {
              loc1: "Học trò Hiếu, con gái nuôi My và bà thầy cúng Lan có chứng cứ ngoại phạm vững chắc bảo vệ lẫn nhau: từ 22:30 đến 23:15 cả ba ngồi chung ngay tại sảnh phòng trưng bày kiểm kê hợp đồng 7 bức tượng — đúng lúc lò rồng nổ lúc 23:00 cả ba cùng chạy ra sân giữa trước mặt bác bảo vệ cổng chứ không ai bước vào phòng đốt lò!",
              loc2: "Kẻ duy nhất đứng một mình ngay sát khu lò rồng từ 22:45 đến 23:06 chính là thợ cả Trưởng! Hắn khai lúc 23:00 mình đang múc nước dập tro trước miệng lò — nhưng cậu phụ lò trực ca tối xác nhận từ 22:58 đến 23:05 Trưởng KHÔNG hề đứng trước miệng lò mà chui tọt vào gian kho axit áp sát vách tường phòng nặn tượng!",
              loc3: "My thừa nhận đúng là cô rất sợ bị ép cưới gán nợ 30 tỷ nên định đêm nay thu dọn hành lý bỏ trốn chứ tuyệt đối không đầu độc cha nuôi — và cô xác nhận chiều nay thấy Trưởng lén khiêng một cái xô nặng màu đen vào phòng nặn tượng lúc ông Sơn đi vắng!",
              loc4: "Bác thợ gốm lão thành sống đầu đồi nhớ rõ: 'Chữ số cuối mật mã rương bí kíp là số lần lửa lò rồng này từng bị tắt suốt trăm năm lịch sử xưởng — đúng " + p4 + " lần'. Ngoài ra Hiếu khẳng định chỉ có Trưởng mới biết rõ kích thước khe lỗ thông hơi giữa phòng lò và phòng tượng!",
              loc5: "Khi bị đặt chiếc nhẫn bạc đen kịt và can axit HCl trước mặt, gương mặt rám nắng của Trưởng tối sầm lại: 'Ba mươi năm tôi hít khói lò cho lão giàu nứt đố đổ vách, giờ bán mấy cái bình nhái kiếm chút tiền dưỡng già lão đòi tống tôi đi tù! Đêm nay cho lão nếm thử mùi lưu huỳnh lò gốm!'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Đồng hồ sức khỏe, camera sân trưng bày & lịch sử số",
            brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, camera sảnh trưng bày và cảm biến nhiệt lò rồng.",
            secret: "Biểu đồ nhịp tim ngừng đập lúc 23:03 (ngay sau tiếng nổ lò 23:00 đúng 3 phút!) khớp tuyệt đối với khoảng thời gian Trưởng chui vào kho axit!",
            clues: {
              loc1: "Đồng hồ thông minh trên tay ông Sơn ghi nhận nhịp tim bình thường suốt từ 22:10 đến 23:00:45, sau đó bất ngờ tụt thẳng trạng thái bất tỉnh co giật lúc 23:01 và tim ngừng đập vĩnh viễn vào đúng 23:03 (SAU tiếng nổ cửa lò rồng 23:00 đúng 3 phút!).",
              loc2: "Camera hồng ngoại tại phòng trưng bày xác nhận Hiếu, My và bà Lan ngồi chung một bàn từ 22:30 đến 23:00 rồi cùng chạy ra giữa sân trước mặt bảo vệ tới tận 23:15 — cả ba hoàn toàn ngoại phạm!",
              loc3: "Camera góc sân sau lò rồng ghi rõ hình ảnh thợ cả Trưởng nhét bó giẻ vào họng gió lò lúc 22:56 rồi lẻn thẳng vào gian kho axit áp sát tường phòng tượng từ 22:59 đến 23:04!",
              loc4: "Lịch sử tìm kiếm bị xóa trên điện thoại Trưởng 4 ngày trước: 'trộn axit HCl với Na₂S tạo khí H₂S trong phòng kín bao nhiêu phút gây chết' và 'khí H₂S có làm liệt khứu giác ngay không'.",
              loc5: "Ghi chú trong điện thoại ông Sơn nêu quy tắc mở rương bí kíp: '2 số cuối năm mở lò rồng cổ đầu tiên + số khắc dưới đáy bình trà cổ + số lần lửa lò rồng từng tắt suốt trăm năm qua'."
            }
          }
        }
      };
    }

    // NHÁNH B: HIẾU (HỌC TRÒ CẢ PHA MEN) — BỘT THẠCH TÍN TRẮNG (As₂O₃) PHA TRÀ THẢO MỘC + NÚT SÁP TAN TẠO TƯỢNG KHÓC MÁU
    return {
      ...base,
      code1,
      code2: "2248",
      solution: { suspect: "Hieu", method: "ArsenicGlaze", motive: "MasterBetrayal" },
      twistText: "Khi kỹ thuật viên soi kỹ hai hốc mắt rỗng của bức tượng đất nung thứ 4 đang nhỏ dịch đỏ, họ phát hiện một chiếc phễu đất nhỏ gắn ngay sau hốc mắt bị nút lại bằng MẨU SÁP ONG NÓNG CHẢY — sức nóng từ chiếc lò sấy men mini đặt sát chân tượng đã làm nút sáp tan đúng lúc khiến nước men oxit sắt đỏ tự động nhỏ xuống như khóc máu! Đồng thời quanh cổ áo ông Sơn vương vết dịch nôn đỏ thẫm thoang thoảng MÙI TỎI HẮC cực kỳ lạ lùng! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được rương đất nung bí kíp (mã ${code1})! Bên trong đảo lộn toàn bộ oán thù: (1) Đơn tố cáo gốm giả thực ra chỉ là vụ nhầm xưởng khác chứ Trưởng hoàn toàn trong sạch; (2) Ngược lại, giấu sâu dưới đáy rương là trang nhật ký phai mực từ 18 năm trước vạch trần chính ông Sơn đã đầu độc chết người sư huynh đồng môn — chính là CHA RUỘT của <strong>học trò cả Hiếu</strong> — để độc chiếm xưởng gốm cổ và cuốn bí kíp 'Men Huyết Đỏ', rồi suốt 12 năm qua lợi dụng Hiếu làm không công trước khi đuổi đi tay trắng! Kèm theo là <strong>máy ghi âm chống ẩm giấu dưới đế bức tượng thứ 4 khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Sơn ngừng thở."</em>`,
      lock2Title: "Máy ghi âm dưới đế bức tượng thứ 4 (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc cửa lò rồng phát nổ sập điện (23:00) và kết quả pháp y:",
      lock2Unlocked: "Giải mã máy ghi âm (22:48)! Lúc 22:14 vang lên tiếng ông Sơn rót uống liền hai chén lớn từ ấm trà thảo mộc nóng. Tới 22:32 bắt đầu vang lên tiếng quặn bụng rên rỉ kinh hoàng kèm tiếng nôn tháo dữ dội: <em>'Ruột gan... như bị lửa đốt rách... cổ họng cháy khô... vị kim loại tanh mùi tỏi... thằng Hiếu...'</em> — rồi tiếng vật vã đổ gục úp mặt vào bàn đất sét tắt thở hoàn toàn lúc 22:48 (mười hai phút trước cả tiếng nổ lò rồng lúc 23:00)! Trước đó lúc 21:58 máy còn thu được giọng <strong>Hiếu</strong> thì thầm lạnh buốt khi đặt nút sáp sau mắt bức tượng thứ 4: <em>'Mười tám năm trước ông hạ độc cha tôi cướp bí kíp... đêm nay bức tượng này sẽ khóc máu tiễn ông đi bằng chính bột men cổ!'</em>",
      fullTruth: "<strong>Hiếu (Học trò cả pha men gốm)</strong> là hung thủ. Sau 12 năm bị lợi dụng rồi đuổi tay trắng, lại tình cờ đọc được bằng chứng ông Sơn chính là kẻ năm xưa hạ độc giết cha mình cướp bí kíp 'Men Huyết Đỏ', Hiếu quyết định trả nợ máu bằng chính độc chất quen thuộc của nghề làm gốm. Lợi dụng kho nguyên liệu pha men cổ, lúc 22:05 khi My vừa pha ấm trà thảo mộc đặt trên khay rồi quay đi lấy chén, Hiếu lẻn đổ 400mg <strong>bột Thạch tín trắng tinh khiết (As₂O₃ — hóa chất khử bọt men gốm không mùi không vị)</strong> vào ấm trà! Đồng thời trước đó hắn đã đặt sẵn phễu đựng nước men đỏ chặn bằng <strong>nút sáp ong</strong> sau hốc mắt bức tượng thứ 4 và bật nhẹ lò sấy men mini bên cạnh để nút sáp tự tan chảy tạo cảnh tượng khóc máu ma quái. Ông Sơn uống trà lúc 22:14, bị xuất huyết tiêu hóa dữ dội và trụy tim tử vong lúc <strong>22:48</strong> (12 phút TRƯỚC khi lò rồng tình cờ quá nhiệt nổ gạch lúc 23:00!).",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm phòng tượng, bức tượng thứ 4 & xưởng men",
          brief: "Bạn phụ trách kiểm tra hốc bụng bức tượng thứ 4, nhẫn bạc nạn nhân, tủ bột Thạch tín và khu lò rồng.",
          secret: "Tiếng nổ lò rồng lúc 23:00 và khe ống tường sát phòng Trưởng rất dễ đánh lừa sang án khí độc lò nung — hãy kiểm tra ngay lòng bụng bức tượng thứ 4 và tủ pha men của Hiếu!",
          clues: {
            loc1: "Phát hiện lật kèo: Chiếc NHẪN BẠC cổ trên tay ông Sơn và khóa đồng thắt lưng vẫn SÁNG BÓNG HOÀN TOÀN (không hề bị hóa đen do khí lưu huỳnh!). Trong bụng bức tượng thứ 4 khô sạch không có xô hóa chất hay ống nhựa thông tường nào — chỉ có một chiếc phễu đất chứa nước men oxit sắt đỏ gắn nút sáp ong vừa tan chảy sau hai hốc mắt tạo cảnh 'khóc máu'! Khắc dưới chân bàn thờ Tổ nghề gốm: '2 số đầu rương bí kíp là 2 số cuối năm mở lò rồng cổ đầu tiên của xưởng: " + p12 + "' (tránh nhầm 7 bức tượng hay 10 tỷ).",
            loc2: "Kiểm tra phòng lò rồng và kho của Trưởng: can axit HCl và bao bột Na₂S còn nguyên bụi niêm phong chưa khui! Vụ nổ nhỏ ở cửa lò lúc 23:00 là do gạch vòm cũ bị ẩm mưa gây nứt áp suất tự nhiên!",
            loc3: "Phát hiện chí mạng trong xưởng pha men cổ của Hiếu: hũ sứ đựng bột khử bọt men trắng mịn 'Arsenic Trioxide (As₂O₃ — Thạch tín trắng)' vừa bị mở nắp và vương vãi vài hạt bột trắng cạnh bàn pha trà của My! Dưới gầm tủ của Hiếu giấu mẩu sáp ong thừa giống hệt mẩu sáp tan trong hốc mắt bức tượng thứ 4!",
            loc4: "Trong phòng trưng bày của My hoàn toàn không có chất độc hay sáp ong; cô chỉ xếp sẵn chiếc ba lô quần áo định sáng mai bỏ trốn khỏi cuộc hôn nhân ép buộc.",
            loc5: "Dưới đáy ấm trà thảo mộc cổ trong phòng nặn tượng còn đọng một lớp cặn tinh thể trắng nặng không tan hết dưới nhiệt độ nguội."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt ngộ độc Thạch tín trắng (As₂O₃), khí H₂S hay ngạt bùn và tính chính xác giờ chết.",
          secret: "CẢNH BÁO PHÁP Y: Hãy ngửi kỹ hơi dịch dạ dày, kiểm tra sắc máu phổi và làm thử nghiệm dây đồng Reinsch với cặn ấm trà — Thạch tín trắng luôn để lại dấu ấn kinh điển!",
          clues: {
            loc1: "Kết luận đanh thép: Phổi và máu nạn nhân hoàn toàn bình thường (KHÔNG có sắc xanh lục Sulfhemoglobin của khí H₂S, đường thở không có bùn nhét!). Trái lại, khoang miệng và dịch nôn đỏ sẫm trên áo nạn nhân bốc lên MÙI TỎI HẮC ĐẶC TRƯNG, niêm mạc dạ dày xung huyết đỏ rực như nhung kèm dấu hiệu mất nước trụy tim cấp tính — dấu ấn pháp y 100% của NGỘ ĐỘC THẠCH TÍN TRẮNG CẤP TÍNH (As₂O₃)! Dựa vào thân nhiệt, nạn nhân đã ngừng tim TRƯỚC tiếng nổ lò rồng (23:00) đúng 12 phút!",
            loc2: "Thử nghiệm nhanh (phản ứng Reinsch với lá đồng nóng) trên cặn ấm trà thảo mộc và dịch dạ dày ông Sơn: bề mặt lá đồng lập tức phủ lớp xám đen ánh thép — DƯƠNG TÍNH CỰC MẠNH với hàm lượng tử thần Thạch tín trắng (As₂O₃, khoảng 400mg)!",
            loc3: "Vệt bùn xám dính quanh môi chỉ do nạn nhân quằn quại đau bụng ngã úp mặt xuống bàn đất sét. Khắc mờ dưới đáy chiếc bình trà thảo mộc cổ đặt trên bàn: 'Chữ số thứ 3 rương bí kíp là " + p3 + "'.",
            loc4: "Kiểm tra nhanh móng tay và cổ tay 4 nghi phạm: Trưởng, My và Lan sạch hoàn toàn; riêng kẽ móng tay phải của học trò Hiếu bám bột tinh thể trắng dương tính với Asen (As₂O₃) và vết sáp ong vàng!",
            loc5: "Nạn nhân không hề có vết thương do giằng co tay đôi."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai quanh mốc 22:05 và bóc tách mối thù 18 năm bị chôn vùi dưới lớp men cổ.",
          secret: "Con gái nuôi My là người trực tiếp bưng ấm trà lúc 22:10 còn thợ đốt lò Trưởng đứng sát lò nổ lúc 23:00 — hãy hỏi thật kỹ My xem cô rời mắt khỏi ấm trà lúc nào!",
          clues: {
            loc1: "Thợ đốt lò Trưởng, con gái nuôi My và bà thầy cúng Lan có chứng cứ ngoại phạm vững chắc quanh phòng tượng sau 22:15: Trưởng đứng trông lửa trước miệng lò rồng cùng 2 cậu phụ lò suốt từ 22:00 đến 23:20 (hai cậu phụ lò xác nhận Trưởng không rời mặt lò nửa bước!), còn My và bà Lan ngồi đối chiếu đơn hàng trong phòng trưng bày từ 22:15 đến 23:10!",
            loc2: "My run rẩy kể lại chi tiết lật kèo: lúc 22:03 cô pha xong ấm trà thảo mộc đặt ngay mép bàn gần xưởng pha men rồi quay vào trong tìm hộp chén đúng 4 phút — lúc quay ra cô thấy học trò cả Hiếu đang đứng sát ấm trà với chiếc nắp ấm hơi xê dịch, anh ta vội bảo chỉ 'ngửi thử mùi trà' rồi bỏ đi!",
            loc3: "Lời khai của học trò cả Hiếu lập tức sụp đổ: anh ta khẳng định sau khi cãi nhau lúc 21:30 đã về thẳng phòng ngủ khóa cửa không hề quay lại phòng tượng hay bàn pha trà! Thế nhưng chính bà thầy cúng Lan xác nhận lúc 21:56 cô nhìn thấy Hiếu cầm một chiếc phễu nhỏ dính men đỏ và lò sấy mini đi vào phòng nặn tượng chỉnh lại bức tượng thứ 4!",
            loc4: "Bác thợ gốm lão thành sống đầu đồi nhớ rõ: 'Chữ số cuối mật mã rương bí kíp là số lần lửa lò rồng này từng bị tắt suốt trăm năm lịch sử xưởng — đúng " + p4 + " lần'. Ngoài ra bác cũng thì thầm cho biết cha ruột Hiếu chính là vị sư huynh tài hoa năm xưa chết đột ngột đầy uẩn khúc ngay trước khi ông Sơn lên làm chủ xưởng!",
            loc5: "Khi bị đặt mẩu sáp ong thừa và hũ bột Thạch tín trước mặt, ánh mắt uất hận của Hiếu lóe lên rợn người: 'Mười hai năm tôi còng lưng pha men cho kẻ giết cha mình! Lão dùng độc cướp lò của cha tôi thì đêm nay lão phải uống cạn bột men của xưởng này mà đi theo ông ấy!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Đồng hồ sức khỏe, camera bàn trà & lịch sử tìm kiếm",
          brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, camera sảnh xưởng men và dữ liệu điện thoại.",
          secret: "Mốc tử vong 22:48 (12 phút TRƯỚC tiếng nổ lò rồng 23:00!) chứng minh vụ nổ lò hoàn toàn chỉ là trùng hợp và hung khí đã đi vào cơ thể qua ấm trà lúc 22:14!",
          clues: {
            loc1: "Đồng hồ thông minh trên tay ông Sơn ghi nhận nhịp tim bắt đầu tăng loạn dữ dội kèm run giật từ 22:32 rồi tụt thẳng ngừng đập vĩnh viễn vào đúng 22:48 (TRƯỚC tiếng nổ cửa lò rồng 23:00 đúng 12 phút!).",
            loc2: "Camera hồng ngoại góc hành lang xưởng pha men quay rõ vào lúc 22:05 (khi My vừa quay lưng đi lấy chén), học trò cả Hiếu bước nhanh tới mở nắp ấm trà thảo mộc đổ gói bột trắng vào khuấy nhẹ rồi rút đi trong đúng 15 giây!",
            loc3: "Camera khu miệng lò rồng xác nhận Trưởng đứng cùng 2 cậu phụ lò suốt từ 22:00 đến 23:20 — hoàn toàn ngoại phạm! Camera phòng trưng bày cũng ghi hình My và bà Lan ngồi liên tục từ 22:15 đến 23:10!",
            loc4: "Lịch sử tìm kiếm bị xóa trên điện thoại Hiếu 3 ngày trước: 'liều lượng bột thạch tín trắng As₂O₃ pha trà nóng gây trụy tim dưới 40 phút' và 'nhiệt độ chảy của sáp ong gần lò sấy gốm mini'.",
            loc5: "Ghi chú trong điện thoại ông Sơn nêu quy tắc mở rương bí kíp: '2 số cuối năm mở lò rồng cổ đầu tiên + số khắc dưới đáy bình trà cổ + số lần lửa lò rồng từng tắt suốt trăm năm qua'."
          }
        }
      }
    };
  }
};
