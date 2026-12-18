window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case14"] = {
  id: "case14",
  order: 14,
  menuTitle: "Vụ 14: Suối Khoáng Nóng Đêm Tuyết Rơi (Bể VIP biệt lập)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #14 • KHU SUỐI KHOÁNG NÓNG ĐỈNH NÚI — BỂ VIP",
      title: "SUỐI KHOÁNG NÓNG BỐC KHÓI ĐÊM TUYẾT RƠI",
      intro: "Cơn mưa tuyết bất thường phủ trắng con đường đèo độc đạo khiến khu nghỉ dưỡng suối khoáng nóng tư nhân bị cô lập hoàn toàn giữa thung lũng mù sương. Đúng 23:10, quá giờ dùng thuốc huyết áp tối nhưng gọi mãi không thấy chủ tịch tập đoàn dược phẩm Hoàng Minh Quân (58 tuổi — nhân vật đang dính bê bối lô thuốc giả chấn động) bước ra, mọi người phá chốt cửa gỗ phòng thay đồ khu tắm VIP thì bàng hoàng: giữa màn hơi nước nóng trắng xóa nồng mùi khoáng tự nhiên, ông Quân đã tử vong trong tư thế bán ngập dưới mép bể đá. Sau gáy ông có một vết bầm nhẹ sát gờ đá, trên mặt nước trôi lềnh bềnh khay gỗ đựng bình rượu sake cạn một nửa, còn chiếc nhẫn bạc gia truyền vẫn đeo trên ngón áp út bàn tay phải.",
      timeline: [
        "20:00 — Tuyết rơi dày làm tắc đèo; cả 4 người (Khải, Miên, Luân, Trang) dùng bữa tối cùng ông Quân tại sảnh gỗ khu nghỉ dưỡng.",
        "21:30 — Giám đốc tài chính Khải và ông Quân cãi vã nảy lửa tại sảnh chuyện bê bối lô thuốc giả sắp bị cơ quan điều tra khởi tố.",
        "21:55 — Ông Quân tự khóa chốt trong phòng thay đồ VIP, bước xuống ngâm mình trong bể khoáng nóng 40°C (có mái gỗ bán kín và một cổng tre bảo trì nối ra vườn tuyết bên ngoài).",
        "22:00 — Vợ trẻ Miên bưng khay rượu sake nóng đưa qua ô cửa gỗ nhỏ phục vụ đồ uống rồi quay trở về phía sảnh nghỉ.",
        "22:30 — Máy bơm tuần hoàn nước khoáng của bể VIP bất ngờ phát tiếng rít ầm ầm công suất lớn trong đúng 2 phút (22:30–22:32) rồi trở lại bình thường.",
        "23:10 — Bác sĩ riêng Trang gọi cửa không thấy trả lời, cùng mọi người phá chốt phòng thay đồ và phát hiện thi thể ông Quân."
      ],
      suspects: [
        { id: "Khai", name: "Khải (Giám đốc tài chính tập đoàn)", desc: "Nắm sổ sách quỹ đen 50 tỷ; mới bị ông Quân dọa đẩy toàn bộ trách nhiệm ký duyệt lô thuốc giả lên đầu để ông ta thoát án tù. Rất căng thẳng sau trận cãi vã lúc 21:30." },
        { id: "Mien", name: "Miên (Vợ trẻ mới cưới 2 năm)", desc: "Từng là vận động viên bơi lội chuyên nghiệp, là người thụ hưởng hợp đồng bảo hiểm tai nạn trị giá 30 tỷ nếu ông Quân tử vong do tai nạn. Chính tay đưa khay rượu sake nóng cho nạn nhân lúc 22:00." },
        { id: "Luan", name: "Luân (Quản lý kỹ thuật khu suối khoáng)", desc: "Nắm toàn bộ sơ đồ đường ống dẫn nước khoáng nóng và van xả khí lưu huỳnh tự nhiên (H2S) của giếng khoan. Ít ai biết em gái ruột anh đã tử vong 2 năm trước sau khi uống trúng lô thuốc giả của tập đoàn ông Quân!" },
        { id: "Trang", name: "Trang (Bác sĩ chăm sóc sức khỏe riêng)", desc: "Nắm rõ bệnh cao huyết áp nặng và giữ toàn bộ túi thuốc an thần, giãn mạch của ông Quân. Bị bắt gặp đứng gần nhà bơm kỹ thuật phía sau bể VIP vào lúc 22:25." }
      ],
      methods: [
        { id: "SulfurGas", label: "Mở van chuyển hướng xả khí lưu huỳnh (H2S) đậm đặc từ giếng khoáng vào sát mặt nước bể kín gây ngạt" },
        { id: "SedativeDrown", label: "Pha thuốc hạ áp và an thần vào rượu sake gây bất tỉnh trong nước nóng rồi lẻn qua cổng tre dìm chết đuối" },
        { id: "StrokeSlip", label: "Nạn nhân uống rượu trong nước khoáng quá nóng nên tự đột quỵ trượt gáy vào thành đá tử vong" }
      ],
      motives: [
        { id: "FakeDrugRevenge", label: "Trả thù cho em gái tử vong vì lô thuốc giả mà tập đoàn ông Quân cố tình bưng bít 2 năm trước" },
        { id: "InsuranceAffair", label: "Đoạt khoản bảo hiểm tai nạn 30 tỷ trước khi bị ly hôn trắng tay vì lộ chuyện ngoại tình" },
        { id: "BlackFund", label: "Ngăn bị đổ tội ký duyệt lô thuốc giả và che giấu sổ sách quỹ đen 50 tỷ của tập đoàn" }
      ],
      locations: [
        { id: "loc1", name: "1. Bể khoáng nóng VIP, thành đá, cổng tre ngoài trời & thi thể" },
        { id: "loc2", name: "2. Nhà bơm kỹ thuật sau bể VIP, hệ thống van xả khí & đồng hồ áp suất" },
        { id: "loc3", name: "3. Phòng thay đồ VIP, khay rượu sake & hộp thuốc của bác sĩ Trang" },
        { id: "loc4", name: "4. Sảnh lò sưởi gỗ, quầy lễ tân & lối đi phủ tuyết quanh các bungalow" },
        { id: "loc5", name: "5. Phòng làm việc tạm của ông Quân & phòng nghỉ của Khải, Miên" }
      ],
      lock1Title: "Hộp chống ẩm đựng hồ sơ mật trong phòng thay đồ VIP (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ các điều tra viên (tránh nhầm với nhiệt độ 40°C hay 30 tỷ bảo hiểm):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2225",
        solution: { suspect: "Luan", method: "SulfurGas", motive: "FakeDrugRevenge" },
        twistText: "Một luồng gió núi thổi qua ống thông hơi giếng khoan sau nhà bơm tạo ra mùi trứng thối hăng nồng nặc đến choáng váng! Kỹ thuật viên soi đèn vào góc bể VIP phát hiện toàn bộ những chiếc ốc đồng và chốt khóa kim loại quanh miệng ống sục nước sát mặt bể đều bị XỈN ĐEN kịt một lớp muội sunfua mới toanh! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được hộp chống ẩm (mã ${code1})! Bên trong phơi bày 2 sự thật gây sốc: (1) Hợp đồng bảo hiểm 30 tỷ của Miên thực ra đã bị công ty bảo hiểm tạm đình chỉ từ tháng trước do quá hạn đóng phí (cô ta không hề hưởng lợi từ cái chết của chồng!); (2) Ngược lại, trong hộp cất bản báo cáo nội bộ mật chứng minh 2 năm trước chính ông Quân đã cố tình duyệt xuất kho lô kháng sinh giả kém chất lượng gây tử vong cho 3 bệnh nhân — trong đó có em gái ruột của quản lý kỹ thuật <strong>Luân</strong> — rồi chi tiền chạy án bưng bít hoàn toàn! Kèm theo là <strong>máy ghi âm chống nước khóa mã 4 số</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Quân ngừng thở."</em>`,
        lock2Title: "Máy ghi âm chống nước trong hộp chống ẩm (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa trên mốc máy bơm rít ầm ầm (22:30) và kết quả pháp y:",
        lock2Unlocked: "Giải mã máy ghi âm (22:25)! Lúc 22:23 vang lên tiếng sục khí trầm đục lạ thường từ ống cấp sát mặt nước bể VIP, ông Quân chỉ kịp ho một tiếng ngắn đầy ngơ ngác: <em>'Mùi trứng thối gì nồng quá... sao tự nhiên không ngửi thấy gì nữa... đầu choáng quá...'</em> (hiện tượng tê liệt khứu giác tức thì của khí H2S nồng độ cao!), rồi tiếng gáy đập nhẹ xuống mép đá và ngừng thở hoàn toàn lúc 22:25! Năm phút sau (22:30) máy bơm rít ầm ầm xả sạch khí độc, kèm giọng <strong>Luân</strong> thì thầm lạnh lẽo ngoài vách gỗ: <em>'Hai năm trước em gái tôi tắt thở vì viên thuốc giả của ông... hôm nay tới lượt ông nếm mùi cái chết không kịp kêu cứu!'</em>",
        fullTruth: "<strong>Luân (Quản lý kỹ thuật)</strong> là hung thủ. Biết ông Quân chính là kẻ cố tình tuồn lô thuốc giả giết chết em gái mình 2 năm trước mà vẫn nhởn nhơ ngoài vòng pháp luật, Luân đã nghiên cứu kỹ đặc tính giếng khoáng tự nhiên của khu nghỉ dưỡng (vốn có túi khí độc <strong>Hydro Sunfua $H_2S$</strong> nồng độ cao luôn phải tách xả lên ống khói cao). Canh đúng lúc ông Quân ngâm mình một mình trong bể VIP bán kín, lúc 22:22 Luân vào nhà bơm kỹ thuật gạt van chuyển hướng (lắp thêm ống nối tắt) xả thẳng luồng khí $H_2S$ nặng hơn không khí sục sát mặt nước bể! Chỉ cần nồng độ trên 600 ppm, $H_2S$ làm tê liệt khứu giác và đánh gục trung khu hô hấp chỉ trong 90 giây khiến ông Quân ngã đập nhẹ gáy vào thành đá rồi tử vong lúc <strong>22:25</strong>. Đến 22:30, Luân bật máy bơm tuần hoàn và quạt xả chạy hết công suất suốt 2 phút (tạo tiếng rít ầm ầm!) để hút sạch khí độc $H_2S$ ra ngoài nhằm xóa dấu vết và dựng hiện trường đột quỵ!",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm bể VIP & nhà bơm kỹ thuật",
            brief: "Bạn phụ trách kiểm tra cổng tre ngoài trời, hệ thống van ống nhà bơm và dấu vết hóa học quanh bể.",
            secret: "Bác sĩ Trang đứng ngay gần nhà bơm lúc 22:25 còn cô Miên mang rượu sake vào lúc 22:00 — hãy kiểm tra xem tuyết ngoài cổng tre có dấu chân không và soi kỹ đường ống nhà bơm!",
            clues: {
              loc1: "Chi tiết khóa chặt hiện trường: Cánh cổng tre bảo trì phía sau bể VIP phủ một lớp tuyết trắng mịn nguyên vẹn, ngoài vườn tuyết KHÔNG HỀ có lấy một dấu chân người đi qua! Tuy nhiên, toàn bộ chốt đồng và bản lề kim loại sát mặt nước bể khoáng đều bị XỈN ĐEN BẤT THƯỜNG thành lớp muội đen! Khắc dưới đáy chiếc khay gỗ đựng hộp chống ẩm phòng thay đồ: '2 số đầu hộp chống ẩm là 2 số cuối năm thành lập tập đoàn dược phẩm của ông Quân: " + p12 + "' (tránh nhầm 40°C hay 30 tỷ).",
              loc2: "Phát hiện chí mạng trong nhà bơm kỹ thuật (chỉ Luân giữ chìa khóa!): Đường ống xả khí thải giếng khoan có một VAN CHUYỂN HƯỚNG MỚI LẮP THÊM nối tắt thẳng vào đường ống sục khí bể VIP! Quanh đai ốc van còn dính vết dầu máy tươi và một chiếc cờ-lê cỡ lớn vẫn còn hơi ấm nước khoáng!",
              loc3: "Toàn bộ số lọ thuốc an thần và thuốc hạ áp trong hộp y tế của bác sĩ Trang còn nguyên đầy đủ từng viên theo bảng kê, không hề bị thất thoát!",
              loc4: "Trong phòng ở nhân viên của Luân giấu một tập hồ sơ bệnh án của em gái anh (tử vong cách đây 2 năm) kẹp cùng vỏ hộp thuốc kháng sinh mang logo tập đoàn của ông Quân bị gạch đỏ chi chít!",
              loc5: "Khăn tắm và đôi bốt đi tuyết trong phòng nghỉ của cô Miên hoàn toàn khô ráo sạch sẽ."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt ngạt khí H2S, chết đuối sống có thuốc mê hay đột quỵ và tính chính xác giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Chiếc nhẫn bạc gia truyền trên ngón tay nạn nhân là một 'máy dò hóa học' tự nhiên hoàn hảo — đừng bỏ qua màu sắc của nó và màu máu nạn nhân!",
            clues: {
              loc1: "Phát hiện kinh điển giới pháp y: Chiếc nhẫn bạc trên tay phải ông Quân bị XỈN ĐEN HOÀN TOÀN do phản ứng hóa học với khí $H_2S$ tạo thành lớp Bạc Sunfua ($Ag_2S$)! Khám nhanh mẫu máu và nội tạng lộ sắc XANH LỤC SẪM đặc trưng của Sulfhemoglobin (bằng chứng tuyệt đối của NGỘ ĐỘC KHÍ HYDRO SUNFUA $H_2S$ CẤP TÍNH)! Ngược lại, trong khí quản và phổi hoàn toàn KHÔNG có bọt nước hay tảo khoáng chết đuối, vết bầm sau gáy rất nông (chỉ va nhẹ khi ngất) và hai vai không có vết bầm ấn giữ! Dựa vào thân nhiệt, nạn nhân đã ngừng thở TRƯỚC lúc máy bơm rít ầm ầm (22:30) đúng 5 phút!",
              loc2: "Xét nghiệm nhanh bình rượu sake trên khay gỗ và dịch dạ dày nạn nhân: chỉ có rượu gạo nguyên chất liều nhẹ, HOÀN TOÀN KHÔNG có thuốc an thần hay thuốc hạ áp pha trộn!",
              loc3: "Các mạch máu não hoàn toàn nguyên vẹn, không có xuất huyết hay tắc mạch — bác bỏ hoàn toàn giả thuyết tự đột quỵ! Dán dưới mặt trong nắp hộp thuốc hàng ngày của ông Quân có ghi: 'Chữ số thứ 3 hộp chống ẩm là " + p3 + "'.",
              loc4: "Trên cổ tay phải của quản lý kỹ thuật Luân ám mùi dầu máy hòa lẫn mùi lưu huỳnh trứng thối nồng đặc trưng dù đã rửa bằng xà phòng.",
              loc5: "Hai bàn tay nạn nhân thả lỏng bình thường, không có dấu hiệu vùng vẫy cào xé (vì $H_2S$ nồng độ cao gây ngất tức thì chỉ sau 1–2 nhịp thở)."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai từng phút và bóc tách mối hận được che giấu cực kỳ điềm tĩnh.",
            secret: "Khải vừa cãi nhau to nhất còn bác sĩ Trang lảng vảng gần nhà bơm lúc 22:25 — hãy hỏi kỹ xem Trang thực sự nhìn thấy GÌ tại nhà bơm lúc đó!",
            clues: {
              loc1: "Giám đốc tài chính Khải và vợ trẻ Miên có chứng cứ ngoại phạm vững chắc: từ 22:05 đến 22:45 cả hai ngồi ngay sảnh lò sưởi gỗ uống trà thảo mộc nói chuyện với cô lễ tân khu nghỉ dưỡng (cô lễ tân xác nhận không ai rời sảnh quá nửa phút!).",
              loc2: "Bác sĩ Trang giải thích cực kỳ rõ ràng lý do xuất hiện gần nhà bơm lúc 22:25: khi cô đứng ngoài hành lang nghe điện thoại thì bất ngờ ngửi thấy một luồng mùi trứng thối cực hắc bốc ra từ hướng bể VIP nên mới đi ra phía nhà bơm kiểm tra! Tại đó, cô bắt gặp cửa nhà bơm khóa trong nhưng nghe rõ tiếng vặn cờ-lê kim loại lách cách của Luân bên trong!",
              loc3: "Lời khai của quản lý kỹ thuật Luân lập tức mâu thuẫn: anh ta khẳng định suốt từ 22:10 đến 22:35 chỉ ngồi trong phòng bảo vệ xem camera và tiếng bơm rít lúc 22:30 là do 'chế độ lọc tự động'. Thế nhưng cô lễ tân khẳng định phòng bảo vệ tối om không có ai, còn máy bơm bể VIP xưa nay KHÔNG hề có chế độ xả rít ban đêm!",
              loc4: "Cô lễ tân thân quen kể ông Quân rất thích nơi này: 'Chữ số cuối mật mã hộp chống ẩm là số lần ông Quân tới nghỉ dưỡng tại khu suối khoáng này trong năm nay — đúng " + p4 + " lần'. Ngoài ra bác sĩ Trang nhớ rõ 2 năm trước từng thấy tên em gái Luân trong danh sách khiếu nại lô thuốc giả của tập đoàn!",
              loc5: "Khi bị đối chất với bệnh án của em gái, đôi mắt điềm tĩnh của Luân tối sầm lại đầy cay đắng: 'Ông ta bỏ tiền xóa sạch tội giết em gái tôi. Suối khoáng này có sẵn khí trời để đòi lại công lý mà không cần chạm một ngón tay vào người ông ta!'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Đồng hồ chống nước, cảm biến khí & camera sảnh",
            brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, nhật ký bơm kỹ thuật và camera sảnh gỗ.",
            secret: "Bộ điều khiển điện tử của máy bơm tuần hoàn lưu giữ chính xác thời điểm bị can thiệp thủ công lúc 22:30!",
            clues: {
              loc1: "Đồng hồ thể thao chống nước trên tay ông Quân ghi nhận chỉ số oxy máu (SpO2) tụt thẳng đứng lúc 22:23 và tim ngừng đập vĩnh viễn vào đúng 22:25 (TRƯỚC lúc máy bơm tuần hoàn rít ầm ầm 22:30 đúng 5 phút!).",
              loc2: "Nhật ký bảng điều khiển máy bơm kỹ thuật vạch trần hoàn toàn lời nói dối của Luân: lúc 22:30:05 có thao tác BẤM THỦ CÔNG bằng thẻ từ quản trị của Luân kích hoạt chế độ 'Xả khí và bơm tuần hoàn tối đa' trong đúng 2 phút nhằm đẩy sạch khí độc H2S khỏi bể VIP!",
              loc3: "Camera sảnh lò sưởi gỗ ghi hình rõ nét Khải và Miên ngồi uống trà cùng lễ tân suốt từ 22:05 đến 22:45; camera hành lang ngoài trời xác nhận bác sĩ Trang chỉ đi tới cửa nhà bơm lúc 22:25 rồi quay về sảnh ngay lúc 22:27!",
              loc4: "Lịch sử tìm kiếm trên điện thoại Luân 1 tuần trước: 'nồng độ H2S gây tê liệt khứu giác và ngừng thở tức thì' và 'thời gian quạt thông gió xả hết khí lưu huỳnh trong không gian 20m3'.",
              loc5: "Ghi chú trong điện thoại ông Quân nêu quy tắc hộp chống ẩm: '2 số cuối năm thành lập tập đoàn dược phẩm + số dán nắp hộp thuốc hàng ngày + số lần tới khu suối khoáng trong năm nay'."
            }
          }
        }
      };
    }

    // NHÁNH B: MIÊN (VỢ TRẺ — CỰU VĐV BƠI LỘI) — PHA THUỐC VÀO RƯỢU SAKE + DÌM CHẾT ĐUỐI LÚC MÁY BƠM RÍT 22:30
    return {
      ...base,
      code1,
      code2: "2235",
      solution: { suspect: "Mien", method: "SedativeDrown", motive: "InsuranceAffair" },
      twistText: "Khi ánh đèn pin soi kỹ con đường tuyết dẫn tới cánh cổng tre bảo trì phía sau bể VIP, cả đội phát hiện một hàng dấu giày bốt đi tuyết cỡ 38 vừa bị ai đó dùng cành thông quét vội che lấp — và mắc trên mắt tre cửa cổng là một sợi len màu kem từ chiếc khăn choàng đắt tiền! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được hộp chống ẩm (mã ${code1})! Bên trong đảo lộn hoàn toàn động cơ: (1) Báo cáo giám định pháp y cũ chứng minh em gái Luân thực chất qua đời vì dị tật tim bẩm sinh chứ không liên quan tới thuốc của tập đoàn (Luân đã nhận được thư giải trình và chấp nhận từ năm ngoái!); (2) Ngược lại, trong hộp cất <strong>hợp đồng bảo hiểm tai nạn 30 tỷ đang có hiệu lực</strong> ghi tên <strong>Miên</strong> thụ hưởng duy nhất, kẹp cùng tập ảnh thám tử tư chụp Miên ngoại tình và đơn ly hôn ông Quân chuẩn bị nộp sáng mai khiến cô ta ra đi tay trắng! Kèm theo là <strong>máy ghi âm chống nước khóa mã 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Quân ngừng thở."</em>`,
      lock2Title: "Máy ghi âm chống nước trong hộp chống ẩm (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa trên mốc máy bơm bắt đầu rít ầm ầm (22:30) và kết quả pháp y:",
      lock2Unlocked: "Giải mã máy ghi âm (22:35)! Giữa tiếng máy bơm tuần hoàn bắt đầu rít ầm ầm lúc 22:30, micro chống nước cạnh bể vẫn thu được tiếng cánh cổng tre mở khẽ lúc 22:31, giọng ông Quân lè nhè say thuốc: <em>'Miên... em bỏ gì vào bình sake mà anh không nhấc tay nổi thế này...'</em>, tiếp theo là tiếng nước bắn tung tóe dữ dội, giọng <strong>Miên</strong> thở dốc lạnh lùng: <em>'Anh định tống cổ em tay trắng sao? 30 tỷ bảo hiểm tai nạn sẽ là tiền bồi thường cho em!'</em> — rồi tiếng vùng vẫy lịm dần dưới nước và im bặt lúc 22:35!",
      fullTruth: "<strong>Miên (Vợ trẻ — cựu vận động viên bơi lội)</strong> là hung thủ. Phát hiện ông Quân đã thuê thám tử nắm ảnh ngoại tình và chuẩn bị nộp đơn ly hôn sáng mai đẩy mình ra đường tay trắng (trong khi hợp đồng bảo hiểm tai nạn 30 tỷ vẫn còn hiệu lực!), Miên lập tức ra tay. Biết ông Quân bị cao huyết áp nặng, chiều tối cô lén lấy 4 viên thuốc hạ áp kết hợp an thần từ túi dự phòng của bác sĩ Trang hòa tan vào bình rượu sake nóng rồi tự tay đưa cho chồng lúc 22:00. Ngâm nước khoáng nóng 40°C kết hợp rượu và thuốc hạ áp khiến ông Quân nhanh chóng giãn mạch tụt huyết áp, mềm nhũn mất sức chống cự. Lúc 22:28, Miên lẻn ra khỏi phòng qua ban công, mang bốt tuyết vòng theo lối vườn sau mở cổng tre bảo trì vào bể VIP đúng lúc quản lý Luân chạy quy trình rửa lọc máy bơm ồn ào lúc 22:30! Nhờ sức khỏe và kỹ năng của cựu VĐV bơi lội, lúc 22:31 Miên dùng hai tay ấn chặt hai bả vai dìm đầu ông Quân xuống đáy bể cho tới khi chết đuối hoàn toàn lúc <strong>22:35</strong>, rồi đẩy nhẹ đầu xác tựa vào thành đá và dùng cành thông xóa dấu giày tuyết quay về phòng!",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm bể VIP & nhà bơm kỹ thuật",
          brief: "Bạn phụ trách kiểm tra cổng tre ngoài trời, dấu chân tuyết, nhà bơm kỹ thuật và phòng nghỉ các nghi phạm.",
          secret: "Quản lý Luân có chuyện cũ về em gái và máy bơm rít ầm ầm lúc 22:30 — hãy kiểm tra trực tiếp chốt đồng quanh bể và dấu chân ngoài cổng tre trước khi vội kết tội Luân!",
          clues: {
            loc1: "Phát hiện lật kèo: Toàn bộ chốt đồng và ốc kim loại quanh bể khoáng hoàn toàn SÁNG BÓNG bình thường (không có vết xỉn đen sunfua nào!). Trái lại, cánh cổng tre bảo trì nối ra vườn tuyết bị rút chốt gài lỏng toẹt, trên nền tuyết bên ngoài lộ rõ hàng dấu giày bốt nữ cỡ 38 vừa bị quét vội bằng cành thông chạy thẳng về hướng ban công bungalow của cô Miên! Khắc dưới đáy khay gỗ phòng thay đồ: '2 số đầu hộp chống ẩm là 2 số cuối năm thành lập tập đoàn dược phẩm của ông Quân: " + p12 + "' (tránh nhầm 40°C hay 30 tỷ).",
            loc2: "Kiểm tra toàn bộ nhà bơm kỹ thuật sau bể VIP: đường ống xả khí lưu huỳnh vẫn đi thẳng lên ống khói cao trên mái đúng thiết kế an toàn, KHÔNG hề có van chuyển hướng hay ống nối tắt nào! Tiếng bơm rít 2 phút lúc 22:30 chỉ là thao tác xả rửa lọc cát định kỳ do Luân và bác sĩ Trang cùng kiểm tra.",
            loc3: "Kiểm tra túi thuốc dự phòng của bác sĩ Trang để ở quầy lễ tân: bị thiếu mất đúng 4 viên thuốc hạ huyết áp giãn mạch kết hợp an thần! Còn bình rượu sake trôi trên mặt bể có lớp cặn bột trắng mờ đọng dưới đáy bình.",
            loc4: "Khám phòng nghỉ của Miên: đôi bốt đi tuyết cỡ 38 nhét sâu trong tủ vẫn còn ướt sũng tuyết tan, gấu chiếc áo len màu kem bị ướt đẫm nước nóng nồng mùi khoáng lưu huỳnh và thiếu một sợi len khớp hệt sợi mắc trên cổng tre!",
            loc5: "Trên bàn làm việc tạm của ông Quân có tờ lịch hẹn 08:30 sáng mai với luật sư ly hôn."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt ngạt khí H2S, chết đuối sống có thuốc mê hay đột quỵ và tính chính xác giờ chết.",
          secret: "CẢNH BÁO PHÁP Y: Đừng bị mùi lưu huỳnh tự nhiên của suối khoáng đánh lừa — hãy kiểm tra độ sáng chiếc nhẫn bạc, tảo khoáng trong phổi và vết bầm trên hai bả vai nạn nhân!",
          clues: {
            loc1: "Kết luận đanh thép: Chiếc nhẫn bạc trên ngón tay nạn nhân hoàn toàn SÁNG BÓNG (không có phản ứng tạo $Ag_2S$!), máu màu đỏ sẫm bình thường không có Sulfhemoglobin — bác bỏ 100% giả thuyết ngạt khí $H_2S$! Thay vào đó, khí quản và phổi nạn nhân Ứ ĐẦY BỌT MỊN LẪN TẢO KHOÁNG DIATOMS tìm thấy tận trong phổi sâu — bằng chứng tuyệt đối của CHẾT ĐUỐI SỐNG! Đặc biệt, trên HAI BẢ VAI ông Quân in rõ 10 vết bầm tròn tụ máu sống của hai bàn tay ấn giữ cực mạnh dìm xuống nước! Dựa vào thân nhiệt, nạn nhân đã ngừng thở SAU lúc máy bơm bắt đầu rít ầm ầm (22:30) đúng 5 phút!",
            loc2: "Xét nghiệm nhanh cặn bình rượu sake và dịch dạ dày nạn nhân: dương tính cực mạnh với 4 viên thuốc hạ huyết áp giãn mạch kết hợp thuốc an thần mạnh (khi kết hợp nước nóng 40°C làm nạn nhân tụt áp mềm nhũn không thể chống cự!).",
            loc3: "Vết bầm sau gáy là do đầu bị đập nhẹ vào thành bể khi vùng vẫy dưới nước, não hoàn toàn không bị đột quỵ! Dán dưới mặt trong nắp hộp thuốc hàng ngày của ông Quân: 'Chữ số thứ 3 hộp chống ẩm là " + p3 + "'.",
            loc4: "Kiểm tra hai cẳng tay cô Miên: dưới cổ tay áo dài có hai vết móng tay bấu bầm tím mới tinh (vết tự vệ tuyệt vọng của ông Quân lúc bị ấn đầu chìm dưới nước!).",
            loc5: "Hai bàn tay của quản lý Luân và bác sĩ Trang hoàn toàn sạch sẽ, không có vết bầm giằng co hay mùi nước khoáng nóng."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai quanh mốc 22:30 và vạch trần khoảng trống thời gian của 4 nghi phạm.",
          secret: "Bác sĩ Trang xuất hiện gần nhà bơm lúc 22:25 khiến cả Trang lẫn Luân trông rất đáng ngờ — hãy kiểm tra xem họ đang làm gì cùng nhau từ 22:25 đến 22:42!",
          clues: {
            loc1: "Giám đốc tài chính Khải có ngoại phạm cực kỳ vững chắc: từ 22:10 đến 22:50 ông ngồi trong phòng riêng gọi video họp khẩn với luật sư công ty để xử lý hồ sơ thanh tra (luật sư và bản ghi cuộc gọi xác nhận xuyên suốt!).",
            loc2: "Quản lý Luân và bác sĩ Trang bảo vệ ngoại phạm cho nhau tuyệt đối: lúc 22:25 thấy áp suất nước nóng sảnh giảm, bác sĩ Trang ra gọi Luân tại nhà bơm; Luân trực tiếp bấm chạy chu trình sục rửa lọc định kỳ 2 phút lúc 22:30 và hai người đứng xem đồng hồ nhiệt độ cùng nhau suốt từ 22:25 đến 22:42!",
            loc3: "Lời khai của cô Miên lập tức sụp đổ: cô khai sau khi đưa khay sake lúc 22:00 thì ngồi ở sảnh tới 22:20 rồi về bungalow đi tắm ngủ một mình tới tận 23:10. Nhưng cô lễ tân nhớ rõ lúc 21:40 chính Miên đã mượn qua quầy lấy hộp băng cá nhân (ngay cạnh túi thuốc dự phòng của bác sĩ Trang!), và suốt từ 22:20 đến 22:45 đèn phòng bungalow của cô tắt tối om không hề có tiếng vòi sen!",
            loc4: "Cô lễ tân thân quen kể ông Quân rất thích nơi này: 'Chữ số cuối mật mã hộp chống ẩm là số lần ông Quân tới nghỉ dưỡng tại khu suối khoáng này trong năm nay — đúng " + p4 + " lần'. Ngoài ra Khải tiết lộ chiều nay ông Quân có nói bóng gió sẽ nộp đơn ly hôn ngay khi xuống núi vì đã có đủ bằng chứng Miên phản bội!",
            loc5: "Khi bị vạch trần hai vết bấu tím trên cổ tay và đôi bốt tuyết ướt sũng, vẻ yếu đuối của Miên biến mất hoàn toàn: 'Sáu năm tập bơi chuyên nghiệp giúp tôi đủ sức giữ một gã đàn ông say thuốc dưới nước 4 phút. Đáng lẽ ông ta đừng giữ đống ảnh thám tử đó!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Đồng hồ chống nước, camera hành lang & dữ liệu số",
          brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, camera vườn tuyết và lịch sử tin nhắn.",
          secret: "Nhịp tim hỗn loạn kèm cú tụt oxy kéo dài đúng 4 phút từ 22:31 đến 22:35 trên đồng hồ nạn nhân sẽ bóc trần hoàn toàn vụ dìm chết đuối!",
          clues: {
            loc1: "Đồng hồ thể thao chống nước trên tay ông Quân ghi nhận huyết áp và nhịp tim tụt chậm từ 22:15 (ngấm thuốc trong rượu sake), sau đó đột ngột giãy giụa dữ dội dưới nước lúc 22:31 rồi ngừng đập vĩnh viễn vào đúng 22:35 (SAU lúc máy bơm bắt đầu rít ầm ầm 22:30 đúng 5 phút!).",
            loc2: "Camera cửa nhà bơm kỹ thuật xác nhận Luân và bác sĩ Trang đứng kiểm tra đồng hồ áp suất cùng nhau liên tục từ 22:25 đến 22:42; nhật ký cuộc gọi Zoom xác nhận Khải họp video với luật sư từ 22:10 đến 22:50 — cả ba hoàn toàn ngoại phạm!",
            loc3: "Camera cảm biến chuyển động phía vườn sau bungalow ghi hình mờ một bóng người mặc áo choàng len màu kem đi bốt tuyết lẻn ra từ ban công phòng Miên lúc 22:27 đi về phía cổng tre bể VIP và chỉ quay về lúc 22:40!",
            loc4: "Tin nhắn đã xóa trên điện thoại Miên gửi nhân tình lúc 19:45: 'Lão đã có ảnh chụp hai đứa mình, mai về sẽ ly hôn trắng tay. Tối nay em cho lão uống thuốc trong rượu sake rồi dàn dựng tai nạn trong bể khoáng lấy 30 tỷ bảo hiểm!'",
            loc5: "Ghi chú trong điện thoại ông Quân nêu quy tắc hộp chống ẩm: '2 số cuối năm thành lập tập đoàn dược phẩm + số dán nắp hộp thuốc hàng ngày + số lần tới khu suối khoáng trong năm nay'."
          }
        }
      }
    };
  }
};
