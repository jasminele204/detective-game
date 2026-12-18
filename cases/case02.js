window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case02"] = {
  id: "case02",
  order: 2,
  menuTitle: "Vụ 02: Căn Hộ 404 Mùi Hoa Huệ (Phòng kín khu tập thể)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #02 • KHU TẬP THỂ CŨ TẦNG 4",
      title: "CĂN HỘ 404 MÙI HOA HUỆ TRẮNG",
      intro: "Đêm mưa phùn lạnh cắt da, dãy hành lang khu tập thể xây từ thập niên 80 đặc quánh mùi ẩm mốc. Đúng 23:40, người thuê phòng 403 hoảng hốt khi thấy nước lạnh rỉ tràn qua khe cửa sắt phòng 404 cùng mùi hoa huệ trắng nồng nặc đến buồn nôn. Khi công an khu vực phá khóa xông vào căn phòng đóng kín cửa sổ chuồng cọp, chủ nhà là bà Hòa (58 tuổi, khét tiếng cay nghiệt và nắm thóp nợ nần của cả tầng) đang ngồi cứng đờ trên chiếc ghế mây giữa phòng, cổ ngoẹo sang một bên, hai mắt mở trừng trừng nhìn thẳng ra cửa. Trên bàn trà có bình hoa huệ cắm dày đặc, một cốc trà gừng uống dở và lọ thuốc ngủ đổ lăn lóc.",
      timeline: [
        "19:30 — Thảo (cháu gái) xách túi hoa quả và một lọ thuốc huyết áp mới sang thăm bà Hòa; hàng xóm nghe hai dì cháu cãi vã dữ dội chuyện sang tên căn tập thể.",
        "20:55 — Thảo bước ra khỏi phòng 404 với gương mặt đỏ bừng giận dữ, đóng sầm cửa rồi bỏ xuống cầu thang.",
        "21:15 — Bà Hòa nhắn tin cho tổ trưởng dân phố báo đã uống một viên thuốc ngủ nghỉ sớm, nhưng dặn 07:00 sáng mai sẽ nộp đơn tố cáo giải quyết dứt điểm chuyện tầng 4.",
        "22:10 — Bóng đèn hành lang tầng 4 đột ngột chập điện tắt phụt suốt 25 phút, cả tầng chìm trong bóng tối đặc quánh.",
        "22:35 — Hiếu (kỹ sư điện phòng 304) bước từ cầu thang lên hộp cầu dao tầng 4 bật lại đèn hành lang.",
        "23:40 — Nước từ nhà tắm phòng 404 rỉ tràn ra ngoài hành lang; phá cửa xông vào phát hiện bà Hòa đã tử vong."
      ],
      suspects: [
        { id: "Hieu", name: "Hiếu (Kỹ sư điện phòng 304)", desc: "Nợ 4 tháng tiền nhà, mới bị bà Hòa dọa cắt điện và ném đồ ra đường sáng nay. Có dấu vân tay mới trên hộp cầu dao hành lang tầng 4." },
        { id: "Mai", name: "Mai (Y tá phòng 402)", desc: "Sống khép kín ngay sát vách phòng 404, thường trực ca đêm tại phòng khám tư. Từng bị bà Hòa soi mói chuyện mang hộp thuốc lạ về phòng lúc khuya." },
        { id: "Sang", name: "Ông Sáng (Thợ sửa khóa phòng 401)", desc: "Từng sửa ổ khóa cho cả tầng 4. Đúng hôm nay là ngày giỗ lần thứ 4 của con gái ông — người đã chết bệnh trong trại giam sau khi bị bà Hòa tố cáo trộm vàng." },
        { id: "Thao", name: "Thảo (Cháu gái ruột bà Hòa)", desc: "Người duy nhất đứng tên di chúc cũ của bà Hòa, đang gánh nợ bên ngoài. Vừa cãi nhau to với dì và để lại một lọ thuốc mới ngay trên bàn phòng 404." }
      ],
      methods: [
        { id: "Inject", label: "Tiêm thuốc giãn cơ vào điểm khuất rồi luồn dây kéo chốt trong qua ô thông gió" },
        { id: "Suffocate", label: "Lợi dụng nạn nhân ngấm thuốc ngủ, ép khăn ướt làm ngạt rồi khóa trái bằng chìa lậu" },
        { id: "Overdose", label: "Tráo thuốc huyết áp và ép uống quá liều thuốc ngủ gây đột tử trong phòng kín" }
      ],
      motives: [
        { id: "Blackmail", label: "Bị bà Hòa giữ ảnh bằng chứng tuồn thuốc cấm, dọa nộp công an sáng mai" },
        { id: "Revenge", label: "Trả thù việc bà Hòa vu oan trộm vàng khiến con gái mất mạng 4 năm trước" },
        { id: "Money", label: "Chiếm đoạt quyền thừa kế căn tập thể hoặc xóa món nợ tiền nhà bị dọa đuổi" }
      ],
      locations: [
        { id: "loc1", name: "1. Chiếc ghế mây, thi thể nạn nhân & nhà tắm rò nước" },
        { id: "loc2", name: "2. Cửa sắt khóa kín, ô thông gió & hộp cầu dao tầng 4" },
        { id: "loc3", name: "3. Bàn uống trà, bình hoa huệ & các lọ thuốc" },
        { id: "loc4", name: "4. Hộc rác hành lang tầng 4 & đồ đạc trước phòng 401–402" },
        { id: "loc5", name: "5. Bàn làm việc, sổ thu chi & khu vực sân chung tầng 1" }
      ],
      lock1Title: "Hộp thiếc giấu dưới gầm giường phòng 404 (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ các thành viên (tránh nhầm với số phòng 404 gây nhiễu):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2225",
        solution: { suspect: "Mai", method: "Inject", motive: "Blackmail" },
        twistText: "Một tiếng rít lạnh gáy vang lên khi quạt thông gió cũ tầng 4 tự bật: tổ trưởng dân phố vừa tìm thấy bản nháp cuộc gọi nhỡ lúc 22:23 từ máy bàn phòng 404 — trong 3 giây ghi âm ngắn ngủi chỉ có tiếng thở hổn hển bị ngắt ngang bởi tiếng gót dép nhựa lướt rất khẽ trên nền gạch! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được hộp thiếc (mã ${code1})! Bên trong có 2 tập giấy khiến cả nhóm giật mình: (1) Bản di chúc cũ gạch xóa tên Thảo chưa kịp công chứng; (2) Xấp ảnh chụp lén <strong>Mai</strong> giao nhận các hộp thuốc hướng thần và thuốc giãn cơ bị tuồn lậu sau cổng phòng khám tư, kẹp cùng lá đơn tố giác bà Hòa đã ký tên hẹn nộp công an lúc 07:00 sáng mai. Dưới đáy hộp là <strong>máy ghi âm nhỏ khóa mật khẩu 4 số</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc bà Hòa ngừng thở."</em>`,
        lock2Title: "Máy ghi âm giấu dưới đáy hộp thiếc (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 chữ số liền nhau) nạn nhân tử vong từ mốc đèn hành lang sáng lại (22:35) và kết quả pháp y:",
        lock2Unlocked: "Giải mã băng ghi âm (22:25)! Nghe rõ tiếng gõ cửa nhẹ lúc hành lang mất điện, giọng <strong>Mai</strong> dịu mỏng: <em>'Cô Hòa ơi, cháu mang cốc trà gừng nóng sang xin cô rút đơn...'</em>, rồi tiếng rên nghẹn đứt quãng, tiếng rút ống tiêm, tiếng vòi nước xả vội trong nhà tắm và âm thanh sợi chỉ mảnh rít qua khe gỗ ô thông gió khi chốt cửa sắt bị kéo sập từ bên ngoài!",
        fullTruth: "<strong>Mai (Y tá phòng 402)</strong> là hung thủ. Bị bà Hòa nắm bằng chứng tuồn thuốc cấm và dọa nộp công an sáng mai, Mai lợi dụng đúng ngày giỗ con gái ông Sáng mua bó hoa huệ trắng từ 18:30 nhằm vừa át mùi cồn sát trùng vừa hướng nghi ngờ sang ông Sáng. Khi Hiếu nổi nóng ngắt cầu dao hành lang lúc 22:10, Mai chớp cơ hội sang gõ cửa phòng 404 lúc 22:18 mang trà gừng xin tha. Thấy bà Hòa đang lơ mơ vì viên thuốc ngủ uống lúc 21:15, lúc <strong>22:25</strong> Mai bất ngờ tiêm thuốc giãn cơ liều cao vào kẽ chân tóc sau gáy khiến nạn nhân ngưng thở êm ái, rải lọ thuốc ngủ giả đột tử, rửa vội tay khiến vòi nước cũ rò rỉ ra hành lang rồi dùng chỉ khâu y tế luồn qua ô thông gió kéo sập chốt gạt trong từ bên ngoài.",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm dấu vết & cơ chế phòng kín",
            brief: "Bạn phụ trách kiểm tra ổ khóa, chốt gạt, hộp cầu dao, ô thông gió và tang vật bị phi tang.",
            secret: "Tuần trước bạn từng nhờ Hiếu sửa miễn phí bảng điện nhà riêng và thấy cậu ta khá nóng nảy — hãy kiểm tra kỹ xem việc Hiếu ngắt cầu dao có phải đồng lõa hay chỉ là trùng hợp!",
            clues: {
              loc1: "Vòi nước trong nhà tắm cũ bị rỉ sét, khóa chưa hết vòng nên nhỏ giọt liên tục từ hơn một tiếng trước mới đủ tràn ra cửa sắt. Soi khung ảnh cũ đặt cạnh ghế thấy mặt sau bà Hòa ghi bút chì mờ: '2 số đầu mật mã hộp thiếc là mã sổ tiết kiệm cũ: " + p12 + "' (đừng nhầm số 404).",
              loc2: "Chi tiết sống còn của phòng kín: Ổ khóa chết hai mặt chìa trên cửa sắt KHÔNG hề có mạt kim loại mới, hoàn toàn chưa bị khóa từ ngoài — thứ chặn cửa chính là CHỐT GẠT NGANG BÊN TRONG! Soi đèn lên mép gỗ ô thông gió sát trần, bạn thấy một vết xước mảnh hướng chéo lên ngoài hành lang và một đoạn chỉ khâu y tế bằng nylon trong suốt bị đứt vướng lại! Trên hộp cầu dao hành lang có dấu vân tay của Hiếu.",
              loc3: "Khăn trải bàn phẳng phiu, không có dấu hiệu giằng co mạnh. Dưới những cánh hoa huệ trắng rụng sát chân bình gốm, bạn nhặt được một mẩu rách rất nhỏ của bao gói găng tay cao su vô trùng.",
              loc4: "Bới sâu dưới hộc rác cuối hành lang tầng 4, bạn lôi ra một ống tiêm loại kim siêu mảnh và vỏ ống thủy tinh đập vỡ gói chặt trong giấy ăn in logo phòng khám tư nơi Mai trực tối. Mở thùng đồ nghề trước phòng 401 của ông Sáng thấy khô ráo hoàn toàn, chỉ có vài bó hương và vàng mã chưa đốt hết.",
              loc5: "Trên bàn làm việc có lá giấy nhắc nợ tiền phòng của Hiếu bị xé đôi và mảnh giấy Thảo viết vội lúc 20:50: 'Dì cứ giữ hết căn nhà này đi, cháu không cần nữa!'"
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt nguyên nhân chết (tiêm giãn cơ, ngạt cơ học hay quá liều thuốc) và tính chính xác giờ chết.",
            secret: "Kho thuốc bệnh viện tuyến quận nơi bạn cộng tác vừa báo mất một lô thuốc giãn cơ giống hệt loại phòng khám tư hay nhập — hãy bám sát bằng chứng tử thi trước khi suy đoán!",
            clues: {
              loc1: "Phát hiện quyết định: Kết mạc mắt nạn nhân hoàn toàn trong, KHÔNG có chấm xuất huyết và niêm mạc môi không có vết trầy ép — bác bỏ giả thuyết bị ép khăn làm ngạt! Tuy nhiên, vén kỹ kẽ chân tóc sau gáy bên trái lộ ra một chấm kim siêu nhỏ còn rỉ tẹo máu bầm. Dựa vào thân nhiệt và độ cứng hàm, nạn nhân đã ngừng thở TRƯỚC lúc đèn hành lang sáng lại (22:35) đúng 10 phút!",
              loc2: "Xét nghiệm nhanh dịch dạ dày: nạn nhân chỉ uống đúng 1 viên thuốc ngủ liều bình thường từ khoảng 21:15, hoàn toàn KHÔNG bị quá liều thuốc ngủ hay sốc thuốc huyết áp.",
              loc3: "Mùi hoa huệ trắng nồng nặc đến choáng váng, nhưng ghé sát cổ áo nạn nhân và miệng cốc trà gừng vẫn thoang thoảng mùi cồn sát trùng 70 độ! Lọ thuốc huyết áp Thảo mang sang còn nguyên thành phần thật, không hề bị tráo độc. Lật đáy chiếc bình gốm cũ của bà Hòa thấy dán mẩu băng keo cũ ghi: 'Chữ số thứ 3 hộp thiếc: " + p3 + "'.",
              loc4: "Kiểm tra nhanh phần cặn còn bám trong mảnh ống thủy tinh vỡ tìm thấy ở hộc rác: dương tính với Rocuronium — thuốc giãn cơ cực mạnh gây liệt hô hấp chỉ sau 90 giây tiêm!",
              loc5: "Khám nhanh bàn tay 4 nghi phạm: đầu ngón cái tay phải của Mai có vết đỏ nhẹ dạng hằn sợi chỉ mỏng kéo căng; tay ông Sáng chỉ dính tro vàng mã."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách khai thác mâu thuẫn lời khai, kiểm chứng ngoại phạm từng người và đào sâu động cơ.",
            secret: "Sếp cấp trên dặn riêng bạn: vụ án 4 năm trước của con gái ông Sáng từng có nhiều khuất tất, nhưng đừng để lòng thương hại hay định kiến làm lệch hướng điều tra!",
            clues: {
              loc1: "Bà cụ phòng 403 khó ngủ kể rõ: lúc hành lang tắt điện khoảng 22:18, bà nghe tiếng dép nhựa nhẹ lướt từ phía cửa phòng 402 sang gõ khẽ cửa phòng 404, rồi giọng nữ nhỏ nhẹ xin vào đưa cốc trà gừng.",
              loc2: "Hiếu cúi đầu thừa nhận lúc 22:10 vì tức giận chuyện bị dọa đuổi nên đã lén lên kéo cầu dao tắt đèn hành lang tầng 4 trả đũa rồi chạy ngay về phòng 304; đến 22:35 thấy bất an mới lên bật lại. Anh hàng xóm phòng 303 xác nhận nghe rõ Hiếu gọi video cãi nhau với chủ nợ trong phòng 304 suốt từ 22:15 đến 22:31!",
              loc3: "Khi hỏi về bó hoa huệ trắng, Mai lập tức khẳng định cả tối mình ngủ say trong phòng 402 từ 21:30 và nói bóng gió 'hôm nay là ngày giỗ con gái ông Sáng, chỉ ông ấy mới cắm hoa huệ'. Thế nhưng chị bán hoa đầu ngõ xác nhận chính Mai đã tới mua bó hoa huệ trắng lớn nhất sạp lúc 18:30!",
              loc4: "Bà hàng xóm phòng 403 nhắc lại thói quen của bà Hòa: 'Bà ấy hay lẩm bẩm chữ số cuối mật mã hộp thiếc luôn là số năm chồng bà ấy mất — đúng " + p4 + " năm rồi'. Ngoài ra bác bảo vệ sân chung khẳng định ông Sáng ngồi đốt vàng mã cho con gái dưới lò hóa vàng suốt từ 22:15 tới 22:32.",
              loc5: "Thảo khóc nức nở thú nhận có cãi nhau chuyện di chúc và bỏ đi lúc 20:55, sau đó ra siêu thị mini cách khu tập thể 3 km mua đồ rồi về nhà bạn. Quyển sổ nháp của bà Hòa bị xé trang cuối nhưng soi nghiêng vẫn hằn nét chữ: 'Con Mai 402 tuồn thuốc cấm của phòng khám ra ngoài, sáng mai nộp đơn công an.'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Dữ liệu thiết bị & camera khu tập thể",
            brief: "Bạn phụ trách trích xuất vòng đeo tay sức khỏe, camera cổng, lịch sử giao dịch và bản sao lưu điện thoại.",
            secret: "Hồi tháng trước bạn từng mua nhờ Mai một hộp thuốc giảm đau không kê đơn — tuyệt đối giữ kín chuyện cá nhân này để không bị loại khỏi tổ điều tra!",
            clues: {
              loc1: "Vòng đeo tay đo nhịp tim trên cổ tay trái bà Hòa ghi nhận nhịp tim tụt đột ngột do ngưng thở và mất tín hiệu vĩnh viễn vào đúng 22:25 (trước lúc đèn hành lang sáng lại 22:35 đúng 10 phút).",
              loc2: "Nhật ký cuộc gọi trên máy Hiếu khớp hoàn toàn với lời khai nhân chứng 303: cuộc gọi video kéo dài liên tục từ 22:14 đến 22:31, âm thanh nền yên tĩnh trong phòng kín tầng 3.",
              loc3: "Camera siêu thị mini và lịch sử thanh toán ví điện tử của Thảo xác nhận cô đứng tính tiền cách khu tập thể 3 km vào đúng 22:23 — ngoại phạm hoàn toàn tại thời điểm án mạng!",
              loc4: "Camera cổng sân chung tầng 1 ghi hình rõ nét ông Sáng ngồi bên lò hóa vàng đốt vàng mã cho con gái liên tục từ 22:15 đến 22:32. Trong khi đó, dữ liệu bộ phát Wi-Fi phòng 402 cho thấy điện thoại Mai mở khóa màn hình và tìm kiếm từ khóa 'cách buộc nút thòng lọng rút trơn bằng chỉ cước' lúc 21:40!",
              loc5: "Ghi chú khóa vân tay trên điện thoại bà Hòa lưu công thức mở hộp thiếc: '2 số mặt sau khung ảnh + số dán đáy bình gốm + số năm giỗ ông nhà'."
            }
          }
        }
      };
    }

    // NHÁNH B: ÔNG SÁNG (THỢ SỬA KHÓA 401) — ÉP KHĂN ƯỚT LÀM NGẠT + CHÌA ĐÁNH LẬU
    return {
      ...base,
      code1,
      code2: "2215",
      solution: { suspect: "Sang", method: "Suffocate", motive: "Revenge" },
      twistText: "Một mảnh giấy cũ rơi ra từ khe hở tủ điện hành lang tầng 4: đó là biên nhận tiệm cầm đồ cách đây 4 năm đứng tên chính bà Hòa cho chiếc nhẫn vàng mà bà từng vu oan con gái ông Sáng ăn cắp! Cùng lúc, công an phường báo có mùi khói hương mới đốt bốc lên từ chiếc thùng sắt dưới sân muộn hơn lời khai ban đầu. Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được hộp thiếc (mã ${code1})! Bên trong có 2 tài liệu rùng mình: (1) Đơn tố cáo Hiếu nợ tiền phòng và ghi chú nghi Mai mang thuốc lạ; (2) Lá thư sám hối viết dở chưa từng gửi của bà Hòa thừa nhận 4 năm trước bà đã tự giấu chiếc nhẫn vàng mang đi cầm cố rồi vu oan cho con gái <strong>ông Sáng</strong> để quỵt tiền đặt cọc, đẩy cô bé vào tù rồi chết bệnh. Kèm theo là <strong>máy ghi âm nhỏ khóa mật khẩu 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc bà Hòa ngừng thở."</em>`,
      lock2Title: "Máy ghi âm giấu dưới đáy hộp thiếc (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 chữ số liền nhau) nạn nhân tử vong từ mốc đèn hành lang tắt (22:10) và kết quả pháp y:",
      lock2Unlocked: "Giải mã băng ghi âm (22:15)! Giữa tiếng mưa lộp bộp ngoài ban công vang lên tiếng chìa khóa xoay ổ sắt khô khốc, rồi giọng khàn đặc đến lạnh xương sống của <strong>ông Sáng</strong>: <em>'Đêm nay tròn 4 năm con bé chết tức tưởi trong trại... tôi cắm hoa huệ trắng cho bà nhìn mặt nó lần cuối!'</em> — tiếp theo là tiếng giằng co bị bịt chặt miệng mũi nghẹn ứ và tiếng ghế gỗ cào mạnh xuống sàn gạch lúc 22:15!",
      fullTruth: "<strong>Ông Sáng (Thợ sửa khóa phòng 401)</strong> là hung thủ. 4 năm trước, bà Hòa tự giấu nhẫn vàng rồi vu oan con gái ông trộm cắp khiến cô bé uất ức chết bệnh trong tù. Đúng ngày giỗ lần thứ 4 của con gái, biết bà Hòa luôn uống thuốc ngủ lúc 21:15 và chỉ khóa ổ khóa chết hai mặt chìa (không cài chốt gạt ngang), lúc 22:10 ông Sáng đeo găng tay kéo sập cầu dao hành lang tầng 4 để tạo bóng tối (khiến Hiếu bị nghi khi lên sửa lúc 22:35). Lúc 22:12, ông dùng chìa khóa đánh lậu mở cửa phòng 404, đặt hoa huệ loài con gái thích, rồi lúc <strong>22:15</strong> ép chiếc khăn tắm ướt chặt lên mũi miệng nạn nhân đang lơ mơ thuốc ngủ cho tới khi ngạt thở. Xong việc, ông rải lọ thuốc ngủ giả đột tử, xả vội khăn trong nhà tắm làm rò nước, khóa trái cửa từ ngoài bằng chìa lậu rồi mới xuống sân đốt vàng mã lúc 22:22 để tạo ngoại phạm.",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm dấu vết & cơ chế phòng kín",
          brief: "Bạn phụ trách kiểm tra ổ khóa, chốt gạt, ô thông gió, hộp cầu dao và vật chứng tại các phòng tầng 4.",
          secret: "Tháng trước ông Sáng từng nhiệt tình sửa miễn phí ổ khóa kẹt cho văn phòng bạn — đừng để vẻ ngoài trầm lặng hiền lành của ông ấy khiến bạn bỏ qua dấu vết cơ khí!",
          clues: {
            loc1: "Chân ghế mây để lại hai vệt cào ngắn mới tinh trên nền gạch như nạn nhân từng giãy nhẹ hai chân. Vòi nước nhà tắm cũ bị rỉ sét chưa vặn chặt hết cỡ nên nước nhỏ giọt hơn một tiếng rồi tràn ra cửa. Mặt sau khung ảnh cạnh ghế có dòng bút chì mờ của bà Hòa: '2 số đầu mật mã hộp thiếc là mã sổ tiết kiệm cũ: " + p12 + "' (tránh nhầm 404).",
            loc2: "Chi tiết lật tẩy phòng kín: CHỐT GẠT NGANG BÊN TRONG hoàn toàn đang mở, và mép gỗ ô thông gió sát trần phủ lớp bụi dày nguyên vẹn — tuyệt đối không có chuyện luồn dây kéo chốt! Thứ khóa chặt cửa sắt là ổ khóa chết hai mặt chìa xoay đủ hai vòng: soi đèn pin vào khe khóa thấy nhiều hạt mạt đồng vàng óng mới toanh rơi xuống bậc cửa — dấu hiệu chắc chắn vừa có người dùng chìa mới đánh lậu để mở và khóa từ bên ngoài! Trên hộp cầu dao tầng 4 có vân tay của Hiếu lẫn một vệt bụi mạt đồng rất mảnh.",
            loc3: "Trên mặt bàn gỗ quanh bình hoa huệ có vệt nước ẩm thấm rộng bất thường và vài sợi bông xơ màu xám mắc ở mép tựa lưng chiếc ghế mây.",
            loc4: "Trong hộc rác tầng 4 có một ống thủy tinh vitamin B12 vỡ của Mai từ hôm trước. Tuy nhiên, mở thùng đồ nghề đặt ở hiên phòng 401 của ông Sáng, bạn rợn người thấy một chiếc khăn tắm bông màu xám vẫn còn ẩm ướt nặng trĩu và một cây dũa chìa khóa dính đầy mạt đồng vàng mới!",
            loc5: "Trên bàn làm việc có lá giấy nhắc nợ của Hiếu và lời nhắn giận dữ của Thảo để lại lúc 20:50 trước khi bỏ về."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách xác định nguyên nhân tử vong thật sự, dấu vết sinh học và tính chính xác thời điểm ngừng thở.",
          secret: "CẢNH BÁO: Hộc rác tầng 4 có ống thủy tinh y tế rất dễ đánh lừa sang án đầu độc tiêm chích — hãy chỉ tin vào kết quả khám trực tiếp trên tử thi!",
          clues: {
            loc1: "Kết luận đanh thép: Toàn thân nạn nhân (kể cả kẽ chân tóc sau gáy) HOÀN TOÀN KHÔNG có vết kim tiêm hay thương tích đánh đập! Ngược lại, kết mạc hai mắt dày đặc các chấm xuất huyết đỏ li ti (dấu hiệu Tardieu), mặt trong môi trên có vết bầm ép chặt vào hàm răng — bằng chứng kinh điển của tử vong do NGẠT THỞ CƠ HỌC (bị ép vật mềm bịt kín mũi miệng)! Dựa vào thân nhiệt và độ cứng cơ, nạn nhân ngừng thở SAU lúc đèn hành lang tắt (22:10) đúng 5 phút!",
            loc2: "Dịch dạ dày chỉ ghi nhận đúng 1 viên thuốc ngủ liều nhẹ uống từ khoảng 21:15 khiến nạn nhân rơi vào trạng thái lơ mơ mất sức chống cự — hoàn toàn không bị quá liều thuốc ngủ hay trúng độc.",
            loc3: "Không hề ngửi thấy mùi cồn sát trùng quanh nạn nhân hay cốc trà. Trong kẽ móng tay phải và lỗ mũi bà Hòa mắc lại vài sợi bông màu xám trùng chất liệu khăn tắm rẻ tiền. Lọ thuốc huyết áp Thảo mang tới hoàn toàn sạch. Lật đáy bình gốm cũ của bà Hòa thấy băng keo ghi: 'Chữ số thứ 3 hộp thiếc: " + p3 + "'.",
            loc4: "Chiếc khăn tắm xám ẩm ướt trong thùng đồ nghề phòng 401 ám mùi dầu gội bồ kết y hệt mùi tóc bà Hòa và dính một sợi tóc bạc dài gần 20cm! Còn vỏ ống thủy tinh vỡ ở hộc rác chỉ là vitamin B12 vô hại.",
            loc5: "Kiểm tra mu bàn tay ông Sáng phát hiện một vết móng tay cào nông dài 1,5 cm mới rỉ máu, được ông che vội bằng miếng băng dán cá nhân."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách khai thác mâu thuẫn lời khai, kiểm chứng ngoại phạm từng phút và lật mở động cơ.",
          secret: "Phòng khám tư của Mai đang bị thanh tra nên cô ta trả lời rất ấp úng — đừng nhầm sự giấu giếm chuyện nghề nghiệp với tội giết người!",
          clues: {
            loc1: "Bà cụ phòng 403 khai trong bóng tối sau khi đèn hành lang tắt vài phút (khoảng 22:15), bà nghe tiếng ghế gỗ cào nặng xuống sàn phòng 404 rồi im bặt — sau đó khoảng 2 phút có tiếng chìa khóa xoay lạch cạch rất nhanh ở cửa sắt.",
            loc2: "Hiếu khẳng định mình không hề tắt đèn hành lang: từ 22:00 đến 22:30 cậu ta đang gọi video cãi nhau với chị gái trong phòng 304 (hàng xóm 303 làm chứng nghe rất rõ), tới 22:35 đi đổ rác thấy tầng 4 tối om mới tiện tay lên bật lại cầu dao.",
            loc3: "Mai có chứng cứ ngoại phạm vững chắc: bác sĩ trưởng trực đêm tại phòng khám tư xác nhận Mai phải ở lại trực ca cấp cứu đột xuất từ 19:00 đến tận 23:05, tới 23:20 cô mới về tới phòng 402! Thảo cũng rời khu nhà từ 20:55 và có hóa đơn mua đồ cách đó 3 km lúc 22:14.",
            loc4: "Bà hàng xóm 403 kể lại câu bà Hòa hay lẩm bẩm: 'Chữ số cuối mật mã hộp thiếc luôn là số năm chồng tôi đã mất — đúng " + p4 + " năm'. Đáng ngờ nhất là lời khai của ông Sáng: ông khẳng định xuống sân đốt vàng mã từ 22:05 đến 22:30, nhưng bác bảo vệ dưới sân lại nhớ rõ mãi tới sau 22:20 mới thấy ông Sáng lật đật xách xô xuống châm lửa!",
            loc5: "Khi được hỏi về bó hoa huệ trắng trong phòng 404, bàn tay ông Sáng khẽ run lên; bà hàng xóm xác nhận loài hoa duy nhất con gái ông yêu thích lúc còn sống chính là hoa huệ trắng — và hôm nay đúng ngày giỗ lần thứ 4 của cô bé."
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Dữ liệu thiết bị & camera khu tập thể",
          brief: "Bạn phụ trách đối chiếu vòng đeo tay sức khỏe, camera cổng, máy chấm công và lịch sử ví điện tử.",
          secret: "Bạn lỡ làm mờ 30 giây đầu đoạn trích xuất camera cầu thang — hãy tận dụng triệt để camera cổng sân và vòng đeo tay để khóa chặt mốc thời gian!",
          clues: {
            loc1: "Vòng đeo tay đo nhịp tim trên cổ tay trái bà Hòa ghi nhận nhịp tim loạn đột ngột kèm chỉ số oxy tụt sâu lúc 22:13 rồi ngừng đập vĩnh viễn vào đúng 22:15 (sau lúc đèn hành lang tắt 22:10 đúng 5 phút).",
            loc2: "Dữ liệu chấm công vân tay tại phòng khám tư xác nhận Mai tan ca lúc 23:05; định vị GPS và camera siêu thị mini xác nhận Thảo ở cách khu tập thể 3 km vào đúng 22:14; nhật ký cuộc gọi video trên máy Hiếu chạy liên tục tại tầng 3 từ 22:00 đến 22:30.",
            loc3: "Lịch sử giao dịch ví điện tử của ông Sáng có một khoản thanh toán tại sạp hoa đầu ngõ lúc 17:45 chiều nay: mua đúng 2 bó hoa huệ trắng (1 bó đặt bàn thờ phòng 401, 1 bó mang sang 404).",
            loc4: "Camera cổng sân chung tầng 1 vạch trần hoàn toàn lời khai gian của ông Sáng: ông ta KHÔNG hề có mặt dưới sân lúc 22:15 — khung hình ghi rõ ông mới bước từ cầu thang xuống sân cầm xô hóa vàng vào lúc 22:22, vẻ mặt căng thẳng liên tục ngoái nhìn lên tầng 4!",
            loc5: "Ghi chú khóa vân tay trên điện thoại bà Hòa lưu công thức mở hộp thiếc: '2 số mặt sau khung ảnh + số dán đáy bình gốm + số năm giỗ ông nhà'."
          }
        }
      }
    };
  }
};
