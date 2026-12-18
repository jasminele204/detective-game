window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case05"] = {
  id: "case05",
  order: 5,
  menuTitle: "Vụ 05: Phòng Hát Kín Tầng Hầm Quán Jazz (Ngầm dưới đất)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #05 • QUÁN JAZZ NGẦM 'NỐT ĐEN'",
      title: "PHÒNG HÁT KÍN DƯỚI TẦNG HẦM QUÁN JAZZ",
      intro: "Quán Jazz ngầm 'Nốt Đen' nằm sâu dưới tầng hầm một tòa nhà Pháp cổ, nổi tiếng với căn phòng thu riêng ốp mút tiêu âm dày đặc đến mức tiếng gào thét bên trong cũng không thể lọt ra ngoài. 00:30 rạng sáng, khi nhân viên phá khóa phòng thu vì chờ quá lâu, nhạc sĩ nổi tiếng kiêm chủ quán Đặng Sơn (46 tuổi) đã gục chết bên chân micro kim loại và cây đàn piano. Mặt sàn gỗ quanh chân ông ướt sũng vũng nước từ ly đá đổ, sau gáy vẫn dán một miếng cao dán giảm đau vai gáy, còn bản thảo ca khúc mới sắp phát hành sáng mai bị vò nhàu rơi ngay sát mép ổ điện.",
      timeline: [
        "21:00 — Đêm nhạc tri ân tại tầng hầm bắt đầu; cả 4 người (Minh, Hà, Quang, Lan) đều có mặt tại quán.",
        "22:30 — Ông Sơn lớn tiếng sa thải kỹ thuật viên Minh ngay sau cánh gà và tranh cãi gay gắt chuyện bản quyền ca khúc mới.",
        "22:45 — Ông Sơn than đau mỏi vai gáy, để ca sĩ Hà dán miếng cao giảm đau lên cổ rồi xách ly nước đá đi vào phòng thu cách âm luyện bài, dặn không ai làm phiền trước 00:30.",
        "23:05 — Bà Lan (vợ ông Sơn, từng học ngành dược) bị nhân viên nhìn thấy đứng lặng lẽ ngay trước cửa phòng thu rồi quay bước đi lên cầu thang.",
        "23:25 — Đèn chùm sảnh chính tầng hầm bất ngờ chớp sụt áp 3 giây khi ai đó đóng ngắt cầu dao phụ ở tủ điện hành lang.",
        "00:30 — Quán đã vãn khách; nhân viên phá cửa phòng thu và phát hiện ông Sơn đã tử vong."
      ],
      suspects: [
        { id: "Minh", name: "Minh (Kỹ thuật viên âm thanh)", desc: "Tác giả thực sự của bản hit giúp ông Sơn nổi tiếng nhưng bị cướp trắng bản quyền và vừa bị sa thải lúc 22:30. Nắm rõ sơ đồ dây nối đất và hệ thống điện phòng thu." },
        { id: "Ha", name: "Hà (Ca sĩ chính của quán)", desc: "Người tình bí mật của ông Sơn suốt 2 năm, vừa phát hiện bị ông ta quay clip riêng tư khống chế không cho rời quán. Chính tay cô dán miếng cao giảm đau lên cổ nạn nhân lúc 22:45." },
        { id: "Quang", name: "Quang (Nghệ sĩ saxophone & quản lý)", desc: "Nợ cờ bạc nặng, bị ông Sơn phát hiện biển thủ quỹ quán chiều nay và dọa báo công an. Giữ chiếc chìa khóa phụ mở được cửa phòng thu." },
        { id: "Lan", name: "Lan (Vợ của ông Sơn)", desc: "Từng tốt nghiệp ngành dược; bất ngờ tìm tới quán đêm nay sau khi biết chồng ngoại tình với Hà. Đứng ngay ngoài cửa phòng thu lúc 23:05 và rời đi không nói lời nào." }
      ],
      methods: [
        { id: "ElectroMic", label: "Tháo dây tiếp địa và đấu nguồn 220V vào vỏ micro kim loại kết hợp sàn ướt gây điện giật" },
        { id: "ToxicPatch", label: "Tráo miếng dán giảm đau vai gáy thành miếng dán Fentanyl quá liều hấp thụ qua da rồi dựng hiện trường điện giật" },
        { id: "CableChoke", label: "Dùng dây cáp âm thanh siết cổ từ phía sau rồi hất đổ nước giả tai nạn" }
      ],
      motives: [
        { id: "Copyright", label: "Trả thù việc bị cướp trắng bản quyền ca khúc và bị chèn ép sa thải trắng tay" },
        { id: "AffairControl", label: "Thoát khỏi sự khống chế bằng clip riêng tư và trả thù nỗi nhục tình ái" },
        { id: "MoneyDivorce", label: "Che giấu sổ sách biển thủ tiền quán hoặc ngăn chia tài sản ly hôn" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng thu cách âm, chân micro kim loại & thi thể ông Sơn" },
        { id: "loc2", name: "2. Tủ điện hành lang, dây tiếp địa & bảng điều khiển âm thanh" },
        { id: "loc3", name: "3. Phòng hóa trang của Hà & thùng rác hậu trường" },
        { id: "loc4", name: "4. Quầy bar, két quỹ quản lý & khu vực cầu thang lên mặt phố" },
        { id: "loc5", name: "5. Bàn làm việc, cặp tài liệu & hộp đàn piano của nạn nhân" }
      ],
      lock1Title: "Hộp đựng bản thu gốc khóa số dưới gầm đàn piano (Khóa 4 chữ số)",
      lock1Prompt: "Ghép đúng 4 chữ số mật mã từ hồ sơ của đội (chú ý vị trí từng số, tránh số giờ 2245 gây nhiễu):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2320",
        solution: { suspect: "Minh", method: "ElectroMic", motive: "Copyright" },
        twistText: "Loa kiểm âm trong phòng thu đột ngột phát ra tiếng ù điện chói tai rồi tắt ngấm! Thợ điện tòa nhà vừa mở nắp hộp kỹ thuật sau tường và phát hiện một sợi dây đồng nối tắt cầu dao chống giật vừa bị rút vội bỏ lại dưới khe sàn! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được hộp bản thu gốc (mã ${code1})! Bên trong có bản demo thu âm cũ chứng minh 100% ca khúc sắp phát hành sáng mai là sáng tác gốc của <strong>Minh</strong> bị ông Sơn sửa tên tác giả để độc chiếm hàng tỷ đồng tiền bản quyền, kèm tờ đơn kiện bản quyền Minh từng dọa gửi nhưng bị ông Sơn đe dọa phá nát sự nghiệp! Kèm theo là <strong>máy ghi âm phòng thu khóa mã 4 số</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc nạn nhân ngừng thở."</em>`,
        lock2Title: "Máy ghi âm kỹ thuật số trong hộp piano (HHMM)",
        lock2Prompt: "Tính đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa vào mốc sụt áp đèn chùm (23:25) và kết quả pháp y:",
        lock2Unlocked: "Giải mã bản thu (23:20)! Giữa đoạn dạo piano vang lên tiếng bước chân ông Sơn tiến tới gần micro, tiếng ly đá rơi vỡ, rồi một tiếng nổ điện 'tạch' khô khốc kèm tiếng rên cứng hàm lúc 23:20! Năm phút sau (23:25) vang lên tiếng cửa mở khẽ và giọng <strong>Minh</strong> thì thầm cay đắng: <em>'Mỗi nốt nhạc đó đều là máu của tao... giờ thì ông cứ ôm bản quyền đó xuống mồ đi!'</em>",
        fullTruth: "<strong>Minh (Kỹ thuật viên âm thanh)</strong> là hung thủ. Bị ông Sơn cướp trắng bản quyền ca khúc tâm huyết và sỉ nhục đuổi việc lúc 22:30, Minh không rời quán ngay như lời khai mà lẻn vào tủ kỹ thuật lúc 22:40 (trước khi ông Sơn vào phòng) tháo ngắt dây tiếp địa, nối tắt cầu dao chống giật và đấu ngầm dây lửa 220V qua công tắc điều khiển vào vỏ micro kim loại. Lúc 23:18, khi theo dõi qua kính mờ thấy ông Sơn làm đổ nước đá ướt sàn (hoặc lén đổ sẵn nước gần chân micro), Minh gạt công tắc cấp nguồn từ phòng kỹ thuật bên cạnh lúc <strong>23:20</strong> khiến ông Sơn vừa chạm tay vào micro lập tức bị điện giật rung thất tử vong tại chỗ. Đến 23:25, Minh gạt cầu dao phụ (làm sụt áp đèn chùm 3 giây) để tháo dây nối tắt, trả lại mạch điện bình thường nhằm dựng cảnh rò điện tai nạn.",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm mạch điện & dấu vết phòng thu",
            brief: "Bạn phụ trách kiểm tra micro, ổ cắm, tủ điện, hộp dụng cụ và các dấu vết dàn dựng trong phòng kín.",
            secret: "Bà Lan vợ nạn nhân có bằng dược sĩ và xuất hiện ngay ngoài cửa phòng thu lúc 23:05 — hãy kiểm tra kỹ mạch điện trước khi bị cuốn theo hướng đầu độc!",
            clues: {
              loc1: "Chân micro kim loại đứng ngay mép vũng nước đá có vết xém đen nhỏ ở khớp nối dây cáp. Dưới gầm đàn piano, ông Sơn dán mẩu nhãn nhỏ: '2 số đầu hộp bản thu là năm thành lập quán Nốt Đen: " + p12 + "'.",
              loc2: "Phát hiện chí mạng: Mở hộp đấu nối âm thanh phía sau tủ điện hành lang thấy dây tiếp địa của phòng thu vừa bị cắt rời bằng kìm cắt sắc, đồng thời lớp nhựa cách điện của dây nguồn 220V có dấu kẹp cá sấu vừa kẹp vào rồi tháo ra! Trong túi đồ nghề Minh bỏ quên dưới gầm bàn mixer có đúng chiếc kìm cắt dính bụi đồng mới.",
              loc3: "Thùng rác phòng hóa trang của Hà chỉ có vỏ gói cao dán thảo dược bình thường mua ở hiệu thuốc gần đó, hoàn toàn không có vỏ thuốc kê đơn lạ.",
              loc4: "Dưới khe cửa phòng thu có một phong bì chưa mở — bên trong chỉ là đơn ly hôn đã ký sẵn của bà Lan kèm mảnh giấy: 'Tôi đã biết hết chuyện của anh và Hà, ra tòa giải quyết!'.",
              loc5: "Sổ quỹ trong phòng quản lý đúng là bị Quang sửa số liệu hụt 120 triệu, nhưng chiếc chìa khóa phụ phòng thu vẫn treo nguyên trên móc quầy bar suốt tối."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (điện giật, miếng dán độc hay siết cổ) và tính chính xác giờ chết.",
            secret: "Vết bỏng điện đầu vào (dấu hiệu Joule) đôi khi chỉ nhỏ bằng hạt đậu ở lòng bàn tay — nếu không soi kính lúp kỹ, bạn sẽ dễ bị miếng cao dán sau cổ đánh lừa!",
            clues: {
              loc1: "Kết luận quyết định: Soi kỹ lòng bàn tay phải (tay cầm micro) và gót chân trái nạn nhân phát hiện 2 vết bỏng điện dạng tròn viền trắng xám đặc trưng (dấu bỏng Joule vào và ra) kèm tụ máu cơ tim kiểu rung thất — tử vong chắc chắn do ĐIỆN GIẬT CAO ÁP! Dựa vào thân nhiệt và độ cứng hàm, nạn nhân đã tử vong TRƯỚC lúc đèn chùm chớp sụt áp (23:25) đúng 5 phút!",
              loc2: "Vùng cổ nạn nhân hoàn toàn không có vết hằn dây cáp hay chấm xuất huyết do bị siết cổ.",
              loc3: "Bóc miếng cao dán giảm đau sau gáy ông Sơn xét nghiệm nhanh: 100% thành phần tinh dầu bạc hà và thảo dược bình thường, KHÔNG chứa Fentanyl hay độc tố hấp thụ qua da! Dán dưới mặt trong hộp thuốc sơ cứu hậu trường là giấy nhớ của ông Sơn: 'Chữ số thứ 3 hộp bản thu gốc là " + p3 + "'.",
              loc4: "Mẫu máu nhanh âm tính hoàn toàn với thuốc gây nghiện, thuốc ngủ và chất độc hóa học.",
              loc5: "Trên ngón trỏ tay phải của Minh có một vết trầy nhẹ do vỏ dây điện sắc cứa phải khi tuốt dây đồng."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách khai thác mâu thuẫn lời khai, kiểm chứng ngoại phạm từng phút và động cơ của 4 nghi phạm.",
            secret: "Hà và Quang đều đang cực kỳ hoảng loạn vì sợ lộ chuyện ngoại tình và biển thủ — đừng để sự hoảng loạn của họ che mất lời nói dối lạnh lùng của hung thủ thật!",
            clues: {
              loc1: "Bà Lan bình tĩnh khai lúc 23:05 bà chỉ luồn đơn ly hôn qua khe cửa phòng thu rồi bỏ lên mặt phố bắt taxi về thẳng nhà — tài xế taxi và nhân viên trông xe xác nhận bà rời khỏi quán lúc 23:08!",
              loc2: "Hà bật khóc thừa nhận mình là người tình bị ông Sơn quay clip khống chế, nhưng từ 22:55 đến 23:35 cô đứng hát trọn set nhạc cuối trên sân khấu sảnh chính trước mặt hơn 30 khán giả và anh quản lý Quang đứng thổi saxophone ngay bên cạnh!",
              loc3: "Đáng ngờ nhất là Minh: sau khi bị đuổi việc lúc 22:30, Minh khai đã rời quán ra cửa hàng tiện lợi trên phố từ 22:45. Thế nhưng anh bảo vệ cửa tầng hầm khẳng định tới tận 23:28 mới thấy Minh đeo balô đồ nghề lầm lũi đi từ lối tủ điện hành lang lên cầu thang mặt phố!",
              loc4: "Nhân viên pha chế lâu năm kể ông Sơn rất mê tín: 'Chữ số cuối hộp bản thu ông ấy đặt theo số giải thưởng âm nhạc lớn ông từng nhận — đúng " + p4 + " giải'. Ngoài ra Quang thú nhận mình biển thủ tiền nhưng cả set nhạc 22:55–23:35 anh không rời sân khấu nửa bước.",
              loc5: "Một nhạc công trong ban nhạc tiết lộ lúc 22:32, khi bị ông Sơn xé hợp đồng bản quyền ném vào mặt, Minh không khóc mà chỉ cười gằn một câu rợn người: 'Cẩn thận cái micro tối nay đấy, nó không chịu hát đồ ăn cắp đâu!'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Biểu đồ điện áp, camera & dữ liệu số",
            brief: "Bạn phụ trách kiểm tra đồng hồ điện thông minh tầng hầm, camera cầu thang và lịch sử thiết bị.",
            secret: "Bộ ghi dòng điện tổng của tòa nhà lưu giữ chính xác từng cú sụt áp dù chỉ kéo dài 1 giây — hãy đối chiếu nó với camera cầu thang!",
            clues: {
              loc1: "Bộ ghi dòng điện nhánh phòng thu ghi nhận một cú phóng dòng đoản mạch cực mạnh lúc 23:20 (đúng lúc đồng hồ thông minh ông Sơn ngừng nhịp tim — trước cú sụt áp đèn chùm 23:25 đúng 5 phút) và một thao tác gạt cầu dao ngắt mạch vào đúng 23:25!",
              loc2: "Camera sảnh chính ghi hình liên tục ca sĩ Hà và quản lý Quang biểu diễn trên sân khấu từ 22:55 đến 23:35 — hoàn toàn ngoại phạm vào đúng khung giờ gây án!",
              loc3: "Camera ngoài cổng mặt phố xác nhận bà Lan bước lên taxi rời quán lúc 23:08. Trong khi đó, Minh KHÔNG hề bước lên mặt phố lúc 22:45 như lời khai — mãi tới 23:28 camera cầu thang mới ghi hình anh ta đi vội ra ngoài!",
              loc4: "Điện thoại Minh lưu sơ đồ chi tiết mạch cấp nguồn 220V và cách đấu tắt cầu dao chống giật (ELCB) của chính tòa nhà Pháp cổ này.",
              loc5: "Ghi chú trong máy tính bảng của ông Sơn giải thích quy tắc mã hộp bản thu: '2 số năm thành lập quán Nốt Đen + số dán hộp thuốc sơ cứu + số giải thưởng âm nhạc lớn'."
            }
          }
        }
      };
    }

    // NHÁNH B: HÀ (CA SĨ CHÍNH) — MIẾNG DÁN FENTANYL QUÁ LIỀU HẤP THỤ QUA DA + DỰNG CẢNH ĐIỆN GIẬT
    return {
      ...base,
      code1,
      code2: "2310",
      solution: { suspect: "Ha", method: "ToxicPatch", motive: "AffairControl" },
      twistText: "Một nhân viên dọn phòng hóa trang vừa tìm thấy phía sau gương trang điểm một chiếc vỏ bao y tế bằng giấy bạc bị xé vội in dòng cảnh báo đỏ rực 'Fentanyl Transdermal System 100 mcg/h — Thuốc giảm đau gây nghiện kiểm soát đặc biệt'! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được hộp bản thu gốc (mã ${code1})! Bên trong không có tranh chấp bản quyền (hợp đồng Minh đã được ông Sơn ký trả phần trăm nhuận bút từ hôm qua), mà có một chiếc USB dán nhãn tên <strong>ca sĩ Hà</strong> chứa hàng loạt đoạn clip riêng tư quay lén kèm bản hợp đồng ràng buộc ép cô phải phục tùng ông Sơn 5 năm không được ký hãng đĩa mới! Dưới đáy hộp là <strong>máy ghi âm phòng thu khóa mã 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Sơn ngừng thở."</em>`,
      lock2Title: "Máy ghi âm kỹ thuật số trong hộp piano (HHMM)",
      lock2Prompt: "Tính đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân ngừng thở dựa vào mốc sụt áp đèn chùm (23:25) và kết quả pháp y:",
      lock2Unlocked: "Giải mã bản thu (23:10)! Từ 23:02 tiếng đàn piano của ông Sơn chậm dần rối loạn, giọng ông lè nhè mơ màng: <em>'Sao miếng cao dán của con Hà nóng rát thế này... mắt mờ quá... thở không nổi...'</em> rồi tiếng gục xuống bàn phím lúc 23:10! Mười lăm phút sau (23:25) có tiếng mở cửa bằng chìa khóa phụ, tiếng nước hất xuống sàn và giọng <strong>Hà</strong> run rẩy thì thầm: <em>'Đừng trách em... là anh ép em tới đường cùng!'</em>",
      fullTruth: "<strong>Hà (Ca sĩ chính)</strong> là hung thủ. Bị ông Sơn quay clip riêng tư khống chế suốt 2 năm và tối nay lại bị đe dọa tung clip nếu dám sang hãng đĩa khác, Hà đã mua chui 2 miếng dán giảm đau gây nghiện Fentanyl liều cực cao từ một phòng khám tư nhân rồi khéo léo tráo ruột vào lớp vỏ cao dán thảo dược. Lúc 22:45, chính tay Hà dán miếng dán độc (đã làm ấm để đẩy nhanh tốc độ ngấm qua da) ngay sau gáy ông Sơn trước khi ông vào phòng thu. Chỉ sau 25 phút hấp thụ cấp tính, ông Sơn rơi vào suy hô hấp sâu và ngừng thở lúc <strong>23:10</strong>. Đến 23:24 (giờ nghỉ giữa 2 set hát), Hà mượn chìa khóa phụ của Quang lẻn vào phòng thu, hất đổ ly nước đá xuống chân micro và chạy ra gạt ngắt cầu dao phụ lúc 23:25 để đánh lạc hướng cả đội sang vụ điện giật của kỹ thuật viên Minh (còn sự xuất hiện của bà Lan lúc 23:05 vô tình trở thành vỏ bọc hoàn hảo che mắt mọi người!).",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm mạch điện & dấu vết phòng thu",
          brief: "Bạn phụ trách kiểm tra mạch điện, chìa khóa phòng thu, thùng rác hậu trường và các dấu vết dàn dựng.",
          secret: "Bà Lan vợ nạn nhân tốt nghiệp ngành dược và đứng ngay ngoài cửa phòng thu lúc 23:05 — hãy kiểm tra xem bà ấy có thực sự bước vào phòng hay chỉ là mồi nhử!",
          clues: {
            loc1: "Kiểm tra chân micro kim loại và ổ điện gần vũng nước đá: lớp vỏ cách điện nguyên vẹn, dây cáp KHÔNG có vết cháy xém! Kỳ lạ là vũng nước đổ bắn tung tóe về phía chân micro như bị ai đó cố ý hất từ cửa vào. Dưới gầm đàn piano có nhãn nhỏ: '2 số đầu hộp bản thu là năm thành lập quán Nốt Đen: " + p12 + "'.",
            loc2: "Mở tủ điện hành lang và hộp đấu nối âm thanh: dây tiếp địa của phòng thu vẫn bắt ốc chặt nguyên, cầu dao chống giật (ELCB) hoạt động hoàn hảo 100% — tuyệt đối KHÔNG hề có bẫy đấu điện 220V! Tuy nhiên trên tay gạt cầu dao phụ (bị ngắt lúc 23:25) bám một hạt kim tuyến màu bạc rất mảnh — trùng loại kim tuyến trên chiếc váy diễn của ca sĩ Hà!",
            loc3: "Bới sâu dưới thùng rác phòng hóa trang của Hà, bạn tìm thấy vỏ miếng dán thảo dược bị rạch khéo léo để tráo ruột cùng một chiếc máy sấy tóc mini còn ấm đặt sát gương (dùng làm nóng da/miếng dán tăng tốc độ ngấm thuốc!).",
            loc4: "Dưới khe cửa phòng thu có phong bì đơn ly hôn bà Lan luồn từ ngoài vào (không có dấu hiệu cửa bị mở lúc 23:05). Chiếc chìa khóa phụ của quản lý Quang lúc 23:22 bị mất khỏi móc quầy bar trong 5 phút rồi mới xuất hiện lại!",
            loc5: "Hợp đồng bản quyền trong cặp ông Sơn ghi rõ đã đồng ý chia 40% tác quyền cho Minh — hai người thực ra chỉ cãi nhau chuyện chậm lương chứ không hề cướp bản quyền."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (điện giật, miếng dán độc hay siết cổ) và tính chính xác giờ chết.",
          secret: "CẢNH BÁO: Nếu bạn chỉ nghe thấy cú sụt áp lúc 23:25 và thấy vũng nước đá dưới sàn, rất dễ đoán nhầm là điện giật — hãy khám kỹ đồng tử và vùng da dưới miếng dán sau gáy!",
          clues: {
            loc1: "Kết luận lật ngược hiện trường: Toàn thân nạn nhân (kể cả lòng bàn tay và bàn chân) HOÀN TOÀN KHÔNG có vết bỏng điện Joule nào! Thay vào đó, hai đồng tử co nhỏ li ti như đầu kim, phổi phù nặng và vùng da sau gáy dưới miếng cao dán ửng đỏ rộp nhẹ dính lớp gel thuốc trong suốt — dấu hiệu kinh điển của ngộ độc cấp Fentanyl hấp thụ qua da gây liệt hô hấp! Dựa vào thân nhiệt, nạn nhân đã ngừng thở TRƯỚC lúc đèn chùm chớp sụt áp (23:25) đúng 15 phút!",
            loc2: "Vùng cổ nạn nhân không có bất kỳ vết siết dây cáp nào.",
            loc3: "Xét nghiệm nhanh miếng dán lấy từ gáy ông Sơn: mặt ngoài dán đè lớp vải cao dán thảo dược giả, nhưng lõi bên trong ghép chồng tới 2 miếng dán giảm đau gây nghiện Fentanyl liều 100 mcg/h — đủ giết chết người trưởng thành chỉ trong 25–30 phút sau khi dán (đặc biệt khi bị làm nóng)! Dán dưới nắp hộp thuốc sơ cứu hậu trường có ghi: 'Chữ số thứ 3 hộp bản thu gốc là " + p3 + "'.",
            loc4: "Kiểm tra dấu vân tay trên lớp màng nhựa bóc ra từ miếng dán Fentanyl tìm thấy sau gương phòng hóa trang: trùng khớp 100% với vân tay của ca sĩ Hà — không hề có vân tay của bà Lan!",
            loc5: "Dạ dày nạn nhân chỉ có nước lọc sạch, chứng tỏ độc tố xâm nhập 100% qua đường da sau gáy."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai từng phút và bóc tách mối quan hệ mờ ám giữa nạn nhân với 4 nghi phạm.",
          secret: "Việc bà Lan tốt nghiệp ngành dược là một cái bẫy tâm lý cực lớn — hãy kiểm tra xem AI là người thực sự chạm vào gáy ông Sơn lúc 22:45 và rời sân khấu lúc 23:22!",
          clues: {
            loc1: "Bà Lan khẳng định mình chỉ đứng ngoài cửa luồn phong bì đơn ly hôn qua khe cửa lúc 23:05 rồi lập tức lên phố bắt taxi về nhà lúc 23:08 — nhân viên phục vụ đứng đầu hành lang xác nhận bà Lan KHÔNG HỀ mở cửa phòng thu và không tiếp xúc trực tiếp với ông Sơn!",
            loc2: "Minh có ngoại phạm hoàn toàn vững chắc: sau khi cãi nhau lúc 22:30, anh ta bỏ lên cửa hàng tiện lợi trên mặt phố ngồi uống bia giải sầu với người bạn từ 22:48 đến tận 23:35 (có hóa đơn và nhân chứng xác nhận)!",
            loc3: "Quản lý Quang thừa nhận biển thủ tiền nhưng cả buổi tối từ 22:50 đến 23:35 anh đứng chơi saxophone cùng ban nhạc và chốt sổ ngay quầy bar trước mặt nhân viên pha chế. Tuy nhiên, Quang nhớ rõ vào giờ nghỉ giải lao giữa 2 set hát (23:20–23:28), ca sĩ Hà đột ngột biến mất khỏi cánh gà với lý do 'đi rửa mặt' đúng lúc chiếc chìa khóa phụ ở quầy bar biến mất!",
            loc4: "Nhân viên pha chế lâu năm kể ông Sơn từng nói: 'Chữ số cuối hộp bản thu ông ấy đặt theo số giải thưởng âm nhạc lớn ông từng nhận — đúng " + p4 + " giải'. Ngoài ra phục vụ bàn xác nhận chính tay Hà đã tự lấy miếng dán từ túi riêng của cô (chứ không phải hộp thuốc của quán) áp lên gáy ông Sơn lúc 22:45!",
            loc5: "Khi đối chất với vỏ bao Fentanyl, giọng Hà vỡ òa cay đắng: 'Ông ta giữ clip quay lén dọa gửi cho gia đình và báo chí nếu tôi dám rời khỏi quán... tôi dán cho ông ta ngủ yên một giấc để lấy lại tự do!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Đồng hồ sức khỏe, camera & lịch sử giao dịch",
          brief: "Bạn phụ trách đọc dữ liệu đồng hồ thông minh nạn nhân, camera cầu thang và giao dịch ẩn.",
          secret: "Cú sụt áp lúc 23:25 thực chất xảy ra SAU khi nạn nhân đã chết — dữ liệu từ cổ tay ông Sơn sẽ lật tẩy ngay màn dàn dựng điện giật!",
          clues: {
            loc1: "Đồng hồ sức khỏe trên tay ông Sơn ghi nhận nhịp thở và nhịp tim chậm dần từ 23:00 rồi ngừng đập hoàn toàn vào đúng 23:10 (TRƯỚC cú sụt áp cầu dao 23:25 tới 15 phút — bác bỏ hoàn toàn giả thuyết chết vì điện giật lúc 23:25!).",
            loc2: "Camera cầu thang mặt phố ghi hình Minh rời tầng hầm từ 22:46 và chỉ quay lại lấy đồ lúc 23:40; bà Lan lên mặt phố rời đi lúc 23:08; Quang đứng trong tầm camera quầy bar suốt 22:50–23:35.",
            loc3: "Camera góc hành lang quầy bar ghi rõ lúc 23:22, ca sĩ Hà lén rút chiếc chìa khóa phụ trên móc, đi thẳng vào hành lang phòng thu và chỉ bước ra lúc 23:26 (ngay sau khi đèn chùm sụt áp 1 giây)!",
            loc4: "Lịch sử chuyển khoản ẩn trên điện thoại Hà có một giao dịch 8 triệu đồng cách đây 2 ngày gửi tới một tay cò thuốc giảm đau ung thư trái phép với nội dung '2 miếng dán 100'.",
            loc5: "Ghi chú trong máy tính bảng của ông Sơn giải thích quy tắc mã hộp bản thu: '2 số năm thành lập quán Nốt Đen + số dán hộp thuốc sơ cứu + số giải thưởng âm nhạc lớn'."
          }
        }
      }
    };
  }
};
