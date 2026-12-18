window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case07"] = {
  id: "case07",
  order: 7,
  menuTitle: "Vụ 07: Buồng Lạnh Nhà Xác Tư Nhân (Mất điện nửa đêm)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #07 • TRUNG TÂM GIÁM ĐỊNH & LƯU TRỮ TƯ NHÂN AN LẠC",
      title: "BUỒNG LẠNH -20°C ĐÊM MẤT ĐIỆN",
      intro: "Trung tâm giám định ADN và bảo quản thi thể tư nhân An Lạc nằm heo hút ven đô, lạnh lẽo và nồng mùi thuốc sát trùng. Đúng 01:00 rạng sáng, khi nhân viên trực phá chốt bên ngoài buồng đông sâu số 3 (-20°C), Tiến sĩ pháp y Vũ Khang (52 tuổi) đã nằm cứng đờ như tượng đá trên sàn thép đầy sương giá, lông mi phủ trắng băng tuyết. Trên mu bàn tay trái ông vẫn còn dán miếng băng cố định kim luồn truyền dịch đạm (ông tự truyền lúc tối vì làm việc 18 tiếng kiệt sức), cạnh đế giày là một ống nghiệm đựng mẫu máu vỡ vụn.",
      timeline: [
        "22:15 — Tiến sĩ Khang hoàn tất hai bản giám định tuyệt mật (vụ ADN thừa kế nghìn tỷ và vụ tai nạn giao thông nghiêm trọng) rồi khóa kết quả gốc vào két phòng riêng; cả 4 người (Quân, Tuyết, Bảo, Thảo) đều đang có mặt tại trung tâm.",
        "22:45 — Tiến sĩ Khang tự rút dây bình truyền dịch đạm trên mu bàn tay trái (chỉ giữ lại kim luồn cố định để truyền tiếp sau) và dặn lễ tân Thảo rằng ông sẽ sang khu buồng lạnh cất mẫu mô.",
        "23:40 — Cầu dao tổng khu hành lang lạnh đột ngột sập ngắt, đèn đỏ khẩn cấp chớp tắt khiến hệ thống lưu nhật ký mã cửa điện tử bị treo trắng suốt 8 phút (23:40–23:48).",
        "00:15 — Chuông báo biến động nhiệt độ buồng đông số 3 vang lên ngắn ngủi tại quầy lễ tân nhưng bị Thảo tắt ngắt từ xa vì tưởng lỗi sau sự cố mất điện.",
        "01:00 — Thấy xe riêng của ông Khang vẫn đậu ngoài sân, mọi người đi kiểm tra và phát hiện buồng đông số 3 bị cài chặt chốt ngoài cùng thi thể bên trong."
      ],
      suspects: [
        { id: "Quan", name: "Quân (Luật sư đại diện gia tộc đại gia)", desc: "Tìm gặp ông Khang tối nay để ngã giá 5 tỷ đòi hủy mẫu ADN chứng minh đứa con ngoài giá thú nhưng bị từ chối thẳng thừng. Rời phòng ông Khang với vẻ mặt đằng đằng sát khí lúc 22:40." },
        { id: "Tuyet", name: "Tuyết (Kỹ thuật viên nhà xác & buồng lạnh)", desc: "Người am hiểu nhất toàn bộ cơ chế khóa an toàn buồng đông -20°C và quy trình tiêm bảo quản. Em trai ruột cô đang đối mặt án tù 15 năm vì bản giám định nồng độ cồn bất lợi mà ông Khang sắp gửi tòa sáng mai." },
        { id: "Bao", name: "Bảo (Trợ lý phòng xét nghiệm ADN)", desc: "Từng bị ông Khang nắm thóp việc nhận hối lộ sửa kết quả xét nghiệm năm ngoái và dọa nộp công an. Trực ngay phòng ly tâm sát cạnh khu buồng lạnh và có quyền lấy mọi loại bơm tiêm." },
        { id: "Thao", name: "Thảo (Y tá trực đêm kiêm lễ tân)", desc: "Chính tay tắt chuông báo động buồng đông số 3 lúc 00:15. Từng bị ông Khang kỷ luật nặng vì ghi sai giờ tiếp nhận mẫu vật khiến cô suýt mất chứng chỉ hành nghề." }
      ],
      methods: [
        { id: "FreezeLock", label: "Phá hỏng chốt thoát hiểm bên trong buồng đông -20°C rồi nhốt sống nạn nhân gây chết cóng" },
        { id: "AirEmbolism", label: "Bơm lượng khí lớn vào kim luồn tĩnh mạch gây thuyên tắc khí rồi kéo xác vào buồng đông đánh lạc hướng" },
        { id: "FormalinGas", label: "Xả hơi dung dịch formol đậm đặc trong buồng lạnh kín gây ngạt hóa chất tử vong" }
      ],
      motives: [
        { id: "DestroyDNA", label: "Hủy mẫu ADN gốc và bịt miệng trước khi kết quả thừa kế nghìn tỷ nộp ra tòa sáng mai" },
        { id: "ProtectBrother", label: "Cứu em trai khỏi án tù dài hạn vì bản giám định tai nạn bất lợi sắp công bố" },
        { id: "BribeCoverup", label: "Che giấu sai phạm nhận hối lộ sửa hồ sơ cũ hoặc trả thù việc bị kỷ luật nghề nghiệp" }
      ],
      locations: [
        { id: "loc1", name: "1. Buồng đông sâu số 3 (-20°C), chốt thoát hiểm & thi thể" },
        { id: "loc2", name: "2. Hành lang khu lạnh, tủ cầu dao tổng & xe đẩy inox nhà xác" },
        { id: "loc3", name: "3. Phòng chuẩn bị mẫu, thùng rác kim tiêm & tủ bảo quản hóa chất" },
        { id: "loc4", name: "4. Quầy lễ tân, bảng điều khiển báo động & bãi đỗ xe ngoài sân" },
        { id: "loc5", name: "5. Văn phòng riêng của TS Khang & cặp tài liệu các nghi phạm" }
      ],
      lock1Title: "Két sắt lưu mẫu gốc trong văn phòng TS Khang (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ các thành viên (tránh nhầm với nhiệt độ -20 hay buồng số 3):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2355",
        solution: { suspect: "Quan", method: "FreezeLock", motive: "DestroyDNA" },
        twistText: "Cánh cửa tủ điện hành lang lạnh bật khẽ khi điện áp ổn định lại! Kỹ thuật viên phát hiện một chiếc nêm kim loại hình chữ L chuyên dùng khóa cứng trục đẩy cửa thoát hiểm vừa bị rơi xuống khe cống thoát nước ngay trước cửa buồng đông số 3! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được két sắt (mã ${code1})! Bên trong có 2 hồ sơ sáng tỏ mọi uẩn khúc: (1) Bản giám định vụ tai nạn của em trai Tuyết hóa ra ghi rõ lỗi kỹ thuật phanh xe chứ KHÔNG đẩy em cô vào án nặng như lời đồn; (2) Bản gốc kết quả ADN xác nhận đứa bé ngoài giá thú 100% là con ruột cố chủ tịch tập đoàn — thân chủ của <strong>luật sư Quân</strong> sẽ mất trắng toàn bộ khối tài sản nghìn tỷ nếu bản báo cáo này ra tòa sáng mai! Dưới đáy két có <strong>ổ ghi âm giám sát văn phòng khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc TS Khang ngừng tim."</em>`,
        lock2Title: "Ổ ghi âm giám sát trong két sắt (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc sập cầu dao tổng (23:40) và kết quả pháp y:",
        lock2Unlocked: "Giải mã bản ghi (23:55)! Bộ thu âm hành lang bắt được tiếng cửa buồng đông đóng sầm đầy ám ảnh lúc 23:06, tiếng tay đấm thình thịch tuyệt vọng vào lớp thép dày cùng giọng TS Khang kêu gào: <em>'Quân! Ông làm hỏng chốt đẩy bên trong rồi... mở cửa ra... tôi đồng ý thương lượng...'</em>, rồi tiếng gào yếu dần, chỉ còn tiếng răng va lập cập trong cái lạnh -20°C cho đến khi lặng ngắt hoàn toàn lúc 23:55!",
        fullTruth: "<strong>Quân (Luật sư đại diện)</strong> là hung thủ. Bị TS Khang từ chối khoản hối lộ 5 tỷ và đối mặt nguy cơ thân chủ mất trắng khối tài sản thừa kế nghìn tỷ, Quân giả vờ rời văn phòng lúc 22:40 nhưng không hề lái xe ra cổng. Hắn nán lại khu hành lang lạnh, tháo nới ốc chốt thoát hiểm phát sáng bên trong buồng đông số 3 lúc 22:55 bằng cây lục giác nhỏ để chốt không thể bật từ trong. Lúc 23:05 khi TS Khang mang mẫu ADN vào buồng đông, Quân lập tức đẩy sập cánh cửa thép, gài chặt chốt ngoài nhốt sống ông trong cái lạnh -20°C! Đến 23:40, Quân ra gạt sập cầu dao tổng làm treo nhật ký cửa điện tử 8 phút nhằm xóa dấu vết ra vào và tìm cách hủy mẫu ADN phụ. TS Khang chịu đựng cơn hạ thân nhiệt thấu xương suốt 50 phút rồi ngừng tim lúc <strong>23:55</strong>.",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm buồng đông & dấu vết cơ học",
            brief: "Bạn phụ trách kiểm tra chốt cửa thoát hiểm, cầu dao điện, dấu giày và tang vật tại khu lạnh.",
            secret: "Thảo là người tắt chuông báo động lúc 00:15 còn Tuyết cực rành cơ chế buồng lạnh — hãy bám sát các dấu vết cơ học tại cửa buồng số 3!",
            clues: {
              loc1: "Bằng chứng rợn người: Núm nhấn thoát hiểm phát sáng BÊN TRONG buồng đông số 3 đã bị ai đó dùng khóa lục giác tháo lỏng chốt gài từ trước nên ấn vào hoàn toàn vô tác dụng! Mặt trong cánh cửa thép in chi chít vệt móng tay cào xước lớp băng tuyết. Chiếc áo blouse của nạn nhân bị chính ông cởi bung hết khuy (hiện tượng 'cởi đồ nghịch lý' kinh điển của người chết cóng sống!). Dán mặt trong cánh tủ mẫu sát cửa là mã bảo trì: '2 số đầu két sắt là năm thành lập trung tâm: " + p12 + "'.",
              loc2: "Trên sàn bụi lạnh trước cửa buồng số 3 in rõ dấu đế giày da mũi nhọn kiểu Ý cỡ 41 — hoàn toàn khác giày bảo hộ cao su của nhân viên nhà xác! Xe đẩy inox nhà xác nằm nguyên ở góc hành lang, bánh xe phủ bụi đều không có vết đẩy mới.",
              loc3: "Toàn bộ thùng rác kim tiêm phòng chuẩn bị mẫu sạch sẽ đúng quy trình, không có bơm tiêm dung tích lớn bất thường; bình dung dịch formol vẫn đóng kín niêm phong.",
              loc4: "Trên tay gạt cầu dao tổng bị kéo lúc 23:40 vướng một sợi chỉ vải dạ màu xanh navy rất mảnh — trùng chất liệu bộ vest cao cấp luật sư Quân đang mặc!",
              loc5: "Khám chiếc cặp da bỏ quên của luật sư Quân ở phòng chờ: ngăn phụ giấu một chiếc chìa khóa lục giác cỡ 4mm còn dính hạt dầu mỡ lạnh y hệt dầu bôi trơn chốt buồng đông số 3!"
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt chết cóng sống, thuyên tắc khí tĩnh mạch hay ngạt formol và tính chính xác giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Đừng bị miếng kim luồn truyền dịch trên mu bàn tay trái đánh lạc hướng — chỉ khám nghiệm tim phổi và niêm mạc dạ dày mới phân biệt được nạn nhân chết TRƯỚC hay SAU khi vào buồng lạnh!",
            clues: {
              loc1: "Kết luận đanh thép: Khám nghiệm nhanh phát hiện hàng loạt ĐỐM XUẤT HUYẾT ĐEN LI TI TRÊN NIÊM MẠC DẠ DÀY (vết loét Wischnewski — dấu ấn sinh học đặc trưng 100% chỉ có ở người còn sống khi hạ thân nhiệt!), kèm vết bỏng lạnh đỏ tím có phản ứng sống trên đầu 10 ngón tay và dưới móng tay dính vảy sơn cánh cửa thép! Máu trong tâm thất phải hoàn toàn bình thường, KHÔNG hề có bọt khí thuyên tắc! Dựa vào đường cong giảm nhiệt, nạn nhân đã ngừng tim SAU lúc sập cầu dao tổng (23:40) đúng 15 phút!",
              loc2: "Kiểm tra đường truyền kim luồn trên mu bàn tay trái ông Khang: van khóa kim luồn đóng chặt khô ráo, không có tụ máu mới hay dấu hiệu bơm áp lực mạnh nào.",
              loc3: "Đường hô hấp hoàn toàn không có dấu hiệu bỏng rát hay mùi hắc của khí formol. Dán dưới đáy khay đựng ống nghiệm tiêu chuẩn phòng mẫu là giấy nhớ của TS Khang: 'Chữ số thứ 3 két sắt là " + p3 + "'.",
              loc4: "Kiểm tra ống nghiệm máu bị vỡ cạnh chân nạn nhân: chính là ống mẫu ADN đối chiếu của vụ kiện thừa kế nghìn tỷ đã bị nạn nhân làm rơi khi cố đập cửa cầu cứu!",
              loc5: "Đầu ngón trỏ tay phải của luật sư Quân có một vết đỏ lạnh nhẹ và dầu mỡ đen li ti không rửa hết ở kẽ móng."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách kiểm chứng ngoại phạm từng phút và vạch trần lời nói dối của 4 nghi phạm.",
            secret: "Thảo đang run rẩy vì lỡ tắt chuông báo động còn Bảo từng nhận hối lộ — hãy phân biệt rõ sự tắc trách với hành vi giết người có chủ đích!",
            clues: {
              loc1: "Thảo bật khóc thú nhận vì trực 2 đêm liền quá buồn ngủ nên lúc 00:15 nghe chuông báo nhiệt buồng số 3 cứ tưởng cảm biến lỗi sau vụ mất điện 23:40 liền bấm tắt rồi ngủ gục tiếp. Cô khẳng định không hề bước chân vào khu buồng lạnh.",
              loc2: "Tuyết có chứng cứ ngoại phạm cực kỳ chắc chắn: từ 22:55 đến 00:05 cô ra khu cửa sau nhà xác làm thủ tục tiếp nhận một thi thể mới chuyển từ bệnh viện huyện sang — 2 tài xế xe cứu thương và 1 y tá đi cùng đều ký biên bản và xác nhận Tuyết ở đó xuyên suốt!",
              loc3: "Bảo tái mặt thừa nhận năm ngoái từng sửa 1 phiếu xét nghiệm cũ và sợ bị tố cáo, nhưng anh ta khẳng định suốt từ 23:00 đến 23:50 đang họp video kiểm định máy ly tâm với kỹ sư hãng thiết bị!",
              loc4: "Chú bảo vệ cổng kể TS Khang hay đọc vui: 'Chữ số cuối mật mã két sắt là số buồng lạnh đang hoạt động của trung tâm — đúng " + p4 + " buồng'. Điều đáng ngờ nhất là lời khai của luật sư Quân: hắn khẳng định đã lái xe rời trung tâm lúc 22:45 ra quán ăn cách đó 4 km rồi mới quay lại lúc 00:45 tìm cặp bỏ quên — nhưng chú bảo vệ cổng nhớ rõ thanh chắn barie KHÔNG HỀ nhấc lên cho xe Quân đi ra suốt tối nay!",
              loc5: "Nhân viên dọn vệ sinh kể lúc 22:38 khi đi ngang cửa phòng ông Khang đã nghe rõ luật sư Quân gằn giọng đe dọa: 'Nếu sáng mai bản ADN này xuất hiện ở tòa, tôi đảm bảo ông sẽ lạnh toát hơn cả mấy cái xác trong kia đấy!'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Dữ liệu cửa từ, barie bãi xe & đồng hồ thông minh",
            brief: "Bạn phụ trách đọc dữ liệu barie bãi xe, camera quầy lễ tân, log cuộc gọi và đồng hồ sức khỏe nạn nhân.",
            secret: "Hệ thống cửa hành lang bị treo mất 8 phút lúc 23:40–23:48, nhưng đồng hồ thông minh của nạn nhân và cảm biến bãi xe thì không bao giờ nói dối!",
            clues: {
              loc1: "Đồng hồ thông minh trên tay TS Khang ghi nhận nhịp tim tăng vọt hoảng loạn lúc 23:06, sau đó chậm dần đều do hạ thân nhiệt sâu và ngừng đập vĩnh viễn vào đúng 23:55 (SAU lúc sập cầu dao 23:40 đúng 15 phút!).",
              loc2: "Nhật ký thanh chắn barie tự động bãi đỗ xe vạch trần hoàn toàn lời khai gian của luật sư Quân: biển số xe của Quân đi vào lúc 22:05 và KHÔNG HỀ đi ra khỏi cổng cho tới tận lúc công an tới — nghĩa là hắn đã ẩn náu ngay trong trung tâm suốt từ 22:40 đến 00:45!",
              loc3: "Camera quầy lễ tân xác nhận Thảo ngồi gục tại bàn liên tục từ 22:45 đến 00:30; log máy chủ cuộc gọi Zoom xác nhận Bảo gọi video trực tiếp với kỹ sư hãng máy ly tâm từ 23:00 đến 23:50; camera cổng sau xác nhận Tuyết tiếp nhận xe cứu thương từ 22:55 đến 00:05!",
              loc4: "Lịch sử tìm kiếm bị xóa trong điện thoại Quân lúc 22:48: 'cách vô hiệu hóa chốt đẩy khẩn cấp cửa kho lạnh inox bằng lục giác'.",
              loc5: "Ghi chú trong máy tính bảng TS Khang nêu công thức mở két sắt: '2 số năm thành lập trung tâm + số dán khay ống nghiệm + số buồng lạnh đang hoạt động'."
            }
          }
        }
      };
    }

    // NHÁNH B: TUYẾT (KỸ THUẬT VIÊN NHÀ XÁC) — BƠM KHÍ TĨNH MẠCH GÂY THUYÊN TẮC + KÉO XÁC VÀO BUỒNG ĐÔNG
    return {
      ...base,
      code1,
      code2: "2330",
      solution: { suspect: "Tuyet", method: "AirEmbolism", motive: "ProtectBrother" },
      twistText: "Một nhân viên lau dọn vừa kéo thùng rác vật sắc nhọn trong phòng chuẩn bị mẫu ra và phát hiện một chiếc bơm tiêm cỡ đại 100ml hoàn toàn trống rỗng — bên trong khô cong KHÔNG hề có giọt thuốc hay máu nào, bị giấu sâu dưới lớp găng tay cao su màu xanh! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được két sắt (mã ${code1})! Bên trong có 2 sự thật gây sốc: (1) Kết quả ADN vụ thừa kế thực ra cho thấy đứa bé KHÔNG phải con ruột cố chủ tịch — nghĩa là thân chủ của luật sư Quân nghiễm nhiên thắng kiện mà không cần giết người! (2) Ngược lại, hồ sơ giám định tai nạn giao thông mà TS Khang vừa ký tên sẵn chờ gửi tòa 08:00 sáng mai kết luận em trai <strong>Tuyết</strong> say rượu vượt tốc độ cố ý bỏ trốn — đủ khép mức án kịch khung 15 năm tù! Kèm theo là <strong>ổ ghi âm giám sát văn phòng khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc TS Khang ngừng tim."</em>`,
      lock2Title: "Ổ ghi âm giám sát trong két sắt (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân ngừng tim từ mốc sập cầu dao tổng (23:40) và kết quả pháp y:",
      lock2Unlocked: "Giải mã bản ghi (23:30)! Micro phòng chuẩn bị mẫu thu rõ lúc 23:27 khi TS Khang đang thiếp ngủ mệt lả trên ghế dài, tiếng gót giày cao su êm ái tiến lại gần, tiếng vặn van kim luồn trên mu bàn tay trái, rồi tiếng TS Khang giật mình thở dốc đau đớn dữ dội: <em>'Tuyết... cô bơm cái gì vào tĩnh mạch tôi thế này... ngực tôi... tức quá...'</em> và giọng <strong>Tuyết</strong> nghẹn lạnh: <em>'Tôi đã quỳ xin ông cho em trai tôi một con đường sống rồi... ông không chịu!'</em> — rồi tiếng tim ngừng đập lúc 23:30!",
      fullTruth: "<strong>Tuyết (Kỹ thuật viên nhà xác)</strong> là hung thủ. Tuyệt vọng khi biết sáng mai TS Khang sẽ nộp bản giám định bất lợi đẩy em trai mình vào án tù 15 năm, lợi dụng việc TS Khang kiệt sức vẫn để sẵn kim luồn truyền dịch trên mu bàn tay trái và hay chợp mắt 15 phút trên ghế phòng chuẩn bị mẫu, lúc 23:27 Tuyết lén bước vào lấy chiếc bơm tiêm 100ml rỗng bơm thẳng một lượng không khí khổng lồ vào đường tĩnh mạch! Cơn thuyên tắc khí tim phổi cấp tính giết chết ông Khang chỉ sau 3 phút lúc <strong>23:30</strong> (trước khi sập cầu dao 10 phút). Đến 23:40, Tuyết gạt sập cầu dao tổng để vô hiệu hóa nhật ký điện tử 8 phút, dùng xe đẩy inox nhà xác chuyển xác ông Khang vào buồng đông sâu số 3 (-20°C), gài chặt chốt ngoài và đập vỡ một ống nghiệm máu cạnh chân để đổ tội cho vụ kiện ADN của luật sư Quân!",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm buồng đông & dấu vết cơ học",
          brief: "Bạn phụ trách kiểm tra chốt cửa thoát hiểm, cầu dao, xe đẩy inox và các dấu vết trong phòng chuẩn bị mẫu.",
          secret: "Luật sư Quân vừa cãi nhau kịch liệt lúc 22:40 và Thảo lỡ tắt chuông báo động — đừng vội tin nạn nhân chết vì lạnh trước khi thử chính tay ấn chốt cửa buồng số 3!",
          clues: {
            loc1: "Bất ngờ lớn: Núm nhấn thoát hiểm phát sáng BÊN TRONG buồng đông số 3 hoạt động trơn tru 100%, KHÔNG hề bị tháo ốc hay phá hỏng! Mặt trong cánh cửa thép phủ lớp băng tuyết phẳng lì, tuyệt đối không có lấy một vết móng tay cào cầu cứu nào! Áo blouse của nạn nhân vẫn cài khuy chỉnh tề. Dán mặt trong cánh tủ mẫu sát cửa là mã bảo trì: '2 số đầu két sắt là năm thành lập trung tâm: " + p12 + "'.",
            loc2: "Soi đèn góc thấp dọc sàn hành lang lạnh thấy 4 vệt bánh cao su đen mờ mới toanh chạy thẳng từ phòng chuẩn bị mẫu tới đúng cửa buồng đông số 3 — khớp hoàn toàn với khoảng cách bánh chiếc xe đẩy inox chở xác mà Tuyết vừa đẩy cất lại! Trên tay gạt cầu dao tổng (bị kéo lúc 23:40) dính một mẩu găng tay cao su y tế màu xanh rách góc.",
            loc3: "Bới thùng rác sắc nhọn trong phòng chuẩn bị mẫu (chỉ nhân viên bảo quản hay dùng), bạn thấy chiếc bơm tiêm 100ml rỗng khô cong nằm gói trong đôi găng tay cao su xanh bị rách đúng một góc đầu ngón trỏ! Bình formol vẫn còn nguyên niêm phong.",
            loc4: "Trên nền hành lang lạnh chỉ có vết giày cao su chống trượt cỡ 37 của nhân viên nữ nhà xác, tuyệt đối không có dấu giày da nam cỡ 41 của luật sư Quân!",
            loc5: "Trong ngăn tủ cá nhân của Tuyết giấu bản sao hồ sơ tai nạn của em trai cô bị gạch đỏ chi chít và một tờ giấy viết vội: 'Ngày mai 08:00 nộp tòa'."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt chết cóng sống, thuyên tắc khí tĩnh mạch hay ngạt formol và tính chính xác giờ chết.",
          secret: "CẢNH BÁO PHÁP Y: Xác bị đông cứng ở -20°C rất dễ che giấu nguyên nhân tử vong thật — hãy kiểm tra ngay niêm mạc dạ dày, tâm thất phải và vị trí kim luồn trên mu bàn tay trái!",
          clues: {
            loc1: "Phát hiện chấn động giới pháp y: Niêm mạc dạ dày nạn nhân HOÀN TOÀN SẠCH, không có vết loét xuất huyết Wischnewski và đầu ngón tay không có phản ứng bỏng lạnh sống — chứng tỏ TS Khang ĐÃ TỬ VONG TRƯỚC KHI BỊ ĐƯA VÀO BUỒNG ĐÔNG -20°C! Tiến hành chọc kiểm tra buồng tim dưới nước phát hiện MÁU SỦI BỌT KHÍ TRẮNG XÓA DÀY ĐẶC TRONG TÂM THẤT PHẢI và động mạch phổi — bằng chứng 100% của tử vong do THUYÊN TẮC KHÍ TĨNH MẠCH CẤP TÍNH (bị bơm trên 100ml không khí thẳng vào máu)! Dựa vào diễn tiến đông lạnh đặc thù của xác đã nguội trước đó, nạn nhân đã ngừng tim TRƯỚC lúc sập cầu dao (23:40) đúng 10 phút!",
            loc2: "Soi kính lúp vùng mu bàn tay trái quanh kim luồn truyền dịch của ông Khang: nút vặn kim luồn vừa bị tháo mở gấp, quanh tĩnh mạch mu tay có vết bầm giãn mạch tức thời do luồng khí bị đẩy vào với áp suất lớn!",
            loc3: "Đường hô hấp hoàn toàn sạch, không có dấu vết khí formol hay hóa chất độc. Dán dưới đáy khay ống nghiệm phòng mẫu là giấy nhớ: 'Chữ số thứ 3 két sắt là " + p3 + "'.",
            loc4: "Trên thân chiếc bơm tiêm 100ml rỗng tìm thấy trong thùng rác vẫn lưu dấu vân tay mờ qua vết rách găng tay xanh — trùng khớp hoàn toàn với ngón trỏ phải của kỹ thuật viên Tuyết!",
            loc5: "Ống nghiệm máu vỡ cạnh chân nạn nhân thực ra chỉ là ống máu mẫu cũ từ tháng trước bị ai đó cố tình lấy ném vào hiện trường để tạo vỏ bọc vụ án ADN!"
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách kiểm chứng ngoại phạm từng phút và vạch trần lời khai giả của 4 nghi phạm.",
          secret: "Luật sư Quân quay lại trung tâm lúc 00:45 nhìn rất đáng ngờ — nhưng hãy kiểm tra xem hắn đã ở đâu vào đúng lúc 23:30!",
          clues: {
            loc1: "Luật sư Quân có chứng cứ ngoại phạm không thể chối cãi: ông ta rời trung tâm lúc 22:45, lái xe ra quán phở đêm cách đó 4 km ngồi ăn tối từ 23:05 đến 23:55 (chủ quán nhớ mặt và có hóa đơn thanh toán thẻ ngân hàng lúc 23:48!), mãi tới 00:45 phát hiện quên cặp mới quay lại!",
            loc2: "Bảo trực phòng ly tâm có lịch sử họp video xuyên suốt từ 23:00 đến 23:50; Thảo ngồi gục ở quầy lễ tân không rời bàn suốt 22:45–00:30 (chỉ vì buồn ngủ nên tắt nhầm chuông báo nhiệt lúc 00:15).",
            loc3: "Kẻ duy nhất có khoảng trống thời gian hoàn hảo từ 23:15 đến 23:50 chính là Tuyết! Cô khai mình đang lau dọn phòng chuẩn bị mẫu và buồng bảo quản phụ một mình — nhưng khi được hỏi tại sao xe đẩy inox lại có vết bánh mới dẫn tới buồng đông số 3, mặt Tuyết cắt không còn giọt máu!",
            loc4: "Chú bảo vệ cổng kể TS Khang hay đọc vui: 'Chữ số cuối mật mã két sắt là số buồng lạnh đang hoạt động của trung tâm — đúng " + p4 + " buồng'. Ngoài ra Thảo kể lúc 22:25 cô từng nghe Tuyết đứng khóc van xin TS Khang 'châm chước cho em trai em một lần' nhưng bị ông Khang gạt phắt!",
            loc5: "Bảo xác nhận TS Khang có thói quen cứ tầm 23:20 là chợp mắt 15 phút trên ghế da phòng chuẩn bị mẫu khi làm ca đêm — và chỉ những người làm lâu năm như Tuyết mới biết rõ thói quen này lẫn cách thao tác kim luồn tĩnh mạch thành thục!"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Đồng hồ sức khỏe, barie bãi xe & camera",
          brief: "Bạn phụ trách đối chiếu đồng hồ thông minh nạn nhân, barie bãi xe, log cuộc gọi và cảm biến cửa.",
          secret: "Dữ liệu nhịp tim và cảm biến mở cửa buồng đông sẽ chứng minh nạn nhân đã chết TRƯỚC khi bị đẩy vào phòng lạnh tới hơn 10 phút!",
          clues: {
            loc1: "Đồng hồ thông minh trên tay TS Khang ghi nhận cơn rung tim đột ngột dữ dội lúc 23:28 rồi mất nhịp tim vĩnh viễn vào đúng 23:30 (TRƯỚC lúc sập cầu dao tổng 23:40 đúng 10 phút!). Nhiệt độ cảm biến trên đồng hồ chỉ bắt đầu lao dốc xuống âm độ từ lúc 23:42 — tức là xác bị đẩy vào buồng đông SAU khi chết 12 phút!",
            loc2: "Nhật ký barie bãi xe và dữ liệu thu phí thẻ ngân hàng xác nhận xe luật sư Quân rời cổng lúc 22:46, ăn đêm cách đó 4 km lúc 23:48 và mới quay lại cổng lúc 00:44 — hoàn toàn ngoại phạm!",
            loc3: "Camera quầy lễ tân xác nhận Thảo không rời quầy từ 22:45–00:30; log Zoom xác nhận Bảo họp liên tục từ 23:00–23:50. Riêng Tuyết không xuất hiện trên bất kỳ camera nào từ 23:15 đến 23:52!",
            loc4: "Lịch sử tìm kiếm trên điện thoại Tuyết bị xóa lúc 23:55: 'lượng khí tối thiểu gây thuyên tắc tĩnh mạch tử vong' và 'nhiệt độ âm 20 độ có xóa được bọt khí trong tim không'.",
            loc5: "Ghi chú trong máy tính bảng TS Khang nêu công thức mở két sắt: '2 số năm thành lập trung tâm + số dán khay ống nghiệm + số buồng lạnh đang hoạt động'."
          }
        }
      }
    };
  }
};
