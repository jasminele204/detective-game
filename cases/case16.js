window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case16"] = {
  id: "case16",
  order: 16,
  menuTitle: "Vụ 16: Đám Cưới Ma Tháng Cô Hồn (Nhà Tổ Minh Hôn)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #16 • NHÀ TỔ 3 GIAN CỔ — ĐÊM RẰM THÁNG CÔ HỒN",
      title: "ĐÁM CƯỚI MA & XÁC CHẾT KHÓC HUYẾT TRƯỚC BÀN THỜ",
      intro: "Đêm rằm tháng Bảy mưa dầm lạnh buốt, gió lùa qua rặng tre già rít lên từng hồi như tiếng thở dài. Trong gian nhà tổ 3 gian ẩm mốc nồng đặc mùi nhang trầm và gỗ mục, gia tộc tổ chức lễ minh hôn (đám cưới ma) để trấn an hồn cô gái đã chết oan 3 năm trước đúng đêm đính hôn với trưởng nam Đình Khang (34 tuổi). Quá nửa đêm (23:45), không thấy Khang mở cửa gian giữa sau khi tạ lễ một mình, cả nhà đẩy tung cánh cửa gỗ nặng trịch thì hét thất thanh: cạnh hình nhân cô dâu giấy đỏ đứng cười trơ mắt, Khang đang quỳ cứng đờ trong bộ áo gấm đỏ trước bài vị người chết, hai mắt mở trừng trừng chảy dài những vệt đỏ sẫm như khóc ra huyết. Bát máu gà đen trừ tà đổ loang dưới nền gạch lạnh, còn tro hương cháy rụng tạo thành những vòng tròn kỳ dị quanh đầu gối nạn nhân.",
      timeline: [
        "20:30 — Cả 4 người (Thầy Năm, Thảo, Vinh, Hạnh) tụ tập tại nhà tổ 3 gian cổ chuẩn bị lễ cúng minh hôn đêm rằm tháng Bảy.",
        "21:00 — Bà đồng Hạnh lắc chuông lên đồng trong gian giữa, gào lên lời sấm truyền rợn tóc gáy: 'Đêm nay đúng giờ chiêng rung, cô dâu áo đỏ sẽ tự quay về đòi mạng!'; Thầy Năm cũng lớn tiếng chất vấn Khang chuyện cái chết năm xưa của con gái ông.",
        "22:30 — Em dâu Thảo bưng mâm lễ gồm bình rượu nếp cái hoa vàng và bát máu gà đen đặt vào gian giữa rồi đi ra; Khang khép hờ cửa gỗ, quỳ làm lễ tạ tội một mình.",
        "23:15 — Giữa đêm tĩnh lặng bỗng có một tiếng chiêng đồng cổ ngân rền chói tai kèm 12 chiếc chuông gió trên mái hiên đồng loạt rung mạnh suốt gần 1 phút (23:15–23:16), đúng lúc 6 chiếc đèn lồng đỏ ngoài sân vụt tắt phụt!",
        "23:45 — Đợi mãi không thấy tiếng tụng kinh hay mở cửa, mọi người xông vào gian giữa và phát hiện thi thể Khang."
      ],
      suspects: [
        { id: "ThayDo", name: "Thầy Năm (Thầy cúng giữ miếu cổ — 61 tuổi)", desc: "Thông thạo nghi lễ minh hôn, bùa chú giấy vàng mực chu sa và các bài thuốc bắc cực độc cổ truyền. Con gái ruột duy nhất của ông là cô dâu chết thảm cách đây đúng 3 năm sau đêm cãi vã với Khang." },
        { id: "Thao", name: "Thảo (Em dâu — vợ người em đã mất của Khang, 29 tuổi)", desc: "Nắm giữ chìa khóa tủ đồ thờ và chính tay bưng mâm rượu nếp lễ cúng vào gian giữa lúc 22:30. Đang đối mặt cảnh bị Khang lấy giấy tờ đất tổ giả mạo đuổi mẹ con cô ra khỏi nhà sáng mai." },
        { id: "Vinh", name: "Vinh (Anh họ — người thủ từ trông nhà tổ, 42 tuổi)", desc: "Giữ khóa cổng sắt sân vườn và thường ra vào sau tấm liếp bàn thờ. Đang nợ nần chồng chất, mới bị Khang nghi ngờ lén tháo trộm đồ thờ cổ thếp vàng đem bán chợ đen." },
        { id: "Hanh", name: "Hạnh (Bà đồng gọi hồn — 36 tuổi)", desc: "Người trực tiếp phán lời nguyền 'giờ chiêng rung cô dâu về đòi mạng' lúc 21:00 và mang theo túi bột tà thuật, chu sa đen. Tay áo dài dính nhiều nhọ nến và tro vàng mã." }
      ],
      methods: [
        { id: "AconiteWine", label: "Hòa chiết xuất độc rễ Ô đầu / Phụ tử (Aconitine) vào vò rượu nếp cúng rồi bôi chu sa máu gà giả cảnh khóc huyết" },
        { id: "SilkStrangle", label: "Dùng dây nhang thả tạ gõ chiêng lúc 23:15 át tiếng, núp sau rèm đỏ siết cổ bằng dải lụa cô dâu làm vỡ mao mạch mắt trào tia máu" },
        { id: "CursedShock", label: "Bị âm khí minh hôn và lời nguyền giờ chiêng rung hù dọa khiến vỡ tim đột ngột ngay trước bài vị" }
      ],
      motives: [
        { id: "DeadBrideRevenge", label: "Trả thù việc Khang năm xưa khóa cửa kho cháy khiến con gái chết oan 3 năm trước rồi dựng chuyện tự tử" },
        { id: "LandDeedKick", label: "Ngăn Khang nộp giấy tờ đất tổ giả mạo sáng mai đuổi cả gia đình người em đã khuất ra đường tay trắng" },
        { id: "AltarTheft", label: "Bịt miệng chuyện lén tháo trộm hoành phi câu đối cổ hoặc lật tẩy trò gọi hồn lừa tiền lễ" }
      ],
      locations: [
        { id: "loc1", name: "1. Gian giữa bàn thờ, hình nhân cô dâu giấy, chiêng đồng & thi thể" },
        { id: "loc2", name: "2. Gian bếp phụ pha rượu nếp, tủ thuốc bắc & khe rèm sau bàn thờ" },
        { id: "loc3", name: "3. Sân gạch bàn trà dưới gốc đa & 6 chiếc đèn lồng đỏ" },
        { id: "loc4", name: "4. Am thờ nhỏ bên hông nhà tổ & buồng ngủ của Thầy Năm" },
        { id: "loc5", name: "5. Hành lang chái sau phòng mẹ Thảo & tủ đồ của Vinh, Hạnh" }
      ],
      lock1Title: "Hộp gỗ lim đựng tro và di vật dưới chân bài vị (Khóa 4 chữ số)",
      lock1Prompt: "Ghép 4 chữ số mật mã nằm rải rác trong hồ sơ nhóm điều tra (tránh nhầm với 12 chuông gió hay 6 đèn lồng):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2302",
        solution: { suspect: "ThayDo", method: "AconiteWine", motive: "DeadBrideRevenge" },
        twistText: "Một cơn gió rít qua xà nhà làm đứt phăng một sợi dây cước trong suốt mảnh như tơ nhện giăng từ quai chiếc chiêng đồng cổ vòng sau rèm gỗ dẫn thẳng ra cửa sổ hông am thờ của Thầy Năm! Dưới nền gạch ngay cạnh mặt nạn nhân rơi ra một chiếc bút lông đầu tẩm hỗn hợp đỏ sẫm sền sệt mùi chu sa! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được hộp gỗ lim dưới chân bài vị (mã ${code1})! Bên trong phơi bày 2 sự thật lạnh người: (1) Tờ giấy đất tổ của Khang thực chất ghi tên thừa kế hợp pháp để lại một nửa gian nhà sau cho mẹ con Thảo ở yên suốt đời (cô hoàn toàn không bị đuổi!); (2) Nhưng giấu dưới đáy hộp là mảnh thư cháy xém viết bằng nét chữ run rẩy của con gái <strong>Thầy Năm</strong> đêm 3 năm trước: chính Khang vì thua bạc đã lấy trộm sổ đỏ nhà cô, bị cô phát hiện nên hắn chốt chặt cửa nhà kho bốc cháy để cô chết ngạt bên trong rồi bịa chuyện thất tình tự tử! Kèm theo là <strong>chiếc máy ghi âm nhỏ giấu trong lồng ngực giấy của hình nhân cô dâu</strong> dán mảnh bùa: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc linh hồn Khang lìa xác."</em>`,
        lock2Title: "Máy ghi âm trong ngực hình nhân cô dâu (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân ngừng tim từ mốc chiêng đồng rung rền (23:15) và kết quả pháp y:",
        lock2Unlocked: "Giải mã máy ghi âm (23:02)! Lúc 22:45 vang lên tiếng Khang rót rượu nếp cái hoa vàng uống cạn liền hai chén. Tới 22:55 giọng hắn bắt đầu ú ớ kinh hoàng: <em>'Môi lưỡi... sao tê buốt như ngậm đá thế này... ngực thắt đau cháy rát... trong rượu có thuốc gì...'</em> rồi tiếng gào nghẹn đặc và thân người sụp quỳ đập xuống nền gạch im bặt lúc 23:02! Tới 23:12, tiếng cửa hông kẽo kẹt mở khẽ, giọng <strong>Thầy Năm</strong> thì thầm lạnh buốt bên xác chết: <em>'Mày đốt con gái tao trong khói lửa rồi mặc áo đỏ làm lễ tạ cho xong à? Khóc ra máu trước mặt nó đi!'</em> — rồi tiếng dây cước kéo dội chiêng đồng vang rền lúc 23:15!",
        fullTruth: "<strong>Thầy Năm (Thầy cúng giữ miếu cổ)</strong> là hung thủ. Tình cờ phát hiện mảnh thư cháy xém chứng minh chính Khang đã khóa cửa kho thiêu chết con gái mình 3 năm trước, ông lợi dụng chính lễ minh hôn đêm rằm để báo oán. Lúc 22:22, nhân lúc em dâu Thảo chạy vào buồng lấy hộp diêm, Thầy Năm lẻn vào gian bếp phụ đổ 20ml dịch chiết đặc <strong>rễ Ô đầu / Phụ tử (Aconitine — bài thuốc tê bóp độc tính cực cao)</strong> vào bình rượu nếp cái hoa vàng (mùi men nếp và hương trầm che sạch vị tê chát!). Khang uống lúc 22:45, nhanh chóng bị tê liệt thần kinh tim, loạn nhịp thất và tử vong lúc <strong>23:02</strong> (13 phút TRƯỚC lúc chiêng rung!). Đến 23:10, Thầy Năm lẻn qua cửa hông gian giữa, đặt xác quỳ ngay ngắn trước bài vị, lấy bút lông thấm <strong>bột chu sa hòa máu gà đen</strong> quệt hai dòng dài dưới khóe mắt dựng cảnh 'khóc huyết', rồi rút ra ngoài giật sợi dây cước trong suốt làm chiêng đồng rung rền lúc 23:15 (cùng lúc rút cầu chì 6 đèn lồng đỏ ngoài hiên) để gieo nỗi kinh hoàng tâm linh lên cả nhà!",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm gian thờ, bùa chú & dấu vết ma mị",
            brief: "Bạn phụ trách kiểm tra hình nhân giấy, chiêng đồng, gian bếp pha rượu và hành lý 4 nghi phạm.",
            secret: "Thảo là người bưng rượu lúc 22:30 còn Hạnh vừa phán lời nguyền giờ chiêng rung — hãy soi thật kỹ quai chiêng đồng, vết đỏ trên mặt xác và gian bếp phụ!",
            clues: {
              loc1: "Phát hiện lật mặt tâm linh: Buộc chặt vào dùi chiêng đồng cổ là một sợi dây cước trong suốt vừa bị giật căng kéo xuyên qua khe cửa hông dẫn thẳng tới am thờ của Thầy Năm! Hình nhân cô dâu giấy hoàn toàn nguyên vẹn — trong tay áo không giấu hung khí nào. Khắc chìm dưới chân đế lư hương đồng lớn: '2 số đầu hộp gỗ lim là 2 số cuối năm dựng gian nhà tổ cổ: " + p12 + "' (tránh nhầm 12 chuông hay 6 đèn).",
              loc2: "Trong góc sọt rác gian bếp phụ (gần chỗ đặt mâm lễ lúc 22:20), bạn tìm thấy một lọ thủy tinh sẫm màu nhãn thuốc nam cổ 'Ô đầu ngâm đậm đặc' vừa bị cạy nút còn ướt miệng và in rõ dấu vân tay của Thầy Năm! Khe rèm sau bàn thờ phủ bụi dày nguyên vẹn, không hề có dấu chân người núp!",
              loc3: "6 chiếc đèn lồng đỏ ngoài sân tắt phụt lúc 23:15 không phải do gió ma mà vì công tắc dây nối bị gạt sập ở hộp cầu dao gắn ngay vách am thờ của Thầy Năm!",
              loc4: "Trong am thờ của Thầy Năm giấu chiếc bút lông đầu nhuộm hỗn hợp đỏ chu sa pha máu gà đen còn ẩm ướt, cùng một xấp bùa vẽ hình Khang bị đốt xém một nửa và di ảnh cô con gái mất 3 năm trước.",
              loc5: "Trong buồng Vinh đúng là có 1 mảnh gỗ thếp vàng nhỏ anh ta định giấu bán, nhưng hoàn toàn không dính líu gì tới rượu lễ hay cái chết của Khang."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách giải mã vệt 'khóc huyết', phân biệt độc Ô đầu (Aconitine) với án siết cổ và tính chính xác giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Đừng tin ngay hai vệt đỏ sẫm chảy trên má tử thi là máu người — hãy soi kết mạc mắt, vùng cổ và thử nhanh dịch dạ dày trước tiên!",
            clues: {
              loc1: "Kết luận chấn động: Quệt thử hai vệt đỏ sẫm 'khóc huyết' dưới mắt nạn nhân — hoàn toàn KHÔNG phải máu người mà là CHẤT MÀU CHU SA (HgS) HÒA MÁU GÀ ĐEN được bôi giả từ bên ngoài lên mặt da đã bắt đầu lạnh! Vùng cổ nạn nhân lành lặn 100%, kết mạc mắt KHÔNG hề có chấm xuất huyết do ngạt siết cổ! Xét nghiệm nhanh mẫu máu và dịch dạ dày lộ nồng độ tử thần độc tố ACONITINE (rễ Ô đầu / Phụ tử) gây tê liệt thần kinh và loạn nhịp tim tử vong! Dựa vào thân nhiệt, nạn nhân đã ngừng tim TRƯỚC lúc chiêng đồng rung (23:15) đúng 13 phút!",
              loc2: "Thử nhanh cặn rượu nếp cái hoa vàng trong chén lễ còn sót dưới sàn: dương tính cực mạnh với chiết xuất rễ Ô đầu/Phụ tử (Aconitine), vị tê rát đầu lưỡi khi nhỏ lên giấy thử!",
              loc3: "Hai bàn tay nạn nhân không hề có vết cào xước giằng co. Dán dưới đáy lọ trầm hương lớn đặt ở bàn trà ngoài sân có dòng ghi chú của cụ thủ từ cũ: 'Chữ số thứ 3 hộp gỗ lim là " + p3 + "'.",
              loc4: "Khám nhanh ngón tay 4 nghi phạm: riêng móng tay cái bên phải của Thầy Năm dính vệt bột đỏ chu sa hòa mùi nhựa rễ Ô đầu nồng hắc!",
              loc5: "Bác bỏ hoàn toàn giả thuyết nhồi máu cơ tim do hù dọa — cơ tim và mạch vành nạn nhân sạch bình thường."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai quanh mốc 22:20 và 23:15, đồng thời bóc tách oán hận 3 năm trước.",
            secret: "Bà đồng Hạnh phán lời nguyền cực kỳ đúng giờ còn Thảo bưng rượu vào lúc 22:30 — hãy hỏi thật kỹ xem AI đã ở cạnh vò rượu trước lúc 22:30 và mất tích lúc 23:15!",
            clues: {
              loc1: "Thảo, Vinh và bà đồng Hạnh có chứng cứ ngoại phạm vững chắc bảo vệ lẫn nhau: từ 22:35 đến 23:25 cả ba ngồi quây quần dưới bàn trà gốc đa ngoài sân (chính Hạnh còn dựng điện thoại phát livestream lễ minh hôn suốt khung giờ này!).",
              loc2: "Thảo kể lại chi tiết chí mạng: lúc 22:20 sau khi rót sẵn rượu nếp vào bình lễ trên bếp phụ, cô chạy sang buồng trong lấy hộp diêm đúng 4 phút — lúc bước ra cô bắt gặp Thầy Năm đang lúi húi rời khỏi gian bếp phụ với vẻ mặt cực kỳ vội vã!",
              loc3: "Lời khai của Thầy Năm lập tức sụp đổ: ông ta khẳng định từ 22:00 đến 23:30 chỉ ngồi tụng kinh một mình trong am thờ đóng kín, không hề sang bếp phụ hay chạm vào bàn thờ gian giữa! Trong khi đó Hạnh thừa nhận lời sấm lúc 21:00 chỉ là chiêu trò dọa người để kiếm thêm tiền lễ theo kịch bản cũ chứ không hề biết chuyện án mạng.",
              loc4: "Bác hàng xóm sát vách nhà tổ nhớ rõ: 'Chữ số cuối mật mã hộp gỗ lim là số chiếc đèn lồng đỏ cổ gia tộc luôn treo dọc hiên nhà mỗi rằm tháng Bảy — đúng " + p4 + " chiếc'. Ngoài ra Vinh tiết lộ tháng trước chính Thầy Năm từng lén hỏi mua bản sao hồ sơ vụ cháy kho 3 năm trước!",
              loc5: "Khi bị đặt mảnh thư cháy xém của con gái trước mặt, đôi mắt già nua của Thầy Năm đỏ ngầu rợn người: 'Nó thiêu sống con gái tao trong bóng tối rồi bắt vong con bé phải làm lễ minh hôn giả dối... Tao để nó quỳ khóc máu trước bài vị con bé là còn nhẹ!'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Đồng hồ sức khỏe, livestream gốc đa & lịch sử số",
            brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, video livestream sân ngoài và dữ liệu cuộc gọi.",
            secret: "Đoạn video livestream sân gốc đa trên điện thoại bà đồng Hạnh vô tình quay rõ cả 3 người ngoài phạm suốt 50 phút — và bắt trọn khoảnh khắc 6 đèn lồng tắt phụt!",
            clues: {
              loc1: "Đồng hồ thông minh trên tay Khang ghi nhận nhịp tim loạn thất chậm dần dữ dội từ 22:55 (thời điểm độc Aconitine ngấm vào tim) rồi ngừng đập vĩnh viễn vào đúng 23:02 (TRƯỚC lúc chiêng đồng rung 23:15 đúng 13 phút!).",
              loc2: "Video livestream còn lưu trong điện thoại bà đồng Hạnh quay rõ Thảo, Vinh và Hạnh ngồi nói chuyện liên tục dưới gốc đa từ 22:35 đến 23:25 — cả ba hoàn toàn ngoại phạm! Trên khung hình góc xa lúc 23:13 thấy một bóng áo nâu (trùng áo Thầy Năm) lướt nhanh từ am thờ sang vách hông gian giữa!",
              loc3: "Ghi chú trong điện thoại bà đồng Hạnh vạch trần trò lừa của cô ta chỉ là kịch bản diễn lấy tiền lễ 50 triệu, không hề nhắc tới ám sát hay độc dược.",
              loc4: "Lịch sử cuộc gọi trên máy Thầy Năm cho thấy 4 ngày trước ông ta đã đặt mua riêng một lọ cao chiết xuất rễ Ô đầu/Phụ tử đậm đặc từ người quen trên vùng cao.",
              loc5: "Ghi chú trong điện thoại Khang nêu quy tắc mở hộp gỗ lim dưới bài vị: '2 số cuối năm dựng gian nhà tổ cổ + số dán đáy lọ trầm hương bàn trà + số chiếc đèn lồng cổ treo dọc mái hiên'."
            }
          }
        }
      };
    }

    // NHÁNH B: THẢO (EM DÂU) — SIẾT CỔ BẰNG DẢI LỤA ĐỎ HÌNH NHÂN CÔ DÂU LÚC CHIÊNG RUNG 23:15 (VỠ MAO MẠCH MẮT KHÓC HUYẾT THẬT)
    return {
      ...base,
      code1,
      code2: "2316",
      solution: { suspect: "Thao", method: "SilkStrangle", motive: "LandDeedKick" },
      twistText: "Khi điều tra viên gỡ vạt tay áo trái của hình nhân cô dâu giấy đỏ đứng sát bàn thờ, một dải lụa đỏ đám cưới dài hơn 1 mét tuột rơi xuống nền gạch — trên mặt lụa nhăn nhúm in rõ vết mồ hôi, vảy da cổ và mấy sợi tóc cứng của Khang! Đồng thời trên gờ đá phía sau dùi chiêng đồng lộ ra mẩu tàn nhang cháy chậm vừa đứt dây treo cục đá sắt! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được hộp gỗ lim dưới chân bài vị (mã ${code1})! Bên trong đảo lộn hoàn toàn động cơ: (1) Mảnh thư năm xưa thực ra là lời dặn dò của con gái Thầy Năm thừa nhận mình trượt chân làm đổ đèn dầu gây cháy kho, Khang cố lao vào cứu không kịp (ông Thầy Năm chỉ quá đau buồn nên oán hận mù quáng!); (2) Ngược lại, trong hộp cất bản sang tên đất tổ GIẢ MẠO và trát đòi nhà do Khang vừa thuê người làm xong để sáng mai đuổi mẹ con <strong>Thảo</strong> (người mẹ mù lòa) ra đường tay trắng nhằm bán cả nhà tổ lấy 15 tỷ trả nợ! Kèm theo là <strong>chiếc máy ghi âm nhỏ giấu trong ngực hình nhân cô dâu</strong> dán mảnh bùa: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc linh hồn Khang lìa xác."</em>`,
      lock2Title: "Máy ghi âm trong ngực hình nhân cô dâu (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc chiêng đồng bắt đầu rung rền (23:15) và kết quả pháp y:",
      lock2Unlocked: "Giải mã máy ghi âm (23:16)! Đúng 23:15 khi cục đá rơi từ dây nhang cháy chậm xuống mặt chiêng đồng cổ ngân vang đinh tai nhức óc át sạch mọi âm thanh, micro sát bàn thờ vẫn thu được tiếng tấm rèm đỏ phía sau rung mạnh, tiếng Khang ú ớ tắc nghẽn khủng khiếp và giọng <strong>Thảo</strong> nghiến răng lạnh băng giữa tiếng chiêng: <em>'Mày cướp nhà của chồng tao, mai định đuổi bà già mù ra ngoài mưa chết rét à? Tao tiễn mày xuống gặp cô dâu áo đỏ!'</em> — tiếng cào nền gạch im bặt lúc 23:16!",
      fullTruth: "<strong>Thảo (Em dâu)</strong> là hung thủ. Phát hiện Khang đã làm giả giấy tờ đất tổ để sáng mai đuổi hai mẹ con mình (người mẹ mù) ra đường tay trắng bán nhà trả nợ, Thảo lợi dụng trọn vẹn không khí ma quái của đêm minh hôn. Trước 23:10, cô lẻn ra sau tấm rèm đỏ bàn thờ treo một cục đá sắt vào <strong>dây nhang cháy chậm</strong> ngay phía trên chiêng đồng (hẹn rơi đánh rền đúng 23:15!) rồi cởi sẵn <strong>dải lụa đỏ đám cưới</strong> từ tay áo hình nhân cô dâu. Đúng 23:15, cục đá rớt đập vang mặt chiêng (đồng thời công tắc hẹn giờ phụ ngắt đèn lồng ngoài sân!), Thảo từ sau rèm bất ngờ vòng dải lụa đỏ siết chặt cổ Khang đang quỳ quay lưng về phía bàn thờ! Áp lực siết cổ khủng khiếp làm tắc tĩnh mạch vùng đầu khiến mao mạch kết mạc mắt vỡ tung trào tia máu đỏ sẫm như <em>'khóc huyết thật'</em>, nạn nhân tử vong lúc <strong>23:16</strong>! Thảo nhét lại dải lụa vào tay áo hình nhân, hất đổ bát máu gà đen cho thêm ma mị rồi vòng chái sau quay lại sân trước lúc 23:25!",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm gian thờ, bùa chú & dấu vết ma mị",
          brief: "Bạn phụ trách kiểm tra hình nhân cô dâu, dùi chiêng đồng, rèm sau bàn thờ và gian bếp phụ.",
          secret: "Thầy Năm có mối thù con gái chết 3 năm trước và hộp thuốc nam rất đáng ngờ — hãy soi trực tiếp dải lụa tay áo hình nhân và mặt sau rèm bàn thờ trước!",
          clues: {
            loc1: "Phát hiện rợn người: Trên dùi chiêng đồng cổ KHÔNG hề có dây cước kéo ra am thờ mà còn treo lủng lẳng mẩu DÂY NHANG ĐÃ CHÁY CỤT (bẫy rơi tự động cục đá sắt vào đúng 23:15!). Đặc biệt, trong tay áo trái của hình nhân cô dâu giấy đỏ có nhét vội một DẢI LỤA ĐỎ dài hơn 1 mét nhăn nhúm dính mồ hôi và vảy da! Khắc chìm dưới chân đế lư hương đồng lớn: '2 số đầu hộp gỗ lim là 2 số cuối năm dựng gian nhà tổ cổ: " + p12 + "' (tránh nhầm 12 chuông hay 6 đèn).",
            loc2: "Khe rèm đỏ sau bàn thờ in rõ dấu gót giày vải nữ cỡ 36 ẩm nước mưa dẫn thẳng tới lối hành lang chái sau thông với buồng mẹ Thảo! Trên sọt rác gian bếp phụ hoàn toàn KHÔNG có lọ thuốc độc nào!",
            loc3: "Các chiếc đèn lồng đỏ ngoài sân bị ngắt do một ổ cắm hẹn giờ rẻ tiền giấu dưới bụi cỏ gần hộp điện sân sau (chính Thảo đã mua mang về dựng lễ!).",
            loc4: "Am thờ của Thầy Năm hoàn toàn sạch sẽ, không có bút lông chu sa hay bình thuốc Ô đầu nào bị mở — các lọ thảo mộc gia truyền đều còn nguyên bụi.",
            loc5: "Khám sọt đồ giặt ở hành lang chái sau phòng mẹ Thảo: tìm thấy chiếc áo khoác tối màu của Thảo bị vấy vết máu gà đen và vài sợi chỉ đỏ từ dải lụa hình nhân cô dâu!"
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách giải mã vệt 'khóc huyết', phân biệt án siết cổ ngạt cơ học với độc Ô đầu và tính chính xác giờ chết.",
          secret: "CẢNH BÁO PHÁP Y: Đừng vội coi vệt đỏ quanh mắt là màu vẽ hay ma thuật — hãy lật mí mắt kiểm tra xuất huyết kết mạc và rãnh hằn sâu quanh cổ tử thi!",
          clues: {
            loc1: "Kết luận đanh thép: Vệt đỏ sẫm trào ra từ khóe mắt Khang là MÁU NGƯỜI THẬT — do tĩnh mạch vùng đầu cổ bị tắc nghẽn đột ngột khiến HÀNG LOẠT CHẤM XUẤT HUYẾT KẾT MẠC (Tardieu's spots) và mao mạch mắt vỡ tung trào tia máu! Quanh cổ nạn nhân hằn sâu RÃNH SIẾT VÒNG MỀM NẰM NGANG rộng 3cm (phản ứng sống tụ máu bầm dữ dội, khớp 100% dải lụa đỏ của hình nhân cô dâu!), sụn giáp bị bẻ gãy nhẹ! Dựa vào thân nhiệt, nạn nhân ngừng tim SAU lúc chiêng đồng bắt đầu rung (23:15) đúng 1 phút!",
            loc2: "Xét nghiệm nhanh cặn bình rượu nếp cái hoa vàng và dịch dạ dày Khang: 100% là rượu nếp sạch nguyên chất, HOÀN TOÀN ÂM TÍNH với độc rễ Ô đầu (Aconitine) hay bất kỳ thuốc độc nào!",
            loc3: "Kẽ móng tay phải của nạn nhân mắc lại vài sợi tơ lụa nhuộm đỏ và một mảnh vảy da người. Dán dưới đáy lọ trầm hương lớn ngoài sân: 'Chữ số thứ 3 hộp gỗ lim là " + p3 + "'.",
            loc4: "Khám nhanh bàn tay và cổ tay 4 nghi phạm: Thầy Năm, Vinh, Hạnh hoàn toàn lành lặn; riêng mu bàn tay trái của Thảo có một vết cào móng tay mảnh rỉ máu mới tinh và vết hằn đỏ dọc lòng bàn tay do siết mạnh dải lụa!",
            loc5: "Bát máu gà đen đổ trên sàn chỉ vô tình bị chân Khang đạp vỡ lúc vùng vẫy ngạt thở chứ không hề được quệt lên mắt nạn nhân."
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai quanh mốc 23:05–23:25 và vạch trần sự dối trá đằng sau vẻ mặt nhu mì.",
          secret: "Thầy Năm hung dữ còn bà đồng Hạnh ăn nói kỳ quái — nhưng hãy hỏi kỹ xem Thảo thực sự đi đâu từ 23:05 đến 23:22!",
          clues: {
            loc1: "Thầy Năm, Vinh và bà đồng Hạnh có chứng cứ ngoại phạm vững chắc: từ 22:50 đến 23:25 cả ba ngồi ngay bàn trà dưới mái hiên am thờ nói chuyện (Hạnh vừa gãi đầu vừa thú nhận với Thầy Năm trò phán bùa dọa ma trước mặt Vinh — cả ba xác nhận không ai rời mắt khỏi nhau!).",
            loc2: "Lời khai của em dâu Thảo sụp đổ hoàn toàn: cô khai từ 23:05 đến 23:22 mình lui xuống chái sau thay áo ấm và bóp chân cho người mẹ mù lòa. Nhưng khi cán bộ thẩm vấn hỏi riêng bà cụ, người mẹ mù ngơ ngác khẳng định bà đã ngủ say từ 22:00 và suốt đêm KHÔNG hề nghe tiếng con dâu bước vào buồng!",
            loc3: "Vinh nhớ rõ lúc 23:02 anh từng thoáng thấy Thảo chạy vội về hướng kho chứa vàng mã và mang theo một bó nhang cỡ lớn — đúng loại dây nhang cháy chậm treo trên dùi chiêng đồng!",
            loc4: "Bác hàng xóm sát vách nhà tổ nhớ rõ: 'Chữ số cuối mật mã hộp gỗ lim là số chiếc đèn lồng đỏ cổ gia tộc luôn treo dọc hiên nhà mỗi rằm tháng Bảy — đúng " + p4 + " chiếc'. Ngoài ra chính Hạnh kể chiều nay cô nghe Thảo gọi điện khóc nức nở với ai đó về việc Khang chuẩn bị đuổi mẹ con cô ra đường sáng mai!",
            loc5: "Khi bị vạch trần vết cào rỉ máu trên mu bàn tay trái, gương mặt dịu dàng của Thảo bỗng hóa lạnh băng: 'Hắn giả vờ làm lễ minh hôn chuộc tội nhưng lại đi cướp mái nhà cuối cùng của mẹ con tôi... Dải lụa đỏ của hình nhân siết cổ hắn mới là quả báo thật!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Đồng hồ sức khỏe, ghi âm sảnh hiên & lịch sử mua hàng",
          brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, tệp ghi âm nháp trên điện thoại Hạnh và tin nhắn.",
          secret: "Tệp ghi âm thu tiếng mưa ma quái để lồng ghép livestream của bà đồng Hạnh vô tình chứng minh ngoại phạm sắt đá cho cả 3 người ngoài hiên!",
          clues: {
            loc1: "Đồng hồ thông minh trên tay Khang ghi nhận nhịp tim bình thường tới 23:14:55, sau đó bùng phát đỉnh nhịp tim 178 nhịp/phút kèm cú rung giằng co khủng khiếp lúc 23:15 và ngừng đập vĩnh viễn vào đúng 23:16 (SAU lúc chiêng đồng bắt đầu rung 23:15 đúng 1 phút!).",
            loc2: "Tệp ghi âm môi trường dài 40 phút chạy trên điện thoại của bà đồng Hạnh (từ 22:50 đến 23:30) lưu rõ giọng đối đáp liên tục của Thầy Năm, Vinh và Hạnh ngoài hiên — hoàn toàn KHÔNG có giọng của Thảo từ 23:05 đến 23:23!",
            loc3: "Camera năng lượng mặt trời gắn cột cổng nhà hàng xóm đối diện soi mờ qua bờ rào ghi nhận bóng một phụ nữ đội khăn tối màu (dáng Thảo) bước vội dọc chái sau về phía khe cửa hậu gian giữa lúc 23:08 rồi vọt ngược về lúc 23:20!",
            loc4: "Lịch sử mua sắm trên điện thoại Thảo 3 ngày trước: 'ổ cắm hẹn giờ cơ 24h mini' và ghi chú lưu trong máy: 'nhang vòng cháy chậm 1cm = 3 phút, thả đá đúng 23:15'.",
            loc5: "Ghi chú trong điện thoại Khang nêu quy tắc mở hộp gỗ lim dưới bài vị: '2 số cuối năm dựng gian nhà tổ cổ + số dán đáy lọ trầm hương bàn trà + số chiếc đèn lồng cổ treo dọc mái hiên'."
          }
        }
      }
    };
  }
};
