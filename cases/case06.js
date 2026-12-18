window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case06"] = {
  id: "case06",
  order: 6,
  menuTitle: "Vụ 06: Lễ Cúng Thất Tại Từ Đường Họ Nguyễn (Đêm giông)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #06 • TỪ ĐƯỜNG HỌ NGUYỄN — ĐÊM CÚNG THẤT",
      title: "LỄ CÚNG THẤT TẠI TỪ ĐƯỜNG CỔ",
      intro: "Đêm chung thất 49 ngày cụ tổ, giông sét quần thảo mái ngói rêu phong của ngôi từ đường cổ nằm sâu cuối làng, nước lũ dâng ngập phăng cây cầu tre nối ra đường huyện. Đúng 23:30, khi gọi cửa gian thờ phụ (nơi cất giữ gia phả gốc) mãi không thấy thưa, mọi người cậy chấn song cửa sổ gỗ phía sau thì rợn tóc gáy: tộc trưởng Nguyễn Khắc Trọng (66 tuổi) đang treo lơ lửng trên thanh xà ngang thấp bằng một sợi dây đàn nhị mảnh như dao, chiếc ghế đẩu đổ lăn dưới chân. Trên sập gụ bên cạnh, ấm thuốc sắc bằng đất nung vỡ tan tành, khói hương đặc quánh đến nghẹt thở.",
      timeline: [
        "19:00 — Lễ cúng thất kết thúc; giông bão lớn cuốn trôi cầu tre khiến cả 4 người (Hưng, Chi, Đạt, Mận) buộc phải ở lại từ đường qua đêm.",
        "20:40 — Ông Trọng nổi giận tuyên bố sáng mai sẽ mở rương gia phả gốc công bố một bí mật huyết thống bị giấu kín và chốt dứt điểm số phận khu đất hương hỏa trị giá 40 tỷ.",
        "21:10 — Bà Mận bưng chén thuốc sắc từ bếp sau lên; ông Trọng uống cạn rồi đi vào gian thờ phụ cài chốt cửa trước nghỉ ngơi.",
        "22:00 — Một tia sét đánh trúng cây đa gần cổng tam quan làm cả từ đường cúp điện tối đen như mực suốt 12 phút (22:00–22:12).",
        "23:30 — Gọi cửa không ai đáp, mọi người cậy cửa sổ gỗ phía sau và phát hiện thi thể ông Trọng."
      ],
      suspects: [
        { id: "Hung", name: "Hưng (Cháu đích tôn — chi thứ)", desc: "Ngập đầu trong nợ nần vì đầu cơ đất, tha thiết muốn bán mảnh đất hương hỏa 40 tỷ nhưng bị ông Trọng phản đối kịch liệt. Cãi nhau lớn lúc 20:45 và lớn lên từ vùng núi nên rất rành thảo dược rừng." },
        { id: "Chi", name: "Chi (Vợ hai kém 30 tuổi của ông Trọng)", desc: "Mới cưới được 3 năm, vừa bị ông Trọng nghi ngờ ngoại tình và dọa gạch tên khỏi di chúc. Bị bắt gặp đứng rình sát cửa sổ gian thờ phụ lúc 21:20 và có lọ thuốc an thần mạnh trong túi." },
        { id: "Dat", name: "Đạt (Nghệ nhân đàn nhị kiêm người chép gia phả)", desc: "Được họ tộc thuê chép lại gia phả và chơi đàn nhị trong lễ cúng. Sợi dây dùng để treo nạn nhân giống hệt dây đàn nhị dự phòng trong hộp đàn anh ta mang theo tối nay!" },
        { id: "Man", name: "Bà Mận (Người trông từ đường 20 năm & bốc thuốc nam)", desc: "Trực tiếp sắc ấm thuốc cho ông Trọng uống lúc 21:10 và giữ chìa khóa kho thảo dược phía sau từ đường. Con trai bà từng bị ông Trọng đuổi khỏi họ tộc đầy nhục nhã 10 năm trước." }
      ],
      methods: [
        { id: "Gelsemium", label: "Bỏ độc lá ngón vào ấm thuốc sắc rồi treo xác lên xà sau khi chết giả tự vẫn" },
        { id: "FiddleStrangle", label: "Dùng dây đàn nhị siết cổ sống từ phía sau rồi mới treo xác lên xà và hất vỡ ấm thuốc" },
        { id: "SelfHang", label: "Nạn nhân uống thuốc an thần quá liều rồi tự treo cổ vì áp lực gia tộc" }
      ],
      motives: [
        { id: "AncestralLand", label: "Thâu tóm quyền định đoạt khu đất hương hỏa 40 tỷ để trả món nợ sắp vỡ" },
        { id: "Bloodline", label: "Che giấu bí mật thân thế thật bị vạch trần trong trang gia phả gốc sắp công bố sáng mai" },
        { id: "Banishment", label: "Trả thù việc con trai bị đuổi khỏi họ tộc hoặc tranh giành quyền thừa kế của vợ hai" }
      ],
      locations: [
        { id: "loc1", name: "1. Gian thờ phụ, xà ngang treo xác & cửa sổ gỗ phía sau" },
        { id: "loc2", name: "2. Gian bếp sau, kho thảo dược khô & hành lang nối sân sau" },
        { id: "loc3", name: "3. Chính điện, hộp đàn nhị của Đạt & hành lý của Hưng, Chi" },
        { id: "loc4", name: "4. Cổng tam quan, mái hiên ngoài trời & chốt trực dân quân thôn" },
        { id: "loc5", name: "5. Bàn đọc sách của ông Trọng & chiếc ấm thuốc sắc vỡ" }
      ],
      lock1Title: "Rương gỗ lim đựng Gia Phả Gốc (Khóa đồng 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ các điều tra viên (tránh nhầm với số 49 ngày cúng thất):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2145",
        solution: { suspect: "Hung", method: "Gelsemium", motive: "AncestralLand" },
        twistText: "Một đợt gió lốc quật bung cánh cửa kho thảo dược phía sau bếp! Dưới nền đất ẩm sát vách gỗ lộ ra một túi vải rách đựng rễ cây lá ngón khô mới bị giật tung cùng dấu giày da bùn đất cỡ 42 in hằn hướng thẳng về phía cửa sổ gian thờ phụ! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được rương gia phả (mã ${code1})! Bên trong có 2 văn bản gây chấn động: (1) Trang gia phả bị giấu thực ra ghi rõ Đạt chính là con rơi thất lạc của cụ cố — hoàn toàn có máu mủ họ Nguyễn nên anh ta không cần sợ bị vạch mặt; (2) Bản di chúc viết tay của ông Trọng ký chiều nay tuyên bố hiến vĩnh viễn khu đất hương hỏa làm di tích họ tộc (cấm bán dưới mọi hình thức), đồng thời nêu rõ <strong>Hưng</strong> đã tự ý lấy giấy tờ giả đi cầm cố mảnh đất này lấy 15 tỷ nợ xã hội đen! Kèm theo là <strong>máy ghi âm nhỏ khóa mã 4 số</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Trọng ngừng thở."</em>`,
        lock2Title: "Máy ghi âm di chúc giấu trong rương gia phả (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc sét đánh cúp điện (22:00) và kết quả pháp y:",
        lock2Unlocked: "Giải mã máy ghi âm (21:45)! Từ 21:32 vang lên tiếng thở đứt quãng đầy kinh hãi của ông Trọng trong gian thờ khóa kín: <em>'Chén thuốc... sao lưỡi cứng đờ, mắt tối sầm lại thế này... tay chân không nhấc lên được... ai đã...'</em> rồi tiếng gục xuống sập gụ im bặt lúc 21:45! Đúng 22:02 trong bóng tối mất điện vang lên tiếng then cửa sổ gỗ bật khẽ, tiếng kéo lê nặng nhọc và giọng <strong>Hưng</strong> thở hồng hộc: <em>'Ông muốn tôi chết dưới tay bọn đòi nợ thì đừng trách... cứ để mọi người tưởng bà Mận đầu độc hay ông tự vẫn đi!'</em>",
        fullTruth: "<strong>Hưng (Cháu đích tôn)</strong> là hung thủ. Đã lén dùng giấy tờ giả cầm cố khu đất hương hỏa 40 tỷ để gánh khoản nợ 15 tỷ sắp vỡ, Hưng hoảng loạn khi biết sáng mai ông Trọng sẽ chốt giữ đất vĩnh viễn. Từng lớn lên ở vùng núi, Hưng lẻn vào kho thảo dược sau bếp lấy rễ cây lá ngón khô giã vụn, canh đúng 20:58 lúc bà Mận ra đóng cửa sổ tránh bão liền đổ bột lá ngón vào ấm thuốc đang sắc (để biến bà Mận thành kẻ thế mạng!). Ông Trọng uống thuốc lúc 21:10 và tử vong do liệt hô hấp lúc <strong>21:45</strong>. Chờ đúng lúc sét đánh cúp điện 22:00, Hưng lén lấy sợi dây đàn nhị dự phòng trong hộp đàn của Đạt (để đổ nghi ngờ sang Đạt), chui qua cửa sổ gỗ phía sau gian thờ phụ mà hắn đã rút lỏng chốt từ chiều, treo thi thể ông Trọng lên thanh xà ngang thấp rồi đập vỡ ấm thuốc nhằm dàn dựng hiện trường tự vẫn hoặc án mạng mù mờ.",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm gian thờ & dấu vết đột nhập",
            brief: "Bạn phụ trách kiểm tra khóa cửa, chấn song cửa sổ, xà ngang, kho thảo dược và các vật chứng xung quanh.",
            secret: "Đạt trông rất lầm lì và sợi dây treo xác lại chính là dây đàn nhị — hãy soi thật kỹ dấu chân và chốt cửa sổ thay vì bị sợi dây dẫn mũi!",
            clues: {
              loc1: "Cửa trước gian thờ cài chốt gỗ trong nguyên vẹn, nhưng then cài cửa sổ gỗ phía sau lại lỏng toẹt như đã bị rút hờ từ trước! Trên bệ cửa sổ in mờ một vết bùn dính rêu cỏ của đế giày da cỡ 42 (cỡ giày Hưng) và mặt trên thanh xà gỗ có vết dây trượt kéo vật nặng từ dưới lên (dấu hiệu kéo xác chết chứ không phải người tự bước khỏi ghế!). Khắc chìm mặt trong chân đế lư hương: '2 số đầu rương gia phả là đời trưởng tộc hiện tại: đời " + p12 + "'.",
              loc2: "Trong bếp sau, trên thớt gỗ cạnh bếp sắc thuốc còn vương vài mẩu vụn vỏ rễ cây lá ngón tươi mới giã vội bằng chày đá. Cánh cửa kho thảo dược có vết cậy nhẹ ở móc khóa sắt (bà Mận có chìa khóa nên không cần cậy!).",
              loc3: "Hộp đàn nhị của Đạt đặt hớ hênh ngay góc chính điện bị mở khóa lỏng, thiếu mất 1 sợi dây dự phòng. Trong túi xách của Chi có 1 lọ thuốc an thần nhưng còn nguyên tem niêm phong chưa bóc!",
              loc4: "Dưới mái hiên ngoài sân sau có vệt bùn kéo dài từ hông bếp vòng ra sau cửa sổ gian thờ phụ; kẹt ở cành rào tre là một mảnh vải áo sơ mi kẻ sọc màu xám — trùng chiếc áo Hưng mặc tối nay!",
              loc5: "Dưới gầm sập gụ gian thờ có một đôi tất dính bùn của ông Trọng? Không — đó là một chiếc khăn tay thêu chữ cái viết tắt của Hưng bị rơi khi kéo vật nặng, có mùi nhựa lá cây hăng đặc trưng!"
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt treo cổ sống, siết cổ sống hay đầu độc trước khi treo và tính chính xác giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Một xác chết bị treo lên xà sau khi tắt thở nhìn bề ngoài giống hệt tự tử — chỉ có phản ứng sống ở rãnh dây và vết hoen tử thi mới vạch trần màn kịch!",
            clues: {
              loc1: "Phát hiện lật ngược vụ án: Rãnh hằn dây đàn nhị trên cổ nạn nhân hoàn toàn NHẠT MÀU, KHÔNG có tụ máu dưới da (không có phản ứng sống), xương móng nguyên vẹn — chứng tỏ ông Trọng ĐÃ CHẾT TRƯỚC KHI BỊ TREO LÊN XÀ! Hơn nữa, vết hoen tử thi đọng mờ ở vùng lưng (tư thế nằm ngửa trên sập trước khi bị nhấc lên treo). Đồng tử giãn rộng tối đa, phổi xung huyết nặng — dấu hiệu kinh điển của ngộ độc alkaloid lá ngón gây liệt cơ hô hấp! Dựa vào thân nhiệt, nạn nhân đã ngừng thở TRƯỚC lúc sét đánh cúp điện (22:00) đúng 15 phút!",
              loc2: "Lấy mẫu cặn trong mảnh vỡ ấm thuốc sắc và dịch dạ dày nạn nhân thử nhanh: dương tính cực mạnh với Gelsemine — độc tố chết người trong rễ cây lá ngón!",
              loc3: "Bàn tay bà Mận chỉ dính mùi thuốc bắc thông thường, hoàn toàn không có vết nhựa đắng hay vết xước do cậy móc khóa kho thảo dược. Dán dưới nắp tráp đựng thẻ bài chính điện có ghi: 'Chữ số thứ 3 rương gia phả là " + p3 + "'.",
              loc4: "Khám lòng bàn tay 4 nghi phạm: hai bàn tay Đạt chai sạn đều kiểu chơi đàn không có vết cứa mới; ngược lại, lòng bàn tay phải của Hưng có một vết hằn đỏ dài do kéo vật nặng bằng dây mảnh và kẽ móng tay dính bụi rễ cây khô!",
              loc5: "Mẫu máu hoàn toàn âm tính với thuốc ngủ và thuốc an thần — bác bỏ giả thuyết tự tử hay bị Chi cho uống thuốc ngủ."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai từng khoảng thời gian và bóc tách mối quan hệ chằng chịt trong họ tộc.",
            secret: "Bà Mận giữ ấm thuốc và có mối hận con trai bị đuổi khỏi họ — đừng vội kết tội bà ấy khi chưa hỏi rõ ai đã lén vào bếp lúc 20:58!",
            clues: {
              loc1: "Bà Mận hoảng hốt khai mình sắc ấm thuốc bình thường từ 20:30, chỉ rời bếp khoảng 5 phút lúc 20:58 để chạy lên nhà trên đóng cửa chớp chống bão rồi quay xuống bưng lên cho ông Trọng lúc 21:10. Chi xác nhận thấy bà Mận đóng cửa sổ cùng mình lúc 20:58, và từ 21:30 đến 22:15 cả hai người ngồi tụng kinh cạnh bàn thờ chính điện không rời nhau nửa bước!",
              loc2: "Đạt thừa nhận anh ta có nghe phong thanh về trang gia phả gốc liên quan tới thân thế mình nhưng khẳng định không sợ sự thật. Anh có nhân chứng vững chắc: từ 21:40 đến 22:15 anh ngồi ngay hiên cửa chính sửa đèn bão và nói chuyện với anh dân quân thôn ghé đưa áo mưa tránh lũ lúc 22:02!",
              loc3: "Chi thú nhận lúc 21:20 có lén đứng ngoài cửa sổ gian thờ nghe ngóng chuyện di chúc, thấy ông Trọng vẫn còn ngồi đọc sách bình thường nên quay vào chính điện ngồi với bà Mận lúc 21:30. Cô nhớ rõ lúc 20:59 thấy Hưng từ hướng bếp sau đi lên, tay vội vã lau vào vạt áo!",
              loc4: "Ông từ cũ của làng kể ông Trọng từng dặn: 'Chữ số cuối mật mã rương gia phả là số gian thờ chính của từ đường — đúng " + p4 + " gian'. Ngoài ra đúng lúc sét đánh cúp điện 22:00–22:12, chỉ duy nhất Hưng biến mất khỏi chính điện với lý do 'ra nhà vệ sinh ngoài sân'!",
              loc5: "Anh dân quân thôn tiết lộ tuần trước có hai gã đòi nợ giang hồ về làng tìm Hưng dọa chặt tay nếu trước ngày rằm không bán được khu đất hương hỏa 40 tỷ để trả khoản nợ 15 tỷ!"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Đồng hồ sức khỏe, camera cổng & lịch sử tin nhắn",
            brief: "Bạn phụ trách đọc dữ liệu đồng hồ thông minh nạn nhân, camera pin dự phòng sân sau và tin nhắn bị xóa.",
            secret: "Từ đường cổ tưởng không có thiết bị số, nhưng ông Trọng có đeo đồng hồ theo dõi sức khỏe và mới lắp 1 chiếc camera năng lượng mặt trời ở sân sau!",
            clues: {
              loc1: "Đồng hồ đo sức khỏe trên tay ông Trọng ghi nhận nhịp thở suy yếu dồn dập từ 21:33 rồi nhịp tim dừng vĩnh viễn vào đúng 21:45 (TRƯỚC lúc sét đánh cúp điện 22:00 đúng 15 phút!).",
              loc2: "Camera chạy pin năng lượng mặt trời gắn góc sân sau ghi lại 2 khoảnh khắc chí mạng: lúc 20:58 Hưng lẻn vào kho thảo dược rồi bước vào bếp sau đúng khi bà Mận rời đi; đến 22:01 (trong đêm cúp điện nhờ chế độ hồng ngoại) bóng dáng Hưng đi thẳng tới cửa sổ sau gian thờ phụ và chỉ quay ra lúc 22:10!",
              loc3: "Tệp ghi âm cuộc gọi nhỡ trên máy bà Mận (vô tình bấm ghi lúc 21:35) thu rõ giọng bà Mận và Chi đọc kinh đều đều trong chính điện suốt 21:35–22:15; camera cổng tam quan xác nhận Đạt ngồi ở hiên trước với anh dân quân suốt 21:45–22:15!",
              loc4: "Tin nhắn đã xóa trên điện thoại Hưng khôi phục được từ bộ nhớ tạm: 'Đừng lo, đêm nay lễ cúng thất tao sẽ giải quyết xong lão già, mai họp họ tao ký bán đất trả đủ 15 tỷ!'",
              loc5: "Ghi chú trong điện thoại ông Trọng nêu công thức mở rương gia phả: '2 số đời trưởng tộc hiện tại + số dán nắp tráp thẻ bài + số gian thờ chính'."
            }
          }
        }
      };
    }

    // NHÁNH B: ĐẠT (NGHỆ NHÂN ĐÀN NHỊ) — SIẾT CỔ SỐNG BẰNG DÂY ĐÀN NHỊ + TREO XÁC GIẢ TỰ VẪN
    return {
      ...base,
      code1,
      code2: "2205",
      solution: { suspect: "Dat", method: "FiddleStrangle", motive: "Bloodline" },
      twistText: "Ánh chớp lóe sáng qua khe cửa sổ gian thờ phụ! Khi soi kỹ chốt gỗ vừa bị cậy, cả đội lạnh sống lưng thấy lớp bụi nhựa thông màu vàng nhạt (loại nhựa kéo dây đàn nhị) bám dày ngay trên chốt gỗ bên trong và trên mép hộp đàn đặt ngoài chính điện! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được rương gia phả (mã ${code1})! Bên trong có 2 bí mật đảo lộn tất cả: (1) Giấy nợ của Hưng thực ra mới chỉ là bản dự thảo vay vốn ngân hàng chứ không bị xã hội đen đe dọa; (2) Trang gia phả gốc bị xé mất suốt 25 năm vừa được ông Trọng tìm lại chứng minh <strong>Đạt</strong> KHÔNG HỀ mang máu mủ họ Nguyễn mà là con trai kẻ thù từng phóng hỏa đốt từ đường cũ 25 năm trước — suốt 2 năm qua Đạt đã lén sửa chữ trong bản chép tay gia phả mới để hợp thức hóa thân phận thừa kế cả khu đất 40 tỷ! Kèm theo là <strong>máy ghi âm nhỏ khóa mã 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Trọng bị siết cổ tắt thở."</em>`,
      lock2Title: "Máy ghi âm di chúc giấu trong rương gia phả (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc sét đánh cúp điện (22:00) và kết quả pháp y:",
      lock2Unlocked: "Giải mã máy ghi âm (22:05)! Ngay sau tiếng sét nổ ầm lúc 22:00 là tiếng cửa sổ gỗ sau lưng bật khẽ, giọng ông Trọng hốt hoảng trong bóng tối: <em>'Đạt? Mày vào đây làm gì... tao đã biết hết việc mày sửa gia phả...'</em>, lập tức vang lên tiếng dây đàn nhị rít lạnh người siết chặt quanh cổ, tiếng vùng vẫy nghẹt thở kéo dài 2 phút rồi im bặt lúc 22:05, tiếp theo là tiếng đập vỡ ấm thuốc để đánh lạc hướng!",
      fullTruth: "<strong>Đạt (Nghệ nhân đàn nhị & người chép gia phả)</strong> là hung thủ. Hắn vốn không phải người họ Nguyễn mà là con của kẻ từng gây thảm họa cho dòng họ 25 năm trước; suốt 2 năm làm người chép gia phả thuê, Đạt đã tinh vi sửa đổi phả hệ để biến mình thành người thừa kế hợp pháp của khu đất 40 tỷ. Khi ông Trọng tìm lại được trang gia phả gốc và tuyên bố sẽ vạch mặt sáng mai, Đạt chờ đúng khoảnh khắc sét đánh cúp điện lúc 22:00 để hành động. Thông thạo kết cấu gỗ của từ đường, Đạt tháo chốt cửa sổ gỗ sau gian thờ lẻn vào trong bóng tối (làm dính bụi nhựa thông đàn nhị lên chốt gỗ), dùng chính sợi dây đàn nhị chập đôi siết cổ ông Trọng từ phía sau lúc <strong>22:05</strong> khi nạn nhân đang ngà ngà buồn ngủ vì ấm trà tâm sen bình thường. Giết xong, Đạt mới treo xác lên xà ngang thấp giả tự tử và cố tình đập vỡ ấm thuốc sắc nhằm đẩy tội sang bà Mận và Hưng.",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm gian thờ & dấu vết đột nhập",
          brief: "Bạn phụ trách kiểm tra chốt cửa sổ, xà ngang, hộp đàn, kho thảo dược và các vật chứng xung quanh.",
          secret: "Ấm thuốc sắc vỡ ngay cạnh xác và bà Mận có hận thù cũ rất dễ làm cả đội sa đà vào án đầu độc — hãy soi thật kỹ dấu vết vật lý trên dây treo và cửa sổ!",
          clues: {
            loc1: "Trên chốt gỗ cửa sổ phía sau gian thờ bám rõ vết bột nhựa thông vàng nhạt đặc trưng (loại nhựa nghệ nhân hay chà lên dây kéo đàn nhị!). Chiếc ghế đẩu bị đá đổ nằm cách chân xác tới hơn 1 mét (quá xa để người tự vẫn tự đá!). Khắc chìm mặt trong chân đế lư hương: '2 số đầu rương gia phả là đời trưởng tộc hiện tại: đời " + p12 + "'.",
            loc2: "Kho thảo dược sau bếp khóa chặt nguyên vẹn không hề có vết cậy, toàn bộ thảo dược chỉ là cam thảo, táo đỏ và tâm sen lành tính — tuyệt đối KHÔNG tìm thấy bất kỳ mẩu lá ngón nào quanh bếp!",
            loc3: "Kiểm tra hộp đàn nhị của Đạt ở góc chính điện: khóa hộp không bị cạy phá nhưng thiếu đúng 1 sợi dây thép bọc lụa dự phòng, và trên cục nhựa thông trong hộp có dính một vệt máu hồng rất mảnh!",
            loc4: "Dưới bệ cửa sổ sau gian thờ in dấu đế giày vải đen cỡ 40 (đúng loại giày biểu diễn chèo của Đạt), hoàn toàn không có dấu giày da của Hưng.",
            loc5: "Trong cuốn bản thảo gia phả mới đặt trên bàn làm việc của ông Trọng có một trang giấy bị gạch đỏ chằng chịt với dòng bút phê: 'Chữ viết giả mạo — đối chiếu bản gốc sáng mai làm rõ thân phận Đạt!'"
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt treo cổ sống, siết cổ sống hay đầu độc và tính chính xác thời điểm tử vong.",
          secret: "CẢNH BÁO PHÁP Y: Quan sát cực kỹ số lượng và hướng của các rãnh dây trên cổ nạn nhân — đó là chìa khóa duy nhất phân biệt tự vẫn với án mạng dàn dựng!",
          clues: {
            loc1: "Phát hiện sống còn: Trên cổ nạn nhân có tới HAI RÃNH DÂY RÕ RỆT! Rãnh thứ nhất nằm NGANG vòng kín quanh cổ, tụ máu bầm sâu (phản ứng sống mạnh), làm gãy xương móng và gây dày đặc chấm xuất huyết Tardieu ở kết mạc mắt — bằng chứng tuyệt đối nạn nhân bị SIẾT CỔ SỐNG TỪ PHÍA SAU! Rãnh thứ hai chếch lên tai hoàn toàn nhạt màu không tụ máu — chỉ xuất hiện khi hung thủ treo xác chết lên xà giả tự vẫn! Dựa vào thân nhiệt, nạn nhân ngừng thở SAU lúc sét đánh cúp điện (22:00) đúng 5 phút!",
            loc2: "Xét nghiệm nhanh mảnh vỡ ấm thuốc sắc và dịch dạ dày ông Trọng: 100% là nước sắc tâm sen và táo đỏ giúp dễ ngủ — HOÀN TOÀN KHÔNG CÓ lá ngón hay bất kỳ chất độc nào!",
            loc3: "Trong kẽ móng tay nạn nhân vướng lại vài sợi vải lụa đen (trùng màu áo bà ba biểu diễn của Đạt) cùng bụi nhựa thông đàn nhị. Dán dưới nắp tráp thẻ bài chính điện có ghi: 'Chữ số thứ 3 rương gia phả là " + p3 + "'.",
            loc4: "Khám lòng bàn tay 4 nghi phạm: hai bàn tay Hưng và bà Mận nguyên vẹn không vết cắt; riêng lòng bàn tay phải của Đạt có một vết dây mảnh cứa sâu rỉ máu chạy ngang lòng bàn tay được anh ta băng vội bằng cao dán!",
            loc5: "Vết hoen tử thi phân bố đồng nhất sau khi treo sớm chứng tỏ xác được treo lên xà ngay chỉ 2–3 phút sau khi bị siết chết."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai từng phút trong 12 phút cúp điện và lật mở động cơ giấu kín.",
          secret: "Hưng cãi nhau rất to chuyện bán đất 40 tỷ và Chi lén rình cửa sổ — nhưng hãy kiểm tra xem AI là người hoàn toàn biến mất trong đúng 12 phút cúp điện (22:00–22:12)!",
          clues: {
            loc1: "Chi thừa nhận có lén nghe ngoài cửa sổ lúc 21:20 vì lo chuyện di chúc, nhưng từ 21:45 đến 22:20 cô ngồi thắp nến tụng kinh cùng bà Mận ngay chính điện — cả hai xác nhận không rời mắt khỏi nhau suốt thời gian mất điện!",
            loc2: "Hưng có chứng cứ ngoại phạm vững chắc vào đúng lúc cúp điện: ngay khi sét đánh lúc 22:00 làm đổ cánh cổng phụ, anh dân quân thôn chạy tới và Hưng trực tiếp ra cổng tam quan khiêng gỗ chèn cổng cùng anh dân quân liên tục từ 21:58 đến 22:15!",
            loc3: "Kẻ duy nhất hoàn toàn không có nhân chứng trong suốt 12 phút tối đen (22:00–22:12) chính là Đạt! Hắn khai ngồi một mình trong buồng chứa đồ chỉnh dây đàn, nhưng lại không giải thích được vết dây cứa rỉ máu mới tinh ngang lòng bàn tay phải!",
            loc4: "Ông từ cũ của làng kể ông Trọng từng dặn: 'Chữ số cuối mật mã rương gia phả là số gian thờ chính của từ đường — đúng " + p4 + " gian'. Ngoài ra bà Mận nhớ rõ hồi chiều thấy Đạt đứng săm soi rất lâu chốt cửa sổ gỗ phía sau gian thờ phụ.",
            loc5: "Khi bị chất vấn về trang gia phả gốc 25 năm trước, nét mặt hiền lành thường ngày của Đạt biến mất hoàn toàn, thay bằng nụ cười lạnh buốt: 'Các người biết gì về nỗi nhục sống kiếp hát rong trong khi kẻ khác ngồi mát trên 40 tỷ hương hỏa?'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Đồng hồ sức khỏe, camera sân & dữ liệu số",
          brief: "Bạn phụ trách đọc dữ liệu đồng hồ thông minh nạn nhân, camera năng lượng mặt trời và lịch sử tra cứu.",
          secret: "Camera hồng ngoại chạy pin mặt trời ở sân sau vẫn ghi hình rõ mồn một ngay cả khi cả từ đường bị sét đánh mất điện!",
          clues: {
            loc1: "Đồng hồ đo sức khỏe trên tay ông Trọng ghi nhận nhịp tim tăng vọt hỗn loạn vì giằng co lúc 22:03 rồi ngừng đập vĩnh viễn vào đúng 22:05 (SAU lúc sét đánh cúp điện 22:00 đúng 5 phút!).",
            loc2: "Camera hồng ngoại chạy pin mặt trời ở góc sân sau bắt trọn toàn bộ sự thật: suốt từ 20:50 đến 21:10 không hề có ai lạ vào bếp sau; nhưng đúng 22:01 (ngay khi mất điện), bóng dáng một người mặc áo dài cổ truyền cỡ người mảnh khảnh (Đạt) lướt nhanh tới mở chốt cửa sổ sau gian thờ phụ và chỉ chui ra lúc 22:10!",
            loc3: "Camera cổng tam quan xác nhận Hưng và anh dân quân thôn đứng cùng nhau khiêng gỗ chống cổng từ 21:58 đến 22:15; đoạn ghi âm tiếng mưa trên máy Chi cho thấy giọng Chi và bà Mận trò chuyện liên tục trong chính điện suốt 21:50–22:20!",
            loc4: "Lịch sử ảnh chụp trên điện thoại Đạt có ảnh chụp cận cảnh các mẫu chữ viết tay của ông Trọng và từ khóa tìm kiếm: 'cách bắt chước chữ Hán Nôm cổ bằng mực tàu pha trà'.",
            loc5: "Ghi chú trong điện thoại ông Trọng nêu công thức mở rương gia phả: '2 số đời trưởng tộc hiện tại + số dán nắp tráp thẻ bài + số gian thờ chính'."
          }
        }
      }
    };
  }
};
