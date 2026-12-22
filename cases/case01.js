window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case01"] = {
  id: "case01",
  order: 1,
  noLocks: true,
  menuTitle: "Vụ 01: Đêm Mưa Nhà Gỗ Rừng Thông",
  build: function(variant, _legacyCode) {
    const base = {
      noLocks: true,
      tag: "HỒ SƠ #01 • NHÀ GỖ RỪNG THÔNG",
      title: "ĐÊM MƯA TẠI NHÀ GỖ BỊ CÔ LẬP",
      intro: "Gió núi rít qua từng kẽ ván gỗ cũ. Doanh nhân Trần Quân (54 tuổi) gọi 4 người dính líu vụ sập công trình 3 năm trước lên căn nhà gỗ giữa rừng thông để 'chốt hết nợ cũ'. Sạt lở cắt đứt đường đèo và làm mất sóng điện thoại (nhưng Wi-Fi nội bộ và cảm biến nhà vẫn lưu nhật ký). 22:00, cả nhóm phá chốt gỗ cài trong phòng áp mái thì thấy ông Quân gục chết dưới cửa sổ hé mở 10 cm, tay cào xước bệ gỗ. Trên bàn có ly rượu vang đổ cạn và cốc sứ nước gừng cạn đáy. Không khí vương mùi cay đắng lạ lẫn hơi tro lạnh từ lò sưởi đã tàn.",
      timeline: [
        "19:00 — Hoàng, Linh, Phát và Trang ăn tối cùng ông Quân ở tầng trệt.",
        "20:30 — Sạt lở chắn đường, mất sóng. Ông Quân than lạnh, lên phòng áp mái nghỉ trước, hẹn 22:00 họp.",
        "20:45 — Phát mang xô than lên nhóm lò sưởi phòng áp mái trước mặt mọi người rồi xuống; khói thoát bình thường.",
        "21:45 — Cả căn nhà gỗ bất ngờ mất điện tối om suốt 6 phút.",
        "21:51 — Điện dự phòng sáng trở lại.",
        "22:00 — Gõ cửa không ai đáp, cả nhóm phá chốt cài trong và thấy xác ông Quân."
      ],
      suspects: [
        { id: "Hoang", name: "Hoàng (Đối tác cũ)", desc: "Nợ ông Quân 12 tỷ sau vụ sập công trình. Cãi lớn lúc ăn tối và mang rượu vang lên phòng áp mái lúc 21:05." },
        { id: "Linh", name: "Linh (Vợ cũ nạn nhân)", desc: "Đang tranh chấp quyền nuôi con và bị ông Quân dọa bóc chuyện giấy tờ cũ. Mang cốc nước gừng lên phòng lúc 21:13." },
        { id: "Phat", name: "Phát (Tài xế cũ vừa ra tù)", desc: "Ngồi tù thay ông Quân 3 năm; mẹ anh vừa mất vì thiếu tiền chạy thận. Rành điện, lò sưởi và ra sân mưa lúc 21:12–21:24." },
        { id: "Trang", name: "Trang (Nhà báo điều tra)", desc: "Từng bị ông Quân ép mất việc 3 năm trước. Mang thuốc ngủ kê đơn trong balo, hay lén ghi âm và biến mất khỏi phòng khách lúc 21:16–21:30." }
      ],
      methods: [
        { id: "PoisonDrink", label: "Đầu độc cực nhanh qua đồ uống riêng trong phòng áp mái" },
        { id: "COGas", label: "Chặn kín đường thoát khói lò sưởi từ bên ngoài khiến khí CO tràn ngược vào phòng" },
        { id: "SedativeOverdose", label: "Pha quá liều thuốc an thần mạnh vào đồ uống cùng rượu gây ngừng thở" }
      ],
      motives: [
        { id: "M_Debt", label: "Xóa món nợ 12 tỷ hoặc giữ quyền dự án đất ven hồ" },
        { id: "M_Revenge", label: "Trả thù cho người thân đã khuất hoặc cuộc đời bị hủy hoại" },
        { id: "M_Silence", label: "Bịt miệng nạn nhân trước khi bằng chứng phạm pháp bị gửi đi sáng mai" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng áp mái, lò sưởi & thi thể ông Quân" },
        { id: "loc2", name: "2. Phòng khách, cầu thang gỗ & quầy rượu" },
        { id: "loc3", name: "3. Nhà bếp, tủ đông & đồ đạc 4 vị khách" },
        { id: "loc4", name: "4. Phòng máy phát, tường ngoài & sân sau" },
        { id: "loc5", name: "5. Phòng làm việc tầng 1 & dữ liệu cá nhân" }
      ]
    };

    if (variant === "A") {
      return {
        ...base,
        solution: { suspect: "Linh", method: "PoisonDrink", motive: "M_Silence" },
        fullTruth: "<strong>Linh</strong> là hung thủ. Biết sáng mai ông Quân sẽ gửi đơn tố cáo mình làm giả hồ sơ y tế và chữ ký trong vụ tranh quyền nuôi con (có thể ngồi tù), lúc <strong>21:13</strong> cô pha chất độc thực vật tác động cực nhanh vào <strong>cốc nước gừng mật ong</strong> mang lên phòng áp mái. Cô ở lại đến <strong>21:18</strong> để chắc chắn ông uống cạn rồi đi thẳng xuống bếp rửa giấu lọ độc. Ông Quân vừa cài chốt cửa trong thì độc phát tác lúc <strong>21:19</strong>, loạng choạng cào cửa sổ tìm khí thở và ngừng tim đúng <strong>21:22</strong>. Cú cúp điện <strong>21:45</strong> chỉ là màn trùng hợp do <strong>Phát</strong> tự gạt cầu chì để lẻn tìm giấy chu cấp cho mẹ.",
        deductionSteps: [
          "Chốt hung khí độc uống nhanh &amp; loại trừ 2 hướng còn lại: Mặt môi tím sẫm, mũi họng sạch bụi tro, máu không nhiễm CO và miệng ống khói phụ ngoài sân còn nguyên mạng nhện (loại khí CO). Rượu vang sạch, máu không có thuốc ngủ, vỉ thuốc của Trang là loại nhẹ khớp đơn mua 2 ngày trước (loại thuốc an thần). Cặn tinh dầu đắng cay chỉ tập trung trong đáy cốc sứ nước gừng — độc phát tác cực nhanh trong 4–7 phút.",
          "Giải oan cho Hoàng (bẫy khuy bạc &amp; nói dối): Hoàng lẻn chụp trộm hợp đồng nợ lúc 21:10 nên làm rơi khuy bạc dưới gầm bàn. Nhưng chính bức ảnh chụp lúc 21:10 cho thấy lúc đó ly rượu còn đầy, chưa hề có cốc nước gừng và cửa sổ vẫn đóng kín; tới 21:14 ông Quân vẫn gõ lưu ghi chú trên điện thoại.",
          "Giải oan cho Phát (bẫy mất điện 21:45 &amp; bùn đỏ): Vết bùn trên cầu thang là từ lúc Phát xách than lúc 20:45; rêu mái hiên dưới cửa sổ nguyên vẹn nên không thể leo từ ngoài trời. Cú ngắt cầu chì lúc 21:45 do Phát làm để tìm giấy chu cấp xảy ra sau khi ông Quân chết tới 23 phút (21:22).",
          "Giải oan cho Trang (bẫy biến mất 21:16–21:30): Trang đúng là lén rời phòng khách lúc 21:16, nhưng Hoàng xác nhận chạm mặt cô ở hành lang tầng trệt lúc 21:16 và cảm biến cầu thang không hề có lượt đi lên nào từ 21:14 đến 21:18 — chứng minh Trang không lên phòng áp mái.",
          "Khóa chết Linh bằng chuỗi giao điểm: Linh khai xuống cầu thang lúc 21:15 khi nạn nhân 'chưa uống ngụm nào', nhưng (1) cốc sứ gừng thực tế đã cạn sạch; (2) cảm biến cầu thang chỉ ghi 1 lượt lên lúc 21:13 và 1 lượt xuống thẳng hướng bếp đúng 21:18 (trùng tiếng đóng cửa và bước chân Trang nghe thấy, dẫn thẳng tới lọ độc rửa vội cạnh bồn rửa bát); (3) đúng 1 phút sau khi cô rời phòng (21:19) tim nạn nhân loạn nhịp dữ dội rồi ngừng lúc 21:22; (4) trên bàn và máy tính bảng ông Quân có bộ hồ sơ chữ ký giả vụ giành quyền nuôi con hẹn gửi công an sáng mai — chốt động cơ bịt miệng (M_Silence)."
        ],
        roles: {
          detective: {
            badge: "HIỆN TRƯỜNG",
            title: "Khám nghiệm phòng kín & dấu vết",
            brief: "Kiểm tra lò sưởi, đồ uống, nhà bếp, sân sau và hồ sơ tầng 1.",
            secret: "Đừng vội tin cú mất điện lúc 21:45 là lúc hung thủ ra tay.",
            clues: {
              loc1: "Ống khói lò sưởi thông thoáng, không có tro thổi ngược. Rêu trên mái hiên dưới cửa sổ hé mở còn nguyên, không dấu leo trèo. Dưới gầm bàn rơi chiếc khuy bạc; trên bàn có ly rượu vang đổ và cốc sứ gừng cạn sạch đáy, thoảng mùi cay đắng.",
              loc2: "Trên bậc cầu thang gỗ có 2 vệt bùn đỏ mờ ở mép phải. Chai rượu vang mở dở trên quầy còn hơn nửa chai. Hành lang tầng 2 sạch khô, gần tay vịn có vài giọt nước gừng nhỏ khô lại.",
              loc3: "Tủ đông có khay đá sạch, thiếu 2 viên. Kẹt dưới khăn lau cạnh bồn rửa bát là một lọ thủy tinh nhỏ cỡ ngón tay đã tráng vội nhưng còn vương mùi tinh dầu cay đắng. Balo Trang có vỉ thuốc ngủ thiếu 2 viên kèm đơn mua 2 ngày trước.",
              loc4: "Miệng ống thoát khói phụ bên hông phòng máy phát khô cong, mạng nhện cũ trên mép sắt còn nguyên. Ngoài sân có chiếc găng tay rách dính dầu máy cũ. Trong hộp cầu chì tổng có vết cạy mới tinh.",
              loc5: "Trên bàn tầng 1 có 3 tập giấy: (1) Giấy nợ 12 tỷ của Hoàng kẹp tờ nháp đồng ý gia hạn 6 tháng; (2) Sao kê cắt tiền chạy thận của mẹ Phát suốt 14 tháng; (3) Phong bì niêm phong ghi 'Nộp sáng mai' chứa hồ sơ y tế bị khoanh đỏ chữ ký giả trong vụ giành quyền nuôi con."
            }
          },
          forensic: {
            badge: "PHÁP Y",
            title: "Khám nghiệm tử thi & độc chất",
            brief: "Xác định nguyên nhân chết, nguồn độc và dấu vết trên tay 4 người.",
            secret: "Đừng đoán hung khí qua mùi phòng hay màu sắc — hãy bám chặt mẫu thử trong cơ thể và đồ uống.",
            clues: {
              loc1: "Mặt và môi nạn nhân tím sẫm, mũi và cổ họng sạch bóng bụi tro, máu hoàn toàn không nhiễm khí CO. Tim co thắt vỡ nhịp cực nhanh — dấu hiệu trúng độc tố thực vật tác động cấp (chỉ 4–7 phút từ lúc uống tới khi chết). Giờ chết quanh 21:20–21:26.",
              loc2: "Rượu vang trong chai và vết rượu ngấm trên thảm phòng áp mái đều sạch 100%, không có chất độc hay thuốc ngủ. Ngược lại, cặn chất độc đắng cay tập trung rõ nhất quanh đáy cốc sứ đựng nước gừng.",
              loc3: "Đá trong tủ đông là nước lọc sạch. Vỉ thuốc ngủ của Trang là loại nhẹ liều 1 viên/tối, thiếu 2 viên khớp đúng ngày mua 2 ngày trước; máu nạn nhân sạch hoàn toàn thuốc an thần.",
              loc4: "Chiếc găng tay rách ngoài sân chỉ dính dầu bôi trơn máy phát cũ, không dính hóa chất hay tro than. Cổ tay nạn nhân không có vết trói giằng co; đầu móng tay dính vài dăm gỗ từ bệ cửa sổ.",
              loc5: "Soi nhanh tay 4 vị khách: ngón giữa Hoàng dính mực bi xanh; mu bàn tay phải Linh có vết xước nông đã khép miệng; kẽ móng Phát bám dầu máy cũ; tay Trang sạch trơn."
            }
          },
          profiler: {
            badge: "THẨM VẤN",
            title: "Bắt mâu thuẫn lời khai",
            brief: "Đêm nay ai cũng giấu một chuyện mờ ám — hãy tách tội nhỏ khỏi tội giết người.",
            secret: "Chú ý những phút chênh lệch rất nhỏ quanh mốc 21:15–21:19 ở cầu thang.",
            clues: {
              loc1: "Linh khai bình thản: mang cốc nước gừng lên lúc 21:13 vì thấy ông Quân ho, đặt lên bàn rồi xuống ngay lúc 21:15 — lúc đó ông kêu nóng, tự mở hé cửa sổ và vẫn cầm điện thoại chưa uống ngụm nào.",
              loc2: "Hoàng ban đầu chối nhưng sau thú nhận lẻn tới bàn chụp trộm hợp đồng nợ lúc 21:10 (làm rơi khuy bạc) rồi xuống lầu lúc 21:11. Anh ở nhà vệ sinh tầng 1 tới 21:16, bước ra chạm mặt Trang ở hành lang rồi về phòng nghỉ tới 21:21.",
              loc3: "Trang thú nhận rời phòng khách lúc 21:16 để nghe lỏm gần cầu thang rồi lẻn vào phòng làm việc lúc 21:20. Cô kể: khoảng 21:18 nghe cửa lầu 2 đóng rất khẽ, rồi tiếng chân ai đó đi vội xuống cầu thang rẽ thẳng vào bếp.",
              loc4: "Phát khai ra sân từ 21:12–21:24 xem xe ngập nước và kiểm tra máy phát (vết bùn cầu thang là lúc xách than 20:45). Anh thừa nhận chính tay rút cầu chì lúc 21:45 để có 6 phút tối lẻn vào phòng làm việc tìm giấy chu cấp cho mẹ.",
              loc5: "Cả 4 khách đều xác nhận trong bữa tối ông Quân buông một câu lạnh lẽo: 'Sáng mai sẽ có người phải trả giá trước pháp luật', nhưng không nói đích danh ai. Cả 4 người đều từng qua lại nhà gỗ này và rành lối vào bếp."
            }
          },
          cyber: {
            badge: "KỸ THUẬT SỐ",
            title: "Đồng hồ sức khỏe & cảm biến nhà",
            brief: "Đối chiếu nhịp tim nạn nhân với ảnh chụp, cảm biến cầu thang và máy tính bảng.",
            secret: "Cảm biến cầu thang không biết tên ai — nhưng nó ghi chính xác từng lượt lên xuống.",
            clues: {
              loc1: "Đồng hồ trên tay ông Quân ghi: nhịp tim ổn định tới 21:18, bất ngờ nhảy loạn dữ dội lúc 21:19 rồi ngừng hẳn đúng 21:22. Điện thoại ông còn gõ lưu bản ghi chú công việc lần cuối lúc 21:14.",
              loc2: "Thư viện ảnh máy Hoàng (tự lưu qua Wi-Fi lúc 21:11) có bức ảnh chụp vội mặt bàn áp mái đóng dấu 21:10: tờ hợp đồng ở giữa, ly rượu vang còn đầy, chưa hề có cốc sứ nước gừng và cửa sổ phía sau đóng chặt.",
              loc3: "Đèn cảm biến chân cầu thang ghi đúng 3 lượt từ 21:10 đến 21:30: 21:11 (đi xuống), 21:13 (đi lên) và 21:18 (đi xuống thẳng hướng bếp) — không hề có lượt đi lên nào giữa 21:14–21:18. Máy Linh sạc ở phòng khách không mở màn hình suốt 21:12–21:19.",
              loc4: "Cảm biến cửa sau mở ra lúc 21:12 và đóng lúc 21:24; đồng hồ nước ngoài sân không biến động lạ. Cầu dao phòng làm việc và điện tổng bị ngắt tay đúng 21:45–21:51.",
              loc5: "Máy tính bảng ông Quân có 1 email hẹn gửi 07:00 sáng mai tới cơ quan công an tố cáo hành vi làm giả hồ sơ y tế và chữ ký giám hộ, kèm thư mục giấy nợ của Hoàng và bản sao loạt bài điều tra cũ của Trang."
            }
          }
        }
      };
    }

    // NHÁNH B: PHÁT — CHẶN ỐNG THOÁT KHÓI GÂY NGỘ ĐỘC KHÍ CO — TRẢ THÙ CHO MẸ
    return {
      ...base,
      solution: { suspect: "Phat", method: "COGas", motive: "M_Revenge" },
      fullTruth: "<strong>Phát</strong> là hung thủ. Biết chính ông Quân đã nhẫn tâm khóa tiền chạy thận suốt 14 tháng khiến mẹ mình chết bệnh, lúc <strong>21:12</strong> Phát ra cửa hậu, xả vòi nước sân sau nhúng ướt vải lúc <strong>21:13</strong>, kê thùng gỗ leo lên bịt kín <strong>miệng thoát khói phụ</strong> bên hông tường máy phát. Khí CO từ lò sưởi dội ngược vào phòng làm oxy máu ông Quân tụt từ <strong>21:18</strong> và ngừng tim lúc <strong>21:26</strong>. Đến <strong>21:45</strong>, Phát cúp cầu dao 6 phút để lẻn ra tháo vật bịt ống khói và rửa sạch tro đen lúc <strong>21:48</strong>.",
      deductionSteps: [
        "Bóc bẫy sắc da đỏ hồng &amp; chốt hung khí khí CO: Mặt môi nạn nhân đỏ hồng tươi dễ bị nhầm với độc xyanua, nhưng mũi họng đầy bụi tro mịn và máu nhiễm khí CO đặc nặng; rượu vang, cốc nước gừng, đá lạnh đều sạch 100%, không có thuốc độc hay thuốc ngủ. Tro quanh miệng lò sưởi bị thổi ngược ra sàn, còn miệng ống thoát khói phụ bên hông máy phát có vòng rêu bị lau trượt còn ẩm ướt.",
        "Xác định khung giờ gây án &amp; dàn dựng: Đồng hồ sức khỏe báo oxy máu tụt từ 21:18 và ngừng tim đúng 21:26 — nghĩa là ống khói bị bịt kín từ ngoài trời quanh 21:13–21:16, rồi bị ai đó lẻn ra tháo bỏ lúc cúp điện 21:45–21:51.",
        "Giải oan cho Hoàng &amp; Linh (cặp ngoại phạm chéo): Ảnh chụp trộm lúc 21:10 cho thấy lò sưởi vẫn cháy đều; cảm biến cầu thang xác nhận Hoàng xuống lúc 21:11, Linh lên 21:13 và xuống đúng 21:15 (từ 21:16–21:29 không ai lên lầu 2). Suốt 21:16–21:30, Hoàng và Linh ngồi cãi nhau nhỏ ở phòng khách (Trang xác nhận nhìn thấy cả hai).",
        "Giải oan cho Trang (bẫy mất tích 21:16–21:30): Dù Trang rời phòng khách đúng khung 21:16–21:30 để nghe lỏm và lẻn vào phòng làm việc, cảm biến cửa hậu chỉ mở đúng 2 khung 21:12–21:24 và 21:46–21:50 — chứng minh Trang không hề ra sân sau.",
        "Khóa chết Phát bằng 4 chi tiết phản chủ: (1) Phát khai suốt 21:12–21:24 chỉ đứng trú ở mái hiên trước trông xe bán tải (nền sỏi đen), nhưng đèn cảm biến mái hiên trước KHÔNG bật lần nào từ 21:10–21:28, còn thùng gỗ dưới miệng ống khói tường sau in 2 vệt bùn đỏ; (2) Cảm biến cửa hậu mở đúng khung 21:12–21:24 và mở lại lúc 21:46–21:50 giữa 6 phút mất điện (lúc Phát khai ngồi im trong hành lang); (3) Đồng hồ nước vòi sân sau tăng vọt đúng 21:13 (nhúng ướt vải bịt ống) và 21:48 (rửa sạch tro, để lại vũng nước tro xám đen dưới sỏi); (4) Từng tự sửa lò sưởi căn nhà này 4 năm trước, còn sao kê và tin nhắn chưa đọc trên máy tính bảng xác nhận ông Quân tự tay khóa viện phí chạy thận của mẹ Phát — chốt động cơ trả thù (M_Revenge)."
      ],
      roles: {
        detective: {
          badge: "HIỆN TRƯỜNG",
          title: "Khám nghiệm phòng kín & dấu vết ngoài sân",
          brief: "Soi kỹ lò sưởi, lối ra sân sau, tường máy phát và hồ sơ tầng 1.",
          secret: "Đôi khi hung thủ chẳng cần bước qua cửa phòng kín vào phút nạn nhân tắt thở.",
          clues: {
            loc1: "Lò sưởi đã tàn, nhưng quanh miệng lò có vệt tro xám bị thổi tản ngược ra sàn gỗ khác thường. Cửa sổ hé mở 10 cm, bệ gỗ in vệt móng tay cào hướng ra ngoài. Dưới gầm bàn rơi chiếc khuy bạc; trên bàn có ly rượu đổ và cốc sứ gừng cạn đáy.",
            loc2: "Cầu thang gỗ sạch khô, không có bùn. Gần lối cửa hậu dẫn ra sân sau có 2 vệt bùn đất đỏ mờ mới khô. Chai rượu vang trên quầy còn hơn nửa chai.",
            loc3: "Tủ đông có khay đá sạch, thiếu 2 viên. Trên bệ bếp gần cửa hậu có vài giọt nước rơi khô; balo Trang có vỉ thuốc ngủ thiếu 2 viên kèm hóa đơn mua cách đây 2 ngày.",
            loc4: "Bên hông tường máy phát (nền đất đỏ, khuất lối xe đậu sỏi đen phía trước) có miệng ống thoát khói phụ nối từ lò sưởi áp mái. Rêu quanh mép ống sắt có một vòng bị quẹt sạch còn ẩm; bên dưới là thùng gỗ kê chân in 2 vệt bùn đỏ mới.",
            loc5: "Trên bàn tầng 1 có 3 tập giấy: (1) Giấy nợ 12 tỷ của Hoàng kẹp tờ nháp gia hạn 6 tháng; (2) Sao kê cho thấy ông Quân chủ động cắt tiền chạy thận của mẹ Phát suốt 14 tháng trước khi bà mất; (3) Thư luật sư báo tòa tạm giao con cho Linh nhưng ông Quân định kháng cáo."
          }
        },
        forensic: {
          badge: "PHÁP Y",
          title: "Khám nghiệm tử thi & độc chất",
          brief: "Phân tích đúng nguyên nhân chết và soi kỹ mọi mẫu đồ uống.",
          secret: "Đừng để sắc mặt đỏ hồng đánh lừa sang trúng độc — hãy kiểm tra khí quản và máu.",
          clues: {
            loc1: "Mặt và môi nạn nhân ửng đỏ hồng tươi rất dễ nhầm trúng độc xyanua. Nhưng mũi và cổ họng bám đầy bụi tro đen mịn, xét nghiệm nhanh máu nhiễm khí CO đặc nặng — tử vong do ngạt khói. Giờ chết quanh 21:24–21:28.",
            loc2: "Rượu vang trong chai, vết rượu đổ trên sàn và cặn cốc nước gừng đều sạch 100%, không có chút chất độc hay thuốc ngủ nào.",
            loc3: "Đá trong tủ đông là nước lọc sạch. Vỉ thuốc ngủ của Trang là loại nhẹ liều 1 viên/tối, thiếu 2 viên khớp ngày mua 2 ngày trước; máu nạn nhân hoàn toàn không có thuốc an thần.",
            loc4: "Cạnh vòi nước ngoài sân sau có vài vệt nước đục màu xám đen mới thấm xuống sỏi chưa khô hẳn, thoảng mùi khét ẩm của tro than lạnh.",
            loc5: "Soi nhanh tay 4 vị khách: ngón giữa Hoàng dính mực bi xanh; mu bàn tay phải Linh có vết xước nông đã khép miệng; tay Trang sạch; tay Phát thoảng mùi xà phòng rửa kỹ lẫn dầu máy cũ."
          }
        },
        profiler: {
          badge: "THẨM VẤN",
          title: "Bắt mâu thuẫn lời khai & vị trí đứng",
          brief: "Hỏi kỹ từng người đã đứng chính xác ở đâu từ 21:12 đến 21:51.",
          secret: "Lời nói dối về chỗ đứng trú mưa đôi khi nặng hơn cả việc mang đồ lên phòng.",
          clues: {
            loc1: "Linh khai mang nước gừng lên lúc 21:13 rồi xuống ngay lúc 21:15 — lúc đó cửa sổ đóng kín, ông Quân kêu phòng hơi bí mùi khói nhẹ nhưng vẫn tỉnh táo. Suốt 21:16–21:30 cô ngồi ở phòng khách tranh cãi nhỏ với Hoàng.",
            loc2: "Hoàng thú nhận lẻn tới bàn chụp trộm hợp đồng lúc 21:10 (làm rơi khuy bạc) rồi xuống lúc 21:11. Anh xác nhận từ 21:16 đến 21:30 ngồi phòng khách cãi nhau với Linh vì chuyện cũ.",
            loc3: "Trang thừa nhận rời phòng khách lúc 21:16 để nghe lỏm rồi lẻn vào phòng làm việc tầng 1 tới 21:30. Cô xác nhận 21:15 thấy Linh đi xuống rất vội, sau đó nhìn thấy cả Hoàng lẫn Linh ngồi ở phòng khách.",
            loc4: "Phát khẳng định chắc nịch: từ 21:12 đến 21:24 chỉ đứng trú dưới mái hiên trước trông xe bán tải vì sợ nước sạt lở ngập lốp. Còn 6 phút cúp điện 21:45–21:51, anh nói mình ngồi im trong hành lang sau chờ máy phát chạy lại.",
            loc5: "Quản gia kể trước bữa tối ông Quân bóng gió: 'Đêm nay ai còn nợ gì tôi cũng dứt điểm hết'. Ngoài ra 4 năm trước, chính Phát là người từng tự tay sửa đường ống lò sưởi và máy phát cho căn nhà gỗ này."
          }
        },
        cyber: {
          badge: "KỸ THUẬT SỐ",
          title: "Oxy máu, cảm biến cửa & đồng hồ nước",
          brief: "Đối chiếu giờ tụt oxy của nạn nhân với cảm biến hiên trước, cửa hậu và vòi nước.",
          secret: "Cảm biến ngoài sân sẽ phản bội ngay kẻ nói dối về chỗ đứng trong cơn mưa.",
          clues: {
            loc1: "Đồng hồ trên tay ông Quân ghi: oxy máu bắt đầu tụt đều từ 21:18 và tim ngừng hẳn đúng 21:26. Điện thoại nạn nhân còn sáng màn hình mở khóa ngắn lúc 21:17.",
            loc2: "Ảnh chụp trộm hợp đồng trên máy Hoàng (đồng bộ lúc 21:11) đóng dấu 21:10: phía sau tờ hợp đồng, cửa sổ phòng áp mái đóng kín và lò sưởi vẫn cháy sáng bình thường.",
            loc3: "Đèn cảm biến chân cầu thang bật lúc 21:11 (đi xuống), 21:13 (đi lên) và 21:15 (đi xuống). Từ 21:16 đến 21:29 hoàn toàn không có chuyển động nào trên cầu thang hay hành lang lầu 2.",
            loc4: "Đèn cảm biến mái hiên trước (chỗ đậu xe bán tải) KHÔNG bật lần nào từ 21:10 đến 21:28! Ngược lại, cảm biến cửa hậu ra sân sau mở đúng 2 khung 21:12–21:24 và 21:46–21:50; đồng hồ nước vòi sân sau tăng vọt lúc 21:13 và 21:48.",
            loc5: "Máy tính bảng ông Quân lưu lịch sử chuyển tiền: mục 'Viện phí chạy thận — bà M.' bị ông tự bấm 'Khóa vĩnh viễn' 14 tháng trước, kẹp dưới cùng là tin nhắn cầu cứu chưa từng được mở đọc từ số của Phát ngày mẹ anh hấp hối."
          }
        }
      }
    };
  }
};
