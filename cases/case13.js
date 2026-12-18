window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case13"] = {
  id: "case13",
  order: 13,
  menuTitle: "Vụ 13: Xưởng Đồng Hồ Cổ Trong Ngõ Hẹp (50 quả lắc)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #13 • XƯỞNG ĐỒNG HỒ CỔ NGÕ HẸP PHỐ CŨ",
      title: "XƯỞNG ĐỒNG HỒ CỔ & TIẾNG CHUÔNG 22 GIỜ",
      intro: "Ẩn sâu cuối con ngõ nhỏ lát gạch rêu phong, xưởng sửa đồng hồ cổ của nghệ nhân Trần Khải (68 tuổi) đêm nào cũng vang lên tiếng tích tắc lệch nhịp rợn người từ hơn 50 chiếc đồng hồ quả lắc treo kín tường. Đúng 22:30, thấy đèn bàn vẫn sáng nhưng gọi mãi không ai mở cánh cửa gỗ chốt chặt bên trong, con gái nuôi dùng chìa khóa phụ mở cửa sau xông vào thì chết lặng: ông Khải gục cứng đờ trên bàn gỗ gụ, mắt phải vẫn kẹp kính lúp thợ đồng hồ, tay nắm chặt chiếc chìa lên cót bằng đồng. Ngay cạnh má ông là bát thủy tinh đựng dung môi tẩy dầu đồng hồ mở nắp nồng hắc và tách trà ô long uống dở nửa chừng; phía sau lưng, quả lắc chiếc đồng hồ tủ đứng Pháp thế kỷ 18 trị giá 10 tỷ bị kẹt lệch sang một bên đứng im lìm.",
      timeline: [
        "20:00 — Ông Khải mở xưởng làm ca đêm ráp bộ máy chiếc đồng hồ quả lắc Pháp 10 tỷ; cả 4 người (Phát, Huyền, Ông Lợi, Trí) đều xuất hiện quanh con ngõ trong buổi tối.",
        "20:30 — Chủ tiệm đồ cổ đối thủ là ông Lợi sang hỏi mua chiếc đồng hồ Pháp nhưng bị ông Khải từ chối phũ phàng; hai người to tiếng dữ dội rồi ông Lợi bỏ về lúc 20:55.",
        "21:15 — Cháu ruột Trí (thợ kim hoàn cách đó 200m) mang bình giữ nhiệt đựng trà ô long rang nóng sang đặt cạnh bàn làm việc của ông Khải rồi rời đi lúc 21:22.",
        "21:30 — Ông Khải cài chốt gỗ cửa chính phía trước để tập trung ráp bánh răng, dặn không ai làm phiền trước 22:30 (ông có thói quen cố hữu luôn rót tách trà đầu tiên lúc 21:45 sau khi lắp xong trục chính).",
        "22:00 — Hơn 50 chiếc đồng hồ quả lắc trong xưởng đồng loạt đổ chuông báo 10 giờ đêm vang rền suốt gần 1 phút, át sạch mọi âm thanh trong con ngõ.",
        "22:30 — Gọi cửa chính không ai mở, Huyền dùng chìa khóa phụ cửa sau mở vào và phát hiện ông Khải đã tử vong."
      ],
      suspects: [
        { id: "Phat", name: "Phát (Học trò trưởng 12 năm)", desc: "Tận tụy 12 năm nhưng mới bị ông Khải mắng thậm tệ và tuyên bố không truyền xưởng mà định bán bộ sưu tập cho bảo tàng. Rất am hiểu mọi loại dung môi tẩy dầu đồng hồ và cơ chế quả tạ đồng." },
        { id: "Huyen", name: "Huyền (Con gái nuôi kiêm quản lý sổ sách)", desc: "Người duy nhất ngoài ông Khải giữ chìa khóa phụ cửa sau mở thẳng vào xưởng. Bị nghi ngờ lén đánh tráo 3 chiếc đồng hồ cổ thật trong kho lấy tiền trả nợ cờ bạc cho bạn trai." },
        { id: "Loi", name: "Ông Lợi (Chủ tiệm đồ cổ đối thủ)", desc: "Từng bị ông Khải tố bán đồ giả 15 năm trước khiến tiệm suýt phá sản; vừa cãi nhau kịch liệt lúc 20:30 đòi mua chiếc đồng hồ Pháp 10 tỷ. Trong túi áo có chiếc khăn mùi xoa dính dầu máy." },
        { id: "Tri", name: "Trí (Cháu ruột — thợ kim hoàn)", desc: "Ngập đầu trong nợ tiền ảo và nhiều lần nài nỉ ông Khải bán căn nhà cổ chia tài sản. Là người mang bình trà ô long sang lúc 21:15 và thường xuyên sử dụng muối Kali Xyanua (KCN) trong nghề xi mạ vàng!" }
      ],
      methods: [
        { id: "CyanideTea", label: "Pha muối Kali Xyanua (KCN) nghề kim hoàn vào bình trà ô long gây ngộ độc tế bào cấp tính" },
        { id: "SolventRag", label: "Mở cửa sau đúng lúc 50 đồng hồ đổ chuông 22:00, ép khăn tẩm dung môi tẩy dầu gây ngừng tim" },
        { id: "BrassBlunt", label: "Đánh vào sau gáy bằng quả tạ đồng hồ rồi dựng hiện trường đột quỵ trên bàn làm việc" }
      ],
      motives: [
        { id: "CryptoWill", label: "Chiếm quyền thừa kế căn nhà cổ và xưởng đồng hồ để trả món nợ tiền ảo sắp vỡ" },
        { id: "FakeClocks", label: "Bịt miệng trước khi bị nộp đơn tố cáo việc đánh tráo 3 chiếc đồng hồ cổ thật trị giá 6 tỷ" },
        { id: "OldGrudge", label: "Trả thù mối hận bị tố bán đồ giả 15 năm trước hoặc oán hận bị tước quyền kế thừa xưởng nghề" }
      ],
      locations: [
        { id: "loc1", name: "1. Bàn làm việc gỗ gụ, tách trà ô long, bát dung môi & thi thể" },
        { id: "loc2", name: "2. Cửa chính chốt trong, cửa sau ngõ hẹp & chiếc đồng hồ tủ 10 tỷ" },
        { id: "loc3", name: "3. Kệ hóa chất tẩy dầu của Phát & gác sổ sách của Huyền" },
        { id: "loc4", name: "4. Tiệm kim hoàn của Trí & quán trà đầu ngõ" },
        { id: "loc5", name: "5. Tủ trưng bày đồ cổ, sọt rác xưởng & bàn tiếp khách" }
      ],
      lock1Title: "Ngăn bí mật khóa số sau mặt đồng hồ tủ đứng 10 tỷ (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ các điều tra viên (tránh nhầm với 50 đồng hồ hay thế kỷ 18):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2150",
        solution: { suspect: "Tri", method: "CyanideTea", motive: "CryptoWill" },
        twistText: "Một chiếc đồng hồ cúc cu cũ bỗng bật cửa kêu rè lạnh sống lưng! Khi soi kỹ bình giữ nhiệt đựng trà ô long đặt cạnh bàn làm việc, kỹ thuật viên phát hiện ở kẽ gioăng cao su nắp bình còn dính vài tinh thể muối trắng li ti chưa tan hết tỏa mùi hạnh nhân đắng thoang thoảng! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được ngăn bí mật (mã ${code1})! Bên trong có 2 văn bản gây bất ngờ lớn: (1) Giấy biên nhận chứng minh 3 chiếc đồng hồ Huyền mang đi thực ra là theo lệnh ông Khải đem đi bảo dưỡng định kỳ (cô hoàn toàn không đánh tráo!); (2) Bản dự thảo di chúc mới ký nháy sáng nay của ông Khải tuyên bố GẠCH TÊN cháu ruột <strong>Trí</strong> khỏi quyền thừa kế căn nhà cổ vì phát hiện Trí làm giả chữ ký ông đi vay 4 tỷ chơi tiền ảo — hẹn sáng mai ra công chứng! Dưới đáy ngăn có <strong>máy ghi âm cổ giấu trong hộp nhạc khóa 4 số</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Khải ngừng tim."</em>`,
        lock2Title: "Máy ghi âm trong hộp nhạc ngăn bí mật (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa trên mốc 50 đồng hồ đổ chuông (22:00) và kết quả pháp y:",
        lock2Unlocked: "Giải mã bản ghi âm (21:50)! Trong căn xưởng tĩnh lặng chỉ có tiếng tích tắc đều đều, lúc 21:46 vang lên tiếng ông Khải rót trà từ bình giữ nhiệt, tiếng nhấp một ngụm dài rồi đột ngột ho sặc, giọng ông nghẹn đặc kinh hoàng: <em>'Trà... sao có vị đắng chát kỳ lạ... ngực thắt chặt không thở được... thằng Trí... mày bỏ thuốc xi mạ...'</em>, tiếng ông giãy mạnh va lưng làm kẹt lệch quả lắc đồng hồ tủ phía sau rồi gục xuống bàn im bặt lúc 21:50!",
        fullTruth: "<strong>Trí (Cháu ruột — thợ kim hoàn)</strong> là hung thủ. Ngập nợ tiền ảo 4 tỷ và phát hiện ông Khải định gạch tên mình khỏi bản di chúc mới vào sáng mai (trong khi di chúc cũ vẫn để Trí thừa kế toàn bộ căn nhà cổ!), Trí lợi dụng hóa chất sẵn có trong tiệm kim hoàn. Hắn lấy nửa thìa muối <strong>Kali Xyanua ($KCN$)</strong> chuyên dùng xi mạ vàng pha sẵn vào bình giữ nhiệt trà ô long rang nồng (mùi trà rang đậm kết hợp mùi dung môi trên bàn che hoàn toàn mùi hạnh nhân nhẹ!) rồi mang sang đặt cạnh bàn ông Khải lúc 21:15. Đúng thói quen cố hữu lúc 21:46, sau khi đã chốt kín cửa xưởng từ 21:30, ông Khải tự rót uống một ngụm trà đầy — chất độc Xyanua lập tức chặn đứng chuỗi hô hấp tế bào, khiến ông giãy va lệch quả lắc đồng hồ phía sau rồi gục chết lúc <strong>21:50</strong> trong căn phòng hoàn toàn kín không một kẻ lạ nào bước vào!",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm xưởng đồng hồ & dấu vết cửa khóa",
            brief: "Bạn phụ trách kiểm tra cửa trước, cửa sau, quả lắc đồng hồ tủ và tang vật hóa chất trong ngõ.",
            secret: "Huyền là người giữ chìa khóa cửa sau còn bát dung môi mở nắp nằm ngay sát mặt nạn nhân — hãy soi kỹ ổ khóa cửa sau và bình trà trước khi kết luận!",
            clues: {
              loc1: "Bát thủy tinh đựng dung môi tẩy dầu đặt cách mặt nạn nhân hơn 25cm, mặt chất lỏng phẳng lặng, xung quanh không hề có khăn tẩm hóa chất nào! Trái lại, tách trà ô long vừa rót uống dở gần nửa vẫn còn hơi ấm nhẹ, mùi trà rang rất nồng. Khắc chìm dưới chân đế đồng hồ tủ đứng: '2 số đầu ngăn bí mật là 2 số cuối năm ông Khải mở xưởng đồng hồ này: " + p12 + "' (tránh nhầm 50 hay 18).",
              loc2: "Chi tiết khóa kín hiện trường: Cả chốt gỗ cửa chính lẫn ổ khóa đồng cửa sau đều phủ lớp mạng nhện mảnh giăng ở mép khung trên — chứng tỏ KHÔNG HỀ có ai mở cửa sau bước vào xưởng cho tới tận 22:30 khi Huyền phá vào! Mặt số chiếc đồng hồ tủ đứng phía sau nạn nhân bị kẹt kim dừng chết đúng 21:50 do lưng ông va mạnh lúc ngã gục!",
              loc3: "Toàn bộ chai dung môi tẩy dầu Trichloroethylene trên kệ của Phát còn nguyên mức vạch đánh dấu từ sáng, không hề bị lấy dùng thêm tối nay.",
              loc4: "Khám nhanh tủ hóa chất tại tiệm kim hoàn của Trí cách đó 200m: lọ muối Kali Xyanua (KCN) dùng mạ vàng vừa bị mở nắp mới tinh (dấu vân tay Trí còn hằn lớp bột trắng) và hụt đi khoảng 3 gram so với sổ kiểm kho sáng nay! Trên bồn rửa tiệm có vỏ túi trà ô long rang đậm loại đắt tiền.",
              loc5: "Dưới gầm bàn tiếp khách có một tờ giấy nhắc nợ 4 tỷ đồng đứng tên Trí bị ông Khải gạch bút đỏ với dòng chữ: 'Sáng mai ra phòng công chứng hủy di chúc cũ!'"
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt ngộ độc Xyanua, ngạt dung môi tẩy dầu hay đánh sau gáy và tính chính xác giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Bát dung môi tẩy dầu nồng hắc trên bàn cực dễ che mùi hạnh nhân đắng của Xyanua — hãy kiểm tra màu sắc vết hoen tử thi và niêm mạc vùng mũi miệng!",
            clues: {
              loc1: "Kết luận đanh thép: Toàn bộ vết hoen tử thi và móng tay nạn nhân có màu ĐỎ HỒNG RỰC bất thường (dấu hiệu kinh điển của NGỘ ĐỘC XYANUA — tế bào không hấp thụ được oxy nên máu tĩnh mạch vẫn đỏ tươi!), hoàn toàn KHÔNG có vết bỏng rát dung môi quanh mũi miệng hay vết hằn răng do bị ép khăn, và sau gáy không có vết đánh! Ghé sát miệng nạn nhân có mùi hạnh nhân đắng rất rõ! Dựa vào thân nhiệt, nạn nhân đã ngừng tim TRƯỚC lúc 50 đồng hồ đổ chuông (22:00) đúng 10 phút!",
              loc2: "Thử nhanh giọt trà ô long còn lại trong tách và dịch dạ dày ông Khải: dương tính cực mạnh với ion Cyanide ($CN^-$) nồng độ gây tử vong chỉ sau 3–4 phút uống!",
              loc3: "Mẫu máu hoàn toàn âm tính với dung môi tẩy dầu Chloroform/Trichloroethylene! Dán dưới mặt trong hộp đựng dầu bôi trơn chính trên kệ của Phát có ghi: 'Chữ số thứ 3 ngăn bí mật là " + p3 + "'.",
              loc4: "Kiểm tra kẽ móng tay phải của Trí: phết mẫu xét nghiệm phát hiện dấu vết tinh thể Kali Xyanua lẫn bụi trà ô long khô!",
              loc5: "Hai bàn tay của Huyền và Phát hoàn toàn sạch, không có dấu vết cào xước vật lộn hay hóa chất ăn mòn."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai từng phút và bóc tách thói quen sinh hoạt bí mật của nạn nhân.",
            secret: "Trí rời xưởng từ tận 21:22 — đừng để ngoại phạm lúc 22:00 của hắn đánh lừa nếu độc tố đã được đặt sẵn từ trước!",
            clues: {
              loc1: "Học trò Phát và con gái nuôi Huyền có chứng cứ ngoại phạm cực kỳ vững chắc: từ 21:30 đến 22:25 cả hai ngồi uống nước và kiểm tra sổ đặt hàng ngay quán trà đầu ngõ trước mặt bà chủ quán cùng 3 người hàng xóm!",
              loc2: "Ông Lợi rời con ngõ từ 20:55 và về thẳng tiệm đồ cổ của mình cách đó 2 km; nhân viên trông xe và khách mua hàng xác nhận ông Lợi không rời tiệm từ 21:10 đến 22:30!",
              loc3: "Đáng chú ý nhất là lời khai của học trò Phát về thói quen thép của thầy: 'Suốt 12 năm nay, cứ làm ca đêm là đúng 21:45 thầy mới rót tách trà đầu tiên uống giải lao — cả con ngõ này và thằng Trí đều biết rõ điều đó!' Thế nhưng Trí lại cố tình khai gian rằng 'cháu thấy chú uống luôn một ngụm trước mặt cháu lúc 21:18 rồi mới về'!",
              loc4: "Cụ hàng xóm đối diện xưởng kể ông Khải từng tự hào nói: 'Chữ số cuối mật mã ngăn bí mật là số giải thưởng nghệ nhân quốc gia ông ấy từng nhận — đúng " + p4 + " giải'. Ngoài ra Huyền xác nhận chính chiều nay Trí từng lén đứng nghe ngoài cửa khi ông Khải gọi điện cho văn phòng công chứng hẹn sáng mai sửa di chúc!",
              loc5: "Khi bị đối chất với lọ muối Kali Xyanua bị hụt tại tiệm kim hoàn, sắc mặt Trí trắng bệch lắp bắp: 'Mạ vàng thì hụt vài gram là bình thường... sao lại đổ cho tôi?'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Camera ngõ hẹp, đồng hồ sức khỏe & dữ liệu số",
            brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, camera đầu ngõ và lịch sử điện thoại.",
            secret: "Camera góc ngõ hẹp nhìn thẳng vào cả cửa trước lẫn lối đi cửa sau của xưởng sẽ lật tẩy ngay chuyện có ai đột nhập lúc 22:00 hay không!",
            clues: {
              loc1: "Chiếc đồng hồ sức khỏe cũ trên tay trái ông Khải ghi nhận cơn loạn nhịp dữ dội lúc 21:47 rồi tim ngừng đập vĩnh viễn vào đúng 21:50 (TRƯỚC lúc 50 đồng hồ đổ chuông 22:00 đúng 10 phút — khớp chính xác kim chiếc đồng hồ tủ đứng bị va kẹt!).",
              loc2: "Camera an ninh đầu ngõ hẹp khẳng định tuyệt đối: sau khi Trí rời xưởng lúc 21:22, KHÔNG HỀ có bất kỳ ai bước vào cửa trước hay rẽ vào lối cửa sau cho tới tận 22:30 khi Huyền quay về! Camera quán trà đầu ngõ xác nhận Phát và Huyền ngồi liên tục từ 21:30–22:25; camera tiệm ông Lợi xác nhận ông Lợi ở tiệm suốt 21:10–22:30!",
              loc3: "Ghi âm cuộc gọi chiều nay trên máy ông Khải lưu rõ cuộc hẹn với văn phòng công chứng lúc 09:00 sáng mai để hủy di chúc cũ (vốn giao toàn bộ nhà xưởng cho Trí).",
              loc4: "Lịch sử tìm kiếm bị xóa trên điện thoại Trí lúc 19:15: 'liều lượng kali xyanua gây tử vong hòa tan trong trà nóng' và 'trà ô long rang có át được mùi hạnh nhân không'.",
              loc5: "Ghi chú trong sổ tay điện tử của ông Khải nêu quy tắc ngăn bí mật: '2 số cuối năm mở xưởng đồng hồ + số dán hộp dầu bôi trơn trên kệ + số giải thưởng nghệ nhân quốc gia'."
            }
          }
        }
      };
    }

    // NHÁNH B: HUYỀN (CON GÁI NUÔI) — MỞ CỬA SAU LÚC 22:00 CHUÔNG ĐỔ + ÉP KHĂN TẨM DUNG MÔI TẨY DẦU
    return {
      ...base,
      code1,
      code2: "2202",
      solution: { suspect: "Huyen", method: "SolventRag", motive: "FakeClocks" },
      twistText: "Cánh cửa hậu bằng gỗ mục khẽ rít lên khi gió lùa qua ngõ! Soi đèn xuống bậc thềm cửa sau, cả đội lạnh sống lưng thấy lớp bụi mốc trên chốt khóa trong vừa bị quệt sạch bởi chìa khóa kim loại, còn trong bụi cây sát tường là một chiếc khăn vải màn ẩm sũng dung môi tẩy dầu Trichloroethylene còn dính sợi tóc bạc của ông Khải! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được ngăn bí mật (mã ${code1})! Bên trong phơi bày 2 sự thật ngược hẳn bề nổi: (1) Giấy nợ của Trí thực chất đã được bố mẹ anh ta bán đất trả sạch từ tuần trước nên Trí không hề thiếu tiền; (2) Ngược lại, bản giám định chuyên môn và đơn tố cáo đã ký tên sẵn của ông Khải vạch trần <strong>Huyền</strong> đã lén đánh tráo 3 chiếc đồng hồ cổ thật trị giá 6 tỷ trong kho đem cầm cố trả nợ cờ bạc cho bạn trai và bày hàng nhái Trung Quốc vào thay — ông Khải dự định nộp đơn công an lúc 08:00 sáng mai! Dưới đáy ngăn có <strong>máy ghi âm cổ giấu trong hộp nhạc khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Khải ngừng tim."</em>`,
      lock2Title: "Máy ghi âm trong hộp nhạc ngăn bí mật (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa trên mốc 50 đồng hồ đổ chuông (22:00) và kết quả pháp y:",
      lock2Unlocked: "Giải mã bản ghi âm (22:02)! Đúng lúc 22:00 khi hơn 50 chiếc đồng hồ quả lắc đồng loạt đổ chuông 'boong boong' vang rền đinh tai nhức óc, micro sát bàn làm việc vẫn thu lọt tiếng cửa sau mở khẽ, tiếng bước chân lao từ phía sau, tiếng ú ớ nghẹn ứ khi khăn ướt bị ép chặt lên mũi miệng và giọng <strong>Huyền</strong> thì thầm đứt quãng giữa tiếng chuông: <em>'Đừng trách con... nếu bố báo công an chuyện 3 chiếc đồng hồ giả sáng mai thì cả đời con tan nát!'</em> — rồi tiếng lưng ông Khải va kẹt quả lắc đồng hồ im bặt lúc 22:02!",
      fullTruth: "<strong>Huyền (Con gái nuôi)</strong> là hung thủ. Lén đánh tráo 3 chiếc đồng hồ cổ trị giá 6 tỷ đem cầm cố trả nợ cho bạn trai và vừa biết ông Khải phát hiện ra hàng nhái chuẩn bị nộp đơn công an sáng mai, Huyền lợi dụng đúng đặc thù của xưởng đồng hồ. Biết 22:00 hơn 50 chiếc đồng hồ quả lắc sẽ đồng loạt đổ chuông rầm trời át mọi tiếng động, lúc 21:55 cô viện cớ đau đầu rời khỏi quán trà đầu ngõ đi vòng qua ngách phụ sau xưởng, thấm đẫm chiếc khăn vải vào chai dung môi tẩy dầu đồng hồ <strong>Trichloroethylene/Chloroform</strong> cực mạnh rồi dùng chìa khóa phụ mở cửa sau lúc 21:59. Giữa tiếng chuông 22:00 gầm vang, Huyền từ phía sau chụp thẳng chiếc khăn dung môi ép chặt mũi miệng ông Khải đang chăm chú nhìn qua kính lúp! Hít phải hơi dung môi đậm đặc kết hợp giằng co làm tăng đột biến Adrenaline khiến ông Khải bị rung thất ngừng tim cấp tính lúc <strong>22:02</strong> (va lệch quả lắc đồng hồ tủ dừng đúng 22:02). Huyền vội khóa lại cửa sau, ném khăn ra bụi cây, quay lại giả vờ lo lắng gọi cửa cùng hàng xóm lúc 22:30!",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm xưởng đồng hồ & dấu vết cửa khóa",
          brief: "Bạn phụ trách kiểm tra cửa sau, bát dung môi, kệ hóa chất và đồng hồ tủ đứng.",
          secret: "Bình trà ô long của thợ kim hoàn Trí nằm ngay trên bàn rất dễ đánh lạc hướng sang án Xyanua — hãy kiểm tra trực tiếp cửa sau và chiếc khăn tẩm dung môi!",
          clues: {
            loc1: "Bát thủy tinh đựng dung môi tẩy dầu đặt sát mặt nạn nhân có vệt tràn ướt mới ra mặt bàn gỗ như vừa có người nhúng mạnh tấm vải vào! Tách trà ô long vẫn còn gần đầy, chỉ có vết môi nhấp thử rất ít. Khắc chìm dưới chân đế đồng hồ tủ đứng: '2 số đầu ngăn bí mật là 2 số cuối năm ông Khải mở xưởng đồng hồ này: " + p12 + "' (tránh nhầm 50 hay 18).",
            loc2: "Phát hiện chí mạng: Khác với cửa chính cài chốt trong nguyên vẹn, ổ khóa cửa sau ngõ hẹp có vết xước kim loại sáng bóng vừa tra chìa khóa phụ và mặt sàn phía trong in 2 vết bùn ẩm cỡ giày nữ 37 dẫn thẳng tới sau lưng ghế ông Khải! Kim chiếc đồng hồ tủ đứng bị va kẹt dừng chết vào đúng 22:02!",
            loc3: "Chai dung môi tẩy dầu Trichloroethylene (một loại dung môi gây mê/độc tim cực mạnh khi hít đậm đặc) trên kệ của Phát bị hụt sâu khoảng 150ml so với vạch sáng nay! Trong gác sổ sách của Huyền giấu 3 tờ biên nhận tiệm cầm đồ trị giá 6 tỷ đồng cho 3 chiếc đồng hồ cổ!",
            loc4: "Kiểm tra tiệm kim hoàn của Trí: lọ muối Kali Xyanua khóa kỹ trong tủ sắt phủ bụi nguyên vẹn, khớp 100% trọng lượng sổ kiểm kho — không hề mất một hạt nào!",
            loc5: "Trên chiếc khăn vải màn tẩm dung môi ném ngoài bụi cây cửa sau mắc lại một chiếc khuyên tai bạc nhỏ hình giọt nước bị rơi lúc giằng co — trùng chiếc khuyên tai bên trái Huyền đang thiếu!"
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt ngộ độc Xyanua, ngạt dung môi tẩy dầu hay đánh sau gáy và tính chính xác giờ chết.",
          secret: "CẢNH BÁO PHÁP Y: Đừng vội kết luận đột quỵ hay Xyanua khi chưa soi kỹ vùng da quanh mũi miệng, mặt trong môi và mẫu khí phổi của nạn nhân!",
          clues: {
            loc1: "Kết luận lật ngược hiện trường: Vết hoen tử thi màu TÍM SẪM bình thường (bác bỏ hoàn toàn ngộ độc Xyanua!), sau gáy không có vết đánh! Thay vào đó, vùng da quanh cánh mũi và hai gò má nạn nhân xuất hiện MẢNG BỎNG RÁT HÓA CHẤT HÌNH VÒNG TRÒN do tiếp xúc trực tiếp với vải tẩm dung môi đậm đặc, mặt trong môi có vết răng hằn bầm do bị ép bịt chặt miệng, và mẫu máu phổi dương tính cực mạnh với TRICHLOROETHYLENE nồng độ gây rung thất ngừng tim đột ngột! Dựa vào thân nhiệt, nạn nhân tử vong SAU lúc 50 đồng hồ bắt đầu đổ chuông (22:00) đúng 2 phút!",
            loc2: "Xét nghiệm nhanh tách trà ô long và bình giữ nhiệt của Trí: 100% là trà ô long sạch nguyên chất, HOÀN TOÀN ÂM TÍNH với Xyanua và mọi chất độc uống!",
            loc3: "Trong kẽ móng tay trái của ông Khải mắc lại một sợi tóc dài nhuộm nâu hạt dẻ — trùng 100% màu tóc của Huyền! Dán dưới mặt trong hộp dầu bôi trơn chính trên kệ Phát: 'Chữ số thứ 3 ngăn bí mật là " + p3 + "'.",
            loc4: "Khám nhanh bàn tay 4 nghi phạm: hai bàn tay Trí, Phát và ông Lợi sạch nguyên; riêng mu bàn tay phải của Huyền có vết ửng đỏ bỏng nhẹ hóa chất tẩy dầu và một vết cào móng tay mảnh!",
            loc5: "Chất dung môi thấm trên chiếc khăn vải ngoài bụi cây cửa sau trùng khớp hoàn toàn thành phần với dung môi tìm thấy trong phổi nạn nhân."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai quanh mốc 22:00 và vạch trần khoảng trống thời gian của 4 nghi phạm.",
          secret: "Huyền là người hốt hoảng gọi hàng xóm mở cửa lúc 22:30 nên rất dễ tạo cảm giác vô can — hãy hỏi kỹ Phát xem Huyền đã ở đâu lúc 21:55–22:10!",
          clues: {
            loc1: "Thợ kim hoàn Trí có chứng cứ ngoại phạm sắt đá: ngay sau khi đưa trà lúc 21:22, anh về thẳng tiệm kim hoàn lúc 21:27 và ngồi livestream đúc nhẫn vàng cùng 2 thợ phụ liên tục từ 21:30 đến 22:35!",
            loc2: "Học trò Phát có ngoại phạm vững chắc: từ 21:35 đến 22:25 anh ngồi ăn phở và uống trà ngay quán đầu ngõ nói chuyện với bà chủ quán (bà chủ xác nhận không rời mắt!). Ông Lợi cũng có nhân chứng ở tiệm đồ cổ suốt 21:10–22:30!",
            loc3: "Lời khai của Huyền sụp đổ hoàn toàn: cô khẳng định ngồi cùng Phát ở quán trà đầu ngõ suốt tối rồi mới về gọi cửa lúc 22:30. Nhưng Phát và bà chủ quán đều xác nhận lúc 21:52 Huyền đột ngột kêu 'đau bụng về gác trọ ngay ngách sau lấy thuốc' và biến mất hút tới tận 22:15 mới quay ra — đúng trọn khung giờ 50 đồng hồ đổ chuông lúc 22:00!",
            loc4: "Cụ hàng xóm đối diện xưởng kể ông Khải từng tự hào nói: 'Chữ số cuối mật mã ngăn bí mật là số giải thưởng nghệ nhân quốc gia ông ấy từng nhận — đúng " + p4 + " giải'. Ngoài ra Phát tiết lộ sáng nay ông Khải đã phát hiện 3 chiếc đồng hồ trong tủ kính bị tráo thành vỏ nhái và nhốt Huyền lại hỏi chuyện rất căng thẳng!",
            loc5: "Khi bị đối chất với chiếc khuyên tai bạc rơi dính trên khăn tẩm dung môi, Huyền bật khóc nức nở thú nhận: 'Tôi chọn đúng lúc 50 chiếc đồng hồ đổ chuông để không ai nghe thấy... tôi chỉ định làm bố ngất để đốt tập đơn tố cáo trong ngăn bí mật thôi!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Camera ngách sau, đồng hồ sức khỏe & livestream",
          brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, camera ngách sau và xác minh video ngoại phạm.",
          secret: "Camera nhà hàng xóm ở ngách phụ phía sau tưởng hỏng nhưng vẫn còn lưu lại khung hình mờ rõ bóng người bước qua đúng lúc 21:58!",
          clues: {
            loc1: "Đồng hồ sức khỏe trên tay trái ông Khải ghi nhận nhịp tim tăng vọt kinh hoàng lúc 22:00:35 (do bị ép khăn giằng co) rồi rung thất ngừng đập vĩnh viễn vào đúng 22:02 (SAU lúc 50 đồng hồ bắt đầu đổ chuông 22:00 đúng 2 phút — khớp kim đồng hồ tủ đứng bị va kẹt!).",
            loc2: "Video livestream đúc nhẫn trên trang cá nhân của Trí chạy trực tiếp không gián đoạn từ 21:30 đến 22:35; camera quán đầu ngõ xác nhận Phát ngồi liên tục từ 21:35–22:25; camera tiệm ông Lợi xác nhận ông ở tiệm suốt 21:10–22:30!",
            loc3: "Camera an ninh gắn tường nhà hàng xóm quay chéo vào ngách cửa sau xưởng đồng hồ ghi hình rõ nét lúc 21:58: bóng dáng một phụ nữ mặc áo khoác dài (trùng bộ đồ của Huyền) mở khóa cửa sau lẻn vào xưởng, rồi vội vã bước ra ném một vật vải vào bụi cây lúc 22:05!",
            loc4: "Tin nhắn đã xóa trên điện thoại Huyền gửi cho bạn trai lúc 20:10: 'Ông già phát hiện ra 3 cái đồng hồ giả rồi, mai ông nộp công an! Đêm nay đúng 10 giờ chuông đổ em sẽ vào xử lý dứt điểm!'",
            loc5: "Ghi chú trong sổ tay điện tử của ông Khải nêu quy tắc ngăn bí mật: '2 số cuối năm mở xưởng đồng hồ + số dán hộp dầu bôi trơn trên kệ + số giải thưởng nghệ nhân quốc gia'."
          }
        }
      }
    };
  }
};
