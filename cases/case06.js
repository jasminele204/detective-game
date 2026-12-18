window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case06"] = {
  id: "case06",
  order: 6,
  menuTitle: "Vụ 06: Lễ Cúng Thất Tại Từ Đường Họ Nguyễn (Đêm giông)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #06 • TỪ ĐƯỜNG HỌ NGUYỄN — ĐÊM GIÔNG",
      title: "LỄ CÚNG THẤT TẠI TỪ ĐƯỜNG CỔ",
      intro: "Mưa giông quất ràn rạt lên mái ngói rêu phong, hương trầm trong từ đường họ Nguyễn quyện đặc mùi ẩm lạnh. Đêm nay làm lễ cúng thất 49 ngày cho cụ trưởng tộc cũ. Đúng 23:30, khi cả 4 người thân tín gõ cửa gian hậu đường không thấy hồi âm rồi đẩy cánh cửa gỗ lim khép hờ bước vào, ánh nến chập chờn soi rõ cảnh tượng rợn người: tân trưởng tộc Nguyễn Khải (62 tuổi, gầy gò sau trận ốm nặng, chỉ khoảng 52kg) đang treo lơ lửng trên đoạn dây thừng buộc vắt qua thanh xà ngang gỗ lim thấp. Chiếc ghế gỗ đổ nghiêng dưới chân, trên bàn trà ngay sát đó vẫn còn bát thuốc sắc thảo dược nâu sẫm uống dở nửa bát cùng mảnh giấy tạ lỗi tổ tiên viết bằng bút lông.",
      timeline: [
        "19:30 — Lễ cúng thất 49 ngày tại gian chính từ đường bắt đầu; đủ 4 người (Quyên, Tùng, Bách, Lệ) đều có mặt.",
        "21:30 — Khách họ hàng ra về hết vì trời nổi sấm chớp lớn. Ông Khải vào gian hậu đường nghỉ, hẹn đúng 23:30 gọi riêng 4 người vào công bố di chúc đất hương hỏa 4.000m².",
        "21:55 — Bà Quyên bưng bát thuốc sắc nóng đặt lên bàn hậu đường cho ông Khải rồi quay ra bếp sau dọn mâm.",
        "22:35 — Sét đánh trúng trạm biến áp đầu làng khiến toàn bộ từ đường mất điện tối om suốt 10 phút (22:35–22:45), chỉ còn ánh nến thờ leo lét.",
        "23:30 — Đến giờ họp di chúc, cả 4 người đẩy cửa gian hậu đường phát hiện ông Khải treo cổ tử vong."
      ],
      suspects: [
        { id: "Quyen", name: "Bà Quyên (Em dâu góa, 54 tuổi)", desc: "Người trực tiếp sắc thuốc bổ cho ông Khải mỗi tối và rất rành cây thuốc nam sau vườn. Đang bị ông Khải ép giao lại 4.000m² đất hương hỏa nơi hai mẹ con bà sinh sống để bán cho dự án." },
        { id: "Tung", name: "Tùng (Cháu đích tôn, 28 tuổi)", desc: "Nhạc công đàn nhị trong đội tế lễ dòng họ, người đứng đầu danh sách thừa kế trưởng tộc. Chiều nay vừa cãi vã kín với ông Khải trong hậu đường; một sợi dây đàn trong hộp của anh ta mới được thay." },
        { id: "Bach", name: "Ông Bách (Thầy cúng giữ sổ gia phả, 58 tuổi)", desc: "Người giữ chìa khóa tủ gia phả và có nét chữ bút lông giống hệt mảnh giấy tạ lỗi đặt dưới chân đèn. Bị ông Khải nghi biển thủ 300 triệu tiền công đức tu sửa từ đường." },
        { id: "Le", name: "Lệ (Con gái út ông Khải, 30 tuổi)", desc: "Bị cha từ mặt và gạch tên khỏi di chúc vì lấy chồng ngoại tộc. Tối nay lúc 21:50 bị nhìn thấy lén ra vườn thuốc sau nhà và đốt mảnh giấy gì đó bên miệng giếng cổ." }
      ],
      methods: [
        { id: "PoisonHerb", label: "Bỏ lá ngón vào ấm thuốc sắc gây liệt hô hấp rồi dùng dây kéo treo xác giả tự vẫn" },
        { id: "FiddleWire", label: "Dùng dây thép đàn nhị siết cổ từ sau lưng rồi treo dây thừng giả tự vẫn" },
        { id: "TrueSuicide", label: "Ông Khải tự uống quá liều thuốc an thần rồi tự treo cổ tạ lỗi tổ tiên" }
      ],
      motives: [
        { id: "AncestralLand", label: "Ngăn bị cướp trắng mảnh đất hương hỏa 4.000m² nơi mẹ con nương tựa" },
        { id: "FakeLineage", label: "Che giấu bí mật thân thế con ngoài giá thú vừa bị lộ qua kết quả xét nghiệm ADN" },
        { id: "FundEmbezzle", label: "Bịt đầu mối vụ biển thủ 300 triệu tiền công đức hoặc trả thù bị gạch tên di chúc" }
      ],
      locations: [
        { id: "loc1", name: "1. Gian hậu đường, thanh xà gỗ lim & thi thể ông Khải" },
        { id: "loc2", name: "2. Bàn trà hậu đường, bát thuốc sắc & mảnh giấy bút lông" },
        { id: "loc3", name: "3. Bếp sau (nồi sắc thuốc), vườn thuốc nam & giếng cổ" },
        { id: "loc4", name: "4. Gian thờ chính, hộp đàn nhị & hành lang buồng ngủ phụ" },
        { id: "loc5", name: "5. Tủ gia phả khóa gỗ & nhà trưởng thôn sát vách" }
      ],
      lock1Title: "Hòm gỗ mun khóa số trong tủ gia phả (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ các thành viên (tránh nhầm với số lễ 49 ngày gây nhiễu):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2225",
        solution: { suspect: "Quyen", method: "PoisonHerb", motive: "AncestralLand" },
        twistText: "Gió giông thổi bật tung nắp thùng rác sau bếp! Một nắm bã thuốc sắc ướt nhẹp văng ra sàn, lẫn trong những lát cam thảo khô là vài mẩu lá hình mũi giáo có gân nổi rõ — đặc trưng của loại độc dược mọc hoang vùng núi! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được hòm gỗ mun (mã ${code1})! Bên trong có 2 văn bản chấn động: (1) Biên lai xác nhận ông Bách đã hoàn trả đủ tiền tu sửa từ đường từ tuần trước; (2) Bản hợp đồng đặt cọc 8 tỷ đồng ông Khải đã ký bán trọn mảnh đất hương hỏa 4.000m² kèm thông báo cưỡng chế đuổi mẹ con <strong>bà Quyên</strong> ra khỏi nhà vào đầu tháng sau! Kèm theo là <strong>máy ghi âm cũ ông Khải dùng đọc gia phả khóa mã 4 số</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Khải ngừng thở."</em>`,
        lock2Title: "Máy ghi âm gia phả trong hòm gỗ mun (HHMM)",
        lock2Prompt: "Suy luận mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa vào mốc sét đánh mất điện (22:35) và kết quả pháp y:",
        lock2Unlocked: "Giải mã bản thu (22:25)! Từ 22:18 vang lên tiếng ông Khải ho sặc, giọng rít lên đầy kinh hãi: <em>'Bát thuốc này... sao chát cổ, mắt sụp xuống không mở nổi... chị Quyên, chị bỏ gì vào thuốc của tôi?!'</em> rồi tiếng ngã vật xuống sập gỗ lúc 22:25! Mười một phút sau (22:36, ngay khi sấm sét làm tắt phụt đèn) có tiếng dây thừng rít nặng nề kéo qua thanh xà gỗ lim thấp!",
        fullTruth: "<strong>Bà Quyên (Em dâu góa)</strong> là hung thủ. Phát hiện ông Khải lén ký bán sạch 4.000m² đất hương hỏa đẩy mẹ con bà ra đường, bà Quyên lén hái nắm lá ngón khô (một loại cây độc từng được người buôn thuốc vùng cao để sót sau vườn) sắc chung vào ấm thuốc bổ tối nay nhằm dùng vị đắng thuốc bắc át mùi. Ông Khải uống nửa bát lúc 22:15 và ngừng thở do liệt hô hấp lúc <strong>22:25</strong>. Lo sợ ai cũng lập tức nghi người nấu thuốc là mình, đúng lúc sét đánh mất điện lúc 22:35, bà Quyên lẻn vào hậu đường, tận dụng thanh xà gỗ lim thấp làm điểm tời kéo thi thể gầy yếu của ông Khải lên treo giả tự vẫn bằng đoạn dây thừng phơi đồ, đặt thêm tờ văn khấn cũ cắt mép của ông Bách dưới chân đèn để dựng màn kịch tự sát.",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm xà ngang, dấu kéo & bếp thuốc",
            brief: "Bạn phụ trách đọc dấu vết vật lý trên xà gỗ, nút thắt dây thừng, bếp sau và các vật chứng phi tang.",
            secret: "Hộp đàn nhị của Tùng có sợi dây mới thay và nét chữ tờ giấy giống hệt ông Bách — đừng bị những chi tiết lộ thiên đó đánh lừa khỏi dấu vết trên thanh xà gỗ!",
            clues: {
              loc1: "Chi tiết lật tẩy hiện trường treo cổ: Trên mặt trên thanh xà gỗ lim (chỉ cao 2m1) có hai rãnh mòn sâu và xơ dây thừng chạy dọc theo một hướng kéo từ dưới lên — dấu hiệu ai đó đã vắt dây qua xà như ròng rọc để KÉO MỘT CƠ THỂ ĐÃ BẤT ĐỘNG LÊN CAO! Chiếc ghế gỗ đổ cạnh đó lại nằm cách chân nạn nhân tới gần 1 mét, góc đổ quá xa để nạn nhân tự đạp ngã. Mặt sau khung bài vị đặt cạnh tủ có nét khắc cũ: '2 số đầu hòm gỗ mun là năm dựng lại từ đường: 19" + p12 + "' (lấy 2 số cuối " + p12 + ").",
              loc2: "Soi mép tờ giấy 'tạ lỗi tổ tiên' viết bằng bút lông: cạnh trên tờ giấy bị kéo cắt gọn mới toanh — thực chất đây chỉ là nửa dưới của một tờ sớ văn khấn mẫu do ông Bách viết thừa tuần trước bị ai đó cắt ra giả làm thư tuyệt mệnh!",
              loc3: "Siêu đất sắc thuốc sau bếp đã được rửa sạch bóng bất thường dù tối muộn; nhưng trong thùng rác ẩm sau bếp có vài mẩu lá độc xanh thẫm chưa nát hết nằm lẫn trong bã thuốc bắc. Còn bên giếng cổ chỉ có tro tàn của một phong bì thư tình cũ Lệ đốt hồi 21:50.",
              loc4: "Kiểm tra hộp đàn nhị của Tùng: sợi dây cũ bị đứt vẫn nằm cuộn gọn trong ngăn hộp, đầu đứt tưa rỉ sét tự nhiên do căng lâu ngày chứ không hề có vết máu hay da người.",
              loc5: "Trên khóa đồng của tủ gia phả không có dấu cạy; dấu vân tay mới nhất trên ấm thuốc sắc chỉ có duy nhất của bà Quyên và nạn nhân."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách xác định nạn nhân chết trước hay sau khi bị treo cổ, kiểm tra vết siết và phân tích độc tố.",
            secret: "CẢNH BÁO: Kiểm tra phản ứng sống ở rãnh siết cổ là ranh giới sống còn phân biệt tự sát, siết cổ thật hay treo xác giả sau khi đầu độc!",
            clues: {
              loc1: "Phát hiện chí mạng: Vết hằn dây thừng trên cổ nạn nhân hoàn toàn nhợt nhạt, da bợt màu và KHÔNG hề có xuất huyết vi thể sống dưới rãnh siết, cũng KHÔNG có rãnh dây kim loại mảnh nào khác — chứng minh 100% nạn nhân bị treo lên xà SAU KHI ĐÃ TỬ VONG! Dựa vào thân nhiệt và độ cứng cơ hàm, nạn nhân đã tắt thở TRƯỚC lúc sét đánh mất điện (22:35) đúng 10 phút!",
              loc2: "Xét nghiệm nhanh dịch dạ dày và phần thuốc nâu sẫm còn đọng trong bát trên bàn hậu đường: dương tính cực mạnh với Koumine và Gelsemine — hai độc tố chí mạng của cây LÁ NGÓN gây sụp mi, liệt cơ hô hấp chỉ sau 10 phút uống!",
              loc3: "Kiểm tra mẫu lá hình mũi giáo nhặt được trong bã thuốc rác bếp: khớp hoàn toàn với lá ngón khô! Mặt dưới chiếc hộp gỗ đựng hương trầm trong bếp sau có dán mẩu giấy nhắc của ông Khải: 'Chữ số thứ 3 hòm gỗ mun là " + p3 + "'.",
              loc4: "Khám lòng bàn tay bà Quyên thấy một vết trầy đỏ dài hằn ngang lòng bàn tay phải — đúng kiểu vết rát da do kéo mạnh sợi dây thừng thô qua thanh xà gỗ!",
              loc5: "Khám tay Tùng và Lệ hoàn toàn sạch sẽ, không có vết dây thép cứa hay nhựa cây độc bám trên móng tay."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách khai thác mâu thuẫn lời khai, ngoại phạm trong khung 22:00–22:45 và động cơ thật của 4 nghi phạm.",
            secret: "Bà Quyên tỏ ra vô cùng bình thản và thương xót nạn nhân, trong khi Tùng và Lệ lại cực kỳ nóng nảy — hãy cẩn thận với kẻ đóng kịch giỏi nhất!",
            clues: {
              loc1: "Tùng thừa nhận chiều nay có to tiếng với ông Khải vì ông bắt anh bỏ công việc trên tỉnh về quê giữ từ đường. Tuy nhiên, từ 21:50 đến 22:48 anh ngồi lau nhạc cụ và uống trà cùng 2 thanh niên đội nhạc lễ (kẹt mưa ở gian chính) — cả hai người ngoài họ này xác nhận Tùng không rời gian chính quá 1 phút!",
              loc2: "Ông Bách xác nhận nét chữ trên tờ giấy là của mình nhưng giận dữ chỉ ra đó là đoạn văn khấn tạ lỗi ông viết mẫu bỏ trên bàn thờ từ tuần trước! Ngoài ra bác trưởng thôn nhà sát vách làm chứng ông Bách sang ngồi đánh cờ trú mưa từ 22:00 đến tận 22:50.",
              loc3: "Lệ bật khóc thú nhận lúc 21:50 ra giếng cổ đốt tập thư tình cũ với chồng vì sợ cha tìm thấy nổi giận, nhưng từ 22:05 đến 22:48 cô ở lì trong buồng phụ gọi video cho chồng. Đặc biệt, lúc 22:38 khi sét vừa làm tắt điện, nhìn qua khe cửa buồng phụ Lệ thấy thấp thoáng bóng bà Quyên ôm một chiếc ghế gỗ từ phía hành lang hậu đường đi ra!",
              loc4: "Cụ từ giữ đền cũ từng nghe ông Khải kể: 'Chữ số cuối hòm gỗ mun là số đời trưởng tộc họ Nguyễn tính đến tôi — đời thứ " + p4 + "'. Khi bị hỏi lúc mất điện ở đâu, bà Quyên khăng khăng mình ở bếp dọn mâm một mình — hoàn toàn không ai làm chứng!",
              loc5: "Bà bán hàng tạp hóa đầu ngõ kể chiều qua thấy bà Quyên lén hỏi mua sợi dây thừng kéo giếng mới, còn sáng nay bà ấy đứng khóc ngoài bờ rào sau khi nghe tin ông Khải sắp bán sạch đất hương hỏa đuổi mẹ con bà đi."
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Lịch sử cuộc gọi, đồng hồ & dữ liệu số",
            brief: "Bạn phụ trách kiểm chứng ngoại phạm bằng lịch sử điện thoại, nhật ký sức khỏe và tìm kiếm mạng.",
            secret: "Sóng 4G vùng quê chập chờn khi mưa giông nhưng dữ liệu lưu cục bộ trên điện thoại của 4 người vẫn phơi bày sự thật không thể chối cãi!",
            clues: {
              loc1: "Chiếc đồng hồ sức khỏe đeo tay con gái mới mua tặng ông Khải ghi nhận nhịp tim loạn đột ngột từ 22:19 rồi ngừng đập vĩnh viễn vào đúng 22:25 (trước lúc sét đánh mất điện 22:35 đúng 10 phút).",
              loc2: "Nhật ký cuộc gọi video trên điện thoại Lệ khớp từng giây với lời khai: kết nối liên tục với chồng từ 22:05 đến 22:48; máy điện thoại của Tùng có ảnh chụp nhóm cùng 2 anh em đội nhạc lễ ngồi tránh mưa tại gian chính lúc 22:24 và 22:39!",
              loc3: "Lịch sử tìm kiếm trên điện thoại cũ của bà Quyên (đã xóa nhưng còn trong bộ nhớ đệm trình duyệt) lúc 14:10 chiều nay có hai từ khóa lạnh người: 'lá ngón khô sắc chung thuốc bắc bao lâu có tác dụng' và 'cách buộc dây kéo tời vật nặng qua xà gỗ'!",
              loc4: "Camera an ninh cổng nhà trưởng thôn sát vách ghi rõ ông Bách bước vào cổng lúc 22:02 và chỉ đi ra lúc 22:50 — ngoại phạm hoàn toàn!",
              loc5: "Ghi chú trong điện thoại ông Khải ghi công thức mở hòm gỗ mun: '2 số cuối năm dựng lại từ đường + số dán đáy hộp hương trầm + số đời trưởng tộc'."
            }
          }
        }
      };
    }

    // NHÁNH B: TÙNG (CHÁU ĐÍCH TÔN) — SIẾT CỔ BẰNG DÂY THÉP ĐÀN NHỊ TRONG 10 PHÚT MẤT ĐIỆN
    return {
      ...base,
      code1,
      code2: "2240",
      solution: { suspect: "Tung", method: "FiddleWire", motive: "FakeLineage" },
      twistText: "Một luồng gió giật mạnh làm rơi chiếc hộp đàn nhị trên bàn thờ phụ xuống đất! Từ ngăn lót nhung giấu sâu dưới đáy hộp văng ra hai mẩu gỗ quấn chặt hai đầu một sợi dây thép đàn nhị căng bóng — ở chính giữa sợi dây kim loại mảnh như lưỡi dao còn mắc vương một sợi tóc bạc ngắn! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được hòm gỗ mun (mã ${code1})! Bên trong có 2 văn bản gây sốc: (1) Bản nháp di chúc mới ông Khải thực ra để lại nửa mảnh đất hương hỏa cho mẹ con bà Quyên dưỡng già; (2) Phong bì kết quả xét nghiệm ADN từ viện di truyền xác nhận <strong>Tùng</strong> KHÔNG HỀ cùng huyết thống họ Nguyễn (là con riêng của người khác bị mẹ anh tráo thân thế từ nhỏ) kèm quyết định truất quyền thừa kế sẽ đọc lúc 23:30! Kèm theo là <strong>máy ghi âm gia phả khóa mã 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Khải ngừng thở."</em>`,
      lock2Title: "Máy ghi âm gia phả trong hòm gỗ mun (HHMM)",
      lock2Prompt: "Suy luận mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong dựa vào mốc sét đánh mất điện (22:35) và kết quả pháp y:",
      lock2Unlocked: "Giải mã bản thu (22:40)! Giữa tiếng sấm nổ vang khi điện vừa tắt lúc 22:35, vang lên tiếng bước chân gấp gáp mở cửa hậu đường, giọng <strong>Tùng</strong> run lên phẫn uất: <em>'Cả đời cháu sống vì cái danh cháu đích tôn họ Nguyễn, ông định 23 giờ 30 đọc tờ giấy ADN đó trước cả họ cho cháu nhục mặt sao?!'</em>, tiếp theo là tiếng giằng co ngắn, tiếng rít ghê rợn của sợi dây kim loại thít chặt cổ họng lúc 22:40 rồi tiếng kéo xác lên xà gỗ trong bóng tối!",
      fullTruth: "<strong>Tùng (Cháu đích tôn)</strong> là hung thủ. Chiều nay ông Khải cho Tùng xem bản xét nghiệm ADN phát hiện anh không phải huyết thống họ Nguyễn và tuyên bố 23:30 tối nay sẽ công khai truất quyền thừa kế đất hương hỏa. Lợi dụng đúng lúc sét đánh mất điện tối om lúc 22:35 (sau khi 2 người đội nhạc lễ đã về từ 22:20), Tùng lẻn vào hậu đường đối chất. Thấy ông Khải quay lưng cất hồ sơ, lúc <strong>22:40</strong> Tùng dùng sợi dây thép đàn nhị đã cuốn hai thanh gỗ làm tay cầm siết cổ ông Khải từ phía sau đến chết. Lo ngại vết siết cổ tố cáo án mạng, trong 4 phút bóng tối còn lại Tùng vội lấy dây thừng treo xác ông lên thanh xà gỗ lim thấp, lật đổ ghế và đặt mảnh văn khấn cũ của ông Bách dưới chân đèn nhằm dàn dựng cảnh tự sát.",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm xà ngang, dấu vết & hộp đàn",
          brief: "Bạn phụ trách đọc dấu vết trên xà gỗ, mảnh giấy tuyệt mệnh, bếp thuốc và hộp nhạc cụ của Tùng.",
          secret: "Bát thuốc sắc uống dở trên bàn rất dễ kéo cả nhóm vào hướng đầu độc bà Quyên — hãy soi kỹ thanh xà gỗ, vết cắt tờ giấy và hộp đàn nhị!",
          clues: {
            loc1: "Trên mặt trên thanh xà gỗ lim thấp có vết dây thừng kéo tời theo một chiều (tức là bị treo sau khi bất động), và chiếc ghế gỗ đổ cách chân nạn nhân gần 1 mét. Ngay dưới chân bàn trà rơi một mẩu nhựa thông bột mịn màu vàng nhạt — loại nhựa thông chuyên bôi lên vĩ và dây đàn nhị! Mặt sau khung bài vị khắc cũ: '2 số đầu hòm gỗ mun là năm dựng lại từ đường: 19" + p12 + "' (lấy 2 số cuối " + p12 + ").",
            loc2: "Mảnh giấy 'tạ lỗi tổ tiên' viết bằng bút lông có mép trên bị cắt gọn mới toanh — thực chất là phần dưới một tờ văn khấn cũ của ông Bách bị ai đó cắt ghép dựng hiện trường giả.",
            loc3: "Nồi sắc thuốc và thùng rác sau bếp hoàn toàn sạch bóng lá độc — toàn bộ bã thuốc chỉ là đương quy, táo tàu, cam thảo bồi bổ bình thường. Bên giếng cổ chỉ có tro thư tình cũ của Lệ.",
            loc4: "Kiểm tra cây đàn nhị của Tùng đặt ở gian thờ chính: sợi dây kim loại phía ngoài mới tinh sáng loáng (vừa mới thay vội, chưa hề có vết nhựa thông bám mòn như dây còn lại!), trong khi sợi dây cũ đã biến mất khỏi túi phụ kiện!",
            loc5: "Dưới gầm chiếc sập gỗ hậu đường rơi một chiếc cúc áo sơ mi đen bằng nhựa — khớp với ống tay áo sơ mi lễ phục Tùng đang mặc (đang bị khuyết đúng 1 cúc!)."
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách kiểm tra vết hằn trên cổ, phân tích dịch dạ dày và xác định chính xác thời điểm tử vong.",
          secret: "CẢNH BÁO: Đừng nhìn vết dây thừng to mà bỏ qua lớp da bên dưới nó — một hung khí siêu mảnh có thể bị dây thừng che khuất nếu không soi kính lúp!",
          clues: {
            loc1: "Phát hiện lật kèo rợn người: Trên cổ nạn nhân thực chất có HAI RÃNH SIẾT HOÀN TOÀN KHÁC NHAU! Rãnh dây thừng to chạy chếch chữ V hoàn toàn nhợt nhạt (tạo ra SAU KHI CHẾT để giả tự sát). Nhưng nằm ngang trọn vòng cổ bên dưới nó là một ĐƯỜNG RÃNH SIẾT SIÊU MẢNH rộng chưa tới 1mm, hằn sâu cắt nhẹ biểu bì, tụ máu đỏ bầm phản ứng sống cực mạnh — bằng chứng không thể chối cãi của việc bị siết cổ bằng dây kim loại mảnh từ phía sau! Dựa vào thân nhiệt, nạn nhân tắt thở SAU lúc sét đánh mất điện (22:35) đúng 5 phút!",
            loc2: "Xét nghiệm nhanh bát thuốc sắc trên bàn và dịch dạ dày nạn nhân: HOÀN TOÀN SẠCH 100%, chỉ có thảo dược bổ khí huyết bình thường — tuyệt đối không có lá ngón hay thuốc an thần!",
            loc3: "Cả vườn thuốc lẫn rác bếp không hề có dấu vết thực vật độc hại. Mặt dưới chiếc hộp gỗ đựng hương trầm trong bếp sau dán mẩu giấy nhắc của ông Khải: 'Chữ số thứ 3 hòm gỗ mun là " + p3 + "'.",
            loc4: "Soi kỹ rãnh siết siêu mảnh trên cổ ông Khải dưới đèn UV phát hiện những hạt bột nhựa thông vàng li ti bám dính — y hệt nhựa thông bôi dây đàn nhị!",
            loc5: "Khám tay Tùng thấy ngón trỏ và ngón giữa bàn tay phải đều dán băng cá nhân mới toanh — bóc nhẹ lộ vết cứa thẳng sắc gọn do dây thép căng siết mạnh gây ra! Trong khi lòng bàn tay bà Quyên hoàn toàn nhẵn mịn."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu ngoại phạm từng phút trong đêm mưa và đào sâu động cơ che giấu của 4 nghi phạm.",
          secret: "Mối bất hòa đất đai của bà Quyên và vụ tiền công đức của ông Bách đều rất ồn ào — hãy xem ai là người duy nhất biến mất không dấu vết trong 10 phút mất điện!",
          clues: {
            loc1: "Bà Quyên và Lệ có chứng cứ ngoại phạm hỗ trợ lẫn nhau cực kỳ chắc chắn: sau khi bà Quyên bưng thuốc lúc 21:55 rồi Lệ từ giếng cổ vào bếp lúc 22:02, hai dì cháu ngồi tâm sự và dọn mâm liên tục trong bếp sau từ 22:05 đến tận 22:48 không rời nhau nửa bước!",
            loc2: "Bác trưởng thôn nhà sát vách làm chứng ông Bách sang ngồi đánh cờ trú mưa từ 22:05 đến 22:50; và chính ông Bách xác nhận tờ giấy đặt cạnh xác chỉ là mảnh văn khấn mẫu ông viết từ tuần trước.",
            loc3: "Điểm chết người trong lời khai của Tùng: anh ta khẳng định mình ngồi cùng 2 thanh niên đội nhạc lễ ở gian chính tới tận 22:45. Thế nhưng khi gọi điện xác minh, cả 2 người đội nhạc lễ đều khẳng định trời vừa ngớt mưa lúc 22:20 họ đã phóng xe về nhà rồi — nghĩa là từ 22:20 đến 22:46, Tùng hoàn toàn một mình trong bóng tối không ai làm chứng!",
            loc4: "Cụ từ giữ đền cũ từng nghe ông Khải kể: 'Chữ số cuối hòm gỗ mun là số đời trưởng tộc họ Nguyễn tính đến tôi — đời thứ " + p4 + "'. Ngoài ra bà Quyên kể chiều nay bà nghe ông Khải quát Tùng trong hậu đường câu rất lạ: 'Mày không mang một giọt máu họ Nguyễn nào trong người, đừng hòng ngồi lên ghế trưởng tộc!'",
            loc5: "Khi bị hỏi về vết băng cá nhân trên hai ngón tay phải, sắc mặt Tùng tái mét rồi chống chế là 'vô tình bị đứt dây đàn cứa hồi chiều' — dù lúc 21:00 đánh đàn cúng thất, cả họ đều thấy tay anh ta hoàn toàn không dán băng!"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Đồng hồ sức khỏe, ảnh chụp & nhật ký mạng",
          brief: "Bạn phụ trách đọc dữ liệu đồng hồ thông minh nạn nhân, ảnh tế lễ và camera khu vực xung quanh.",
          secret: "Một bức ảnh chụp bình thường trong lễ cúng lúc 21:00 cùng chiếc đồng hồ đeo tay nạn nhân sẽ bóc trần hoàn toàn lời khai gian!",
          clues: {
            loc1: "Chiếc đồng hồ sức khỏe trên cổ tay ông Khải ghi nhận nhịp tim tăng đột biến dữ dội lúc 22:39 rồi ngừng đập hoàn toàn vào đúng 22:40 (SAU lúc sét đánh mất điện 22:35 đúng 5 phút — đúng giữa lúc tối om!).",
            loc2: "Camera an ninh cổng nhà trưởng thôn xác nhận ông Bách ở trong nhà từ 22:05 đến 22:50; ảnh chụp tin nhắn báo về tới nhà của hai anh em đội nhạc lễ gửi cho Tùng có mốc thời gian là 22:28 (chứng minh Tùng nói dối rằng họ ngồi chung đến 22:45!).",
            loc3: "Ảnh chụp lúc 21:05 trong điện thoại Lệ ghi rõ cảnh Tùng đang kéo đàn nhị trong lễ cúng — zoom sát hai bàn tay Tùng hoàn toàn KHÔNG có miếng băng cá nhân nào, và chiếc áo sơ mi lễ phục vẫn còn đủ cúc ở cổ tay!",
            loc4: "Hộp thư điện tử trên điện thoại ông Khải có bản PDF từ Trung tâm Xét nghiệm Di truyền gửi lúc 15:10 chiều nay với tiêu đề: 'Kết quả giám định huyết thống cha/chú — cháu (Nguyễn Văn Tùng): LOẠI TRỪ QUAN HỆ HUYẾT THỐNG'.",
            loc5: "Ghi chú trong điện thoại ông Khải ghi công thức mở hòm gỗ mun: '2 số cuối năm dựng lại từ đường + số dán đáy hộp hương trầm + số đời trưởng tộc'."
          }
        }
      }
    };
  }
};
