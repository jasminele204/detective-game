window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case19"] = {
  id: "case19",
  order: 19,
  menuTitle: "Vụ 19: Rạp Hát Tuồng Cổ Trăm Năm — Phòng Hậu Trường",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #19 • TÂM LINH • RẠP HÁT TUỒNG CỔ TRĂM NĂM",
      title: "RẠP HÁT TUỒNG CỔ TRĂM NĂM — PHÒNG HẬU TRƯỜNG",
      intro: "Cơn mưa đêm rằm quật ràn rạt lên mái ngói rêu phong của rạp hát Tuồng cổ hơn một trăm năm tuổi sắp bị phá bỏ bán đất. Sau suất diễn chia tay mang tên 'Hồn Kép Đêm Trăng' — vở tuồng tương truyền gắn với lời nguyền mặt nạ kép cổ đòi mạng — ông bầu Trần Thế Bách vào Phòng Hậu Trường số 01 (Phòng Hóa Trang Tổ Nghiệp) khóa trái cửa, hẹn đúng 23:55 cả 4 người vào ký giấy chia tiền giải tỏa. Thế nhưng đến giờ hẹn phá cửa xông vào, ông Bách đã gục chết trước bàn gương nứt toác, mặt vẽ dở lớp phấn tuồng trắng bệch, chén nước sâm đổ loang lổ, căn phòng ám mùi hăng lạ và chiếc mặt nạ gỗ kép cổ rơi úp ngay sát khuôn mặt nạn nhân.",
      timeline: [
        "22:30 — Suất diễn cuối cùng kết thúc; mưa bão làm ngập sâu cổng rạp và mất sóng điện thoại. Cả 4 người (Sơn, Đào, Liêm, Thảo) đều ở lại trong rạp cùng ông Bách.",
        "22:55 — Ông Bách cầm hộp giấy chủ quyền rạp vào Phòng Hậu Trường số 01 đóng kín cửa để tẩy trang và nghỉ ngơi, hẹn đúng 23:55 cả nhóm vào chốt hồ sơ giải tỏa.",
        "23:40 — Toàn bộ rạp đột ngột sập cầu dao tối đen suốt 5 phút; giữa bóng tối vang lên tiếng trống chầu và giọng hát tuồng rợn người từ phía sân khấu trống.",
        "23:45 — Đèn hậu trường sáng trở lại bình thường.",
        "23:55 — Cả 4 người gõ cửa phòng hậu trường đúng hẹn, phá chốt cửa và phát hiện thi thể."
      ],
      suspects: [
        { id: "Son", name: "Nghệ sĩ Sơn (Kép chính kiêm thợ pha phấn tuồng)", desc: "Cống hiến 20 năm giữ lửa cho rạp nhưng sắp bị ông Bách gạt tên, tước sạch bản quyền kịch bản tuồng cổ để bán đất. Mang hộp phấn son mới pha và chiếc mặt nạ kép cổ vào phòng hậu trường lúc 23:05." },
        { id: "Dao", name: "Cô Đào (Đào chánh, vợ kế trẻ của nạn nhân)", desc: "Vừa bị ông Bách phát hiện ngoại tình và dọa ly hôn đuổi khỏi nhà tay trắng. Chính tay cô bưng chén nước sâm nóng vào cho ông lúc 22:55 và bị thấy đi ngang hành lang gương lúc 23:18." },
        { id: "Liem", name: "Ông Liêm (Thợ máy hậu đài & quản kho đạo cụ)", desc: "Cha ông từng là kép hát chết thảm vì đứt cáp giàn đèn ngay trên sân khấu này 25 năm trước trong vụ tai nạn mờ ám. Am hiểu toàn bộ cầu dao, đường ống máy khói và khe vách sau bàn gương; biến mất trong kho đạo cụ từ 23:15 đến 23:35." },
        { id: "Thao", name: "Thảo (Môi giới bất động sản)", desc: "Đang bị ông Bách nắm hợp đồng ngầm gian lận định giá đất rạp và đòi ép tăng thêm 15 tỷ phút chót. Mang lọ thuốc an thần mạnh trong túi xách và lén lẻn vào phòng vé lục tủ hồ sơ lúc 23:30." }
      ],
      methods: [
        { id: "MaskCyanide", label: "Tẩm dung dịch xyanua đậm đặc vào lớp lót trong mặt nạ gỗ kép cổ và hũ phấn hóa trang gây trúng độc cấp tính" },
        { id: "SmokeTubeCO", label: "Đấu nối ngầm ống xả máy tạo khói chứa khí độc CO từ kho đạo cụ xuyên qua khe vách sau gương vào phòng hóa trang kín" },
        { id: "GinsengOverdose", label: "Pha quá liều thuốc an thần dạng lỏng vào chén nước sâm nóng rồi rắc phấn tuồng dàn dựng lời nguyền ma ám" }
      ],
      motives: [
        { id: "TheaterRights", label: "Ngăn nạn nhân bán đất phá bỏ rạp cổ và cướp trắng bản quyền kịch bản tuồng gia truyền" },
        { id: "StageFallRevenge", label: "Trả thù cho người cha kép hát bị nạn nhân cố tình cắt dây cáp giàn đèn sát hại 25 năm trước" },
        { id: "DivorceLandDeal", label: "Tránh bị ly hôn trắng tay hoặc tiêu hủy bằng chứng gian lận hợp đồng định giá đất giải tỏa" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng Hậu Trường số 01, bàn gương, mặt nạ cổ & quanh thi thể" },
        { id: "loc2", name: "2. Hành lang gương, bàn thờ Tổ Nghiệp & quầy pha trà sâm" },
        { id: "loc3", name: "3. Bàn pha phấn hóa trang & túi đồ cá nhân của Sơn, Thảo" },
        { id: "loc4", name: "4. Kho đạo cụ sau sân khấu, máy tạo khói & tủ cầu dao tổng" },
        { id: "loc5", name: "5. Phòng vé, cánh gà sân khấu & hòm trống chầu cổ" }
      ],
      lock1Title: "Rương gỗ sơn son khóa đồng dưới bàn thờ Tổ Nghiệp (Khóa 4 chữ số)",
      lock1Prompt: "Ghép đúng 4 chữ số mật mã từ hồ sơ điều tra của nhóm (chú ý đúng vị trí từng chữ số):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2315",
        solution: { suspect: "Son", method: "MaskCyanide", motive: "TheaterRights" },
        twistText: "Gió bão quật tung cánh cửa gỗ sau cánh gà sân khấu! Lăn từ trong thùng trống chầu cổ ra ngoài là một chiếc máy ghi âm mini vẫn đang cài băng tiếng hát tuồng rợn người cùng một đôi găng tay cao su mỏng dính vết phấn đỏ và mùi hạnh nhân đắng nồng nặc. Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được rương gỗ Tổ Nghiệp (mã ${code1})! Bên trong có 2 hồ sơ giấu kín: (1) Biên bản điều tra cũ bị ém nhẹm cho thấy 25 năm trước giàn đèn rơi chết cha <strong>Ông Liêm</strong> đúng là do dây cáp bị cưa đứt; (2) Hợp đồng bán rạp đã ký đóng dấu buộc tháo dỡ rạp cổ trong 7 ngày tới, kèm giấy tước toàn bộ bản quyền kịch bản gia truyền của <strong>Nghệ sĩ Sơn</strong>! Kèm theo là <strong>điện thoại dự phòng khóa 4 số</strong> dán mảnh giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Bách ngừng tim."</em>`,
        lock2Title: "Điện thoại dự phòng trong rương Tổ Nghiệp (HHMM)",
        lock2Prompt: "Suy luận mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa vào giờ sập cầu dao (23:40) và báo cáo pháp y:",
        lock2Unlocked: "Giải mã điện thoại (23:15)! Tin nhắn thoại ông Bách thu dở lúc 23:14 với hơi thở đứt quãng đầy kinh hãi: <em>'Sơn vừa đưa cái mặt nạ kép cổ với hũ phấn bảo thử vai... vừa úp lên mặt đã thấy mùi hạnh nhân xộc thẳng vào mũi miệng, vết xước cằm rát bỏng... chân tay cứng đờ rồi...'</em> kèm tiếng chén sâm đổ vỡ đúng 23:15!",
        fullTruth: "<strong>Nghệ sĩ Sơn (Kép chính)</strong> là hung thủ. Dù cô Đào, ông Liêm và Thảo đều có động cơ sâu sắc và hành tung lén lút trong đêm mưa, kẻ ra tay lúc <strong>23:15</strong> chính là Sơn. Hay tin ông Bách sắp đập bỏ rạp tuồng trăm năm và chiếm đoạt bản quyền kịch bản gia truyền, Sơn pha dung dịch muối xyanua đậm đặc vào hũ sáp hóa trang đỏ và tẩm ướt miếng lót bên trong chiếc mặt nạ gỗ kép cổ. Lúc 23:05, anh mang vào Phòng Hậu Trường số 01 thuyết phục ông Bách thử mặt nạ chụp ảnh kỷ niệm đêm diễn cuối rồi rời đi lúc 23:09. Chỉ vài phút sau, hơi và dung dịch xyanua ngấm qua vết xước cạo râu cùng đường hô hấp khiến ông Bách tử vong đúng <strong>23:15</strong>. Đến 23:40, Sơn tự gạt cầu dao tổng tạo 5 phút tối om (để vướng sợi tua áo tuồng đỏ) và bật băng ghi âm tiếng hát tuồng trong hòm trống chầu nhằm tung hỏa mù 'lời nguyền hậu trường', đồng thời phi tang đôi găng tay dính độc.",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm vật chứng & dấu vết",
            brief: "Bạn phụ trách đọc dấu vết tại Phòng Hậu Trường số 01, mặt nạ cổ, khe vách sau gương, kho đạo cụ và tủ cầu dao.",
            secret: "Trước giờ bạn luôn kính trọng sự tận tụy của nghệ sĩ Sơn và nghi ông Liêm hơn vì mối thù 25 năm trước — hãy kiểm tra thật kỹ mặt nạ gỗ và khe vách sau bàn gương!",
            clues: {
              loc1: "Kiểm tra kỹ sau bàn gương hóa trang: vách gỗ dày kín mít, lớp giấy dán tường cổ và mạng nhện phía sau hoàn toàn nguyên vẹn, không hề có lỗ thông khói hay muội than! Ngược lại, mặt trong chiếc mặt nạ gỗ kép cổ rơi cạnh xác vẫn còn ẩm một lớp dung dịch sáp đỏ bốc mùi hăng rất lạ. Dưới chân gương khắc rõ: '2 số đầu rương Tổ Nghiệp là năm mở rạp cổ (2 số cuối): " + p12 + "'.",
              loc2: "Ấm nước sâm ngoài quầy pha chế còn nửa ấm, đáy ấm trong veo không hề có cặn thuốc lạ. Dọc hành lang gương có dấu giày cao gót của cô Đào đi qua lúc 23:18 nhưng chỉ dừng ở cửa phòng vệ sinh.",
              loc3: "Trên bàn pha phấn hóa trang của Sơn, lọ dung môi gốc bị vơi hẳn và cạnh hộp phấn màu đỏ son có vài hạt tinh thể trắng mịn rơi vãi. Trong túi xách của Thảo có 1 lọ thuốc an thần mất 2 viên cùng tập hợp đồng môi giới đất.",
              loc4: "Trong kho đạo cụ sau sân khấu, máy tạo khói đã nguội ngắt từ sau giờ diễn 22:30, đầu ống dẫn đóng bụi khô. Thế nhưng mở tủ cầu dao tổng (bị gạt sập lúc 23:40): kẹt ngay tay gạt sắt là một sợi tua chỉ thêu kim tuyến màu đỏ rực — rách ra từ tay áo choàng diễn của nghệ sĩ Sơn!",
              loc5: "Bên trong phòng vé có dấu vân tay mới của Thảo trên tập hồ sơ định giá đất. Cạnh hòm trống chầu ở cánh gà có vết phấn đỏ mới quệt lên thành gỗ."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất",
            brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (ngộ độc xyanua từ mặt nạ/phấn, ngạt khí CO từ máy khói hay thuốc an thần) và xác định chính xác giờ chết.",
            secret: "CẢNH BÁO CHUYÊN MÔN: Cả ngộ độc xyanua lẫn ngộ độc khí CO đều làm sắc da nạn nhân ửng đỏ hồng! Đừng kết luận vội nếu chưa kiểm tra khí quản và mặt nạ!",
            clues: {
              loc1: "Kết luận cốt lõi: Da tử thi ửng đỏ hồng tươi, NHƯNG niêm mạc khí quản hoàn toàn sạch — không hề có hạt muội than hay dấu hiệu ngạt khí CO! Ngược lại, quanh mũi miệng, vết trầy cạo râu dưới cằm và lớp lót trong chiếc mặt nạ gỗ bốc lên mùi hạnh nhân đắng cực sắc — dương tính cực mạnh với ĐỘC CHẤT XYANUA đậm đặc! Dựa trên độ nguội tử thi, nạn nhân đã chết TRƯỚC lúc sập cầu dao (23:40) đúng 25 phút!",
              loc2: "Thử nhanh mẫu nước sâm trong ấm ngoài quầy và vũng nước đổ dưới sàn phòng hậu trường: hoàn toàn sạch, không chứa thuốc an thần hay độc tố.",
              loc3: "Xét nghiệm các hạt tinh thể trắng rơi cạnh hộp phấn màu đỏ son trên bàn hóa trang của Sơn: trùng khớp 100% muối xyanua tìm thấy trên mặt nạ nạn nhân! Riêng thuốc trong túi Thảo chỉ là thuốc an thần nhẹ không đủ gây tử vong cấp. Dán dưới đáy hộp phấn chính có mảnh giấy nhớ của ông Bách ghi: 'Số thứ 3 rương Tổ Nghiệp: " + p3 + "'.",
              loc4: "Kiểm tra hai bàn tay của ông Liêm: chỉ dính dầu máy bôi trơn cũ và bụi gỗ sân khấu, hoàn toàn không có vết hóa chất hay phấn đỏ.",
              loc5: "Đôi găng tay cao su văng ra từ hòm trống chầu dính cả dấu phấn đỏ lẫn cặn xyanua trùng khớp hoàn toàn — cỡ găng tay số 8 khớp bàn tay nghệ sĩ Sơn!"
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách khai thác mâu thuẫn lời khai từng khoảng 5–10 phút và động cơ giấu kín của 4 nghi phạm.",
            secret: "Mối thù mất cha của ông Liêm khiến ông ta trông rất đáng ngờ — đừng để cảm tính bỏ qua lời khai vòng vo của những người còn lại!",
            clues: {
              loc1: "Sơn thừa nhận có mang hộp phấn mới và mặt nạ kép cổ vào phòng hậu trường lúc 23:05 để 'tặng kỷ niệm đêm diễn cuối' rồi rời đi lúc 23:09, khẳng định mình không hề quay lại cánh gà hay tủ cầu dao. Khi bị hỏi vì sao tay áo choàng đỏ bị tước mất chùm tua kim tuyến, Sơn lắp bắp đổ cho va vào cánh cửa từ chiều — nhưng cô Đào khẳng định lúc 22:25 chào khán giả cuối vở, tay áo anh ta còn nguyên vẹn!",
              loc2: "Cô Đào thú nhận lúc 22:55 mang nước sâm vào và lúc 23:18 có đi ngang hành lang gương, nhưng từ 23:00 đến 23:16 cô ngồi cãi nhau với Thảo ngay tại sảnh đón khách về chuyện tiền giải tỏa — cả hai xác nhận ngoại phạm cho nhau vào đúng phút án mạng!",
              loc3: "Thảo thừa nhận lúc 23:30 có lẻn vào phòng vé tìm bản hợp đồng định giá đất để xóa phần chiết khấu ngầm, nhưng thề chưa từng chạm vào cửa Phòng Hậu Trường số 01.",
              loc4: "Bác bảo vệ già trước khi ra cổng trú mưa hồi 21:00 có dặn: 'Chữ số cuối cùng của rương Tổ Nghiệp ông Bách đặt theo số chiếc mặt nạ tuồng cổ treo trên bàn thờ Tổ — đúng " + p4 + " chiếc'. Ngoài ra, đúng 23:39 trước khi rạp tối om, Thảo thấy bóng áo choàng đỏ của Sơn đi nhanh về phía tủ cầu dao tổng!",
              loc5: "Ông Liêm không giấu sự căm hận chuyện 25 năm trước, nhưng ông nói thẳng: 'Tôi giữ hết bằng chứng cũ để kiện lão ra tòa cho thân bại danh liệt, không đời nào làm bẩn sân khấu nơi cha tôi từng đứng hát'."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Dữ liệu thiết bị & camera hậu trường",
            brief: "Bạn phụ trách trích xuất vòng tay sức khỏe nạn nhân, camera hành lang hậu trường và nhật ký thiết bị sân khấu.",
            secret: "Hệ thống lưu trữ ngoại tuyến của rạp sắp đầy bộ nhớ — hãy chia sẻ chính xác từng mốc phút để khóa chặt ngoại phạm của cả 4 người!",
            clues: {
              loc1: "Đồng hồ sức khỏe trên cổ tay trái ông Bách ghi nhận nhịp tim tăng vọt hỗn loạn lúc 23:14 rồi tụt về 0 vĩnh viễn vào đúng 23:15 (trước lúc sập cầu dao 23:40 đúng 25 phút).",
              loc2: "Camera hành lang hậu trường ghi rõ nghệ sĩ Sơn là người cuối cùng bước vào Phòng Hậu Trường số 01 lúc 23:05 mang theo chiếc mặt nạ gỗ và hộp phấn đỏ, rồi khép cửa bước ra vội vã lúc 23:09 với đôi găng tay cao su nhét nửa chừng trong túi áo.",
              loc3: "Tin nhắn trong điện thoại Sơn cho thấy lúc 21:45 anh nhận được ảnh chụp hợp đồng bán rạp kèm điều khoản xóa bỏ toàn bộ tên tuổi và bản quyền kịch bản tuồng cổ của anh.",
              loc4: "Camera giám sát cửa kho đạo cụ chứng minh ông Liêm hoàn toàn ngoại phạm vào phút án mạng: từ 23:10 đến 23:35 ông ngồi sửa lại thanh gỗ khung màn sân khấu ngay dưới đèn hành lang kho, không hề động tới máy tạo khói hay bức vách sau phòng hóa trang!",
              loc5: "Ghi chú mã hóa trên máy tính bảng nạn nhân giải thích cấu trúc mã rương Tổ Nghiệp: '2 số cuối năm mở rạp khắc dưới gương + số dán dưới đáy hộp phấn chính + số mặt nạ treo trên bàn thờ Tổ'."
            }
          }
        }
      };
    }

    // CASE 19 - VARIANT B (ÔNG LIÊM — ĐẤU ỐNG MÁY KHÓI BƠM KHÍ CO XUYÊN VÁCH SAU GƯƠNG)
    return {
      ...base,
      code1,
      code2: "2325",
      solution: { suspect: "Liem", method: "SmokeTubeCO", motive: "StageFallRevenge" },
      twistText: "Một tấm ván gỗ dưới gầm bục kho đạo cụ bật mở do nước mưa dột làm phồng gỗ! Giấu kín bên dưới là một đoạn ống cao su chịu nhiệt dài 3 mét đen kịt muội khói than vừa bị rút vội, nối với một bình đốt than tổ ong chế gọn cùng chiếc loa nhỏ cài băng tiếng hát tuồng ma quái. Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được rương gỗ Tổ Nghiệp (mã ${code1})! Bên trong có 2 bí mật rúng động: (1) Bản phụ lục mới ký chiều nay xác nhận ông Bách đã đồng ý trả riêng 5 tỷ và giữ trọn bản quyền kịch bản tuồng cổ cho nghệ sĩ Sơn; (2) Tập nhật ký cũ cùng biên bản bị ém nhẹm chứng minh 25 năm trước chính ông Bách đã cố tình cưa gần đứt dây cáp giàn đèn khiến cha của <strong>Ông Liêm</strong> rơi tử vong để độc chiếm rạp hát! Kèm theo là <strong>điện thoại dự phòng khóa 4 số</strong> dán mảnh giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Bách ngừng tim."</em>`,
      lock2Title: "Điện thoại dự phòng trong rương Tổ Nghiệp (HHMM)",
      lock2Prompt: "Suy luận mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa vào giờ sập cầu dao (23:40) và báo cáo pháp y:",
      lock2Unlocked: "Giải mã điện thoại (23:25)! Đoạn ghi âm khẩn cấp vô tình bấm nhầm lúc 23:24 vang lên tiếng ho sặc sụa đầy ám ảnh kèm tiếng rít khẽ phát ra từ sau bàn gương: <em>'Mùi khói gì ngạt thở thế này... từ sau tấm gương phả ra... đầu quay cuồng quá... chốt cửa nặng quá không vặn nổi...'</em> rồi tiếng chén sâm vỡ choang và tiếng cơ thể đổ gục lúc 23:25!",
      fullTruth: "<strong>Ông Liêm (Thợ máy hậu đài)</strong> là hung thủ. Hai mươi lăm năm trước cha ông bị ông Bách cố tình cưa cáp giàn đèn giết hại ngay trên sân khấu rạp tuồng để cướp quyền quản lý. Biết rạp sắp bị phá bỏ xóa sạch dấu tích tội ác xưa, ông Liêm đợi ngay sau khi Sơn rời Phòng Hậu Trường số 01 lúc 23:09 (tạo vỏ bọc nghi phạm hoàn hảo) liền chui vào kho đạo cụ từ 23:15 đến 23:35. Tận dụng khe hở bí mật sau bàn gương hóa trang, ông luồn ống dẫn nối máy tạo khói cải tiến đốt than kín bơm thẳng khí CO đậm đặc vào phòng hóa trang đóng kín, khiến ông Bách choáng váng ngộ độc khí CO tử vong đúng <strong>23:25</strong>. Lúc 23:40, ông Liêm chủ động sập cầu dao tổng 5 phút (bật loa giả tiếng trống chầu và giọng hát tuồng rợn người) để tháo rút ống khói, bịt lại vách gương và giấu tang vật dưới gầm kho.",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm vật chứng & dấu vết",
          brief: "Bạn phụ trách đọc dấu vết tại Phòng Hậu Trường số 01, khe vách sau gương, kho đạo cụ, máy tạo khói và tủ cầu dao.",
          secret: "Chiếc mặt nạ cổ rơi ngay sát mặt nạn nhân rất dễ khiến bạn nghĩ ngay tới nghệ sĩ Sơn — hãy kiểm tra thật kỹ phía sau bàn gương và kho đạo cụ!",
          clues: {
            loc1: "Phát hiện rùng mình: Lớp lót trong chiếc mặt nạ gỗ kép cổ hoàn toàn khô ráo sạch sẽ, không hề có hóa chất lạ! Nhưng khi soi đèn khe hẹp sau bàn gương hóa trang, một tấm nẹp gỗ nhỏ vừa bị tháo đóng lại còn vương đầy muội than đen mịn mới bám, và mặt kính gương có dấu vết tay nạn nhân cào trượt xuống! Dưới chân gương khắc rõ: '2 số đầu rương Tổ Nghiệp là năm mở rạp cổ (2 số cuối): " + p12 + "'.",
            loc2: "Ấm nước sâm ngoài quầy sạch hoàn toàn, không cặn thuốc. Hành lang gương có vết giày của cô Đào đi qua lúc 23:18 nhưng cửa phòng hóa trang lúc đó đóng kín im lìm.",
            loc3: "Kiểm tra bàn pha phấn hóa trang của Sơn: toàn bộ hộp phấn đỏ và dung môi đều là màu vẽ sân khấu bình thường, không có tinh thể độc nào. Áo choàng đỏ của Sơn còn nguyên tua kim tuyến không rách. Túi Thảo chỉ có vỉ thuốc an thần thông thường.",
            loc4: "Chấn động trong kho đạo cụ sát lưng Phòng Hậu Trường số 01: Máy tạo khói hậu đài vẫn còn NÓNG BỎNG dù vở diễn đã tan hơn 1 tiếng! Mặt sau vách gỗ ngăn sang phòng hóa trang có một lỗ tròn nhỏ vừa được nhét giẻ che lại, xung quanh đen kịt muội than, và trên tay gạt cầu dao tổng (bị sập lúc 23:40) in rõ dấu vân tay dính dầu mỡ đen của ông Liêm!",
            loc5: "Dưới gầm hòm trống chầu ở cánh gà có mẩu băng keo cách nhiệt màu bạc cắt dở — trùng khớp hoàn toàn cuộn băng keo trong hộp đồ nghề thợ máy của ông Liêm."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất",
          brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (độc xyanua trên mặt nạ, ngộ độc khí CO hay thuốc an thần) và tính chính xác giờ chết.",
          secret: "CẢNH BÁO CHUYÊN MÔN: Cả ngộ độc khí CO lẫn xyanua đều làm da tử thi có sắc đỏ anh đào! Hãy đọc thật kỹ xét nghiệm máu COHb và khí quản để tránh bắt oan!",
          clues: {
            loc1: "Phát hiện lật kèo: Mặt nạ gỗ và lớp phấn vẽ trên mặt nạn nhân HOÀN TOÀN VÔ HẠI, không hề có mùi hạnh nhân hay xyanua! Ngược lại, trong khí quản tử thi bám đầy bụi muội than đen mịn và xét nghiệm máu cho chỉ số COHb lên tới 71% — tử vong chắc chắn do NGỘ ĐỘC KHÍ CO CẤP TÍNH! Mùi hăng khó chịu trong phòng chính là mùi khói than ẩm! Dựa vào thân nhiệt, nạn nhân đã gục chết TRƯỚC lúc sập cầu dao (23:40) đúng 15 phút!",
            loc2: "Thử nhanh ấm nước sâm và vũng nước đổ dưới sàn: hoàn toàn sạch, không chứa thuốc an thần hay độc tố; nạn nhân làm đổ chén nước vì choáng váng lao ra cửa tìm không khí.",
            loc3: "Kiểm tra toàn bộ hộp phấn hóa trang trên bàn của Sơn: 100% phấn màu sân khấu an toàn. Dán dưới đáy hộp phấn chính có mảnh giấy nhớ của ông Bách ghi: 'Số thứ 3 rương Tổ Nghiệp: " + p3 + "'.",
            loc4: "Đoạn ống cao su tìm thấy dưới gầm kho đạo cụ bám đặc muội than ẩm giống hệt mẫu muội trong khí quản nạn nhân và khe vách sau bàn gương!",
            loc5: "Kiểm tra bàn tay các nghi phạm: tay Sơn, cô Đào và Thảo đều sạch muội than; riêng trong kẽ móng tay và cổ tay áo ông Liêm vẫn còn vệt muội than đen lẫn vết phồng rộp nhẹ do vừa chạm vào ống nóng!"
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai từng phút để vạch trần kẻ dựng chuyện 'hồn kép báo oán' nhằm che đậy vụ trả thù.",
          secret: "Đừng tin lời tự khai 'ở một mình dọn kho đạo cụ' — hãy kiểm tra xem ai là người biến mất suốt 20 phút sát vách phòng hóa trang!",
          clues: {
            loc1: "Sơn thừa nhận vào phòng hóa trang lúc 23:05 đưa mặt nạ và ra ngoài lúc 23:09, nhưng anh giải thích chiều nay ông Bách thực ra đã chịu ký giữ trọn bản quyền kịch bản tuồng cổ và đền bù riêng cho anh 5 tỷ nên hai người không còn xung đột.",
            loc2: "Cô Đào và Thảo đều xác nhận ngay sau khi ra khỏi phòng hậu trường lúc 23:09, nghệ sĩ Sơn đã ngồi ở sảnh đón khách cùng họ uống trà và nói chuyện về tương lai đoàn tuồng liên tục từ 23:12 đến 23:30 — cả ba người đều có ngoại phạm vững chắc vào phút án mạng!",
            loc3: "Thảo thú nhận lúc 23:30 mới rời sảnh vào phòng vé lục hợp đồng đất. Cô Đào khai lúc 23:18 đi ngang hành lang gương nghe loáng thoáng tiếng máy khói ù ù rất lạ phát ra từ phía kho đạo cụ của ông Liêm.",
            loc4: "Bác bảo vệ già trước khi ra cổng trú mưa hồi 21:00 có dặn: 'Chữ số cuối cùng của rương Tổ Nghiệp ông Bách đặt theo số chiếc mặt nạ tuồng cổ treo trên bàn thờ Tổ — đúng " + p4 + " chiếc'. Ngoài ra, đúng 5 phút cầu dao sập tối om (23:40–23:45), cả Sơn, cô Đào và Thảo đều đang đứng chung ở sảnh gọi nhau — duy nhất ông Liêm mất hút trong kho đạo cụ!",
            loc5: "Khi bị nhắc tới cái chết của cha mình trên sân khấu 25 năm trước, mắt ông Liêm đỏ vằn lên giữa ánh đèn vàng: 'Cha tôi chết tức tưởi ngay giữa ánh đèn sân khấu này vì sự tham tàn của lão... trước khi rạp hát trăm năm này sập xuống, nợ máu cũng phải trả sạch ngay sau bức gương hậu trường'."
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Dữ liệu thiết bị & camera hậu trường",
          brief: "Bạn phụ trách trích xuất vòng tay sức khỏe nạn nhân, camera sảnh và nhật ký điện năng sân khấu.",
          secret: "Biểu đồ điện năng kho đạo cụ là bằng chứng thép — hãy đối chiếu ngay từng mốc phút với giờ tử vong!",
          clues: {
            loc1: "Đồng hồ sức khỏe trên cổ tay trái ông Bách ghi nhận nồng độ oxy máu (SpO2) sụt giảm kinh hoàng từ 23:20 và tim ngừng đập vĩnh viễn vào đúng 23:25 (trước lúc sập cầu dao 23:40 đúng 15 phút).",
            loc2: "Camera sảnh đón khách ghi hình rõ nét: Nghệ sĩ Sơn, cô Đào và Thảo đều ngồi trong tầm quét camera từ 23:12 đến 23:30 (cô Đào chỉ rời khung hình đi vệ sinh đúng 2 phút lúc 23:18) — cả ba hoàn toàn ngoại phạm vào đúng phút án mạng 23:25!",
            loc3: "Tin nhắn trong điện thoại Sơn xác nhận lúc 19:00 ông Bách đã gửi bản phụ lục giữ nguyên bản quyền kịch bản và khoản đền bù 5 tỷ cho anh.",
            loc4: "Nhật ký đồng hồ điện thông minh nhánh kho đạo cụ vạch trần toàn bộ thủ đoạn: từ 23:17 đến 23:27 máy tạo khói công suất lớn trong kho bị bật thủ công suốt 10 phút (đúng lúc ông Liêm ở một mình trong kho từ 23:15–23:35!), và lúc 23:40 cầu dao tổng bị gạt tay ngắt điện suốt 5 phút!",
            loc5: "Ghi chú mã hóa trên máy tính bảng nạn nhân giải thích cấu trúc mã rương Tổ Nghiệp: '2 số cuối năm mở rạp khắc dưới gương + số dán dưới đáy hộp phấn chính + số mặt nạ treo trên bàn thờ Tổ'."
          }
        }
      }
    };
  }
};
