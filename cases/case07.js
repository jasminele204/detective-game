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
      tag: "HỒ SƠ #07 • NHÀ XÁC TƯ NHÂN 'AN BÌNH' — TẦNG HẦM",
      title: "BUỒNG LẠNH -20°C ĐÊM MẤT ĐIỆN",
      intro: "Tầng hầm nhà xác dịch vụ mai táng tư nhân 'An Bình' chìm trong ánh đèn huỳnh quang xanh tái và tiếng máy nén lạnh rì rầm lạnh sống lưng. Bác sĩ pháp y về hưu Vũ Mạnh (59 tuổi, cố vấn giám định độc lập) đang trực đêm bảo vệ tủ mẫu mô số 4 chứa bằng chứng ADN của một vụ tai nạn bỏ trốn 2 năm trước. Đúng 01:10 rạng sáng, thấy quá giờ hẹn bàn giao mẫu cho công an, cả nhóm xuống hành lang kho lạnh thì thấy thanh chốt bảo dưỡng bên ngoài cửa buồng đông chính (-20°C) đang bị gài cứng. Khi tháo chốt mở cửa giữa làn sương trắng xóa, ông Mạnh đã nằm cứng đờ trên sàn thép đóng tuyết sát cánh cửa, trên khuỷu tay phải dán miếng băng gạc y tế còn thấm chấm đỏ mờ.",
      timeline: [
        "22:00 — Trung tâm đóng cổng; chỉ còn cố vấn Vũ Mạnh và 4 người trực đêm tại tầng hầm (Trọng, Diệp, Cường, Hân).",
        "23:15 — Ông Mạnh thông báo đã đối chiếu xong mẫu mô trong tủ bảo quản số 4 và hẹn 01:00 gọi cảnh sát điều tra sang niêm phong.",
        "23:20 — Trợ lý Hân tranh cãi căng thẳng với ông Mạnh ngoài cửa phòng xét nghiệm vì ông không cho cô xem trước kết quả.",
        "23:40 — Ông Mạnh mặc áo khoác mỏng bước vào khu vực buồng lạnh chính kiểm tra lại nhiệt độ tủ mẫu số 4.",
        "00:20 — Aptomat điện tầng hầm đột ngột nhảy tắt tối đen suốt 8 phút (00:20–00:28), còi đèn khẩn cấp chớp đỏ rực.",
        "01:10 — Cả nhóm xuống kiểm tra thì thấy thanh chốt ngoài cửa buồng đông bị gài khóa và phát hiện thi thể ông Mạnh bên trong."
      ],
      suspects: [
        { id: "Trong", name: "Trọng (Giám đốc trung tâm, 45 tuổi)", desc: "Từng bị nghi liên quan tới vụ lái xe gây tai nạn chết người bỏ trốn 2 năm trước nhưng thoát tội nhờ thiếu bằng chứng ADN. Nắm rõ cơ chế chốt bảo dưỡng ngoài cửa buồng đông." },
        { id: "Diep", name: "Diệp (Kỹ thuật viên tiêm bảo quản, 32 tuổi)", desc: "Thành thạo mọi kỹ thuật lấy tĩnh mạch và tiêm hóa chất bảo quản. Có em trai ruột làm thực tập sinh y khoa đang vướng nghi vấn sai sót chết người trong mẫu mô lưu tại kho số 4." },
        { id: "Cuong", name: "Cường (Thợ bảo trì điện lạnh, 38 tuổi)", desc: "Chiều nay vừa trực tiếp bảo trì thanh đẩy thoát hiểm trong buồng đông và hộp aptomat tầng hầm. Đang nợ cờ bạc nặng, bị ông Mạnh nghi lén bán thiết bị kho lạnh." },
        { id: "Han", name: "Hân (Trợ lý giám định kiêm phóng viên pháp lý, 29 tuổi)", desc: "Vừa cãi nhau gay gắt với ông Mạnh lúc 23:20; mang sẵn bộ bơm tiêm insulin cá nhân trong túi áo blouse (bị tiểu đường) và bị bắt gặp đứng gần cửa kho lạnh lúc 00:15." }
      ],
      methods: [
        { id: "FreezeLock", label: "Gài cứng thanh chốt bảo dưỡng ngoài cửa buồng đông -20°C khiến nạn nhân chết cóng" },
        { id: "AirEmbolism", label: "Bơm lượng lớn không khí vào tĩnh mạch gây thuyên tắc tim phổi rồi đẩy xác vào buồng đông" },
        { id: "FormalinGas", label: "Xả rò rỉ khí hóa chất ướp xác formalin đậm đặc trong kho kín gây ngạt cấp tính" }
      ],
      motives: [
        { id: "DestroyDNA", label: "Hủy mẫu ADN chứng minh bản thân là kẻ lái xe gây tai nạn chết người bỏ trốn 2 năm trước" },
        { id: "ProtectBrother", label: "Bảo vệ em trai ruột khỏi bị truy tố vì sai sót y khoa gây chết người lưu trong tủ mẫu số 4" },
        { id: "SellParts", label: "Che giấu việc bán linh kiện kho lạnh trái phép hoặc đánh cắp độc quyền tin tức báo chí" }
      ],
      locations: [
        { id: "loc1", name: "1. Bên trong buồng đông -20°C, tủ mẫu số 4 & thi thể ông Mạnh" },
        { id: "loc2", name: "2. Cánh cửa buồng đông (chốt ngoài/tay đẩy trong) & tủ aptomat" },
        { id: "loc3", name: "3. Phòng xét nghiệm liền kề, xe đẩy inox & thùng rác y tế" },
        { id: "loc4", name: "4. Phòng kỹ thuật điện lạnh của Cường & phòng nghỉ trực đêm" },
        { id: "loc5", name: "5. Văn phòng giám đốc Trọng & túi đồ của Hân, Diệp" }
      ],
      lock1Title: "Két lưu trữ lạnh số 4 trong phòng xét nghiệm (Khóa 4 chữ số)",
      lock1Prompt: "Ghép đúng 4 chữ số mật mã nằm rải rác trong hồ sơ của nhóm (tránh nhầm với nhiệt độ -20°C gây nhiễu):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "0010",
        solution: { suspect: "Trong", method: "FreezeLock", motive: "DestroyDNA" },
        twistText: "Chuông cảnh báo nhiệt độ kho lạnh đột ngột reo chói tai! Kiểm tra bồn rửa tay góc khuất tầng hầm, cả đội phát hiện một chiếc găng tay da màu nâu bị bỏ quên dính đầy mảnh thủy tinh vỡ từ ống nghiệm mẫu ADN số 4 cùng mùi axit tẩy rửa nồng nặc! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được két lạnh số 4 (mã ${code1})! Ống mẫu mô gốc vụ tai nạn 2 năm trước đã bị ai đó đập nát và đổ hóa chất tẩy sạch trong 8 phút mất điện, nhưng bản sao báo cáo đối chiếu giấu dưới đáy khay đá vẫn còn nguyên vẹn: mẫu ADN dính trên vô-lăng chiếc xe gây tai nạn bỏ trốn 2 năm trước trùng khớp 99,99% với <strong>giám đốc Trọng</strong>! Dưới đáy khay còn có <strong>máy ghi âm trực ban khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Mạnh ngừng tim."</em>`,
        lock2Title: "Máy ghi âm trực ban trong két số 4 (HHMM)",
        lock2Prompt: "Tính đúng mốc giờ:phút (4 chữ số liền nhau, bắt đầu bằng 00...) lúc nạn nhân tử vong từ mốc mất điện (00:20) và kết quả pháp y:",
        lock2Unlocked: "Giải mã ghi âm (00:10)! Từ 23:44 vang lên tiếng đập cửa thép dồn dập đầy tuyệt vọng từ trong buồng đông, giọng ông Mạnh run bần bật vì giá rét: <em>'Trọng! Tôi thấy chiếc đồng hồ vàng của cậu qua ô kính rồi... mở thanh chốt bảo dưỡng ra mau... tôi lạnh không thở nổi nữa...'</em>, tiếng đập yếu dần rồi lịm hẳn vào đúng 00:10!",
        fullTruth: "<strong>Trọng (Giám đốc trung tâm)</strong> là hung thủ. Chính Trọng là kẻ lái xe gây tai nạn chết người bỏ trốn 2 năm trước; khi biết ông Mạnh vừa đối chiếu khớp mẫu ADN trên vô-lăng cũ với mình và định giao công an lúc 01:00, Trọng theo sát ông Mạnh lúc 23:42 vào khu kho lạnh. Thấy nạn nhân bước vào buồng đông -20°C, Trọng lập tức đóng sầm cửa thép, dùng tuốc-nơ-vít gài cứng thanh chốt bảo dưỡng bên ngoài (làm vô hiệu hóa hoàn toàn tay đẩy thoát hiểm bên trong) rồi bỏ mặc ông Mạnh chết cóng ở nhiệt độ cực thấp vào lúc <strong>00:10</strong>. Đến 00:20, Trọng tự tay gạt sập aptomat tầng hầm để che camera trong 8 phút, mở cửa vào hủy ống mẫu ADN số 4 rồi gài chốt lại dựng hiện trường như tai nạn kẹt cửa.",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm buồng đông, chốt khóa & dấu vết",
            brief: "Bạn phụ trách kiểm tra thanh đẩy thoát hiểm, chốt bảo dưỡng, hệ thống hóa chất và đồ dùng của 4 nghi phạm.",
            secret: "Thợ điện Cường mới sửa cánh cửa buồng đông chiều nay nên mọi mũi dùi ban đầu rất dễ chĩa vào anh ta — hãy kiểm tra xem cửa bị hỏng thật hay bị cố tình gài từ bên ngoài!",
            clues: {
              loc1: "Cảnh tượng lạnh gáy trong buồng đông -20°C: Mặt trong cánh cửa thép đầy vết cào gãy móng tay dính sương máu, còn cúc áo khoác của ông Mạnh bị chính ông phanh mở tung dù trời lạnh thấu xương! Các bình formalin trong kho đều đóng kín nắp nguyên vẹn. Dán mặt dưới khay thép tủ mẫu số 4 là mã ký hiệu: '2 số đầu két lạnh số 4 là năm mở cửa nhà xác An Bình: 20" + p12 + "' (lấy 2 số cuối " + p12 + ").",
              loc2: "Phát hiện lật tẩy tai nạn giả: Cơ cấu tay đẩy thoát hiểm bên trong cánh cửa vẫn hoạt động hoàn hảo 100% — thợ Cường chiều nay KHÔNG hề làm hỏng nó! Nguyên nhân duy nhất khiến ông Mạnh không thể mở cửa là THANH CHỐT BẢO DƯỠNG BÊN NGOÀI bị ai đó cố tình xoay ngang và chêm chặt bằng một chiếc chốt thép! Trên cần gạt aptomat (bị ngắt lúc 00:20) vướng một mảnh nhỏ da màu nâu sẫm giống hệt đôi găng tay da của giám đốc Trọng.",
              loc3: "Xe đẩy inox trong phòng xét nghiệm khô ráo sạch sẽ, không có vết bánh xe lăn vào nền tuyết buồng đông. Thùng rác y tế chỉ có đúng 1 kim lấy máu đường huyết loại siêu mảnh `30G` ông Mạnh tự dùng chiều nay.",
              loc4: "Trong tủ đồ nghề của Cường đúng là có sổ bán linh kiện máy nén cũ ăn chênh lệch, nhưng bộ dụng cụ của anh ta khô ráo, không dính sương lạnh hay hóa chất tẩy rửa.",
              loc5: "Trong ngăn kéo bàn làm việc của giám đốc Trọng có giấy hẹn sửa chiếc xe SUV bị móp đầu đúng thời điểm 2 năm trước; còn chiếc găng tay da màu nâu còn lại (bị mất chiếc bên phải) vẫn nằm trên ghế sofa văn phòng ông ta!"
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (chết cóng, thuyên tắc khí hay ngạt hóa chất) và tính chính xác giờ chết.",
            secret: "CẢNH BÁO: Băng gạc y tế trên khuỷu tay nạn nhân là mồi nhử cực kỳ dễ đánh lừa sang án tiêm khí — hãy kiểm tra dấu hiệu sinh học của người chết cóng còn sống!",
            clues: {
              loc1: "Kết luận đanh thép: Tử thi mang đầy đủ 3 dấu hiệu vàng của HẠ THÂN NHIỆT TỬ VONG KHI CÒN SỐNG (chết cóng): (1) Nạn nhân tự cởi tung khuy áo khoác ở giai đoạn cuối do ảo giác nóng rát (hiện tượng cởi đồ nghịch lý — paradoxical undressing); (2) Đầu ngón tay và vành tai đông cứng tụ máu tím sẫm; (3) Niêm mạc dạ dày xuất hiện dày đặc đốm xuất huyết đen li ti (đốm Wischnewski)! Dựa vào tiến độ đông mô sâu, nạn nhân đã ngừng tim TRƯỚC lúc tầng hầm mất điện (00:20) đúng 10 phút!",
              loc2: "Mở miếng băng gạc trên khuỷu tay phải nạn nhân: bên dưới chỉ là một chấm kim siêu nhỏ `30G` đã đóng vảy khô từ chiều (vết ông Mạnh tự lấy máu thử đường huyết). Kiểm tra tâm thất phải: HOÀN TOÀN KHÔNG có bọt khí thuyên tắc động mạch phổi!",
              loc3: "Khí quản và phổi nạn nhân sạch sẽ, không có tổn thương bỏng rát do hít khí formalin. Mặt trong cánh tủ đựng găng tay phòng xét nghiệm có dòng ghi chú của ông Mạnh: 'Chữ số thứ 3 két lạnh số 4 là " + p3 + "'.",
              loc4: "Kiểm tra bơm tiêm insulin trong túi áo trợ lý Hân: đầu kim siêu nhỏ chuyên dụng tiểu đường chưa hề chạm vào máu người khác.",
              loc5: "Trên ống tay áo vest của giám đốc Trọng dính vài giọt axit tẩy rửa làm bạc màu vải — trùng khớp hoàn toàn với hóa chất đổ vào ống mẫu ADN bị đập vỡ."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách khai thác mâu thuẫn lời khai, kiểm chứng ngoại phạm từng người trong khung 23:40–00:30.",
            secret: "Kỹ thuật viên Diệp và trợ lý Hân đều có bí mật cá nhân nên trả lời khá dè dặt — hãy xem ai là người biến mất cả hai khung giờ 23:42 lẫn 00:20!",
            clues: {
              loc1: "Trợ lý Hân thừa nhận lúc 23:20 có cãi nhau với ông Mạnh vì muốn xin sớm tin độc quyền, và lúc 00:15 có đi ngang hành lang kho lạnh nhưng nghe yên ắng tưởng ông đã về phòng. Tuy nhiên từ 23:35 đến 00:12 cô ngồi gõ bản thảo cùng thợ điện Cường ngay tại phòng nghỉ trực đêm!",
              loc2: "Kỹ thuật viên Diệp thú nhận em trai cô từng bị kỷ luật thực tập nhưng hồ sơ đó đã khép lại từ tháng trước, không hề dính dáng tới tủ mẫu số 4. Quan trọng hơn: từ 23:30 đến 00:18 Diệp bận xử lý ca bàn giao thi thể ngoài sảnh tầng 1 cùng 2 tài xế xe tang làm chứng xuyên suốt!",
              loc3: "Thợ điện Cường cúi đầu nhận tội ăn bớt tiền thay linh kiện máy lạnh nhưng khẳng định từ 23:35 đến 00:25 anh ngồi ăn mì và nói chuyện với Hân trong phòng nghỉ — đến khi mất điện 00:20 anh mới vội cầm đèn pin chạy ra kiểm tra tủ aptomat thì suýt đụng mặt giám đốc Trọng từ góc kho lạnh bước vội ra!",
              loc4: "Chú bảo vệ ca ngày từng nghe ông Mạnh nói: 'Chữ số cuối két lạnh số 4 là số năm ông ấy làm cố vấn tại nhà xác An Bình — đúng " + p4 + " năm'. Khi đối chất với Trọng, ông ta khai mình ngủ trong văn phòng từ 23:30 đến 00:30 — hoàn toàn không ai làm chứng!",
              loc5: "Hân tiết lộ thêm: ngay khi thấy ông Mạnh tuyên bố 01:00 sẽ gọi cảnh sát giao mẫu ADN vụ tai nạn bỏ trốn 2 năm trước, sắc mặt giám đốc Trọng tái mét đến mức làm rơi cả ly nước trên tay!"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Nhật ký nhiệt độ kho lạnh, camera & thẻ từ",
            brief: "Bạn phụ trách trích xuất biểu đồ nhiệt độ buồng đông, đồng hồ sức khỏe nạn nhân và camera tầng hầm.",
            secret: "Hệ thống ghi nhiệt độ kho lạnh dùng pin dự phòng độc lập — ngay cả khi aptomat bị gạt tắt lúc 00:20, mọi lần mở cửa vẫn được lưu đến từng giây!",
            clues: {
              loc1: "Đồng hồ sức khỏe trên tay ông Mạnh ghi nhận thân nhiệt hạ kịch liệt từ 23:45 và nhịp tim ngừng đập vĩnh viễn vào đúng 00:10 (trước lúc tầng hầm mất điện 00:20 đúng 10 phút).",
              loc2: "Nhật ký cảm biến cửa buồng đông (chạy pin dự phòng) ghi nhận: cửa mở lúc 23:40 (ông Mạnh vào), đóng sập lúc 23:42 (khi chốt ngoài bị gài!), sau đó mở lại đúng 1 lần vào lúc 00:22 giữa lúc mất điện suốt 3 phút để hung thủ vào đập mẫu ADN rồi đóng lại lúc 00:25!",
              loc3: "Camera sảnh tầng 1 xác nhận kỹ thuật viên Diệp làm việc cùng 2 tài xế xe tang liên tục từ 23:30 đến 00:18; camera hành lang phòng nghỉ xác nhận Cường và Hân ở chung phòng từ 23:35 đến 00:12.",
              loc4: "Camera góc cầu thang tầng hầm ghi rõ đúng 23:41 bóng giám đốc Trọng đeo đôi găng tay da nâu đi xuống hướng kho lạnh rồi quay lên lúc 23:44 — và chính Trọng bước ra từ phòng aptomat lúc 00:19:55 ngay trước khi camera tắt phụt lúc 00:20!",
              loc5: "Tệp ghi chú trong máy tính ông Mạnh nêu công thức mở két lạnh số 4: '2 số cuối năm mở cửa nhà xác An Bình + số dán cánh tủ găng tay + số năm ông Mạnh làm cố vấn'."
            }
          }
        }
      };
    }

    // NHÁNH B: DIỆP (KỸ THUẬT VIÊN TIÊM BẢO QUẢN) — BƠM KHÍ TĨNH MẠCH GÂY THUYÊN TẮC TIM PHỔI
    return {
      ...base,
      code1,
      code2: "0005",
      solution: { suspect: "Diep", method: "AirEmbolism", motive: "ProtectBrother" },
      twistText: "Cánh tủ thùng rác sắc nhọn trong phòng xét nghiệm vừa bị lật đổ: lẫn sâu dưới đáy hộp đựng kim tiêm đã dùng lộ ra một ống xi-lanh loại cực lớn 50ml lắp đầu kim cỡ lớn 18G hoàn toàn trống rỗng, trên thân ống xi-lanh vẫn còn dính một chấm máu tươi chưa kịp lau sạch! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được két lạnh số 4 (mã ${code1})! Bất ngờ lớn: hồ sơ ADN vụ tai nạn 2 năm trước của giám đốc Trọng thực chất cho kết quả KHÔNG TRÙNG KHỚP (Trọng vô tội trong vụ tai nạn đó!). Thay vào đó, tập hồ sơ mới kẹp đỏ chót lại là kết quả phân tích mẫu mô một bệnh nhân tử vong tuần trước: chính em trai ruột của kỹ thuật viên <strong>Diệp</strong> đã tiêm nhầm liều kali làm chết bệnh nhân rồi giấu nhẹm, và ông Mạnh định 01:00 sáng nay giao hồ sơ cho công an khởi tố! Kèm theo là <strong>máy ghi âm trực ban khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Mạnh ngừng tim."</em>`,
      lock2Title: "Máy ghi âm trực ban trong két số 4 (HHMM)",
      lock2Prompt: "Tính đúng mốc giờ:phút (4 chữ số liền nhau, bắt đầu bằng 00...) lúc nạn nhân ngừng tim từ mốc mất điện (00:20) và kết quả pháp y:",
      lock2Unlocked: "Giải mã ghi âm (00:05)! Từ 00:01 trong phòng xét nghiệm liền kề vang lên tiếng <strong>Diệp</strong> ngọt nhạt đề nghị tiêm bù ống vitamin giúp ông Mạnh đỡ mệt trước ca trực, rồi một tiếng đẩy pit-tông rỗng rít gió lạnh người, tiếng ông Mạnh ôm ngực thở dốc ngã gục lúc 00:05 và giọng Diệp nghẹn ngào thì thầm: <em>'Em trai tôi mới 23 tuổi, nó không thể đi tù vì một phút lỡ tay được... xin lỗi bác sĩ!'</em> tiếp theo là tiếng bánh xe đẩy inox lăn khẽ về phía buồng đông!",
      fullTruth: "<strong>Diệp (Kỹ thuật viên tiêm bảo quản)</strong> là hung thủ. Phát hiện ông Mạnh sắp giao cho công an mẫu mô chứng minh em trai cô tiêm nhầm thuốc gây chết bệnh nhân tuần trước, Diệp chờ lúc ông Mạnh kiểm tra buồng lạnh xong quay ra phòng xét nghiệm liền kề lúc 23:55 ngồi nghỉ vì chóng mặt. Vờ lấy ống vitamin tiêm tĩnh mạch giúp ông hồi sức như mọi khi, lúc 00:03 Diệp tráo sang chiếc xi-lanh rỗng 50ml gắn kim cỡ lớn `18G` bơm thẳng lượng lớn không khí vào tĩnh mạch khuỷu tay phải khiến ông Mạnh bị thuyên tắc khí tim phổi tử vong chớp nhoáng lúc <strong>00:05</strong>. Sau đó cô dán đè miếng băng gạc y tế lên vết kim, dùng xe đẩy inox đưa thi thể vào buồng đông -20°C và gài chốt bảo dưỡng bên ngoài lúc 00:12 để dựng cảnh chết cóng do kẹt cửa, rồi lúc 00:20 gạt tắt aptomat 8 phút hòng xóa dữ liệu két số 4.",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm buồng đông, chốt khóa & xe đẩy",
          brief: "Bạn phụ trách kiểm tra hiện trường kho lạnh, vết bánh xe, chốt cửa và vật dụng trong phòng xét nghiệm.",
          secret: "Việc thanh chốt ngoài bị gài cứng và ông Mạnh nằm trong buồng đông -20°C là một cái bẫy thị giác kinh điển — hãy kiểm tra xem ông ấy thực sự bị nhốt sống hay bị đẩy xác vào sau khi đã chết!",
          clues: {
            loc1: "Điểm cực kỳ bất thường trong buồng đông -20°C: Áo khoác của ông Mạnh cài cúc kín mít ngay ngắn từ cổ xuống gấu, mặt trong cánh cửa thép hoàn toàn nhẵn mịn KHÔNG hề có một vết móng tay cào cấu hay vết đập cầu cứu nào! Nhưng trên lớp sương tuyết nền buồng đông lại in rõ hai vệt lăn song song của bánh xe đẩy inox cỡ nhỏ dừng ngay sát thi thể! Dán dưới khay tủ mẫu số 4 là mã ký hiệu: '2 số đầu két lạnh số 4 là năm mở cửa nhà xác An Bình: 20" + p12 + "' (lấy 2 số cuối " + p12 + ").",
            loc2: "Cơ cấu tay đẩy thoát hiểm bên trong cửa buồng đông vẫn tốt, nhưng thanh chốt bảo dưỡng bên ngoài bị gài ngang. Trên cần gạt tủ aptomat (bị tắt lúc 00:20) bám một lớp bột phấn trắng siêu mịn — loại phấn bột từ găng tay cao su y tế vô trùng của phòng kỹ thuật tiêm!",
            loc3: "Chiếc xe đẩy inox trong phòng xét nghiệm liền kề có bánh cao su vẫn còn ướt lạnh nước tuyết tan và một sợi vải áo khoác màu ghi của ông Mạnh vướng ở trục bánh xe!",
            loc4: "Bộ dụng cụ của thợ điện Cường khô ráo bình thường (chỉ có sổ bán linh kiện vặt). Găng tay da và đồ dùng trong văn phòng giám đốc Trọng sạch sẽ, không dính phấn găng y tế hay tuyết tan.",
            loc5: "Trong túi xách cá nhân của kỹ thuật viên Diệp có lá đơn xin bảo lãnh và biên bản kiểm điểm nội bộ của em trai cô tại bệnh viện quận vừa ký cách đây 3 ngày."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách xác định nguyên nhân tử vong thật sự, kiểm tra vết băng gạc cánh tay và tính chính xác giờ chết.",
          secret: "CẢNH BÁO: Xác để trong buồng đông -20°C lâu gần 1 tiếng đương nhiên sẽ bị lạnh cứng! Hãy phân biệt cho thật rõ giữa 'chết vì lạnh' và 'chết trước rồi mới bị nhét vào tủ lạnh'!",
          clues: {
            loc1: "Phát hiện lật ngược toàn bộ vụ án: Tử thi HOÀN TOÀN KHÔNG có đốm xuất huyết Wischnewski ở niêm mạc dạ dày, không có hiện tượng cởi áo nghịch lý và đầu ngón tay chỉ đóng lạnh thụ động sau chết — chứng minh 100% ông Mạnh ĐÃ CHẾT TRƯỚC KHI BỊ ĐƯA VÀO BUỒNG ĐÔNG! Dựa vào mức độ tụ máu và tốc độ hạ thân nhiệt lõi, nạn nhân đã ngừng tim TRƯỚC lúc tầng hầm mất điện (00:20) đúng 15 phút!",
            loc2: "Bóc miếng băng gạc y tế mới toanh dán trên khuỷu tay phải nạn nhân: bên dưới là vết đâm kim tĩnh mạch cỡ lớn `18G` (quá to so với kim lấy máu đường huyết hay kim insulin!) còn rỉ máu đỏ tươi! Khi chọc dò kiểm tra tâm thất phải dưới nước, phun ra hàng loạt BỌT KHÍ LỚN — kết luận chắc chắn tử vong do THUYÊN TẮC KHÍ TĨNH MẠCH (bơm hơn 50ml không khí trực tiếp vào tĩnh mạch làm tắc nghẽn buồng tim phổi)!",
            loc3: "Đường thở nạn nhân sạch sẽ, không hít phải khí formalin. Chiếc xi-lanh 50ml gắn kim `18G` tìm thấy trong thùng rác y tế khớp chính xác kích cỡ vết chích trên tay ông Mạnh! Mặt trong cánh tủ găng tay phòng xét nghiệm ghi: 'Chữ số thứ 3 két lạnh số 4 là " + p3 + "'.",
            loc4: "Bơm tiêm insulin trong túi áo trợ lý Hân chỉ có đầu kim siêu mảnh `31G`, hoàn toàn không thể tạo ra vết đâm `18G` hay bơm lượng khí lớn gây tử vong.",
            loc5: "Thử dấu máu trên thân chiếc xi-lanh 50ml: trùng khớp nhóm máu của ông Mạnh; trên pít-tông có dấu găng tay cao su dính phấn trắng loại Diệp sử dụng."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách khai thác mâu thuẫn lời khai, ngoại phạm trong khung 23:55–00:25 và động cơ thật của 4 nghi phạm.",
          secret: "Giám đốc Trọng đang rất lo sợ vụ tai nạn cũ bị khơi lại nên cư xử cực kỳ căng thẳng — đừng nhầm sự chột dạ của ông ta với tội giết người!",
          clues: {
            loc1: "Giám đốc Trọng có ngoại phạm vững chắc: từ 23:30 đến 00:35 ông họp gọi video trực tuyến với luật sư riêng và đối tác ở văn phòng tầng trên (cả luật sư lẫn lễ tân trực cổng đều xác nhận không hề thấy Trọng xuống tầng hầm!).",
            loc2: "Trợ lý Hân và thợ điện Cường ngồi chung tại phòng nghỉ trực đêm từ 23:35 đến 00:13; lúc 00:15 Hân đi ngang hành lang kho lạnh nhớ rõ lúc đó cửa phòng xét nghiệm bên cạnh bỗng tắt đèn tối om và có tiếng bánh xe đẩy inox lách cách rất khẽ phía bên trong!",
            loc3: "Kỹ thuật viên Diệp khai mình xử lý thi thể ngoài sảnh tầng 1 cùng tài xế xe tang tới tận 00:25. Thế nhưng khi gọi xác minh, tài xế xe tang khẳng định họ đã ký bàn giao xong và lái xe rời khỏi nhà xác từ đúng 23:50 — đồng nghĩa từ 23:52 đến 00:28, Diệp hoàn toàn biến mất ở tầng hầm không ai làm chứng!",
            loc4: "Chú bảo vệ ca ngày từng nghe ông Mạnh nói: 'Chữ số cuối két lạnh số 4 là số năm ông ấy làm cố vấn tại nhà xác An Bình — đúng " + p4 + " năm'. Ngoài ra Hân kể ông Mạnh rất tin tưởng Diệp, mỗi lần trực đêm mệt đều hay nhờ cô lấy tĩnh mạch tiêm vitamin B tổng hợp.",
            loc5: "Khi được hỏi về em trai đang thực tập y khoa, đôi tay Diệp siết chặt đến trắng bệch: 'Bố mẹ tôi mất sớm, cả đời tôi chỉ có mình nó... nếu hồ sơ mẫu mô đó bị nộp đi, tương lai nó sẽ bị chôn vùi vĩnh viễn!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Nhật ký nhiệt độ kho lạnh, đồng hồ & camera",
          brief: "Bạn phụ trách trích xuất đồng hồ sức khỏe nạn nhân, cảm biến cửa buồng đông và lịch sử cuộc gọi.",
          secret: "Biểu đồ nhịp tim nạn nhân kết hợp nhật ký mở cửa buồng đông sẽ chứng minh chính xác nạn nhân đã chết TRƯỚC khi cửa buồng đông mở lần thứ hai!",
          clues: {
            loc1: "Đồng hồ sức khỏe trên tay ông Mạnh ghi nhận nhịp tim loạn dữ dội rồi ngừng đập hoàn toàn vào đúng 00:05 (TRƯỚC lúc tầng hầm mất điện 00:20 đúng 15 phút) — lúc này nhiệt độ môi trường đo được từ cảm biến trên đồng hồ là 22°C (nhiệt độ phòng xét nghiệm, KHÔNG phải trong buồng đông -20°C!).",
            loc2: "Nhật ký cảm biến cửa buồng đông lật tẩy toàn bộ màn kịch: ông Mạnh vào lúc 23:40 và bước ra bình thường lúc 23:52! Sau đó cửa buồng đông chỉ mở lại vào lúc 00:11 (SAU khi ông đã chết 6 phút!) để hung thủ đẩy xác vào rồi đóng sập gài chốt lúc 00:13!",
            loc3: "Nhật ký cuộc gọi video trên máy tính văn phòng xác nhận giám đốc Trọng họp trực tuyến liên tục cùng luật sư từ 23:30 đến 00:35; camera phòng nghỉ ghi hình Cường và Hân ngồi cùng nhau từ 23:35 đến 00:13.",
            loc4: "Camera sảnh tầng 1 xác nhận xe tang rời đi lúc 23:50 và Diệp đi thẳng xuống cầu thang tầng hầm lúc 23:53, cầm theo khay dụng cụ tiêm truyền rồi chỉ quay lên sau khi điện có lại lúc 00:29!",
            loc5: "Tệp ghi chú trong máy tính ông Mạnh nêu công thức mở két lạnh số 4: '2 số cuối năm mở cửa nhà xác An Bình + số dán cánh tủ găng tay + số năm ông Mạnh làm cố vấn'."
          }
        }
      }
    };
  }
};
