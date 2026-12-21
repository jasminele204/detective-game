window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case02"] = {
  id: "case02",
  order: 2,
  noLocks: true,
  menuTitle: "Vụ 02: Căn Hộ 404 Mùi Hoa Huệ (Conan Hardcore)",
  build: function(variant, _legacyCode) {
    const base = {
      noLocks: true,
      tag: "HỒ SƠ #02 • KHU TẬP THỂ CŨ TẦNG 4 • CONAN MODE",
      title: "CĂN HỘ 404 MÙI HOA HUỆ TRẮNG",
      intro: "Đêm mưa phùn lạnh buốt, hành lang khu tập thể xây từ thập niên 80 đặc quánh mùi ẩm mốc. Đúng 23:40, người thuê phòng 403 hoảng hốt khi thấy nước lạnh rỉ tràn qua khe cửa sắt phòng 404 kèm mùi hoa huệ trắng nồng nặc đến choáng váng. Khi công an khu vực phá khóa xông vào căn phòng đóng kín cửa sổ chuồng cọp, chủ nhà là bà Hòa (58 tuổi, khét tiếng cay nghiệt và nắm thóp nợ nần lẫn bí mật của cả tầng) đã ngồi cứng đờ trên ghế mây giữa phòng, cổ hơi ngoẹo sang một bên. Trên bàn trà đặt một bình hoa huệ trắng cắm dày đặc, một cốc trà gừng còn phân nửa, lọ thuốc ngủ đổ lăn lóc (thiếu 4/10 viên) và một lọ thuốc huyết áp mới bóc dở.",
      timeline: [
        "19:30 — Thảo (cháu gái) xách túi hoa quả và một lọ thuốc huyết áp mới sang thăm bà Hòa; hàng xóm nghe hai dì cháu cãi vã dữ dội chuyện di chúc căn tập thể.",
        "20:55 — Thảo bước ra khỏi phòng 404 với gương mặt căng thẳng, đóng mạnh cửa đi xuống cầu thang.",
        "21:15 — Bà Hòa nhắn tin cho tổ trưởng dân phố báo đã uống một viên thuốc ngủ nghỉ sớm, nhưng dặn đúng 07:00 sáng mai sẽ giải quyết dứt điểm chuyện tầng 4.",
        "22:10 — Bóng đèn hành lang tầng 4 đột ngột chập điện tắt tối om suốt 25 phút.",
        "22:35 — Hiếu (kỹ sư điện phòng 304) bước lên hộp cầu dao tầng 4 bật lại đèn hành lang.",
        "23:40 — Nước từ nhà tắm phòng 404 rỉ tràn ra ngoài hành lang; phá cửa xông vào phát hiện bà Hòa đã tử vong."
      ],
      suspects: [
        { id: "Hieu", name: "Hiếu (Kỹ sư điện phòng 304)", desc: "Nợ 4 tháng tiền nhà, sáng nay vừa bị bà Hòa dọa cắt điện và ném đồ ra đường. Có dấu vân tay mới trên hộp cầu dao hành lang tầng 4." },
        { id: "Mai", name: "Mai (Y tá phòng 402)", desc: "Sống khép kín ngay sát vách phòng 404, thường trực tối tại phòng khám tư và hay mang túi đồ y tế về khuya. Từng bị bà Hòa soi mói chuyện mang hộp thuốc lạ về phòng." },
        { id: "Sang", name: "Ông Sáng (Thợ sửa khóa phòng 401)", desc: "Rành mọi loại ổ khóa của cả khu tập thể. Đúng hôm nay là ngày giỗ lần thứ 4 của con gái ông — người đã chết bệnh trong trại giam sau khi bị bà Hòa tố cáo trộm vàng." },
        { id: "Thao", name: "Thảo (Cháu gái ruột bà Hòa)", desc: "Người đứng tên di chúc cũ của bà Hòa, đang gánh khoản nợ nóng bên ngoài. Vừa cãi nhau dữ dội với dì và tự tay để lại lọ thuốc huyết áp mới trên bàn phòng 404." }
      ],
      methods: [
        { id: "Inject", label: "Tiêm thuốc giãn cơ vào điểm khuất rồi luồn sợi chỉ mảnh kéo sập chốt gạt trong qua ô thông gió" },
        { id: "Suffocate", label: "Ép khăn ướt bịt mũi miệng khi nạn nhân lơ mơ thuốc ngủ rồi khóa trái cửa từ ngoài bằng chìa lậu" },
        { id: "Overdose", label: "Tráo thuốc huyết áp hoặc pha quá liều thuốc ngủ vào cốc trà gừng gây đột tử trong phòng kín" }
      ],
      motives: [
        { id: "Blackmail", label: "Bịt miệng nạn nhân trước khi đơn tố giác hành vi tuồn hàng cấm / phạm pháp được gửi đi sáng mai" },
        { id: "Revenge", label: "Trả thù việc bà Hòa từng vu oan trộm vàng khiến con gái mất mạng 4 năm trước" },
        { id: "Money", label: "Giữ quyền thừa kế căn tập thể hoặc xóa món nợ tiền nhà trước khi bị tước quyền" }
      ],
      locations: [
        { id: "loc1", name: "1. Chiếc ghế mây, thi thể nạn nhân & nhà tắm rò nước" },
        { id: "loc2", name: "2. Cửa sắt khóa kín, ô thông gió & hộp cầu dao tầng 4" },
        { id: "loc3", name: "3. Bàn uống trà, bình hoa huệ & các lọ thuốc" },
        { id: "loc4", name: "4. Hộc rác hành lang tầng 4 & hiên phòng 401–402" },
        { id: "loc5", name: "5. Bàn làm việc, giấy tờ sổ sách & khu vực sân chung tầng 1" }
      ]
    };

    if (variant === "A") {
      return {
        ...base,
        solution: { suspect: "Mai", method: "Inject", motive: "Blackmail" },
        fullTruth: "<strong>Mai (Y tá phòng 402)</strong> là hung thủ — nhân lúc hành lang tối om lúc <strong>22:18–22:25</strong>, cô mang cốc trà gừng sang xin rút đơn rồi <strong>tiêm thuốc giãn cơ liều cao vào kẽ chân tóc sau gáy</strong> khiến bà Hòa ngưng thở êm ái, sau đó <strong>luồn sợi chỉ nylon y tế qua ô thông gió kéo sập chốt gạt trong</strong> để tạo phòng kín; động cơ thật là <strong>bịt miệng đơn tố cáo tuồn thuốc hướng thần/giãn cơ</strong> hẹn nộp lúc 07:00 sáng mai.",
        deductionSteps: [
          "Loại trừ ngạt thở cơ học (Suffocate): Kết mạc mắt sạch không chấm xuất huyết, mặt trong môi không bầm ép; ổ khóa chết hai mặt chìa không hề xoay khóa và không có mạt đồng mới — bác bỏ giả thuyết khóa từ ngoài bằng chìa lậu.",
          "Loại trừ quá liều thuốc (Overdose) &amp; Thảo (nghi phạm thế thân #1): Lọ thuốc huyết áp và cốc trà gừng đều sạch, dạ dày chỉ có đúng 1 viên thuốc ngủ liều thường uống lúc 21:15 (3 viên thiếu kia bà Hòa đã dùng các tối trước). Thảo ban đầu giấu chuyện nán lại nghe lén ngoài cầu thang lúc 21:05, nhưng hóa đơn/camera cửa hàng tiện lợi cách đó 3 km lúc 22:24 minh oan cho cô đúng thời điểm án mạng.",
          "Loại trừ Hiếu (nghi phạm thế thân #2): Hiếu thừa nhận lén kéo cầu dao tắt đèn tầng 4 lúc 22:10 vì tức giận chuyện nợ tiền phòng — nhưng ngay từ 22:14 đến 22:31 anh ta gọi video cãi nhau với chủ nợ trong phòng 304 (phòng 303 nghe rõ + khớp nhật ký cuộc gọi), và tờ nhắc nợ trên bàn còn ghi nháp gia hạn thêm 2 tuần.",
          "Loại trừ ông Sáng (nghi phạm thế thân #3): Ông Sáng nói dối mốc xuống sân (thực tế 22:11 ông lén lên hành lang tối nhét ảnh con gái qua khe cửa 404 để dằn mặt, làm rớt tẹo tro vàng mã) — nhưng chính lời xác nhận của bác bảo vệ và camera cổng cho thấy ông đứng đốt vàng mã dưới sân liên tục từ 22:16 đến 22:34, hoàn toàn trùng khung giờ tử vong 22:25!",
          "Bắt lỗi Mai (chuỗi 4 chi tiết nhỏ giao nhau): (1) Mép gỗ ô thông gió có vết xước chéo mới kèm mẩu chỉ nylon siêu mảnh + vết kim sau gáy + thuốc giãn cơ trong ống thủy tinh không nhãn ở hộc rác + vết hằn kéo chỉ mảnh trên đầu ngón tay phải của Mai; (2) Mai khai ngủ say từ 21:30 và đổ bóng gió bó hoa huệ sang ông Sáng, nhưng người bán hoa nhớ rõ người mua bó huệ lớn nhất lúc 18:35 mặc áo mưa xanh nhạt và thoảng mùi sát trùng — trùng đúng chiếc áo mưa ẩm treo trước phòng 402; (3) Bà cụ 403 nghe tiếng dép nhựa từ phía 402 sang gõ cửa lúc 22:18 xin đưa trà gừng, còn Wi-Fi 402 ghi điện thoại Mai sáng màn hình lúc 22:08 và 22:29.",
          "Chốt động cơ thật: Bản nháp đơn tố cáo hẹn nộp 07:00 sáng mai trên bàn làm việc (và bản sao ảnh lưu máy nạn nhân) ghi rõ hành vi tuồn thuốc hướng thần, thuốc giãn cơ từ phòng khám tư về phòng kế bên vào ban đêm — biến động cơ thành 'Bịt miệng trước khi đơn tố giác được gửi đi'."
        ],
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm dấu vết & cơ chế phòng kín",
            brief: "Bạn phụ trách kiểm tra ổ khóa, chốt gạt, ô thông gió, hộp cầu dao và vật chứng tại hiện trường.",
            secret: "Đừng vội tin vào vật chứng lộ liễu như bó hoa huệ hay hộp cầu dao — trong án phòng kín, chính cánh cửa và khe thông gió mới là nơi hung thủ bắt buộc phải để lại dấu vết.",
            clues: {
              loc1: "Chiếc ghế mây đứng ngay ngắn, nền gạch quanh chân ghế không có vết cào giằng co. Vòi nước nhà tắm cũ bị rỉ sét, khóa chưa hết vòng nên nhỏ giọt liên tục hơn một tiếng trước mới kịp tràn ra ngoài khe cửa sắt. Mép dưới cửa sắt phía hành lang có vài hạt tro giấy mỏng vừa bị gió lùa vào.",
              loc2: "Cơ chế phòng kín rất rõ ràng: ổ khóa chết hai mặt chìa KHÔNG hề bị khóa và khe khóa hoàn toàn sạch bóng mạt kim loại mới — thứ chặn cửa chính là CHỐT GẠT NGANG BÊN TRONG! Soi đèn sát mép gỗ ô thông gió trên cao thấy một vết xước mảnh mới tinh hướng chéo ra ngoài hành lang, vướng lại một đoạn sợi nylon trong suốt dài chưa đầy 2 cm. Trên hộp cầu dao tầng 4 có dấu vân tay mới của Hiếu.",
              loc3: "Khăn trải bàn phẳng phiu, bình hoa huệ trắng cắm dày che gần kín mùi xung quanh. Kẹt dưới mấy cánh hoa rụng sát chân bình gốm có một mẩu rách li ti của bao gói găng tay cao su vô trùng. Cạnh cốc trà gừng có lọ thuốc ngủ 10 viên còn 6 viên (vỏ hộp ghi ngày mua cách đây 5 ngày).",
              loc4: "Bới sâu trong hộc rác hành lang tầng 4 có một ống tiêm kim siêu mảnh và vỏ ống thủy tinh không nhãn bị đập vỡ, gói kín trong giấy ăn trắng trơn. Trước hiên phòng 401 thùng đồ nghề của ông Sáng khô ráo, chỉ có ít hương và vàng mã; còn trên móc phơi trước phòng 402 treo một chiếc áo mưa mỏng màu xanh nhạt vẫn còn ẩm nước mưa.",
              loc5: "Trên bàn làm việc tầng 4 có 3 giấy tờ đáng chú ý: (1) Giấy nhắc nợ tiền phòng của Hiếu có dòng bút chì ghi thêm bên lề 'cho khất thêm 2 tuần nếu đi lại dây điện hành lang'; (2) Bản di chúc cũ tên Thảo vẫn nguyên vẹn chưa hề gạch xóa; (3) Bản nháp đơn tố cáo hẹn nộp 07:00 sáng mai gửi Thanh tra Y tế về việc 'phòng kế bên thường xuyên tuồn hộp thuốc hướng thần và thuốc giãn cơ từ phòng khám tư về lúc nửa đêm'."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách phân biệt nguyên nhân tử vong (tiêm giãn cơ, ngạt cơ học hay quá liều thuốc) và xác định khung giờ chết.",
            secret: "Mùi hoa huệ nồng nặc và lọ thuốc ngủ đổ lăn lóc rất dễ đánh lừa cảm giác ban đầu — hãy bám chặt vào kết quả khám niêm mạc, dạ dày và mẫu cặn thực tế.",
            clues: {
              loc1: "Kết mạc mắt nạn nhân hoàn toàn trong, không có chấm xuất huyết nhỏ và mặt trong môi trên không có vết bầm ép — bác bỏ hoàn toàn khả năng bị ép khăn làm ngạt! Tuy nhiên, vén thật kỹ kẽ chân tóc sau gáy bên trái lộ ra một chấm kim siêu mảnh còn rỉ chấm máu bầm rất nhỏ. Dựa theo thân nhiệt và độ cứng hàm, nạn nhân ngừng thở trong khoảng 22:22–22:28 (khoảng 10 phút trước khi đèn hành lang sáng lại lúc 22:35).",
              loc2: "Xét nghiệm nhanh dịch dạ dày và cốc trà gừng còn phân nửa: nạn nhân chỉ uống đúng 1 viên thuốc ngủ liều bình thường từ khoảng 21:15, hoàn toàn không có dấu hiệu quá liều thuốc ngủ hay sốc thuốc huyết áp.",
              loc3: "Lọ thuốc huyết áp Thảo mang tới còn nguyên thành phần chuẩn, không hề bị tráo độc. Dù mùi hoa huệ trắng nồng đến choáng váng, ghé sát cổ áo nạn nhân và khu vực lavabo nhà tắm vẫn thoảng nhẹ mùi cồn sát trùng 70 độ bay hơi chưa hết.",
              loc4: "Kiểm tra phần cặn còn bám trong mảnh ống thủy tinh không nhãn ở hộc rác: dương tính với chất giãn cơ nhóm Rocuronium — chỉ cần tiêm một liều nhỏ sẽ gây liệt cơ hô hấp và ngừng thở êm ái sau 60–90 giây.",
              loc5: "Quan sát nhanh bàn tay 4 nghi phạm dưới ánh đèn: tay Hiếu dính vết băng keo đen; kẽ móng tay ông Sáng bám chút tro vàng mã khô; tay Thảo dính vệt mực bi; riêng đầu ngón cái và ngón trỏ tay phải của Mai có một đường hằn đỏ mảnh ngang thịt như vừa kéo căng sợi dây rất nhỏ, kèm mùi kem dưỡng đậm bất thường."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách khai thác mâu thuẫn trong lời kể của 4 người — ai ở tầng 4 đêm nay cũng đang giấu một điều gì đó.",
            secret: "Đừng vội kết tội ngay người đầu tiên bạn bắt gặp nói dối! Hãy đối chiếu xem lời nói dối của họ rơi vào phút nào so với khung giờ nạn nhân ngừng thở.",
            clues: {
              loc1: "Bà cụ phòng 403 khó ngủ kể rõ: trong lúc hành lang tối om khoảng 22:18, bà nghe tiếng dép nhựa mềm lướt rất khẽ từ phía phòng 402 sang gõ nhẹ cửa 404, kèm giọng nữ nhỏ nhẹ xin vào mang cốc trà gừng nóng nói chuyện. Khoảng 7–8 phút sau, bà nghe tiếng vòi nước trong 404 xả rất ngắn rồi im bặt.",
              loc2: "Hiếu ban đầu chối đây đẩy chuyện mất điện, nhưng khi bị gặng hỏi dấu vân tay mới trên tủ điện cậu mới cúi đầu thú nhận: vì quá tức vụ bị dọa cắt điện nên lúc 22:10 cậu lén lên kéo cầu dao tắt đèn hành lang trả đũa rồi chạy vội về phòng 304, tới 22:35 thấy bất an mới lên bật lại. Anh hàng xóm phòng 303 xác nhận nghe rõ Hiếu gọi video cãi nhau ầm ĩ với chủ nợ trong phòng 304 suốt từ 22:14 đến 22:31.",
              loc3: "Mai khẳng định cả tối mình tan ca sớm lúc 20:00, về phòng 402 uống thuốc cảm rồi ngủ say một mạch từ 21:30, đồng thời nói bóng gió 'hôm nay giỗ con gái ông Sáng, chỉ ông ấy mới mua hoa huệ trắng'. Thế nhưng chị bán hoa đầu ngõ nhớ rất rõ: ông Sáng chỉ mua 1 bó nhỏ 5 cành, còn bó hoa huệ lớn nhất sạp lại được một phụ nữ đeo khẩu trang kín, mặc áo mưa mỏng màu xanh nhạt và thoảng mùi cồn sát trùng trả tiền mặt mua lúc 18:35.",
              loc4: "Ông Sáng ban đầu khai mình xuống sân đốt vàng mã từ 22:05, nhưng khi đối chất với bác bảo vệ ông mới nghẹn giọng thú nhận: lúc 22:11 thấy hành lang tắt điện, ông bực tức lên nhét tấm ảnh con gái qua khe cửa 404 để dằn mặt bà Hòa rồi quay xuống ngay. Bác bảo vệ sân chung xác nhận từ đúng 22:16 đến 22:34 ông Sáng ngồi bất động bên lò hóa vàng dưới sân không rời nửa bước.",
              loc5: "Thảo ban đầu giấu chuyện mình quay lại cầu thang lúc 21:05 để nghe lỏm xem dì có gọi luật sư hủy di chúc không, sợ bị nghi nên tắt máy đi lang thang. Sau khi bị gặng hỏi, cô móc từ túi áo khoác ra hóa đơn mua đồ ăn đêm tại cửa hàng tiện lợi cách khu tập thể 3 km in đúng mốc 22:24."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Dữ liệu thiết bị & camera khu tập thể",
            brief: "Bạn phụ trách đối chiếu vòng đeo tay sức khỏe, camera cổng sân, bộ phát Wi-Fi và nhật ký cuộc gọi.",
            secret: "Các mốc phút lạnh tanh trên thiết bị sẽ lọc sạch mọi lời khai gian — hãy đặt mốc tử vong của bạn cạnh mốc hoạt động Wi-Fi và camera cổng.",
            clues: {
              loc1: "Vòng đeo tay đo sức khỏe trên cổ tay trái bà Hòa ghi nhận nhịp tim ổn định tới 22:23, đột ngột tụt mạnh kèm ngưng thở lúc 22:24 và mất nhịp hoàn toàn vào đúng 22:25.",
              loc2: "Nhật ký cuộc gọi trên điện thoại Hiếu khớp tuyệt đối với nhân chứng 303: cuộc gọi video kéo dài liên tục trong phòng 304 từ 22:14 đến 22:31. Trong khi đó, camera cửa hàng tiện lợi cách khu tập thể 3 km ghi rõ hình Thảo đứng chờ tính tiền lúc 22:24.",
              loc3: "Lịch sử định vị và camera cổng sân chung xác nhận từ 20:55 đến 23:30 Thảo không hề quay lại tòa nhà sau khi đi bộ ra ngõ lúc 21:18.",
              loc4: "Camera cổng sân chung tầng 1 ghi rõ ông Sáng bước xuống sân cầm xô hóa vàng lúc 22:16 và ngồi liên tục cạnh lò đốt vàng mã tới 22:34. Ngược lại, nhật ký bộ phát Wi-Fi phòng 402 cho thấy điện thoại Mai KHÔNG hề ngủ yên từ 21:30: thiết bị mở sáng màn hình truy cập mạng lúc 22:08 và vừa mở lại lúc 22:29 (chỉ 4 phút sau thời điểm nạn nhân ngừng thở).",
              loc5: "Bản sao lưu đám mây điện thoại bà Hòa lưu 4 bức ảnh chụp lén qua lỗ nhòm cửa vào 01:00 sáng các đêm trước: một bóng người mảnh khảnh xách hộp giữ lạnh thuốc y tế không nhãn bước vào phòng 402, đính kèm thư nháp hẹn gửi Thanh tra Y tế lúc 07:00 sáng mai."
            }
          }
        }
      };
    }

    // NHÁNH B: ÔNG SÁNG (THỢ SỬA KHÓA 401) — ÉP KHĂN ƯỚT LÀM NGẠT + KHÓA BẰNG CHÌA LẬU — TRẢ THÙ
    return {
      ...base,
      solution: { suspect: "Sang", method: "Suffocate", motive: "Revenge" },
      fullTruth: "<strong>Ông Sáng (Thợ sửa khóa phòng 401)</strong> là hung thủ — đúng ngày giỗ lần thứ 4 của con gái, ông gạt cầu dao tắt đèn tầng 4 lúc 22:10, dùng <strong>chìa khóa đánh lậu</strong> mở cửa phòng 404, <strong>ép khăn bông ướt bịt mũi miệng</strong> bà Hòa lúc <strong>22:15</strong> khi nạn nhân lơ mơ thuốc ngủ rồi khóa trái cửa từ bên ngoài; động cơ là <strong>trả thù chuyện bà Hòa tự giấu nhẫn vàng vu oan khiến con gái ông chết bệnh trong tù</strong>.",
      deductionSteps: [
        "Loại trừ tiêm giãn cơ (Inject) &amp; Mai (nghi phạm thế thân #1): Toàn thân nạn nhân (kể cả kẽ chân tóc sau gáy) không hề có vết kim tiêm; chốt gạt ngang bên trong đang mở và ô thông gió phủ bụi dày nguyên vẹn — bác bỏ giả thuyết kéo chốt bằng chỉ. Vỏ ống thủy tinh trong hộc rác là bẫy nhiễu (chỉ là Vitamin B12 vô hại mà Mai lén ném lúc 22:24 vì sợ bị soi), đồng thời Mai mới tan ca phòng khám lúc 21:55 và còn dừng ăn đêm lúc 22:14 — chưa kịp về tới tầng 4 vào lúc án mạng xảy ra!",
        "Loại trừ quá liều thuốc (Overdose) &amp; Thảo (nghi phạm thế thân #2): Lọ thuốc huyết áp sạch, dạ dày chỉ có 1 viên thuốc ngủ uống từ 21:15; hóa đơn/camera cửa hàng cách đó 3 km lúc 22:14 minh oan cho Thảo.",
        "Loại trừ Hiếu (nghi phạm thế thân #3): Hiếu ban đầu giấu chuyện thấy hành lang tắt điện từ 22:20 nhưng cố tình lờ đi 15 phút vì hậm hực — song từ 22:02 đến 22:30 anh ta gọi video cãi nhau liên tục trong phòng 304 (phòng 303 làm chứng + khớp nhật ký cuộc gọi), và vệt mạt đồng vàng trên cầu dao không khớp bàn tay dính băng keo đen của Hiếu.",
        "Khẳng định thủ pháp (Suffocate + chìa lậu): Kết mạc hai mắt dày đặc chấm xuất huyết Tardieu + mặt trong môi trên bầm ép vào răng + hai vệt cào chân ghế trên sàn + sợi bông thô màu xám sẫm mắc kẽ móng tay và cánh mũi nạn nhân. Cửa sắt bị khóa 2 vòng từ ngoài bằng ổ khóa chết hai mặt chìa với nhiều hạt mạt đồng vàng mới toanh rơi xuống bậc cửa!",
        "Bắt lỗi ông Sáng (chuỗi 4 chi tiết nhỏ giao nhau): (1) Ông Sáng khai xuống sân đốt vàng mã từ 22:05 đến 22:30 — nhưng bác bảo vệ và camera cổng đều xác nhận mãi tới 22:22 ông mới xách xô từ cầu thang xuống, tức ông hoàn toàn trống ngoại phạm đúng mốc 22:10–22:17; (2) Trong thùng đồ nghề phòng 401 có cây dũa khóa dính đầy mạt đồng vàng mới trùng khớp hạt mạt ở ổ khóa 404 và lẫy cầu dao; (3) Trên dây phơi ban công 401 có chiếc khăn bông thô màu xám sẫm mới vắt còn nhỏ nước trùng sợi bông ở móng tay nạn nhân; (4) Mu bàn tay trái ông có vết móng tay cào nông mới chưa đầy 2 tiếng giấu dưới băng dán cá nhân.",
        "Chốt động cơ thật: Biên nhận tiệm cầm đồ 4 năm trước đứng tên chính bà Hòa cho chiếc nhẫn vàng cùng lá thư sám hối viết dở trong ngăn bàn xác nhận bà từng tự giấu vàng vu oan cho con gái ông Sáng — trùng đúng ngày giỗ lần thứ 4 và loài hoa huệ trắng con gái ông thích."
      ],
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm dấu vết & cơ chế phòng kín",
          brief: "Bạn phụ trách kiểm tra ổ khóa, chốt gạt, ô thông gió, hộp cầu dao và vật chứng quanh tầng 4.",
          secret: "Trong khu tập thể cũ này có rất nhiều bẫy nhiễu (ống thuốc ở hộc rác, lọ thuốc trên bàn, vân tay trên tủ điện) — hãy nhìn thẳng vào cơ chế khóa cửa trước tiên.",
          clues: {
            loc1: "Hai chân trước chiếc ghế mây để lại vệt cào ngắn mới tinh dài khoảng 4 cm trên nền gạch như nạn nhân từng giãy mạnh. Vòi nước nhà tắm cũ bị rỉ sét, khóa chưa hết vòng nên nước rỉ liên tục hơn một tiếng trước rồi tràn ra khe cửa sắt.",
            loc2: "Chi tiết lật tẩy phòng kín: CHỐT GẠT NGANG BÊN TRONG hoàn toàn đang mở, và lớp bụi dày trên mép gỗ ô thông gió sát trần còn nguyên vẹn 100% — không hề có chuyện luồn dây kéo chốt! Thứ khóa chặt cửa sắt là ổ khóa chết hai mặt chìa xoay đủ 2 vòng: soi đèn pin vào khe khóa và bậc cửa thấy nhiều hạt mạt đồng vàng óng rất mới (dấu hiệu vừa có chìa mới dũa mở và khóa từ bên ngoài). Trên lẫy hộp cầu dao tầng 4 ngoài vân tay của Hiếu còn dính một vệt bụi mạt đồng vàng cực mảnh.",
            loc3: "Mặt bàn quanh bình hoa huệ trắng có một vệt nước ẩm thấm rộng bất thường. Mắc vào thanh mây sau lưng ghế là vài sợi bông thô màu xám sẫm. Lọ thuốc ngủ 10 viên còn 6 viên (vỏ hộp mua từ 5 ngày trước).",
            loc4: "Trong hộc rác hành lang tầng 4 có một vỏ ống thủy tinh y tế vỡ gói trong giấy ăn và 1 mẩu rách bao găng tay. Mở thùng đồ nghề đặt ở hiên phòng 401 thấy một cây dũa chìa khóa còn bám đầy hạt mạt đồng vàng rất mới; ngước nhìn dây phơi ngoài ban công phòng 401 thấy một chiếc khăn bông thô màu xám sẫm mới vắt còn nhỏ nước tong tỏng giữa đêm mưa lạnh.",
            loc5: "Trong ngăn bàn làm việc tầng 4, kẹp sau sổ thu tiền nhà là một tờ biên nhận tiệm cầm đồ đã ố vàng cách đây đúng 4 năm mang tên bà Hòa cho một chiếc nhẫn vàng 2 chỉ, kèm trang giấy viết dở chưa gửi: 'Nếu mai đi chùa giải hạn, có lẽ tôi phải thú thật chuyện chiếc nhẫn năm xưa...'. Giấy nhắc nợ của Hiếu chỉ là khoản nhỏ chưa đến hạn đuổi."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách xác định nguyên nhân tử vong thật sự, dấu vết sinh học và khung giờ ngừng thở.",
          secret: "Đừng để vỏ ống thủy tinh trong hộc rác dẫn hướng sang án tiêm độc — cơ thể nạn nhân mới là bằng chứng không bao giờ nói dối.",
          clues: {
            loc1: "Toàn thân nạn nhân (kể cả kẽ chân tóc sau gáy) HOÀN TOÀN KHÔNG có vết kim tiêm hay thương tích đánh đập. Ngược lại, kết mạc hai mắt dày đặc chấm xuất huyết đỏ li ti (dấu hiệu Tardieu), mặt trong môi trên có vết bầm ép chặt vào hàm răng — bằng chứng kinh điển của tử vong do NGẠT THỞ CƠ HỌC bằng vật mềm ép kín mũi miệng! Dựa vào thân nhiệt và độ cứng cơ, nạn nhân ngừng thở trong khoảng 22:13–22:17 (chỉ khoảng 5 phút sau khi đèn hành lang tắt lúc 22:10).",
            loc2: "Xét nghiệm nhanh dịch dạ dày và cốc trà gừng: nạn nhân chỉ uống đúng 1 viên thuốc ngủ liều thường lúc 21:15 khiến cơ thể lơ mơ mất sức chống cự — hoàn toàn không bị quá liều thuốc ngủ hay trúng độc.",
            loc3: "Lọ thuốc huyết áp Thảo mang tới hoàn toàn sạch, không có mùi cồn sát trùng quanh nạn nhân hay nhà tắm. Soi kính lúp kẽ móng tay phải và mép lỗ mũi bà Hòa phát hiện vài sợi bông thô màu xám sẫm lẫn độ ẩm nhẹ.",
            loc4: "Kiểm tra nhanh phần cặn trong vỏ ống thủy tinh vỡ tìm thấy ở hộc rác hành lang: chỉ là dung dịch Vitamin B12 thông thường (dùng bổ trợ đau thần kinh tọa), hoàn toàn không có độc chất hay thuốc giãn cơ.",
            loc5: "Quan sát nhanh bàn tay 4 nghi phạm: tay Hiếu dính vết băng keo đen sạch hoàn toàn mạt đồng; tay Mai và Thảo không có vết trầy; riêng mu bàn tay trái ông Sáng dán một miếng băng cá nhân mới — bóc nhẹ mép băng thấy vết móng tay cào nông dài 1,5 cm có vảy máu mới đông chưa quá 2 tiếng."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách khai thác mâu thuẫn lời khai, kiểm chứng từng mốc phút và đào sâu động cơ thực sự.",
          secret: "Nhiều người ở tầng 4 sẽ trả lời rất ấp úng vì những rắc rối riêng không liên quan đến án mạng — hãy kiểm tra thật kỹ ai là người nói dối về đúng khung giờ 22:10–22:20!",
          clues: {
            loc1: "Bà cụ phòng 403 kể rõ: chỉ khoảng 5 phút sau khi đèn hành lang vụt tắt (tầm 22:15), bà nghe tiếng ghế gỗ cào nặng xuống nền gạch phòng 404 rồi im bặt — khoảng 2 phút sau có tiếng chìa khóa sắt xoay hai vòng khô khốc ngay phía ngoài cửa.",
            loc2: "Hiếu ban đầu lúng túng thừa nhận có nói dối một chi tiết: thực ra cậu đã thấy hành lang tầng 4 tối om từ lúc 22:20 qua ô thoáng cầu thang, nhưng vì còn hậm hực nên cố tình lờ đi 15 phút tới 22:35 mới lên bật lại. Anh hàng xóm 303 xác nhận nghe rõ Hiếu gọi video cãi nhau liên tục trong phòng 304 từ 22:02 đến 22:30.",
            loc3: "Mai tỏ ra rất lúng túng khi bị hỏi về vỏ ống thủy tinh ở hộc rác, cuối cùng cô thú nhận mình có ra hành lang ném vỏ ống Vitamin B12 lúc 22:24 (sợ bà Hòa bắt bẻ chuyện tự tiêm vitamin ở nhà). Tuy nhiên bác sĩ trưởng ca trực xác nhận Mai mới tan ca phòng khám lúc 21:55, và chị chủ quán phở đầu phố nhớ rõ Mai còn ngồi ăn vội tới tận 22:16 mới về khu nhà. Thảo cũng có hóa đơn cửa hàng tiện lợi cách đó 3 km in lúc 22:14.",
            loc4: "Điểm mâu thuẫn chí mạng thuộc về ông Sáng: ông khẳng định chắc nịch mình đã xuống sân chung đốt vàng mã từ 22:05 (trước khi mất điện) và ngồi đó tới 22:30. Thế nhưng bác bảo vệ dưới sân nhớ rất rõ: lúc 22:10–22:20 sân chung hoàn toàn vắng bóng người, mãi tới 22:22 mới thấy ông Sáng lật đật xách xô sắt từ cầu thang bước xuống châm lửa!",
            loc5: "Khi giải thích vết cào trên mu bàn tay trái, ông Sáng bảo bị ổ khóa gỉ cào từ đầu giờ chiều. Lúc nghe nhắc tới bó hoa huệ trắng trong phòng 404, ánh mắt ông thoáng cứng đờ — bà hàng xóm 403 thì thầm hoa huệ trắng chính là loài hoa duy nhất con gái ông yêu thích lúc còn sống, và hôm nay đúng ngày giỗ lần thứ 4 của cô bé."
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Dữ liệu thiết bị & camera khu tập thể",
          brief: "Bạn phụ trách đối chiếu vòng đeo tay sức khỏe, camera cổng, máy chấm công và lịch sử giao dịch.",
          secret: "Đừng tin lời khai miệng về giờ giấc — hãy ghép thời điểm ngừng thở trên vòng tay sức khỏe với khung hình camera cổng sân chung.",
          clues: {
            loc1: "Vòng đeo tay đo sức khỏe trên cổ tay trái bà Hòa ghi nhận nhịp tim loạn mạnh kèm chỉ số oxy tụt sâu từ 22:13 rồi ngừng đập vĩnh viễn vào đúng 22:15 (chỉ 5 phút sau khi đèn hành lang tắt lúc 22:10).",
            loc2: "Dữ liệu chấm công phòng khám xác nhận Mai tan ca lúc 21:55 và lịch sử thanh toán quán phở cách khu tập thể 2 km ghi đúng 22:14; camera cửa hàng tiện lợi xác nhận Thảo cách hiện trường 3 km lúc 22:14; nhật ký cuộc gọi video của Hiếu chạy liên tục tại phòng 304 từ 22:02 đến 22:30.",
            loc3: "Camera góc ngã tư gần sạp hoa đầu ngõ ghi hình lúc 17:45 chiều nay một người đàn ông lớn tuổi mặc áo khoác tối màu (dáng người khớp phòng 401) mua liền 2 bó hoa huệ trắng lớn mang về hướng khu tập thể.",
            loc4: "Camera cổng sân chung tầng 1 vạch trần hoàn toàn lời khai của ông Sáng: suốt khung 22:05–22:21 không hề có ai đứng cạnh lò hóa vàng; mãi tới đúng 22:22 ông Sáng mới bước nhanh từ chân cầu thang ra sân cầm xô sắt, liên tục ngoái đầu nhìn lên phía tầng 4.",
            loc5: "Trong mục ghi chú điện thoại bà Hòa có một đoạn tin nháp viết dang dở gửi tổ trưởng dân phố: 'Chuyện chiếc nhẫn vàng 4 năm trước tôi đã tìm lại được biên nhận cũ, định sáng mai gặp mặt nói chuyện rõ ràng một lần cho nhẹ lòng'."
          }
        }
      }
    };
  }
};