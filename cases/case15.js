window.CASE_BANK = window.CASE_BANK || {};

window.CASE_BANK["case15"] = {
  id: "case15",
  order: 15,
  menuTitle: "Vụ 15: Đêm Đấu Giá Kín Tại Bảo Tàng Sáp (Phòng Gương)",
  build: function(variant, code1) {
    const p12 = code1.slice(0, 2);
    const p3 = code1.slice(2, 3);
    const p4 = code1.slice(3, 4);

    const base = {
      tag: "HỒ SƠ #15 • BẢO TÀNG SÁP TƯ NHÂN — PHÒNG GƯƠNG SỐ 3",
      title: "ĐÊM ĐẤU GIÁ KÍN GIỮA DÀN TƯỢNG SÁP",
      intro: "Bão giông gầm rú ngoài khung cửa vòm của Bảo tàng Sáp tư nhân — nơi trưng bày hàng chục bức tượng sáp kích thước thật có ánh mắt thủy tinh lạnh gáy. Đêm nay chủ bảo tàng là tỷ phú lập dị Vương Khắc Kiệt (62 tuổi) tổ chức phiên đấu giá kín chiếc vòng cổ Sapphire cổ trị giá 45 tỷ đồng. Đúng 23:30, quá giờ khai mạc nhưng không thấy ông Kiệt ra sảnh, mọi người dùng thẻ dự phòng mở cửa Phòng Gương số 3 khóa kín thì chết đứng: giữa 12 pho tượng sáp mặc lễ phục châu Âu cổ, ông Kiệt đang ngồi cứng đờ trên chiếc ngai gỗ sồi trong tư thế giống hệt một bức tượng, hai mắt mở trừng trừng phản chiếu vô tận trong bốn vách gương. Dưới chân ngai là chiếc ly rượu vang nóng nấu quế hồi vỡ tan, còn trên bàn gỗ sát vách là nồi nhỏ nấu sáp dẻo vẫn còn hơi ấm.",
      timeline: [
        "20:30 — Toàn bộ 4 người (Lâm, Hương, Tài, Nhung) có mặt tại bảo tàng chuẩn bị phiên đấu giá kín lúc 23:30.",
        "21:40 — Nhà sưu tầm Tài cãi nhau kịch liệt với ông Kiệt ở hành lang vì nghi giấy kiểm định chiếc vòng cổ Sapphire bị làm giả; ông Kiệt cũng lạnh lùng cảnh cáo nghệ nhân Lâm về hợp đồng chấm dứt việc làm.",
        "22:15 — Ông Kiệt quẹt thẻ từ vào Phòng Gương số 3 tự kiểm tra lại hiện vật trưng bày và nhâm nhi rượu vang nóng nấu quế hồi do chuyên gia Hương mang tới cửa lúc 22:18.",
        "22:45 — Tủ điện nhánh trưng bày bất ngờ sập nguồn làm toàn bộ bảo tàng chìm trong ánh đèn sự cố đỏ rực suốt 6 phút (22:45–22:51).",
        "22:52 — Đèn vừa sáng lại, nhân viên bảo vệ sảnh thấy quản lý Nhung vội vã bước ra từ hành lang dẫn về Phòng Gương số 3 với sắc mặt tái nhợt.",
        "23:30 — Phiên đấu giá đến giờ nhưng không liên lạc được với ông Kiệt; mở cửa Phòng Gương số 3 phát hiện thi thể."
      ],
      suspects: [
        { id: "Lam", name: "Lâm (Nghệ nhân đúc tượng sáp — 38 tuổi)", desc: "Gắn bó 8 năm và trực tiếp dựng toàn bộ hệ thống vách gương lẫn cửa bảo trì bí mật của Phòng 3. Đang bị ông Kiệt đe dọa gài bẫy đổ tội làm giả cổ vật và đuổi việc tay trắng sau đêm nay." },
        { id: "Huong", name: "Hương (Chuyên gia thẩm định trang sức — 35 tuổi)", desc: "Người trực tiếp kiểm định vòng cổ Sapphire 45 tỷ và mang ly rượu vang nóng quế hồi cho ông Kiệt lúc 22:18. Cha ruột cô từng phá sản tự tử 7 năm trước sau khi bị ông Kiệt lừa tráo cổ vật giả." },
        { id: "Tai", name: "Tài (Nhà sưu tầm VIP — 50 tuổi)", desc: "Nợ nần chồng chất, buộc phải thắng hoặc chiếm được chiếc vòng Sapphire đêm nay để gán nợ. Vừa cãi nhau nảy lửa với nạn nhân lúc 21:40; trong túi áo có lọ thuốc an thần mạnh." },
        { id: "Nhung", name: "Nhung (Quản lý bảo tàng kiêm người dẫn đấu giá)", desc: "Người duy nhất ngoài nạn nhân giữ thẻ từ dự phòng mở cửa chính Phòng Gương số 3 và mã két phụ. Đang bị nghi biển thủ 8 tỷ tiền vé và bị nhìn thấy rời hành lang Phòng 3 lúc 22:52." }
      ],
      methods: [
        { id: "AwlBrainstem", label: "Lẻn qua cửa kỹ thuật sau gương lúc mất điện, đâm dùi thép siêu mảnh vào hõm chẩm xuyên hành tủy rồi chấm sáp che lỗ kim" },
        { id: "NicotineWine", label: "Pha dung dịch Nicotine tinh khiết nồng độ cao vào rượu vang nóng quế hồi gây ngừng tim cấp tính" },
        { id: "WaxSuffocate", label: "Đánh thuốc an thần vào rượu vang rồi bịt mũi miệng bằng sáp dẻo nóng gây ngạt thở" }
      ],
      motives: [
        { id: "Scapegoat", label: "Ngăn bị gài bẫy đổ tội làm giả cổ vật đi tù thay và trả thù 8 năm bị bóc lột sắp đuổi tay trắng" },
        { id: "FatherRuin", label: "Trả thù việc ông Kiệt lừa tráo cổ vật khiến cha ruột phá sản tự tử 7 năm trước và lấy lại di vật gia đình" },
        { id: "VaultMoney", label: "Cướp vòng cổ Sapphire 45 tỷ gán nợ hoặc bịt miệng bê bối biển thủ 8 tỷ tiền quỹ bảo tàng" }
      ],
      locations: [
        { id: "loc1", name: "1. Phòng Gương số 3, ngai gỗ sồi, dàn 12 tượng sáp & thi thể" },
        { id: "loc2", name: "2. Vách gương bí mật, xưởng đúc sáp liền kề & tủ điện hành lang" },
        { id: "loc3", name: "3. Phòng thẩm định trang sức của Hương & quầy pha rượu nóng" },
        { id: "loc4", name: "4. Văn phòng quản lý của Nhung & phòng chờ VIP của Tài" },
        { id: "loc5", name: "5. Bàn trưng bày tủ kính vòng Sapphire & đầu đọc thẻ cửa chính" }
      ],
      lock1Title: "Két trưng bày dưới chân ngai gỗ sồi Phòng 3 (Khóa 4 chữ số)",
      lock1Prompt: "Ghép đúng 4 chữ số mật mã nằm rải rác trong hồ sơ các thành viên (tránh nhầm với 12 tượng sáp hay 45 tỷ):"
    };

    if (variant === "A") {
      return {
        ...base,
        code1,
        code2: "2248",
        solution: { suspect: "Lam", method: "AwlBrainstem", motive: "Scapegoat" },
        twistText: "Một bóng đèn sự cố nhấp nháy chiếu chếch lên tấm gương lớn ngay sau lưng ngai gỗ sồi! Kỹ thuật viên nhận ra mép khung đồng của tấm gương số 4 hơi lệch 3 milimet, bên dưới có khe rãnh trượt nối thẳng sang xưởng đúc sáp tối om — và mắc ngay bản lề là một mẩu sáp màu da người vừa mới cứng lại! Cả đội được cộng thêm +1 lượt khám nghiệm.",
        lock1Unlocked: `Mở được két dưới chân ngai (mã ${code1})! Bên trong chiếc vòng cổ Sapphire 45 tỷ vẫn còn nguyên vẹn (chứng minh không phải án cướp!), kèm theo 2 tài liệu chấn động: (1) Thư xác minh của gia tộc Hương thừa nhận cha cô năm xưa thua lỗ do đầu cơ chứ không bị ông Kiệt lừa tráo đồ; (2) Bản hợp đồng gian lận và đơn tố giác ông Kiệt vừa chuẩn bị sẵn nhằm đổ toàn bộ tội làm giả 5 bộ tượng cổ bán cho đại gia nước ngoài lên đầu nghệ nhân <strong>Lâm</strong> để ông ta thoát án tù và sa thải Lâm tay trắng! Dưới đáy két là <strong>máy ghi âm chống trộm khóa 4 số</strong> dán giấy: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Kiệt ngừng tim."</em>`,
        lock2Title: "Máy ghi âm chống trộm dưới đáy két Phòng 3 (HHMM)",
        lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc mất điện bảo tàng (22:45) và kết quả pháp y:",
        lock2Unlocked: "Giải mã bản ghi âm (22:48)! Ba phút sau tiếng sập cầu dao lúc 22:45, giữa không gian tĩnh lặng chỉ còn tiếng mưa vang lên tiếng tấm gương sau ngai trượt êm trên ray dầu, tiếng bước chân mềm tiến sát lưng nạn nhân đang ngồi xem sổ trong ánh đèn đỏ, tiếng ông Kiệt giật mình quay đầu: <em>'Lâm? Cậu chui từ cửa gương ra làm gì...'</em> — lập tức vang lên một tiếng 'khự' cực ngắn nghẹn cứng lúc 22:48, tiếng ly vang rơi vỡ xuống sàn và giọng <strong>Lâm</strong> thì thầm lạnh gáy: <em>'Tám năm tôi nặn tượng cho ông... đêm nay tôi nặn chính ông thành bức tượng hoàn hảo nhất!'</em>",
        fullTruth: "<strong>Lâm (Nghệ nhân đúc tượng sáp)</strong> là hung thủ. Phát hiện ông Kiệt định gài bẫy đổ toàn bộ tội làm giả tượng cổ lên đầu mình rồi đuổi việc tay trắng sau 8 năm cống hiến, Lâm lợi dụng chính lối bảo trì bí mật sau tấm gương số 4 nối thẳng xưởng đúc sáp với Phòng 3 (lối mà ngay cả hệ thống thẻ từ cửa chính cũng không kiểm soát). Lúc 22:45, hắn hẹn rơ-le nhiệt quá tải làm sập tủ điện bảo tàng suốt 6 phút. Đúng <strong>22:48</strong> trong ánh đèn đỏ lờ mờ, Lâm trượt tấm gương bước ra sau ngai gỗ sồi, dùng chính chiếc <strong>dùi thép tạo hình sáp siêu mảnh (1,5mm)</strong> đâm một nhát cực kỳ chính xác vào hõm chẩm sau gáy xuyên thẳng hành tủy khiến ông Kiệt tắt thở tức thì mà gần như không chảy máu ngoài! Xong việc, Lâm chấm một giọt sáp màu da che kín lỗ kim bé xíu sau gáy, sửa tư thế xác ngồi thẳng đứng như tượng sáp rồi trượt cửa gương rút về xưởng lúc 22:50.",
        roles: {
          detective: {
            badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
            title: "Khám nghiệm Phòng Gương & xưởng đúc sáp",
            brief: "Bạn phụ trách kiểm tra vách gương bí mật, xưởng sáp, đầu đọc thẻ và đồ dùng 4 nghi phạm.",
            secret: "Quản lý Nhung bị bắt gặp rời hành lang lúc 22:52 còn Hương mang rượu vang vào lúc 22:18 — hãy kiểm tra xem tấm gương sau ngai gỗ có thực sự kín hay không!",
            clues: {
              loc1: "Trên nền đá hoa ngay sau chân ngai gỗ sồi vương vài vụn sáp dẻo màu da người mới rơi và một vết quét trượt rất mảnh ở mép khung gương số 4! Chiếc ly rượu vang vỡ rơi lệch sang bên trái tay nạn nhân như bị tuột tay bất ngờ trong tích tắc. Khắc chìm mặt dưới tay vịn ngai gỗ sồi: '2 số đầu mật mã két Phòng 3 là 2 số cuối năm khánh thành Bảo tàng Sáp: " + p12 + "' (tránh nhầm 12 tượng hay 45 tỷ).",
              loc2: "Phát hiện chí mạng: Tấm gương số 4 thực chất là một CỬA BẢO TRÌ TRƯỢT NGẦM mở thẳng sang xưởng đúc sáp của Lâm — rãnh ray đồng vừa mới được tra dầu máy trơn bóng không một hạt bụi! Trên bàn dụng cụ xưởng sáp, bộ 10 chiếc dùi thép tạo hình bị thiếu 1 chiếc cỡ siêu mảnh 1,5mm — và bạn tìm thấy nó bị cắm giấu sâu vào lõi một khối sáp đen chưa nung, đầu mũi thép còn hơi ẩm dung dịch sát trùng lau vội!",
              loc3: "Quầy pha rượu vang nóng và hộp dụng cụ thẩm định của Hương hoàn toàn sạch sẽ, không có lọ dung môi hay hóa chất độc hại nào.",
              loc4: "Trong túi áo nhà sưu tầm Tài có lọ thuốc an thần nhưng còn nguyên tem niêm phong chưa khui. Sổ sách trên bàn quản lý Nhung xác nhận cô chỉ sai sót kê khai thuế chứ không hề biển thủ 8 tỷ.",
              loc5: "Nồi nhỏ nấu sáp dẻo trong Phòng 3 thực chất chỉ đang bật giữ ấm từ 21:00 để Lâm sửa vết nứt nhỏ trên bàn tay bức tượng số 7 trước giờ đấu giá."
            }
          },
          forensic: {
            badge: "BÁC SĨ PHÁP Y",
            title: "Giám định tử thi & độc chất học",
            brief: "Bạn phụ trách tìm thương tích ẩn sau lớp sáp, xét nghiệm độc chất rượu và xác định chính xác giờ chết.",
            secret: "CẢNH BÁO PHÁP Y: Lỗ đâm bằng dùi thép đường kính 1,5mm ở hõm chẩm sau gáy hầu như không chảy máu ngoài — nếu chỉ nhìn qua và đổ cho rượu vang độc, cả đội sẽ sập bẫy!",
            clues: {
              loc1: "Phát hiện rợn tóc gáy: Khi cạo sạch một chấm sáp màu da người nhỏ xíu dính bất thường ngay vùng HÕM CHẨM SAU GÁY (sát chân tóc), bạn lộ ra một lỗ đâm tròn siêu nhỏ đường kính 1,5mm! Chọc thăm dò hướng vết thương đi thẳng chếch lên xuyên qua lỗ chẩm vào HÀNH TỦY (trung khu hô hấp và tim mạch) gây tử vong TỨC THÌ trong 3 giây mà gần như không xuất huyết ra ngoài! Dựa vào thân nhiệt, nạn nhân đã chết SAU lúc mất điện bảo tàng (22:45) đúng 3 phút!",
              loc2: "Xét nghiệm nhanh ly rượu vang nóng nấu quế hồi vỡ dưới sàn và dịch dạ dày nạn nhân: 100% là rượu vang đỏ nấu quế hồi sạch, HOÀN TOÀN ÂM TÍNH với Nicotine tinh khiết, thuốc an thần và mọi độc chất uống!",
              loc3: "Đường mũi miệng hoàn toàn thông thoáng, không có sáp bịt đường thở. Dán dưới nắp hộp găng tay y tế tại phòng thẩm định có dòng ghi chú của ông Kiệt: 'Chữ số thứ 3 két Phòng 3 là " + p3 + "'.",
              loc4: "Soi kính lúp mũi chiếc dùi thép 1,5mm tìm thấy trong khối sáp đen ở xưởng của Lâm: kẽ khía sát đầu kim vẫn dính tế bào dịch não tủy và nhóm máu A trùng khớp 100% với ông Kiệt!",
              loc5: "Hai mắt nạn nhân mở trừng trừng không kịp nhắm và tay không hề có vết cào giằng co — đặc trưng điển hình của cú đâm bất ngờ cắt đứt hành tủy từ phía sau."
            }
          },
          profiler: {
            badge: "CÁN BỘ THẨM VẤN",
            title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
            brief: "Bạn phụ trách đối chiếu lời khai trong 6 phút mất điện (22:45–22:51) và bóc tách mâu thuẫn của 4 nghi phạm.",
            secret: "Quản lý Nhung chạy vội từ hành lang Phòng 3 ra lúc 22:52 nhìn cực kỳ đáng ngờ — hãy kiểm tra xem cô ấy thực sự đứng ở đâu trong 6 phút tối đèn!",
            clues: {
              loc1: "Chuyên gia Hương và nhà sưu tầm Tài có chứng cứ ngoại phạm sắt đá: từ 22:30 đến 23:05 cả hai ngồi uống trà tại sảnh chờ VIP trước mặt 2 nhân viên phục vụ và bác bảo vệ chính (khi đèn tắt lúc 22:45, cả hai đều bật đèn điện thoại ngồi yên tại ghế!).",
              loc2: "Quản lý Nhung run rẩy giải thích lý do xuất hiện ở hành lang Phòng 3 lúc 22:52: ngay khi mất điện lúc 22:45, cô đi kiểm tra tủ điện chính cùng cậu bảo vệ ca đêm từ 22:45 đến 22:50; sau đó cô mới chạy lên hành lang Phòng 3 lúc 22:51 gõ cửa hỏi thăm ông Kiệt, thấy bên trong im phăng phắc nên sợ hãi quay ra sảnh báo bảo vệ (cậu bảo vệ xác nhận đúng từng phút!).",
              loc3: "Kẻ duy nhất hoàn toàn biến mất không một nhân chứng trong suốt khung giờ 22:35–22:55 chính là nghệ nhân Lâm! Hắn khai ngồi một mình trong xưởng đúc sáp đóng kín cửa pha màu — nơi chỉ cách lưng ngai gỗ của ông Kiệt đúng một tấm gương trượt!",
              loc4: "Bác bảo vệ già kể ông Kiệt hay nói vui: 'Chữ số cuối mật mã két Phòng 3 là số năm bảo tàng này giành giải kiến trúc mỹ thuật — đúng " + p4 + " năm liên tiếp'. Ngoài ra Nhung tiết lộ lúc 21:45 cô nghe Lâm gầm gừ với ông Kiệt: 'Ông định đẩy tôi đi tù thay chuyện mấy pho tượng giả thì đừng hòng sống yên!'",
              loc5: "Khi bị đối chất với chiếc dùi thép 1,5mm giấu trong khối sáp đen, ánh mắt Lâm lạnh băng đầy ám ảnh: 'Để đúc tượng đẹp tôi học giải phẫu người suốt 10 năm... chỉ cần một mũi dùi đúng hõm chẩm là ông ta ngồi im như tượng mãi mãi!'"
            }
          },
          cyber: {
            badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
            title: "Nhật ký thẻ từ, đồng hồ sức khỏe & camera hành lang",
            brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, log thẻ từ cửa chính và camera sảnh.",
            secret: "Đầu đọc thẻ từ cửa chính Phòng 3 không hề có ai quẹt vào lúc mất điện — kết hợp với nhịp tim ngừng lúc 22:48 sẽ khóa chặt con đường bí mật sau vách gương!",
            clues: {
              loc1: "Đồng hồ thông minh trên tay ông Kiệt ghi nhận nhịp tim bình thường ổn định suốt từ 22:15 đến 22:47, sau đó tụt thẳng về 0 gần như tức thời (trong vòng 4 giây!) vào đúng 22:48 (SAU mốc mất điện bảo tàng 22:45 đúng 3 phút!).",
              loc2: "Nhật ký đầu đọc thẻ từ (có pin lưu điện riêng) khẳng định tuyệt đối: sau khi ông Kiệt quẹt vào lúc 22:15, cửa chính Phòng Gương số 3 KHÔNG HỀ được mở cho tới 23:30 — loại trừ hoàn toàn mọi kẻ không biết lối trượt bí mật từ xưởng sáp!",
              loc3: "Camera sảnh chờ VIP (có hồng ngoại ban đêm) xác nhận Hương và Tài ngồi liên tục tại sảnh từ 22:30 đến 23:05; camera phòng kỹ thuật tầng 1 xác nhận quản lý Nhung đứng cùng cậu bảo vệ kiểm tra tủ điện từ 22:45 đến 22:50!",
              loc4: "Lịch sử tìm kiếm trên điện thoại Lâm cách đây 3 ngày: 'giải phẫu hõm chẩm hành tủy vùng lỗ chẩm' và 'rơ-le quá tải nhiệt tự ngắt sau 30 phút'.",
              loc5: "Ghi chú trong điện thoại ông Kiệt nêu quy tắc két Phòng 3: '2 số cuối năm khánh thành Bảo tàng Sáp + số dán hộp găng tay phòng thẩm định + số năm liên tiếp đạt giải kiến trúc'."
            }
          }
        }
      };
    }

    // NHÁNH B: HƯƠNG (CHUYÊN GIA THẨM ĐỊNH TRANG SỨC) — NICOTINE TINH KHIẾT 99% PHA RƯỢU VANG QUẾ HỒI
    return {
      ...base,
      code1,
      code2: "2235",
      solution: { suspect: "Huong", method: "NicotineWine", motive: "FatherRuin" },
      twistText: "Khi kỹ thuật viên nhặt mảnh vỡ đáy chiếc ly rượu vang nóng nấu quế hồi và chiếu đèn cực tím, một lớp màng dầu hơi ngả vàng nhạt không hòa tan hết ánh lên rõ mồn một kèm mùi hăng cay rất lạ ẩn dưới mùi quế hồi! Đồng thời, trong bồn rửa phòng thẩm định trang sức lộ ra một ống nhỏ giọt thủy tinh vừa rửa vội! Cả đội được cộng thêm +1 lượt khám nghiệm.",
      lock1Unlocked: `Mở được két dưới chân ngai (mã ${code1})! Bên trong chiếc vòng cổ Sapphire 45 tỷ đã bị lấy đi và thay bằng bản sao thủy tinh, kẹp cùng bản hợp đồng giao dịch đen từ 7 năm trước chứng minh chính ông Kiệt đã đánh tráo viên đá quý gia truyền của cha ruột <strong>Hương</strong> bằng hàng giả khiến ông phá sản treo cổ tự tử — chiếc vòng 45 tỷ đem đấu giá đêm nay chính là di vật bị cướp của nhà Hương! Dưới đáy két là <strong>máy ghi âm chống trộm khóa 4 số</strong>: <em>"Mật khẩu = Giờ:Phút (HHMM) chính xác lúc ông Kiệt ngừng tim."</em>`,
      lock2Title: "Máy ghi âm chống trộm dưới đáy két Phòng 3 (HHMM)",
      lock2Prompt: "Suy luận đúng mốc giờ:phút (4 số liền nhau) lúc nạn nhân tử vong từ mốc mất điện bảo tàng (22:45) và kết quả pháp y:",
      lock2Unlocked: "Giải mã bản ghi âm (22:35)! Từ 22:26 vang lên tiếng ông Kiệt nôn khan dữ dội, giọng ông thều thào kinh hãi: <em>'Ly rượu vang quế hồi... sao cay xè tê dại cả lưỡi thế này... tim tôi đập loạn lên rồi... con Hương...'</em> rồi tiếng ly rơi vỡ và thân người gục hẳn trên ngai lúc 22:35! Mười một phút sau (22:46) trong bóng tối mất điện, vang lên tiếng mở cửa nhẹ, tiếng mở két lấy chiếc vòng Sapphire và giọng <strong>Hương</strong> lạnh toát: <em>'Bảy năm trước ông cướp mạng bố tôi bằng viên đá này... giờ tôi lấy lại trả về chỗ cũ!'</em>",
      fullTruth: "<strong>Hương (Chuyên gia thẩm định trang sức)</strong> là hung thủ. Phát hiện chiếc vòng cổ Sapphire 45 tỷ ông Kiệt sắp đem đấu giá chính là bảo vật ông ta từng lừa tráo đẩy cha ruột cô tới chỗ tự tử 7 năm trước, Hương lên kế hoạch trả thù hoàn hảo. Biết ông Kiệt thích uống rượu vang nóng nấu quế hồi (mùi gia vị nồng hắc che giấu hoàn toàn vị cay hăng của Nicotine!), lúc 22:18 Hương tự tay mang vào phòng ly rượu đã nhỏ 15 giọt <strong>dung dịch Nicotine tinh khiết 99%</strong> (liều 120mg — gấp đôi liều chí mạng gây liệt hạch thần kinh và ngừng tim chỉ sau 10–15 phút!). Ông Kiệt uống lúc 22:22 và tử vong trên ngai lúc <strong>22:35</strong> (10 phút TRƯỚC khi mất điện!). Trước đó Hương đã lén sao chép mã thẻ từ dự phòng của Nhung lúc kiểm kê hiện vật; đúng 22:45 cô gạt cầu dao hẹn giờ sập đèn 6 phút, lẻn vào Phòng 3 lấy lại chiếc vòng Sapphire thật của cha, cố tình chấm một giọt sáp ấm lên sau gáy xác chết để đánh lạc hướng sang nghệ nhân Lâm rồi rút ra trước khi đèn sáng!",
      roles: {
        detective: {
          badge: "ĐIỀU TRA VIÊN HIỆN TRƯỜNG",
          title: "Khám nghiệm Phòng Gương & xưởng đúc sáp",
          brief: "Bạn phụ trách kiểm tra vách gương, xưởng sáp, phòng thẩm định và dấu vết tại Phòng 3.",
          secret: "Nghệ nhân Lâm biết lối bí mật sau gương và có giọt sáp dính trên gáy nạn nhân — hãy kiểm tra xem tấm gương số 4 có thực sự bị trượt đêm nay không!",
          clues: {
            loc1: "Phát hiện lật kèo: Tấm gương số 4 nối sang xưởng sáp phủ dày lớp bụi mịn và mạng nhện nguyên vẹn dọc rãnh ray — KHÔNG HỀ có ai trượt cửa gương đêm nay! Giọt sáp dính sau gáy nạn nhân chỉ là sáp nhỏ vội bên ngoài từ nồi sáp đặt sẵn ngay trong phòng! Khắc chìm mặt dưới tay vịn ngai gỗ sồi: '2 số đầu mật mã két Phòng 3 là 2 số cuối năm khánh thành Bảo tàng Sáp: " + p12 + "' (tránh nhầm 12 tượng hay 45 tỷ).",
            loc2: "Toàn bộ bộ 10 chiếc dùi thép tạo hình trong xưởng đúc sáp của Lâm xếp đầy đủ nguyên vẹn, không thiếu một cây nào và không hề có dấu máu hay dịch thể!",
            loc3: "Khám kỹ ngăn tủ khóa riêng trong phòng thẩm định trang sức của Hương: bạn tìm thấy một lọ thủy tinh tối màu nhãn hóa chất phòng thí nghiệm 'Pure Nicotine Solution 99%' (dùng chế thuốc bảo quản/diệt côn trùng gỗ cổ) bị vơi mất hơn 2ml và chiếc ống nhỏ giọt còn ướt! Giấu sâu dưới đáy hộp nhung đựng kính lúp của Hương chính là chiếc vòng cổ Sapphire thật trị giá 45 tỷ!",
            loc4: "Chiếc lọ an thần của Tài còn nguyên tem chưa mở; Nhung chỉ chạy tới hành lang Phòng 3 lúc 22:51 vì thấy tủ điện nhánh trưng bày bị gạt tay chứ không hề vào phòng.",
            loc5: "Dưới gầm ngai gỗ sồi còn rơi lại một chiếc thẻ từ trắng tinh bị nhân bản mã từ thẻ dự phòng của quản lý Nhung!"
          }
        },
        forensic: {
          badge: "BÁC SĨ PHÁP Y",
          title: "Giám định tử thi & độc chất học",
          brief: "Bạn phụ trách phân biệt cú đâm hành tủy, ngộ độc Nicotine hay ngạt sáp và tính chính xác giờ chết.",
          secret: "CẢNH BÁO PHÁP Y: Đừng bị giọt sáp màu da chấm sau gáy đánh lừa — hãy cạo sạch nó ra kiểm tra xem bên dưới có vết đâm hay không, đồng thời xét nghiệm ngay ly rượu vang nóng!",
          clues: {
            loc1: "Kết luận chấn động: Cạo sạch chấm sáp màu da sau gáy ông Kiệt lộ ra vùng da HOÀN TOÀN LÀNH LẶN, KHÔNG HỀ có lỗ đâm dùi thép hay bất kỳ chấn thương sọ cổ nào (chấm sáp chỉ là mồi nhử giả!). Ngược lại, khoang miệng và thực quản trên có dấu hiệu kích ứng bỏng nhẹ, cơ tim xung huyết kiểu loạn nhịp cấp tính và dịch dạ dày lẫn máu dương tính cực mạnh với NICOTINE TINH KHIẾT nồng độ tử thần (120mg — gây liệt thần kinh và ngừng tim chỉ trong 12 phút)! Dựa vào thân nhiệt, nạn nhân đã ngừng tim TRƯỚC lúc mất điện bảo tàng (22:45) đúng 10 phút!",
            loc2: "Xét nghiệm nhanh vệt dầu vàng nhạt bám dưới mảnh vỡ đáy ly rượu vang nóng nấu quế hồi: chứa nồng độ Nicotine lỏng nguyên chất cực cao hòa lẫn hương quế hồi!",
            loc3: "Đường thở hoàn toàn sạch không có sáp bịt hay thuốc an thần. Dán dưới nắp hộp găng tay y tế tại phòng thẩm định có dòng ghi chú của ông Kiệt: 'Chữ số thứ 3 két Phòng 3 là " + p3 + "'.",
            loc4: "Kiểm tra kẽ ngón tay phải của Hương: có vệt ố vàng rất mờ và mùi hăng cay đặc trưng của dung dịch Nicotine đậm đặc dù đã rửa bằng cồn.",
            loc5: "Giọt sáp chấm lên gáy nạn nhân đã đông lạnh trên làn da đang nguội dần, khẳng định được chấm lên SAU khi nạn nhân đã chết ít nhất 10 phút!"
          }
        },
        profiler: {
          badge: "CÁN BỘ THẨM VẤN",
          title: "Thẩm vấn lời khai & đối chiếu ngoại phạm",
          brief: "Bạn phụ trách đối chiếu lời khai từng phút và bóc tách động cơ trả thù 7 năm được che giấu cực kỳ khéo léo.",
          secret: "Lâm vừa cãi nhau lớn chuyện sa thải còn Nhung xuất hiện ở hành lang lúc 22:52 — hãy kiểm chứng thật kỹ xem AI đã mang rượu vào lúc 22:18 và biến mất lúc 22:45!",
          clues: {
            loc1: "Nghệ nhân Lâm có chứng cứ ngoại phạm vững chắc: từ 22:15 đến 23:05 anh ta ngồi tại xưởng đúc sáp cùng 2 cậu học việc phụ chỉnh sửa gấp một pho tượng đặt hàng cho tuần sau (cả 2 học việc xác nhận Lâm không rời khỏi bàn làm việc một phút nào!).",
            loc2: "Nhà sưu tầm Tài ngồi uống rượu chờ đấu giá tại sảnh VIP với 2 vị khách mời khác suốt từ 22:20 đến 23:10; quản lý Nhung đứng kiểm tra tủ điện cùng cậu bảo vệ từ 22:45 đến 22:50 rồi mới chạy qua hành lang Phòng 3!",
            loc3: "Lời khai của chuyên gia Hương lộ rõ 2 điểm chí mạng: thứ nhất, cô nhất quyết tự tay pha và bưng ly rượu vang nấu quế hồi (chứ không để nhân viên phục vụ bưng!) đưa tận tay ông Kiệt lúc 22:18; thứ hai, cô khai lúc mất điện 22:45–22:51 mình đang ngồi trong nhà vệ sinh tầng 1, nhưng cô lao công trực nhà vệ sinh khẳng định suốt khung 22:40–22:55 nhà vệ sinh hoàn toàn trống không!",
            loc4: "Bác bảo vệ già kể ông Kiệt hay nói vui: 'Chữ số cuối mật mã két Phòng 3 là số năm bảo tàng này giành giải kiến trúc mỹ thuật — đúng " + p4 + " năm liên tiếp'. Ngoài ra quản lý Nhung nhớ rõ hồi chiều Hương từng mượn thẻ từ dự phòng của cô 5 phút để vào đo kích thước tủ kính Phòng 3!",
            loc5: "Khi bị đối chất với chiếc vòng Sapphire thật giấu dưới đáy hộp kính lúp, đôi mắt Hương ánh lên vẻ thanh thản rợn người: 'Bảy năm trước ông ta dùng một viên đá giả giết chết bố tôi. Đêm nay tôi trả lại cho ông ta đúng một viên đá giả trên ngai vàng của mình!'"
          }
        },
        cyber: {
          badge: "KỸ THUẬT VIÊN PHÁP CHỨNG SỐ",
          title: "Nhật ký thẻ từ, đồng hồ sức khỏe & camera hành lang",
          brief: "Bạn phụ trách đọc đồng hồ thông minh nạn nhân, nhật ký thẻ từ và camera hồng ngoại.",
          secret: "Đầu đọc thẻ từ cửa chính Phòng 3 ghi nhận một lượt quẹt bằng
