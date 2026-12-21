window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case05"] = {
  id: "case05",
  order: 5,
  noLocks: true,
  menuTitle: "Vụ 05: Phòng Hát Kín Tầng Hầm Quán Jazz",
  build: function(variant, _legacyCode) {
    const base = {
      noLocks: true,
      tag: "HỒ SƠ #05 • QUÁN JAZZ NGẦM 'NỐT ĐEN'",
      title: "PHÒNG HÁT KÍN DƯỚI TẦNG HẦM",
      intro: "Tầng hầm quán Jazz 'Nốt Đen' có phòng thu cách âm dày đến mức tiếng hét bên trong cũng chết lặng. 00:30, nhân viên phá khóa cửa trong thì thấy chủ quán — nhạc sĩ Đặng Sơn (46 tuổi) — gục cứng bên chân micro kim loại và cây đàn piano. Sàn gỗ ướt sũng vũng nước đá đổ, sợi dây cáp âm thanh xoắn lỏng bên ghế. Sau gáy ông dính miếng cao dán giảm đau, còn bản nhạc mới vò nát rơi sát ổ điện.",
      timeline: [
        "21:00 — Đêm nhạc bắt đầu; Minh, Hà, Quang và bà Lan đều có mặt ở tầng hầm.",
        "22:30 — Ông Sơn cãi lớn với Minh sau cánh gà chuyện bản quyền và dọa đuổi việc.",
        "22:45 — Ông Sơn đau vai gáy, nhờ Hà dán cao giảm đau rồi xách ly đá vào phòng thu, chốt khóa trong.",
        "22:55 — Set nhạc thứ 2 bắt đầu (đến 23:17); cả quán nghỉ giải lao từ 23:18 đến 23:28.",
        "23:05 — Bà Lan đứng lặng ngoài cửa phòng thu rồi quay bước đi.",
        "23:25 — Đèn chùm sảnh hầm chớp tắt 3 giây vì cầu dao hành lang bị gạt.",
        "00:30 — Phá khóa cửa phòng thu, phát hiện ông Sơn đã chết cứng."
      ],
      suspects: [
        { id: "Minh", name: "Minh (Kỹ thuật âm thanh)", desc: "Mâu thuẫn gay gắt chuyện bản quyền bài mới, vừa bị dọa đuổi việc lúc 22:30. Rành toàn bộ đường điện phòng thu." },
        { id: "Ha", name: "Hà (Ca sĩ chính)", desc: "Người tình bí mật 2 năm của ông Sơn, bị ràng buộc bởi hợp đồng khắt khe. Chính tay dán cao lên gáy ông lúc 22:45." },
        { id: "Quang", name: "Quang (Quản lý & Saxophone)", desc: "Nợ cờ bạc nặng, đang bị nghi sửa sổ quỹ quán. Giữ quyền tiếp cận chìa khóa phụ phòng thu sau quầy bar." },
        { id: "Lan", name: "Lan (Vợ nạn nhân)", desc: "Từng học ngành dược; vừa biết chồng cặp với Hà. Đứng sát cửa phòng thu lúc 23:05 rồi rời đi khá vội." }
      ],
      methods: [
        { id: "ElectroMic", label: "Cắt dây tiếp địa, câu điện 220V vào mạch micro trên sàn ướt gây điện giật" },
        { id: "ToxicPatch", label: "Tráo cao dán thường thành miếng dán thuốc giảm đau cực mạnh rồi dựng cảnh điện giật" },
        { id: "CableChoke", label: "Dùng dây cáp âm thanh siết cổ từ sau rồi hất đổ nước giả tai nạn" }
      ],
      motives: [
        { id: "Copyright", label: "Trả thù vì bị cướp trắng bản quyền ca khúc và ép nghỉ việc" },
        { id: "AffairControl", label: "Thoát khỏi clip quay lén khống chế và mối quan hệ ngột ngạt" },
        { id: "MoneyDivorce", label: "Che giấu việc rút ruột tiền quán hoặc ngăn chia tài sản ly hôn" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng thu cách âm & thi thể ông Sơn" },
        { id: "loc2", name: "2. Tủ điện hành lang & bàn chỉnh âm" },
        { id: "loc3", name: "3. Khu hậu trường, phòng hóa trang & thùng rác" },
        { id: "loc4", name: "4. Quầy bar, văn phòng & cầu thang lên phố" },
        { id: "loc5", name: "5. Hộp đàn piano & dữ liệu cá nhân" }
      ]
    };

    if (variant === "A") {
      return {
        ...base,
        solution: { suspect: "Minh", method: "ElectroMic", motive: "Copyright" },
        fullTruth: "<strong>Minh</strong> là hung thủ — dù có ngoại phạm cứng suốt 22:52–23:35! Biết sáng mai sẽ bị gạch sạch tên khỏi bài hát chung, lúc <strong>22:41</strong> (trước khi rời quán lúc 22:46), Minh lẻn ra sau tủ điện cắt dây tiếp địa và dùng đoạn dây loa bọc đỏ câu nguồn 220V thẳng vào <strong>mạch công tắc micro</strong> phòng thu. Cái bẫy ngủ im cho đến <strong>23:20</strong>, khi ông Sơn đứng dậy trên sàn ướt và bật công tắc micro thử giọng thì bị giật chết tại chỗ. Cú gạt cầu dao lúc <strong>23:25</strong> hoàn toàn là màn trùng hợp do <strong>Quang</strong> tự làm để ngắt tạm camera văn phòng nhằm tráo sổ biển thủ!",
        deductionSteps: [
          "Chốt hung khí điện giật &amp; loại trừ 2 phương án còn lại: Lòng bàn tay phải và gót chân trái có 2 chấm cháy điện xám trắng, cổ nối micro có vết xém đen; cổ nạn nhân sạch (loại siết cổ), miếng cao dán sau gáy 100% thảo dược thường và máu âm tính thuốc độc (loại miếng dán độc — hộp thuốc giảm đau trong túi bà Lan chỉ là mồi nhiễu).",
          "Bóc trần cú lừa thời điểm 23:25 (giải oan cho Quang): Quang có vết mực sổ trên ngón cái khớp vệt mực trên cần gạt cầu dao 23:25 và đúng là đã gạt điện để camera văn phòng tắt 2 phút lúc sửa sổ biển thủ 120 triệu. Nhưng đồng hồ sức khỏe và máy đo điện xác nhận ông Sơn bị giật chết lúc <strong>23:20</strong> — sớm hơn 5 phút trước khi Quang chạm vào cầu dao!",
          "Giải mã bẫy hẹn giờ thụ động (tại sao phòng khóa kín mà vẫn giật lúc 23:20?): Cảm biến cửa phòng thu không mở lần nào từ 22:46 đến 00:29. Dây 220V được câu vào chính mạch công tắc bật micro bên trong (đang ở nấc ON), nghĩa là bẫy được gài sẵn TRƯỚC 22:45 — hung thủ KHÔNG CẦN có mặt lúc 23:20!",
          "Khóa chính xác phút gài bẫy (22:41) &amp; loại 3 người còn lại: Máy đo điện nhánh phòng thu bắt được một cú sụt áp kéo dài 1 giây vào đúng <strong>22:41</strong> (chỉ riêng phòng thu, đèn sảnh không chớp). Đúng phút 22:41: bà Lan đang ngồi bàn góc trên camera sảnh (22:30–23:02), Quang đang đứng chỉnh kèn trên sân khấu (22:35–22:45), còn Hà đang ở cánh gà dán cao cho ông Sơn (22:40–22:45).",
          "Phá vỡ ngoại phạm hoàn hảo của Minh: Minh rời quán lúc 22:46 và ngồi cửa hàng tiện lợi suốt 22:52–23:35, nhưng lại giấu biệt khoảng trống 22:30–22:46 (chứa đúng mốc 22:41). Cuộn dây loa bọc đỏ dự phòng ở bàn chỉnh âm của Minh bị cắt hụt một đoạn khớp sợi dây câu trong tủ điện, hắn là người duy nhất nắm sơ đồ điện phòng thu, và trong cặp ông Sơn có hợp đồng gạch sạch 0% bản quyền của Minh."
        ],
        roles: {
          detective: {
            badge: "HIỆN TRƯỜNG",
            title: "Khám nghiệm phòng kín & dấu vết",
            brief: "Kiểm tra micro, tủ điện, hậu trường và các giấy tờ cất giấu.",
            secret: "Đừng vội tin kẻ chạm tay vào cầu dao lúc 23:25 chính là kẻ giết người.",
            clues: {
              loc1: "Chân micro đứng sát vũng nước đá, công tắc thân micro đang gạt ở nấc ON, cổ nối dây có vết xém đen rất nhỏ. Dây cáp bên ghế nằm lỏng, không có dấu kéo căng. Dưới khe cửa kẹp đơn ly hôn đã ký của bà Lan.",
              loc2: "Cần gạt cầu dao phụ ngoài hành lang dính một vệt mực đen mờ. Phía sau tủ, hộp đấu dây phòng thu bị cắt dây tiếp địa và câu một đoạn dây loa bọc đỏ nối nguồn 220V vào thẳng mạch công tắc micro — chỉ khi micro bật ON mới có điện.",
              loc3: "Thùng rác chung hậu trường chỉ có vỏ cao dán thảo dược thường. Trên khung cửa văn phòng quản lý vướng một sợi chỉ nhung đỏ rượu. Máy sấy trong phòng hóa trang sạch khô.",
              loc4: "Chìa khóa phụ phòng thu vẫn treo yên sau quầy bar. Trong văn phòng, sổ thu chi bị sửa số làm hụt 120 triệu — nét mực đen mới viết còn hơi nhòe.",
              loc5: "Hộp đàn piano giấu 3 thứ: (1) USB bản demo cũ ghi tên Minh kẹp hợp đồng sáng mai hạ chia sẻ của hắn xuống 0%; (2) USB clip riêng với Hà kèm phạt hợp đồng 5 năm; (3) Tờ giấy ghi tay khoản hụt 120 triệu của Quang."
            }
          },
          forensic: {
            badge: "PHÁP Y",
            title: "Khám nghiệm tử thi & vật chứng",
            brief: "Xác định nguyên nhân chết, giờ chết và soi dấu vết trên 4 người.",
            secret: "Đừng để những vật đáng ngờ trong túi xách hay vết mực trên tay đánh lừa khỏi dấu vết trên tử thi.",
            clues: {
              loc1: "Lòng bàn tay phải (tư thế nắm micro) và gót chân trái nạn nhân có 2 chấm cháy điện nhỏ viền xám trắng — tử vong do điện giật. Thân nhiệt đặt giờ chết quanh 23:18–23:22.",
              loc2: "Vùng cổ nạn nhân trắng sạch, không có vết dây siết. Soi tay 4 nghi phạm: ngón cái Quang dính vệt mực đen đậm; lòng tay Minh chai sần có vết trầy mờ; Hà sơn móng đỏ rượu; bà Lan tay mộc.",
              loc3: "Miếng cao dán sau gáy ông Sơn 100% thảo dược thường, màng còn nguyên. Máu nạn nhân âm tính hoàn toàn với thuốc ngủ hay thuốc phiện.",
              loc4: "Trong túi xách bà Lan có thẻ dược sĩ và một hộp thuốc dán giảm đau cực mạnh kê cho mẹ bị bệnh nặng cách đây 7 ngày — hộp đã mở, thiếu đúng 2 miếng.",
              loc5: "Dưới móng tay nạn nhân không có vết cào giằng co. Tờ bản thảo vò nhàu rơi sát ổ điện chỉ thấm nước lạnh."
            }
          },
          profiler: {
            badge: "THẨM VẤN",
            title: "Đối chiếu lời khai & khoảng trống",
            brief: "Đêm nay ai cũng có việc mờ ám — hãy tách bạch tội giấu giếm khỏi án mạng.",
            secret: "Kẻ có ngoại phạm đẹp nhất vào giờ nạn nhân chết chưa chắc đã vô can.",
            clues: {
              loc1: "Bà Lan khai ngồi bàn góc sảnh từ 22:30 đến 23:02, rồi ra nhét đơn ly hôn qua khe cửa lúc 23:05. Bà nghe rõ ông Sơn quát lớn rất tỉnh táo: 'Để yên cho tôi!' rồi đi thẳng ra ngoài gọi taxi.",
              loc2: "Minh khẳng định rời quán sau trận cãi vã và đưa biên lai cửa hàng tiện lợi lúc 22:52; bạn hắn xác nhận cả hai ngồi đó tới 23:35. Phụ bàn kể cuộn dây loa dự phòng bọc đỏ ở bàn chỉnh âm của Minh tối nay bị cắt hụt một đoạn.",
              loc3: "Hà mặc váy nhung đỏ rượu, ban đầu chối nhưng sau thú nhận đã lẻn ra hành lang văn phòng lúc 23:20–23:24 tìm chiếc USB clip riêng. Phục vụ xác nhận suốt 22:40–22:45 Hà ở ngay sau cánh gà xoa dầu và dán cao cho ông Sơn.",
              loc4: "Quang lúng túng thừa nhận đã rời quầy bar lúc 23:23 và chính tay gạt cầu dao phụ lúc 23:25 để tắt tạm camera văn phòng 2 phút nhằm sửa sổ quỹ — thề sống chết không hề đụng vào phòng thu.",
              loc5: "Tay trống xác nhận 22:35–22:45 Quang đứng chỉnh kèn trên sân khấu trước mặt ban nhạc. Ngoài thợ điện tòa nhà, chỉ có Minh từng phụ mở hộp đấu nối phòng thu tháng trước."
            }
          },
          cyber: {
            badge: "KỸ THUẬT SỐ",
            title: "Biểu đồ điện, camera & cảm biến",
            brief: "Chú ý từng cú sụt áp nhỏ nhất và đối chiếu khớp giây với đồng hồ nạn nhân.",
            secret: "Không phải cú chớp điện nào cũng lộ ra ngoài sảnh — hãy nhìn kỹ nhật ký nhánh phòng thu.",
            clues: {
              loc1: "Máy đo điện nhánh phòng thu ghi 3 mốc: (1) một cú sụt áp ngắn 1 giây lúc 22:41 (đèn sảnh không chớp); (2) một cú phóng dòng cực mạnh lúc 23:20 — đúng phút đồng hồ trên tay ông Sơn ngừng nhịp tim; (3) cầu dao phụ bị gạt 3 giây lúc 23:25.",
              loc2: "Cảm biến cửa phòng thu xác nhận cửa khóa chết, không mở lần nào từ 22:46 đến 00:29. Camera văn phòng dùng chung cầu dao phụ nên bị mất hình đúng từ 23:25 đến 23:27.",
              loc3: "Camera sảnh quay rõ: từ 22:30 đến 23:02 bà Lan (choàng khăn đỏ rượu) ngồi yên ở bàn góc; từ 22:35 đến 22:45 Quang đứng trên sân khấu; từ 22:55 đến 23:17 Hà và Quang biểu diễn trọn Set 2.",
              loc4: "Camera cổng và Wi-Fi tầng hầm xác nhận Minh rời quán lúc 22:46 (chứ không rời ngay sau 22:30), sau đó xuất hiện trên camera cửa hàng tiện lợi suốt 22:52–23:35. Bà Lan lên taxi rời đi lúc 23:08.",
              loc5: "Điện thoại Hà có một cuộc gọi 40 giây hôm qua tới số một y tá cùng quê và lệnh chuyển 6 triệu không ghi nội dung."
            }
          }
        }
      };
    }

    // NHÁNH B: HÀ — MIẾNG DÁN THUỐC GIẢM ĐAU CỰC MẠNH + DỰNG CẢNH ĐIỆN GIẬT
    return {
      ...base,
      solution: { suspect: "Ha", method: "ToxicPatch", motive: "AffairControl" },
      fullTruth: "<strong>Hà</strong> là hung thủ. Bị ông Sơn nắm clip quay lén và hợp đồng 5 năm trói buộc, cô mua chui thuốc dán giảm đau cực mạnh từ người quen làm y tá, sấy nóng và kẹp 2 miếng rạch rìa vào sau vỏ cao thảo dược rồi trực tiếp dán lên gáy đang xoa dầu nóng của ông Sơn lúc <strong>22:45</strong>. Thuốc ngấm ồ ạt làm ông ngừng thở lúc <strong>23:10</strong> (lúc Hà đang hát trên sân khấu!). Đến giờ nghỉ <strong>23:22</strong>, cô bỏ điện thoại lại bàn trang điểm, lấy trộm chìa khóa phụ lẻn vào phòng thu hất nước đá về phía micro, khóa cửa lúc 23:24:55 rồi gạt cầu dao phụ lúc <strong>23:25</strong> để đổ tội sang điện giật — trong khi hộp thuốc thiếu 2 miếng của bà Lan và màn lẻn đi của Quang vô tình trở thành vỏ bọc hoàn hảo.",
      deductionSteps: [
        "Loại trừ điện giật &amp; siết cổ: Tử thi không có chấm cháy điện, dây tiếp địa và cầu dao chống giật nguyên vẹn, máy đo điện không có cú chập nào lúc 23:10 hay 23:20. Cổ nạn nhân sạch bóng (loại siết cổ).",
        "Chốt hung khí miếng dán độc &amp; mốc chết (23:10): Đồng tử co nhỏ như đầu kim, môi tím ngắt, da sau gáy đỏ rộp bóng dầu nóng lẫn lớp gel lạ; dạ dày chỉ có nước lọc. Lõi miếng cao giấu 2 miếng dán thuốc phiện giảm đau cực mạnh bị rạch rìa. Đồng hồ sức khỏe dừng nhịp tim đúng <strong>23:10</strong> — sớm hơn 15 phút so với cú chớp đèn 23:25!",
        "Giải oan cho bà Lan (cái bẫy dược sĩ cực nặng): Dù bà Lan có bằng dược, giữ hộp thuốc dán thiếu 2 miếng và đứng ngoài cửa lúc 23:05, cảm biến cửa chứng minh phòng thu KHÔNG mở lúc 23:05; hơn nữa thuốc dán cần ít nhất 20–30 phút mới làm ngừng thở, còn lúc 23:05 giọng ông Sơn đã lè nhè đứt hơi (tim yếu dần từ 23:00). Quan trọng nhất: bà Lan đã lên taxi về lúc <strong>23:08</strong> nên không thể quay lại dàn dựng hiện trường lúc 23:22–23:25!",
        "Loại trừ Minh &amp; Quang khỏi khung dàn dựng (23:22:30 → 23:25): Minh rời hầm từ 22:46 và ngồi cửa hàng tiện lợi suốt 22:52–23:35 (ông Sơn cũng đã ký chia 40% bản quyền cho Minh). Quang đúng là lẻn khỏi quầy bar lúc 23:19–23:2
