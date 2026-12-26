/*
FORMAT V1 - QUY CHUAN NOI DUNG CASE (danh cho nguoi viet case, khong hien trong game)
- Giu nguyen id/order/noLocks/formatVersion/menuTitle/build(variant, legacyCode).
- Moi nhanh co solution, fullTruth, deductionSteps, roles (detective/forensic/profiler/cyber).
- Moi role co badge/title/brief/secret va dung 5 clues: loc1..loc5.
- Base chung: intro, timeline, suspects, methods, motives, locations; 4 nhanh co logic rieng.
- Moi nghi pham: dong co, co hoi, dau vet bat loi va loi giai thich thay the.
- Manh moi khong tu ket toi; moi ket luan can doi chieu dau vet, thoi gian va mot giai thich thay the.
- Timeline, vat chung, loi khai, ket luan phai khop; khong them su kien sieu nhien thanh chung cu.
- Giong van ngan, doi thuong, khong ghi dap an hay quy tac random tren giao dien.
*/
window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case01"] = {
  id: "case01",
  order: 1,
  noLocks: true,
  formatVersion: "v1",
  variants: ["A", "B", "C", "D"],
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
          desc: "Nợ ông Quân 12 tỷ, có nguy cơ mất khu đất đang thế chấp. Tối đó mang rượu lên áp mái. Áo khoác sờn ở cổ tay; anh nói đã mặc nó nhiều năm."
        },
        {
          id: "Linh",
          name: "Linh (Vợ cũ nạn nhân)",
          desc: "Vợ cũ, đang tranh quyền nuôi con. Mang nước gừng lên áp mái. Có vết xước trên tay, không rõ xuất hiện trước hay sau bữa tối."
        },
        {
          id: "Phat",
          name: "Phát (Tài xế cũ)",
          desc: "Tài xế cũ, từng chịu trách nhiệm thay ông Quân. Biết hệ thống điện và lò sưởi. Có ra ngoài kiểm tra xe trong mưa; anh nói không nhớ đã gặp ai."
        },
        {
          id: "Trang",
          name: "Trang (Nhà báo điều tra)",
          desc: "Nhà báo từng bị ông Quân đẩy khỏi tòa soạn. Có túi thuốc cá nhân. Không ai xác nhận trọn vẹn cô ở đâu sau khi rời phòng khách."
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
              loc1: "Trên sàn có vết cào hướng về cửa sổ. Ly vang đổ cạnh cốc gừng; thành ly còn cặn trắng mịn, cả hai đều có vết tay nhòe. Một khuy áo bạc nằm dưới bàn, nhưng không rõ rơi từ lúc nào. Tro ở miệng lò bị xáo nhẹ; không rõ do gió, người nhóm lò hay lúc phá cửa.",
              loc2: "Trên tay vịn cầu thang có vết xước và vệt nước gừng khô. Thảm gần cửa chính dính bùn đỏ lẫn đất đen. Chai vang dưới quầy còn nửa; nút chai có dấu mở lại.",
              loc3: "Trong balo Trang có vỉ thuốc ngủ đã bóc. Cô nói mang theo từ trước; chưa biết ai dùng số thuốc thiếu. Trong thùng rác nhà vệ sinh có mảnh vỉ thuốc khác, chữ trên nhãn bị xé. Tủ bếp còn một lọ thảo mộc không nhãn. Bên cạnh là giấy lau tay còn ẩm. Không thấy tên người dùng.",
              loc4: "Miệng ống có mạng nhện cũ ở mép ngoài; phần sâu bên trong không quan sát được khi trời mưa. Găng tay dính dầu nằm cạnh máy phát. Hộp cầu dao có vết cạy mới; ngoài sân có dấu giày của ít nhất hai người.",
              loc5: "Bốn hồ sơ chờ ông Quân ký duyệt lúc 08:00: đòi nợ Hoàng, giấy giám hộ Linh, khoản bồi thường Phát và bản ghi âm của Trang. Một ngăn kéo bị lục, giấy tờ để lệch."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất",
            brief: "Phân tích nguyên nhân tử vong, độc chất, khung giờ chết và dấu vết trên cơ thể.",
            secret: "Phải tách nguyên nhân tử vong khỏi người gây ra nó. Một kết quả xét nghiệm không tự chỉ mặt hung thủ.",
            clues: {
              loc1: "Môi nạn nhân tím, không có vết đánh nhau. Mẫu máu có cồn và dấu chất gây buồn ngủ. Mẫu khí lấy sau khi mở cửa phòng không đủ để xác định nồng độ trước lúc nạn nhân ngã. Chưa rõ thuốc được uống trước hay sau bữa tối. Giờ chết chỉ khoanh được khoảng 21:30–21:45.",
              loc2: "Mẫu chai vang chung không thấy dấu bất thường rõ ràng. Không thể từ đó kết luận về từng ly đã rót. Cốc gừng còn vết lạ nhưng mẫu quá ít để kết luận. Phần rượu còn sót có dấu chất gây buồn ngủ, nhưng mẫu ít và lẫn nước từ ly đổ; cần đối chiếu với mẫu máu. Thành ly bị lau, chỉ còn dấu tay không rõ nét.",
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
              loc4: "Cảm biến hiên ghi chuyển động 21:12 và 21:23. Cầu dao bị ngắt tay lúc 21:45, bật lại 21:51. Thiết bị không theo dõi đường thoát khói; nhật ký điện chỉ cho biết thời điểm mất điện.",
              loc5: "Bốn bản nháp chờ chữ ký điện tử của ông Quân lúc 08:00 vẫn nằm trong máy tính bảng. Nhật ký cho thấy một tệp nợ được mở lại lúc 20:58, nhưng không ghi ai cầm máy."
            }
          }
        }
      };
    }

    // =========================================================================
    if (variant === "C") {
      return {
        ...base,
        solution: {"suspect": "Linh", "method": "PoisonDrink", "motive": "M_Silence"},
        fullTruth: "<strong>Linh</strong> đã lợi dụng lúc chuẩn bị nước gừng để đưa một chất từ cây cỏ vào cốc riêng của ông Quân. Cô lên áp mái lúc 21:13, khi ông vẫn còn tỉnh. Chất trong cốc khiến tim ông rối loạn rồi ngừng. Linh muốn ngăn ông ký gửi hồ sơ giám hộ giả vào sáng mai. Hoàng, Phát và Trang đều có chuyện riêng phải giấu, nhưng các dấu vết về cốc và lời khai ở bếp liên kết chặt nhất với Linh.",
        deductionSteps: [
        "Nguyên nhân: nhịp tim thay đổi trước khi ngừng; khí từ lò và thuốc ngủ không giải thích tốt. Cốc gừng có dấu chất lạ, nhưng phải đối chiếu thêm lọ mật ong và mẫu máu.",
        "Cơ hội: Linh có mặt ở bếp trước khi mang cốc lên 21:13. Cảm biến chỉ xác nhận chuyển động; lời Trang về người đứng bếp giúp thu hẹp quãng thời gian.",
        "Vật chứng: lọ mật ong mất nhãn, cặn cốc và dấu trên tay áo Linh tạo thành chuỗi. Mỗi dấu riêng đều có cách giải thích khác, nên không thể kết tội chỉ từ một mẫu.",
        "Gỡ nghi vấn: Hoàng giấu việc chụp giấy nợ; Phát ngắt điện muộn; Trang tìm USB và mang thuốc ngủ. Các việc này không giải thích tốt dấu lạ trong cốc gừng.",
        "Động cơ: hồ sơ giám hộ giả chờ ông Quân ký duyệt 08:00. Linh có động cơ trực tiếp và là người có cơ hội tác động cốc trước khi nạn nhân uống."
],
        roles: {
        "detective": {
                "badge": "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
                "title": "Khám nghiệm dấu vết",
                "brief": "Quan sát đồ vật, cửa, sàn và những chỗ có người từng đi qua.",
                "secret": "Đồ vật ở gần thi thể chưa chắc được để lại vào lúc gây án.",
                "clues": {
                        "loc1": "Ly vang đổ bên bàn, cốc gừng còn một ít. Mép cốc gừng có lớp cặn vàng nhạt, giống mật ong để lâu. Khuy áo bạc dưới gầm bàn; tro lò vẫn nằm gọn trong khay.",
                        "loc2": "Ở quầy rượu có khăn lau dính màu đỏ vang. Tay vịn cầu thang trầy mới, trên bậc thứ ba có giọt nước ngọt đã khô. Cửa sau bếp không có bùn mới.",
                        "loc3": "Trong bếp có hai lọ mật ong giống nhau. Một lọ không còn nhãn, nắp bị thay. Balo Trang có thuốc ngủ. Dưới thùng rác nhà vệ sinh có vỏ vỉ thuốc cũ và giấy lau ẩm.",
                        "loc4": "Miệng ống còn mạng nhện ở một phía. Không thể nhìn hết đoạn ống khuất sau tường. Găng tay dầu của Phát nằm gần máy phát. Cầu dao có vết cạy mới, nhưng dấu này ở ngoài phòng áp mái.",
                        "loc5": "Trong phòng làm việc, bốn hồ sơ đều chờ chữ ký lúc 08:00. Giấy giám hộ của Linh kẹp thêm bản sao có nét sửa bằng bút xanh. Ngăn kéo chứa sơ đồ nhà bị mở."
                }
        },
        "forensic": {
                "badge": "BÁC SĨ PHÁP Y",
                "title": "Giám định tử thi",
                "brief": "So kết quả xét nghiệm với những gì tìm thấy tại hiện trường.",
                "secret": "Một dấu hiệu trên cơ thể chưa đủ xác định thủ pháp hay hung thủ.",
                "clues": {
                        "loc1": "Không thấy dấu đánh nhau. Mẫu máu cho thấy rối loạn nhịp tim trước khi ngừng hẳn, nhưng không đủ để xác định chất gây ra. Giờ chết ước tính 21:30–21:45.",
                        "loc2": "Mẫu chai vang chung không có dấu lạ rõ ràng. Cốc gừng có cặn thực vật nhưng không đủ để xác định nguồn; ly vang đã đổ nên phần còn lại quá ít để so sánh chắc chắn.",
                        "loc3": "Lọ mật ong không nhãn có mùi khác lọ còn lại. Chưa rõ do bảo quản hay bị trộn thứ gì. Thuốc ngủ của Trang là loại nhẹ, không thấy dấu tương ứng trong mẫu máu.",
                        "loc4": "Mẫu máu không cho thấy dấu tiếp xúc nhiều với khí lò. Găng tay ngoài sân có dầu cũ; chưa rõ người dùng cuối. Vết xước tay Linh không có máu nạn nhân, nhưng không cho biết cô đã chạm vào những gì.",
                        "loc5": "Tay áo Linh dính mật ong, Hoàng dính bột trắng, Phát có dầu máy, Trang có tro ở gấu áo. Những dấu này đều có thể xuất hiện từ việc họ làm trong bữa tối."
                }
        },
        "profiler": {
                "badge": "CÁN BỘ THẨM VẤN",
                "title": "Đối chiếu lời khai",
                "brief": "Hỏi lại từng quãng thời gian và tìm lý do người ta nói dối.",
                "secret": "Người nói dối có thể chỉ đang che một chuyện riêng.",
                "clues": {
                        "loc1": "Linh nói đưa cốc gừng lúc 21:13. Cô thấy ông Quân vẫn nói chuyện, nhưng ông than đau ngực và bảo cô đi xuống. Cô nói cốc đã được pha từ bếp trước đó.",
                        "loc2": "Hoàng nhận mang rượu lên lúc 21:05. Anh nói chỉ đứng ở cửa, sau đó vào phòng làm việc chụp giấy nợ. Anh không nhớ có chạm vào cốc gừng hay không.",
                        "loc3": "Trang nói đã tìm USB trong phòng làm việc từ sau 21:16. Cô thấy Linh đứng ở bếp một mình trước lúc mang cốc lên, nhưng không thấy Linh pha gì.",
                        "loc4": "Phát nói nhóm lò lúc 20:45, sau đó ra hiên xem xe. Anh thú nhận ngắt điện 21:45 để lục giấy bồi thường, nhưng nói chưa từng chạm hai lọ mật ong.",
                        "loc5": "Linh sợ mất quyền nuôi con; Hoàng sợ mất đất; Phát đòi tiền; Trang sợ bản ghi âm. Linh nói bản sao giấy giám hộ bị sửa là do luật sư, nhưng không nêu tên."
                }
        },
        "cyber": {
                "badge": "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
                "title": "Nhật ký thiết bị",
                "brief": "Đọc mốc thời gian từ thiết bị trong nhà và kiểm tra điểm mù.",
                "secret": "Cảm biến ghi chuyển động, không ghi tên người.",
                "clues": {
                        "loc1": "Đồng hồ nạn nhân ghi nhịp tim bất thường sau 21:20 và ngừng khoảng 21:38. Dữ liệu bị mất vài phút; không thể xác định lúc uống đồ.",
                        "loc2": "Camera ghi một người lấy chai ở quầy lúc 21:02; góc mặt bị che. Cửa bếp khuất khỏi khung hình, không có hình ảnh lúc cốc gừng được pha.",
                        "loc3": "Cảm biến cầu thang ghi chuyển động 21:05, 21:11, 21:13 và 21:16. Không nhận diện người hoặc hướng đi. Sau đó không ghi thêm lượt lên áp mái.",
                        "loc4": "Hiên trước ghi chuyển động 21:12 và 21:23. Cầu dao bị ngắt 21:45, bật lại 21:51. Cửa sau không ghi mở trong khoảng 21:00–21:40.",
                        "loc5": "Máy tính bảng có bốn hồ sơ chờ ký lúc 08:00. Tệp giám hộ được mở lúc 20:56 trên máy dùng chung. Không có dữ liệu ai cầm máy."
                }
        }
}
      };
    }

    if (variant === "D") {
      return {
        ...base,
        solution: {"suspect": "Phat", "method": "COGas", "motive": "M_Revenge"},
        fullTruth: "<strong>Phát</strong> đã can thiệp tấm chắn ở đường thoát khói bên ngoài khi ra hiên kiểm tra xe. Khí từ lò dội vào áp mái, khiến ông Quân yếu dần trong phòng khóa từ bên trong. Anh trở vào rồi sau đó cố tình ngắt điện để tìm giấy bồi thường. Phát căm giận vì ông Quân cắt tiền chữa bệnh của mẹ anh. Những dấu vết ở ống khói, găng tay và lời khai về việc sửa tấm chắn nối lại thành một chuỗi.",
        deductionSteps: [
        "Nguyên nhân: dấu khói trong đường thở và dữ liệu oxy phù hợp với khí từ lò. Đồ uống không giải thích được tình trạng này.",
        "Cơ hội: Phát ở ngoài hiên đúng quãng nạn nhân bắt đầu yếu đi. Cảm biến cửa sau cũng ghi chuyển động, nên chưa thể loại Trang chỉ bằng giờ giấc.",
        "Vật chứng: tấm chắn lệch, dầu máy, sợi găng và vết xước tay Phát khớp lời anh từng sửa ống khói. Dấu giày nhỏ của người khác là nhiễu, không tự chứng minh ai chạm tấm chắn.",
        "Gỡ nghi vấn: Hoàng giấu chuyện giấy nợ; Linh giấu hồ sơ con; Trang tìm USB và có giày dính bùn. Nhưng chuỗi dấu ở tấm chắn liên quan trực tiếp hơn đến Phát.",
        "Động cơ: giấy ngừng bồi thường cho mẹ Phát chờ ký sáng mai. Việc ngắt điện lúc 21:45 xảy ra sau quãng gây án, là một hành động che giấu chuyện khác."
],
        roles: {
        "detective": {
                "badge": "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
                "title": "Khám nghiệm dấu vết",
                "brief": "Quan sát đồ vật, cửa, sàn và những chỗ có người từng đi qua.",
                "secret": "Đồ vật ở gần thi thể chưa chắc được để lại vào lúc gây án.",
                "clues": {
                        "loc1": "Ly vang đổ, cốc gừng còn trên bàn. Tro lò vương trên sàn cạnh cửa. Dưới bàn có khuy áo bạc; cạnh bệ cửa sổ có vết tay nhòe.",
                        "loc2": "Thảm cửa trước dính bùn đen và đỏ. Tay vịn cầu thang xước, có vệt gừng khô. Một khăn lau ở phòng khách còn ẩm, nhưng không có tro.",
                        "loc3": "Góc bếp có đôi giày thể thao nhỏ dính đất đỏ và lọ mật ong không nhãn. Balo Trang có thuốc ngủ. Thùng rác nhà vệ sinh có mảnh vỉ thuốc cũ.",
                        "loc4": "Miệng thoát khói có vết cọ mới. Một tấm chắn kim loại của ống khói nằm lệch khỏi vị trí thường dùng. Trên cạnh tấm chắn có dầu máy và sợi vải từ găng lao động; phía dưới là dấu giày lớn lẫn dấu nhỏ.",
                        "loc5": "Bốn hồ sơ đều chờ chữ ký 08:00. Hồ sơ Phát có giấy ngừng bồi thường cho mẹ anh. Ngăn kéo bị mở, giấy tờ để lộn xộn."
                }
        },
        "forensic": {
                "badge": "BÁC SĨ PHÁP Y",
                "title": "Giám định tử thi",
                "brief": "So kết quả xét nghiệm với những gì tìm thấy tại hiện trường.",
                "secret": "Một dấu hiệu trên cơ thể chưa đủ xác định thủ pháp hay hung thủ.",
                "clues": {
                        "loc1": "Đường thở có bụi khói, máu có dấu tiếp xúc nhiều với khí từ lò. Giờ chết ước tính 21:30–21:45. Không có vết chống cự.",
                        "loc2": "Mẫu rượu và cốc gừng không thấy chất gây buồn ngủ liều cao. Mẫu máu không có dấu chất độc tác động tim. Thành ly có dấu tay nhòe.",
                        "loc3": "Thuốc ngủ Trang mang là loại nhẹ. Lọ mật ong không nhãn có mùi khác thường, nhưng không thấy chất liên quan đến cái chết. Khăn bếp chỉ có nước rửa chén.",
                        "loc4": "Tấm chắn kim loại có tro mới và dầu máy cũ. Sợi vải dính ở cạnh sắc tương tự găng lao động ngoài sân, nhưng loại găng này được dùng chung khi sửa nhà.",
                        "loc5": "Tay Phát có vết xước nhỏ dính tro, Hoàng thiếu khuy áo, Linh xước tay, Trang có bùn đỏ ở đế giày. Không có dấu nào một mình chứng minh người gây án."
                }
        },
        "profiler": {
                "badge": "CÁN BỘ THẨM VẤN",
                "title": "Đối chiếu lời khai",
                "brief": "Hỏi lại từng quãng thời gian và tìm lý do người ta nói dối.",
                "secret": "Người nói dối có thể chỉ đang che một chuyện riêng.",
                "clues": {
                        "loc1": "Linh kể khi lên 21:13, ông Quân nói phòng hơi ngột ngạt nhưng vẫn tỉnh. Cô rời lúc 21:16. Cô nhớ tiếng kim loại va nhau ngoài tường, nhưng nghĩ là mưa.",
                        "loc2": "Hoàng nhận chụp giấy nợ lúc 21:10, làm rơi khuy áo. Anh nói ngồi phòng khách sau 21:16, nhưng không nhớ Phát trở vào lúc nào.",
                        "loc3": "Trang nói từ 21:16 đến 21:32 tìm USB trong phòng làm việc. Cô thừa nhận từng ra cửa sau lấy khăn trước bữa tối; giày dính đất đỏ từ lúc đó.",
                        "loc4": "Phát nói ra hiên xem xe từ 21:12 đến 21:24. Anh biết ống thoát khói từng bị kẹt và nói đã sửa nó hồi chiều. Anh nhận ngắt điện 21:45 để tìm giấy bồi thường.",
                        "loc5": "Phát muốn đòi tiền chữa bệnh cho mẹ; Hoàng lo đất; Linh lo mất con; Trang sợ ghi âm. Khi nhắc đến tấm chắn kim loại, Phát nói không nhớ đã để nó ở đâu."
                }
        },
        "cyber": {
                "badge": "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
                "title": "Nhật ký thiết bị",
                "brief": "Đọc mốc thời gian từ thiết bị trong nhà và kiểm tra điểm mù.",
                "secret": "Cảm biến ghi chuyển động, không ghi tên người.",
                "clues": {
                        "loc1": "Đồng hồ ghi oxy máu giảm sau 21:20, tim dừng khoảng 21:38. Từ 21:27 có vài phút mất tín hiệu; không có hình ảnh trong phòng.",
                        "loc2": "Ảnh trên máy Hoàng chụp 21:10 cho thấy lò sưởi đang cháy và cửa sổ đóng. Camera phòng khách không nhìn thấy hiên và cửa sau.",
                        "loc3": "Cảm biến cầu thang ghi 21:05, 21:11, 21:13, 21:16. Không ghi người hoặc hướng đi. Sau đó không ai lên áp mái theo cảm biến.",
                        "loc4": "Cảm biến hiên trước ghi 21:12, 21:17, 21:23. Cửa sau đổi trạng thái 21:16 và 21:31. Đồng hồ nước ngoài sân ghi có người dùng vòi gần 21:30; không có camera tại ống khói.",
                        "loc5": "Bốn hồ sơ chờ ký lúc 08:00. Tệp bồi thường cho Phát được mở lúc 20:54 trên máy tính bảng dùng chung. Không ghi tên người mở."
                }
        }
}
      };
    }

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
            loc3: "Cảm biến cầu thang ghi chuyển động lúc 21:10, 21:13 và 21:15. Không có lượt lên áp mái sau 21:16. Thiết bị không ghi tên người.",
            loc4: "Cảm biến hiên trước ghi chuyển động 21:12, 21:17, 21:23. Cửa sau bếp ghi hai lần thay đổi trạng thái 21:16 và 21:31; cảm biến không phân biệt mở hay đóng. Vòi nước sau bếp được dùng gần 21:30. Không có camera tại ống khói.",
            loc5: "Bốn bản nháp chờ ông Quân ký điện tử lúc 08:00 chưa được gửi. Bản ghi âm liên quan Trang được mở lúc 20:57; sơ đồ nhà gỗ được mở sau đó vài phút trên máy tính bảng dùng chung."
          }
        }
      }
    };
  }
};
