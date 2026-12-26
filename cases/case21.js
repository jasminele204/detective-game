/* FORMAT V1 | CASE 21 | Bốn chân tướng ngẫu nhiên, không hiển thị nhánh cho người chơi. */
window.CASE_BANK = window.CASE_BANK || {};
window.CASE_BANK["case21"] = {
  id: "case21", order: 21, noLocks: true, formatVersion: "v1",
  variants: ["A","B","C","D"], menuTitle: "Vụ 21: Suất Diễn Không Có Khán Giả",
  build: function(variant) {
    const base = {
  "noLocks": true,
  "tag": "HỒ SƠ #21 • NHÀ HÁT SAU CÁNH GÀ",
  "title": "SUẤT DIỄN KHÔNG CÓ KHÁN GIẢ",
  "intro": "22:06, đèn nhà hát Lạc Thanh sáng trở lại sau mười phút mất điện. Đạo diễn Vũ Duy nằm bất động ở lối đi sau sân khấu. Cổ áo ướt, một bên thái dương rớm máu. Trên sàn có vệt bánh xe đẩy, một chiếc giày nằm dưới rèm. Cửa ra phố đã khóa từ 21:30. Bốn người ở lại đều nói mình nghe tiếng kéo lê trong bóng tối. Không ai nhận đã tới gần ông Duy.",
  "timeline": [
    "20:40 — Vũ Duy gọi Mai, Khoa, Nhi và Tùng tới nhà hát để xem lại bản ghi buổi diễn cũ.",
    "21:10 — Cả bốn biết ông Duy sẽ ký hồ sơ chuyển giao nhà hát vào sáng hôm sau.",
    "21:30 — Tùng khóa cửa ngoài theo yêu cầu của ông Duy. Lối thoát hiểm bên hông vẫn mở được từ trong.",
    "21:46 — Ông Duy đi từ phòng làm việc ra phía sau sân khấu.",
    "21:51–22:01 — Điện khu sân khấu mất. Có tiếng vật nặng đổ, nhưng không ai thống nhất được thời điểm.",
    "22:06 — Đèn sáng. Mọi người tìm thấy ông Duy. Xe cứu thương tới lúc 22:24."
  ],
  "suspects": [
    {
      "id": "Mai",
      "name": "Mai (Phụ trách kỹ thuật)",
      "desc": "Phụ trách hệ thống đèn. Bị quy trách nhiệm vụ tai nạn sân khấu năm trước. Có chìa khóa phòng điều khiển."
    },
    {
      "id": "Khoa",
      "name": "Khoa (Nhà đầu tư)",
      "desc": "Đang tranh chấp tiền sửa nhà hát. Mang theo túi hồ sơ nặng, có mặt trước giờ mất điện."
    },
    {
      "id": "Nhi",
      "name": "Nhi (Diễn viên)",
      "desc": "Từng bị ông Duy giữ hợp đồng. Biết đường đi sau rèm và nói đã thay trang phục trong bóng tối."
    },
    {
      "id": "Tung",
      "name": "Tùng (Bảo vệ)",
      "desc": "Giữ chìa khóa cửa ngoài, biết các lối phụ. Từng bị trừ lương vì mất một cuộn băng ghi hình."
    }
  ],
  "methods": [
    {
      "id": "Blunt",
      "label": "Bị đánh bằng vật cứng ở lối hậu trường"
    },
    {
      "id": "Electric",
      "label": "Bị điện giật trong khu vực thiết bị sân khấu"
    },
    {
      "id": "Fall",
      "label": "Ngã từ bậc cao ở cánh gà sau khi bị xô đẩy"
    }
  ],
  "motives": [
    {
      "id": "Money",
      "label": "Ngăn hồ sơ tài chính bất lợi được ký gửi"
    },
    {
      "id": "Coverup",
      "label": "Che giấu sai phạm trong vụ tai nạn cũ"
    },
    {
      "id": "Contract",
      "label": "Ngăn hợp đồng và đoạn ghi hình bị công bố"
    },
    {
      "id": "Revenge",
      "label": "Trả thù vì bị đổ lỗi và mất việc"
    }
  ],
  "locations": [
    {
      "id": "loc1",
      "name": "1. Lối đi sau sân khấu và thi thể"
    },
    {
      "id": "loc2",
      "name": "2. Cánh gà, rèm và cầu thang kỹ thuật"
    },
    {
      "id": "loc3",
      "name": "3. Phòng điều khiển ánh sáng"
    },
    {
      "id": "loc4",
      "name": "4. Sảnh, cửa phụ và phòng bảo vệ"
    },
    {
      "id": "loc5",
      "name": "5. Phòng làm việc và kho băng cũ"
    }
  ]
};
    const clues = {
  "detective": [
    "Bên cạnh nạn nhân có vệt bánh xe đẩy cắt ngang vệt nước. Một chiếc giày nằm dưới rèm. Máu ở thái dương ít hơn tưởng tượng; nền gỗ có vết trượt cũ.",
    "Rèm cánh trái bị giật khỏi một móc. Bậc thang phía sau có vết sơn bong; mép một thùng đạo cụ mới bị sứt. Không rõ vết nào có từ trước.",
    "Bàn điều khiển có ly trà nguội và một tờ sơ đồ đèn bị gấp. Ngăn kéo mở, thiếu một cuộn băng dính đánh dấu dây.",
    "Khóa cửa chính không bị cạy. Thảm sảnh ướt ở hai chỗ, dù trời đã tạnh trước 21:30. Sổ trực có một dòng bị gạch.",
    "Tủ hồ sơ bị mở, ba tập giấy nằm lệch. Một phong bì rách ghi tên Khoa; phía sau tủ có hộp băng cũ chưa dán nhãn."
  ],
  "forensic": [
    "Vết ở thái dương có thể do va chạm khi ngã hoặc vật cứng. Trên cổ áo có nước và bụi vải. Chưa xác định được chấn thương nào xảy ra trước.",
    "Trên tay vịn cầu thang có vết lau mới, nhưng còn bụi ở mép dưới. Sợi vải đỏ dính cạnh thùng đạo cụ; cả đội từng dùng loại vải này.",
    "Ổ cắm cạnh bàn đèn có dấu nóng cũ. Găng tay bảo hộ để trên ghế bị ẩm; chưa rõ có ai dùng tối nay. Không thấy dấu cháy rõ trên áo nạn nhân.",
    "Giày bảo vệ có bùn khô. Giày của Nhi có bụi sân khấu; Mai và Khoa cũng đi qua cánh gà trước giờ mất điện.",
    "Có dấu mực xanh trên một góc hồ sơ, cùng loại mực dùng trong phòng làm việc. Trên tay ba người có vệt mực hoặc bụi giấy."
  ],
  "profiler": [
    "Mai nói nghe tiếng kim loại rơi khi đang tìm đèn pin. Khoa nói đó là tiếng thùng đổ. Nhi chỉ nhớ một tiếng kêu ngắn. Tùng bảo không nghe gì vì ở sảnh.",
    "Nhi thừa nhận từng đứng sau rèm để nghe ông Duy nói chuyện. Cô nói rời đi trước 21:50; không ai xác nhận được phút chính xác.",
    "Mai nói đã vào phòng điều khiển từ 21:45. Cô không nhớ có ai mượn chìa khóa phụ. Khoa nói nhìn thấy đèn báo sáng ngay trước lúc điện tắt.",
    "Tùng nói không rời sảnh. Khoa lại nhớ có người mặc áo tối đi ngang cửa phụ. Đèn hành lang lúc đó nhấp nháy.",
    "Khoa lo khoản tiền sửa chữa; Mai sợ bị đổ lỗi; Nhi muốn lấy lại hợp đồng; Tùng muốn xóa hồ sơ kỷ luật. Cả bốn đều đề nghị ông Duy hoãn ký giấy."
  ],
  "cyber": [
    "Đồng hồ nạn nhân ngừng ghi nhịp lúc 21:59, nhưng mất kết nối từ 21:53. Không có dữ liệu cho biết ông đứng ở đâu khi ngã.",
    "Máy ghi âm hậu trường có tiếng bánh xe lúc 21:48 và một tiếng va mạnh gần 21:56. Âm thanh bị rè; không xác định được nguồn.",
    "Nhật ký bảng điện ghi một lần ngắt lúc 21:51 và khôi phục lúc 22:01. Hệ thống không lưu tên người thao tác.",
    "Camera sảnh mất hình từ 21:49 đến 22:03. Trước đó thấy hai người đi qua, nhưng áo khoác và góc quay che mặt.",
    "Máy tính phòng làm việc mở ba tập hồ sơ trong khoảng 21:20–21:43. Tệp ghi hình cũ được sao chép vào thiết bị không rõ chủ lúc 21:38."
  ]
};
    const variants = {
  "A": {
    "suspect": "Khoa",
    "method": "Blunt",
    "motive": "Money",
    "truth": "Khoa gặp ông Duy ở hậu trường để giành lại bản quyết toán. Khi cãi nhau, anh đánh ông bằng một vật đạo cụ cứng. Ông Duy ngã cạnh xe đẩy; Khoa đẩy thùng sang bên và quay về sảnh. Hồ sơ tài chính là điều anh muốn ngăn ký.",
    "overrides": {
      "detective": {
        "0": "Vệt bánh xe đẩy đè lên một vết giày lớn, nhưng không đủ nét để nhận diện. Trên cạnh thùng có vết tróc sơn mới và sợi vải đen; áo khoác của nhiều người đều màu tối.",
        "4": "Phong bì tên Khoa bị rách ở mép. Bản quyết toán trong ngăn kéo có hai trang thay thế, nhưng không biết ai đưa vào."
      },
      "forensic": {
        "0": "Vết thái dương hợp với va chạm mạnh bởi vật có cạnh tù; cũng có thể do ngã vào thùng. Không có dấu điện rõ trên cơ thể.",
        "1": "Cạnh thùng đạo cụ có vệt sẫm rất mỏng. Chưa đủ để kết luận đó là máu; thùng từng được chuyển qua nhiều phòng."
      },
      "profiler": {
        "0": "Khoa nói nghe tiếng thùng đổ khi đứng ở sảnh. Tùng nhớ thấy Khoa đi về từ hành lang nhưng không chắc trước hay sau lúc mất điện.",
        "4": "Khoa thừa nhận đã thay hai trang quyết toán vì số liệu sai. Anh nói ông Duy biết việc đó; không có chữ ký xác nhận."
      },
      "cyber": {
        "1": "Máy ghi âm có tiếng bánh xe và hai giọng tranh cãi nhỏ trước tiếng va mạnh. Tạp âm che mất lời; không nhận ra người nói.",
        "3": "Camera sảnh ghi một bóng người trở lại lúc 22:02. Người đó xách vật hình chữ nhật, nhưng hình quá tối để xác định."
      }
    }
  },
  "B": {
    "suspect": "Mai",
    "method": "Electric",
    "motive": "Coverup",
    "truth": "Mai tìm gặp ông Duy tại khu thiết bị để ngăn ông công bố báo cáo tai nạn. Trong lúc tranh cãi, ông chạm vào thiết bị đang có lỗi điện và bị giật. Mai biết sự cố nhưng không gọi cứu ngay; cô che giấu phần kiểm tra mà mình đã bỏ qua. Cú ngã sau đó gây vết thương ở đầu.",
    "overrides": {
      "detective": {
        "0": "Một đoạn dây nối nằm dưới bánh xe đẩy, không rõ bị kéo ra trước hay sau khi mọi người chạy tới. Nạn nhân ngã gần rìa khu thiết bị.",
        "2": "Tờ sơ đồ đèn bị gấp ở vị trí đánh dấu khu hậu trường. Một ghi chú bằng bút chì đã bị tẩy gần hết."
      },
      "forensic": {
        "0": "Trên bàn tay nạn nhân có một vùng tổn thương nhỏ khó nhận biết. Vết ở đầu có thể do cú ngã sau đó; cần xem cùng dấu vết thiết bị.",
        "2": "Thiết bị ở cánh gà có dấu lỗi điện gần đây. Không xác định được thời điểm chỉ từ vết nóng; găng bảo hộ bị ẩm không có tên người dùng."
      },
      "profiler": {
        "0": "Mai nói ông Duy tự vào khu thiết bị, còn cô đứng cách vài bước. Nhi nghe một tiếng gọi tên Mai nhưng không rõ từ phía nào.",
        "2": "Mai từng báo hệ thống điện không ổn định. Bản báo cáo cũ lại ghi đã sửa xong; người ký nghiệm thu là ông Duy."
      },
      "cyber": {
        "2": "Nhật ký điện ghi sự cố ở nhánh hậu trường trước lần mất điện toàn khu. Thời gian hệ thống lệch vài phút so với camera.",
        "4": "Báo cáo tai nạn năm trước được mở lúc 21:36 trên máy dùng chung. Không có tài khoản cá nhân đăng nhập."
      }
    }
  },
  "C": {
    "suspect": "Nhi",
    "method": "Fall",
    "motive": "Contract",
    "truth": "Nhi chặn ông Duy ở cầu thang cánh gà để đòi lại hợp đồng và bản ghi hình. Hai người giằng co; ông mất thăng bằng ngã xuống bậc thấp. Nhi kéo tấm rèm che lối đi rồi bỏ chạy. Vết thương ở đầu và vị trí đồ đạc khiến cái chết trông như xảy ra bên xe đẩy.",
    "overrides": {
      "detective": {
        "0": "Chiếc giày dưới rèm có vết xước ở mũi; không có dấu xác định ai đã đi nó lúc mất điện. Vệt kéo rèm dẫn về phía bậc thang.",
        "1": "Tay vịn cầu thang có vết cọ mới. Một móc rèm gãy nằm dưới bậc thứ hai; nền ở đó có vết trượt khó thấy."
      },
      "forensic": {
        "0": "Vết thương ở đầu phù hợp với va vào cạnh bậc gỗ; không thể loại trừ một cú đánh bằng vật cứng chỉ từ hình dạng.",
        "1": "Sợi vải đỏ trên móc rèm giống vải trang phục trong kho. Nhi từng mặc màu đỏ, nhưng Mai cũng đã chuyển các bộ đồ này."
      },
      "profiler": {
        "1": "Nhi nói thay trang phục trước khi điện tắt. Mai nhớ thấy cô còn ở cánh gà sau đó, nhưng đồng hồ của Mai chạy chậm.",
        "4": "Nhi muốn lấy lại bản ghi hình cũ. Cô thừa nhận đã giấu một chiếc chìa khóa tủ băng nhưng nói chưa mở tủ."
      },
      "cyber": {
        "1": "Âm thanh có hai tiếng bước nhanh gần cầu thang trước tiếng va mạnh. Không có hình ảnh để biết ai bước trước.",
        "4": "Thiết bị sao chép tệp lúc 21:38 có tên giống một mẫu USB của đoàn diễn. Loại này được phát cho nhiều người."
      }
    }
  },
  "D": {
    "suspect": "Tung",
    "method": "Blunt",
    "motive": "Revenge",
    "truth": "Tùng gặp ông Duy ở hành lang hậu trường để yêu cầu sửa hồ sơ kỷ luật. Khi bị từ chối, anh đánh ông bằng vật cứng lấy từ khu đạo cụ. Tùng lợi dụng lúc mất điện để quay về sảnh và ghi lại giờ tuần tra sai. Anh muốn trả đũa việc bị đổ lỗi vụ mất băng.",
    "overrides": {
      "detective": {
        "0": "Trên nền gần nạn nhân có vệt bụi giày đế thô và một dấu kéo vật cứng. Nhiều người từng mang giày lao động trong buổi dọn sân khấu.",
        "3": "Sổ trực có dòng 21:55 viết đè lên chữ cũ. Mực còn mới nhưng cùng loại bút đặt tại quầy bảo vệ."
      },
      "forensic": {
        "0": "Vết thương ở đầu hợp với vật cứng cạnh tròn, cũng có thể do đập vào khung xe. Dấu vết trên tay không xác định được người gây ra.",
        "3": "Trên cổ tay áo bảo vệ có bụi gỗ giống bụi ở hậu trường; cả sảnh và kho đạo cụ đều vừa được sửa."
      },
      "profiler": {
        "3": "Tùng khẳng định đứng ở sảnh suốt lúc mất điện. Mai nhớ nghe tiếng chùm chìa khóa phía cánh gà, nhưng mọi người đều dùng chìa dự phòng.",
        "4": "Tùng nói mất cuộn băng là lỗi của người khác. Ông Duy từ chối sửa biên bản, khiến anh có nguy cơ mất việc."
      },
      "cyber": {
        "3": "Camera trước khi mất hình ghi bóng áo bảo vệ đi về phía hậu trường lúc 21:48. Hình không thấy mặt, áo khoác bảo vệ có treo ở sảnh.",
        "4": "Sổ tuần tra điện tử được nhập lại lúc 22:11. Dữ liệu không cho biết ai cầm máy lúc sửa."
      }
    }
  }
};
    const v = variants[variant] || variants.A;
    const roles = {};
    const meta = {
  "detective": [
    "ĐIỀU TRA HIỆN TRƯỜNG",
    "Vết tích sau rèm",
    "Đối chiếu vị trí vật chứng; đồ vật có thể đã bị di chuyển.",
    "Đừng mặc định nơi tìm thấy thi thể là nơi xảy ra mọi chuyện."
  ],
  "forensic": [
    "PHÁP Y",
    "Dấu vết trên cơ thể",
    "Phân biệt thương tích trước và sau cú ngã.",
    "Một vết thương không tự nói được ai gây ra."
  ],
  "profiler": [
    "THẨM VẤN",
    "Những lời khai lệch nhau",
    "So sánh lời nói với thời gian, nhưng đừng xem mọi lời nói dối là giết người.",
    "Cả bốn đều có chuyện riêng cần giấu."
  ],
  "cyber": [
    "PHÁP CHỨNG SỐ",
    "Nhật ký đứt đoạn",
    "Đọc dữ liệu thiết bị và những khoảng trống.",
    "Thời gian của hai thiết bị có thể lệch nhau vài phút."
  ]
};
    for (const key of ["detective","forensic","profiler","cyber"]) {
      const [badge,title,brief,secret] = meta[key];
      const texts = clues[key].slice();
      for (const [n,text] of Object.entries(v.overrides[key] || {})) texts[Number(n)] = text;
      roles[key] = {badge,title,brief,secret,clues:Object.fromEntries(texts.map((text,i)=>["loc"+(i+1),text]))};
    }
    return {...base, roles, solution:{suspect:v.suspect,method:v.method,motive:v.motive},
      fullTruth:v.truth, deductionSteps:[
        "Xác định vị trí nạn nhân bị thương từ vết tích, không chỉ nơi tìm thấy thi thể.",
        "Đối chiếu thời điểm mất điện với lời khai; nhật ký thiết bị có khoảng trống.",
        "Phân biệt dấu vết do công việc thường ngày với dấu vết liên quan vụ việc.",
        "Đặt động cơ của cả bốn người cạnh các hành động được xác nhận.",
        "Chỉ kết luận khi thủ pháp, cơ hội và lý do khớp cùng một người."
      ]};
  }
};
