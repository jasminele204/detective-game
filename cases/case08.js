window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case08"] = {
  id: "case08",
  order: 8,
  menuTitle: "Vụ 08: Cánh Gà Sân Khấu Đêm Diễn Tuồng Cổ (Nhà hát cũ)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #08 • NHÀ HÁT TUỒNG CỔ KIM LÂN",
      title: "CÁNH GÀ SÂN KHẤU ĐÊM TỔNG DUYỆT",
      intro: "Nhà hát tuồng cổ Kim Lân hàng trăm năm tuổi nồng mùi gỗ mục và hương trầm sân khấu. Đêm nay đoàn tổ chức tổng duyệt kín vở tuồng kinh điển 'Hồn Oan Giữa Lửa' — đúng vở diễn từng bị hủy bỏ 8 năm trước sau vụ cháy cánh gà bí ẩn. Khi tiếng trống chầu dứt và rèm nhung đỏ hạ xuống lúc 23:05, không thấy đào chính Kiều Oanh (44 tuổi) ra chào sân, mọi người soi đèn vào cánh gà phải tối om thì rụng rời chân tay: Kiều Oanh nằm gục dưới chùm đèn đồng cổ nặng 40kg vừa rơi sập từ giàn cao, lớp phấn son tuồng trắng bệch và đôi môi đỏ chót nhoè nhoẹt trên nền ván, cạnh bàn tay co quắp là hộp son ngà vỡ đôi và sợi dây thừng gai đứt lìa treo lủng lẳng phía trên.",
      timeline: [
        "19:30 — Toàn bộ 4 người (Vân, Tùng, Hạnh, Đức) tập trung tại nhà hát chuẩn bị đêm tổng duyệt kín vở 'Hồn Oan Giữa Lửa'.",
        "20:40 — Đạo diễn Đức và Kiều Oanh cãi vã nảy lửa trong phòng đạo cụ vì bà dọa phanh phui chuyện quỹ nhà hát thâm hụt.",
        "21:20 — Kiều Oanh vào phòng hóa trang riêng vẽ mặt; Vân ghé mang phục trang và chuyên gia hóa trang Hạnh đưa một hộp son đỏ mới pha lúc 22:05 ngay trước giờ diễn.",
        "22:10 — Mở màn lớp diễn cuối; Kiều Oanh vào đứng chờ ở vị trí đánh dấu trong cánh gà phải tối om (ngay dưới chùm đèn đồng treo ròng rọc) để đợi hiệu lệnh bước ra lúc 22:50.",
        "22:40 — Màn cao trào trống chầu và thanh la (chiêng đồng) vang dội liên tục suốt 5 phút (22:40–22:45), át hoàn toàn mọi âm thanh hậu trường.",
        "22:50 — Đến lượt Kiều Oanh ra sân khấu nhưng không thấy người; đào đóng thế Vân lập tức xin phép đạo diễn bước ra diễn thay nốt 15 phút cuối.",
        "23:05 — Rèm nhung hạ xuống; mọi người đi tìm và phát hiện thi thể Kiều Oanh dưới chùm đèn đồng."
      ],
      suspects: [
        { id: "Van", name: "Vân (Đào phụ đóng thế — 25 tuổi)", desc: "Suốt 5 năm bị Kiều Oanh chèn ép không cho bước lên vai chính, mới bị cướp trắng suất dự liên hoan vàng tuần trước. Lập tức thay thế vai diễn lúc 22:50 một cách cực kỳ bình tĩnh." },
        { id: "Tung", name: "Tùng (Trưởng kỹ thuật sân khấu & ròng rọc)", desc: "Quản lý toàn bộ dây thừng ròng rọc, đèn treo trên giàn giáo 8m và hệ thống ánh sáng. Mới bị Kiều Oanh chửi mắng dọa đuổi việc chiều nay; trên tay có vết xước dây thừng mới." },
        { id: "Hanh", name: "Hạnh (Chuyên gia hóa trang — 42 tuổi)", desc: "Từng là đào chính tài sắc nhất đoàn trước khi vụ cháy cánh gà 8 năm trước hủy hoại nửa gương mặt khiến bà phải đeo khẩu trang đen cả đời. Chính tay pha chế hộp son cổ truyền đưa cho Kiều Oanh lúc 22:05." },
        { id: "Duc", name: "Đức (Đạo diễn kiêm giám đốc đoàn hát)", desc: "Đang nợ đầm đìa và lén bán đồ cổ của nhà hát; mới tranh cãi quyết liệt với Kiều Oanh lúc 20:40 vì bị bà nắm sổ sách dọa báo thanh tra." }
      ],
      methods: [
        { id: "RopeTrap", label: "Cắt sờn trước dây ròng rọc trên giàn cao 8m rồi kéo dây kích hoạt thả đèn chùm đúng lúc trống vang" },
        { id: "ToxicRouge", label: "Trộn độc tố ô đầu/phụ tử (Aconitine) vào son môi hấp thụ nhanh rồi cắt dây thả đèn chùm lên xác giả tai nạn" },
        { id: "StageStab", label: "Dùng trâm bạc đâm vào gáy giữa lúc trống vang rồi thả đèn chùm che vết thương" }
      ],
      motives: [
        { id: "StealRole", label: "Trả thù sự chèn ép suốt 5 năm và chiếm suất đào chính cùng giải thưởng vàng sắp tới" },
        { id: "FireRevenge", label: "Trả thù việc Kiều Oanh cố tình khóa cửa cánh gà trong vụ cháy 8 năm trước hủy hoại cuộc đời" },
        { id: "TheaterDebt", label: "Bịt đầu mối vụ biển thủ tiền quỹ nhà hát hoặc trả đũa vì bị dọa đuổi việc" }
      ],
      locations: [
        { id: "loc1", name: "1. Cánh gà phải, chùm đèn đồng rơi & thi thể Kiều Oanh" },
        { id: "loc2", name: "2. Giàn giáo kỹ thuật cao 8m, ròng rọc & cọc neo dây dưới sàn" },
        { id: "loc3", name: "3. Phòng hóa trang, bàn pha son của Hạnh & tủ phục trang" },
        { id: "loc4", name: "4. Phòng điều khiển ánh sáng tầng 2 & hàng ghế khán đài" },
        { id: "loc5", name: "5. Văn phòng đạo diễn & rương đạo cụ cũ 8 năm trước" }
      ],
      lock1Title: "Rương gỗ sơn son khóa số trong phòng đạo cụ (Khóa 4 chữ số)",
      lock1Prompt: "Ghép đúng 4 chữ số mật mã nằm rải rác trong hồ sơ các thành viên (tránh nhầm với số 8 năm vụ cháy):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2242",
        solution: { suspect: "Van", method: "RopeTrap", motive: "StealRole" },
        twistText: "Khi kỹ thuật viên kéo tấm phông nhung cánh gà phải lên, một sợi chỉ cước siêu bền màu đen buộc một đầu vào móc ròng rọc đứt lìa rơi thẳng xuống sàn, đầu kia kéo dài tới tận rèm ngăn phía sau hộc để giày của đào phụ! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được rương gỗ sơn son (mã ${code1})! Bên trong có 2 tài liệu gây chấn động: (1) Biên bản điều tra vụ cháy 8 năm trước xác nhận hỏa hoạn hoàn toàn do chập đèn dầu cũ chứ Kiều Oanh không hề khóa cửa hại Hạnh; (2) Danh sách đề cử Liên hoan Tuồng Toàn Quốc đã đóng dấu mật: Kiều Oanh gạch thẳng tên <strong>Vân</strong> khỏi vai diễn dự thi và ghi chú sa thải cô sau đêm tổng duyệt để đưa cháu gái mình lên thay! Dưới đáy rương là <strong>máy ghi âm hậu trường khóa mã 4 số</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc Kiều Oanh tử vong."</em>`,
        lock2Title: "Máy ghi âm hậu trường trong rương đạo cụ (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa trên mốc cao trào trống chầu (22:40) và kết quả pháp y:",
        lock2Unlocked: "Giải mã bản ghi (22:42)! Giữa tiếng trống chầu và thanh la gầm vang từ 22:40, chiếc micro treo cánh gà thu sát được tiếng sợi dây cước kéo căng kêu 'bật' sắc lạnh, tiếng dây thừng gai đứt phựt, rồi một tiếng kim loại nặng 40kg giáng sầm xuống hộp sọ lúc 22:42 kèm tiếng thở gấp hả hê của <strong>Vân</strong> đứng nép sau rèm vải: <em>'Năm năm tôi làm cái bóng cho bà là quá đủ rồi... sân khấu tối nay là của tôi!'</em>",
        fullTruth: "<strong>Vân (Đào phụ đóng thế)</strong> là hung thủ. Uất hận suốt 5 năm bị Kiều Oanh chèn ép và vừa biết mình bị gạch tên khỏi giải vàng để nhường chỗ cho người nhà bà ta, lúc 21:40 Vân lén leo lên giàn giáo cao 8m (làm vướng sợi tua rua áo tuồng đỏ lên lan can sắt), dùng dao rọc giấy cắt sờn 90% sợi dây thừng gai treo chùm đèn đồng ngay phía trên vị trí đứng chờ của Kiều Oanh rồi nối một sợi dây cước đen kéo luồn xuống sau tấm rèm cánh gà. Đợi đúng lúc tiếng trống chầu thanh la gầm vang át mọi âm thanh vào <strong>22:42</strong>, Vân nép sau rèm cánh gà phải giật phăng sợi dây cước làm đứt nốt phần dây sờn, thả chùm đèn 40kg giáng thẳng xuống đầu Kiều Oanh gây tử vong tại chỗ. Tám phút sau (22:50), cô bình tĩnh bước ra ánh đèn rực rỡ diễn trọn vai chính thay nạn nhân!",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm cánh gà & hệ thống ròng rọc",
            brief: "Bạn phụ trách kiểm tra vết đứt dây thừng, giàn giáo 8m, cọc neo sàn và các dấu vết tại phòng hóa trang.",
            secret: "Tùng là người phụ trách dây ròng rọc lại có vết xước trên tay, còn Hạnh có mối hận hủy nhan sắc 8 năm trước — hãy soi thật kỹ ĐỘ CAO của vết cắt dây thừng!",
            clues: {
              loc1: "Chùm đèn đồng 40kg rơi đúng tâm dấu phấn trắng vị trí đứng chờ của Kiều Oanh; mặt trên thân đèn có vết va đập mạnh vào xương sọ. Khắc chìm dưới đáy rương đạo cụ cánh gà là năm xây rạp: '2 số đầu mật mã rương sơn son là 2 số cuối năm khánh thành nhà hát: " + p12 + "'.",
              loc2: "Phát hiện chí mạng: Phần dây thừng quấn quanh cọc neo dưới sàn hoàn toàn nguyên vẹn, KHÔNG bị cắt ở tầng thấp! Vết đứt nằm tít trên GIÀN GIÁO CAO 8M sát bánh xe ròng rọc: soi kỹ đầu dây thấy 90% sợi gai bị cứa ngọt bằng lưỡi dao lam mỏng từ trước, chỉ còn vài sợi đứt giật do lực kéo! Trên thanh sắt giàn giáo 8m mắc lại một sợi tua rua màu đỏ thẫm dính kim tuyến — trùng bộ phục trang đóng thế Vân mặc từ 21:30!",
              loc3: "Bàn pha son của bà Hạnh chỉ chứa sáp ong, dầu gấc và phẩm màu đỏ tự nhiên truyền thống; hoàn toàn không có dấu vết rễ cây độc hay lọ chiết xuất hóa chất lạ.",
              loc4: "Kiểm tra thùng đồ nghề của Tùng ở góc sân khấu thấy vết xước tay anh ta do kéo phông màn thô hồi chiều, còn lưỡi dao rọc giấy mới dính vụn sợi gai thừng lại bị giấu sâu trong chiếc hộp đựng hài thêu của Vân!",
              loc5: "Sổ sách trong văn phòng đạo diễn Đức đúng là có khoản nợ tiền điện nước nhưng đã được nhà tài trợ ký giấy hỗ trợ sáng nay — động cơ giết người của Đức rất yếu."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt chết do đèn chùm đập sống, độc son môi hay bị đâm và tính chính xác giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Lớp son đỏ dày nhoè nhoẹt trên môi nạn nhân rất dễ đánh lừa sang án đầu độc — hãy kiểm tra phản ứng sống ở vết vỡ sọ trước tiên!",
            clues: {
              loc1: "Kết luận quyết định: Hộp sọ vùng đỉnh của Kiều Oanh bị vỡ lún nặng kèm xuất huyết màng não dữ dội, mô mềm xung quanh sưng nề tụ máu sống và bắn tia máu tươi lên các cạnh hoa văn đồng của chùm đèn — khẳng định 100% nạn nhân CÒN SỐNG khi chùm đèn 40kg giáng xuống đầu và tử vong ngay tại chỗ! Dựa vào thân nhiệt và độ đông máu, nạn nhân chết SAU lúc màn cao trào trống chầu bắt đầu (22:40) đúng 2 phút!",
              loc2: "Vùng gáy và toàn thân nạn nhân hoàn toàn không có vết đâm trâm bạc hay thương tích nào khác ngoài cú va đập từ trên cao.",
              loc3: "Xét nghiệm nhanh lớp son đỏ trên môi nạn nhân, niêm mạc miệng và hộp son vỡ cạnh xác: 100% là son sáp ong tự nhiên lành tính, HOÀN TOÀN ÂM TÍNH với Aconitine (độc ô đầu/phụ tử) và mọi độc chất khác! Dán dưới mặt trong gương bàn hóa trang có ghi: 'Chữ số thứ 3 rương sơn son là " + p3 + "'.",
              loc4: "Mẫu máu nhanh hoàn toàn sạch, không có dấu hiệu rối loạn nhịp tim do trúng độc hay thuốc mê.",
              loc5: "Kiểm tra ngón trỏ và ngón cái tay phải của Vân phát hiện một đường hằn đỏ mảnh còn mới nguyên — dấu vết của việc quấn tay giật mạnh một sợi dây cước căng!"
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai từng phút trong đêm tổng duyệt và đào sâu mâu thuẫn nội bộ đoàn hát.",
            secret: "Vân diễn cực kỳ đạt và biết cách khóc lóc ra vẻ thương xót sư phụ — đừng để tài năng diễn xuất của cô ta che mắt các mốc ngoại phạm!",
            clues: {
              loc1: "Tùng (trưởng kỹ thuật) có chứng cứ ngoại phạm sắt đá: từ 22:10 đến 23:00 anh ta trực liên tục trong phòng điều khiển ánh sáng tầng 2 phía khán đài (cách cánh gà tới 25 mét) cùng 1 phụ tá âm thanh ngồi ngay bên cạnh ký nhật ký đèn!",
              loc2: "Đạo diễn Đức ngồi ở hàng ghế đầu khán đài ghi chú tổng duyệt cùng 2 thực tập sinh biên kịch suốt từ 22:10 đến 23:05! Chuyên gia hóa trang Hạnh cũng có 3 diễn viên quần chúng xác nhận bà ngồi sửa mũ miện trong phòng hóa trang cánh gà TRÁI liên tục từ 22:20 đến 22:55!",
              loc3: "Người duy nhất lảng vảng gần cánh gà PHẢI đúng lúc cao trào trống chầu (22:40–22:45) chính là Vân! Một nhạc công đánh nhị ngồi mép rèm xác nhận lúc 22:41 thấy Vân lén chạy từ cánh gà trái vòng sau phông hậu sang sát cánh gà phải rồi quay ngược lại ngay lúc 22:44 với gương mặt trắng bệch!",
              loc4: "Cụ đánh trống chầu cao tuổi nhất đoàn kể Kiều Oanh hay nói vui: 'Chữ số cuối mật mã rương sơn son là số vai đào chính kinh điển bà ấy từng đạt huy chương vàng — đúng " + p4 + " vai'. Ngoài ra nhân viên phục trang xác nhận lúc 21:40 Vân biến mất khỏi phòng nghỉ hơn 10 phút dù chưa tới lượt thử đồ!",
              loc5: "Khi bị hỏi tại sao lại lập tức bước ra diễn thay lúc 22:50 không hề tỏ vẻ lo lắng đi tìm Kiều Oanh, giọng Vân thoáng cứng đờ: 'Em... em chỉ sợ hỏng buổi tổng duyệt của đoàn thôi!'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Băng ghi hình tổng duyệt, đồng hồ sức khỏe & tin nhắn",
            brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, camera quay phim tổng duyệt và dữ liệu điện thoại.",
            secret: "Chiếc máy quay phim đặt cố định ở khán đài ghi lại trọn vẹn buổi tổng duyệt — nhưng các góc rìa cánh gà và đồng hồ nạn nhân mới ẩn giấu giây phút gây án!",
            clues: {
              loc1: "Chiếc nhẫn thông minh theo dõi sức khỏe trên tay Kiều Oanh ghi nhận cú va đập gia tốc cực đại kèm ngừng tim đột ngột vào đúng 22:42 (SAU mốc cao trào trống chầu 22:40 đúng 2 phút!).",
              loc2: "Đoạn video quay phim tổng duyệt đặt cuối khán đài chứng minh ngoại phạm tuyệt đối của đạo diễn Đức (ngồi hàng ghế đầu suốt 22:10–23:05); camera cửa phòng ánh sáng xác nhận Tùng không rời phòng suốt 22:10–23:00!",
              loc3: "Tệp ghi âm điện thoại của diễn viên quần chúng quay hậu trường phòng hóa trang cánh gà trái xác nhận bà Hạnh ngồi sửa mũ liên tục từ 22:20 đến 22:55 — trong khi Vân lại rời khỏi phòng từ 22:38 đến 22:46!",
              loc4: "Tin nhắn nháp trong điện thoại Vân lưu lúc 21:10 gửi cho bạn trai: 'Mụ già đó định gạch tên em khỏi giải vàng tuần tới, nhưng tối nay em sẽ không để mụ bước nổi ra khỏi cánh gà đâu!'",
              loc5: "Ghi chú trong điện thoại Kiều Oanh nêu quy tắc mã rương sơn son: '2 số cuối năm khánh thành nhà hát + số dán gương bàn hóa trang + số huy chương vàng vai đào chính'."
            }
          }
        }
      };
    }

    // NHÁNH B: HẠNH (CHUYÊN GIA HÓA TRANG) — SON MÔI TẨM ĐỘC Ô ĐẦU (ACONITINE) + CẮT DÂY THẢ ĐÈN LÊN XÁC CHẾT
    return {
      ...base,
      code1,
      code2: "2225",
      solution: { suspect: "Hanh", method: "ToxicRouge", motive: "FireRevenge" },
      twistText: "Ánh đèn pin soi sâu dưới khe ván gỗ cạnh cọc neo dây ròng rọc cánh gà phải làm lộ ra một chiếc lọ thủy tinh tối màu vỡ góc còn vương mùi hăng tê lưỡi của cao ô đầu (phụ tử) cùng một sợi dây đeo khẩu trang vải màu đen bị đứt mắc ngay vào đinh sắt cọc neo! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được rương gỗ sơn son (mã ${code1})! Bên trong có 2 sự thật rùng rợn: (1) Danh sách đề cử Liên hoan Tuồng thực ra ghi tên chính Vân làm diễn viên triển vọng cùng Kiều Oanh chứ không hề đuổi việc cô; (2) Giấu sâu dưới đáy rương là chiếc chìa khóa chốt cửa cánh gà bị cháy đen từ 8 năm trước kèm lá thư nặc danh tống tiền Kiều Oanh tố cáo chính bà đã cố tình khóa cửa nhốt <strong>Hạnh</strong> trong đám cháy năm xưa để cướp ngôi đào chính! Dưới đáy rương là <strong>máy ghi âm hậu trường khóa mã 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc Kiều Oanh ngừng tim."</em>`,
      lock2Title: "Máy ghi âm hậu trường trong rương đạo cụ (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa trên mốc cao trào trống chầu (22:40) và kết quả pháp y:",
      lock2Unlocked: "Giải mã bản ghi (22:25)! Từ 22:18 trong lúc đang chờ sau cánh gà phải, giọng Kiều Oanh bắt đầu khản đặc đầy kinh hãi khi ngâm thử lời thoại: <em>'Môi tôi... sao tê rát như lửa đốt thế này... ngực thắt chặt lại... hộp son của con Hạnh...'</em> rồi tiếng gục ngã xuống sàn gỗ im bặt lúc 22:25! Mười sáu phút sau (22:41), giữa tiếng trống chầu gầm vang, có tiếng bước chân tiến tới cọc neo dây dưới sàn, giọng <strong>Hạnh</strong> thì thầm lạnh buốt: <em>'Tám năm trước bà đốt nát mặt tôi trong vở tuồng này... đêm nay tôi thả đèn xuống cho bà nằm chung với bóng tối!'</em> — rồi tiếng dao sắc cứa đứt phăng dây neo!",
      fullTruth: "<strong>Hạnh (Chuyên gia hóa trang)</strong> là hung thủ. Tám năm trước, Kiều Oanh đã cố tình khóa cửa cánh gà khi lửa bùng lên để hủy hoại gương mặt của Hạnh nhằm cướp ngôi đào chính. Đêm nay nhân dịp diễn lại đúng vở 'Hồn Oan Giữa Lửa' và vừa bị Kiều Oanh mỉa mai vết sẹo, Hạnh đã chiết xuất độc tố <strong>Aconitine</strong> cực mạnh từ rễ cây ô đầu (phụ tử) trộn đậm đặc vào một hộp son đỏ cổ truyền riêng rồi trực tiếp đưa cho Kiều Oanh tô đậm lúc 22:05 ngay trước giờ diễn. Khi Kiều Oanh đứng chờ ở cánh gà phải mấp máy nhẩm lời thoại và liếm môi, độc chất hấp thụ cực nhanh qua niêm mạc miệng gây tê liệt và rung thất tim cấp tính lúc <strong>22:25</strong> (15 phút trước khi trống chầu nổi lên!). Chờ tới 22:41 khi tiếng trống chầu thanh la gầm vang át hết tiếng động, Hạnh lẻn sang cánh gà phải (làm đứt dây khẩu trang đen móc vào đinh) dùng dao cắt phăng dây ròng rọc ngay cọc neo dưới sàn để chùm đèn 40kg rơi đè lên xác chết, hòng ngụy tạo tai nạn sân khấu và đổ tội cho kỹ thuật viên Tùng cùng đào phụ Vân!",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm cánh gà & hệ thống ròng rọc",
          brief: "Bạn phụ trách kiểm tra vị trí đứt dây ròng rọc, giàn giáo 8m, bàn pha son và vật chứng rơi vãi.",
          secret: "Vân nhảy ra thế vai cực nhanh lúc 22:50 nên trông rất khả nghi — hãy kiểm tra chính xác sợi dây ròng rọc bị cắt ở giàn cao 8m hay ở ngay tầm tay dưới sàn!",
          clues: {
            loc1: "Dưới chân chùm đèn đồng nặng 40kg có hộp son ngà vỡ đôi bắn vung vãi những mảng son đỏ sẫm có mùi hăng ngái rất lạ (khác hẳn mùi sáp ong thơm dịu của các hộp son khác!). Khắc chìm dưới đáy rương đạo cụ cánh gà: '2 số đầu mật mã rương sơn son là 2 số cuối năm khánh thành nhà hát: " + p12 + "'.",
            loc2: "Phát hiện lật kèo: Soi kỹ trên GIÀN GIÁO CAO 8M thấy lớp bụi dày nguyên vẹn, bánh xe ròng rọc hoàn toàn không có dấu vết cưa cắt hay dây cước kích hoạt! Vết đứt dây thừng nằm NGAY TẠI CỌC NEO DƯỚI SÀN CÁNH GÀ PHẢI (ngang tầm thắt lưng!) với mặt cắt sắc lẹm một nhát dao dứt khoát — ai đó đã đứng ngay dưới sàn cắt dây thả đèn!",
            loc3: "Kiểm tra ngăn khóa phụ dưới bàn pha son của Hạnh: tìm thấy một chiếc cối sứ nhỏ còn dính cặn nhựa nâu sẫm có mùi hăng cay nồng và một gói rễ củ khô nhãn ghi chữ Hán 'Ô Đầu — Cấm uống'!",
            loc4: "Kiểm tra hộp hài và phục trang của Vân: hoàn toàn sạch sẽ, không có dao rọc giấy hay dây cước; chiếc dao nhỏ cắt chỉ có dính vụn sợi gai thừng lại nằm trong túi tạp dề của bà Hạnh!",
            loc5: "Trong hộc tủ cá nhân của Hạnh giấu bức ảnh cũ chụp bà thời còn là đào chính rạng rỡ bên cạnh Kiều Oanh 8 năm trước — mặt của Kiều Oanh bị khoét rách bằng mũi kéo!"
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt chết do đèn chùm đập sống, độc son môi hay bị đâm và tính chính xác giờ chết.",
          secret: "CẢNH BÁO PHÁP Y: Một cái đầu bị chùm đèn 40kg đè lên rất dễ khiến điều tra viên kết luận vội là tai nạn đập đầu — hãy soi phản ứng sống ở vết thương đầu và độc tố trong niêm mạc môi!",
          clues: {
            loc1: "Phát hiện chấn động: Vết vỡ xương sọ và rách da đầu do chùm đèn đồng đập vào HOÀN TOÀN KHÔNG CÓ PHẢN ỨNG SỐNG (mép vết rách nhợt nhạt, không sưng nề, không có tia máu phun ra xung quanh!) — chứng tỏ Kiều Oanh ĐÃ TỬ VONG TRƯỚC KHI CHÙM ĐÈN RƠI XUỐNG! Khám khoang miệng thấy niêm mạc môi và đầu lưỡi bỏng rộp nhẹ bất thường, cơ tim có dấu hiệu rối loạn nhịp rung thất cấp tính! Dựa vào thân nhiệt, nạn nhân đã ngừng tim TRƯỚC lúc cao trào trống chầu (22:40) đúng 15 phút!",
            loc2: "Toàn thân nạn nhân không có vết đâm trâm bạc hay chấn thương nào khác xảy ra khi còn sống.",
            loc3: "Xét nghiệm nhanh lớp son đỏ sẫm lấy từ môi Kiều Oanh và mảnh vỡ hộp son ngà: dương tính cực mạnh với ACONITINE (độc tố chiết xuất từ củ ô đầu/phụ tử)! Chỉ cần 2–3mg độc tố này hấp thụ qua niêm mạc môi và nước bọt khi ngâm thoại là đủ gây rung thất chết người chỉ trong 15–20 phút! Dán dưới mặt trong gương bàn hóa trang có ghi: 'Chữ số thứ 3 rương sơn son là " + p3 + "'.",
            loc4: "Cặn nhựa nâu trong chiếc cối sứ dưới bàn hóa trang của bà Hạnh khớp 100% thành phần hóa học với độc tố Aconitine trên môi nạn nhân!",
            loc5: "Hai bàn tay của đào phụ Vân và kỹ thuật viên Tùng hoàn toàn không có vết hằn dây cước hay dấu hóa chất ô đầu."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai từng phút và bóc tách mối hận âm ỉ suốt 8 năm sau vụ hỏa hoạn.",
          secret: "Đào phụ Vân tỏ ra cực kỳ bình tĩnh khi ra diễn thay — nhưng hãy xác minh xem lúc 22:05–22:45 cô ấy thực sự ở đâu trước khi quy tội!",
          clues: {
            loc1: "Đào phụ Vân có chứng cứ ngoại phạm cực kỳ vững chắc: từ 22:15 đến 22:48 cô ngồi luyện thanh và chép lại lời thoại cùng 2 nhạc công đàn nguyệt ngay trong phòng tập cánh gà trái cho tới khi đạo diễn gọi ra diễn thay!",
            loc2: "Kỹ thuật viên Tùng trực trong phòng ánh sáng tầng 2 với phụ tá âm thanh từ 22:10–23:00; đạo diễn Đức ngồi ở hàng ghế khán đài cùng 2 thực tập sinh suốt 22:10–23:05!",
            loc3: "Lời khai của chuyên gia hóa trang Hạnh lộ rõ 2 điểm chí mạng: thứ nhất, cô phục trang xác nhận chính tay Hạnh đã nhất quyết đưa hộp son đỏ đặc biệt vừa pha riêng cho Kiều Oanh tô lại thật dày lúc 22:05; thứ hai, đúng lúc 22:38–22:45 (khi trống chầu nổi lên và đèn chùm rơi!), Hạnh đột ngột rời phòng hóa trang lấy cớ 'đi lấy nước lạnh' không một ai nhìn thấy!",
            loc4: "Cụ đánh trống chầu cao tuổi nhất đoàn kể Kiều Oanh hay nói vui: 'Chữ số cuối mật mã rương sơn son là số vai đào chính kinh điển bà ấy từng đạt huy chương vàng — đúng " + p4 + " vai'. Ngoài ra cụ còn nhớ rõ 8 năm trước trong đêm cháy rạp, chính Hạnh từng hét lên tố Kiều Oanh chốt cửa cánh gà từ ngoài nhưng hồi đó không ai tìm ra chìa khóa!",
            loc5: "Khi bị hỏi về vết sẹo nửa mặt sau lớp khẩu trang đen, đôi mắt bà Hạnh sáng quắc một cách rợn người: 'Cô ta dùng lửa hủy khuôn mặt tôi để giữ sân khấu. Trước giờ diễn tối nay cô ta còn cười bảo tôi đứng trong bóng tối mãi đi... giờ thì ai mới là người phải nằm trong bóng tối?'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Nhẫn thông minh, video hậu trường & dữ liệu số",
          brief: "Bạn phụ trách đọc dữ liệu nhẫn sức khỏe nạn nhân, video quay tổng duyệt và lịch sử tra cứu.",
          secret: "Thời điểm ngừng tim trên chiếc nhẫn thông minh của Kiều Oanh sẽ bóc trần ngay sự thật chùm đèn rơi SAU khi nạn nhân đã chết!",
          clues: {
            loc1: "Chiếc nhẫn thông minh theo dõi sức khỏe trên tay Kiều Oanh ghi nhận nhịp tim loạn thất dữ dội lúc 22:21 rồi ngừng đập vĩnh viễn vào đúng 22:25 (TRƯỚC lúc cao trào trống chầu 22:40 tới 15 phút!). Cảm biến va đập mạnh của chiếc nhẫn lại chỉ báo chấn động lúc 22:41 — tức là chùm đèn rơi xuống SAU khi bà đã tắt thở 16 phút!",
            loc2: "Camera phòng tập cánh gà trái ghi hình đầy đủ đào phụ Vân luyện thanh cùng 2 nhạc công từ 22:15 đến 22:48; camera phòng ánh sáng xác nhận Tùng trực suốt 22:10–23:00; video tổng duyệt xác nhận đạo diễn Đức ngồi hàng ghế đầu suốt 22:10–23:05!",
            loc3: "Camera hành lang sau sân khấu ghi rõ lúc 22:39, bà Hạnh (đeo khẩu trang đen) rẽ về hướng cánh gà PHẢI (không hề đi hướng phòng nước!) và quay ngược lại lúc 22:44 với chiếc khẩu trang bị đứt một bên dây đeo!",
            loc4: "Lịch sử tra cứu trên điện thoại bà Hạnh cách đây 1 tuần: 'chiết xuất aconitine từ rễ ô đầu hòa tan trong sáp ong' và 'tốc độ hấp thụ độc phụ tử qua niêm mạc môi'.",
            loc5: "Ghi chú trong điện thoại Kiều Oanh nêu quy tắc mã rương sơn son: '2 số cuối năm khánh thành nhà hát + số dán gương bàn hóa trang + số huy chương vàng vai đào chính'."
          }
        }
      }
    };
  }
};
