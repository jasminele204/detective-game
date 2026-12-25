window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case01"] = {
  id: "case01",
  order: 1,
  noLocks: true,
  formatVersion: "v1",
  menuTitle: "Vụ 01: Đêm Mưa Nhà Gỗ Rừng Thông (Format v1)",
  build: function(variant, _legacyCode) {
    const base = {
      noLocks: true,
      tag: "HỒ SƠ #01 • NHÀ GỖ RỪNG THÔNG • FORMAT V1",
      title: "ĐÊM MƯA TẠI NHÀ GỖ BỊ CÔ LẬP",
      intro: "Mưa rừng đập lạnh buốt lên mái gỗ. Doanh nhân Trần Quân (54 tuổi) hẹn 4 người dính líu vụ sập công trình 3 năm trước lên nhà gỗ biệt lập để 'chốt sổ dứt điểm' trước chuyến đi nước ngoài sáng mai. Sau bữa tối, sạt lở chặn kín đường đèo, cắt đứt sóng di động (điện nội bộ, Wi-Fi cục bộ và cảm biến vẫn lưu nhật ký). Đúng 22:00, cả nhóm phá chốt cài trong phòng áp mái thì thấy ông Quân gục chết dưới chân cửa sổ hé mở 10cm, mười đầu ngón tay bấu trầy ván sàn, mắt mở trừng đục ngầu nhìn ra bóng rừng đen. Trên bàn là ly rượu vang đổ nghiêng, cốc sứ gừng mật ong nguội ngắt, lò sưởi đã tắt lịm trong mùi khói ẩm lạnh.",
      timeline: [
        "19:00 — Cả 4 vị khách (Hoàng, Linh, Phát, Trang) ăn tối cùng ông Quân tại tầng trệt.",
        "20:30 — Sạt lở chắn đường đèo, mất sóng di động. Ông Quân kêu lạnh ngực, lên phòng áp mái nghỉ sớm và chốt lịch 22:00 họp.",
        "20:45 — Phát mang xô than lên nhóm lò sưởi áp mái trước mặt mọi người rồi xuống tầng trệt; lửa cháy đều, khói thoát êm.",
        "21:45 — Toàn bộ nhà gỗ đột ngột tắt điện tối đen suốt 6 phút.",
        "21:51 — Nguồn điện dự phòng đóng lại bình thường.",
        "22:00 — Cả 4 người gõ cửa không ai đáp, phá chốt cài trong và phát hiện thi thể."
      ],
      suspects: [
        {
          id: "Hoang",
          name: "Hoàng (Đối tác cũ)",
          desc: "Nợ nạn nhân 12 tỷ sau vụ sập công trình, đối mặt lệnh siết dự án đất ven hồ vào sáng mai. Cãi vã gay gắt lúc ăn tối và mang rượu vang lên phòng áp mái lúc 21:05."
        },
        {
          id: "Linh",
          name: "Linh (Vợ cũ nạn nhân)",
          desc: "Đang tranh quyền nuôi con và bị nắm chứng từ nhạy cảm có thể phải hầu tòa. Mu bàn tay phải có vết xước nông mới; mang cốc gừng nóng lên phòng lúc 21:13."
        },
        {
          id: "Phat",
          name: "Phát (Tài xế cũ)",
          desc: "Từng đi tù thay ông Quân 3 năm; mẹ anh vừa mất vì suy thận sau khi bị cắt tiền chạy thận. Rành điện, cơ khí, lò sưởi và ra ngoài trời mưa từ 21:12 đến 21:24."
        },
        {
          id: "Trang",
          name: "Trang (Nhà báo điều tra)",
          desc: "Từng bị ông Quân ép sa thải 3 năm trước, gần đây vướng nghi vấn nhận tiền dàn dựng tin bài. Mang thuốc ngủ kê đơn trong balo và rời phòng khách từ 21:16 đến 21:32."
        }
      ],
      methods: [
        { id: "PoisonDrink", label: "Đầu độc bằng độc chất thực vật tác động tim cực nhanh pha vào đồ uống riêng" },
        { id: "COGas", label: "Chặn miệng thoát khói lò sưởi từ bên ngoài khiến khí CO dội ngược vào phòng kín" },
        { id: "SedativeOverdose", label: "Pha thuốc an thần liều chí tử vào rượu vang gây suy hô hấp cấp" }
      ],
      motives: [
        { id: "M_Debt", label: "Xóa khoản nợ 12 tỷ và chặn lệnh siết tài sản vào sáng mai" },
        { id: "M_Silence", label: "Bịt miệng nạn nhân trước khi bằng chứng sai phạm bị tung ra sáng mai" },
        { id: "M_Revenge", label: "Trả thù món nợ máu hoặc sự nghiệp bị nạn nhân hủy hoại" }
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
    // NHÁNH A: HOÀNG — SEDATIVE OVERDOSE — M_DEBT
    // (Xóa thiên lệch mất người thân: Phát, Trang và Linh đều là mồi nhiễu nặng)
    // =========================================================================
    if (variant === "A") {
      return {
        ...base,
        solution: { suspect: "Hoang", method: "SedativeOverdose", motive: "M_Debt" },
        fullTruth: "<strong>Hoàng (Đối tác cũ)</strong> là hung thủ — nghiền thuốc an thần liều cao nhóm <strong>benzodiazepine</strong> pha thẳng vào <strong>ly rượu vang đã rót</strong> trong 6 phút ở phòng áp mái (<strong>21:05–21:11</strong>), để <strong>chặn đơn khởi kiện 12 tỷ và lệnh siết đất ven hồ lúc 8:00 sáng mai</strong>.",
        deductionSteps: [
          "Chốt thủ pháp (Pháp y + Hiện trường): Khí quản sạch muội, COHb 3% nên loại khí CO. Dạ dày có cồn kèm hoạt chất an thần nhóm benzodiazepine liều chí tử (gây suy hô hấp chậm 15–20 phút sau khi uống, ngừng thở khung 21:24–21:29); chai rượu chung và cốc gừng sạch, còn vành trong ly rượu vang đổ vương cặn bột trắng mịn.",
          "Gỡ bẫy Trang (nghi phạm thế thân #1): Vỉ thuốc ngủ trong balo Trang là loại thảo dược/an thần nhẹ khác hoàn toàn nhóm benzodiazepine, thiếu đúng 2 viên khớp ngày mua; cảm biến lầu 2 cũng xác nhận không ai lên phòng áp mái sau 21:16.",
          "Gỡ bẫy Linh (nghi phạm thế thân #2): Cốc gừng mật ong sạch hoàn toàn. Khi Linh lên phòng lúc 21:13, nạn nhân đã uống vơi ly rượu, kêu nặng đầu và tự hé cửa sổ — nhịp thở cũng bắt đầu chậm bất thường từ 21:14, tức độc chất đã vào người từ trước đó.",
          "Gỡ bẫy Phát (nghi phạm thế thân #3): Nạn nhân không chết vì khí CO; Phát không lên lầu sau 20:45 và việc anh ngắt cầu dao lúc 21:45 để trộm giấy chu cấp diễn ra sau giờ tử vong gần 20 phút.",
          "Bắt lỗi Hoàng bằng ghép chéo: Hoàng khẳng định chỉ đứng ngoài ngưỡng cửa đưa rượu lúc 21:05 rồi xuống sau 2 phút, nhưng cả lời kể Trang lẫn đèn cảm biến xác nhận anh ở trên lầu tới 21:11 rồi vào thẳng nhà vệ sinh tầng trệt (nơi giấu vỏ vỉ '...azepam 10mg' bị xé nát). Dưới gầm bàn áp mái (cách cửa 3m) rơi chiếc khuy măng-sét bạc khớp đúng cổ tay áo phải bị thiếu của Hoàng.",
          "Chốt động cơ: Cả 4 hồ sơ tại phòng làm việc đều có hạn chót 8:00 sáng mai; khi khoanh đúng Hoàng, động cơ cốt lõi là xóa khoản nợ 12 tỷ và giữ dự án đất ven hồ."
        ],
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm vật chứng & dấu vết",
            brief: "Đọc dấu vết vật lý tại hiện trường, lò sưởi, nhà vệ sinh, sân sau và phòng làm việc.",
            secret: "Đừng vội kết tội chỉ vì một vật nằm gần thi thể — hãy xem vật đó xuất hiện cách cửa bao xa và khớp với lời khai của ai.",
            clues: {
              loc1: "Ống khói lò sưởi thông thoáng, không có muội dội ngược. Trên ván sàn dưới cửa sổ hé mở hằn sâu vết cào móng tay trượt dài như người cố với lấy hơi thở. Ly rượu vang đổ nghiêng còn vệt cặn trắng mịn khô sát thành trong; cốc gừng nguội gần như còn nguyên. Dưới gầm bàn (cách cửa hơn 3m) rơi 1 khuy măng-sét bạc gãy chốt.",
              loc2: "Mép phải cầu thang gỗ vương hai vệt bùn đỏ đã khô cứng. Chai rượu vang dưới quầy còn hơn nửa; tay vịn gỗ tầng 2 có vết xước mảnh ngang tầm cổ tay. Thảm phòng khách cạnh ghế sô-pha có vài giọt nước mưa nhỏ rơi rải rác.",
              loc3: "Trong balo Trang có vỉ thuốc ngủ thiếu 2 viên kèm hóa đơn hiệu thuốc mua cách đây 2 ngày. Dưới đáy thùng rác nhà vệ sinh tầng trệt, kẹp sau lớp giấy lau tay là 1 góc vỉ thuốc bị xé nát phần tên người mua, chỉ còn dòng chữ '...azepam 10mg' cùng mảnh giấy bạc phẳng như vừa bị nghiền nát 4–5 viên.",
              loc4: "Miệng thoát khói ngang bên hông phòng máy phát khô ráo, mạng nhện cũ bám nguyên quanh viền sắt. Sát vũng bùn gần máy phát rơi 1 chiếc găng tay lao động rách dính dầu máy đen. Hộp cầu chì tổng có vết trầy kim loại rất mới ngay lẫy gạt.",
              loc5: "Trên bàn làm việc tầng 1 xếp 4 bìa hồ sơ đều ghi hạn chót '08:00 sáng mai': (1) Đơn khởi kiện nợ 12 tỷ và siết đất ven hồ (Hoàng); (2) Đơn tố giác làm giả giấy giám hộ (Linh); (3) Sao kê cắt sạch tiền chạy thận của mẹ Phát suốt 14 tháng; (4) Bản in thông cáo kèm USB ghi âm nhận tiền viết bài giả (Trang)."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất",
            brief: "Phân tích nguyên nhân tử vong, độc chất, khung giờ chết và dấu vết trên cơ thể.",
            secret: "Độc tố tim, khí CO và thuốc ức chế hô hấp có thời gian phát tác rất khác nhau — mốc phút tử vong là chìa khóa gỡ mọi cái bẫy.",
            clues: {
              loc1: "Môi nạn nhân tím tái, khí quản hoàn toàn sạch muội than và COHb máu ở mức bình thường (~3%). Dịch dạ dày có nồng độ cồn cao trộn lẫn hoạt chất an thần nhóm benzodiazepine liều chí tử. Ước tính nạn nhân ngừng thở trong khung 21:24–21:29, sau giai đoạn ngấm thuốc và suy hô hấp kéo dài khoảng 15–20 phút kể từ lúc uống.",
              loc2: "Mẫu rượu còn lại trong chai dưới quầy tầng trệt hoàn toàn sạch. Cặn trong cốc sứ gừng mật ong trên bàn áp mái cũng không chứa độc chất hay thuốc an thần. Độc tố chỉ tập trung ở vết rượu đổ quanh miệng ly thủy tinh.",
              loc3: "Kiểm tra kỹ vỉ thuốc ngủ trong balo Trang: đó là thuốc hỗ trợ giấc ngủ dạng thảo dược nhẹ liều 1 viên/tối, khác hoàn toàn hoạt chất nhóm benzodiazepine tìm thấy trong máu nạn nhân. Hai viên thiếu khớp đúng số đêm kể từ ngày mua.",
              loc4: "Chiếc găng tay rách ngoài sân chỉ dính dầu máy phát điện cũ, không có muội than hay bột thuốc. Cổ tay và cổ nạn nhân không có vết bầm vật lộn — nạn nhân chết lặng lẽ trong cơn tê liệt hô hấp.",
              loc5: "Quan sát nhanh 4 vị khách dưới ánh đèn: mu bàn tay phải Linh có vết xước nông nhỏ mới khép miệng; kẽ móng Phát dính dầu máy đen; tay Trang sạch; tay Hoàng có vệt mực bi cũ, cổ tay áo sơ mi bên phải xộc xệch thiếu một chiếc khuy bạc và nồng mùi xà phòng rửa tay mới dùng."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn & đối chiếu ngoại phạm",
            brief: "Nghe lời khai của 4 vị khách — ai cũng có một bí mật riêng đang cố che giấu.",
            secret: "Người nói dối chưa chắc là hung thủ, nhưng hãy chú ý xem ai đang nói dối về số phút ở trên phòng áp mái và vị trí họ đứng.",
            clues: {
              loc1: "Linh khai mang nước gừng nóng lên lúc 21:13, thấy ông Quân đã ngồi bệt tựa ghế, ly rượu vang vơi hơn nửa; ông kêu nặng đầu, tự đứng lên hé cửa sổ rồi quát đuổi cô ra. Cô cãi lại vài câu rồi bỏ xuống lúc 21:16, quệt mu bàn tay vào góc tay vịn gỗ.",
              loc2: "Hoàng khẳng định chắc nịch: 'Lúc 21:05 tôi chỉ đứng ngoài ngưỡng cửa đưa chai rượu rồi quay xuống ngay sau chừng hai phút vì ông ấy gắt gỏng. Tôi chưa hề bước lại gần bàn làm việc hay chạm vào ly rượu nào của ông ấy.'",
              loc3: "Trang thừa nhận đã nói dối chuyện ngồi yên ở phòng khách: từ 21:16 đến 21:32 cô lẻn vào phòng làm việc tầng 1 tìm chiếc USB ghi âm. Trước đó khi còn ngồi phòng khách, cô nhớ rõ Hoàng lên lầu lúc 21:05 nhưng mãi 21:11 mới đi xuống, trán đẫm mồ hôi và rẽ thẳng vào nhà vệ sinh tầng trệt.",
              loc4: "Phát khai ra sân từ 21:12–21:24 để xem xe bán tải và nắp máy phát điện, sau đó thừa nhận chính mình đã gạt cầu dao lúc 21:45 — anh bảo chỉ muốn có vài phút tối trời lẻn vào phòng làm việc lấy lại tờ cam kết chu cấp cho mẹ.",
              loc5: "Nhắc đến lịch trình 8:00 sáng mai, cả 4 người đều căng cứng: Hoàng nói gọn 'Mất khu đất đó thì tôi trắng tay, sống cũng như chết'; Linh run giọng sợ mất con và đi tù; Phát nhìn chằm chằm lò sưởi lạnh tanh; Trang siết chặt quai balo, im bặt khi nghe nhắc tới chiếc USB."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Nhật ký cảm biến & thiết bị nội bộ",
            brief: "Đọc dữ liệu lạnh lùng từ đồng hồ sức khỏe, điện thoại ngoại tuyến và cảm biến nhà gỗ.",
            secret: "Dữ liệu thiết bị không biết nói dối, nhưng tự nó không gọi tên ai — hãy ghép từng mốc phút với lời khai mà đồng đội thu được.",
            clues: {
              loc1: "Đồng hồ sức khỏe trên tay ông Quân ghi nhận nhịp thở bắt đầu chậm nhẹ bất thường ngay từ 21:14, tụt sâu dứt khoát từ 21:21 và ngừng tim hẳn vào 21:27. Nhịp tim không loạn đột ngột mà lịm dần như rơi vào giấc ngủ sâu không tỉnh lại.",
              loc2: "Nhật ký kết nối Wi-Fi nội bộ ghi điện thoại nạn nhân mở ứng dụng soạn thảo lần cuối lúc 21:09 rồi tự khóa màn hình lúc 21:12. Không có cuộc gọi hay ảnh chụp nào được đồng bộ qua mạng nội bộ trong khung 21:00–21:30.",
              loc3: "Đèn cảm biến chuyển động chân cầu thang lên lầu 2 bật sáng đúng 4 lần trong khung giờ nhạy cảm: 21:05 (đi lên), 21:11 (đi xuống rẽ hướng nhà vệ sinh tầng trệt), 21:13 (đi lên) và 21:16 (đi xuống). Từ 21:16 đến 21:35 hành lang lầu 2 hoàn toàn bất động.",
              loc4: "Cảm biến mái hiên trước bật lúc 21:12 và 21:23; cửa sau bếp không ghi nhận ai mở ra ngoài. Riêng hộp cầu dao phụ ghi nhận thao tác ngắt tay vào đúng 21:45 và đóng lại lúc 21:51.",
              loc5: "Trên máy tính bảng ông Quân có 4 email hẹn giờ tự gửi lúc 08:00 sáng mai khi có sóng: (1) Gửi luật sư khởi kiện siết đất của Hoàng; (2) Gửi công an tố cáo hồ sơ giả của Linh; (3) Ghi chú cắt đứt hoàn toàn bồi thường với Phát; (4) Gửi ban biên tập mới kèm file ghi âm dàn dựng tin của Trang."
            }
          }
        }
      };
    }

    // =========================================================================
    // NHÁNH B: TRANG — CO GAS — M_SILENCE
    // (Cú lật Conan: Phát là mồi nhiễu CO siêu nặng, nhưng dấu vết nhỏ & mốc phút lật mặt Trang!)
    // =========================================================================
    return {
      ...base,
      solution: { suspect: "Trang", method: "COGas", motive: "M_Silence" },
      fullTruth: "<strong>Trang (Nhà báo điều tra)</strong> là hung thủ — dựa vào bản vẽ mặt bằng nhà gỗ thu thập từ 3 năm trước, cô lẻn ra cửa sau bếp lúc <strong>21:16–21:31</strong>, dùng khăn ướt bịt kín <strong>miệng thoát khói ngang</strong> bên hông máy phát khiến khí CO dội ngược, để <strong>bịt miệng đoạn ghi âm nhận tiền dàn dựng tin giả sắp bị tung lúc 8:00 sáng mai</strong>.",
      deductionSteps: [
        "Chốt thủ pháp (Pháp y + Hiện trường): Da tử thi ửng hồng tươi dễ nhầm độc rượu, nhưng khí quản bám bụi muội mịn và COHb máu vọt lên 64% (ngừng thở 21:25–21:30); rượu vang, cốc gừng và máu đều sạch độc uống. Bên hông máy phát có miệng thoát khói ngang cao 1,4m bị quẹt sạch vòng rêu mới tinh.",
        "Gỡ bẫy Hoàng & Linh: Đồ uống sạch hoàn toàn; cả Hoàng (lên 21:05–21:10 chụp trộm hợp đồng, làm rơi khuy áo) lẫn Linh (lên 21:13–21:15) đều quay lại phòng khách từ 21:16 trở đi, trước lúc oxy máu bắt đầu tụt lúc 21:20.",
        "Gỡ bẫy Phát (mồi nhiễu cực nặng về COGas): Phát rành lò sưởi, mất mẹ, ra ngoài 21:12–21:24 và ngắt cầu dao 21:45 — nhưng 3 chi tiết gỡ oan anh ta: (1) Cảm biến hiên trước xác nhận Phát thật sự đứng trước sân trông xe bán tải (21:12–21:23); (2) Phát đã quay lại phòng khách từ 21:24 (có Hoàng & Linh làm chứng), trong khi nạn nhân chết lúc 21:28 và nước rửa tro ở vòi sau bếp xả mạnh lúc 21:30; (3) Thùng gỗ dưới ống khói in dấu giày thể thao cỡ nhỏ (~24cm) dính đất đỏ, không phải ủng lao động cỡ lớn (~28cm) dính đất đen của Phát.",
        "Bắt lỗi Trang bằng ghép chéo: Trang khai từ 21:16–21:32 chỉ ở trong nhà nghe lén cầu thang và vào phòng làm việc — nhưng hành lang tầng 2 im ắng còn cửa sau bếp mở ra đúng 21:16 và đóng lại 21:31. Góc giặt sau bếp có đôi giày thể thao cỡ nhỏ kẹt đất đỏ cạnh khăn ướt ám tro; balo Trang có sơ đồ mặt bằng cũ vẽ rõ đường ống xả ngang; cổ tay áo khoác gió của cô còn ẩm nước mưa lẫn bụi tro mịn và tay nồng mùi nước rửa chén.",
        "Chốt động cơ (tránh nhầm Trả thù 3 năm trước): Trang đã sang tòa soạn mới và tỏ ra thản nhiên khi nhắc chuyện bị sa thải 3 năm trước, chỉ tái mặt khi nghe nhắc đoạn ghi âm nhận tiền viết bài giả sắp bị gửi đi lúc 08:00 sáng mai — động cơ thật là 'Bịt miệng'."
      ],
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm vật chứng & dấu vết",
          brief: "Đọc dấu vết vật lý tại hiện trường, ống khói, bếp, sân sau và phòng làm việc.",
          secret: "Đừng chỉ nhìn ai rành máy móc hay ai ra ngoài trời mưa — hãy soi kỹ kích cỡ dấu giày và xem ai thực sự biết cấu trúc căn nhà gỗ này.",
          clues: {
            loc1: "Lò sưởi đã tắt nhưng sát miệng lò có vệt tro xám bị thổi tản ngược ra sàn gỗ khác thường. Trên bệ gỗ dưới cửa sổ hé mở hằn vết cào móng tay hướng ra ngoài. Dưới gầm bàn rơi 1 chiếc khuy măng-sét bạc; trên bàn là ly rượu vang đổ nghiêng và cốc gừng uống dở.",
            loc2: "Bậc cầu thang gỗ có 2 vệt bùn mờ. Quanh thảm cửa ra vào phía trước in vài dấu ủng lao động đế to (~28cm) dính đất đen; tay vịn tầng 2 có vài giọt nước trà gừng rơi khô.",
            loc3: "Trong góc giặt sát cửa sau bếp dựng 1 đôi giày thể thao cỡ nhỏ (~24cm) vừa lau vội nhưng rãnh đế còn kẹt đất đỏ, bên cạnh là chiếc khăn tối màu ướt sũng vương mùi tro khét. Trong balo Trang có vỉ thuốc ngủ thiếu 2 viên khớp đơn mua 2 ngày trước và 1 tờ sơ đồ mặt bằng cũ của nhà gỗ vẽ rõ đường ống xả khói ngang.",
            loc4: "Bên hông tường máy phát có miệng thoát khói ngang của lò sưởi, cao chừng 1,4m. Quanh viền sắt mọc rêu xuất hiện một vòng quẹt sạch mới tinh còn ẩm; ngay dưới là chiếc thùng gỗ kê sẵn in 2 vết đế giày thể thao cỡ nhỏ (~24cm) lấm đất đỏ. Hộp cầu chì tổng có vết trầy kim loại mới.",
            loc5: "Trên bàn làm việc tầng 1 xếp 4 bìa hồ sơ đều ghi hạn chót '08:00 sáng mai': (1) Đơn khởi kiện nợ 12 tỷ và siết đất (Hoàng); (2) Đơn tố giác giấy giám hộ giả (Linh); (3) Sao kê cắt tiền chạy thận của mẹ Phát suốt 14 tháng; (4) Thông cáo báo chí kèm USB ghi âm nhận tiền viết bài giả (Trang)."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất",
          brief: "Phân tích nguyên nhân tử vong, độc chất, khung giờ chết và dấu vết trên cơ thể.",
          secret: "CẢNH BÁO NGHỀ NGHIỆP: Sắc da ửng hồng rất dễ bị đoán nhầm thành ngộ độc rượu hay độc chất! Hãy bám sát mẫu khí quản, máu và dấu vết rửa tay.",
          clues: {
            loc1: "Da mặt và môi nạn nhân ửng hồng tươi bất thường (dễ nhầm độc rượu), nhưng không có mùi đắng. Soi khí quản thấy nhiều bụi muội than cực mịn; chỉ số COHb trong máu vọt lên 64%. Ước tính nạn nhân ngừng thở trong khung 21:25–21:30.",
            loc2: "Lấy mẫu rượu vang trong chai, phần rượu đổ trên bàn và cặn cốc gừng mật ong: tất cả đều hoàn toàn sạch, không có dấu vết độc chất tim hay thuốc an thần liều cao.",
            loc3: "Nước đá trong tủ đông sạch 100%. Vỉ thuốc ngủ trong balo Trang là loại nhẹ liều 1 viên/tối, hai viên thiếu khớp ngày mua 2 ngày trước; trong máu tử thi không có dư lượng thuốc này.",
            loc4: "Quanh vòi nước ngoài trời sát cửa sau bếp có mảng nước đục màu xám tro mới chảy thấm xuống sỏi, trên mép đá vẫn còn ít bọt xà phòng mỏng chưa tan hết — chứng tỏ ai đó vừa vò xả vật dính muội than rất muộn, sát mốc 21:30.",
            loc5: "Quan sát 4 vị khách dưới ánh đèn: tay Hoàng dính mực bi, tay phải Linh có vết xước nông nhỏ, kẽ móng Phát dính dầu máy cũ; riêng hai bàn tay Trang nồng mùi nước rửa chén mới tẩy và cổ tay áo khoác gió sẫm màu còn ẩm nước mưa lẫn vài hạt tro xám li ti."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn & đối chiếu ngoại phạm",
          brief: "Nghe lời khai của 4 vị khách — ai cũng giấu một bí mật riêng để khỏi bị nghi ngờ.",
          secret: "Hãy đối chiếu xem ai thực sự ĐÃ VỀ PHÒNG KHÁCH trước lúc nạn nhân ngừng thở, và ai nói dối rằng mình chưa từng bước chân ra ngoài mưa.",
          clues: {
            loc1: "Linh khai mang nước gừng lên lúc 21:13, thấy ông Quân hơi càu nhàu phòng có mùi khói nhẹ nhưng vẫn tỉnh táo; cô rời phòng lúc 21:15 và ngồi phòng khách với Hoàng từ 21:16 trở đi. Cả hai đều nhớ rõ Phát đi từ hiên trước vào phòng khách lau ủng lúc 21:24.",
            loc2: "Hoàng ban đầu chối quanh rồi mới thú nhận lúc 21:05–21:10 anh lẻn tới bàn chụp trộm tờ hợp đồng nợ khi ông Quân vào nhà vệ sinh, luống cuống làm rơi khuy bạc. Từ 21:16 trở đi anh ngồi uống nước ở phòng khách cùng Linh, rồi thêm Phát lúc 21:24.",
            loc3: "Trang khẳng định: 'Từ 21:16 đến 21:32 tôi hoàn toàn ở trong nhà — ban đầu đứng gần chân cầu thang nghe lỏm rồi lẻn vào phòng làm việc tìm tài liệu. Mưa gió thế kia tôi bước ra sân làm gì cho ướt giày?'",
            loc4: "Phát khai chắc nịch từ 21:12–21:24 anh chỉ đứng ở mái hiên trước trông xe bán tải bị bùn sạt lở ngập lốp rồi vào nhà ngồi cùng Hoàng, Linh lúc 21:24. Anh thừa nhận đã gạt cầu dao lúc 21:45 để lẻn vào phòng làm việc tìm giấy cam kết chu cấp cho mẹ.",
            loc5: "Khi bị hỏi về chuyện cũ: Hoàng lo mất trắng 12 tỷ; Linh sợ hầu tòa mất con; Phát uất ức vì mẹ mất. Riêng Trang cười nhạt khi nhắc vụ bị sa thải 3 năm trước ('Chuyện cũ qua rồi, tôi đã sang tòa soạn lớn hơn'), nhưng bỗng tái mét, im bặt khi nghe hỏi về đoạn ghi âm sắp tung lúc 8:00 sáng mai."
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Nhật ký cảm biến & thiết bị nội bộ",
          brief: "Đọc dữ liệu lạnh lùng từ đồng hồ sức khỏe, điện thoại ngoại tuyến và cảm biến nhà gỗ.",
          secret: "Đèn cảm biến cửa trước, cửa sau và đồng hồ nước sẽ tự phơi bày ai mới là người ở ngoài sân vào đúng phút nạn nhân ngạt thở.",
          clues: {
            loc1: "Đồng hồ sức khỏe của ông Quân cho thấy nồng độ oxy máu (SpO2) vẫn bình thường tới 21:19, bắt đầu tụt dốc đều từ 21:20 và ngừng tim hoàn toàn lúc 21:28. Điện thoại nạn nhân còn ghi nhận 1 lần mở khóa màn hình ngắn lúc 21:17.",
            loc2: "Ảnh chụp trộm hợp đồng trên máy Hoàng (đồng bộ qua Wi-Fi nội bộ lúc 21:11) đóng dấu giờ 21:10: phía sau tờ giấy, chốt cửa sổ phòng áp mái đóng kín và ngọn lửa lò sưởi đang cháy sáng đều.",
            loc3: "Đèn cảm biến chân cầu thang bật sáng lúc 21:10 (đi xuống), 21:13 (đi lên) và 21:15 (đi xuống). Suốt từ 21:16 đến 21:32 không có chuyển động nào ở chân cầu thang hay hành lang lầu 2.",
            loc4: "Cảm biến mái hiên trước (khu đậu xe bán tải) bật sáng đúng 3 lần: 21:12, 21:17 và 21:23. Trong khi đó, cảm biến cửa sau bếp bật lúc 21:16 (mở ra) và 21:31 (đóng vào); đồng hồ nước vòi sau bếp tăng vọt đúng hai mốc 21:17 và 21:30.",
            loc5: "Trên máy tính bảng ông Quân lưu 4 email hẹn giờ tự gửi lúc 08:00 sáng mai: (1) Khởi kiện siết đất ven hồ của Hoàng; (2) Tố cáo hồ sơ giám hộ giả của Linh; (3) Ghi chú chấm dứt mọi bồi thường với Phát; (4) Gửi ban biên tập mới kèm file ghi âm nhận tiền viết bài giả của Trang."
          }
        }
      }
    };
  }
};
