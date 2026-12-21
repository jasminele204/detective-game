window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case04"] = {
  id: "case04",
  order: 4,
  noLocks: true,
  menuTitle: "Vụ 04: Con Tàu Đêm Trên Vịnh Sương Mù (Conan Hardcore)",
  build: function(variant, _legacyCode) {
    const base = {
      noLocks: true,
      tag: "HỒ SƠ #04 • DU THUYỀN CỔ 'HẢI ÂU ĐEN' • CONAN MODE",
      title: "CON TÀU ĐÊM TRÊN VỊNH SƯƠNG MÙ",
      intro: "Sương mù dày đặc nuốt chửng con tàu gỗ cải hoán 'Hải Âu Đen' đang neo đậu cách đất liền hơn 2 hải lý, sóng bộ đàm bị nhiễu rè rợn người. Nhà sưu tầm cổ vật kiêm chủ tàu trục vớt Triệu Hải (55 tuổi) vừa vớt được một chiếc bình gốm triều Minh vô giá trong chuyến lặn chiều nay. Đúng 23:30, thấy ông mãi không trở lên boong, cả nhóm xuống khoang kỹ thuật hẹp sát hầm máy (nơi đặt két đồng đựng cổ vật, hệ thống van ống hơi sưởi và giá bình khí lặn dự phòng) thì thấy cánh cửa thép bị khép chặt chốt ngoài. Khi mở chốt xông vào, sàn sắt ẩm ướt đọng hơi lạnh mờ đục, ông Hải đã tử vong cạnh chiếc bình khí lặn dự phòng lăn lóc, còn mép khóa chiếc két đồng sát vách ngăn ngoài có vài vết xước mới như vừa bị cạy dở.",
      timeline: [
        "20:00 — Tàu neo đậu cố định giữa vịnh sương mù sau chuyến lặn chiều; cả 4 người (Tuấn, Châu, Nghĩa, My) dùng bữa tối cùng ông Hải tại phòng ăn boong chính.",
        "21:20 — Ông Hải uống rượu rum mạnh, tuyên bố giữ độc quyền món cổ vật vừa trục vớt và bóng gió sáng mai cập bờ sẽ lật lại 'sự cố đứt dây khí 6 năm trước' lẫn việc sang tên con tàu.",
        "21:50 — Ông Hải xách đèn pin đi xuống khoang kỹ thuật hẹp để kiểm tra thiết bị lặn, van ống sưởi và két đồng trước giờ ngủ.",
        "22:30 — Tiếng còi sương mù trên boong lái đột ngột hú vang kéo dài 15 giây đầy ám ảnh giữa đêm không một bóng tàu.",
        "23:30 — Mọi người gọi cửa khoang kỹ thuật không thấy đáp, mở chốt ngoài phát hiện thi thể ông Hải."
      ],
      suspects: [
        { id: "Tuan", name: "Tuấn (Thuyền trưởng kiêm thợ máy)", desc: "Gắn bó 10 năm với con tàu nhưng đang vướng mâu thuẫn tiền chia cổ vật và tin đồn ông Hải định bán thanh lý tàu. Thông thạo nhất hệ thống ống dẫn hơi sưởi, van áp suất hầm máy và bảng điều khiển cabin lái." },
        { id: "Chau", name: "Châu (Chuyên gia thẩm định cổ vật)", desc: "Bị ông Hải lật kèo bán món cổ vật cho đầu mối khác. Mang theo bộ dụng cụ mở khóa tinh xảo trong vali và từng tỏ ra rất lúng túng khi được hỏi về vết xước trên mép két đồng." },
        { id: "Nghia", name: "Nghĩa (Thợ lặn trưởng)", desc: "Em trai người thợ lặn tử nạn trong chuyến trục vớt 6 năm trước của ông Hải. Chịu trách nhiệm trực tiếp nạp khí, bảo dưỡng toàn bộ bình khí lặn trên tàu và hay giấu chuyện rời phòng ăn lúc khuya." },
        { id: "My", name: "My (Thư ký riêng của ông Hải)", desc: "Giữ sổ sách chi phí, mang theo vỉ thuốc ngủ kê đơn (đã thiếu 2 viên) vì say sóng nặng. Gần đây bị ông Hải nghi ngờ lén sao chép chứng từ giao dịch cổ vật vào thiết bị lưu trữ riêng." }
      ],
      methods: [
        { id: "SteamLock", label: "Chốt chêm cửa thép khoang máy rồi xả van hơi nước áp suất cao gây sốc nhiệt bỏng đường thở" },
        { id: "DiveGas", label: "Bơm pha khí gây mê đậm đặc vào bình khí lặn dự phòng khi nạn nhân ngậm thử van thở" },
        { id: "RumSedative", label: "Pha quá liều thuốc ngủ vào bình rượu rum rồi đẩy nạn nhân xuống khoang máy" }
      ],
      motives: [
        { id: "Artifact", label: "Chiếm đoạt món cổ vật triều Minh vô giá và giữ lấy phần chia trục vớt / giá trị con tàu" },
        { id: "DiveRevenge", label: "Trả thù vụ cắt dây khí khiến anh trai tử nạn 6 năm trước và ngăn bị đổ tội che đậy án cũ" },
        { id: "Blackmail", label: "Bịt miệng việc đánh cắp sổ sách giao dịch cổ vật hoặc ngăn bị tố cáo phạm pháp" }
      ],
      locations: [
        { id: "loc1", name: "1. Khoang kỹ thuật hẹp, két đồng, van hơi & thi thể ông Hải" },
        { id: "loc2", name: "2. Hành lang hầm máy, van phụ ngoài cửa & cầu thang boong" },
        { id: "loc3", name: "3. Giá bình khí lặn, máy nén khí & tủ y tế hàng hải" },
        { id: "loc4", name: "4. Cabin lái (còi sương mù), boong sau & hành lý Châu, My" },
        { id: "loc5", name: "5. Phòng ăn boong chính, bình rượu rum & phòng làm việc ông Hải" }
      ]
    };

    if (variant === "A") {
      return {
        ...base,
        solution: { suspect: "Tuan", method: "SteamLock", motive: "Artifact" },
        fullTruth: "<strong>Tuấn (Thuyền trưởng kiêm thợ máy)</strong> là hung thủ — khi biết ông Hải vừa ký đặt cọc bán tàu 'Hải Âu Đen' lẫn món cổ vật triều Minh và gạt bỏ toàn bộ phần chia 10 năm của mình, Tuấn lén <strong>tráo bình gốm thật bằng bản giả nhẹ hơn</strong>, chờ lúc <strong>22:10</strong> thì dùng cờ-lê chêm cứng chốt thép khoang máy rồi <strong>xả van phụ bơm hơi nước quá nhiệt 110°C</strong> làm ông Hải sốc nhiệt bỏng đường thở lúc <strong>22:15</strong>; đến <strong>22:29</strong> hắn bật chế độ còi sương mù hẹn trễ 60 giây trên cabin lái để tiếng còi 22:30 át tiếng xả áp và rút thanh chêm cửa.",
        deductionSteps: [
          "Loại trừ khí gây mê bình lặn (DiveGas) &amp; thuốc ngủ rượu rum (RumSedative): Bình khí lặn dự phòng #03 cạnh thi thể vẫn đầy áp suất (~200 bar), đầu ngậm van thở phủ lớp bụi muối khô nguyên vẹn; trong khoang miệng không có vết hằn răng hay vụn cao su. Bình rượu rum và mẫu máu đều âm tính thuốc ngủ lẫn khí gây mê Halothane; vỉ thuốc ngủ thiếu 2 viên của My khớp đúng đơn chống say sóng kê cách đây 4 ngày.",
          "Khẳng định thủ pháp (SteamLock): Vách sắt bên trong khoang kỹ thuật còn ấm nóng, sơn quanh đầu xả hơi phồng rộp mới, mặt trong cửa thép đầy vết cào móng tay dính vảy sơn xanh; niêm mạc hầu họng và khí quản nạn nhân phồng rộp bỏng nhiệt độ 2 do hít hơi nước trên 100°C. Bên ngoài hành lang, ốc đồng van xả phụ 110°C có vết cờ-lê mới loáng và thanh chốt cửa in vết sắt chêm ép.",
          "Loại trừ Châu (nghi phạm thế thân #1): Châu ban đầu nói dối rồi mới thú nhận lén xuống tiền sảnh khoang kỹ thuật lúc 22:02 định cạy mép két đồng (gây vết xước cửa két) khi ông Hải khuất sau vách buồng van; nhưng lúc 22:05 nghe tiếng ông Hải gọi gắt 'Ai ở góc két đấy?!' nên chụp vội ảnh tối rồi chạy lên boong. Chính bức ảnh lúc 22:05 (sàn khô, không hơi nước) xác nhận ông Hải còn sống trước khi Châu về phòng ăn cùng cả nhóm lúc 22:08.",
          "Loại trừ My (nghi phạm thế thân #2): My giấu chuyện lén sao lưu sổ sách giao dịch vào USB lúc 21:40 để phòng thân, nhưng camera phòng ăn ghi rõ cô ngồi liên tục cùng Châu và Nghĩa từ 22:09 đến 22:35; ghi chú trên bàn ông Hải cũng chỉ đề 'cho nghỉ việc êm nếu trả USB'.",
          "Loại trừ Nghĩa (nghi phạm thế thân #3): Nghĩa rất thù ghét ông Hải và ban đầu giấu chuyện rời phòng ăn lúc 21:58–22:07 ra khu máy nén (làm ướt mũi giày) để lấy lại cuộn giấy chứng từ cũ của anh trai. Nhưng anh quay vào phòng ăn lúc 22:08 và nằm trọn trong góc camera từ 22:09 đến 22:35; hồ sơ bàn làm việc còn ghi rõ ông Hải dự định sáng mai giao bản gốc kết luận tai nạn dây khí do san hô cứa đứt 6 năm trước để minh oan cho anh trai Nghĩa.",
          "Bắt lỗi Tuấn (chuỗi 4 chi tiết nhỏ giao nhau): (1) Đôi găng tay amiăng chống nhiệt cỡ lớn giấu sau cuộn dây neo chung bị cháy sém lòng bàn tay, khớp vết bỏng hơi nước mảnh 3 cm ngay mép cổ tay áo trái Tuấn cố tình cài kín giữa hầm máy nóng bức; (2) Cảm biến nhiệt độ khoang kỹ thuật vọt 28°C → 98°C đúng lúc 22:10, duy trì qua mốc tim ngừng đập 22:15 rồi hạ nhanh lúc 22:30; (3) Tuấn khai canh radar cabin lái suốt 22:05–22:35 và tự tay kéo còi vì 'thấy nhiễu giống sà lan' — mâu thuẫn hoàn toàn vì radar trống không trong 5 hải lý, bảng radar không hề có thao tác từ 22:07–22:28, còi 22:30 chạy bằng chế độ hẹn trễ 60 giây bật lúc 22:29, và cảm biến nắp cầu thang nối cabin–hầm máy nhảy đúng 4 lượt (22:09 xuống, 22:17 lên, 22:29 xuống, 22:32 lên); (4) Hồ sơ trên bàn làm việc có biên nhận đặt cọc bán thanh lý cả tàu 'Hải Âu Đen' lẫn cổ vật (cắt trắng phần chia 20% của Tuấn), trong khi chiếc bình gốm trong két đồng nhẹ hơn hồ sơ thẩm định 0,6 kg (1,8 kg so với 2,4 kg) và bốc mùi keo dán men mới!"
        ],
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm khoang máy & dấu vết cơ khí",
            brief: "Bạn phụ trách kiểm tra hệ thống van hơi nước, chốt cửa thép, bình khí lặn, két đồng và góc khuất trên tàu.",
            secret: "Đừng dừng ở vết xước lộ liễu trên két đồng hay chiếc USB trong túi My — trong một khoang máy kín hơi, chính bức tường và ổ van bên ngoài mới kể lại sự thật.",
            clues: {
              loc1: "Bức tường sắt bên trong khoang kỹ thuật tuy đã nguội bớt nhưng vẫn ấm nóng bất thường, lớp sơn quanh đầu xả hơi phụ bị phồng rộp tươi mới và nước ngưng tụ đọng thành giọt kín trần. Mặt trong cánh cửa thép có nhiều vết cào móng tay hoảng loạn. Riêng chiếc két đồng ở vách ngoài thực tế chỉ khép hờ (mép khóa còn vết xước cạy trượt) và chiếc bình gốm bên trong có vài vệt keo men còn hăng nhẹ và khi nhấc thử thấy nhẹ bẫng hơn hẳn so với bản mô tả khối lượng 2,4 kg trong phiếu trục vớt (cân nhanh chỉ khoảng 1,8 kg).",
              loc2: "Bên ngoài hành lang đối diện cửa khoang kỹ thuật có một van xả phụ nối thẳng ống hơi nước áp suất cao 110°C vào buồng kín: đầu ốc đồng còn vết kim loại sáng loáng mới toanh vừa bị vặn bằng cờ-lê lớn! Thanh chốt cửa thép bên ngoài cũng in một vệt mài sắt mới dài khoảng 2 cm như vừa bị chêm cứng bằng thanh sắt rồi rút ra.",
              loc3: "Chiếc bình khí lặn dự phòng #03 lăn cạnh thi thể vẫn đầy nguyên áp suất (~200 bar), đầu cao su van thở còn bám lớp bụi muối khô nguyên vẹn — chưa hề có dấu hiệu ai ngậm thử ống thở tối nay. Tủ y tế hàng hải còn nguyên niêm phong các lọ thuốc gây mê dự phòng.",
              loc4: "Trong vali của Châu đúng là có bộ dụng cụ mở khóa tinh xảo; túi áo My có vỉ thuốc ngủ thiếu 2 viên (mua 4 ngày trước) và một chiếc USB nhỏ. Khi soi đèn sau cuộn dây neo chung ở góc hành lang máy (gần lối lên cabin lái), bạn phát hiện một đôi găng tay vải amiăng chống nhiệt cỡ lớn hơi ẩm, lòng bàn tay ám vệt cháy sém mới và thoảng mùi dầu máy hầm nóng. Châu (dáng mảnh) và My đều có cỡ tay nhỏ hơn hẳn, còn đôi găng cao su lặn của Nghĩa vẫn treo khô trên giá.",
              loc5: "Trên bàn làm việc trong phòng ông Hải có 3 tập giấy: (1) Biên nhận đặt cọc ký chiều nay bán thanh lý cả con tàu 'Hải Âu Đen' lẫn món cổ vật triều Minh vào thứ Hai tới, kẹp tờ tính chia lợi nhuận gạch thẳng phần 20% công trục vớt 10 năm của thuyền trưởng xuống 0 đồng; (2) Hồ sơ giám định cũ của Cảnh sát biển ghi rõ vụ đứt dây khí 6 năm trước là 'cạnh san hô sắc cứa đứt' kèm giấy nhắn sáng mai giao bản gốc minh oan cho Nghĩa; (3) Ghi chú nháp về chiếc USB của My: 'chỉ cần thu lại và cho nghỉ việc êm, không làm lớn chuyện'."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (bỏng hơi nước, khí gây mê hay thuốc ngủ) và xác định khung giờ chết.",
            secret: "Sàn khoang máy ẩm ướt rất dễ khiến người ta đoán nhầm — chỉ cần nhìn sâu vào niêm mạc đường thở và vết sơn trong móng tay là biết ngay nạn nhân chết thế nào.",
            clues: {
              loc1: "Kết luận đanh thép: Toàn bộ vùng da mặt, cổ, đặc biệt là niêm mạc mũi, hầu họng và khí quản nạn nhân bị PHỒNG RỘP BỎNG NHIỆT CẤP ĐỘ 2 — dấu hiệu điển hình của việc hít phải hơi nước quá nhiệt trên 100°C trong không gian đóng kín gây phù nề thanh quản và sốc nhiệt tử vong! Dựa theo thân nhiệt trực tràng và mức co cứng, nạn nhân tử vong trong khoảng 22:13–22:18 (trước tiếng còi sương mù 22:30 khoảng 15 phút).",
              loc2: "Đầu các ngón tay ông Hải đỏ rộp nhiệt nhẹ; kẹt sâu dưới mép móng tay phải dính các vảy sơn xanh li ti khớp màu sơn mặt trong cánh cửa thép do cố đập và cào cửa cầu cứu trong bóng tối.",
              loc3: "Mẫu máu nhanh của nạn nhân hoàn toàn âm tính với chất gây mê bay hơi Halothane và thuốc an thần liều cao. Trong khoang miệng nạn nhân không có vết cắn hay vụn cao su từ van thở lặn. Vỉ thuốc ngủ của My là loại nhẹ chống say sóng liều 1 viên/tối, hai viên thiếu hoàn toàn khớp với ngày mua cách đây 4 ngày.",
              loc4: "Quan sát cổ tay 4 nghi phạm dưới ánh đèn phòng ăn: tay Châu dính bụi kim loại mịn ở ngón trỏ; tay My sạch và thơm mùi kem dưỡng; tay Nghĩa khô và ám vết muối biển cũ; riêng thuyền trưởng Tuấn cài kín khuy cổ tay áo sơ mi bảo hộ dù hầm máy nóng bức — vén nhẹ mép tay áo trái lộ ra một vệt đỏ ửng bỏng nhiệt dài khoảng 3 cm (ông ta vội bảo bị bắn nước nóng lúc pha cà phê chiều).",
              loc5: "Rượu rum còn lại trong bình trên bàn ăn và mẫu dịch dạ dày ông Hải đều hoàn toàn sạch, không có tạp chất độc tố hay thuốc an thần."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách khai thác mâu thuẫn lời khai của 4 người — ai trên con tàu đêm nay cũng đang giấu một lỗi lầm riêng.",
            secret: "Đừng vội kết tội ngay người đầu tiên bị lộ chuyện nói dối! Hãy đối chiếu lời thú nhận của họ với đúng khung giờ 22:09–22:35.",
            clues: {
              loc1: "Châu toát mồ hôi ban đầu chối đây đẩy chuyện rời phòng ăn, sau cùng thú nhận: lúc 22:02 anh có lén xuống tiền sảnh khoang kỹ thuật (giấu sau giá áo lặn) định cạy mép két đồng kiểm tra cổ vật khi thấy ông Hải đi khuất sau vách buồng van. Đúng 22:05 ông Hải quay lại gọi gắt 'Ai ở góc két đấy?!', hoảng quá Châu chụp vội 1 tấm ảnh tối rồi chạy vọt lên phòng ăn lúc 22:08.",
              loc2: "Tuấn khai rất bình tĩnh: 'Từ 22:05 đến 22:35 tôi ngồi trực ở cabin lái trên tầng một mình canh màn hình radar sương mù, không hề bước xuống cầu thang hầm máy. Đến 22:30 thấy màn hình nhiễu mờ nghi có sà lan áp mạn nên tôi tự tay kéo còi sương mù 15 giây cảnh báo'. Thế nhưng ông Hải trước đó từng dặn cả tàu: hệ thống radar mới hiếm khi nhiễu giả nếu không có vật cản thật!",
              loc3: "Nghĩa ban đầu nói dối là ngồi lì ở phòng ăn suốt từ 21:30, nhưng khi bị soi mũi giày ẩm ướt mới gắt gỏng thú nhận: từ 21:58 đến 22:07 anh có lẻn ra khu máy nén sau lái lục tìm lại mảnh giấy ghi số serial bình lặn năm xưa của anh trai vì sợ ông Hải tiêu hủy. Anh quay lại phòng ăn lúc 22:08 và ngồi đối diện Châu, My suốt tới 22:35.",
              loc4: "My khóc nấc thừa nhận lúc 21:40 cô đã lén chép sổ sách giao dịch cổ vật vào USB để giữ làm bằng chứng lương thưởng (vì sợ bị quỵt), rồi uống 2 viên thuốc ngủ liều nhẹ chống say sóng trước khi ra ngồi phòng ăn. Cả My, Châu và Nghĩa đều xác nhận cả ba người ngồi chung bàn phòng ăn liên tục từ 22:09 đến 22:35 — chỉ riêng Tuấn biến mất ở tầng cabin lái!",
              loc5: "Khi được hỏi về chiếc bình gốm triều Minh, Tuấn thoáng chựng lại một giây rồi khẳng định chắc nịch 'từ chiều tới giờ không ai rời tay khỏi chìa khóa két' — đồng thời buột miệng nhắc tới 'hạn bàn giao thứ Hai tới và chuyện gạch sạch 20% công trục vớt 10 năm của tôi'. Thực tế lúc 21:20 ông Hải mới chỉ bóng gió chung chung việc 'sang tên con tàu', chưa từng công khai ngày thứ Hai hay con số cắt sạch 20%!"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Cảm biến nồi hơi, radar & dữ liệu tàu",
            brief: "Bạn phụ trách đọc cảm biến nhiệt độ hầm máy, log radar, công tắc cabin lái và camera phòng ăn boong chính.",
            secret: "Bộ định tuyến vệ tinh bị nhiễu giữa vịnh sương mù nhưng toàn bộ cảm biến nội bộ và nhật ký nút bấm trên tàu vẫn ghi chính xác đến từng giây!",
            clues: {
              loc1: "Cảm biến nhiệt độ gắn trần khoang kỹ thuật ghi nhận nhiệt độ tăng vọt bất thường từ 28°C lên 98°C đúng lúc 22:10, duy trì nóng rát qua mốc đồng hồ sức khỏe ông Hải ngừng nhịp tim vào đúng 22:15 (trước tiếng còi 22:30 đúng 15 phút), rồi sụt giảm nhanh chóng ngay sau 22:30:02 khi có thao tác xả áp hồi hơi!",
              loc2: "Nhật ký cảm biến nắp cầu thang kỹ thuật nối trực tiếp giữa cabin lái và hành lang hầm máy ghi nhận đúng 4 lần bật mở đáng ngờ: 22:09 (đi xuống), 22:17 (đi lên), 22:29 (đi xuống) và 22:32 (đi lên) — bóc trần hoàn toàn lời khai 'ngồi lì cabin lái không xuống hầm máy' của Tuấn!",
              loc3: "Bức ảnh chụp vội lúc 22:05 trong máy Châu (lưu dấu giờ ngoại tuyến gốc) xác nhận góc két đồng lúc đó hơi xước, sàn thép khoang kỹ thuật hoàn toàn khô ráo và không hề có sương hơi nước nóng hay tiếng còi nào. Nhật ký máy nén khí lặn báo lần nạp cuối cùng là 14:00 chiều nay, không có hoạt động xả nạp lạ buổi tối.",
              loc4: "Log radar hàng hải đập tan lời bào chữa của Tuấn: trong bán kính 5 hải lý suốt khung 22:15–22:45 HOÀN TOÀN KHÔNG có bất kỳ tàu hay sà lan nào khác, và các núm chỉnh màn hình radar trong cabin lái KHÔNG hề được chạm tới từ 22:07 đến 22:28! Đặc biệt, tiếng còi sương mù lúc 22:30:00 không phải do kéo tay trực tiếp mà được kích hoạt bằng nút 'thổi thử tự động trễ 60 giây' bấm sẵn từ lúc 22:29!",
              loc5: "Camera an ninh góc phòng ăn boong chính ghi hình đầy đủ Châu, Nghĩa và My ngồi chung trong khung hình liên tục từ 22:09 đến 22:35 — cả ba hoàn toàn ngoại phạm trong đúng phút án mạng!"
            }
          }
        }
      };
    }

    // NHÁNH B: NGHĨA (THỢ LẶN TRƯỞNG) — BƠM KHÍ GÂY MÊ VÀO BÌNH LẶN #03 — TRẢ THÙ ANH TRAI
    return {
      ...base,
      solution: { suspect: "Nghia", method: "DiveGas", motive: "DiveRevenge" },
      fullTruth: "<strong>Nghĩa (Thợ lặn trưởng)</strong> là hung thủ — sau khi ông Hải bóng gió sẽ lật lại vụ tai nạn dây khí 6 năm trước và đổ vấy lỗi bảo dưỡng lên đầu Nghĩa, lúc <strong>21:35</strong> Nghĩa lấy trộm lọ thuốc gây mê bay hơi Halothane trong tủ y tế bơm nạp nồng độ cực cao vào <strong>bình khí lặn dự phòng #03</strong>. Đúng <strong>22:18</strong>, ông Hải theo thói quen xuống kiểm tra ngậm van thở thử áp suất và gục chết vì suy hô hấp cấp lúc <strong>22:20</strong>; đến <strong>22:29</strong> Nghĩa bật chế độ còi sương mù hẹn trễ 60 giây ngoài hành lang rồi lẻn xuống xả nốt khí dư thừa trong bình và nới lỏng khớp nước làm mát giả ẩm ướt hầm máy.",
      deductionSteps: [
        "Loại trừ bỏng hơi nước (SteamLock) &amp; thuốc ngủ rượu rum (RumSedative): Vách sắt khoang kỹ thuật mát lạnh, sơn quanh ống hơi nước nguyên vẹn, cảm biến nhiệt độ ổn định 26–27°C suốt đêm và ốc van xả phụ ngoài hành lang bám đầy rỉ dầu cũ chưa hề có vết cờ-lê. Niêm mạc hầu họng nạn nhân không có vết bỏng nhiệt; bình rượu rum và dạ dày âm tính hoàn toàn thuốc ngủ.",
        "Khẳng định thủ pháp (DiveGas): Mẫu khí phế nang và máu nạn nhân dương tính cực mạnh với chất gây mê bay hơi Halothane gây liệt trung khu hô hấp; kẽ răng hàm còn dính vụn cao su đen từ đầu ngậm van thở. Bình khí lặn dự phòng #03 cạnh thi thể bị tụt gần cạn (dưới 20 bar dù nạp 200 bar lúc 14:00), đầu ống nạp máy nén thoảng mùi ngọt hắc dung môi và tủ y tế mất đúng 1 lọ Halothane!",
        "Loại trừ Tuấn (nghi phạm thế thân #1): Tuấn ban đầu giấu chuyện xuống hành lang lúc 21:56–22:06 để siết tạm khớp nước làm mát bị rỉ (gây vũng nước trên sàn) vì sợ bị nghi oan, nhưng anh quay lên phòng ăn lúc 22:08 và nằm gọn trong camera cùng Châu, My từ 22:09 đến 22:35 — hoàn toàn ngoại phạm đúng phút 22:20! Trên bàn ông Hải cũng chưa ký giấy bán tàu nào, còn tay Tuấn sạch không bỏng hơi.",
        "Loại trừ Châu (nghi phạm thế thân #2): Châu lén xuống cạy mép két đồng lúc 22:02–22:06 nhưng bất thành (bình gốm triều Minh vẫn nguyên vẹn bên trong két), nghe tiếng ông Hải gọi từ góc khuất lúc 22:05 (chứng tỏ lúc đó chưa ngộ độc) rồi chạy lên phòng ăn. Camera ghi nhận Châu ngồi cùng Tuấn, My suốt 22:09–22:35.",
        "Loại trừ My (nghi phạm thế thân #3): My giấu việc chép sổ sách vào USB lúc 21:40 và uống 2 viên thuốc ngủ chống say sóng (đơn mua 4 ngày trước), nhưng camera phòng ăn chứng minh cô có mặt liên tục suốt 22:09–22:35; rượu rum và dạ dày nạn nhân không có dấu vết an thần.",
        "Bắt lỗi Nghĩa (chuỗi 4 chi tiết nhỏ giao nhau): (1) Nghĩa khai 21:28–21:48 và 22:14–22:32 chỉ ra boong sau kiểm tra dây neo vì gió lớn — mâu thuẫn hoàn toàn vì đèn cảm biến boong sau KHÔNG hề bật trong khung 22:12–22:32, trong khi nhật ký máy nén khí lặn báo mở van nạp phụ lúc 21:35 và cảm biến áp suất nội bộ khoang kỹ thuật ghi nhận tiếng xì khí áp cao kéo dài đúng 22:30:02; (2) Công tắc còi sương mù tự động trễ 60 giây đặt ở bảng điện hành lang ngoài cabin lái (chỗ Nghĩa đi ngang) được bấm lúc 22:29 — khớp việc Tuấn ngồi dưới phòng ăn không chạm tới còi; (3) Trên kẽ da ngón cái phải của Nghĩa có vết rộp trắng bỏng lạnh nhẹ (đặc trưng rò khí nén áp cao) và góc chiếc khăn lau chung sau máy nén vướng mùi ngọt hắc trùng lọ Halothane mất tích; (4) Trong hộc tài liệu khóa của ông Hải lưu đoạn dây khí bị cắt khía bằng dao 6 năm trước cùng bản thảo báo cáo sáng mai định đổ tội 'bảo dưỡng cẩu thả' lên tổ thợ lặn!"
      ],
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm khoang máy & dấu vết cơ khí",
          brief: "Bạn phụ trách kiểm tra hệ thống van hơi nước, bình khí lặn, máy nén khí, tủ y tế và tài liệu văn phòng.",
          secret: "Đừng để vũng nước lạnh dưới sàn sắt và bộ đồ nghề của thuyền trưởng dẫn mũi — hãy kiểm tra xem áp suất bình khí lặn cạnh thi thể có khớp sổ bảo dưỡng không!",
          clues: {
            loc1: "Bức tường sắt khoang kỹ thuật hoàn toàn mát lạnh, lớp sơn quanh đầu xả hơi nước nguyên vẹn không hề phồng rộp; mặt trong cửa thép không có vết móng tay cào xước. Vũng nước dưới sàn chỉ chảy rỉ từ một khớp nối ống nước làm mát vặn chưa kín tay. Điều bất thường nhất là chiếc bình khí lặn dự phòng #03 lăn cạnh xác lại tụt áp suất xuống dưới 20 bar dù biên bản chiều nay ghi vừa nạp đầy 200 bar! Khối két đồng tuy bị xước mép nhưng chưa bật chốt, món cổ vật triều Minh thật bên trong vẫn nguyên vẹn (khớp đúng 2,4 kg).",
            loc2: "Van xả phụ ống hơi nước 110°C ngoài hành lang phủ dày bụi dầu cũ và rỉ sét cứng — hoàn toàn không có vết cờ-lê mới vặn. Thanh chốt cửa thép bên ngoài chỉ khép bình thường, không có vệt mài sắt của thanh chêm ép chặt.",
            loc3: "Kiểm tra cụm máy nén khí nạp bình lặn: đầu nối ống nạp phụ phảng phất mùi dung môi ngọt hăng rất lạ. Nhét dưới gầm bồn rửa tay chung ngay cạnh máy nén là một góc khăn lau ẩm có vệt dầu nhạt và mùi ngọt hắc tương tự. Mở tủ y tế hàng hải thấy thiếu đúng 1 lọ chất gây mê bay hơi dự phòng (Halothane dùng sơ cứu/gây mê sinh vật biển lớn), dòng ghi xuất kho để trống không chữ ký.",
            loc4: "Trong vali của Châu có bộ đồ cạy khóa; trong túi My có vỉ thuốc ngủ thiếu 2 viên (mua 4 ngày trước) và chiếc USB sao chép giấy tờ. Đôi găng tay amiăng chống nhiệt trên giá khoang máy hoàn toàn sạch sẽ, không cháy sém. Dây neo ngoài boong sau vẫn buộc chéo lớp bụi muối cũ, không có dấu kéo siết mới.",
            loc5: "Trong hộc tủ tài liệu khóa riêng ở phòng làm việc ông Hải (mới mở niêm phong), bên cạnh xấp hồ sơ đóng dấu mật cất một mảnh dây khí lặn cũ có vết cứa bằng lưỡi dao sắc phẳng lì — kẹp cùng bản nháp đơn tường trình định nộp cảng vụ sáng mai quy toàn bộ trách nhiệm sự cố chết người 6 năm trước thành 'lỗi kiểm tra bảo dưỡng cẩu thả của thợ lặn trưởng'! Không hề có giấy đặt cọc bán tàu 'Hải Âu Đen' nào trong hồ sơ."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (bỏng hơi nước, khí gây mê hay thuốc ngủ) và xác định chính xác khung giờ chết.",
          secret: "Cảnh báo nghề nghiệp: Sàn hầm máy ẩm ướt rất dễ khiến người ta ngộ nhận sốc nhiệt hơi nước — chỉ niêm mạc đường thở và khí tồn lưu trong phổi mới cho câu trả lời chuẩn xác!",
          clues: {
            loc1: "Kết luận đảo ngược tình thế: Toàn bộ da mặt, cổ và niêm mạc mũi họng, khí quản nạn nhân HOÀN TOÀN KHÔNG có vết bỏng nhiệt hay phồng rộp hơi nước! Ngược lại, trong kẽ răng hàm trên dính lại vài vụn cao su đen nhỏ giống chất liệu đầu ngậm van thở lặn; mẫu khí phế nang và máu dương tính cực mạnh chất gây mê bay hơi Halothane ở nồng độ làm liệt trung khu hô hấp! Dựa theo thân nhiệt, nạn nhân ngừng thở trong khoảng 22:18–22:22 (khoảng 10 phút trước tiếng còi 22:30).",
            loc2: "Lấy mẫu khí hiếm hoi còn đọng trong bình khí lặn dự phòng #03 cạnh thi thể: xì ra mùi ngọt hăng đặc trưng của Halothane pha đậm trong oxy nén!",
            loc3: "Bình rượu rum trên bàn ăn và mẫu dịch dạ dày nạn nhân hoàn toàn sạch, âm tính với thuốc ngủ và độc chất tiêu hóa. Vỉ thuốc ngủ của My là loại nhẹ kê đơn chống say sóng 4 ngày trước.",
            loc4: "Quan sát kỹ bàn tay 4 nghi phạm dưới ánh đèn: tay Tuấn chỉ dính ít dầu nhớt khô (hoàn toàn sạch vết bỏng hơi nước); tay Châu có vết bụi kim loại mịn ở ngón trỏ; tay My sạch; riêng vùng kẽ da ngón cái và gốc ngón trỏ tay phải của Nghĩa có một mảng da trắng bệch bong nhẹ kiểu bỏng lạnh do khí nén áp cao xì sát da (anh ta chống chế là quệt cạnh khóa sắt lạnh ngoài boong).",
            loc5: "Khóe mũi và bờ môi nạn nhân hoàn toàn không có vết trầy hay dấu bị bịt ép cơ học; đầu ngón tay sạch bóng vảy sơn xanh cửa thép."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách khai thác mâu thuẫn lời khai của 4 người — ai trên tàu cũng đang sợ một sự thật riêng bị phơi bày.",
          secret: "Cả Tuấn, Châu lẫn My đều có lý do để nói dối hoặc trả lời lúng túng — đừng nhầm nỗi sợ mất việc với hành vi sát nhân!",
          clues: {
            loc1: "Châu toát mồ hôi thú nhận 22:02 anh lén xuống tiền sảnh khoang kỹ thuật định cạy két đồng kiểm tra cổ vật khi ông Hải đứng khuất sau vách, nhưng đúng 22:05 nghe tiếng ông Hải ho khan và gọi gắt từ góc xa nên chụp vội 1 tấm ảnh tối rồi bỏ chạy lên boong lúc 22:08 (két vẫn chưa mở được).",
            loc2: "Thuyền trưởng Tuấn ban đầu lúng túng né tránh chuyện rời phòng ăn lúc 21:56–22:06, sau mới thú thật anh chỉ xuống kiểm tra và siết tạm khớp ống nước làm mát đang rỉ (vì sợ nếu báo hỏng máy ông Hải sẽ cắt lương/trách phạt), nhưng lúc 22:08 anh đã quay lên phòng ăn ngồi cùng Châu và My suốt tới 22:35! Tuấn khẳng định chắc nịch mình không hề bấm còi sương mù lúc 22:30, đồng thời nhắc lại một chi tiết đắt giá: 'Tối nào trước khi đi ngủ tầm 22:18 ông Hải cũng tự xuống ngậm thử 3–4 hơi bình khí lặn dự phòng!'",
            loc3: "My khóc thừa nhận lén copy sổ sách vào USB lúc 21:40 và uống 2 viên thuốc ngủ chống say sóng trước khi ra bàn ăn ngồi chung cùng Tuấn và Châu từ 22:09 đến 22:35. Duy nhất Nghĩa rời bàn phòng ăn 2 lần: từ 21:28 đến 21:48 (ngay sau bữa tối nghe ông Hải dọa lật vụ 6 năm trước) và từ 22:14 đến 22:32!",
            loc4: "Khi hỏi Nghĩa đi đâu trong hai khoảng trống đó, anh lạnh lùng đáp: 'Tôi chỉ ra boong sau cột lại dây neo và kiểm tra phao vì sương dày, không hề chạm vào máy nén hay đi ngang bảng điện hành lang'. Khi bị nhắc tới tiếng còi lúc 22:30, Nghĩa nhíu mày khẳng định mình đứng ngoài mạn tàu chẳng nghe thấy ai đi qua hành lang cabin.",
            loc5: "Nhắc đến cái chết của anh trai 6 năm trước, vẻ mặt Nghĩa thoáng đanh lại rồi lập tức hạ giọng giữ bình tĩnh: 'Chuyện cũ qua lâu rồi, chẳng ai chứng minh được ông Hải cắt dây khí — nhưng nếu sáng mai ông ta định đổ trách nhiệm cho tôi trước cảng vụ thì tôi cũng không ngồi yên chịu oan'."
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Cảm biến hầm máy, máy nén khí & camera",
          brief: "Bạn phụ trách đọc dữ liệu cảm biến nhiệt độ, đồng hồ sức khỏe nạn nhân, log máy nén khí và đèn cảm biến boong sau.",
          secret: "Những con số tự động của máy nén khí và đèn boong sau sẽ kiểm chứng xem ai thật sự đang đứng ngoài mưa sương lúc 22:20!",
          clues: {
            loc1: "Cảm biến nhiệt độ khoang kỹ thuật ổn định phẳng lì suốt đêm ở mức 26–27°C (bác bỏ hoàn toàn giả thuyết xả hơi nước nóng!). Trong khi đó, đồng hồ sức khỏe trên tay ông Hải ghi nhận chỉ số oxy máu (SpO2) tụt thẳng đứng lúc 22:18 và tim ngừng đập vĩnh viễn vào đúng 22:20 (chính xác 10 phút trước tiếng còi sương mù 22:30).",
            loc2: "Đồng hồ điều khiển điện tử của máy nén khí lặn ghi nhận một lượt mở van nạp phụ bất thường vào lúc 21:35 (nằm gọn trong khung 21:28–21:48 khi Nghĩa rời phòng ăn!), đồng thời cảm biến áp suất và độ ẩm khí nén trong khoang kỹ thuật bắt trọn một đợt xì khí áp cao kéo dài ~12 giây ngay đúng lúc 22:30:02 (trùng khớp thời điểm còi sương mù hú át tiếng)!",
            loc3: "Nhật ký bảng điện cabin lái vạch rõ tiếng còi sương mù 15 giây lúc 22:30 không được bấm từ trong cabin, mà được kích hoạt bằng công tắc 'thổi thử tự động trễ 60 giây' gắn ngay hành lang ngoài cabin lái (lối tắt từ boong xuống khoang máy) vào đúng lúc 22:29!",
            loc4: "Điểm mấu chốt bẻ gãy ngoại phạm của Nghĩa: cảm biến đèn tự động ngoài boong sau (khu vực dây neo tàu) KHÔNG hề bật sáng lần nào suốt từ 22:12 đến 22:32 — vạch trần hoàn toàn lời khai 'đứng cột dây neo ngoài boong sau'!",
            loc5: "Camera an ninh góc phòng ăn boong chính ghi hình rõ nét Tuấn, Châu và My ngồi cùng nhau liên tục từ 22:09 đến 22:35 (kèm ảnh Châu chụp lúc 22:05 xác nhận sàn chỉ hơi ẩm nhẹ từ khớp nước làm mát, két đồng chưa bị cạy bung) — cả ba hoàn toàn ngoại phạm trong đúng khung giờ gây án và xả khí!"
          }
        }
      }
    };
  }
};