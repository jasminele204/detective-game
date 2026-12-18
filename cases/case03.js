window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case03"] = {
  id: "case03",
  order: 3,
  menuTitle: "Vụ 03: Ca Trực 0 Giờ Khu B Bệnh Viện Cũ (Sắp phá dỡ)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #03 • BỆNH VIỆN TÂM THẦN CŨ — KHU B",
      title: "CA TRỰC 0 GIỜ TẠI KHU B SẮP GIẢI TỎA",
      intro: "Khu B bệnh viện tâm thần cũ mốc meo, chỉ còn vài bóng đèn huỳnh quang nhấp nháy chờ xe ủi phá dỡ vào sáng thứ Hai. Đúng 01:15 rạng sáng, bác sĩ trưởng khoa Trần Lâm (60 tuổi) được phát hiện ngồi cứng đờ, lưng dựa vào tủ hồ sơ sắt trong phòng lưu trữ tầng 2 khóa kín bằng thẻ từ. Trên trán ông bị ai đó dùng bút dạ đỏ viết nguệch ngoạc mã số 'B-047' — mã hồ sơ của một nữ bệnh nhân đã mất tích bí ẩn 5 năm trước. Cạnh bàn làm việc, chiếc máy hủy tài liệu vẫn còn âm ấm, bình trà nguội ngắt và vỉ thuốc trợ tim cá nhân đã bóc mất một viên.",
      timeline: [
        "23:40 — Bác sĩ Lâm quẹt thẻ từ vào phòng lưu trữ Khu B để dọn hồ sơ gốc trước ngày phá dỡ, mang theo bình trà nóng và vỉ thuốc trợ tim.",
        "00:05 — Bác sĩ thực tập Vy ghé cửa phòng lưu trữ trả chồng bệnh án, xác nhận ông Lâm vẫn hoàn toàn tỉnh táo.",
        "00:15 — Điều dưỡng Nga đi tuần hành lang tầng 2 Khu B rồi xuống tầng 1 trực quầy thuốc.",
        "00:35 — Chuông báo cháy giả Khu B đột ngột réo vang một hồi chói tai rồi toàn bộ đèn hành lang phụt tắt suốt 4 phút do ai đó gạt cầu dao.",
        "01:15 — Tổ trực không liên lạc được với ông Lâm, dùng thẻ dự phòng mở cửa phòng lưu trữ và phát hiện thi thể."
      ],
      suspects: [
        { id: "Duc", name: "Bác sĩ Đức (Phó khoa)", desc: "Người duy nhất ngoài nạn nhân giữ thẻ từ cấp quản trị mở được phòng lưu trữ. Mới cãi nhau kịch liệt với ông Lâm sáng nay vì bị soi phiếu xuất thuốc thử nghiệm bất thường." },
        { id: "Nga", name: "Điều dưỡng Nga (Trực ca đêm)", desc: "Giữ chìa khóa kho thuốc hướng thần và thuốc tim mạch tầng 2. Từng ký xác nhận hồ sơ xuất viện mờ ám của bệnh nhân B-047 cách đây 5 năm; đầu ngón tay phải có vệt mực đỏ." },
        { id: "Kien", name: "Kiên (Bảo vệ đêm)", desc: "Mới xin vào trực Khu B đúng 6 tháng trước khi có lệnh phá dỡ. Ít ai biết anh là anh ruột của nữ bệnh nhân B-047; chiều nay bị bắt gặp đứng rất lâu gần bàn làm việc của ông Lâm." },
        { id: "Vy", name: "Vy (Bác sĩ thực tập)", desc: "Người cuối cùng được xác nhận gặp nạn nhân lúc 00:05. Mới bị ông Lâm dọa đánh trượt chứng chỉ hành nghề vì lén chụp tài liệu mật của khoa." }
      ],
      methods: [
        { id: "Blunt", label: "Đánh lén sau gáy bằng vật cứng cạnh vuông rồi viết mã B-047 đổ tội" },
        { id: "Poison", label: "Tráo thuốc trợ tim thành bột hạ huyết áp liều chết rồi chui ống gió viết mã B-047" },
        { id: "TeaSedative", label: "Pha thuốc an thần cực mạnh vào bình trà gây suy hô hấp trong phòng kín" }
      ],
      motives: [
        { id: "Coverup", label: "Che giấu bê bối thử nghiệm thuốc trái phép gây chết bệnh nhân sắp bị tố cáo" },
        { id: "Revenge", label: "Trả thù cho em gái (mã B-047) chết oan do sốc thuốc bị giấu nhẹm hồ sơ 5 năm trước" },
        { id: "Career", label: "Ngăn bị đánh trượt chứng chỉ hành nghề hoặc bị truy cứu sai phạm ký sổ kho thuốc" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng lưu trữ, tủ sắt & quanh thi thể bác sĩ Lâm" },
        { id: "loc2", name: "2. Đầu đọc thẻ từ cửa chính, hành lang & cầu dao Khu B" },
        { id: "loc3", name: "3. Kho thuốc tầng 2 & phòng thay đồ nhân viên y tế" },
        { id: "loc4", name: "4. Chốt bảo vệ, cầu thang kỹ thuật & đường ống thông gió trần" },
        { id: "loc5", name: "5. Bàn làm việc, máy hủy tài liệu & sổ trực đêm" }
      ],
      lock1Title: "Tủ hồ sơ sắt niêm phong góc phòng lưu trữ (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ của nhóm (tránh nhầm với mã bệnh nhân 047 gây nhiễu):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "0040",
        solution: { suspect: "Duc", method: "Blunt", motive: "Coverup" },
        twistText: "Đèn hành lang Khu B bất ngờ chập tắt 3 giây trong tiếng rè lạnh sống lưng! Kỹ thuật viên trực tầng 1 báo vừa có người lén rút phích cắm ổ lưu dữ liệu camera hành lang — may mắn bộ nhớ đệm trên máy chủ chính vẫn giữ được toàn bộ nhật ký quẹt thẻ! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được tủ sắt (mã ${code1})! Bên trong có 2 xấp tài liệu rúng động: (1) Đơn kỷ luật nhắc nhở thực tập sinh Vy (chưa hề đình chỉ chứng chỉ); (2) Bản báo cáo thanh tra dày cộp của ông Lâm vạch trần <strong>bác sĩ Đức</strong> tự ý thử nghiệm thuốc hướng thần chưa cấp phép lên bệnh nhân khiến 2 người tử vong, dự định nộp Sở Y tế lúc 08:00 sáng nay! Dưới đáy tủ có <strong>ổ cứng ghi âm dự phòng khóa 4 số</strong> dán nhãn: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc nhịp tim BS Lâm ngừng đập."</em>`,
        lock2Title: "Ổ cứng ghi âm trong tủ sắt (HHMM)",
        lock2Prompt: "Tính đúng mốc giờ:phút (4 chữ số liền nhau, bắt đầu bằng 00...) lúc nạn nhân ngừng tim từ mốc chuông báo cháy 00:35 và kết quả pháp y:",
        lock2Unlocked: "Giải mã ổ cứng (00:40)! File thu âm tự động từ máy tính bàn lưu rõ lúc 00:38, giọng <strong>bác sĩ Đức</strong> gằn lên giữa tiếng còi báo cháy vừa ngắt: <em>'Ông nộp tập báo cáo đó lên Sở thì cả sự nghiệp tôi tan nát!'</em>, tiếp theo là tiếng ông Lâm quay lưng khóa tủ, một cú đập khô khốc vào sau gáy lúc 00:40, rồi tiếng máy hủy giấy chạy rào rào suốt hơn 10 phút!",
        fullTruth: "<strong>Bác sĩ Đức (Phó khoa)</strong> là hung thủ. Lo sợ bị ông Lâm nộp báo cáo thanh tra về vụ thử nghiệm thuốc trái phép gây chết người, lúc 00:35 Đức cố ý gạt cầu dao kích hoạt chuông báo cháy giả làm tắt đèn hành lang 4 phút nhằm che giấu bước đi. Lúc 00:37 hắn dùng thẻ quản trị lẻn vào phòng lưu trữ đôi co; đến <strong>00:40</strong> lợi dụng lúc ông Lâm quay lưng khóa tủ sắt, Đức cầm góc hộp hồ sơ bằng sắt nện một cú chí mạng vào vùng chẩm sau gáy gây chấn thương sọ kín (không chảy máu ngoài). Sau đó hắn chạy máy hủy tiêu hủy bản sao hồ sơ từ 00:42 đến 00:52, cố tình dùng tay trái viết mã 'B-047' bằng bút dạ đỏ lên trán nạn nhân để đổ tội cho bảo vệ Kiên, rồi quẹt thẻ rời phòng lúc 00:55.",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm dấu vết & lối đột nhập",
            brief: "Bạn phụ trách kiểm tra vết cạy phá, hung khí khả nghi, ống thông gió và dấu tích trên đồ dùng nhân viên.",
            secret: "Năm ngoái bác sĩ Đức từng giúp người nhà bạn nhập viện cấp cứu rất tận tình — hãy giữ đầu óc lạnh lùng trước các bằng chứng vật lý!",
            clues: {
              loc1: "Trên kệ sắt sát lưng nạn nhân có một chiếc hộp đựng bệnh án bằng tôn dày góc vuông vừa bị móp nhẹ bất thường, kẽ gờ kim loại dính 2 sợi tóc bạc ngắn của ông Lâm. Dán mặt dưới ngăn kéo bàn trực là nhãn nhỏ: '2 số đầu tủ sắt Khu B là mã dãy phòng lưu trữ cũ: " + p12 + "' (khác mã 047).",
              loc2: "Ổ khóa thẻ từ cửa chính không có dấu cạy phá. Nhưng bảng điều khiển cầu dao hành lang (bị gạt lúc 00:35) không dính bụi đất mà vướng một sợi chỉ trắng mảnh kiểu gấu áo blouse bác sĩ.",
              loc3: "Trong giỏ đồ thay của phòng bác sĩ trực có chiếc áo blouse trắng cỡ L (thêu tên BS Đức ở túi ngực) dính một vệt mực bút dạ màu đỏ tươi rất mới ở mép cổ tay áo trái! Còn vết mực đỏ trên tay điều dưỡng Nga là mực bút bi đỏ loại dùng chấm sổ trực.",
              loc4: "Kiểm tra đường ống thông gió nối từ trần chốt bảo vệ sang phòng lưu trữ: lớp lưới sắt bám đầy rỉ sét và mạng nhện dày nguyên vẹn, lớp bụi bên trong ống phẳng lì — tuyệt đối KHÔNG có ai chui qua đường trần!",
              loc5: "Thùng chứa máy hủy tài liệu đầy ắp giấy vụn còn ấm; ghép thử 3 mảnh sót lại đọc được dòng chữ: '...thử nghiệm liều vượt ngưỡng chưa cấp phép... báo cáo Sở Y tế...'"
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (chấn thương sọ kín, tráo thuốc hay đầu độc trà) và tính chính xác giờ chết.",
            secret: "Vết thương dưới lớp tóc dày vùng gáy cực dễ bỏ sót khi khám sơ bộ — nếu bạn chỉ nhìn vỉ thuốc trợ tim và tách trà trên bàn, cả đội sẽ sập bẫy!",
            clues: {
              loc1: "Phát hiện chấn động: Vén lớp tóc dày vùng chẩm (sau gáy) phát hiện khối tụ máu sâu dưới da đầu kèm vỡ xương sọ kín do bị đánh bất ngờ từ phía sau bằng vật cứng cạnh vuông (không rách da nên không bắn máu ra ngoài)! Dựa vào độ nguội tử thi và phản ứng cơ, nạn nhân đã ngừng tim SAU lúc chuông báo cháy réo (00:35) đúng 5 phút!",
              loc2: "Nét mực bút dạ đỏ viết mã 'B-047' trên trán nạn nhân được vẽ SAU KHI ông Lâm đã tắt thở, nét chữ cố tình viết run bằng tay trái để che giấu chữ viết thật.",
              loc3: "Xét nghiệm nhanh toàn bộ vỉ thuốc trợ tim trên bàn và dịch trong bình trà: 100% nguyên chất, KHÔNG có bột hạ huyết áp hay thuốc an thần pha trộn! Mặt trong cánh tủ thuốc tầng 2 dán mẩu giấy cũ ghi: 'Chữ số thứ 3 tủ sắt Khu B là " + p3 + "'.",
              loc4: "Mẫu máu nhanh của nạn nhân hoàn toàn âm tính với độc tố và thuốc ngủ; không có dấu hiệu tụt huyết áp do sốc thuốc.",
              loc5: "Trên các ngón tay của bảo vệ Kiên chỉ dính dầu máy đèn pin cũ, hoàn toàn không có vệt mực bút dạ đỏ hay bụi vôi trần."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách khai thác mâu thuẫn lời khai, kiểm chứng ngoại phạm từng phút và động cơ giấu kín của 4 nghi phạm.",
            secret: "Thanh tra Sở Y tế mật báo với bạn rằng bệnh viện đang bưng bít một sai phạm lớn ở Khu B — đừng để màn kịch 'bóng ma B-047' dẫn mũi!",
            clues: {
              loc1: "Thực tập sinh Vy bật khóc thừa nhận có lén chụp lại bệnh án cũ lúc 00:05 để làm luận văn, nhưng cô rời Khu B ngay lúc 00:08. Điều dưỡng Nga và 2 y tá Khu A xác nhận Vy ngồi trực hồ sơ ở phòng nghỉ Khu A suốt từ 00:15 đến 01:05.",
              loc2: "Điều dưỡng Nga khai lúc 00:56 cô trông thấy bác sĩ Đức từ hành lang Khu B đi sang Khu A rất vội, tay trái giấu sau vạt áo blouse. Đức chống chế rằng mình chỉ xuống kiểm tra vì nghe chuông báo cháy — nhưng chuông đã tắt từ tận 00:35!",
              loc3: "Khi nhắc đến bệnh nhân B-047 mất tích 5 năm trước, bảo vệ Kiên không hề né tránh mà nói thẳng: 'Đúng là em gái tôi, nhưng hồi đó người trực tiếp kê đơn thử nghiệm cho nó chính là bác sĩ Đức, còn ông Lâm hứa sáng nay sẽ giao bản sao hồ sơ thật cho tôi!'",
              loc4: "Bác bảo vệ ca ngày từng nghe ông Lâm nhắc: 'Chữ số cuối mật mã tủ sắt là số tầng cũ của phòng lưu trữ hồi mới xây — tầng " + p4 + "'. Ngoài ra 2 nhân viên xe cấp cứu xác nhận bảo vệ Kiên đứng ký biên bản bàn giao ca và hút thuốc ở cổng chính liên tục từ 00:30 đến 00:52!",
              loc5: "Nữ y tá trực quầy xác nhận lúc 16:00 chiều nay nghe bác sĩ Đức quát tháo trong phòng ông Lâm về việc 'đốt ngay tập báo cáo thử nghiệm thuốc trước khi Khu B bị san phẳng'."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Nhật ký thẻ từ, điện năng & camera",
            brief: "Bạn phụ trách trích xuất log cửa thẻ từ, biểu đồ tiêu thụ điện và xác minh ngoại phạm bằng dữ liệu số.",
            secret: "Tối nay hộp thư cơ quan bạn nhận được một email nặc danh đe dọa 'đừng đụng vào máy chủ Khu B' — chắc chắn hung thủ rất sợ dữ liệu điện tử của bạn!",
            clues: {
              loc1: "Đồng hồ đo sức khỏe trên tay bác sĩ Lâm ghi nhận cú sốc mạch đột ngột lúc 00:40:08 rồi mất nhịp tim vĩnh viễn vào đúng 00:40 (sau lúc chuông báo cháy 00:35 đúng 5 phút).",
              loc2: "Nhật ký cửa thẻ từ phòng lưu trữ vạch trần tất cả: ngoài lượt ông Lâm vào lúc 23:40, có đúng 2 lượt quẹt bằng MÃ THẺ QUẢN TRỊ CẤP CAO (chỉ ông Lâm và bác sĩ Đức sở hữu): mở cửa vào lúc 00:37 (đúng lúc đèn hành lang tắt) và quẹt rời phòng lúc 00:55!",
              loc3: "Biểu đồ tải điện nhánh Khu B ghi nhận chiếc máy hủy tài liệu công suất lớn trong phòng lưu trữ chạy liên tục từ 00:42 đến 00:52 — ngay sau thời điểm ông Lâm tử vong!",
              loc4: "Camera cổng chính xác nhận bảo vệ Kiên đứng nói chuyện với tài xế xe cấp cứu từ 00:30 đến 00:52; camera sảnh Khu A xác nhận điều dưỡng Nga và thực tập sinh Vy đều có mặt tại Khu A suốt khung 00:20–01:05.",
              loc5: "Tệp ghi chú mã hóa trên máy ông Lâm nêu công thức mở tủ sắt: '2 số dãy phòng lưu trữ cũ + số dán cánh tủ thuốc + số tầng cũ hồi mới xây'."
            }
          }
        }
      };
    }

    // NHÁNH B: KIÊN (BẢO VỆ ĐÊM) — TRÁO THUỐC TRỢ TIM + CHUI ỐNG GIÓ TRẦN
    return {
      ...base,
      code1,
      code2: "0025",
      solution: { suspect: "Kien", method: "Poison", motive: "Revenge" },
      twistText: "Một mảng vữa trần cũ bất ngờ bong rơi lả tả ngay trước cửa phòng lưu trữ! Soi đèn lên miệng lưới gió trên trần, cả đội rùng mình thấy 2 con ốc vít mới tinh vừa bị rơi xuống kẽ tủ — chứng tỏ căn phòng khóa thẻ từ kín mít này thực ra có một lối đi trên không! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được tủ sắt (mã ${code1})! Bên trong có 2 tập hồ sơ gây sốc: (1) Báo cáo tài chính cho thấy phiếu xuất thuốc bất thường của bác sĩ Đức thực ra đã được Hội đồng khoa học duyệt bổ sung tuần trước; (2) Bệnh án mật bị giấu nhẹm 5 năm trước mang mã <strong>B-047</strong> — có chính chữ ký của <strong>bác sĩ Lâm</strong> ra lệnh tiêu hủy hồ sơ em gái bảo vệ <strong>Kiên</strong> sau ca sốc thuốc chết người và bịa chuyện 'bệnh nhân trốn viện mất tích'! Kèm theo là <strong>ổ cứng ghi âm dự phòng khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc bác sĩ Lâm gục chết."</em>`,
      lock2Title: "Ổ cứng ghi âm trong tủ sắt (HHMM)",
      lock2Prompt: "Tính đúng mốc giờ:phút (4 chữ số liền nhau, bắt đầu bằng 00...) lúc nạn nhân ngừng tim từ mốc chuông báo cháy 00:35 và kết quả pháp y:",
      lock2Unlocked: "Giải mã ổ cứng (00:25)! Từ 00:22 vang lên tiếng thở dốc nặng nhọc và tiếng ly trà rơi vỡ của ông Lâm khi thuốc độc ngấm vào tim, rồi im bặt lúc 00:25. Một phút sau có tiếng khung lưới sắt trên trần bật cọt kẹt, tiếng giày đáp nhẹ xuống sàn và giọng khàn đặc của <strong>Kiên</strong> thì thầm lạnh sống lưng: <em>'5 năm trước ông chôn tên em tôi vào tủ sắt... sáng mai tòa nhà này sập, tôi viết số của nó lên trán ông để không ai quên được!'</em>",
      fullTruth: "<strong>Kiên (Bảo vệ đêm)</strong> là hung thủ. Năm năm trước, em gái ruột anh (bệnh nhân B-047) chết oan vì sốc thuốc nhưng bị bác sĩ Lâm ký lệnh giấu nhẹm hồ sơ thành 'bệnh nhân mất tích'. Biết Khu B sắp bị đập bỏ để xóa dấu vết vĩnh viễn, Kiên xin vào làm bảo vệ suốt 6 tháng để nắm sơ đồ ống thông gió. Chiều nay lợi dụng lúc ông Lâm đi họp, anh lén đánh tráo viên con nhộng trợ tim trên bàn làm việc bằng bột thuốc hạ huyết áp liều chết lấy trộm từ kho thuốc sơ hở. Đêm trực, ông Lâm uống viên thuốc lúc 00:08 và gục chết vì trụy tim mạch lúc <strong>00:25</strong> trong phòng khóa thẻ từ. Kiên lập tức bò qua đường ống thông gió trần từ phòng kỹ thuật sang phòng lưu trữ lúc 00:26, viết mã 'B-047' lên trán nạn nhân, chạy máy hủy vài trang giấy nháp để đánh lạc hướng sang bác sĩ Đức rồi bò ra ngoài gạt cầu dao báo cháy lúc 00:35 tạo hỗn loạn.",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm dấu vết & lối đột nhập",
          brief: "Bạn phụ trách kiểm tra hiện trường, ống thông gió, tủ đồ nhân viên và dấu tích để lại trong phòng khóa thẻ từ.",
          secret: "Bạn từng nghe đồn bệnh viện này hay chèn ép cấp dưới và rất nghi giới bác sĩ che giấu cho nhau — hãy cẩn thận đừng bỏ qua dấu vết kỹ thuật trên trần nhà!",
          clues: {
            loc1: "Trên vai áo và nền gạch ngay dưới miệng thông gió sát tủ sắt có vương một lớp bụi vôi trắng mịn rơi từ phía trên xuống! Toàn bộ hộp hồ sơ sắt trên kệ nguyên vẹn, không có vết móp hay tóc dính. Mặt dưới ngăn kéo bàn trực dán nhãn: '2 số đầu tủ sắt Khu B là mã dãy phòng lưu trữ cũ: " + p12 + "' (khác mã 047).",
            loc2: "Ổ khóa thẻ từ cửa chính nguyên vẹn không hề bị cạy. Nhưng kiểm tra bảng cầu dao báo cháy bị gạt lúc 00:35, trên tay gạt bằng nhựa in rõ một vệt bột vôi trắng mịn dính dầu bảo vệ.",
            loc3: "Áo blouse của bác sĩ Đức và đồ dùng của thực tập sinh Vy đều sạch sẽ, không dính mực bút dạ đỏ hay bụi vôi trắng. Riêng vết mực đỏ trên tay điều dưỡng Nga chỉ là mực bút bi đỏ dùng ghi sổ trực.",
            loc4: "Rùng mình: Lưới sắt đường ống thông gió nối từ cầu thang kỹ thuật sát chốt bảo vệ vào thẳng trần phòng lưu trữ có 4 con ốc vít vừa bị vặn lỏng bằng tua-vít! Soi đèn sâu vào lòng ống thấy rõ dấu đế giày đinh bảo vệ cỡ 42 in hằn trên lớp bụi dày!",
            loc5: "Trong máy hủy tài liệu chỉ có vài tờ biểu mẫu hành chính cũ vô thưởng vô phạt bị xé vội (như ai đó cố tình bật máy tạo hiện trường giả). Trên bàn nạn nhân có vỉ thuốc trợ tim cá nhân đã bóc 1 viên."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (chấn thương, tráo thuốc hay đầu độc trà) và tính chính xác giờ chết.",
          secret: "CẢNH BÁO: Phòng lưu trữ khóa thẻ từ rất dễ khiến mọi người nghi ngờ chủ thẻ quản trị là bác sĩ Đức — hãy kiểm tra thật kỹ độc tố trong dạ dày và vỉ thuốc!",
          clues: {
            loc1: "Kết luận lật ngược tình thế: Vén tóc kiểm tra toàn bộ hộp sọ và sau gáy nạn nhân — HOÀN TOÀN KHÔNG có chấn thương hay vết đánh nào! Môi tím tái đậm, đồng tử giãn rộng và dịch dạ dày chứa nồng độ cực cao thuốc chẹn kênh canxi gây tụt huyết áp trụy tim đột ngột! Dựa vào độ nguội tử thi, nạn nhân đã ngừng tim TRƯỚC lúc chuông báo cháy réo (00:35) đúng 10 phút!",
            loc2: "Nước trong bình trà hoàn toàn sạch, không pha thuốc an thần. Nhưng bóc kiểm tra 2 viên con nhộng còn lại trong vỉ thuốc trợ tim cá nhân của ông Lâm: vỏ nhộng có vết tách dán lại siêu mảnh và ruột bị tráo bằng bột thuốc hạ huyết áp liều chết người!",
            loc3: "Sổ kiểm kho thuốc tầng 2 cho thấy cách đây 3 ngày bị thất lạc đúng 1 lọ thuốc hạ huyết áp liều cao vào ca trực mà cửa kho bị kẹt khóa phải gọi bảo vệ lên sửa! Mặt trong cánh tủ thuốc dán tờ nhắc: 'Chữ số thứ 3 tủ sắt Khu B là " + p3 + "'.",
            loc4: "Khám nhanh bàn tay và ống tay áo bảo vệ Kiên: rãnh móng tay dính bụi vôi trắng lẫn một chấm mực bút dạ màu đỏ tươi khó rửa sạch ở đầu ngón cái!",
            loc5: "Lớp mực đỏ viết mã 'B-047' trên trán nạn nhân vẫn còn hơi ẩm dung môi, chứng tỏ được viết sau khi nạn nhân đã ngã gục vì thuốc độc."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách khai thác mâu thuẫn lời khai, nhân thân bí mật và chứng cứ ngoại phạm của 4 nghi phạm.",
          secret: "Bác sĩ Đức trả lời rất cao ngạo và hay giấu chuyện nội bộ khoa — đừng nhầm thái độ khó ưa với tội giết người!",
          clues: {
            loc1: "Bác sĩ Đức có chứng cứ ngoại phạm cực kỳ vững chắc: từ 23:45 đến 01:05 ông chủ trì ca hội chẩn cấp cứu bệnh nhân nặng tại Khu A có 3 bác sĩ và 2 điều dưỡng khác ký biên bản làm chứng xuyên suốt!",
            loc2: "Điều dưỡng Nga kể lúc 00:39 (ngay khi đèn hành lang vừa sáng lại) cô giật mình thấy bảo vệ Kiên bước từ cầu thang kỹ thuật xuống, vai áo phủ bụi trắng xóa; Kiên lúng túng bảo mình 'lên trần đuổi mèo hoang'.",
            loc3: "Thực tập sinh Vy xác nhận lúc 00:05 khi ghé trả bệnh án, cô thấy ông Lâm vừa lấy 1 viên từ vỉ thuốc trợ tim chuẩn bị uống. Ngoài ra chiều nay lúc 15:30 cô từng thấy Kiên đứng rất lâu ngay cạnh bàn làm việc của ông Lâm khi ông đi họp (nơi để vỉ thuốc).",
            loc4: "Bác bảo vệ ca ngày từng nghe ông Lâm dặn: 'Chữ số cuối mật mã tủ sắt là số tầng cũ của phòng lưu trữ hồi mới xây — tầng " + p4 + "'. Điều tra nhân thân lộ rõ Kiên mới xin vào trực Khu B đúng 6 tháng trước — ngay khi có thông báo Khu B sắp bị phá dỡ!",
            loc5: "Khi bị hỏi về mã 'B-047' viết trên trán nạn nhân, ánh mắt Kiên lạnh băng không chút sợ hãi: 'Nó là em gái tôi. Năm năm trước bác sĩ Lâm ký giấy nói nó bỏ trốn... nhưng nó chưa bao giờ rời khỏi dãy nhà mục nát này!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Nhật ký thẻ từ, cảm biến & camera",
          brief: "Bạn phụ trách kiểm tra log cửa thẻ từ, cảm biến đường ống kỹ thuật và lịch sử thiết bị.",
          secret: "Tuần trước hệ thống cảm biến áp suất trần Khu B từng báo lỗi nhưng bạn tưởng chuột chạy nên bỏ qua — hãy trích xuất ngay dữ liệu đêm nay để sửa sai!",
          clues: {
            loc1: "Đồng hồ đo sức khỏe trên tay bác sĩ Lâm ghi nhận huyết áp tụt không phanh từ 00:18 và tim ngừng đập vĩnh viễn vào đúng 00:25 (trước lúc chuông báo cháy 00:35 đúng 10 phút).",
            loc2: "Nhật ký đầu đọc thẻ từ cửa chính phòng lưu trữ khẳng định tuyệt đối: từ lúc ông Lâm quẹt vào 23:40 cho tới khi phá cửa lúc 01:15 KHÔNG HỀ có thêm bất kỳ lượt quẹt thẻ nào (bác bỏ hoàn toàn giả thuyết kẻ giết người đi qua cửa chính)!",
            loc3: "Cảm biến áp suất gió trong đường ống trần nối chốt bảo vệ và phòng lưu trữ ghi nhận nắp lưới gió bị tháo bật lúc 00:26 (ngay sau khi nạn nhân ngừng tim 1 phút) và đóng lại lúc 00:33!",
            loc4: "Camera Khu A xác nhận bác sĩ Đức ở phòng hội chẩn từ 23:45–01:05, còn Nga và Vy đều nằm trong vùng phủ sóng camera Khu A suốt khung 00:18–01:00. Điện thoại Kiên lưu bản vẽ sơ đồ ống gió Khu B tải từ phòng kỹ thuật tuần trước.",
            loc5: "Tệp ghi chú mã hóa trên máy ông Lâm nêu công thức mở tủ sắt: '2 số dãy phòng lưu trữ cũ + số dán cánh tủ thuốc + số tầng cũ hồi mới xây'."
          }
        }
      }
    };
  }
};
