window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case03"] = {
  id: "case03",
  order: 3,
  noLocks: true,
  menuTitle: "Vụ 03: Ca Trực 0 Giờ Khu B Bệnh Viện Cũ (Conan Hardcore)",
  build: function(variant, _legacyCode) {
    const base = {
      noLocks: true,
      tag: "HỒ SƠ #03 • BỆNH VIỆN TÂM THẦN CŨ — KHU B • CONAN MODE",
      title: "CA TRỰC 0 GIỜ TẠI KHU B SẮP GIẢI TỎA",
      intro: "Khu B bệnh viện tâm thần cũ mốc meo, chỉ còn vài bóng đèn huỳnh quang nhấp nháy chờ xe ủi phá dỡ vào sáng thứ Hai. Đúng 01:15 rạng sáng, bác sĩ trưởng khoa Trần Lâm (60 tuổi) được phát hiện ngồi cứng đờ, lưng dựa vào tủ hồ sơ sắt trong phòng lưu trữ tầng 2 khóa kín bằng thẻ từ. Trên trán ông bị ai đó dùng bút dạ đỏ viết nguệch ngoạc mã số 'B-047' — mã hồ sơ của một nữ bệnh nhân đã mất tích bí ẩn 5 năm trước. Cạnh bàn làm việc, chiếc máy hủy tài liệu vẫn còn âm ấm, bình trà nguội ngắt còn một nửa, cạnh đó là vỉ thuốc trợ tim cá nhân đã bóc mất một viên.",
      timeline: [
        "23:40 — Bác sĩ Lâm quẹt thẻ từ vào phòng lưu trữ tầng 2 Khu B để rà soát hồ sơ gốc trước ngày phá dỡ, mang theo bình trà nóng và vỉ thuốc trợ tim.",
        "00:05 — Bác sĩ thực tập Vy ghé cửa phòng lưu trữ trả chồng bệnh án, xác nhận ông Lâm vẫn hoàn toàn tỉnh táo.",
        "00:15 — Điều dưỡng Nga đi tuần ngang hành lang tầng 2 Khu B rồi di chuyển sang khu trực quầy thuốc.",
        "00:35 — Chuông báo cháy giả Khu B đột ngột réo vang và toàn bộ đèn hành lang phụt tắt suốt 4 phút (00:35–00:39) do ai đó gạt cầu dao.",
        "01:15 — Tổ trực không liên lạc được với ông Lâm, dùng thẻ dự phòng mở cửa phòng lưu trữ và phát hiện thi thể."
      ],
      suspects: [
        { id: "Duc", name: "Bác sĩ Đức (Phó khoa)", desc: "Người duy nhất ngoài nạn nhân giữ thẻ từ cấp quản trị mở được phòng lưu trữ. Mới cãi nhau gay gắt với ông Lâm sáng nay vì bị soi phiếu xuất thuốc thử nghiệm bất thường." },
        { id: "Nga", name: "Điều dưỡng Nga (Trực ca đêm)", desc: "Giữ chìa khóa kho thuốc hướng thần và thuốc tim mạch tầng 2. Từng ký xác nhận hồ sơ xuất viện mờ ám của bệnh nhân B-047 cách đây 5 năm; đầu ngón tay phải dính vệt mực đỏ." },
        { id: "Kien", name: "Kiên (Bảo vệ đêm)", desc: "Mới xin vào trực Khu B đúng 6 tháng trước khi có lệnh phá dỡ. Chiều nay bị bắt gặp đứng rất lâu cạnh bàn làm việc của ông Lâm khi ông đi họp; hay lảng tránh câu hỏi về dãy phòng lưu trữ." },
        { id: "Vy", name: "Vy (Bác sĩ thực tập)", desc: "Người cuối cùng được xác nhận gặp nạn nhân lúc 00:05. Mới bị ông Lâm dọa xử lý kỷ luật vì lén chụp tài liệu mật của khoa và có mang theo vỉ thuốc ngủ cá nhân." }
      ],
      methods: [
        { id: "Blunt", label: "Đánh lén sau gáy bằng vật cứng cạnh vuông rồi viết mã B-047 lên trán đổ tội" },
        { id: "Poison", label: "Tráo viên thuốc trợ tim thành bột hạ huyết áp liều chết rồi chui ống gió viết mã B-047" },
        { id: "TeaSedative", label: "Pha thuốc an thần cực mạnh vào bình trà gây suy hô hấp trong phòng kín" }
      ],
      motives: [
        { id: "Coverup", label: "Che giấu bê bối thử nghiệm thuốc trái phép gây chết bệnh nhân sắp bị tố cáo" },
        { id: "Revenge", label: "Trả thù cho em gái (mã B-047) chết oan do sốc thuốc bị giấu nhẹm hồ sơ 5 năm trước" },
        { id: "Career", label: "Ngăn bị đánh trượt chứng chỉ hành nghề hoặc bị truy cứu sai phạm sổ sách kho thuốc" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng lưu trữ, tủ sắt & quanh thi thể bác sĩ Lâm" },
        { id: "loc2", name: "2. Đầu đọc thẻ từ cửa chính, hành lang & cầu dao Khu B" },
        { id: "loc3", name: "3. Kho thuốc tầng 2 & phòng thay đồ nhân viên y tế" },
        { id: "loc4", name: "4. Chốt bảo vệ, cầu thang kỹ thuật & đường ống thông gió trần" },
        { id: "loc5", name: "5. Bàn làm việc, máy hủy tài liệu & khu vực trực Khu A" }
      ]
    };

    if (variant === "A") {
      return {
        ...base,
        solution: { suspect: "Duc", method: "Blunt", motive: "Coverup" },
        fullTruth: "<strong>Bác sĩ Đức (Phó khoa)</strong> là hung thủ — lúc <strong>00:35</strong> hắn gạt cầu dao kích hoạt chuông báo cháy giả làm tắt đèn hành lang 4 phút, quẹt <strong>thẻ quản trị thứ 2 vào phòng lúc 00:37</strong>, rồi <strong>dùng góc hộp bệnh án bằng sắt nện lén vào vùng chẩm sau gáy</strong> ông Lâm lúc <strong>00:40</strong> gây chấn thương sọ kín; sau đó chạy máy hủy tài liệu suốt 10 phút, cố tình dùng tay trái viết mã 'B-047' đổ tội để <strong>che giấu bê bối thử nghiệm thuốc mã TX-09 trái phép gây tử vong</strong>.",
        deductionSteps: [
          "Loại trừ tráo thuốc trợ tim (Poison) &amp; pha bình trà (TeaSedative): Xét nghiệm toàn bộ vỉ thuốc trợ tim, bình trà và mẫu máu nạn nhân đều âm tính với thuốc hạ huyết áp hay an thần mạnh. Đường ống thông gió trên trần đóng mạng nhện rỉ sét và lớp bụi phẳng lì nguyên vẹn — bác bỏ giả thuyết chui đường trần.",
          "Khẳng định thủ pháp (Blunt): Vén lớp tóc dày vùng chẩm sau gáy lộ khối tụ máu sâu kèm nứt xương sọ kín (không rách da nên không chảy máu ngoài), khớp hoàn toàn góc hộp đựng bệnh án bằng tôn dày hơi móp trên kệ sát lưng nạn nhân có dính 2 sợi tóc bạc ngắn. Mã 'B-047' được viết run bằng tay trái sau khi nạn nhân đã ngừng tim.",
          "Loại trừ Vy (nghi phạm thế thân #1): Vy ban đầu giấu chuyện nán lại hành lang chụp trộm danh mục đề tài đến 00:14 (thay vì rời đi lúc 00:08), nhưng camera cầu nối và 2 y tá Khu A xác nhận cô ngồi ở phòng nghỉ Khu A suốt 00:18–01:05 — hoàn toàn ngoại phạm đúng phút 00:40; văn bản kỷ luật trên bàn thực ra chỉ là bản nhắc nhở kiểm điểm.",
          "Loại trừ Nga (nghi phạm thế thân #2): Nga từng ký giấy tờ B-047 và ban đầu giấu chuyện quay lại hành lang tầng 2 lúc 00:24 để sửa lỗi cộng sổ kho thuốc bằng bút bi đỏ (nguyên nhân vết mực trên tay). Nhưng mực tay cô là mực bút bi nước khô cứng (khác dung môi bút dạ cồn trên trán ông Lâm), và từ 00:33 đến 00:58 cô đang ở quầy thuốc Khu A phát thuốc cấp cứu có camera + chữ ký phiếu thuốc.",
          "Loại trừ Kiên (nghi phạm thế thân #3): Dù là anh ruột bệnh nhân B-047 và từng giấu việc bỏ chốt trực khi báo cháy kêu, nhưng thực tế Kiên ra cổng chính hút thuốc và ký bàn giao xe cấp cứu suốt từ 00:30 đến 00:52 (camera cổng + 2 nhân viên xe cấp cứu làm chứng) — ngoại phạm đúng phút 00:40!",
          "Bắt lỗi Đức (chuỗi 4 chi tiết nhỏ giao nhau): (1) Lượt thẻ quản trị thứ 2 mở cửa lúc 00:37 (ra 00:55), máy hủy giấy chạy đúng 00:42–00:52; (2) Đức khai ngủ gật phòng nghỉ không ai chứng kiến rồi 'ra hành lang lúc 00:56 vì nghe chuông báo cháy' — mâu thuẫn hoàn toàn vì chuông đã ngắt từ 00:39, đúng lúc camera cầu nối ghi bóng dáng cao lớn mặc blouse từ Khu B sang Khu A lúc 00:56; (3) Sợi chỉ trắng vải gấu áo blouse vướng trên lẫy cầu dao + chiếc áo blouse cỡ L duy nhất trong giỏ đồ giặt (khớp chiều cao trên 1m75 của Đức) dính mờ dung môi bút dạ cồn đỏ mặt trong cổ tay áo trái; (4) Mảnh giấy vụn máy hủy chứa mã thuốc 'TX-09' khớp phiếu xuất thử nghiệm ngoài quy trình mang chữ ký nháy Phó khoa và thư nháp hẹn gửi Sở Y tế lúc 08:00 sáng."
        ],
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm dấu vết & lối đột nhập",
            brief: "Bạn phụ trách kiểm tra vết thương vật lý, hộp hồ sơ, đầu đọc thẻ từ, cầu dao, ống thông gió và phòng thay đồ.",
            secret: "Một căn phòng khóa thẻ từ giữa đêm mất điện rất dễ khiến người ta đổ dồn nghi ngờ sang lời nguyền bệnh nhân cũ — hãy soi kỹ từng gờ kim loại, gấu áo và lớp bụi trần.",
            clues: {
              loc1: "Trên kệ sắt sát lưng nạn nhân có một chiếc hộp đựng bệnh án bằng tôn dày góc vuông bị móp nhẹ bất thường; soi sát mép gờ kim loại thấy vướng 2 sợi tóc bạc ngắn giống hệt tóc ông Lâm. Quanh bàn làm việc không có dấu xô đẩy mạnh hay vệt máu văng.",
              loc2: "Ổ khóa thẻ từ cửa chính nguyên vẹn không có vết cạy. Ở hành lang bên ngoài, tay gạt bảng cầu dao báo cháy (bị kéo lúc 00:35) không dính bụi đất hay dầu máy, mà vướng lại một sợi chỉ trắng mảnh kiểu vải cotton may gấu áo y tế.",
              loc3: "Tủ thuốc tầng 2 còn khóa nguyên, không thất lạc lọ thuốc tim mạch nào. Dưới đáy giỏ đồ giặt chung trong phòng thay đồ Khu B có một chiếc áo blouse trắng cỡ L không thêu tên bị vứt cuộn tròn khá vội; lật mặt trong cổ tay áo trái thấy một vệt mờ màu đỏ tươi có mùi dung môi cồn mới bay hơi. Hai nữ y bác sĩ trực ca đêm đều mặc cỡ S/M, còn Kiên mặc đồng phục bảo vệ xanh dương.",
              loc4: "Kiểm tra kỹ đường ống thông gió nối từ trần cầu thang kỹ thuật sang phòng lưu trữ: lớp lưới sắt bám đầy rỉ sét và mạng nhện dày nguyên vẹn ở cả 4 góc ốc, lớp bụi dày bên trong ống phẳng lì — khẳng định tuyệt đối không ai chui qua đường trần đêm nay!",
              loc5: "Thùng chứa máy hủy tài liệu đầy ắp giấy vụn còn hơi ấm; ghép được 3 mẩu giấy sót ở góc dao đọc được cụm rời rạc: '...TX-09... vượt ngưỡng giai đoạn lâm sàng... báo cáo Sở Y tế lúc 08:00...'. Cạnh đó trên khay giấy có một bản dự thảo nhắc nhở kiểm điểm thực tập sinh (chưa hề đình chỉ chứng chỉ)."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (đánh kín sau gáy, tráo thuốc hay đầu độc trà) và tính khung giờ chết.",
            secret: "Chấn thương sọ kín dưới lớp tóc dày cực dễ bị bỏ sót nếu bạn chỉ nhìn vỉ thuốc trợ tim và tách trà nguội trên bàn — hãy kiểm tra trực tiếp hộp sọ lẫn mẫu độc chất.",
            clues: {
              loc1: "Phát hiện sống còn: Vén kỹ lớp tóc dày vùng chẩm (sau gáy) lộ ra một khối tụ máu sâu dưới da đầu kèm vết nứt xương sọ kín do cú đánh bất ngờ từ phía sau bằng vật cứng cạnh vuông (da không rách nên không bắn máu ra ngoài). Dựa trên độ nguội tử thi và độ cứng cơ, nạn nhân ngừng tim trong khoảng 00:38–00:43 (khoảng 5 phút sau khi chuông báo cháy réo lúc 00:35).",
              loc2: "Nét bút dạ đỏ viết mã 'B-047' trên trán nạn nhân vẫn hơi hắc mùi dung môi cồn. Độ run bất thường và góc nghiêng nét chữ cho thấy được viết bằng tay trái, SAU KHI nạn nhân đã tắt thở (nhằm đánh lạc hướng nhận diện chữ viết).",
              loc3: "Xét nghiệm nhanh toàn bộ 2 viên còn lại trong vỉ thuốc trợ tim cá nhân và dịch trong bình trà nguội: 100% nguyên chất, hoàn toàn KHÔNG có bột hạ huyết áp hay thuốc an thần mạnh. Quan sát ngón tay điều dưỡng Nga: vệt đỏ đó là mực bút bi nước đã khô cứng, khác hẳn mực bút dạ cồn trên trán ông Lâm.",
              loc4: "Mẫu máu nhanh của bác sĩ Lâm hoàn toàn âm tính với nhóm thuốc an thần và thuốc chẹn kênh canxi; không có dấu hiệu suy hô hấp do ngộ độc hay tụt huyết áp cấp. Trong túi áo khoác thực tập sinh Vy có vỉ thuốc ngủ loại nhẹ nhưng còn nguyên số viên khớp đúng đơn mua tuần trước.",
              loc5: "Quan sát nhanh bàn tay và cổ tay 4 nghi phạm: ngón tay Kiên chỉ dính dầu máy đèn pin cũ (sạch mực cồn); tay Vy sạch; tay Nga có mực bút bi đỏ; còn bác sĩ Đức vừa thay chiếc áo sơ mi ngắn tay mới dù đêm trời rất lạnh."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách khai thác mâu thuẫn lời khai của 4 người — ai cũng có một bí mật giấu kín trong đêm trực cuối cùng.",
            secret: "Đừng dừng lại ngay ở nghi phạm đầu tiên bị phát hiện nói dối. Hãy đặt lời thú nhận thật của họ cạnh đúng mốc phút 00:40!",
            clues: {
              loc1: "Thực tập sinh Vy ban đầu khai rời Khu B lúc 00:08, nhưng khi bị gặng hỏi mới bật khóc thú nhận: cô nán lại hành lang tối chụp trộm danh mục đề tài cũ tới 00:14 rồi mới chạy về phòng nghỉ Khu A. Hai y tá Khu A làm chứng cô ngồi ghi chép bệnh án ở Khu A suốt từ 00:18 đến 01:05.",
              loc2: "Bác sĩ Đức trả lời khá điềm tĩnh: ông bảo từ 00:30 mình ngồi ngủ gật trong phòng nghỉ trực Khu A (không có ai bên cạnh), rồi giải thích 'lúc 00:56 tôi chạy ra hành lang kiểm tra vì nghe tiếng chuông báo cháy'. Thế nhưng tổ trực khẳng định chuông báo cháy giả đã ngắt hoàn toàn từ tận 00:39!",
              loc3: "Điều dưỡng Nga tỏ ra lúng túng khi bị hỏi về vệt mực đỏ và sổ kho thuốc tầng 2, sau đó thú nhận lúc 00:24 cô có lén quay lại hành lang Khu B sửa lại một dòng cộng sai số lượng thuốc tồn kho bằng bút bi đỏ (sợ thanh tra sáng mai phạt kỷ luật). Xong việc cô sang quầy thuốc Khu A trực từ 00:33 và không rời quầy cho tới 00:58.",
              loc4: "Kiên ban đầu né tránh chuyện đi đâu lúc chuông báo cháy réo (vì sợ bị kỷ luật bỏ chốt trực!). Sau cùng anh thú thật đã đi ra cổng chính hút thuốc và nói chuyện bàn giao với tài xế xe cấp cứu suốt từ 00:30 đến 00:52. Về mã B-047, anh thừa nhận đó là em gái mình nhưng khẳng định: 'Sáng nay bác sĩ Lâm mới hẹn sẽ trả tôi bản sao hồ sơ thật trước khi phá dỡ — ông ấy không phải người tôi cần hại!'",
              loc5: "Nữ y tá trực quầy Khu A nhắc lại việc bác sĩ Đức từng gắt gỏng với ông Lâm hồi đầu giờ chiều về một lô phiếu xuất thử nghiệm mang ký hiệu nội bộ TX-09. Tra nhanh sổ cấp phát tại tủ trực Khu A thấy mã TX-09 chỉ mang chữ ký nháy phê duyệt của Phó khoa Đức, chưa qua chữ ký Hội đồng khoa học (khác hẳn các lô thuốc khác). Toàn bộ kíp trực đêm chỉ có BS Đức cao trên 1m78."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Nhật ký thẻ từ, điện năng & camera",
            brief: "Bạn phụ trách đọc log đầu đọc thẻ từ, biểu đồ điện năng phòng lưu trữ và khung giờ camera cổng/hành lang.",
            secret: "Các con số thời gian không biết nói dối — hãy kiểm tra xem nguồn thẻ nào mở cửa phòng lưu trữ và ai khớp khung giờ bóng dáng đi qua cầu nối.",
            clues: {
              loc1: "Đồng hồ sức khỏe trên tay bác sĩ Lâm ghi nhận mạch tim ổn định tới 00:39, xuất hiện cú sốc mạch đột ngột lúc 00:40:08 rồi ngừng đập vĩnh viễn vào đúng 00:40 (5 phút sau mốc báo cháy 00:35).",
              loc2: "Hệ thống đầu đọc thẻ từ phòng lưu trữ chạy bằng pin dự phòng (không bị gián đoạn khi cắt điện hành lang) ghi nhận: ngoài lượt ông Lâm vào lúc 23:40, có đúng 1 lượt mở vào lúc 00:37 và 1 lượt mở rời phòng lúc 00:55 bằng quyền THẺ QUẢN TRỊ CẤP CAO (loại toàn bệnh viện chỉ cấp riêng cho ông Lâm và bác sĩ Đức). Bác sĩ Đức khai mình 'để quên thẻ trong ngăn kéo không khóa' nhưng ngăn kéo phòng trực không hề có vết cạy hay vân tay lạ.",
              loc3: "Biểu đồ phụ tải nhánh ổ cắm phòng lưu trữ ghi nhận thiết bị công suất lớn (máy hủy tài liệu) chạy liên tục từ 00:42 đến 00:52 — ngay sau thời điểm nhịp tim ông Lâm ngừng đập!",
              loc4: "Camera cổng chính ghi rõ bảo vệ Kiên đứng ký biên bản cùng 2 nhân viên xe cấp cứu từ 00:30 đến 00:52; camera sảnh Khu A xác nhận Vy có mặt ở phòng trực Khu A suốt 00:18–01:05 và Nga trực tại quầy thuốc Khu A suốt 00:33–00:58 (có kèm dấu thời gian phiếu cấp thuốc điện tử).",
              loc5: "Camera hành lang cầu nối giữa Khu B và Khu A (chạy nguồn dự phòng) ghi lại đúng lúc 00:56 một bóng người dáng cao lớn mặc áo blouse trắng đi rất nhanh từ phía Khu B rẽ về hướng phòng nghỉ trực Khu A, tay trái hơi khép sát thân người. Trên máy tính bảng ông Lâm còn 1 thư nháp hẹn gửi Sở Y tế lúc 08:00 đính kèm số liệu biến chứng tử vong của 2 bệnh nhân dùng lô thuốc mã TX-09."
            }
          }
        }
      };
    }

    // NHÁNH B: KIÊN (BẢO VỆ ĐÊM) — TRÁO THUỐC TRỢ TIM + CHUI ỐNG GIÓ — TRẢ THÙ EM GÁI B-047
    return {
      ...base,
      solution: { suspect: "Kien", method: "Poison", motive: "Revenge" },
      fullTruth: "<strong>Kiên (Bảo vệ đêm)</strong> là hung thủ — biết em gái mình (<strong>mã B-047</strong>) chết oan vì sốc thuốc bị <strong>bác sĩ Lâm ký hủy hồ sơ 5 năm trước</strong>, anh xin vào trực Khu B đúng 6 tháng trước ngày phá dỡ, lấy trộm thuốc hạ huyết áp liều cao hôm cửa kho kẹt khóa rồi lén <strong>tráo ruột viên con nhộng trợ tim trên bàn làm việc</strong>. Sau khi ông Lâm ngã gục lúc <strong>00:25</strong> trong phòng khóa thẻ từ, Kiên <strong>chui qua đường ống thông gió trần</strong> (00:26–00:33) viết mã 'B-047' đổ tội và chạy máy hủy giấy đánh lạc hướng, rồi gạt cầu dao báo cháy lúc 00:35.",
      deductionSteps: [
        "Loại trừ đánh lén sau gáy (Blunt) &amp; pha bình trà (TeaSedative): Toàn bộ hộp sọ và vùng chẩm nạn nhân hoàn toàn không có tụ máu hay vết đánh; hộp hồ sơ trên kệ nguyên vẹn. Bình trà nguội sạch bóng, âm tính thuốc an thần. Bác bỏ hoàn toàn giả thuyết vào qua cửa chính vì log đầu đọc thẻ từ (có pin dự phòng) khẳng định không có bất kỳ lượt quẹt thẻ nào sau 23:40 cho tới 01:15!",
        "Khẳng định thủ pháp (Poison + ống gió): Môi tím tái, đồng tử giãn rộng, dịch dạ dày và máu dương tính nồng độ cực cao thuốc chẹn kênh canxi (hạ huyết áp liều chết). Hai viên con nhộng còn lại trong vỉ trợ tim bị tách vỏ siêu mảnh dán lại bằng ruột bột trắng lạ. Lưới gió trần phòng lưu trữ lỏng 2 con ốc mới trượt tua-vít, cảm biến áp suất gió ghi bật nắp đúng 00:26 và khép lại 00:33 (ngay sau giờ tử vong 00:25!), kèm bột vôi mịn rơi trên vai áo nạn nhân.",
        "Loại trừ bác sĩ Đức (nghi phạm thế thân #1): Dù gay gắt vụ phiếu thuốc thử nghiệm sáng nay, hồ sơ xác nhận lô thuốc của Đức đã được Hội đồng khoa học phê duyệt bổ sung tuần trước; camera phòng hội chẩn và biên bản 3 bác sĩ Khu A xác nhận Đức chủ trì ca cấp cứu liên tục từ 23:45 đến 01:05 — hoàn toàn ngoại phạm đúng phút 00:25.",
        "Loại trừ Nga (nghi phạm thế thân #2): Nga giấu chuyện mở kho phụ lúc 00:12 để lấy vỉ thuốc dạ dày gửi về cho mẹ, nhưng mực đỏ trên tay cô là mực bút bi nước ghi sổ trực; camera sảnh Khu A + phiếu thuốc xác nhận cô ở quầy thuốc Khu A suốt 00:18–01:00. Vụ mất lọ thuốc hạ huyết áp 3 ngày trước xảy ra đúng hôm cửa kho bị kẹt khóa phải gọi trực ban bảo vệ lên tra dầu sửa hộ!",
        "Loại trừ Vy (nghi phạm thế thân #3): Vy giấu việc nán lại chụp trộm danh mục đề tài tới 00:11, nhưng camera xác nhận cô ở phòng nghỉ Khu A suốt 00:16–01:00. Quan trọng hơn, lúc 00:05 Vy đã thấy ông Lâm tự tay cầm viên thuốc trợ tim đặt sẵn trên bàn định uống — nghĩa là thuốc bị tráo từ trước khi cô bước tới cửa.",
        "Bắt lỗi Kiên (chuỗi 4 chi tiết nhỏ giao nhau): (1) Kiên khai ngồi lì ở chốt tầng 1 từ 00:20–00:45 — mâu thuẫn cảm biến cửa cầu thang kỹ thuật tầng 2 mở lúc 00:23 / đóng 00:34, dấu gót giày bảo hộ trong ống gió, và lời Nga thấy anh bước xuống cầu thang kỹ thuật lúc 00:39 với vai áo phủ bụi trắng ('đi đuổi mèo'); (2) Chiều 15:30 anh bị bắt gặp đứng lâu cạnh bàn ông Lâm lúc vắng mặt + tay gạt báo cháy 00:35 dính vệt bụi vôi mờ; (3) Ngăn kéo hộp dụng cụ gần chốt bảo vệ có chiếc bút dạ cồn đỏ không đậy chặt nắp trong và mép khăn lau bồn rửa ố trắng đục lẫn vệt hồng nhạt; (4) Phiếu hủy hồ sơ B-047 5 năm trước mang chữ ký chính ông Lâm + hồ sơ tuyển dụng cho thấy Kiên mới xin vào trực Khu B đúng 6 tháng trước ngày có lệnh phá dỡ."
      ],
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm dấu vết & lối đột nhập",
          brief: "Bạn phụ trách kiểm tra hiện trường, đầu đọc thẻ, đường ống gió, cầu dao và khu vực trực bảo vệ.",
          secret: "Phòng lưu trữ khóa kín bằng thẻ từ chưa chắc hung thủ đã đi qua cửa chính — một vệt bụi trắng nhỏ trên vai áo nạn nhân có thể mở ra cả một đường hầm trên cao.",
          clues: {
            loc1: "Trên vai áo blouse nạn nhân và mặt trên tủ hồ sơ sắt sát tường có vương một lớp bụi vôi trắng mịn rơi lả tả từ trên xuống. Toàn bộ hộp đựng bệnh án bằng tôn trên kệ đều nguyên vẹn, không có vết móp hay tóc dính. Trên bàn có vỉ thuốc trợ tim đã bóc 1 viên và bình trà nguội.",
            loc2: "Ổ khóa thẻ từ cửa chính nguyên vẹn 100%, không hề có dấu cạy phá. Tuy nhiên trên tay gạt bằng nhựa của hộp cầu dao báo cháy ngoài hành lang (bị kéo lúc 00:35) bám một vệt bột vôi trắng rất mờ lẫn dầu bảo vệ.",
            loc3: "Áo blouse của bác sĩ Đức và đồ dùng cá nhân của Vy đều sạch sẽ, không dính bột vôi hay vết mực bút dạ cồn. Tủ kho thuốc tầng 2 có dấu sửa ổ khóa mới bằng dầu máy ở mặt trong chốt cửa. Trong thùng chứa máy hủy tài liệu chỉ có vài tờ biểu mẫu hành chính cũ vô thưởng vô phạt bị xé vội (như ai đó bật máy tạo cảm giác tranh chấp hồ sơ mật).",
            loc4: "Kiểm tra miệng lưới sắt đường ống thông gió nối từ cầu thang kỹ thuật (cạnh lối lên tầng bảo vệ) thông thẳng sang trần phòng lưu trữ: 2 con ốc vít đã lỏng toang kèm vết trượt tua-vít còn sáng bóng! Soi đèn sâu vào lòng ống bụi thấy hằn rõ dấu trườn dài và vết gót giày cao su mòn kiểu giày bảo hộ lao động. Góc ngăn kéo hộp dụng cụ chung gần chốt bảo vệ tầng 1 có một chiếc bút dạ cồn màu đỏ không đậy chặt nắp trong, để cạnh cuộn băng dính và vài tờ giấy ghi trực; mép khăn lau bồn rửa gần đó hơi ố màu trắng đục lẫn vệt hồng nhạt đã vò gấp.",
            loc5: "Trong tập sổ lưu kho cũ xếp ở góc phòng lưu trữ sót lại một tờ phiếu hủy hồ sơ đã ngả vàng cách đây 5 năm mang mã bệnh nhân B-047: có chính chữ ký của bác sĩ Lâm phê duyệt 'đã tiêu hủy bệnh án gốc, chuyển trạng thái mất tích' ngay sau dòng ghi chú mờ 'biến chứng sốc thuốc'. Phía bên cạnh có tờ xác nhận của Hội đồng khoa học duyệt bổ sung phiếu xuất thuốc thử nghiệm của BS Đức từ tuần trước."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân tích nguyên nhân tử vong, độc tố trong dạ dày, vỉ thuốc trợ tim và khung giờ ngừng tim.",
          secret: "Cảnh báo nghề nghiệp: Chiếc máy hủy tài liệu còn ấm và phòng khóa thẻ từ rất dễ dẫn hướng sang vụ bị đánh tranh chấp hồ sơ — hãy bám sát khám nghiệm trực tiếp trên tử thi và từng viên thuốc!",
          clues: {
            loc1: "Kết luận đảo ngược tình thế: Vén tóc kiểm tra toàn bộ hộp sọ và vùng chẩm sau gáy — hoàn toàn KHÔNG có khối tụ máu hay dấu vết va đập cứng! Môi nạn nhân tím tái đậm, đồng tử giãn rộng; xét nghiệm nhanh dịch dạ dày và máu dương tính nồng độ cực cao thuốc chẹn kênh canxi (hạ huyết áp liều chết gây trụy tim đột ngột). Dựa theo độ nguội tử thi, nạn nhân ngừng tim trong khoảng 00:22–00:27 (khoảng 10 phút TRƯỚC lúc chuông báo cháy réo lúc 00:35).",
            loc2: "Lớp mực bút dạ cồn màu đỏ viết nguệch ngoạc mã 'B-047' trên trán nạn nhân vẫn còn hắc nhẹ mùi dung môi mới bay hơi, chứng tỏ được viết sau khi nạn nhân đã ngã gục vì ngộ độc. Nét chữ viết run nghiêng kiểu tay không thuận.",
            loc3: "Dịch trong bình trà nguội hoàn toàn sạch, âm tính với thuốc an thần và độc chất. Nhưng tách kiểm tra 2 viên con nhộng còn lại trong vỉ thuốc trợ tim cá nhân của ông Lâm: mép vỏ nhộng có vết tách rời dán lại cực mảnh và ruột bị thay bằng bột trắng của thuốc hạ huyết áp liều cao! Tra sổ kho thuốc tầng 2 thấy cách đây 3 ngày bị thất lạc đúng 1 lọ thuốc hạ huyết áp liều mạnh.",
            loc4: "Quan sát vệt đỏ trên ngón tay phải điều dưỡng Nga: chỉ là mực bút bi nước dùng chấm sổ trực đã khô cứng, không khớp dung môi bút dạ cồn trên trán nạn nhân. Quan sát ngón tay Kiên dưới ánh đèn: dù đã rửa kỹ vẫn còn một lớp bụi vôi trắng cực mịn bám kẹt quanh khe da sát gốc móng tay.",
            loc5: "Trong balo thực tập sinh Vy có 1 vỉ thuốc ngủ loại nhẹ nhưng số lượng còn nguyên khớp đơn bác sĩ tuần trước, không hề trùng hoạt chất chẹn kênh canxi trong máu nạn nhân."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách khai thác mâu thuẫn lời khai, kiểm chứng ngoại phạm từng người vào phút 00:25 và đào sâu động cơ.",
          secret: "Đừng nhầm thái độ lạnh lùng, hay gắt gỏng của bác sĩ Đức hay sự lúng túng của Nga/Vy với tội giết người — hãy hỏi kỹ xem ai ở đúng vị trí lúc 00:20–00:40!",
          clues: {
            loc1: "Bác sĩ Đức trả lời đầy vẻ cao ngạo và tỏ ra bực bội khi bị nhắc tới vụ cãi nhau sáng nay, nhưng ông có ngoại phạm vững chắc: suốt từ 23:45 đến 01:05 ông chủ trì ca hội chẩn cấp cứu bệnh nhân nặng tại Khu A (3 bác sĩ và 2 điều dưỡng khác đều ký biên bản làm chứng liên tục).",
            loc2: "Điều dưỡng Nga khai: đúng lúc chuông báo cháy ngắt và đèn sáng lại khoảng 00:39, cô đứng ngay cửa kính cầu nối tầng 2 Khu A–B ngóng sang thì giật mình thấy Kiên bước vội xuống từ cửa cầu thang kỹ thuật Khu B, vai áo khoác vương bụi trắng mịn. Khi hỏi thì Kiên lúng túng bảo 'nghe tiếng động nên lên trần đuổi mèo hoang'.",
            loc3: "Nga thú nhận ban đầu có giấu chuyện mình mở kho phụ lúc 00:12 (chỉ để lấy vỉ thuốc đau dạ dày gửi về cho mẹ), đồng thời nhớ rõ vụ mất lọ thuốc hạ huyết áp 3 ngày trước xảy ra đúng hôm ổ khóa kho bị kẹt phải gọi bảo vệ trực ban lên tra dầu sửa hộ trong ca trưa vắng người. Cô có mặt bên quầy thuốc Khu A từ 00:18 tới 01:00.",
            loc4: "Thực tập sinh Vy ban đầu giấu chuyện nán lại chụp lén danh mục đề tài tới 00:11, nhưng xác nhận một chi tiết cực đắt giá lúc 00:05: khi cô ghé trả bệnh án, ông Lâm vừa tự tay lấy sẵn 1 viên từ vỉ thuốc trợ tim đặt cạnh cốc nước ấm chuẩn bị uống. Ngoài ra hồi 15:30 chiều nay Vy từng thấy Kiên đứng rất lâu cạnh bàn làm việc của ông Lâm khi ông đang họp vắng. Còn Kiên khai chắc nịch từ 00:20 đến 00:45 anh ngồi lì ở chốt bảo vệ tầng 1 nhìn màn hình không đi đâu cả!",
            loc5: "Rà soát hồ sơ nhân sự phòng hành chính hé lộ một bí mật bị giấu khi tuyển dụng: Kiên mới xin vào làm bảo vệ Khu B đúng 6 tháng trước (ngay tháng có thông báo giải tỏa tòa nhà) — và địa chỉ thường trú cũ trên bản sao hồ sơ trùng khớp người thân khai báo của bệnh nhân B-047 cách đây 5 năm."
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Nhật ký thẻ từ, cảm biến & camera",
          brief: "Bạn phụ trách đọc dữ liệu từ đồng hồ sức khỏe, đầu đọc thẻ từ, cảm biến áp suất ống gió và hệ thống camera.",
          secret: "Một căn phòng khóa thẻ từ kín mít luôn có câu trả lời nằm ở các cảm biến phụ mà hung thủ chẳng hề nghĩ tới!",
          clues: {
            loc1: "Đồng hồ sức khỏe trên cổ tay trái bác sĩ Lâm ghi nhận huyết áp/mạch tụt không phanh bắt đầu từ 00:18 và ngừng tim vĩnh viễn vào đúng 00:25 (chính xác 10 phút TRƯỚC lúc chuông báo cháy giả réo vang lúc 00:35).",
            loc2: "Nhật ký đầu đọc thẻ từ phòng lưu trữ (chạy pin dự phòng độc lập) khẳng định tuyệt đối: kể từ lượt ông Lâm quẹt thẻ vào lúc 23:40 cho tới lúc tổ trực phá cửa mở lúc 01:15 KHÔNG HỀ có thêm bất kỳ lượt quẹt thẻ nào — bác bỏ hoàn toàn việc hung thủ đi qua cửa chính!",
            loc3: "Dữ liệu cảm biến áp suất gió trong đường ống thông gió trần phòng lưu trữ ghi nhận bất thường cực rõ: nắp lưới gió bị tháo bật lệch áp lúc 00:26 (chỉ 1 phút sau khi ông Lâm ngừng tim!) và được đóng khép trở lại lúc 00:33.",
            loc4: "Nhật ký cảm biến cửa cầu thang kỹ thuật tầng 2 (nối từ khu vực gần chốt bảo vệ lên trần) ghi nhận đúng 2 mốc đóng mở bất thường: MỞ lúc 00:23 và ĐÓNG lúc 00:34 — vạch trần hoàn toàn lời khai 'ngồi lì chốt tầng 1 từ 00:20–00:45' của Kiên!",
            loc5: "Camera phòng hội chẩn Khu A xác nhận bác sĩ Đức có mặt liên tục từ 23:45 đến 01:05; camera sảnh Khu A xác nhận Vy ngồi ở phòng nghỉ từ 00:16–01:00 và Nga trực quầy thuốc từ 00:18–01:00. Ngoài ra điện thoại Kiên có 1 bản PDF sơ đồ kết cấu kỹ thuật tầng 2 Khu B lưu trong mục tải xuống tuần trước."
          }
        }
      }
    };
  }
};