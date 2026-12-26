/*
FORMAT V1 - QUY CHUAN NOI DUNG CASE (danh cho nguoi viet case, khong hien trong game)
- Giu nguyen id/order/noLocks/formatVersion/menuTitle/build(variant, legacyCode).
- Moi nhanh co solution, fullTruth, deductionSteps, roles (detective/forensic/profiler/cyber).
- Moi role co badge/title/brief/secret va dung 5 clues: loc1..loc5.
- Base chung: intro, timeline, suspects, methods, motives, locations; 2 nhanh co logic rieng.
- Moi nghi pham: dong co, co hoi, dau vet bat loi va loi giai thich thay the.
- Manh moi khong tu ket toi; phai ghep it nhat 2 chuyen mon va 2 khu vuc.
- Timeline, vat chung, loi khai, ket luan phai khop; khong them su kien sieu nhien thanh chung cu.
- Giong van ngan, doi thuong, khong ghi dap an hay quy tac random tren giao dien.
*/
window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case01"] = {
  id: "case01",
  order: 1,
  noLocks: true,
  formatVersion: "v1",
  menuTitle: "Vụ 01: Đêm Mưa Ở Nhà Gỗ",
  build: function(variant, _legacyCode) {
    const base = {
      noLocks: true,
      tag: "HỒ SƠ #01 • NHÀ GỖ RỪNG THÔNG",
      title: "ĐÊM MƯA TẠI NHÀ GỖ BỊ CÔ LẬP",
      intro: "Đêm mưa, đường vào nhà gỗ bị đất đá chặn kín. Trần Quân mời bốn người từng liên quan vụ sập công trình ba năm trước tới nói chuyện lần cuối. Sáng mai, ông định ký xác nhận để gửi đi một loạt hồ sơ. 22:00, họ phá cửa phòng áp mái khóa từ bên trong. Ông Quân nằm cạnh cửa sổ hé mở, móng tay cào xước sàn. Ly vang đổ, cốc gừng còn trên bàn. Lò sưởi đã tắt. Dưới nhà, điện chập chờn; từ ống gió vang ra tiếng gõ đều như có ai đang sửa gì bên ngoài.",
      timeline: [
        "19:00 — Ông Quân ăn tối với Hoàng, Linh, Phát và Trang. Bốn người đều biết 08:00 sáng mai ông Quân sẽ ký duyệt hồ sơ.",
        "20:30 — Sạt lở chắn đường. Mất sóng điện thoại. Ông Quân lên áp mái nghỉ, hẹn mọi người 22:00.",
        "20:45 — Phát nhóm lò sưởi trên áp mái rồi xuống. Không ai ở lại cùng ông Quân.",
        "21:05–21:16 — Có người lần lượt lên đưa rượu và nước gừng. Các lời khai về quãng này chưa thống nhất.",
        "21:45 — Điện trong nhà tắt. Sáu phút sau, máy dự phòng chạy lại.",
        "22:00 — Không ai trả lời tiếng gõ cửa áp mái. Bốn người phá chốt và phát hiện thi thể."
      ],
      suspects: [
        {
          id: "Hoang",
          name: "Hoàng (Đối tác cũ)",
          desc: "Nợ ông Quân 12 tỷ, có nguy cơ mất khu đất đang thế chấp. Tối đó mang rượu lên áp mái. Một khuy áo bạc trên tay phải bị mất."
        },
        {
          id: "Linh",
          name: "Linh (Vợ cũ nạn nhân)",
          desc: "Vợ cũ, đang tranh quyền nuôi con. Mang nước gừng lên áp mái. Tay có vết xước; cô nói do vướng tay vịn cầu thang."
        },
        {
          id: "Phat",
          name: "Phát (Tài xế cũ)",
          desc: "Tài xế cũ, từng chịu trách nhiệm thay ông Quân. Biết hệ thống điện và lò sưởi. Đã ra sân trong lúc mưa, giày dính bùn."
        },
        {
          id: "Trang",
          name: "Trang (Nhà báo điều tra)",
          desc: "Nhà báo từng bị ông Quân đẩy khỏi tòa soạn. Mang thuốc ngủ theo người. Có một quãng thời gian không ai xác nhận cô ở đâu."
        }
      ],
      methods: [
        { id: "PoisonDrink", label: "Pha độc chất thực vật vào đồ uống riêng" },
        { id: "COGas", label: "Can thiệp đường thoát khói khiến khí từ lò sưởi dội vào phòng" },
        { id: "SedativeOverdose", label: "Cho chất gây ngủ mạnh vào ly rượu riêng, khiến nạn nhân suy hô hấp" }
      ],
      motives: [
        { id: "M_Debt", label: "Ngăn hồ sơ đòi nợ 12 tỷ được ký gửi sáng mai" },
        { id: "M_Silence", label: "Ngăn bản ghi âm sai phạm được ký gửi sáng mai" },
        { id: "M_Revenge", label: "Trả thù tổn thất từ vụ sập công trình năm trước" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng áp mái, lò sưởi & quanh thi thể" },
        { id: "loc2", name: "2. Phòng khách, cầu thang gỗ & quầy rượu" },
        { id: "loc3", name: "3. Nhà bếp, nhà vệ sinh tầng trệt & túi đồ khách" },
        { id: "loc4", name: "4. Phòng máy phát, tường ngoài & sân sau" },
        { id: "loc5", name: "5. Phòng làm việc tầng 1 & lời khai động cơ" }
      ]
    };

    // =========================================================================
    // DU LIEU KICH BAN THU NHAT
    // Manh moi duoc phan bo qua 4 chuyen mon.
    // =========================================================================
    if (variant === "A") {
      return {
        ...base,
        solution: { suspect: "Hoang", method: "SedativeOverdose", motive: "M_Debt" },
        fullTruth: "<strong>Hoàng</strong> đã lợi dụng lúc mang rượu lên áp mái để bỏ chất gây buồn ngủ mạnh vào ly riêng của ông Quân. Anh xuống muộn hơn lời khai và đi thẳng vào nhà vệ sinh. Rượu làm tác dụng thuốc nặng thêm; ông Quân lịm dần khi ở một mình. Hoàng muốn ngăn hồ sơ đòi nợ 12 tỷ được ông Quân ký gửi sáng mai.",
        deductionSteps: [
          "Nguyên nhân: mẫu trong ly áp mái khác chai vang chung và cốc gừng. Dữ liệu khí từ lò không đủ giải thích toàn bộ hiện trường. Thời điểm tử vong chỉ nằm trong khoảng, không dùng nó làm ngoại phạm tuyệt đối.",
          "Cơ hội: cảm biến có hai lượt lên và xuống từ 21:05 đến 21:16. Lời khai Hoàng về thời gian ở áp mái không khớp hoàn toàn với lời Trang; cảm biến chỉ xác nhận có chuyển động, không xác định người.",
          "Vật chứng: khuy bạc ở áp mái khớp áo Hoàng nhưng tự nó chưa đủ. Mảnh vỉ thuốc trong nhà vệ sinh và giấy lau ẩm làm quãng Hoàng đi xuống đáng kiểm tra hơn.",
          "Gỡ nghi vấn: thuốc ngủ Trang không cùng loại; Linh mang cốc gừng sạch; Phát ngắt điện sau khoảng tử vong và ống khói không bị chặn. Họ vẫn giấu chuyện khác.",
          "Động cơ: hồ sơ đòi nợ và khu đất của Hoàng chờ ông Quân ký lúc 08:00. Ghép cơ hội, lời khai và dấu vết, nhóm có căn cứ mạnh nhất để kết luận Hoàng gây án."
        ],
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm vật chứng & dấu vết",
            brief: "Đọc dấu vết vật lý tại hiện trường, lò sưởi, nhà vệ sinh, sân sau và phòng làm việc.",
            secret: "Vật chứng chỉ có nghĩa khi biết nó ở đó từ lúc nào. Đừng bỏ qua dấu vết có thể đã xuất hiện trước án mạng.",
            clues: {
              loc1: "Trên sàn có vết cào hướng về cửa sổ. Ly vang đổ cạnh cốc gừng; thành ly còn cặn trắng mịn, cả hai đều có vết tay nhòe. Một khuy áo bạc nằm dưới bàn, nhưng không rõ rơi từ lúc nào. Miệng lò sạch, tro không tạt ngược.",
              loc2: "Trên tay vịn cầu thang có vết xước và vệt nước gừng khô. Thảm gần cửa chính dính bùn đỏ lẫn đất đen. Chai vang dưới quầy còn nửa; nút chai có dấu mở lại.",
              loc3: "Balo Trang có vỉ thuốc ngủ thiếu hai viên. Trong thùng rác nhà vệ sinh có mảnh vỉ thuốc khác, chữ trên nhãn bị xé. Tủ bếp còn một lọ thảo mộc không nhãn. Bên cạnh là giấy lau tay còn ẩm. Không thấy tên người dùng.",
              loc4: "Ống thoát khói còn mạng nhện cũ, không có dấu bị che. Găng tay dính dầu nằm cạnh máy phát. Hộp cầu dao có vết cạy mới; ngoài sân có dấu giày của ít nhất hai người.",
              loc5: "Bốn hồ sơ chờ ông Quân ký duyệt lúc 08:00: đòi nợ Hoàng, giấy giám hộ Linh, khoản bồi thường Phát và bản ghi âm của Trang. Một ngăn kéo bị lục, giấy tờ để lệch."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất",
            brief: "Phân tích nguyên nhân tử vong, độc chất, khung giờ chết và dấu vết trên cơ thể.",
            secret: "Phải tách nguyên nhân tử vong khỏi người gây ra nó. Một kết quả xét nghiệm không tự chỉ mặt hung thủ.",
            clues: {
              loc1: "Môi nạn nhân tím, không có vết đánh nhau. Mẫu máu có cồn và dấu chất gây buồn ngủ. Chỉ số khí CO không tăng. Chưa rõ thuốc được uống trước hay sau bữa tối. Giờ chết chỉ khoanh được khoảng 21:30–21:45.",
              loc2: "Trong chai vang chung không thấy chất gây buồn ngủ. Cốc gừng còn vết lạ nhưng mẫu quá ít để kết luận. Phần rượu ở ly áp mái có dấu chất gây buồn ngủ, cùng cặn trắng mịn. Thành ly bị lau, chỉ còn dấu tay không rõ nét.",
              loc3: "Thuốc trong balo Trang là loại hỗ trợ ngủ nhẹ; vỏ hộp không chứng minh bên trong còn đúng loại thuốc đó. Mảnh vỉ ở thùng rác có phần nhãn giống thuốc gây buồn ngủ, nhưng mất tên và số lô. Chưa thể biết đó là thuốc thật hay vỏ cũ.",
              loc4: "Găng tay ở máy phát chỉ dính dầu. Trên áo nạn nhân có ít tro lò cũ, nhưng đường thở không có dấu hít nhiều khói. Vết xước tay Linh không dính máu nạn nhân.",
              loc5: "Tay Phát dính dầu, tay Linh có vết xước, tay Trang còn mùi xà phòng rửa chén. Tay áo phải Hoàng sứt khuy; cả Hoàng lẫn Trang đều vừa rửa tay. Trên tay áo Hoàng có bột mịn; tay áo Linh có vệt trắng từ cốc gừng. Chưa có kết quả đối chiếu hai mẫu."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn & đối chiếu ngoại phạm",
            brief: "Nghe lời khai của 4 vị khách — ai cũng có một bí mật riêng đang cố che giấu.",
            secret: "Mọi người đều có chuyện muốn giấu. Hãy hỏi lại cùng một mốc giờ bằng hai cách khác nhau.",
            clues: {
              loc1: "Linh kể lúc mang cốc gừng lên, ông Quân đã uống vang và nói chóng mặt. Cô thấy cửa sổ còn đóng. Cô không nhớ ông có tự mở cửa sau đó hay không.",
              loc2: "Hoàng nói đưa rượu lúc 21:05 rồi xuống sau vài phút. Linh nói cô từng thấy Hoàng đứng cạnh bàn, nhưng không nhớ đó là trước hay sau bữa tối. Khi hỏi vì sao mất khuy áo, anh bảo đã mắc vào ghế từ bữa tối.",
              loc3: "Trang thú nhận lẻn vào phòng làm việc tìm USB sau 21:16. Cô nhớ một người xuống cầu thang khoảng 21:11 rồi rẽ vào nhà vệ sinh; cô nghĩ đó là Hoàng nhưng chỉ nhìn thấy lưng. Trang cũng từng dùng nhà vệ sinh trước bữa tối.",
              loc4: "Phát nói ở ngoài sân từ 21:12 đến 21:24 để kiểm tra xe. Anh nhận đã ngắt điện lúc 21:45 nhằm lục giấy bồi thường. Anh tránh trả lời ai đã vào nhà vệ sinh trước khi mất điện.",
              loc5: "Hoàng sợ mất đất; Linh sợ mất con; Phát muốn đòi lại tiền; Trang sợ đoạn ghi âm. Hoàng và Linh đều phủ nhận vào phòng làm việc; Phát và Trang sau đó mới thừa nhận từng lục tài liệu."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Nhật ký cảm biến & thiết bị nội bộ",
            brief: "Đọc dữ liệu lạnh lùng từ đồng hồ sức khỏe, điện thoại ngoại tuyến và cảm biến nhà gỗ.",
            secret: "Nhật ký thiết bị không ghi tên người. Cần ghép nó với lời khai và dấu vết.",
            clues: {
              loc1: "Đồng hồ nạn nhân ghi nhịp thở chậm dần từ sau 21:15; tim dừng khoảng 21:38. Dữ liệu có một đoạn mất tín hiệu ngắn nên không xác định chính xác lúc uống.",
              loc2: "Máy nạn nhân mở tài liệu lúc 21:09, khóa màn hình 21:12. Camera quầy rượu chỉ ghi được chai vang rời kệ, không thấy người rót ly trên áp mái.",
              loc3: "Cảm biến cầu thang ghi chuyển động 21:05, 21:11, 21:13, 21:16. Không phân biệt người đi lên hay xuống và không nhận diện người. Sau 21:16 không có lượt lên áp mái.",
              loc4: "Cảm biến hiên ghi chuyển động 21:12 và 21:23. Cầu dao bị ngắt tay lúc 21:45, bật lại 21:51. Không có dữ liệu cho thấy ống khói bị chặn.",
              loc5: "Bốn bản nháp chờ chữ ký điện tử của ông Quân lúc 08:00 vẫn nằm trong máy tính bảng. Nhật ký cho thấy một tệp nợ được mở lại lúc 20:58, nhưng không ghi ai cầm máy."
            }
          }
        }
      };
    }

    // =========================================================================
    // DU LIEU KICH BAN THU HAI
    // Manh moi duoc phan bo qua 4 chuyen mon.
    // =========================================================================
    return {
      ...base,
      solution: { suspect: "Trang", method: "COGas", motive: "M_Silence" },
      fullTruth: "<strong>Trang</strong> rời phòng khách, đi qua cửa sau tới khu ống thoát khói. Cô can thiệp đường thoát khiến khói từ lò dội vào áp mái, rồi quay lại rửa dấu tro. Trang nói dối về quãng 21:16–21:31 vì sợ đoạn ghi âm nhận tiền dàn dựng tin được ông Quân ký gửi sáng mai.",
      deductionSteps: [
          "Nguyên nhân: dấu khói ở đường thở và mẫu máu hợp với khí từ lò; đồ uống không có chất gây án. Vết cọ mới tại ống thoát khói giải thích vì sao khói dội ngược.",
          "Cơ hội: cửa sau thay đổi trạng thái lúc 21:16 và 21:31; vòi nước dùng gần 21:30. Có người ở khu vực ống khói trong lúc nạn nhân bắt đầu yếu đi.",
          "Vật chứng: khăn ám tro, dấu giày nhỏ và vệt cọ ống khói tạo thành một chuỗi. Chúng không tự ghi tên người nên phải đối chiếu lời khai.",
          "Gỡ nghi vấn: Hoàng giấu chuyện chụp hợp đồng, Linh giấu chuyện giấy tờ, Phát giấu việc ngắt điện. Dấu dầu của Phát không chứng minh anh chạm ống khói; dữ liệu cửa sau vẫn cần ghép với lời khai.",
          "Động cơ và lời nói dối: Trang nói không ra cửa sau, trong khi quãng cô không có người chứng kiến trùng dữ liệu cửa và vòi nước. Linh cũng có khoảng trống trong lời khai, nên cần đối chiếu dấu tro và lời nói dối. Bản ghi âm chờ ông Quân ký gửi là áp lực trực tiếp."
        ],
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm vật chứng & dấu vết",
          brief: "Đọc dấu vết vật lý tại hiện trường, ống khói, bếp, sân sau và phòng làm việc.",
          secret: "Dấu giày và vật dụng có thể đã ở đó từ trước. Hãy tìm dấu vết mới xuất hiện trong khoảng nạn nhân gặp nạn.",
          clues: {
            loc1: "Trên sàn là vết cào hướng về cửa sổ. Ly vang đổ, cốc gừng uống dở. Tro lò vương ra ngoài nhiều hơn bình thường. Khuy áo bạc nằm dưới bàn, cạnh vết giày mờ.",
            loc2: "Thảm cửa trước có dấu ủng lớn dính đất đen. Tay vịn cầu thang có vệt gừng và vết xước. Dưới ghế sofa có mẩu giấy ghi số điện thoại, không rõ của ai.",
            loc3: "Góc giặt sau bếp có khăn ướt dính tro và đôi giày thể thao nhỏ còn đất đỏ ở rãnh đế. Túi Trang có thuốc ngủ; trên kệ bếp còn lọ thảo mộc không nhãn. Sơ đồ nhà gỗ nằm trong ngăn kéo chung của phòng làm việc.",
            loc4: "Quanh miệng thoát khói bên hông nhà có vệt cọ mới. Một thùng gỗ đặt dưới đó in dấu giày nhỏ. Bên máy phát có găng tay dầu và vết cạy cầu dao.",
            loc5: "Bốn hồ sơ chờ ký duyệt lúc 08:00: nợ Hoàng, giấy giám hộ Linh, bồi thường Phát và bản ghi âm Trang. Bản nào cũng có thể khiến người liên quan mất nhiều thứ. Ngăn kéo chứa sơ đồ nhà gỗ bị mở."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất",
          brief: "Phân tích nguyên nhân tử vong, độc chất, khung giờ chết và dấu vết trên cơ thể.",
          secret: "Đừng kết luận từ một triệu chứng. So lại hiện trường, mẫu xét nghiệm và thời điểm.",
          clues: {
            loc1: "Đường thở có bụi khói mịn, mẫu máu có dấu tiếp xúc với khí từ lò. Chưa đủ để xác định nguồn khí ở thời điểm nào. Giờ chết ước tính 21:30–21:45; không thấy dấu vật lộn.",
            loc2: "Mẫu rượu vang và nước gừng không thấy chất gây buồn ngủ. Kết quả máu chưa loại hết các chất khó phát hiện. Ly vang có dấu tay nhòe, không đủ xác định người cầm.",
            loc3: "Thuốc ngủ Trang mang là loại hỗ trợ nhẹ. Khăn sau bếp có tro và xà phòng; loại khăn này được cả nhà dùng lau bếp lẫn lò. Không rõ ai giặt lần cuối. Đôi giày nhỏ chưa thể gán cho một người.",
            loc4: "Tro quanh ống thoát khói có vệt bị chà khi còn ẩm, nhưng có thể do người bảo dưỡng trước đó. Găng tay cạnh máy phát chỉ dính dầu, không có tro. Vòi nước sau bếp vừa được dùng gần thời điểm chết.",
            loc5: "Hoàng mất khuy áo; Linh xước tay; Phát dính dầu máy; Trang có bụi tro trên cổ tay áo, Phát có tro ở gấu quần, Hoàng có vết bẩn trên tay áo. Cả bốn đều đã chạm đồ trong nhà từ trước."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn & đối chiếu ngoại phạm",
          brief: "Nghe lời khai của 4 vị khách — ai cũng giấu một bí mật riêng để khỏi bị nghi ngờ.",
          secret: "Một lời khai đúng một nửa vẫn có thể dẫn cả nhóm đi sai hướng.",
          clues: {
            loc1: "Linh nói khi lên lúc 21:13, ông Quân còn tỉnh nhưng than phòng ngột ngạt. Cô xuống lúc 21:15. Cô không nhìn thấy ai ở phía sân sau.",
            loc2: "Hoàng thú nhận đã tới bàn chụp hợp đồng lúc 21:10, làm rơi khuy áo. Anh nói sau 21:16 chỉ ở phòng khách, nhưng Linh không nhớ anh có ra ngoài vài phút hay không.",
            loc3: "Trang nói từ 21:16 đến 21:32 chỉ tìm tài liệu trong nhà, không ra cửa sau. Linh cũng không nhớ rõ mình ở đâu trong vài phút sau 21:16. Khi hỏi về đôi giày trong góc giặt, cô nói không để ý.",
            loc4: "Phát nói ở hiên trước kiểm tra xe từ 21:12 đến 21:24. Anh biết đường ống lò sưởi chạy sát phòng máy. Anh nhận ngắt điện lúc 21:45 để tìm giấy bồi thường.",
            loc5: "Hoàng sợ mất đất, Linh sợ mất con, Phát căm giận chuyện mẹ, Trang sợ bị lộ đoạn ghi âm. Mỗi người đều có lý do để giấu quãng thời gian riêng."
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Nhật ký cảm biến & thiết bị nội bộ",
          brief: "Đọc dữ liệu lạnh lùng từ đồng hồ sức khỏe, điện thoại ngoại tuyến và cảm biến nhà gỗ.",
          secret: "Cảm biến ghi việc mở cửa, không ghi ai bước qua. Hãy kiểm tra xem còn lối đi nào khác.",
          clues: {
            loc1: "Đồng hồ ghi oxy máu giảm dần sau 21:20, tim dừng khoảng 21:38. Từ 21:28 có vài phút mất tín hiệu. Không có dữ liệu nhận diện người ở ngoài phòng.",
            loc2: "Ảnh hợp đồng trong máy Hoàng chụp lúc 21:10. Trong ảnh, lò sưởi vẫn cháy bình thường. Camera phòng khách mất góc nhìn cửa sau.",
            loc3: "Cảm biến cầu thang ghi người xuống 21:10, lên 21:13, xuống 21:15. Không có lượt lên áp mái sau 21:16. Thiết bị không ghi tên người.",
            loc4: "Cảm biến hiên trước ghi chuyển động 21:12, 21:17, 21:23. Cửa sau bếp ghi hai lần thay đổi trạng thái 21:16 và 21:31; cảm biến không phân biệt mở hay đóng. Vòi nước sau bếp được dùng gần 21:30. Không có camera tại ống khói.",
            loc5: "Bốn bản nháp chờ ông Quân ký điện tử lúc 08:00 chưa được gửi. Bản ghi âm liên quan Trang được mở lúc 20:57; sơ đồ nhà gỗ được mở sau đó vài phút trên máy tính bảng dùng chung."
          }
        }
      }
    };
  }
};
