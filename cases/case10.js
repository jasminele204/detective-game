window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case10"] = {
  id: "case10",
  order: 10,
  menuTitle: "Vụ 10: Hầm Rượu Cách Âm Biệt Thự Đồ Cổ (Hầm kín)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #10 • BIỆT THỰ ĐỒ CỔ HỌ ĐẶNG — HẦM RƯỢU NGẦM",
      title: "HẦM RƯỢU CÁCH ÂM DƯỚI LÒNG BIỆT THỰ",
      intro: "Hầm rượu ngầm sâu 4 mét dưới tầng hầm biệt thự đồ cổ họ Đặng được xây bằng đá tảng dày và lắp cửa gỗ sồi bọc thép cách âm tuyệt đối — khi khép kín, ngay cả tiếng súng nổ bên trong cũng khó lòng vọng lên tầng trệt. Đúng 22:15 đêm mưa lạnh, thấy chủ nhà là nhà sưu tầm Đặng Minh Khôi (61 tuổi) xuống hầm quá lâu không trở lên, các vị khách mở cánh cửa khép hờ bước xuống thì rụng rời: ông Khôi nằm bất động dưới chân 12 bậc cầu thang đá dốc đứng, sau gáy rớm máu giữa những mảnh vỡ sắc nhọn của chai vang Bordeaux 1982 quý hiếm. Cạnh quầy thử rượu là bình khí Nitơ tinh khiết (loại chuyên dùng bơm bảo quản rượu vang mở dở) có kim đồng hồ áp suất tụt thấp bất thường, còn mặt đá một vài bậc thang ánh lên vệt bóng loáng lạ mắt.",
      timeline: [
        "19:30 — Bữa tiệc thẩm định tranh cổ và thử rượu vang tại biệt thự có mặt đầy đủ 4 người (Sơn, Ngọc, Ông Tấn, Khang).",
        "20:55 — Ông Khôi nâng ly tuyên bố vừa nhận kết quả giám định X-quang vạch trần một bức danh họa 15 tỷ bị đánh tráo tinh vi, đồng thời bóng gió ông đang giữ bằng chứng một tội ác chôn vùi 5 năm trước.",
        "21:05 — Ông Khôi mở cửa bước một mình xuống hầm rượu ngầm lấy chai Bordeaux 1982 lên tiếp khách.",
        "21:40 — Bảng điện tử giám sát độ ẩm và thông gió hầm rượu đặt ngoài hành lang bếp kêu bíp cảnh báo một hồi ngắn rồi được quản gia Tấn bước tới bấm tắt.",
        "22:15 — Cả nhóm mở cửa hầm rượu đi tìm và phát hiện thi thể ông Khôi nằm dưới chân cầu thang đá."
      ],
      suspects: [
        { id: "Son", name: "Sơn (Họa sĩ phục chế tranh cổ)", desc: "Người trực tiếp nhận phục chế bức danh họa 15 tỷ của ông Khôi suốt 3 tháng qua. Thông thạo các loại dầu dung môi trong suốt và từng nhiều lần phụ ông Khôi thay bình khí Nitơ dưới hầm rượu." },
        { id: "Ngoc", name: "Ngọc (Chuyên gia sàn đấu giá cổ vật)", desc: "Đối tác thân tín nhưng đang bị ông Khôi giữ đoạn camera hành trình vụ tai nạn bỏ trốn chết người 5 năm trước để khống chế cô ký định giá khống cổ vật. Rời phòng khách đi về phía hành lang gần hầm rượu lúc 21:15." },
        { id: "Tan", name: "Ông Tấn (Quản gia 25 năm tại biệt thự)", desc: "Nắm rõ từng công tắc đèn cầu thang, quạt hút gió và mọi khóa mật trong hầm rượu. Bị bắt gặp đứng ngay bảng điều khiển hầm rượu lúc 21:40; con trai ông vừa bị ông Khôi kiện đòi bồi thường 2 tỷ vì làm vỡ bình cổ." },
        { id: "Khang", name: "Khang (Cháu trai kiêm trợ lý riêng)", desc: "Ngập đầu trong nợ chứng khoán và là người duy nhất ngoài chú biết mật mã phụ phòng trưng bày. Mới cãi nhau lớn với ông Khôi trước bữa tiệc vì bị dọa cắt quyền thừa kế; ống quần tây có vệt rượu vang đỏ mới." }
      ],
      methods: [
        { id: "NitrogenGas", label: "Tắt quạt thông gió rồi xả khí Nitơ bảo quản gây ngạt không mùi, sau đó đẩy xác xuống cầu thang dựng tai nạn" },
        { id: "OilStairs", label: "Bôi dầu khoáng trong suốt lên bậc thang đá rồi tắt đèn cầu thang từ ngoài làm nạn nhân trượt ngã vỡ sọ" },
        { id: "WinePoison", label: "Pha chất độc vào ly rượu thử dưới hầm khiến nạn nhân choáng váng trượt ngã xuống cầu thang" }
      ],
      motives: [
        { id: "FakePainting", label: "Che giấu việc đánh tráo bức danh họa 15 tỷ bằng tranh giả sắp bị kết quả X-quang vạch trần" },
        { id: "HitAndRun", label: "Thoát khỏi sự tống tiền bằng đoạn video vụ tai nạn gây chết người bỏ trốn 5 năm trước" },
        { id: "Inheritance", label: "Chiếm đoạt quyền thừa kế biệt thự hoặc trả thù vụ kiện bồi thường làm tan nát gia đình" }
      ],
      locations: [
        { id: "loc1", name: "1. Chân cầu thang đá, 3 bậc thang trên cùng & thi thể ông Khôi" },
        { id: "loc2", name: "2. Quầy thử rượu trong hầm, bình khí Nitơ & mảnh chai Bordeaux vỡ" },
        { id: "loc3", name: "3. Bảng điều khiển quạt hút gió, công tắc đèn & hành lang bếp" },
        { id: "loc4", name: "4. Phòng phục chế tranh tạm thời & túi xách của Sơn, Ngọc" },
        { id: "loc5", name: "5. Phòng trưng bày cổ vật tầng 1 & phòng ở của ông Tấn, Khang" }
      ],
      lock1Title: "Két âm tường giấu sau tủ rượu cổ tầng hầm (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ các điều tra viên (tránh nhầm với niên đại vang 1982 hay 15 tỷ):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2125",
        solution: { suspect: "Son", method: "NitrogenGas", motive: "FakePainting" },
        twistText: "Cánh cửa thông gió phụ sau vách gỗ hầm rượu bất ngờ kêu 'cạch' khi quạt hút chạy lại chu kỳ mới! Kỹ thuật viên phát hiện một đoạn ống nhựa trong suốt dẫn khí vừa bị rút vội giấu sâu sau dãy thùng gỗ sồi, đầu nối khớp chính xác 100% với van xả bình khí Nitơ! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được két âm tường (mã ${code1})! Bên trong có 2 tập tài liệu chấn động: (1) Giấy hủy kiện của ông Khôi tha cho con trai quản gia Tấn và biên bản vụ tai nạn 5 năm trước thực ra là của một đối tác cũ đã mất (chỉ làm Ngọc hiểu lầm lo sợ); (2) Báo cáo chụp X-quang sắc tố từ viện bảo tàng khẳng định bức danh họa 15 tỷ mà <strong>Sơn</strong> mới bàn giao tuần trước chứa lớp sơn titan hiện đại — 100% là TRANH GIẢ bị Sơn đánh tráo bản gốc trong quá trình phục chế! Kèm theo là <strong>ổ ghi âm an ninh hầm rượu khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Khôi ngừng tim."</em>`,
        lock2Title: "Ổ ghi âm an ninh trong két hầm rượu (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa trên mốc chuông bảng thông gió (21:40) và kết quả pháp y:",
        lock2Unlocked: "Giải mã bản ghi âm (21:25)! Từ 21:14 vang lên tiếng xì khí cực êm lẫn trong tiếng rót rượu, rồi giọng ông Khôi ngơ ngác mệt mỏi mà không hề hay biết nồng độ oxy đang tụt sạch: <em>'Lạ thật... sao mắt hoa lên, chân mềm nhũn thế này... không thở dốc mà đầu quay cuồng...'</em> rồi tiếng gục xuống quầy thử rượu im bặt lúc 21:25! Mười bốn phút sau (21:39), khi quạt hút vừa đẩy sạch khí Nitơ ra ngoài, vang lên tiếng <strong>Sơn</strong> thở gấp kéo xác đặt xuống chân cầu thang và đập vỡ chai vang 1982!",
        fullTruth: "<strong>Sơn (Họa sĩ phục chế)</strong> là hung thủ. Trong 3 tháng phục chế, Sơn đã đánh tráo bức danh họa 15 tỷ thật bằng bức chép tay cực tinh vi để bán bản gốc ra nước ngoài. Hoảng loạn khi biết ông Khôi vừa nhận kết quả X-quang sắc tố, lúc 21:08 Sơn lẻn ra bảng điều khiển hành lang bếp tắt ngắt quạt thông gió hầm rượu, rồi lén mở van xả bình khí Nitơ bảo quản rượu nối qua đoạn ống luồn khe thông khí góc quầy thử rượu! Vì Nitơ hoàn toàn không màu, không mùi và không kích thích cảm giác ngạt CO2, ông Khôi hoàn toàn không kịp chạy ra cửa — oxy trong hầm tụt xuống 4,5% khiến ông lịm ngất và tử vong do thiếu oxy cấp vào lúc <strong>21:25</strong>. Đến 21:35, Sơn bật lại quạt hút gió công suất lớn và mở hé cửa đẩy sạch khí Nitơ (khiến không khí ẩm bên ngoài tràn vào kích hoạt chuông báo độ ẩm lúc 21:40!), rồi tranh thủ xuống hầm đẩy xác ông Khôi xuống chân cầu thang đá, đập vỡ chai vang 1982 nhằm dựng hiện trường trượt ngã!",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm hầm rượu & dấu vết cơ khí",
            brief: "Bạn phụ trách kiểm tra cầu thang đá, bình khí Nitơ, bảng quạt thông gió và dụng cụ trong phòng phục chế.",
            secret: "Quản gia Tấn đứng ngay bảng điều khiển lúc 21:40 còn Ngọc rời phòng khách lúc 21:15 — hãy soi kỹ xem bề mặt 3 bậc thang trên cùng có thực sự trơn dầu không!",
            clues: {
              loc1: "Kiểm tra cực kỹ 3 bậc thang đá trên cùng: bề mặt hoàn toàn khô ráo, sạch bóng bụi mịn, tuyệt đối KHÔNG có lớp dầu khoáng trơn trượt nào! Vệt bóng loáng ở các bậc dưới cùng chỉ là nước rượu vang đỏ lẫn hơi ẩm ngưng tụ. Khắc trên tấm biển đồng gắn cột đá đầu hầm: '2 số đầu mật mã két hầm rượu là 2 số cuối năm xây biệt thự cổ: " + p12 + "' (tránh nhầm vang 1982).",
              loc2: "Van đồng trên bình khí Nitơ bảo quản rượu bị vặn xả gần cạn kiệt (áp suất tụt từ 150 bar xuống gần 0!), trên đai ốc đồng có vết xước kim loại sáng loáng vừa bị kẹp bằng mỏ-lết nhỏ! Dưới sàn gần quầy thử rượu có 2 vệt kéo gót giày chạy ngược về phía chân cầu thang.",
              loc3: "Mở bảng điều khiển hành lang bếp: công tắc quạt hút gió hầm rượu có vết vân tay mờ dính chút bụi phấn sơn dầu màu vàng đất (đúng màu sơn Sơn hay dùng phục chế tranh!). Công tắc đèn cầu thang không có vết sơn móng tay.",
              loc4: "Trong hộp đồ nghề phục chế tranh của Sơn giấu một chiếc mỏ-lết nhỏ dính mạt đồng khớp hệt van bình khí Nitơ, cùng một cuộn khung vải toan cổ có dán nhãn vận chuyển bức danh họa 15 tỷ ra nước ngoài! Túi xách của Ngọc chỉ có đồ trang điểm và hồ sơ đấu giá bình thường.",
              loc5: "Dưới chân bàn tiệc phòng ăn còn vệt rượu vang đỏ do Khang vô tình đánh đổ từ lúc 20:30 dính lên gấu quần."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt ngạt khí Nitơ, chấn thương sọ sống do trượt ngã hay trúng độc rượu và tính giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Ngạt khí trơ Nitơ không để lại mùi lạ, không có muội than và không tạo màu đỏ anh đào như CO — chìa khóa duy nhất là kiểm tra phản ứng sống ở vết thương đầu và dấu hiệu thiếu oxy thuần túy!",
            clues: {
              loc1: "Phát hiện lật kèo: Vết rách vỡ xương chẩm sau gáy nạn nhân hoàn toàn NHỢT NHẠT, KHÔNG CÓ PHẢN ỨNG SỐNG (không sưng nề mô mềm, không tụ máu sâu, lưng và vai không hề có vết bầm va đập bậc thang!) — khẳng định ông Khôi ĐÃ CHẾT TRƯỚC KHI NGÃ XUỐNG CẦU THANG! Thay vào đó, môi và đầu móng tay tím thẫm đậm đặc, máu loãng sẫm màu không đông, phổi xung huyết cấp — dấu hiệu kinh điển của TỬ VONG DO THIẾU OXY CẤP TÍNH BỞI KHÍ TRƠ (NITƠ)! Dựa vào thân nhiệt, nạn nhân ngừng tim TRƯỚC lúc chuông bảng thông gió kêu (21:40) đúng 15 phút!",
              loc2: "Kiểm tra đế giày da của ông Khôi: hoàn toàn khô sạch, chỉ dính chút bụi đá và vài giọt vang đỏ — tuyệt đối KHÔNG có dầu khoáng hay chất bôi trơn nào!",
              loc3: "Xét nghiệm nhanh máu và dịch rượu trong ly vỡ: nồng độ cồn rất nhẹ, hoàn toàn âm tính với khí CO, xyanua và các loại thuốc độc uống! Dán mặt dưới hộp nhiệt kế chuẩn trong hầm rượu có dòng ghi: 'Chữ số thứ 3 két âm tường là " + p3 + "'.",
              loc4: "Kiểm tra cổ tay và kẽ móng tay họa sĩ Sơn: vẫn còn vương hạt bụi bột màu vàng đất trùng khớp với vết dính trên công tắc quạt hút gió hầm rượu!",
              loc5: "Không có dấu hiệu giằng co hay xây xát tự vệ trên hai bàn tay nạn nhân (vì ngạt Nitơ gây mất ý thức êm ái chỉ trong 20 giây)."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai từng phút và bóc tách động cơ thật của 4 nghi phạm.",
            secret: "Ngọc tỏ ra cực kỳ căng thẳng khi nghe nhắc tới 'tội ác 5 năm trước' — hãy xác minh chính xác khung giờ cô ấy rời phòng khách trước khi vội quy tội!",
            clues: {
              loc1: "Quản gia Tấn có nhân chứng vững chắc: cô giúp việc nhà bếp khẳng định ông Tấn đứng cùng cô chuẩn bị món tráng miệng và rửa ly trong bếp liên tục từ 21:00 đến 21:40; đúng lúc 21:40 nghe tiếng chuông độ ẩm ngoài hành lang bếp kêu bíp, ông Tấn mới bước ra bấm tắt!",
              loc2: "Ngọc thừa nhận mình rời phòng khách đi vệ sinh lúc 21:15 vì quá lo lắng chuyện cũ, nhưng chỉ đi đúng 4 phút rồi quay lại phòng khách lúc 21:19! Từ 21:20 đến 21:45, cả Ngọc và Khang ngồi đánh cờ ngay phòng khách dưới sự chứng kiến của cô phục vụ rót trà!",
              loc3: "Kẻ duy nhất hoàn toàn biến mất khỏi tầm mắt mọi người suốt từ 21:05 đến 21:42 chính là họa sĩ Sơn! Hắn khai ngồi trong phòng phục chế kiểm tra lớp sơn bóng khô — mà phòng phục chế lại nằm sát ngay cửa hành lang dẫn xuống hầm rượu và bảng quạt hút gió!",
              loc4: "Bà bếp trưởng làm việc lâu năm kể ông Khôi hay nói đùa: 'Chữ số cuối mật mã két âm tường là số dãy kệ rượu gỗ sồi lớn nhất trong hầm — đúng " + p4 + " dãy'. Ngoài ra quản gia Tấn nhớ rõ tuần trước chính Sơn đã hỏi rất kỹ cách vận hành bình khí Nitơ và thời gian quạt hút gió thay sạch không khí trong hầm!",
              loc5: "Khi bị hỏi về kết quả giám định X-quang bức tranh 15 tỷ, sắc mặt Sơn xám ngoét và tay run rẩy đánh rơi chiếc cốc nước."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Cảm biến oxy hầm rượu, đồng hồ sức khỏe & camera",
            brief: "Bạn phụ trách đọc nhật ký cảm biến môi trường hầm rượu, đồng hồ nạn nhân và camera sảnh.",
            secret: "Hầm rượu triệu đô của ông Khôi có gắn cảm biến độ ẩm, nhiệt độ và nồng độ oxy truyền dữ liệu về điện thoại chủ nhà — đó là bằng chứng sắt đá nhất!",
            clues: {
              loc1: "Biểu đồ cảm biến hầm rượu vạch trần toàn bộ thủ pháp: lúc 21:08 quạt hút gió bị ngắt thủ công; từ 21:14 nồng độ oxy lao dốc từ 20,9% xuống chỉ còn 4,5% vào lúc 21:22! Đồng hồ thông minh trên tay ông Khôi ghi nhận nhịp tim ngừng đập vĩnh viễn vào đúng 21:25 (TRƯỚC lúc chuông độ ẩm kêu 21:40 đúng 15 phút!). Đến 21:35 quạt hút gió bật lại cực đại đẩy sạch khí Nitơ và 21:40 chuông báo biến động độ ẩm vang lên khi không khí ấm bên ngoài tràn vào hầm!",
              loc2: "Camera phòng khách ghi hình rõ nét Ngọc và Khang ngồi chơi cờ liên tục từ 21:20 đến 21:45; camera bếp xác nhận ông Tấn đứng cùng cô giúp việc từ 21:00 đến 21:40!",
              loc3: "Camera góc hành lang dẫn sang phòng phục chế bắt trọn cảnh họa sĩ Sơn lén đi về phía bảng điều khiển hầm rượu lúc 21:07 và một lần nữa bước từ cửa hầm rượu đi ra lúc 21:39!",
              loc4: "Email đã xóa trong điện thoại Sơn gửi một tay môi giới tranh lậu ở Hồng Kông sáng nay: 'Bức thật đã đóng ống chuyển đi, nhưng lão già vừa đem bản chép đi chụp X-quang. Đêm nay tao phải khóa miệng lão trước khi lão công bố!'",
              loc5: "Ghi chú trong máy tính bảng ông Khôi nêu quy tắc két âm tường: '2 số cuối năm xây biệt thự cổ + số dán mặt dưới hộp nhiệt kế + số dãy kệ rượu gỗ sồi lớn'."
            }
          }
        }
      };
    }

    // NHÁNH B: NGỌC (CHUYÊN GIA ĐẤU GIÁ) — BÔI DẦU KHOÁNG LÊN BẬC THANG + TẮT ĐÈN CẦU THANG
    return {
      ...base,
      code1,
      code2: "2120",
      solution: { suspect: "Ngoc", method: "OilStairs", motive: "HitAndRun" },
      twistText: "Ánh đèn pin chiếu chếch lên 3 bậc cầu thang đá trên cùng làm lộ ra một lớp màng bóng trong suốt không bay hơi cực kỳ trơn trượt dù vừa bị ai đó lau vội! Dưới thùng rác nhà vệ sinh sát hành lang bếp còn tìm thấy một nắm khăn giấy thấm đẫm dầu khoáng không mùi cùng một mảnh sơn móng tay màu hồng ngọc bị mẻ! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được két âm tường (mã ${code1})! Bên trong đảo ngược toàn bộ nghi vấn: (1) Báo cáo X-quang của viện bảo tàng khẳng định bức danh họa 15 tỷ Sơn phục chế là TRANH THẬT 100% (bức bị làm giả chỉ là một món đồ đồng nhỏ do chủ cũ bán nhầm); (2) Ngược lại, trong két cất một chiếc thẻ nhớ lưu đoạn video camera hành trình 5 năm trước quay rõ <strong>Ngọc</strong> lái xe gây tai nạn chết người rồi bỏ trốn, kèm bức thư ông Khôi ép cô tối nay phải ký giấy chứng nhận giả cho 3 cổ vật lậu trị giá 20 tỷ nếu không sẽ nộp video cho công an! Kèm theo là <strong>ổ ghi âm an ninh hầm rượu khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Khôi tử vong."</em>`,
      lock2Title: "Ổ ghi âm an ninh trong két hầm rượu (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa trên mốc chuông bảng thông gió (21:40) và kết quả pháp y:",
      lock2Unlocked: "Giải mã bản ghi âm (21:20)! Lúc 21:19 vang lên giọng <strong>Ngọc</strong> gọi khẽ từ đầu cầu thang hầm rượu: <em>'Anh Khôi ơi, điện thoại bàn trên này có người gấp, anh lên nhanh đi!'</em>, tiếng bước chân ông Khôi cầm chai rượu vội vã leo lên bậc đá, rồi tiếng công tắc đèn bật 'tạch' tối om, tiếng đế giày trượt dài chói tai, một tiếng kêu thất thanh cùng tiếng cơ thể lăn đập liên tiếp xuống 12 bậc đá và tiếng hộp sọ vỡ khô khốc lúc 21:20!",
      fullTruth: "<strong>Ngọc (Chuyên gia đấu giá)</strong> là hung thủ. Suốt 5 năm qua cô sống trong địa ngục vì bị ông Khôi giữ đoạn video tai nạn gây chết người bỏ trốn để khống chế, buộc cô ký khống hồ sơ cổ vật lậu. Đêm nay khi ông Khôi bóng gió nhắc lại 'tội ác 5 năm trước' để dằn mặt, Ngọc quyết định ra tay. Lợi dụng lúc rời phòng khách đi vệ sinh lúc 21:14, cô lấy lọ dầu khoáng bôi trơn trong suốt không mùi (vốn dùng bảo dưỡng bản lề cổ vật) đổ phủ lên 3 bậc thang đá trên cùng lúc 21:16. Đến 21:19, cô đứng trên đầu cửa gọi ông Khôi vội mang chai rượu lên gấp; đúng giây chân ông Khôi vừa bước lên bậc thang bôi dầu lúc <strong>21:20</strong>, Ngọc gạt tắt phụt công tắc đèn cầu thang từ bên ngoài khiến ông mất thăng bằng trượt ngửa lăn suốt 12 bậc đá đập vỡ sọ tử vong tại chỗ! Đến 21:37, Ngọc lẻn quay lại mở hé cửa lau vội dầu trên 3 bậc trên cùng bằng khăn giấy (vô tình làm tràn không khí ấm vào hầm kích hoạt chuông báo độ ẩm lúc 21:40!).",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm hầm rượu & dấu vết cơ khí",
          brief: "Bạn phụ trách kiểm tra 3 bậc thang trên cùng, bình khí Nitơ, công tắc đèn và thùng rác hành lang.",
          secret: "Bình khí Nitơ tụt áp suất ngay cạnh xác rất dễ làm cả đội nghi ngay họa sĩ Sơn — hãy soi kỹ đầu van bình khí xem có thực sự vừa bị mở không!",
          clues: {
            loc1: "Phát hiện chí mạng: Soi nghiêng dưới ánh đèn pin vào 3 bậc thang đá trên cùng, mặt đá vẫn còn một lớp màng bóng trong suốt cực kỳ trơn trượt dù đã bị lau qua loa bằng giấy! Dọc cạnh sắc các bậc thang số 5, 8 và 11 dính vệt vải áo vest rách và vết máu bắn trượt theo chiều rơi từ trên xuống! Khắc trên tấm biển đồng gắn cột đá đầu hầm: '2 số đầu mật mã két hầm rượu là 2 số cuối năm xây biệt thự cổ: " + p12 + "' (tránh nhầm vang 1982).",
            loc2: "Kiểm tra bình khí Nitơ cạnh quầy thử rượu: đồng hồ áp suất thấp đơn giản vì bình đã dùng hơn nửa từ tháng trước — trên van vặn phủ một lớp bụi mịn nguyên vẹn, tuyệt đối KHÔNG có dấu cờ-lê hay ống dẫn xả khí nào!",
            loc3: "Trên công tắc đèn cầu thang hầm rượu (lắp ngay bên ngoài cửa!) còn lưu một vệt dầu trơn mịn và một mảnh nhỏ sơn móng tay màu hồng ngọc bị sứt khi bấm vội — trùng 100% màu sơn móng tay của Ngọc! Công tắc quạt hút gió vẫn ở vị trí bật bình thường suốt tối.",
            loc4: "Trong tủ trưng bày cổ vật gần cửa hành lang bếp bị mất đúng 1 chai dầu khoáng silicone không mùi (dùng bảo dưỡng khớp cổ vật); chiếc lọ rỗng được tìm thấy ném sâu dưới đáy thùng rác nhà vệ sinh nữ sát hầm rượu!",
            loc5: "Bộ đồ nghề phục chế tranh của Sơn sạch sẽ, không có mỏ-lết dính đồng hay giấy tờ vận chuyển tranh giả."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt ngạt khí Nitơ, chấn thương sọ sống do trượt ngã hay trúng độc rượu và tính giờ chết.",
          secret: "CẢNH BÁO PHÁP Y: Đừng bỏ qua đôi đế giày da và phần lưng nạn nhân — đó là nơi lưu giữ toàn bộ câu chuyện cú ngã từ bậc trên cùng!",
          clues: {
            loc1: "Kết luận đanh thép: Vùng chẩm sau gáy nạn nhân bị vỡ xương sọ sâu kèm PHẢN ỨNG SỐNG CỰC MẠNH (tụ máu da đầu lớn, xuất huyết não ồ ạt, tia máu phun rõ trên các bậc thang dưới) cùng hàng loạt vết bầm dài nằm ngang dọc xương bả vai và lưng khớp chính xác với cạnh các bậc đá — chứng minh 100% ông Khôi CÒN SỐNG khi trượt ngửa lăn từ trên đỉnh cầu thang xuống! Phổi và máu hoàn toàn KHÔNG có dấu hiệu thiếu oxy ngạt khí Nitơ! Dựa vào thân nhiệt và độ đông máu, nạn nhân đã chết TRƯỚC lúc chuông độ ẩm kêu (21:40) đúng 20 phút!",
            loc2: "Phết mẫu chất lỏng trong suốt bám dày dưới đế hai chiếc giày da của ông Khôi: đó là dầu khoáng silicone tinh khiết không mùi — loại dầu siêu trơn không bay hơi trùng khớp 100% với màng dầu còn sót ở 3 bậc thang trên cùng!",
            loc3: "Mẫu máu hoàn toàn sạch, nồng độ cồn rất nhẹ, âm tính với mọi loại chất độc đường uống! Dán mặt dưới hộp nhiệt kế chuẩn trong hầm rượu: 'Chữ số thứ 3 két âm tường là " + p3 + "'.",
            loc4: "Kiểm tra bàn tay Ngọc: ngón trỏ tay phải bị sứt đúng một góc sơn móng tay màu hồng ngọc và kẽ móng còn lưu vết trơn nhẹ của dầu khoáng dù đã rửa xà phòng.",
            loc5: "Lòng bàn tay nạn nhân có vài vết mảnh kính chai vang 1982 cắt vào khi còn sống (ông vẫn đang ôm chai rượu đi lên cầu thang lúc bị trượt ngã!)."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai từng phút và bóc tách khoảng trống thời gian của 4 nghi phạm.",
          secret: "Quản gia Tấn đứng ngay bảng điều khiển lúc 21:40 còn Khang dính vang đỏ trên quần — hãy kiểm chứng xem AI vắng mặt đúng lúc 21:15–21:23 và quay lại lúc 21:37!",
          clues: {
            loc1: "Họa sĩ Sơn và cháu trai Khang có chứng cứ ngoại phạm vững chắc: từ 21:05 đến 21:35 cả hai ngồi ngay phòng khách tranh luận về kỹ thuật phục chế tranh cùng cô phục vụ trà xác nhận không rời mắt! Khang cũng chứng minh vết vang trên quần do đánh đổ từ lúc 20:30.",
            loc2: "Quản gia Tấn đứng cùng cô giúp việc chuẩn bị tráng miệng trong bếp suốt từ 21:00 đến 21:40, chỉ bước ra hành lang bấm tắt chuông lúc 21:40!",
            loc3: "Lời khai của Ngọc bị vỡ vụn ở 2 mốc giờ: cô khai chỉ đi vệ sinh từ 21:15 đến 21:18, nhưng cô phục vụ khẳng định mãi tận 21:24 Ngọc mới quay lại phòng khách trong bộ dạng hơi thở gấp gáp! Tới 21:36, Ngọc lại viện cớ 'ra hành lang nghe điện thoại' biến mất tới 21:41 — đúng lúc chuông độ ẩm hầm rượu vang lên!",
            loc4: "Bà bếp trưởng làm việc lâu năm kể ông Khôi hay nói đùa: 'Chữ số cuối mật mã két âm tường là số dãy kệ rượu gỗ sồi lớn nhất trong hầm — đúng " + p4 + " dãy'. Ngoài ra Khang tiết lộ trước bữa tối anh từng nghe Ngọc van xin ông Khôi 'trả lại chiếc thẻ nhớ 5 năm trước' nhưng bị chú mình cười nhạt từ chối!",
            loc5: "Khi bị đối chất với mảnh sơn móng tay trên công tắc đèn cầu thang, nước mắt Ngọc rơi lã chã nhưng giọng lại đầy căm hận: 'Năm năm qua ông ta biến tôi thành con rối ký giấy đồ giả... tôi chỉ muốn tắt đèn một giây cho ông ta ngã gãy chân, tôi đâu ngờ ông ta đập đúng gáy!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Cảm biến hầm rượu, công tắc đèn thông minh & camera",
          brief: "Bạn phụ trách đọc log cảm biến oxy, nhật ký bật tắt đèn thông minh và camera hành lang.",
          secret: "Hệ thống điện thông minh của biệt thự ghi lại chính xác tới từng giây thời điểm công tắc đèn cầu thang hầm rượu bị ai đó gạt tắt giữa chừng!",
          clues: {
            loc1: "Nhật ký cảm biến hầm rượu bác bỏ hoàn toàn án ngạt khí: nồng độ oxy suốt cả đêm giữ nguyên mức chuẩn 20,9%! Tuy nhiên, hệ thống điện thông minh ghi nhận ĐÈN CẦU THANG HẦM RƯỢU bị gạt TẮT ĐỘT NGỘT lúc 21:19:50 rồi bật lại lúc 21:20:35! Cùng lúc đó, đồng hồ sức khỏe trên tay ông Khôi báo cú rơi va đập cực mạnh và ngừng tim vĩnh viễn vào đúng 21:20 (TRƯỚC lúc chuông độ ẩm kêu 21:40 đúng 20 phút!).",
            loc2: "Camera phòng khách ghi hình liên tục Sơn và Khang từ 21:05 đến 21:35; camera bếp ghi hình quản gia Tấn cùng cô giúp việc từ 21:00 đến 21:40!",
            loc3: "Camera góc hành lang nhà vệ sinh bắt trọn cảnh Ngọc KHÔNG rẽ vào nhà vệ sinh lúc 21:15 mà đi thẳng tới tủ cổ vật lấy chai dầu khoáng rồi tiến về cửa hầm rượu cho tới 21:23! Lúc 21:37, camera lại ghi hình cô cầm nắm khăn giấy quay lại mở cửa hầm rượu tới 21:39 (khiến khí ấm tràn vào kích hoạt chuông độ ẩm lúc 21:40)!",
            loc4: "Tin nhắn tự xóa trong điện thoại Ngọc lưu tối qua: 'Lão Khôi dọa công bố video vụ tai nạn nếu tôi không ký lô đồ giả 20 tỷ. Nếu không chấm dứt đêm nay, tôi sẽ vào tù mất!'",
            loc5: "Ghi chú trong máy tính bảng ông Khôi nêu quy tắc két âm tường: '2 số cuối năm xây biệt thự cổ + số dán mặt dưới hộp nhiệt kế + số dãy kệ rượu gỗ sồi lớn'."
          }
        }
      }
    };
  }
};
