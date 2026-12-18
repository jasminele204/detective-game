window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case17"] = {
  id: "case17",
  order: 17,
  menuTitle: "Vụ 17: Miếu Thủy Thần Giữa Đảo Sương (7 Cây Nến Thất Tinh)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #17 • MIẾU THỦY THẦN TRÊN CỒN CÁT CÔ LẬP",
      title: "MIẾU CỔ ĐẢO SƯƠNG & VÒNG NẾN THẤT TINH",
      intro: "Mưa bão cuối thu nhấn chìm con nước xiết quanh chiếc cồn cát cô lập giữa sông, nơi ngôi miếu thờ thủy thần hàng trăm năm tuổi sắp bị xe ủi san phẳng làm khu đô thị ven sông. Bất chấp lời can ngăn, đại gia bất động sản Lê Hoàng Bách (55 tuổi — kẻ từng duyệt lệnh lấp 30 ngôi mộ vô danh quanh miếu) vẫn thuê người lập đàn trấn yểm đêm nay. Đúng 23:20, đẩy cánh cửa gỗ mục vào miếu, cả đoàn lạnh toát sống lưng: bức tượng gỗ đen kịt ở chính điện đang rỉ từng giọt nước sẫm như khóc oán, dưới sàn là vòng tròn 7 cây nến đỏ thất tinh (6 cây đã phụt tắt, chỉ còn cây trung tâm lập lòe ma quái). Ông Bách nằm cứng đờ chính giữa vòng nến ẩm ướt, hai chân trần tím tái, bàn tay co quắp nắm chặt một hình nhân giấy cháy dở, bên cạnh là bát nước lá trừ tà uống cạn một nửa.",
      timeline: [
        "21:00 — Dòng nước dâng cuộn xiết cô lập hoàn toàn cồn cát; cả 4 người (Ông Ba, Ngọc, Sang, Điệp) bị kẹt lại qua đêm quanh miếu cổ.",
        "21:50 — Nhà nghiên cứu Ngọc bày vòng 7 cây nến đỏ thất tinh và pha bát nước lá ngải cứu trừ tà đặt cạnh bệ tượng gỗ theo yêu cầu lễ trấn yểm.",
        "22:10 — Thầy phong thủy Sang và ông Bách cãi nhau nảy lửa ngoài bậc thềm về vụ ông Bách nghi ngờ Sang lừa 15 tỷ tiền bùa trấn yểm giả.",
        "22:15 — Ông Bách cởi bỏ giày bước chân trần vào ngồi một mình giữa vòng 7 cây nến làm lễ khấn xin phép phá miếu.",
        "22:40 — Một tiếng sét đánh nổ chát chúa sát mặt sông, chiếc chuông gió đồng bị nứt trên mái hiên rơi vỡ loảng xoảng xuống bậc đá, đúng lúc dàn đèn pha năng lượng quanh bến đò phụt tắt tối đen suốt 8 phút (22:40–22:48).",
        "23:20 — Chờ quá lâu không thấy tiếng khấn, cả nhóm đẩy cửa miếu bước vào và phát hiện thi thể ông Bách."
      ],
      suspects: [
        { id: "OngBa", name: "Ông Ba (Người chèo đò già kiêm giữ miếu — 67 tuổi)", desc: "Quản lý máy phát điện nhỏ dưới bến đò, thông thuộc từng hòn gạch nứt và rãnh thoát nước cổ dưới nền miếu. Đứa cháu nội duy nhất của ông từng chết đuối ngay dưới chân cầu tàu cách đây 5 năm vì dự án hút cát trộm của ông Bách." },
        { id: "Ngoc", name: "Ngọc (Nhà nghiên cứu văn hóa dân gian — 33 tuổi)", desc: "Người trực tiếp thắp 7 cây nến thất tinh, đốt nhang ngải cứu và pha bát nước lá trừ tà lúc 21:50. Cha ruột cô từng phát điên rồi qua đời sau khi bị ông Bách san ủi khu mộ gia tộc." },
        { id: "Sang", name: "Sang (Thầy phong thủy kiêm môi giới đất — 41 tuổi)", desc: "Vừa nhận 15 tỷ hứa làm lễ giải hạn cho dự án nhưng bị ông Bách phát hiện dùng cổ vật giả và dọa sáng mai giao thẳng cho công an. Cãi nhau kịch liệt lúc 22:10." },
        { id: "Diep", name: "Điệp (Thư ký thân tín kiêm cháu bên vợ — 28 tuổi)", desc: "Giữ hộp thuốc cá nhân của nạn nhân và khóa bến đò. Đang bị ông Bách kiểm tra sổ sách nghi ngờ tuồn 9 tỷ sang tài khoản riêng và đe dọa cắt đứt toàn bộ quyền thừa kế." }
      ],
      methods: [
        { id: "ElectrocuteMud", label: "Câu dây điện 220V từ máy phát bến đò qua mạch gạch bùn ẩm giữa vòng 7 cây nến giật chết nạn nhân giả cảnh sét đánh trời phạt" },
        { id: "GelsemiumTea", label: "Hòa chiết xuất độc Lá Ngón (Gelsemium elegans) vào bát nước lá trừ tà, đốt khói ngải cứu đặc át mùi đắng gây liệt hô hấp" },
        { id: "RiverCurse", label: "Lời nguyền vòng thất tinh và cú sét đánh làm nạn nhân hoảng loạn quá độ dẫn tới nhồi máu cơ tim tự nhiên" }
      ],
      motives: [
        { id: "DredgeRevenge", label: "Trả thù cho đứa cháu nội chết đuối 5 năm trước dưới vụ hút cát trộm của ông Bách và đòi nợ 30 ngôi mộ bị lấp" },
        { id: "TombDestroy", label: "Trả thù việc ông Bách san phẳng mồ mả gia tộc khiến cha ruột phát điên qua đời đau đớn" },
        { id: "BribeEmbezzle", label: "Ngăn bị nộp đơn tố cáo vụ lừa 15 tỷ tiền trấn yểm hoặc vụ biển thủ 9 tỷ tiền công ty" }
      ],
      locations: [
        { id: "loc1", name: "1. Vòng 7 cây nến thất tinh, sàn gạch bùn, tượng gỗ & thi thể" },
        { id: "loc2", name: "2. Nhà chòi máy phát điện dưới bến đò & rãnh thoát nước cổ" },
        { id: "loc3", name: "3. Bàn đặt bát nước lá trừ tà, lư ngải cứu & hộp đồ của Ngọc" },
        { id: "loc4", name: "4. Lán trại chờ đò, túi thuốc của Điệp & hành lý thầy Sang" },
        { id: "loc5", name: "5. Bậc đá chuông gió rơi vỡ & tủ kinh sách cũ trong miếu" }
      ],
      lock1Title: "Hòm gỗ mục khóa số chôn lửng sau bệ tượng Thủy Thần (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ nhóm điều tra (tránh nhầm với 7 cây nến hay 30 ngôi mộ):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2242",
        solution: { suspect: "OngBa", method: "ElectrocuteMud", motive: "DredgeRevenge" },
        twistText: "Khi điều tra viên nhấc một viên gạch vuông rêu phong ngay dưới bàn chân trần nạn nhân lên, tia đèn pin làm cả đội lạnh sống lưng: nằm sâu trong lớp bùn sũng nước giữa vòng 7 cây nến là một THANH ĐỒNG TRẦN nối vào sợi dây cáp điện bọc cao su đen chạy ngầm theo rãnh thoát nước cổ ra thẳng nhà chòi máy phát dưới bến đò! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được hòm gỗ mục sau bệ tượng (mã ${code1})! Bên trong đảo ngược toàn bộ nghi ngờ: (1) Đơn tố cáo cha cô Ngọc thực ra chỉ nhầm tên chủ đầu tư khác chứ không phải ông Bách (ông Bách còn chi tiền bồi thường di dời mộ rất sòng phẳng!); (2) Ngược lại, trong hòm giấu tờ biên bản dìm xuồng mật cách đây 5 năm chứng minh chính tàu hút cát lậu của ông Bách đã va chìm chiếc xuồng nhỏ khiến đứa cháu nội duy nhất của <strong>Ông Ba chèo đò</strong> chết đuối — rồi ông Bách đút tiền chạy án bịt miệng gia đình ông! Kèm theo là <strong>chiếc máy ghi âm nhỏ bọc túi chống nước</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Bách ngừng thở."</em>`,
        lock2Title: "Máy ghi âm bọc chống nước trong hòm gỗ (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc sấm nổ & đèn bến đò phụt tắt (22:40) và kết quả pháp y:",
        lock2Unlocked: "Giải mã máy ghi âm (22:42)! Đúng 22:40 tiếng sấm nổ dội và chuông gió rơi vỡ, đèn bến đò sập nguồn, chỉ 2 phút sau (22:42) vang lên tiếng 'xẹt xẹt' chập điện khét lẹt dưới lớp nước bùn giữa vòng nến, tiếng ông Bách hét co giật thất thanh nghẹt cứng: <em>'Á... nóng cháy chân... người giật cứng rồi... buông...'</em> rồi ngã vật tắt thở lúc 22:42! Ngoài bến đò vang lên tiếng cần gạt cầu dao ngắt cái 'cạch' kèm giọng khàn đặc của <strong>Ông Ba</strong>: <em>'Năm năm trước cháu tao chết dưới đáy sông lạnh... hôm nay cho mày nếm lửa trời ngay giữa vòng nến!'</em>",
        fullTruth: "<strong>Ông Ba (Người chèo đò già)</strong> là hung thủ. Năm năm trước con tàu hút cát lậu của ông Bách đâm chìm xuồng giết chết đứa cháu nội duy nhất của ông rồi chạy án thoát tội. Biết đêm nay ông Bách sẽ ngồi chân trần giữa nền miếu ẩm làm lễ, ông Ba đã bí mật đào rãnh gạch cổ nối sợi cáp ngầm từ <strong>máy phát điện 220V</strong> dưới chòi bến đò luồn tới một thanh đồng chìm ngay dưới lớp bùn sũng nước giữa vòng 7 cây nến thất tinh! Đợi đúng khoảnh khắc sấm nổ rạch trời lúc 22:40 (đồng thời ngắt dây đèn bến đò giả cảnh sét đánh mất điện!), ông Ba gạt cầu dao phụ giật thẳng dòng điện 220V qua nền gạch ướt khiến ông Bách co cứng cơ hô hấp và ngừng tim tử vong lúc <strong>22:42</strong>, sau đó ngắt nguồn rồi giả vờ chạy ra cùng mọi người!",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm vòng nến thất tinh & chòi máy phát",
            brief: "Bạn phụ trách kiểm tra nền gạch bùn giữa vòng nến, hệ thống máy phát bến đò và đồ dùng 4 nghi phạm.",
            secret: "Bát nước lá trừ tà của Ngọc nằm ngay bên xác rất dễ gợi ý sang án hạ độc — hãy cậy viên gạch ướt dưới chân trần nạn nhân và kiểm tra nhà chòi máy phát điện!",
            clues: {
              loc1: "Phát hiện chí mạng: Viên gạch bùn ướt ngay giữa vòng 7 cây nến dẫn thẳng tới một thanh đồng trần bị cháy đen đầu và sợi cáp ngầm luồn qua khe rãnh thoát nước cổ ra phía bến đò! Bàn chân trái và gấu quần nạn nhân cháy xém mùi nhựa khét! Khắc chìm dưới chân đế bệ đá tượng Thủy Thần: '2 số đầu hòm gỗ mục là 2 số cuối năm xây ngôi miếu cổ này: " + p12 + "' (tránh nhầm 7 nến hay 30 mộ).",
              loc2: "Trong nhà chòi máy phát điện bến đò (chỉ Ông Ba giữ khóa!), ổ đấu nối phụ 220V bị tháo vội để lòi 2 đầu dây đồng còn ấm nhiệt, bên cạnh là đôi găng tay cao su cách điện dày ướt sũng và chiếc kìm cắt dây mới dùng!",
              loc3: "Bát nước lá ngải cứu trừ tà còn lại một nửa và túi đồ nghề của nhà nghiên cứu Ngọc hoàn toàn sạch sẽ, không chứa bất kỳ loại lá độc hay chiết xuất thảo mộc nguy hiểm nào!",
              loc4: "Chiếc điện thoại và hành lý của thầy Sang chỉ toàn đồ đồng giả mua trên mạng — không có dụng cụ điện hay chất độc. Túi thuốc của Điệp còn nguyên số lượng.",
              loc5: "Sợi dây buộc chiếc chuông gió đồng rơi vỡ lúc 22:40 có dấu gỉ đứt tự nhiên do gió bão mạnh chứ không phải bị ai cắt."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt điện giật nhân tạo 220V, sét đánh tự nhiên, ngộ độc Lá Ngón và tính giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Đừng bị vụ sét đánh lúc 22:40 đánh lừa thành án 'trời phạt' — hãy tìm ngay HOA VĂN LICHTENBERG hoặc VẾT BỎNG ĐIỆN JOULE trên bàn chân trần nạn nhân!",
            clues: {
              loc1: "Kết luận đanh thép: Trên toàn thân nạn nhân HOÀN TOÀN KHÔNG có hoa văn hình nhánh cây (Lichtenberg figures) đặc trưng của sét đánh trời tự nhiên! Thay vào đó, lòng bàn chân trái và cổ chân phải in rõ VẾT BỎNG ĐIỆN JOULE SÂU màu trắng xám có viền cháy khét đen (bằng chứng tuyệt đối của ĐIỆN GIẬT 220V QUA NỀN ĐẤT ẨM!). Đồng tử mắt bình thường, không hề giãn to hay sùi bọt trắng! Dựa vào thân nhiệt, nạn nhân đã ngừng tim SAU lúc sấm nổ & đèn bến đò phụt tắt (22:40) đúng 2 phút!",
              loc2: "Xét nghiệm nhanh bát nước lá trừ tà và dịch dạ dày ông Bách: chỉ có nước lá ngải cứu và sả chanh sạch, HOÀN TOÀN ÂM TÍNH với Lá Ngón (Gelsemium elegans) hay bất kỳ độc chất nào!",
              loc3: "Cơ tay nạn nhân co cứng dữ dội và nắm chặt hình nhân giấy cháy dở là do hiện tượng co cơ tetani khi dòng điện 220V đi qua cơ thể! Dán dưới mặt trong nắp hộp kinh sách cổ cạnh lư hương có ghi: 'Chữ số thứ 3 hòm gỗ mục là " + p3 + "'.",
              loc4: "Khám nhanh bàn tay 4 nghi phạm: hai tay Ngọc, Sang và Điệp sạch nguyên; riêng lòng bàn tay Ông Ba hằn vết cao su mới và thoang thoảng mùi nhựa dây đồng khét!",
              loc5: "Bác bỏ hoàn toàn giả thuyết nhồi máu cơ tim tự nhiên — mạch vành sạch bình thường."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai trong khoảng 22:30–22:50 và bóc tách mối thù 5 năm dưới lòng sông.",
            secret: "Thầy Sang vừa cãi nhau lớn lúc 22:10 còn Điệp giữ khóa bến đò — hãy kiểm chứng thật kỹ xem AI đang đứng một mình trong nhà chòi máy phát đúng 22:42!",
            clues: {
              loc1: "Nhà nghiên cứu Ngọc, thầy phong thủy Sang và thư ký Điệp có chứng cứ ngoại phạm vững chắc: từ 22:20 đến 22:55 cả ba ngồi trú mưa ngay trong lán trại chờ đò đầu bến nói chuyện to tiếng suốt cả tiếng đồng hồ (chính Điệp quay clip đoạn nước dâng lúc 22:41 thấy rõ cả ba người trong lán!).",
              loc2: "Kẻ duy nhất biến mất hoàn toàn từ 22:30 đến 22:50 chính là Ông Ba chèo đò! Ông khai đi buộc lại mũi thuyền dưới mép sông rồi tiện tay xuống chòi máy phát kiểm tra nhớt máy — nhưng rõ ràng lán trại nhìn thẳng xuống cầu tàu và KHÔNG hề có bóng người nào xuống buộc thuyền!",
              loc3: "Thư ký Điệp tiết lộ hồi chiều lúc cô đi khảo sát nền miếu từng bắt gặp Ông Ba lén đào dưới rãnh gạch cổ, nhưng ông gắt gỏng nói 'chỉ khơi thông nước mưa cho miếu khỏi ngập'!",
              loc4: "Cụ đánh cá ven bờ sông đối diện kể chuyện cũ: 'Chữ số cuối mật mã hòm gỗ mục là số năm tròn tính từ vụ chìm xuồng cháu Ông Ba tới nay — đúng " + p4 + " năm'. Ngoài ra Sang xác nhận lúc 22:40 nghe rõ tiếng máy phát điện dưới chòi đột ngột gầm tải nặng lên hẳn rồi 3 phút sau mới hạ xuống!",
              loc5: "Khi bị đối chất với đoạn cáp đồng ngầm dưới bùn, đôi mắt đục ngầu của Ông Ba ráo hoảnh đầy bi thương: 'Năm năm trước tàu cát của nó nuốt chửng cháu tao rồi cả tòa lẫn làng im lặng. Đêm nay tao mượn đúng tiếng sấm trời để nó trả nợ máu!'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Đồng hồ chống nước, clip trú mưa & log máy phát",
            brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, video trên máy Điệp và cảm biến điện áp.",
            secret: "Đoạn video ngắn quay cảnh bão lúc 22:41 trên máy Điệp và dữ liệu cảm biến phụ tải máy phát sẽ khóa chặt thời điểm đóng cầu dao 220V!",
            clues: {
              loc1: "Đồng hồ thông minh chống nước trên tay ông Bách ghi nhận nhịp tim bình thường suốt tới 22:41:50, sau đó đột ngột mất tín hiệu loạn nhịp thất và tim ngừng đập vĩnh viễn vào đúng 22:42 (SAU lúc sấm nổ & đèn bến đò phụt tắt 22:40 đúng 2 phút!).",
              loc2: "Video quay cảnh mưa lũ trong điện thoại của Điệp (dài từ 22:38 đến 22:48) ghi hình rõ Ngọc, Sang và Điệp ngồi cùng nhau trong lán trại — cả ba hoàn toàn ngoại phạm! Trên audio đoạn clip lúc 22:42 nghe rõ tiếng máy phát điện dưới chòi gầm rít vọt tải đúng 18 giây rồi tắt phụt!",
              loc3: "Đồng hồ đếm điện tử gắn trên tủ máy phát điện bến đò ghi nhận một đỉnh tiêu thụ bất thường hơn 2.400W ngắn mạch đất vào đúng 22:42:05 (trùng khớp thời điểm dòng điện 220V truyền qua nền gạch bùn!).",
              loc4: "Tin nhắn cũ chưa xóa trên máy ông Bách lưu lại thỏa thuận kín 5 năm trước về việc chi tiền bồi thường dìm vụ va chạm xuồng làm cháu Ông Ba chết đuối.",
              loc5: "Ghi chú trong điện thoại ông Bách nêu quy tắc mở hòm gỗ mục sau tượng: '2 số cuối năm xây ngôi miếu cổ + số dán hộp kinh sách cạnh lư hương + số năm tròn kể từ vụ chìm xuồng cháu Ông Ba'."
            }
          }
        }
      };
    }

    // NHÁNH B: NGỌC (NHÀ NGHIÊN CỨU VĂN HÓA DÂN GIAN) — ĐỘC LÁ NGÓN (GELSEMIUM ELEGANS) TRONG BÁT NƯỚC LÁ TRỪ TÀ
    return {
      ...base,
      code1,
      code2: "2232",
      solution: { suspect: "Ngoc", method: "GelsemiumTea", motive: "TombDestroy" },
      twistText: "Khi ánh đèn pin soi sâu vào hốc bụng rỗng của bức tượng gỗ Thủy Thần đang rỉ nước sẫm, cả đội lạnh sống lưng lôi ra một túi bùa giấy vàng còn ẩm sũng rượu trắng — bên trong nhồi đầy những nhánh lá xanh hình bầu dục nhẵn bóng vừa bị vò nát: lá ngón cực độc (Gelsemium elegans)! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được hòm gỗ mục sau bệ tượng (mã ${code1})! Bên trong đảo ngược toàn bộ câu chuyện: (1) Giấy xác nhận bồi thường năm xưa chứng minh cháu Ông Ba thực ra chỉ bị thương nhẹ rồi chuyển đi nơi khác sống, còn người qua đời thật trong vụ san ủi đất đai 4 năm trước lại là cha ruột nhà nghiên cứu <strong>Ngọc</strong> — vì bị ông Bách thuê côn đồ san phẳng toàn bộ khu mộ gia tộc khiến ông phát điên tự tử! (2) Trong hòm còn có tờ giấy ghi lại bản di chúc đe dọa xóa sạch tư liệu khảo cổ của Ngọc! Kèm theo là <strong>chiếc máy ghi âm nhỏ bọc túi chống nước</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Bách ngừng thở."</em>`,
      lock2Title: "Máy ghi âm bọc chống nước trong hòm gỗ (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc sấm nổ & đèn bến đò phụt tắt (22:40) và kết quả pháp y:",
      lock2Unlocked: "Giải mã máy ghi âm (22:32)! Trong tiếng mưa đập rào rào lên mái ngói miếu, lúc 22:18 vang lên tiếng ông Bách hớp cạn nửa bát nước lá trừ tà. Chỉ 8 phút sau (22:26), giọng ông ta bắt đầu lè nhè rợn người: <em>'Mắt... sao hai mí mắt sụp nặng mở không lên... cổ họng cứng đờ... khói ngải cứu mùi gì đắng thế... con Ngọc...'</em> — rồi tiếng khò khè sùi bọt ngạt cơ hô hấp tắt hẳn lúc 22:32 (tám phút trước cả tiếng sét nổ lúc 22:40)! Trước đó lúc 22:02 máy còn thu được giọng <strong>Ngọc</strong> thì thầm lạnh lẽo khi đặt túi bùa: <em>'Ba nén nhang ngải cứu che sạch vị lá ngón... mồ mả bố tôi bị ông san phẳng, đêm nay vòng nến này giữ lại xác ông!'</em>",
      fullTruth: "<strong>Ngọc (Nhà nghiên cứu văn hóa dân gian)</strong> là hung thủ. Cha ruột cô phát điên rồi qua đời sau khi khu mộ gia tộc bị ông Bách san ủi không thương tiếc, nên cô đã tự xin làm người chủ trì lễ trấn yểm để ra tay báo thù. Chiều tối cô bí mật hái <strong>Lá Ngón (Gelsemium elegans)</strong> ở sườn đồi ven sông, giã lấy nước cốt cực độc giấu trong túi bùa nhét vào hốc bụng tượng gỗ. Lúc 21:50 khi pha bát nước lá trừ tà, Ngọc đổ nước cốt Lá Ngón vào bát rồi đốt liền 3 nén ngải cứu đặc quánh (khói hắc nồng che sạch vị đắng nhẹ của độc dược!). Ông Bách uống vào lúc 22:18, độc tố alkaloid (Gelsemine/Koumine) nhanh chóng làm sụp mí mắt, giãn đồng tử trợn trắng, liệt cơ hô hấp sùi bọt trắng tử vong lúc <strong>22:32</strong> (8 phút TRƯỚC tiếng sét đánh lúc 22:40!). Đèn tắt và chuông rơi lúc 22:40 hoàn toàn chỉ là sự trùng hợp tự nhiên khiến cả đoàn sợ hãi tưởng ông Bách bị sét đánh hay ma quỷ rút hồn!",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm vòng nến thất tinh & bàn nước lá lễ",
          brief: "Bạn phụ trách kiểm tra nền gạch ướt, bát nước lá trừ tà, hốc tượng gỗ và chòi máy phát.",
          secret: "Tiếng sét đánh và đèn tắt lúc 22:40 cực kỳ đánh lạc hướng sang án điện giật hay chập máy phát của Ông Ba — hãy kiểm tra trực tiếp gạch nền dưới chân và bát nước lá!",
          clues: {
            loc1: "Phát hiện lật kèo: Bóc kiểm tra các viên gạch ẩm dưới chân trần ông Bách — nền gạch hoàn toàn sạch sẽ, KHÔNG hề có thanh đồng hay dây cáp điện ngầm nào chạy ra bến đò! Hai bàn chân nạn nhân không có vết bỏng cháy điện! Tuy nhiên trong hốc bụng bức tượng gỗ Thủy Thần giấu một túi bùa giấy nhồi lá xanh vò nát chính là Lá Ngón cực độc! Khắc chìm dưới chân đế bệ đá tượng Thủy Thần: '2 số đầu hòm gỗ mục là 2 số cuối năm xây ngôi miếu cổ này: " + p12 + "' (tránh nhầm 7 nến hay 30 mộ).",
            loc2: "Kiểm tra nhà chòi máy phát điện bến đò: hệ thống dây 220V hoàn toàn nguyên bản không có ổ câu ngầm nào! Đèn bến đò sập lúc 22:40 đúng là do cầu chì chống sét tự động nhảy ngắt khi sét đánh sát bờ sông!",
            loc3: "Trong đáy hộp đồ nghề của nhà nghiên cứu Ngọc (giấu dưới lớp giấy bùa vàng) có một chiếc cối giã nhỏ bằng đá còn vương nhựa lá xanh mùi hăng đắng trùng khớp tuyệt đối với Lá Ngón trong bụng tượng!",
            loc4: "Chiếc túi thuốc của Điệp và hành lý thầy Sang hoàn toàn sạch sẽ, không dính nhựa thực vật hay chất độc nào.",
            loc5: "Nước sẫm nhỏ xuống từ tượng gỗ thực chất chỉ là nước mưa thấm qua khe gỗ mục phía trên bị bẩn muội nhang."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt độc Lá Ngón (Gelsemium), điện giật hay sét đánh và tính chính xác giờ chết.",
          secret: "CẢNH BÁO PHÁP Y: Quan sát kỹ hai mắt nạn nhân (sụp mí, đồng tử giãn to trợn trắng), bọt trắng quanh mép và xác nhận xem chân có vết bỏng điện không!",
          clues: {
            loc1: "Kết luận đanh thép: Toàn thân và hai bàn chân trần nạn nhân HOÀN TOÀN KHÔNG có hoa văn sét đánh hay vết bỏng điện Joule nào — bác bỏ 100% giả thuyết điện giật! Trái lại, hai đồng tử nạn nhân GIÃN RỘNG TỐI ĐA trợn trắng lạnh gáy, mí mắt sụp rũ, khóe miệng sùi bọt trắng tím tái — dấu hiệu pháp y kinh điển của TỬ VONG DO NGỘ ĐỘC LÁ NGÓN (Gelsemium elegans — liệt cơ hô hấp trung ương)! Dựa vào thân nhiệt, nạn nhân đã ngừng thở TRƯỚC tiếng sét đánh (22:40) đúng 8 phút!",
            loc2: "Xét nghiệm nhanh bát nước lá trừ tà còn dở một nửa và dịch dạ dày ông Bách: dương tính cực mạnh với alkaloid kịch độc của Lá Ngón (Gelsenicine/Koumine) nồng độ gây tử vong chỉ trong 15 phút uống!",
            loc3: "Hai bàn tay nạn nhân co quắp nắm hình nhân giấy là phản xạ vật vã ngạt thở lúc cơ hô hấp tê liệt dần. Dán dưới mặt trong nắp hộp kinh sách cổ cạnh lư hương: 'Chữ số thứ 3 hòm gỗ mục là " + p3 + "'.",
            loc4: "Kiểm tra đầu ngón tay và dưới móng tay của nhà nghiên cứu Ngọc: dính vết nhựa xanh thẩm đặc trùng khớp thành phần hóa học với cặn Lá Ngón trong cối giã đá!",
            loc5: "Chén thuốc riêng của thư ký Điệp và bàn tay Ông Ba hoàn toàn sạch, không có dấu vết chất độc."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai quanh mốc 21:50 và bóc tách mối thù mồ mả được che giấu cực kỳ điềm tĩnh.",
          secret: "Ông Ba chèo đò luôn im lặng u ám nên rất dễ bị nghi oan — đừng quên Ngọc đã ở một mình trong miếu chuẩn bị bát nước lá từ 21:40 đến 22:05!",
          clues: {
            loc1: "Ông Ba chèo đò, thầy Sang và thư ký Điệp có chứng cứ ngoại phạm vững chắc: từ 22:15 đến 22:55 cả ba đứng cùng nhau dưới chòi bến đò chằng buộc lại dây thuyền tránh bão và xem lại cầu chì điện sau cú sét đánh lúc 22:40 (cả ba xác nhận không ai quay lên miếu!).",
            loc2: "Lời khai của nhà nghiên cứu Ngọc lộ mâu thuẫn chí mạng: cô khẳng định mình chỉ dùng lá ngải cứu và sả chanh sạch pha bát nước lễ trừ tà lúc 21:50 rồi ra lán nghỉ. Thế nhưng Điệp nhớ rõ lúc 21:42 cô bước vào miếu đưa bật lửa thì thấy Ngọc đang lén nhét một túi bùa ướt vào bụng tượng gỗ và vội vàng đậy nắp hộp gỗ giấu đi!",
            loc3: "Thầy Sang thừa nhận mình có lừa ông Bách bán đồ cổ giả để lấy 15 tỷ nhưng khẳng định 'lừa tiền chứ không dám giết người'; đồng thời anh xác nhận chiều nay chính Ngọc đã đi lang thang lên sườn đồi sau miếu một mình suốt 1 tiếng!",
            loc4: "Cụ đánh cá ven bờ sông đối diện kể chuyện cũ: 'Chữ số cuối mật mã hòm gỗ mục là số năm tròn tính từ vụ chìm xuồng (cháu Ông Ba may mắn được cứu thoát) tới nay — đúng " + p4 + " năm'. Ngoài ra Ông Ba tiết lộ người phụ nữ chết oan thực sự mà cả vùng nhắc tới lại là cha con cô Ngọc — 4 năm trước ông Bách đã san bằng cả khu mộ nhà cô ấy!",
            loc5: "Khi bị đặt chiếc cối giã đá dính nhựa Lá Ngón trước mặt, vẻ điềm đạm của Ngọc tan biến, cô cười lạnh buốt: 'Ông ta lấp mộ bố tôi rồi còn bắt tôi đứng làm lễ trấn yểm để ông ta ngủ ngon sao? Ba lá ngón đủ tiễn ông ta nằm yên giữa 7 cây nến!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Đồng hồ chống nước, lịch sử tìm kiếm & định vị sườn đồi",
          brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, GPS điện thoại Ngọc và log cảm biến điện.",
          secret: "Cú tụt oxy từ 22:25 tới 22:32 trên đồng hồ nạn nhân chứng minh ông Bách đã chết TRƯỚC tiếng sét đánh lúc 22:40 trọn vẹn 8 phút!",
          clues: {
            loc1: "Đồng hồ thông minh chống nước trên tay ông Bách ghi nhận chỉ số oxy máu (SpO2) tụt thẳng xuống dưới 60% lúc 22:27 rồi tim ngừng đập vĩnh viễn vào đúng 22:32 (TRƯỚC tiếng sét đánh & đèn bến đò phụt tắt 22:40 đúng 8 phút!).",
            loc2: "Cảm biến điện áp tại tủ máy phát điện bến đò xác nhận đường dây hoàn toàn bình thường suốt 22:00–22:39 — cú ngắt nguồn duy nhất lúc 22:40:12 là do sét đánh cảm ứng từ ngoài trời làm nhảy áp-tô-mát bảo vệ!",
            loc3: "Đoạn video ngắn quay cảnh chằng dây thuyền lúc 22:30–22:45 trong điện thoại của Điệp ghi rõ cả Ông Ba, Sang và Điệp cùng có mặt dưới bến đò — loại trừ hoàn toàn cả ba khỏi ngôi miếu!",
            loc4: "Lịch sử tìm kiếm bị xóa trên điện thoại Ngọc 3 ngày trước: 'nhận diện lá ngón ven sông miền bắc', 'liều nước cốt gelsemium elegans gây tử vong sau 15 phút' và 'ngải cứu đốt có che được mùi đắng không'.",
            loc5: "Ghi chú trong điện thoại ông Bách nêu quy tắc mở hòm gỗ mục sau tượng: '2 số cuối năm xây ngôi miếu cổ + số dán hộp kinh sách cạnh lư hương + số năm tròn kể từ vụ chìm xuồng'."
          }
        }
      }
    };
  }
};
