window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case15"] = {
  id: "case15",
  order: 15,
  menuTitle: "Vụ 15: Chuyến Tàu Đêm Hầm Hải Vân (Toa VIP khóa kín)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #15 • TOA VIP CHUYẾN TÀU ĐÊM",
      title: "ÁN MẠNG TRONG TOA VIP KHÓA KÍN XUYÊN HẦM",
      intro: "Bão lớn quất ràn rạt vào thân tàu khi chuyến tàu đêm lao về phía hầm đèo. Tỷ phú ngành dược Đỗ Mạnh Hùng mời 4 người lên toa VIP số 08 tách biệt để công bố bản di chúc và quyền sở hữu công thức thuốc mới. Đúng 23:45, cả nhóm tới gõ cửa buồng ngủ VIP theo hẹn nhưng bên trong im bặt. Khi trưởng tàu dùng chìa vạn năng mở khóa và gạt chốt xích đang móc hờ, ông Hùng đã nằm gục cạnh bàn gỗ, cốc trà hoa cúc vỡ tan, khe thông gió trên trần hé mở và chiếc bình xịt hen suyễn lăn lóc dưới gầm giường.",
      timeline: [
        "21:30 — Tàu rời ga giữa bão lớn; toa VIP số 08 bị cách ly khỏi các toa thường phía sau do sự cố chốt nối toa. Cả 4 vị khách (Kiên, Mai, Dũng, Vy) ăn tối cùng ông Hùng.",
        "22:40 — Ông Hùng than tức ngực, cầm ấm trà hoa cúc về buồng ngủ VIP khóa cửa, hẹn đúng 23:45 mọi người vào ký giấy tờ.",
        "23:30 — Tàu tiến vào hầm đèo dài, mất sóng hoàn toàn và đèn hành lang toa VIP đột ngột sụt áp tắt lịm suốt 4 phút.",
        "23:34 — Đèn hành lang sáng trở lại bình thường.",
        "23:45 — Cả 4 người lên gõ cửa buồng VIP đúng hẹn, mở khóa và phát hiện thi thể."
      ],
      suspects: [
        { id: "Kien", name: "Kiên (Trưởng phòng R&D công ty dược)", desc: "Tác giả thực sự của công thức thuốc tỷ đô nhưng bị ông Hùng ép gạt tên và tước cổ phần. Gõ cửa buồng VIP đưa hồ sơ lúc 23:05 và mang theo hộp dung môi phòng thí nghiệm trong cặp." },
        { id: "Mai", name: "Mai (Y tá riêng kiêm cháu họ)", desc: "Chăm sóc bệnh hen suyễn và huyết áp cho ông Hùng 5 năm nay nhưng vừa bị nghi biển thủ tiền viện phí, dọa gạch tên khỏi di chúc. Chính tay cô pha ấm trà lúc 22:35 và giữ chìa tủ thuốc." },
        { id: "Dung", name: "Dũng (Kỹ sư trưởng phụ trách toa VIP)", desc: "Con trai anh từng tử vong trong đợt thử nghiệm thuốc lỗi của tập đoàn ông Hùng 4 năm trước. Am hiểu toàn bộ hệ thống điện, khóa và ống thông gió; biến mất vào khoang kỹ thuật từ 23:00 đến 23:25." },
        { id: "Vy", name: "Vy (Luật sư riêng của nạn nhân)", desc: "Giữ bản di chúc cũ và vừa bị ông Hùng phát hiện lén bán tin cổ phiếu cho đối thủ. Lẻn vào khoang hành lý lục cặp lúc 23:20 và bị thấy cầm phong bì hồ sơ ướt nước mưa." }
      ],
      methods: [
        { id: "InhalerPoison", label: "Đánh tráo lõi bình xịt hen suyễn bằng dung dịch gây co thắt phế quản cấp tính" },
        { id: "VentChloroform", label: "Bơm hơi dung môi gây mê clorofom đậm đặc qua nhánh ống thông gió trần buồng VIP" },
        { id: "TeaOverdose", label: "Pha quá liều thuốc hạ huyết áp dạng lỏng vào ấm trà hoa cúc" }
      ],
      motives: [
        { id: "PatentSteal", label: "Giành lại quyền sáng chế công thức thuốc tỷ đô và xóa phụ lục tước cổ phần" },
        { id: "SonRevenge", label: "Trả thù cho con trai tử vong trong đợt thử nghiệm thuốc lỗi bị che giấu 4 năm trước" },
        { id: "WillBlackmail", label: "Ngăn bị gạch tên khỏi di chúc hoặc tiêu hủy bằng chứng bán tin nội gián" }
      ],
      locations: [
        { id: "loc1", name: "1. Buồng ngủ VIP, khe thông gió trần & quanh thi thể ông Hùng" },
        { id: "loc2", name: "2. Hành lang toa 08, tủ thuốc khóa & khu pha trà" },
        { id: "loc3", name: "3. Khoang ăn chung & cặp hành lý của Kiên, Vy" },
        { id: "loc4", name: "4. Khoang kỹ thuật đầu toa, bảng cầu dao & ống điều hòa" },
        { id: "loc5", name: "5. Khoang hành lý cuối toa & két hồ sơ dưới ghế trưởng tàu" }
      ],
      lock1Title: "Két hồ sơ chống cháy dưới ghế trưởng tàu (Khóa 4 chữ số)",
      lock1Prompt: "Ghép đúng 4 chữ số mật mã từ hồ sơ điều tra của nhóm (chú ý đúng thứ tự từng chữ số):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2310",
        solution: { suspect: "Kien", method: "InhalerPoison", motive: "PatentSteal" },
        twistText: "Con tàu rung lắc mạnh khi vừa thoát khỏi cửa hầm! Nắp thùng rác kim loại trong khoang kỹ thuật bật tung, làm rơi ra một lõi ống xịt hen suyễn còn nguyên thuốc giãn phế quản thật bị vứt vội cùng một nắm tro giấy cháy dở còn dòng chữ '...tước toàn bộ cổ phần sáng chế...'. Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được két hồ sơ (mã ${code1})! Bên trong có 2 tập tài liệu tối mật: (1) Hồ sơ bồi thường kín cho thấy công ty từng ép gia đình <strong>Dũng</strong> ký cam kết im lặng 4 năm trước; (2) Bản phụ lục hợp đồng đã ký nháy buộc <strong>Kiên</strong> bàn giao toàn bộ quyền sáng chế thuốc mới và rời công ty trắng tay vào sáng mai. Kèm theo là <strong>máy ghi âm kỹ thuật số khóa 4 số</strong> dán mảnh giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Hùng ngừng tim."</em>`,
        lock2Title: "Máy ghi âm kỹ thuật số trong két (HHMM)",
        lock2Prompt: "Suy luận mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa vào giờ tàu vào hầm sụt áp (23:30) và báo cáo pháp y:",
        lock2Unlocked: "Giải mã máy ghi âm (23:10)! Bản thu tự kích hoạt theo tiếng động lúc 23:09 vang lên tiếng xịt thuốc gấp gáp rồi tiếng ho rít kinh hoàng: <em>'Kiên vừa ra khỏi đây... sao ống xịt lại mùi hắc thế này... cổ họng cứng lại rồi... không thở được...'</em> và tiếng cốc trà rơi vỡ loảng xoảng đúng 23:10!",
        fullTruth: "<strong>Kiên (Trưởng phòng R&D)</strong> là hung thủ. Dù Mai, Dũng và Vy đều có động cơ sâu sắc và hành tung lén lút trên toa tàu, kẻ ra tay lúc <strong>23:10</strong> chính là Kiên. Biết ông Hùng sắp công bố bản phụ lục cướp trắng công thức thuốc do mình nghiên cứu, Kiên tự chế lõi ống xịt chứa hợp chất gây co thắt phế quản cấp tính giấu trong hộp dung môi phòng thí nghiệm. Lúc 23:05, hắn mang hồ sơ vào buồng VIP, lợi dụng vài giây ông Hùng vào nhà vệ sinh để đánh tráo lõi bình xịt hen suyễn trên bàn. Chỉ một phút sau khi Kiên rời phòng, ông Hùng tức ngực xịt thuốc và ngạt thở tử vong vào đúng <strong>23:10</strong>. Đến 23:30 khi tàu vào hầm, Kiên lén gạt cầu dao phụ tạo 4 phút tối om (để rơi chiếc bút kim loại R&D) nhằm phi tang lõi bình xịt thật vào thùng rác khoang kỹ thuật và đốt bản phụ lục tước cổ phần.",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm vật chứng & dấu vết",
            brief: "Bạn phụ trách kiểm tra hiện trường buồng VIP, khe thông gió, tủ điện, hành lý và các vết dấu bất thường.",
            secret: "Trước đây bạn từng ấn tượng tốt với vẻ thư sinh điềm đạm của Kiên nên ban đầu nghi Dũng nhiều hơn — hãy kiểm tra kỹ mọi dấu vết thực tế ở khe thông gió và bảng cầu dao!",
            clues: {
              loc1: "Khe thông gió trên trần buồng VIP tuy hé mở do tàu rung nhưng lớp bụi dày phủ kín vành ốc vẫn nguyên vẹn, không hề có dấu hiệu vừa bị tháo mở hay mùi dung môi gây mê. Dưới gầm giường, chiếc bình xịt hen suyễn có vết xước kim loại mới toanh quanh ngàm xoay lõi thuốc. Trong túi áo vest nạn nhân có thẻ mẫu ghi: '2 số đầu két hồ sơ là mã lô thuốc thử nghiệm: " + p12 + "'.",
              loc2: "Tủ thuốc hành lang do Mai giữ chìa vẫn khóa chặt, các vỉ thuốc hạ huyết áp còn đủ nguyên số lượng ghi trên sổ theo dõi. Sàn khu pha trà khô ráo, không có vết đổ thuốc nước.",
              loc3: "Trong cặp da của Kiên có một hộp dung môi thử nghiệm đã bị rách niêm phong và thiếu đúng 1 ống thủy tinh định lượng. Bên trong cặp của Vy có tập hồ sơ bán tin nội gián đã bị ướt góc vì mưa hắt ngoài sân ga.",
              loc4: "Kiểm tra khoang kỹ thuật đầu toa: các nhánh ống dẫn điều hòa hoàn toàn đóng bụi khô, không có dấu vân tay mới. Ngược lại, ngay dưới chân bảng cầu dao phụ (nơi bị gạt sập lúc 23:30) rơi một chiếc nắp bút kim loại khắc logo phòng R&D của Kiên!",
              loc5: "Trong gạt tàn inox ở khoang hành lý cuối toa còn lớp tro giấy mới đốt chưa nguội hẳn, một mảnh giấy cháy dở còn đọc được chữ '...chuyển toàn bộ quyền sáng chế của Trưởng phòng R&D...'."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất",
            brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (co thắt phế quản do thuốc xịt, hít clorofom hay quá liều thuốc trà) và xác định chính xác giờ chết.",
            secret: "Cả ba khả năng đều gây suy hô hấp nhanh — một kết luận nhầm giữa thuốc xịt hen và khí gây mê sẽ khiến cả nhóm bắt oan người vô tội!",
            clues: {
              loc1: "Kết luận cốt lõi: Niêm mạc thanh quản và phế quản tử thi phù nề, co thắt dữ dội kèm cặn hóa chất kích ứng cực mạnh bám quanh khóe miệng — hoàn toàn KHÔNG có mùi hay dấu vết dung môi clorofom trong phổi! Kiểm tra nhanh lõi bình xịt hen suyễn dưới gầm giường: bên trong đã bị tráo bằng dung dịch hóa chất gây co thắt khí quản cấp tính! Dựa theo độ nguội thân nhiệt và độ cứng hàm, nạn nhân tử vong TRƯỚC lúc tàu vào hầm sụt áp (23:30) đúng 20 phút!",
              loc2: "Thử nhanh mẫu nước trà hoa cúc còn đọng dưới đáy ấm và mảnh cốc vỡ: hoàn toàn sạch, không hề chứa thuốc hạ huyết áp hay chất độc.",
              loc3: "So sánh cặn hóa chất dính trên đầu ống nhỏ giọt trong hộp dung môi của Kiên: trùng khớp 100% thành phần chất gây co thắt tìm thấy trong lõi bình xịt nạn nhân! Dán mặt trong nắp hộp mẫu thử có mảnh giấy nhớ của ông Hùng ghi: 'Số thứ 3 két hồ sơ: " + p3 + "'.",
              loc4: "Kiểm tra nhanh hai bàn tay và cổ tay áo của Dũng: chỉ dính dầu mỡ cơ khí thông thường, không có vết bỏng hóa chất hay mùi clorofom.",
              loc5: "Thuốc trong túi xách của y tá Mai chỉ là vitamin và thuốc chống say tàu thông thường, hoàn toàn vô hại."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách khai thác mâu thuẫn lời khai, kiểm tra từng khoảng thời gian 5 phút và động cơ giấu kín.",
            secret: "Lời khai của Dũng nghe rất gay gắt vì nỗi đau mất con — đừng để sự căm hận lộ liễu đó che khuất những lời nói dối tinh vi của kẻ khác!",
            clues: {
              loc1: "Kiên thừa nhận đã gõ cửa vào buồng VIP lúc 23:05 để nộp tập báo cáo và rời ra lúc 23:08, khẳng định lúc đó ông Hùng vẫn hoàn toàn tỉnh táo và còn vào nhà vệ sinh rửa mặt. Tuy nhiên khi được hỏi về chiếc bút kim loại R&D, Kiên bối rối nói đánh rơi từ buổi chiều — nhưng Mai nhớ rõ 22:15 ăn tối hắn vẫn cầm cây bút đó ghi chép!",
              loc2: "Mai bật khóc thừa nhận có lỡ vay tạm tiền viện phí của ông Hùng nhưng đã trả gần hết. Từ 22:45 đến 23:25, Mai ngồi dọn dẹp khoang ăn và trò chuyện liên tục với trưởng tàu nên không hề quay lại hành lang buồng VIP.",
              loc3: "Vy thú nhận lúc 23:20 có lẻn xuống khoang hành lý cuối toa để lục tìm chiếc USB chứa bằng chứng cô từng tuồn tin cổ phiếu, nhưng thề chưa từng bước chân tới gần buồng ngủ ông Hùng.",
              loc4: "Trưởng tàu cho biết: 'Ông Hùng đặt chữ số cuối cùng của két hồ sơ đúng bằng số toa thường bị cắt nối bỏ lại phía sau — đúng " + p4 + " toa'. Ngoài ra, ngay sát giờ đèn tắt 23:30, Vy thấy bóng Kiên đi nhanh từ cuối hành lang về phía khoang kỹ thuật đầu toa.",
              loc5: "Dũng không giấu sự căm phẫn với tập đoàn dược vì cái chết của con trai, nhưng anh nói thẳng: 'Tôi chỉ muốn công khai toàn bộ hồ sơ thử nghiệm lỗi cho báo chí, không hèn hạ giết người trong phòng kín'."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Dữ liệu thiết bị & nhật ký toa tàu",
            brief: "Bạn phụ trách trích xuất vòng đeo tay sức khỏe nạn nhân, camera hành lang toa tàu và cảm biến kỹ thuật.",
            secret: "Hệ thống điện toa tàu vừa chập chờn sau khi qua hầm — hãy chắt lọc chính xác từng mốc phút để khóa ngoại phạm cho từng người!",
            clues: {
              loc1: "Vòng đeo tay đo sức khỏe của ông Hùng ghi nhận nhịp tim tăng đột biến kèm chỉ số hô hấp tụt thẳng đứng lúc 23:09, sau đó ngừng tim vĩnh viễn vào đúng 23:10 (trước lúc sụt áp 23:30 đúng 20 phút).",
              loc2: "Camera hành lang toa VIP ghi rõ Kiên bước vào buồng ông Hùng lúc 23:05 tay cầm cặp tài liệu và bước ra vội vã lúc 23:08, tay trái nhét chặt một vật hình trụ nhỏ vào túi áo khoác. Không có ai khác đi vào buồng VIP từ 22:40 đến 23:45.",
              loc3: "Nhật ký tin nhắn trên điện thoại Kiên cho thấy lúc 21:00 hắn nhận được tin mật từ thư ký báo rằng sáng mai ông Hùng sẽ ký phụ lục đá hắn ra khỏi dự án thuốc tỷ đô.",
              loc4: "Camera giám sát trong khoang kỹ thuật đầu toa chứng minh Dũng ngoại phạm hoàn toàn: từ 23:00 đến 23:25 anh chỉ cúi sửa chốt điện cửa nối toa và ghi nhật ký bảo trì, tuyệt đối không chạm vào nắp ống điều hòa. Ngược lại, đúng 23:29 có bóng người mặc áo sơ mi trắng giống Kiên bước tới sát tủ cầu dao ngay trước khi camera mất tín hiệu!",
              loc5: "Ghi chú mã hóa trên máy tính bảng nạn nhân lưu công thức mật mã két hồ sơ: '2 số mã lô thuốc thử nghiệm + số dán trong nắp hộp mẫu + số toa thường bị cắt nối phía sau'."
            }
          }
        }
      };
    }

    // CASE 15 - VARIANT B (DŨNG — BƠM HƠI CLOROFOM QUA ỐNG THÔNG GIÓ TRẦN)
    return {
      ...base,
      code1,
      code2: "2318",
      solution: { suspect: "Dung", method: "VentChloroform", motive: "SonRevenge" },
      twistText: "Cánh cửa nhỏ dưới gầm khoang kỹ thuật bật mở do tàu vào cua gắt! Kẹt sát thanh ray gầm toa là một chai thủy tinh nâu rỗng còn nồng nặc mùi dung môi ngọt hắc lạ thường cùng một chiếc cờ-lê đầu dính bụi thông gió màu xám đen. Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được két hồ sơ (mã ${code1})! Bên trong có 2 tài liệu gây chấn động: (1) Bản hợp đồng mới ký chiều nay nâng cổ phần cho Kiên lên 15% để giữ chân anh ta; (2) Tập bệnh án bị đóng dấu mật chứng minh ông Hùng từng cố tình che giấu sai sót lô thuốc thử nghiệm khiến con trai 7 tuổi của <strong>Dũng</strong> tử vong 4 năm trước. Kèm theo là <strong>máy ghi âm kỹ thuật số khóa 4 số</strong> dán mảnh giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Hùng ngừng tim."</em>`,
      lock2Title: "Máy ghi âm kỹ thuật số trong két (HHMM)",
      lock2Prompt: "Suy luận mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa vào giờ tàu vào hầm sụt áp (23:30) và báo cáo pháp y:",
      lock2Unlocked: "Giải mã máy ghi âm (23:18)! Đoạn thu tự kích hoạt lúc 23:15 vang lên tiếng rít nhè nhẹ từ trần nhà kèm giọng ông Hùng lơ mơ đầy hoảng loạn: <em>'Mùi gì ngọt gắt thế này... từ lỗ gió trên trần phả xuống... đầu nặng trĩu... không đứng dậy mở cửa được...'</em> rồi tiếng cốc trà vỡ choang và tiếng cơ thể đổ gục xuống sàn lúc 23:18!",
      fullTruth: "<strong>Dũng (Kỹ sư trưởng toa VIP)</strong> là hung thủ. Bốn năm trước con trai nhỏ của anh chết oan vì lô thuốc thử nghiệm lỗi mà ông Hùng dùng tiền bưng bít. Nắm rõ cấu trúc đường ống điều hòa riêng biệt của toa VIP 08, Dũng đợi ngay sau khi Kiên rời buồng VIP lúc 23:08 (tạo vỏ bọc nghi phạm hoàn hảo) liền mở nắp nhánh ống gió dẫn thẳng vào phòng ngủ ông Hùng trong khoang kỹ thuật. Lúc 23:12, anh khóa van hồi lưu và bơm hơi dung môi gây mê clorofom công nghiệp đậm đặc qua ống dẫn, khiến nạn nhân mê man ngạt thở ngừng tim lúc <strong>23:18</strong>. Đến 23:30 khi tàu chui vào hầm, Dũng chủ động ngắt cầu dao đèn hành lang 4 phút để kích hoạt quạt hút tốc độ cao thổi bay mùi khí độc ra khe thông gió rồi phi tang chai rỗng xuống gầm toa.",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm vật chứng & dấu vết",
          brief: "Bạn phụ trách kiểm tra hiện trường buồng VIP, khe thông gió, khoang kỹ thuật, hành lý và các vết dấu lạ.",
          secret: "Việc Kiên là người cuối cùng bước vào buồng VIP rất dễ làm bạn kết luận vội — hãy kiểm tra kỹ khe thông gió trên trần và hệ thống ống điều hòa!",
          clues: {
            loc1: "Đáng ngờ cực độ: Khe thông gió trên trần buồng VIP hé mở khác thường, lớp bụi quanh lưới sắt bị thổi bay sạch bóng và vương một mùi ngọt hắc nhẹ rất khó chịu. Bình xịt hen suyễn dưới gầm giường vẫn còn nguyên lớp tem niêm phong gốc chưa bị cạy mở. Trong túi áo vest nạn nhân có thẻ mẫu ghi: '2 số đầu két hồ sơ là mã lô thuốc thử nghiệm: " + p12 + "'.",
            loc2: "Tủ thuốc hành lang do Mai quản lý vẫn khóa nguyên vẹn, các vỉ thuốc hạ huyết áp đủ số lượng. Khu pha trà gọn gàng sạch sẽ.",
            loc3: "Kiểm tra cặp của Kiên: hộp dung môi phòng thí nghiệm vẫn còn NGUYÊN tem niêm phong của nhà máy chưa từng bị bóc! Cặp của Vy chỉ có vài tài liệu cổ phiếu bị ướt mưa.",
            loc4: "Rùng mình trong khoang kỹ thuật đầu toa: 4 con ốc trên nắp nhánh ống điều hòa dẫn thẳng vào buồng ngủ VIP có vết trầy kim loại sáng bóng vừa bị tháo vặn! Quanh gioăng cao su còn ẩm ướt một chất lỏng bay hơi nhanh có mùi ngọt hắc, và trên bảng cầu dao phụ (bị ngắt lúc 23:30) in rõ dấu vân tay dính dầu máy cỡ lớn của Dũng!",
            loc5: "Khám khe gầm khoang kỹ thuật nối ra khoang hành lý: sợi dây thép nhỏ dùng cố định nắp van hồi lưu ống gió đã bị cắt đứt mới tinh bằng kìm chuyên dụng của kỹ sư toa tàu."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất",
          brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (thuốc xịt hen, hít hơi clorofom hay quá liều thuốc trà) và tính chính xác giờ chết.",
          secret: "CẢNH BÁO CHUYÊN MÔN: Không phải cứ thấy bình xịt hen suyễn rơi gần thi thể là do thuốc xịt! Hãy kiểm tra kỹ đường thở, phổi và dung dịch bên trong!",
          clues: {
            loc1: "Phát hiện lật kèo: Đường thở nạn nhân hoàn toàn KHÔNG bị phù nề hay co thắt kiểu dị ứng thuốc xịt, và lõi bình xịt hen suyễn chứa thuốc giãn phế quản chuẩn 100%! Ngược lại, mẫu khí phổi và mô niêm mạc mũi cho phản ứng dương tính cực mạnh với hơi CLOROFOM (dung môi gây mê đậm đặc) gây ức chế hô hấp dẫn tới tử vong! Dựa vào thân nhiệt, ông Hùng đã ngừng tim TRƯỚC lúc tàu vào hầm sụt áp (23:30) đúng 12 phút!",
            loc2: "Thử nhanh mẫu trà hoa cúc trong ấm và trên mảnh cốc vỡ: hoàn toàn sạch, không chứa thuốc hạ huyết áp hay độc tố.",
            loc3: "Kiểm tra nhanh toàn bộ lọ mẫu trong cặp Kiên: hoàn toàn là dung dịch đệm sinh học không chứa clorofom. Dán mặt trong nắp hộp mẫu thử có mảnh giấy nhớ của ông Hùng ghi: 'Số thứ 3 két hồ sơ: " + p3 + "'.",
            loc4: "Chai thủy tinh nâu rỗng rơi dưới gầm khoang kỹ thuật chứa cặn clorofom công nghiệp nguyên chất — trùng khớp 100% với độc chất trong phổi nạn nhân!",
            loc5: "Kiểm tra bàn tay các nghi phạm: tay Kiên, Mai và Vy hoàn toàn sạch; riêng đầu ngón tay Dũng có vết khô trắng nhẹ do tiếp xúc trực tiếp với dung môi hữu cơ bay hơi mạnh."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai từng phút của 4 nghi phạm để vạch trần kẻ tạo hiện trường giả.",
          secret: "Đừng tin vào ngoại phạm tự khai trong khoang kỹ thuật kín — hãy kiểm tra xem ai là người biến mất suốt 25 phút trước khi đèn tắt!",
          clues: {
            loc1: "Kiên thừa nhận vào buồng VIP nộp báo cáo lúc 23:05 và đi ra lúc 23:08, nhưng anh giải thích chiều nay ông Hùng thực ra đã đồng ý nâng cổ phần cho mình lên 15% nên hai người nói chuyện khá êm thấm.",
            loc2: "Mai và trưởng tàu đều xác nhận ngay sau khi ra khỏi buồng VIP lúc 23:08, Kiên đã ngồi uống cà phê và tranh luận về lịch trình ở khoang ăn liên tục từ 23:10 đến 23:25 — Kiên có ngoại phạm chắc chắn trong suốt thời gian đó!",
            loc3: "Vy thú nhận lúc 23:20 có lén xuống khoang hành lý tìm lại tài liệu bán tin nội gián, nhưng khi đi ngang khoang kỹ thuật đầu toa cô nghe rõ tiếng quạt gió rít mạnh bất thường rồi đột ngột tắt ngấm.",
            loc4: "Trưởng tàu cho biết: 'Ông Hùng đặt chữ số cuối cùng của két hồ sơ đúng bằng số toa thường bị cắt nối bỏ lại phía sau — đúng " + p4 + " toa'. Ngoài ra, khi đèn hành lang tắt lúc 23:30, cả Kiên, Mai và Vy đều đang đứng chung ở hành lang gọi nhau — duy nhất Dũng biến mất trong khoang kỹ thuật suốt 4 phút tối đen!",
            loc5: "Khi bị hỏi về đứa con trai mất 4 năm trước vì lô thuốc thử nghiệm lỗi, ánh mắt Dũng tối sầm lại: 'Con tôi ngủ thiếp đi trên giường bệnh rồi không bao giờ tỉnh lại nữa... kẻ gây ra chuyện đó xứng đáng biết cảm giác chìm vào giấc ngủ không lối thoát là thế nào'."
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Dữ liệu thiết bị & nhật ký toa tàu",
          brief: "Bạn phụ trách trích xuất đồng hồ sức khỏe nạn nhân, camera hành lang và nhật ký cảm biến điều hòa toa tàu.",
          secret: "Nhật ký hệ thống điều hòa toa VIP là bằng chứng không thể chối cãi — hãy đối chiếu ngay với mốc giờ của Dũng và Kiên!",
          clues: {
            loc1: "Vòng đeo tay đo sức khỏe trên tay ông Hùng ghi nhận nhịp tim và nhịp thở bắt đầu tụt chậm bất thường từ 23:14 rồi ngừng đập hoàn toàn vào đúng 23:18 (trước lúc sụt áp 23:30 đúng 12 phút).",
            loc2: "Camera khoang ăn chung ghi hình rõ nét: Kiên và Mai ngồi đối diện nhau dưới ánh đèn sáng liên tục từ 23:10 đến 23:25 — cả hai hoàn toàn ngoại phạm vào thời điểm ông Hùng gặp nạn!",
            loc3: "Tin nhắn nội bộ trong điện thoại Kiên xác nhận lúc 19:30 ông Hùng đã gửi bản nháp tăng cổ phần lên 15%, chứng tỏ Kiên không hề bị ép ra đi trắng tay.",
            loc4: "Nhật ký điện tử bộ điều khiển toa VIP vạch trần toàn bộ thủ đoạn: lúc 23:11 có lệnh thao tác thủ công đóng van hồi lưu ống gió buồng VIP từ bảng điều khiển khoang kỹ thuật (đúng lúc Dũng đang ở một mình từ 23:00–23:25), và lúc 23:30 cầu dao đèn bị ngắt tay đúng lúc quạt hút xả khẩn cấp được bật tối đa 4 phút!",
            loc5: "Ghi chú mã hóa trên máy tính bảng nạn nhân lưu công thức mật mã két hồ sơ: '2 số mã lô thuốc thử nghiệm + số dán trong nắp hộp mẫu + số toa thường bị cắt nối phía sau'."
          }
        }
      }
    };
  }
};
