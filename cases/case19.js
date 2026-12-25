window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case19"] = {
  id: "case19",
  order: 19,
  noLocks: true,
  formatVersion: "v1",
  menuTitle: "Vụ 19: Rạp Hát Tuồng Cổ Trăm Năm (Format v1)",
  build: function(variant, _legacyCode) {
    const base = {
      noLocks: true,
      tag: "HỒ SƠ #19 • RẠP HÁT TUỒNG CỔ TRĂM NĂM • FORMAT V1",
      title: "RẠP HÁT TUỒNG CỔ TRĂM NĂM — PHÒNG HẬU TRƯỜNG",
      intro: "Mưa đêm rằm quật ràn rạt lên mái ngói rêu phong của rạp hát Tuồng cổ hơn một trăm năm tuổi sắp bị giải tỏa bán đất. Sau suất diễn chia tay mang tên 'Hồn Kép Đêm Trăng' — vở tuồng gắn với lời đồn mặt nạ kép cổ đòi mạng — ông bầu Trần Thế Bách vào Phòng Hậu Trường số 01 khóa chốt trong, hẹn đúng 23:55 cả 4 người vào chốt hồ sơ chia tiền giải tỏa. Mưa ngập sâu cắt sóng di động, nhưng camera nội bộ và đồng hồ điện vẫn chạy bình thường. Đúng 23:55 phá cửa xông vào, cả nhóm sững người: ông Bách gục chết trước bàn gương nứt toác, mặt vẽ dở lớp phấn tuồng trắng bệch, chén nước sâm đổ loang trên sàn, căn phòng ám mùi hăng lạ và chiếc mặt nạ gỗ kép cổ rơi úp sát mặt nạn nhân.",
      timeline: [
        "22:30 — Suất diễn chia tay kết thúc; mưa bão gây ngập sâu cổng rạp và mất sóng di động. Cả 4 người (Sơn, Đào, Liêm, Thảo) đều ở lại rạp cùng ông Bách.",
        "22:55 — Ông Bách cầm hộp giấy chủ quyền rạp vào Phòng Hậu Trường số 01 nghỉ ngơi; cô Đào mang chén nước sâm nóng vào rồi quay ra, cửa phòng được chốt trong.",
        "23:05 — Nghệ sĩ Sơn mang hộp phấn mới pha và chiếc mặt nạ kép cổ vào Phòng Hậu Trường số 01 rồi rời đi lúc 23:09.",
        "23:40 — Toàn bộ rạp đột ngột sập cầu dao tối đen suốt 5 phút; giữa bóng tối vang lên tiếng trống chầu và giọng hát tuồng rợn người từ phía sân khấu trống.",
        "23:45 — Điện hậu trường sáng trở lại.",
        "23:55 — Cả 4 người gõ cửa đúng hẹn không ai đáp, phá chốt cửa và phát hiện thi thể."
      ],
      suspects: [
        {
          id: "Son",
          name: "Nghệ sĩ Sơn (Kép chính kiêm thợ pha phấn)",
          desc: "Cống hiến 20 năm giữ lửa cho rạp nhưng đứng trước nguy cơ bị gạt tên và tước bản quyền kịch bản tuồng gia truyền khi rạp bị bán. Mang hộp phấn đỏ và chiếc mặt nạ kép cổ vào phòng lúc 23:05."
        },
        {
          id: "Dao",
          name: "Cô Đào (Đào chánh, vợ kế trẻ của nạn nhân)",
          desc: "Vừa bị ông Bách phát hiện ngoại tình và dọa ly hôn đuổi ra khỏi nhà tay trắng. Chính tay cô bưng chén nước sâm nóng vào lúc 22:55 và bị thấy đi ngang hành lang gương lúc 23:18."
        },
        {
          id: "Liem",
          name: "Ông Liêm (Thợ máy hậu đài & quản kho đạo cụ)",
          desc: "Cha ông là kép hát chết thảm vì đứt cáp giàn đèn trên sân khấu này 25 năm trước trong vụ tai nạn mờ ám. Am hiểu cầu dao, máy tạo khói và khe vách sau bàn gương; ở kho đạo cụ từ 23:15 đến 23:35."
        },
        {
          id: "Thao",
          name: "Thảo (Môi giới bất động sản)",
          desc: "Bị ông Bách nắm hợp đồng ngầm gian lận định giá đất giải tỏa và ép tăng thêm 15 tỷ phút chót. Mang lọ thuốc an thần trong túi xách và lẻn vào phòng vé lục tủ hồ sơ lúc 23:30."
        }
      ],
      methods: [
        { id: "MaskCyanide", label: "Tẩm dung dịch xyanua đậm đặc vào lớp lót trong mặt nạ gỗ kép cổ và hũ phấn hóa trang gây ngộ độc cấp tính" },
        { id: "SmokeTubeCO", label: "Đấu nối ngầm ống xả máy tạo khói đốt than chứa khí CO từ kho đạo cụ xuyên khe vách sau gương vào phòng kín" },
        { id: "GinsengOverdose", label: "Pha quá liều thuốc an thần dạng lỏng vào chén nước sâm nóng gây ức chế hô hấp rồi dàn dựng lời nguyền mặt nạ" }
      ],
      motives: [
        { id: "TheaterRights", label: "Ngăn nạn nhân phá bỏ rạp cổ và cướp trắng bản quyền kịch bản tuồng gia truyền" },
        { id: "StageFallRevenge", label: "Trả thù cho người cha kép hát bị nạn nhân cố tình cắt cáp giàn đèn sát hại 25 năm trước" },
        { id: "DivorceLandDeal", label: "Tránh bị ly hôn trắng tay hoặc tiêu hủy chứng cứ gian lận hợp đồng định giá đất giải tỏa" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng Hậu Trường số 01, bàn gương, mặt nạ cổ & quanh thi thể" },
        { id: "loc2", name: "2. Hành lang gương, sảnh đón khách & quầy pha trà sâm" },
        { id: "loc3", name: "3. Bàn pha phấn hóa trang & túi đồ cá nhân của Sơn, Thảo" },
        { id: "loc4", name: "4. Kho đạo cụ sau sân khấu, máy tạo khói & tủ cầu dao tổng" },
        { id: "loc5", name: "5. Phòng vé, cánh gà sân khấu & hòm trống chầu cổ" }
      ]
    };

    // =========================================================================
    // NHÁNH A: NGHỆ SĨ SƠN — MASK CYANIDE — THEATER RIGHTS
    // =========================================================================
    if (variant === "A") {
      return {
        ...base,
        solution: { suspect: "Son", method: "MaskCyanide", motive: "TheaterRights" },
        fullTruth: "<strong>Nghệ sĩ Sơn (Kép chính)</strong> là hung thủ — pha dung dịch <strong>muối xyanua đậm đặc</strong> vào hũ phấn đỏ và tẩm ướt lớp lót trong <strong>chiếc mặt nạ gỗ kép cổ</strong> mang vào phòng lúc <strong>23:05–23:09</strong>, khiến nạn nhân trúng độc qua đường hô hấp và vết xước cạo râu tử vong lúc <strong>23:15</strong>, nhằm <strong>ngăn ông Bách phá bỏ rạp cổ và tước trắng bản quyền kịch bản tuồng gia truyền</strong>.",
        deductionSteps: [
          "Chốt thủ pháp (Pháp y + Hiện trường): Da tử thi ửng đỏ anh đào rất dễ nhầm khí CO, nhưng khí quản hoàn toàn sạch không muội than và COHb máu chỉ 4%; vách gỗ sau bàn gương đóng kín nguyên mạng nhện, máy tạo khói trong kho đã nguội ngắt từ 22:30. Ngược lại, quanh mũi miệng, vết trầy cạo râu dưới cằm và lớp lót ẩm mùi sáp đỏ trong mặt nạ cổ bốc mùi hạnh nhân đắng, dương tính mạnh với xyanua; nước sâm sạch hoàn toàn. Nạn nhân ngừng tim khung 23:13–23:17 (trước lúc sập cầu dao 23:40 hơn 20 phút).",
          "Gỡ bẫy Cô Đào & Thảo: Chén nước sâm sạch, lọ thuốc trong túi Thảo chỉ là an thần nhẹ không đủ gây tử vong cấp. Từ 23:00 đến 23:16 cả Đào và Thảo ngồi cãi nhau gay gắt tại sảnh đón khách, xác nhận ngoại phạm chéo cho nhau (Đào đi hành lang lúc 23:18 chỉ ghé nhà vệ sinh và cất thư tình; Thảo lẻn vào phòng vé lúc 23:30 là sau giờ chết 15 phút).",
          "Gỡ bẫy Ông Liêm (mồi nhiễu mất cha 25 năm trước): Biên bản cũ đúng là cho thấy cáp giàn đèn bị cưa, nhưng máy khói nguội lạnh, vách gương kín mít, tay ông Liêm chỉ dính bụi gỗ và dầu máy cũ, còn camera cửa kho ghi nhận ông ngồi sửa khung gỗ ngoài hành lang kho suốt 23:10–23:35.",
          "Bắt lỗi Nghệ sĩ Sơn bằng ghép chéo: Sơn mang mặt nạ & hũ phấn vào phòng lúc 23:05–23:09; cạnh hộp phấn đỏ trên bàn hóa trang của Sơn rơi vãi tinh thể muối xyanua trùng khớp; hòm trống chầu ở cánh gà giấu băng ghi âm tiếng hát tuồng cùng đôi găng cao su cỡ 8 dính phấn đỏ và cặn xyanua. Sơn khẳng định áo choàng đỏ rách tua kim tuyến từ chiều và chưa từng bén mảng tới tủ cầu dao — nhưng cô Đào xác nhận lúc 22:25 chào khán giả tay áo anh còn nguyên, và chùm tua chỉ đỏ kim tuyến đó đang kẹt ngay tay gạt cầu dao tổng (bị gạt lúc 23:40 để dàn dựng ma ám).",
          "Chốt động cơ: Phòng vé lưu đủ 4 hồ sơ xung đột, nhưng khi khoanh đúng Sơn, động cơ cốt lõi là hợp đồng giải tỏa tháo dỡ rạp trong 7 ngày kèm điều khoản tước sạch bản quyền kịch bản tuồng gia truyền của anh."
        ],
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm vật chứng & dấu vết",
            brief: "Đọc dấu vết tại Phòng Hậu Trường số 01, mặt nạ cổ, vách sau gương, kho đạo cụ và tủ cầu dao.",
            secret: "Đừng để mối thù 25 năm của ông Liêm làm bạn bỏ qua những sợi chỉ vương lại ở tủ cầu dao và dấu vết trên bàn pha phấn.",
            clues: {
              loc1: "Kiểm tra sau bàn gương hóa trang: vách gỗ dày kín mít, lớp giấy dán tường cổ và mạng nhện phía sau hoàn toàn nguyên vẹn, không có lỗ thông khói hay vệt muội than. Ngược lại, lớp lót trong chiếc mặt nạ gỗ kép cổ rơi sát xác vẫn còn ẩm một lớp sáp màu đỏ son bốc mùi hăng rất lạ.",
              loc2: "Ấm nước sâm ngoài quầy pha chế còn nửa ấm, đáy ấm trong veo không cặn. Dưới chân bàn thờ Tổ Nghiệp có một phong thư tình gấp vội mang nét chữ cô Đào giấu kỹ sau bát hương. Hành lang gương có vết giày cao gót chỉ dừng ở cửa nhà vệ sinh.",
              loc3: "Trên bàn pha phấn hóa trang của Sơn, lọ dung môi gốc vơi hẳn và cạnh hộp phấn màu đỏ son vương vài hạt tinh thể trắng mịn rơi vãi. Trong túi xách Thảo có 1 lọ thuốc an thần thiếu 2 viên cùng bản nháp hợp đồng định giá đất.",
              loc4: "Trong kho đạo cụ sau sân khấu, máy tạo khói đã nguội ngắt từ sau giờ diễn 22:30, đầu ống dẫn đóng bụi khô. Thế nhưng mở tủ cầu dao tổng (bị gạt sập lúc 23:40): kẹt ngay tay gạt sắt là một chùm tua chỉ thêu kim tuyến màu đỏ rực mới bị giật rách từ tay áo choàng diễn.",
              loc5: "Bên trong phòng vé xếp 4 tập hồ sơ: (1) Hợp đồng tháo dỡ rạp cổ trong 7 ngày kèm điều khoản tước trắng bản quyền kịch bản tuồng của Sơn; (2) Đơn ly hôn trắng tay nhắm vào cô Đào; (3) Hợp đồng gian lận chiết khấu của Thảo; (4) Biên bản tai nạn đứt cáp 25 năm trước của cha ông Liêm. Trong hòm trống chầu cánh gà giấu chiếc máy phát băng tiếng hát tuồng và đôi găng cao su cỡ 8 dính phấn đỏ."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất",
            brief: "Phân biệt ngộ độc xyanua, ngộ độc khí CO hay thuốc an thần và ước tính chính xác khung giờ tử vong.",
            secret: "CẢNH BÁO CHUYÊN MÔN: Cả ngộ độc xyanua lẫn ngộ độc khí CO đều làm da tử thi ửng đỏ hồng tươi! Hãy đối chiếu khí quản, COHb và mặt nạ trước khi kết luận.",
            clues: {
              loc1: "Da tử thi ửng đỏ anh đào rất dễ gây nhầm lẫn với khí CO, nhưng soi khí quản thấy niêm mạc hoàn toàn sạch muội than và chỉ số COHb máu chỉ ở mức bình thường (~4%). Ngược lại, quanh mũi miệng, vết trầy cạo râu dưới cằm và lớp lót ẩm của mặt nạ gỗ bốc mùi hạnh nhân đắng, dương tính mạnh với muối xyanua. Nạn nhân ngừng tim trong khung 23:13–23:17.",
              loc2: "Xét nghiệm nhanh ấm nước sâm ngoài quầy và vũng nước đổ dưới sàn phòng hậu trường: hoàn toàn là nước sâm sạch, âm tính với thuốc an thần hay chất độc đường uống.",
              loc3: "Các hạt tinh thể trắng rơi cạnh hộp phấn đỏ son trên bàn pha phấn của Sơn dương tính 100% với muối xyanua trùng khớp mẫu trên mặt nạ nạn nhân. Vỉ thuốc trong túi Thảo chỉ là thuốc ngủ nhẹ kê đơn thông thường, hai viên thiếu khớp ngày mua.",
              loc4: "Quan sát hai bàn tay các nghi phạm: tay ông Liêm chỉ dính dầu máy cũ và bụi gỗ sân khấu; tay cô Đào và Thảo sạch hóa chất; riêng bàn tay nghệ sĩ Sơn đúng cỡ găng số 8 và có vệt đỏ mờ còn sót sát khóe móng tay cái dù đã rửa kỹ.",
              loc5: "Đôi găng tay cao su cỡ 8 tìm thấy trong hòm trống chầu cánh gà bám cả lớp phấn đỏ son lẫn tinh thể muối xyanua trùng khớp mẫu độc chất trong mặt nạ gỗ."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn & đối chiếu ngoại phạm",
            brief: "Khai thác mâu thuẫn từng mốc 5–10 phút — cả 4 người đều có bí mật riêng đang cố che đậy.",
            secret: "Đừng tin vào ấn tượng hiền lành hay vẻ ngoài nóng nảy — hãy kiểm tra xem ai nói dối về tình trạng chiếc áo choàng diễn và hành tung lúc 23:39.",
            clues: {
              loc1: "Nghệ sĩ Sơn thừa nhận mang hộp phấn đỏ và mặt nạ kép cổ vào phòng lúc 23:05 để 'tặng kỷ niệm đêm diễn cuối' rồi ra ngoài lúc 23:09, khẳng định chưa từng lại gần tủ cầu dao hay cánh gà. Khi được hỏi vì sao tay áo choàng diễn đỏ bị mất một chùm tua kim tuyến, anh bảo bị vướng đinh cửa từ đầu giờ chiều.",
              loc2: "Cô Đào ban đầu giấu chuyện mình lén cất thư tình dưới bàn thờ Tổ lúc 23:18, nhưng khẳng định từ 23:00 đến 23:16 cô ngồi cãi nhau gay gắt với Thảo ngay tại sảnh đón khách. Cô cũng nhớ rất rõ lúc 22:25 ra chào khán giả cuối vở, hai chùm tua kim tuyến ở tay áo choàng đỏ của Sơn vẫn còn nguyên vẹn.",
              loc3: "Thảo thừa nhận từ 23:30 cô lẻn vào phòng vé lục bản hợp đồng định giá đất để tìm bằng chứng tự bảo vệ, nhưng xác nhận chéo từ 23:00 đến 23:16 cô ngồi đối chất với cô Đào ở sảnh. Ngoài ra, đúng 23:39 ngay trước lúc rạp tối om, cô thoáng thấy vạt áo choàng đỏ của Sơn đi nhanh về phía hành lang tủ cầu dao.",
              loc4: "Ông Liêm thừa nhận mình có giấu tập đơn kiện cũ dưới gầm kho đạo cụ và ở khu vực kho từ 23:10 đến 23:35 để tháo thanh gỗ khung màn sân khấu, nhưng nói thẳng ông đang giữ hồ sơ cũ để kiện ông Bách ra tòa chứ không đời nào làm bẩn sân khấu nơi cha mình từng hát.",
              loc5: "Khi đối chiếu động cơ: cô Đào lo sợ ly hôn tay trắng; Thảo căng thẳng chuyện hợp đồng 15 tỷ; ông Liêm vẫn uất ức chuyện 25 năm trước; riêng nghệ sĩ Sơn mặt đanh lại, giọng run lên đầy cay đắng khi nghe nhắc điều khoản tháo dỡ rạp trong 7 ngày và tước sạch bản quyền kịch bản tuồng cổ của anh."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Nhật ký đồng hồ, camera & thiết bị sân khấu",
            brief: "Đọc dữ liệu từ vòng tay sức khỏe nạn nhân, camera nội bộ rạp và đồng hồ điện hậu đài.",
            secret: "Mốc phút tử vong 23:15 và lịch sử tiêu thụ điện kho đạo cụ sẽ loại trừ hoàn toàn màn kịch ma ám lúc 23:40.",
            clues: {
              loc1: "Vòng tay sức khỏe trên cổ tay trái ông Bách ghi nhận nhịp tim tăng vọt hỗn loạn vào lúc 23:14 rồi tụt về 0 vĩnh viễn vào đúng 23:15 — sớm hơn cú sập cầu dao lúc 23:40 đúng 25 phút.",
              loc2: "Camera sảnh đón khách ghi hình rõ cô Đào và Thảo ngồi tranh cãi căng thẳng liên tục từ 23:00 đến 23:16; camera hành lang hậu trường ghi nghệ sĩ Sơn vào Phòng 01 lúc 23:05 mang mặt nạ và hộp phấn, rồi bước ra vội vã lúc 23:09.",
              loc3: "Tin nhắn trong điện thoại Sơn lúc 21:45 hiển thị ảnh chụp trang cuối hợp đồng bán rạp kèm điều khoản buộc bàn giao toàn bộ bản quyền kịch bản tuồng cổ và chấm dứt tên tuổi đoàn hát cũ.",
              loc4: "Camera góc hành lang cửa kho đạo cụ ghi hình ông Liêm ngồi sửa thanh gỗ khung màn ngay dưới đèn ngoài kho từ 23:10 đến 23:35. Đồng hồ điện nhánh kho đạo cụ cho thấy máy tạo khói không hề được bật sau 22:30.",
              loc5: "Nhật ký hộp cầu dao thông minh ghi nhận thao tác gạt tay ngắt điện tổng vào đúng 23:40 và đóng lại lúc 23:45; cảm biến cửa cánh gà gần hòm trống chầu cũng bật sáng vào lúc 23:41 trong bóng tối."
            }
          }
        }
      };
    }

    // =========================================================================
    // NHÁNH B: ÔNG LIÊM — SMOKE TUBE CO — STAGE FALL REVENGE
    // =========================================================================
    return {
      ...base,
      solution: { suspect: "Liem", method: "SmokeTubeCO", motive: "StageFallRevenge" },
      fullTruth: "<strong>Ông Liêm (Thợ máy hậu đài)</strong> là hung thủ — sau khi Sơn rời Phòng 01 lúc 23:09, ông lợi dụng khoảng thời gian ở một mình trong kho đạo cụ (<strong>23:15–23:35</strong>) luồn ống cao su chịu nhiệt từ <strong>máy tạo khói cải tiến đốt than</strong> xuyên qua khe nẹp bí mật sau bàn gương bơm thẳng <strong>khí CO đậm đặc</strong> khiến ông Bách tử vong lúc <strong>23:25</strong>, rồi tự sập cầu dao lúc 23:40 để rút ống phi tang, nhằm <strong>trả thù cho người cha bị ông Bách cưa cáp giàn đèn sát hại 25 năm trước</strong>.",
      deductionSteps: [
        "Chốt thủ pháp (Pháp y + Hiện trường): Da tử thi ửng đỏ anh đào (dễ nhầm xyanua), nhưng mặt nạ gỗ khô sạch không mùi hạnh nhân, phấn đỏ là màu vẽ vô hại, nước sâm sạch. Khí quản bám dày bụi muội than đen mịn và COHb máu vọt lên 71% — tử vong do ngộ độc khí CO cấp tính trong khung 23:23–23:27 (trước lúc sập cầu dao 23:40 chừng 15 phút). Sau bàn gương có tấm nẹp gỗ vừa tháo đóng lại vương muội than mới; vách sau trong kho đạo cụ có lỗ tròn nhỏ nhét giẻ đen muội; máy tạo khói vẫn còn nóng bỏng và gầm kho giấu ống cao su 3m đặc muội nối bình đốt than chế gọn.",
        "Gỡ bẫy Nghệ sĩ Sơn (mồi nhiễu mặt nạ & phấn): Lớp lót mặt nạ và hộp phấn hoàn toàn an toàn, áo choàng còn nguyên tua kim tuyến; bản phụ lục ký lúc 19:00 xác nhận ông Bách đã đồng ý trả riêng 5 tỷ và giữ nguyên bản quyền kịch bản cho Sơn; từ 23:12–23:30 Sơn ngồi uống trà tại sảnh cùng Đào và Thảo.",
        "Gỡ bẫy Cô Đào & Thảo: Cả hai ngồi cùng Sơn tại sảnh đón khách suốt khung giờ gây án 23:12–23:30 (Đào chỉ rời đi vệ sinh 2 phút lúc 23:18 và chính cô nghe tiếng máy ù ù lạ từ phía kho đạo cụ; Thảo vào phòng vé lúc 23:30 là sau giờ chết); tay cả ba sạch muội than.",
        "Bắt lỗi Ông Liêm bằng ghép chéo: Ông Liêm ở một mình trong kho đạo cụ sát lưng phòng hóa trang suốt 23:15–23:35 và biến mất đúng 5 phút sập cầu dao 23:40–23:45. Ông khẳng định không hề bật máy khói hay chạm vào cầu dao — nhưng (1) Máy tạo khói vẫn nóng bỏng và đồng hồ điện nhánh kho tăng tải liên tục 23:17–23:27; (2) Kẽ móng tay và cổ tay áo ông Liêm còn vệt muội than đen lẫn vết phồng rộp nhẹ do chạm ống nóng; (3) Tay gạt cầu dao tổng in vệt dầu máy đặc thù của bộ đồ nghề thợ máy và cạnh hòm trống chầu có mẩu băng keo bạc cách nhiệt cắt dở trùng cuộn băng trong hộp đồ nghề của ông.",
        "Chốt động cơ: Tập biên bản cũ bị ém 25 năm trước chứng minh chính ông Bách từng cưa gần đứt dây cáp giàn đèn sát hại cha ông Liêm để chiếm rạp, và việc rạp sắp bị đập bỏ đồng nghĩa dấu tích tội ác cũ sắp bị xóa vĩnh viễn."
      ],
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm vật chứng & dấu vết",
          brief: "Đọc dấu vết tại Phòng Hậu Trường số 01, khe vách sau gương, kho đạo cụ, máy khói và tủ cầu dao.",
          secret: "Chiếc mặt nạ kép cổ rơi sát mặt nạn nhân dễ kéo mọi nghi ngờ về phía nghệ sĩ Sơn — hãy soi thật kỹ khe hẹp sau bàn gương và nhiệt độ thiết bị trong kho đạo cụ.",
          clues: {
            loc1: "Lớp lót trong chiếc mặt nạ gỗ kép cổ khô ráo sạch sẽ, không có sáp ẩm hay mùi hăng lạ. Tuy nhiên khi soi đèn vào khe hẹp sau bàn gương hóa trang, một tấm nẹp gỗ nhỏ vừa bị tháo đóng lại còn vương đầy lớp muội than đen mịn mới bám, và mặt kính gương có dấu tay nạn nhân cào trượt dài xuống.",
            loc2: "Ấm nước sâm ngoài quầy sạch hoàn toàn, không cặn lạ. Hành lang gương có dấu giày cao gót của cô Đào đi qua lúc 23:18 nhưng chỉ rẽ vào nhà vệ sinh rồi quay lại sảnh ngay.",
            loc3: "Bàn pha phấn hóa trang của Sơn chỉ có màu vẽ sân khấu thông thường, không có tinh thể lạ; tay áo choàng đỏ của Sơn còn nguyên vẹn chùm tua kim tuyến. Trong túi Thảo chỉ có lọ thuốc an thần nhẹ thiếu 2 viên khớp ngày mua.",
            loc4: "Trong kho đạo cụ áp sát lưng Phòng 01: máy tạo khói hậu đài vẫn còn nóng bỏng dù vở diễn đã tan hơn một tiếng! Mặt sau vách gỗ ngăn sang phòng hóa trang có lỗ tròn nhỏ nhét giẻ che vội đen kịt muội than; giấu dưới gầm bục kho là đoạn ống cao su chịu nhiệt 3m đặc muội nối bình đốt than chế gọn cùng loa nhỏ cài băng tiếng hát tuồng. Trên tay gạt cầu dao tổng dính vệt dầu máy đen đặc.",
            loc5: "Trong phòng vé có 4 tài liệu: (1) Phụ lục mới ký chiều nay xác nhận ông Bách giữ nguyên bản quyền kịch bản và đền bù riêng 5 tỷ cho Sơn; (2) Biên bản cũ bị ém nhẹm chứng minh 25 năm trước dây cáp giàn đèn giết chết cha ông Liêm bị chính ông Bách cưa gần đứt; (3) Đơn ly hôn với cô Đào; (4) Hợp đồng gian lận của Thảo. Cạnh hòm trống chầu cánh gà rơi mẩu băng keo cách nhiệt màu bạc cắt dở trùng cuộn băng trong hộp đồ nghề của ông Liêm."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất",
          brief: "Phân biệt ngộ độc khí CO với xyanua hay thuốc an thần và xác định chính xác khung giờ tử vong.",
          secret: "CẢNH BÁO CHUYÊN MÔN: Cả ngộ độc khí CO lẫn xyanua đều làm da tử thi có sắc đỏ anh đào! Hãy dựa vào muội khí quản và chỉ số COHb máu để chốt đúng thủ pháp.",
          clues: {
            loc1: "Mặt nạ gỗ và lớp phấn vẽ trên mặt nạn nhân hoàn toàn vô hại, không mùi hạnh nhân và âm tính với xyanua. Ngược lại, trong khí quản tử thi bám đầy bụi muội than đen mịn và xét nghiệm máu cho chỉ số COHb lên tới 71% — tử vong do ngộ độc khí CO cấp tính. Mùi hăng khó chịu trong phòng là mùi khói than ẩm. Nạn nhân ngừng thở khung 23:23–23:27.",
            loc2: "Thử nhanh ấm nước sâm và vũng nước đổ dưới sàn phòng hậu trường: hoàn toàn sạch, không có thuốc an thần hay độc tố; nạn nhân làm đổ chén nước khi choáng váng lao ra cửa tìm không khí.",
            loc3: "Kiểm tra toàn bộ hũ phấn đỏ và dung môi trên bàn hóa trang của Sơn: 100% nguyên liệu sân khấu an toàn, không chứa độc chất hay muối xyanua.",
            loc4: "Lớp muội than ẩm bám trong lòng đoạn ống cao su 3m dưới gầm kho đạo cụ trùng khớp hoàn toàn mẫu muội tìm thấy trong khí quản nạn nhân và khe tấm nẹp sau bàn gương.",
            loc5: "Quan sát hai bàn tay 4 nghi phạm dưới ánh đèn: tay Sơn, cô Đào và Thảo đều sạch muội than; riêng trong kẽ móng tay và cổ tay áo ông Liêm vẫn còn vệt muội than đen mịn, kèm một vết đỏ phồng rộp nhẹ mặt trong cổ tay do vừa chạm vào ống kim loại nóng."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn & đối chiếu ngoại phạm",
          brief: "Đối chiếu từng khoảng thời gian từ 23:05 đến 23:45 để bóc tách lớp vỏ bọc 'lời nguyền hậu trường'.",
          secret: "Việc Sơn vào phòng lúc 23:05 và Đào đi ngang hành lang lúc 23:18 rất dễ đánh lạc hướng — hãy đối chiếu xem ai thực sự vắng mặt suốt khung 23:15–23:35 và 5 phút mất điện 23:40–23:45.",
          clues: {
            loc1: "Nghệ sĩ Sơn thừa nhận mang mặt nạ vào lúc 23:05 và ra lúc 23:09, nhưng giải thích chiều nay ông Bách đã chịu ký phụ lục giữ nguyên bản quyền kịch bản và đền bù riêng 5 tỷ nên hai người không còn mâu thuẫn lớn. Ngay sau 23:12 anh ngồi uống trà cùng Đào và Thảo ở sảnh.",
            loc2: "Cô Đào và Thảo xác nhận chéo hoàn toàn: từ 23:12 đến 23:30 cả ba (Sơn, Đào, Thảo) ngồi chung tại sảnh đón khách nói chuyện về tương lai đoàn tuồng; cô Đào chỉ rời chỗ đi vệ sinh đúng 2 phút lúc 23:18 và khi đi ngang hành lang gương, cô nghe loáng thoáng tiếng máy khói ù ù rất lạ vọng ra từ kho đạo cụ.",
            loc3: "Thảo thừa nhận tới 23:30 mới rời sảnh lẻn vào phòng vé lục bản hợp đồng định giá đất. Cả Sơn, Đào và Thảo đều khẳng định suốt 5 phút mất điện tối om (23:40–23:45) cả ba đứng gọi nhau ngay tại sảnh đón khách, chỉ duy nhất ông Liêm không thấy tăm hơi.",
            loc4: "Ông Liêm khẳng định từ 23:15 đến 23:35 ông chỉ ngồi trong kho đạo cụ thu dọn dây cáp trong bóng tối, tuyệt đối không hề bật máy tạo khói và lúc 23:40 đang đi kiểm tra đường ống nước mưa phía sau sân khấu. Khi được hỏi về vết phồng rộp trên cổ tay, ông vội bảo bị bỏng nước sôi từ buổi chiều.",
            loc5: "Khi bị nhắc đến việc rạp hát sắp bị đập bỏ trong vài ngày tới, ông Liêm trầm mặt hẳn xuống, ánh mắt đỏ vằn khi nhắc tên người cha kép hát ngã chết trên sân khấu này 25 năm trước — ông bảo nếu rạp sập xuống thì dấu tích tội ác xưa coi như bị chôn vùi vĩnh viễn."
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Nhật ký đồng hồ, camera sảnh & điện năng kho",
          brief: "Đọc dữ liệu vòng tay sức khỏe nạn nhân, camera sảnh và đồng hồ điện nhánh kho đạo cụ.",
          secret: "Mốc sụt giảm SpO2 lúc 23:20 và biểu đồ tiêu thụ điện kho đạo cụ sẽ khớp chính xác từng phút với khung thời gian gây án.",
          clues: {
            loc1: "Vòng tay sức khỏe trên cổ tay trái ông Bách ghi nhận nồng độ oxy máu (SpO2) vẫn ổn định đến 23:19, bắt đầu tụt dốc kinh hoàng từ 23:20 và tim ngừng đập vĩnh viễn vào đúng 23:25 — sớm hơn cú sập cầu dao lúc 23:40 đúng 15 phút.",
            loc2: "Camera sảnh đón khách ghi hình rõ nghệ sĩ Sơn, cô Đào và Thảo cùng ngồi trong khung hình liên tục từ 23:12 đến 23:30 (cô Đào chỉ rời khung đi vệ sinh 2 phút lúc 23:18 rồi quay lại ngay).",
            loc3: "Tin nhắn trong điện thoại Sơn lúc 19:00 có đính kèm ảnh chụp bản phụ lục ông Bách đã ký giữ trọn bản quyền kịch bản tuồng cổ và khoản đền bù riêng 5 tỷ cho anh.",
            loc4: "Nhật ký đồng hồ điện thông minh nhánh kho đạo cụ ghi nhận công suất tăng vọt bất thường liên tục từ 23:17 đến 23:27 (khớp đúng công suất máy tạo khói hậu đài), và tới 23:40 cầu dao tổng bị gạt tay ngắt điện suốt 5 phút.",
            loc5: "Cảm biến cửa kho đạo cụ mở vào lúc 23:15, đóng kín tới 23:35 mới mở ra, rồi lại mở gấp thêm một lần nữa trong bóng tối vào lúc 23:41–23:44 đúng lúc có tiếng băng hát tuồng phát ra từ cánh gà."
          }
        }
      }
    };
  }
};
