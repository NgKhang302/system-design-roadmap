// ============================================================================
// THƯ VIỆN 17 CẤU TRÚC GỐC (7 SƠ ĐỒ KHỚP 1-1 ĐỦ 7 TAB + 10 KỸ THUẬT THỰC CHIẾN · v40)
// Đồng bộ 100% với Draw.io v39b & master-12tabs.js v40
// ============================================================================

window.SD_7_DIAGRAMS_GUIDE = {
  "universalRules": [
    "1 sơ đồ chỉ trả lời đúng 1 câu hỏi duy nhất",
    "Luôn có tiêu đề rõ ràng & cùng 1 bộ font cỡ 12–14",
    "Hạn chế tối đa các đường dây cắt chéo nhau",
    "1 thành phần chỉ dùng đúng 1 tên duy nhất xuyên suốt cả 7 sơ đồ"
  ],
  "finalCrossCheck": [
    "Tên trạng thái trên State Diagram (Tab 04) khớp 100% từng chữ với cột status trong ERD (Tab 05)",
    "Mọi thành phần xuất hiện trong Sequence (Tab 06) đều có mặt đúng tên trong Architecture (Tab 07)",
    "Mọi luồng lỗi/ngoại lệ khớp xuyên suốt giữa Use Case ↔ User Flow ↔ Flowchart ↔ State ↔ Sequence"
  ],
  "items": [
    {
      "num": "01",
      "structId": "sd_story",
      "pageId": "p06_story",
      "tabCode": "Tab 01",
      "name": "Use Case Diagram (+ Khóa MVP)",
      "question": "Ai làm được gì trong hệ thống?",
      "purpose": "Chốt rõ các nhóm người dùng/hệ thống phụ (Actors), mục tiêu họ làm được (Động từ + Danh từ) và kéo vạch đỏ RELEASE CUT khóa phạm vi 12 Task MVP để không bị ôm đồm phình dự án.",
      "layout": "Khung hệ thống ở giữa (tên App trên đỉnh, vạch đỏ cắt MVP vs GĐ 2–4); Actor người dùng bên trái, Hệ thống phụ bên phải; các hình bầu dục Use Case nằm trong khung.",
      "howToDraw": "Tên dạng 'Động từ + Danh từ'; Actor nối Use Case bằng nét liền; «include» (nét đứt: chính → phần bắt buộc); «extend» (nét đứt: phần mở rộng → chính).",
      "pitfall": "Vẽ nhầm từng nút bấm UI thành Use Case, nối 2 Actor với nhau, hoặc không kẻ đường khóa MVP."
    },
    {
      "num": "02",
      "structId": "sd_userflow",
      "pageId": "p01_userflow",
      "tabCode": "Tab 02",
      "name": "User Flow & Wireframe",
      "question": "Người dùng đi qua những màn hình nào?",
      "purpose": "Chốt trình tự chuyển màn hình khi bấm nút, đường ← Quay lại và toàn bộ màn phụ/nhánh lỗi trước khi code giao diện để không bị màn hình cụt đường hay sót trạng thái mất mạng/mất quyền.",
      "layout": "Các khung màn hình đánh số 01 → 05 xếp từ Trái sang Phải theo thao tác; toàn bộ nhánh lỗi và trạng thái phụ đặt gọn ở hàng bên dưới.",
      "howToDraw": "Phối màu theo đúng ngữ nghĩa luồng (Xanh = Luồng chính/Đích · Đỏ = Đang thu/Lỗi quyền · Cam = Điều kiện/Offline · Tím đứt = Khóa ngoài MVP); mũi tên bắt nguồn từ đúng nút bấm; đủ Đang tải, Trống, Lỗi, Từ chối quyền, Gián đoạn & ← Quay lại.",
      "pitfall": "Tô màu trang trí lòe loẹt không mang ý nghĩa trạng thái, chỉ vẽ luồng thành công hoặc màn hình không có lối quay lại."
    },
    {
      "num": "03",
      "structId": "sd_flow",
      "pageId": "p07_flow",
      "tabCode": "Tab 03",
      "name": "Flowchart (3A) / Activity (3B)",
      "question": "Thuật toán rẽ nhánh chạy sao?",
      "purpose": "Chỉ lôi ra vẽ cho tính năng phức tạp (>3 câu 'Nếu... thì...') để khóa kín mọi nhánh Có/Không, triệt tiêu ngõ cụt và vòng lặp vô tận trước khi viết if/else trong code.",
      "layout": "Chảy nhất quán từ Trên xuống Dưới (nhánh chính bên trái, nhánh lỗi tách bên phải); dùng Swimlane (3B Activity) khi có nhiều bên cùng xử lý.",
      "howToDraw": "Viên thuốc ⬭ (Đầu/Cuối), Chữ nhật ▭ (Xử lý), Bình hành ▱ (Vào/Ra I/O), Hình thoi ◇ (Điều kiện đủ nhánh Có / Không); vòng lặp thử lại phải có chốt thoát.",
      "pitfall": "Bỏ lửng nhánh Không, lặp vô tận không giới hạn số lần, hoặc dùng nhầm thanh Join (chờ song song) để gộp 2 nhánh If/Else."
    },
    {
      "num": "04",
      "structId": "sd_state",
      "pageId": "p04_state",
      "tabCode": "Tab 04",
      "name": "State Diagram (FSM)",
      "question": "Một đối tượng đổi trạng thái ra sao?",
      "purpose": "Khóa chặt vòng đời của đúng 1 đối tượng sống còn (recordings.status) để cấm nhảy cóc trạng thái, chống bấm đúp chạy trùng job AI và gắn cửa thoát hiểm khi máy GPU sập nguồn.",
      "layout": "Chỉ chọn 1 đối tượng; vòng đời chính xếp Trái → Phải (● → các trạng thái → ◉); trạng thái lỗi (failed) đặt phía dưới kèm vòng quay lại Thử lại.",
      "howToDraw": "Chấm đen ● (chỉ có mũi tên ra) → Khối bo góc tên ENUM → Chấm có viền ◉ (chỉ có mũi tên vào); trên mũi tên ghi chuẩn: sự kiện [điều kiện] / hành động.",
      "pitfall": "Đặt tên hành động ('Bấm lưu') làm trạng thái, trạng thái kẹt không có lối thoát, hoặc tên lệch với ENUM trong SQL."
    },
    {
      "num": "05",
      "structId": "sd_erd",
      "pageId": "p02_db_5c",
      "tabCode": "Tab 05",
      "name": "ERD / Database Schema",
      "question": "Lưu dữ liệu gì, liên hệ với nhau ra sao?",
      "purpose": "Chốt bảng, cột, kiểu dữ liệu, PK/FK và 3 luật xóa (CASCADE / SET NULL / RESTRICT) trước khi gõ SQL để dữ liệu không trùng rác, không bay mất hóa đơn tiền khi xóa user.",
      "layout": "Các bảng trung tâm (users, subjects, recordings) ở trục giữa, các bảng chi tiết tỏa ra 6 Cụm xung quanh sao cho hạn chế tối đa dây cắt chéo nhau.",
      "howToDraw": "Tên bảng tiếng Anh, số nhiều, snake_case; ghi rõ PK, FK, kiểu & ràng buộc; nối bằng chân chim (||, o|, |<, o<); FK luôn đặt ở phía 'nhiều'; N–N tách bảng trung gian.",
      "pitfall": "Nhồi danh sách ID ngăn cách dấu phẩy vào 1 ô, thiếu Index cho cột FK, hoặc gắn CASCADE vào bảng hóa đơn tiền."
    },
    {
      "num": "06",
      "structId": "sd_seq",
      "pageId": "p03a_seq_up",
      "tabCode": "Tab 06",
      "name": "Sequence Diagram",
      "question": "Các thành phần gọi nhau theo thứ tự nào?",
      "purpose": "Khóa thứ tự trước–sau theo trục thời gian giữa App – Backend – DB/MinIO – Queue – Worker – Đối tác ngoài (chống lỗi đẩy Queue trước khi cất xong file!) và chốt hợp đồng API.",
      "layout": "Các thành phần xếp ngang trên đỉnh theo thứ tự gọi, mỗi khối thả đường đời nét đứt dọc xuống; thời gian chảy tuyệt đối từ Trên xuống Dưới.",
      "howToDraw": "Gọi đồng bộ: nét liền đầu đặc (──▶). Bất đồng bộ: nét liền đầu hở (──>). Trả về: nét đứt (- ->). Dùng khung alt (rẽ nhánh lỗi) và opt/loop (tùy chọn/hỏi lặp).",
      "pitfall": "Vẽ Frontend gọi thẳng DB bỏ qua Backend, vẽ Queue tự đẩy/xử lý job thay vì Worker kéo BRPOP, hoặc bắt HTTP chờ AI 8 phút."
    },
    {
      "num": "07",
      "structId": "sd_c4",
      "pageId": "p01_arch",
      "tabCode": "Tab 07",
      "name": "System Architecture (7A) + AI Pipeline (7B)",
      "question": "Hệ thống gồm những khối nào & dữ liệu AI biến đổi ra sao?",
      "purpose": "Cho thấy toàn cảnh hệ thống chạy trên mấy máy, vùng mạng nào mở/khóa, nối bằng giao thức gì để triển khai VPS/Docker/VPN; đồng thời tách rõ 4 trạm AI kèm giới hạn & Checkpoint.",
      "layout": "7A (trên): Trái → Phải (Client → Proxy/API → Queue → Worker → Lưu trữ & Đối tác ngoài). 7B (dưới): Dây chuyền Input → Trạm 1..4 → Output.",
      "howToDraw": "7A dùng Khung nét đứt phân vùng mạng, Chữ nhật (Service), Hình trụ (DB/Storage), Ống (Queue), ghi giao thức trên mũi tên, cấm vẽ biến/if-else. 7B ghi rõ Input, Model [Giới hạn], Output & Checkpoint.",
      "pitfall": "Nhồi if/else hoặc tên hàm vào sơ đồ kiến trúc, mũi tên không ghi giao thức, quên giới hạn file/token hoặc không lưu kết quả trung gian AI."
    }
  ]
};

window.SD_LEARNING_ROADMAP = [
  {
    "id": "st1",
    "code": "NHÓM 1",
    "time": "~45 phút",
    "title": "Chốt Ý Tưởng (Tab 01) & Luồng Màn Hình (Tab 02)",
    "gate": "Nêu rõ 2 Actor trái + 3 Hệ thống phụ phải + 9 Use Case MVP trên vạch đỏ RELEASE CUT (Tab 01) và 5 màn hình phối màu ngữ nghĩa đủ ← Quay lại + nhánh từ chối quyền/gián đoạn/mất 4G (Tab 02).",
    "steps": [
      {
        "type": "struct",
        "id": "sd_story",
        "fromTab": "p06_story",
        "label": "Sơ đồ 01 · Use Case & Khóa MVP"
      },
      {
        "type": "tab",
        "id": "p06_story",
        "label": "Tab 01 · Use Case (Ai Làm Gì)"
      },
      {
        "type": "struct",
        "id": "sd_userflow",
        "fromTab": "p01_userflow",
        "label": "Sơ đồ 02 · User Flow & Wireframe"
      },
      {
        "type": "struct",
        "id": "tech_mobile_off",
        "fromTab": "p01_userflow",
        "label": "Mobile Offline SQLite & Foreground"
      },
      {
        "type": "tab",
        "id": "p01_userflow",
        "label": "Tab 02 · User Flow (5 Màn & Nhánh Lỗi)"
      }
    ]
  },
  {
    "id": "st2",
    "code": "NHÓM 2",
    "time": "~1.5 giờ",
    "title": "Chốt Logic Nghiệp Vụ (Tab 03) & Trạng Thái (Tab 04)",
    "gate": "Giải thích mẹo lọc Flowchart (>3 IF/ELSE), 4 hình khối ISO 5807 (có ▱ I/O), 4 Luồng Tab 03 (có Checkpoint 24h) và State Diagram 1 đối tượng recordings.status (● → 5 ENUM → ◉) ở Tab 04.",
    "steps": [
      {
        "type": "struct",
        "id": "sd_flow",
        "fromTab": "p07_flow",
        "label": "Sơ đồ Flowchart (Mẹo >3 IF/ELSE)"
      },
      {
        "type": "struct",
        "id": "tech_ai_rag",
        "fromTab": "p07_flow",
        "label": "AI 8GB VRAM (Subprocess) & RAG"
      },
      {
        "type": "tab",
        "id": "p07_flow",
        "label": "Tab 03 · Flowchart (4 Luồng)"
      },
      {
        "type": "struct",
        "id": "sd_state",
        "fromTab": "p04_state",
        "label": "Sơ đồ State Machine (◉ Final)"
      },
      {
        "type": "tab",
        "id": "p04_state",
        "label": "Tab 04 · State Machine (5 Trạng Thái)"
      }
    ]
  },
  {
    "id": "st3",
    "code": "NHÓM 3A",
    "time": "~1.5 giờ",
    "title": "Chốt Dữ Liệu ERD (Tab 05) & Luồng API Sequence (Tab 06)",
    "gate": "Đọc thông 1 bản ERD 19 Bảng · 27 FK SQL (24 cạnh Crow's Foot + 3 FK phụ) + Index kép (Tab 05) và 6 Lifeline Sequence Upload 202/opt/AI + Auth/Webhook (Tab 06).",
    "steps": [
      {
        "type": "struct",
        "id": "sd_erd",
        "fromTab": "p02_db_5c",
        "label": "Sơ đồ ERD · Crow's Foot & 3NF"
      },
      {
        "type": "struct",
        "id": "tech_db_btree",
        "fromTab": "p02_db_5c",
        "label": "B-Tree Index, ACID & Row Lock"
      },
      {
        "type": "tab",
        "id": "p02_db_5c",
        "label": "Tab 05 · ERD 19 Bảng (Crow's Foot)"
      },
      {
        "type": "struct",
        "id": "sd_seq",
        "fromTab": "p03a_seq_up",
        "label": "Sơ đồ Sequence (Liền vs Đứt · ALT)"
      },
      {
        "type": "struct",
        "id": "tech_queue",
        "fromTab": "p03a_seq_up",
        "label": "Redis Queue (AOF) & Push FCM"
      },
      {
        "type": "struct",
        "id": "tech_obj_range",
        "fromTab": "p03a_seq_up",
        "label": "MinIO S3 · Presigned URL · Range 206"
      },
      {
        "type": "struct",
        "id": "tech_auth_sec",
        "fromTab": "p03a_seq_up",
        "label": "Argon2id · JWT · IDOR & HMAC"
      },
      {
        "type": "tab",
        "id": "p03a_seq_up",
        "label": "Tab 06 · Sequence (Upload & Auth)"
      }
    ]
  },
  {
    "id": "st4",
    "code": "NHÓM 3B",
    "time": "~1.5 giờ",
    "title": "Chốt Kiến Trúc Tổng Thể 7A + AI Pipeline 7B & Hạ Tầng VPS/VPN (Tab 07)",
    "gate": "Vẽ nháp 7A (3 Vùng · 3 Hình trụ MinIO/Postgres/Qdrant · Ống Redis), tách luồng nóng API vs luồng tĩnh Range 206, nắm dải 7B (4 Trạm AI + Checkpoint 24h) & WireGuard VPN 1 chiều!",
    "steps": [
      {
        "type": "struct",
        "id": "sd_c4",
        "fromTab": "p01_arch",
        "label": "Sơ đồ System Architecture (3 Vùng)"
      },
      {
        "type": "struct",
        "id": "tech_proxy_rt",
        "fromTab": "p01_arch",
        "label": "Vùng 1 · Client & Nginx Proxy :443"
      },
      {
        "type": "struct",
        "id": "tech_backend_mod",
        "fromTab": "p01_arch",
        "label": "Vùng 2 · FastAPI Modular Monolith (3 Tầng)"
      },
      {
        "type": "struct",
        "id": "tech_cache",
        "fromTab": "p01_arch",
        "label": "Vùng 2 · Ống Queue & Cache Redis (AOF · TTL)"
      },
      {
        "type": "struct",
        "id": "tech_infra_scale",
        "fromTab": "p01_arch",
        "label": "Hạ Tầng 2 Máy: Docker Kín & WireGuard VPN"
      },
      {
        "type": "tab",
        "id": "p01_arch",
        "label": "Tab 07 · Architecture (7A) + AI Pipeline (7B)"
      }
    ]
  }
];

window.TAB_STRUCTURES_MAP = {
  "p06_story": [
    "sd_story"
  ],
  "p01_userflow": [
    "sd_userflow",
    "tech_mobile_off"
  ],
  "p07_flow": [
    "sd_flow",
    "tech_mobile_off",
    "tech_ai_rag",
    "tech_auth_sec"
  ],
  "p04_state": [
    "sd_state",
    "tech_queue"
  ],
  "p02_db_5c": [
    "sd_erd",
    "tech_db_btree"
  ],
  "p03a_seq_up": [
    "sd_seq",
    "tech_queue",
    "tech_obj_range",
    "tech_auth_sec"
  ],
  "p01_arch": [
    "sd_c4",
    "tech_proxy_rt",
    "tech_backend_mod",
    "tech_cache",
    "tech_infra_scale"
  ]
};

window.SD_ROLLING_PHASES = [
  {
    "tabPageId": "p06_story",
    "tabCode": "Tab 01",
    "tabTitle": "Use Case Diagram (Ai Làm Gì & Khóa MVP)",
    "ids": [
      "sd_story"
    ]
  },
  {
    "tabPageId": "p01_userflow",
    "tabCode": "Tab 02",
    "tabTitle": "User Flow & Wireframe (5 Màn Hình & Nhánh Lỗi)",
    "ids": [
      "sd_userflow",
      "tech_mobile_off"
    ]
  },
  {
    "tabPageId": "p07_flow",
    "tabCode": "Tab 03",
    "tabTitle": "Flowchart ISO 5807 (4 Luồng >3 IF/ELSE)",
    "ids": [
      "sd_flow",
      "tech_ai_rag"
    ]
  },
  {
    "tabPageId": "p04_state",
    "tabCode": "Tab 04",
    "tabTitle": "State Diagram (● → recordings.status → ◉)",
    "ids": [
      "sd_state"
    ]
  },
  {
    "tabPageId": "p02_db_5c",
    "tabCode": "Tab 05",
    "tabTitle": "ERD Schema (19 Bảng · 27 FK · Crow's Foot)",
    "ids": [
      "sd_erd",
      "tech_db_btree"
    ]
  },
  {
    "tabPageId": "p03a_seq_up",
    "tabCode": "Tab 06",
    "tabTitle": "Sequence Diagram (Upload 202/AI & Auth/Webhook)",
    "ids": [
      "sd_seq",
      "tech_queue",
      "tech_obj_range",
      "tech_auth_sec"
    ]
  },
  {
    "tabPageId": "p01_arch",
    "tabCode": "Tab 07",
    "tabTitle": "System Architecture (7A) + AI Pipeline (7B)",
    "ids": [
      "sd_c4",
      "tech_proxy_rt",
      "tech_backend_mod",
      "tech_cache",
      "tech_infra_scale"
    ]
  }
];

window.SD_STRUCTURES_GROUPS = [
  {
    "id": "grp_diagrams",
    "code": "PHẦN A · 7 KIẾN TRÚC SƠ ĐỒ GỐC (KHỚP 1-ĐỐI-1 ĐỦ 7 TAB)",
    "title": "7 Loại Sơ Đồ Chuẩn Quy Trình (Đủ Công Dụng · Bố Cục · Cách Vẽ)",
    "desc": "Trả lời trọn vẹn câu hỏi 'Vẽ sơ đồ này ra để làm chi?', 'Bố cục xếp sao?' và 'Cách vẽ đúng chuẩn quốc tế' cho cả 7 sơ đồ: Use Case → Wireframe/User Flow → Flowchart/Activity → State → ERD → Sequence → System Architecture + AI Pipeline."
  },
  {
    "id": "grp_tech",
    "code": "PHẦN B · 10 CẤU TRÚC KỸ THUẬT THỰC CHIẾN",
    "title": "10 Cấu Trúc Ruột Kỹ Thuật Đang Chạy Thật Trong Dự Án",
    "desc": "100% chỉ học đúng 10 kỹ thuật thật sự dùng trong 12 Task MVP & Notion — 0 rác Big Tech 1 triệu user!"
  }
];

window.SD_STRUCTURES = [
  {
    "id": "sd_story",
    "group": "grp_diagrams",
    "primaryTab": "Tab 01",
    "primaryPageId": "p06_story",
    "code": "SƠ ĐỒ 01",
    "title": "Use Case Diagram — Ai Làm Được Gì & Đường Cắt Khóa MVP",
    "diagramQuestion": "Ai dùng hệ thống và mỗi người làm được mục tiêu gì?",
    "purposeReal": "**Vẽ ra để làm chi?** Để trước khi đụng vào 1 dòng code hay vẽ màn hình, bạn chốt cứng được **phạm vi chức năng của cả phần mềm trên 1 mặt giấy**: có mấy nhóm người dùng/hệ thống phụ (`Actors`), họ thực hiện được những mục tiêu nào (`Động từ + Danh từ`), và dùng **đường cắt đỏ `RELEASE CUT`** khóa chặt những gì làm ngay ở **12 Task MVP** vs những gì đẩy sang **GĐ 2–4** (chống bệnh ôm đồm `Scope Creep`).",
    "layoutRule": "• **Bố cục:** Khung ranh giới hệ thống đặt ở **chính giữa** (tên App trên đỉnh); **Actor người dùng đặt bên trái**, **Hệ thống phụ / Đối tác ngoài đặt bên phải**; các **Use Case (hình bầu dục)** nằm gói gọn bên trong khung.\n• **Cách vẽ:** Đặt tên `Động từ + Danh từ` ('Nộp file âm thanh', 'Xem 4 Tab học tập'); Actor nối Use Case bằng **nét liền**; **`«include»`** (nét đứt trỏ từ Use Case chính → phần bắt buộc phải chạy kèm); **`«extend»`** (nét đứt trỏ từ phần mở rộng có điều kiện → Use Case chính).",
    "tagline": "Chốt phạm vi toàn dự án trên 1 trang: Actor trái/phải, khung hệ thống giữa, hình bầu dục Động từ + Danh từ, nét đứt «include» / «extend» và vạch đỏ khóa MVP.",
    "whyExists": "Nếu không vẽ Use Case kèm vạch cắt MVP ngay ngày đầu, bạn rất dễ lao vào code những thứ râu ria (thanh toán MoMo, xuất Word, iOS...) trước khi luồng ghi âm cốt lõi chạy được — làm 3 tháng vẫn không ra nổi bản 1.0, lại hay quên mất các tác nhân ngầm như **Cron cứu bài treo** hay **FCM bắn thông báo**!",
    "essenceReal": "Là bản đồ ranh giới chức năng chuẩn UML trả lời câu hỏi **'Ai làm được gì?'**: tách rõ **bên ngoài hệ thống** (`Actors`) với **bên trong hệ thống** (`Use Cases` hình bầu dục), phân biệt bước bắt buộc (`«include»`) với bước tùy chọn (`«extend»`).",
    "realFlow": [
      "**Bước 1 (Liệt kê Actors ngoài khung):** Đặt `Sinh viên Minh` + `Bạn xem link (GĐ 2)` bên trái; đặt `Firebase FCM`, `Cron Scheduler VPS`, `Cổng MoMo/VNPay (GĐ 4)` bên phải.",
      "**Bước 2 (Vẽ hình bầu dục `Động từ + Danh từ` trong khung):** Gom mục tiêu thật ('Đăng nhập', 'Quản lý môn & từ điển', 'Thu âm 90p', 'Nộp file & xếp hàng', 'Xem 4 Tab & tua loa').",
      "**Bước 3 (Nối `«include»` & `«extend»`):** Các thao tác dữ liệu đều `«include»` 'Xác thực thẻ JWT'; 'Nộp file' `«include»` 'Bóc chữ & Sinh 4 Tab AI'; 'Báo chữ sai' và 'Chia sẻ link Web' `«extend»` về 'Xem 4 Tab'.",
      "**Bước 4 (Kẻ vạch đỏ `RELEASE CUT`):** Khóa cứng các hình bầu dục viền liền phía trên cho **12 Task MVP**; toàn bộ bầu dục nét đứt bên dưới để dành GĐ 2–4."
    ],
    "techChoice": {
      "pick": "Use Case Diagram chuẩn UML kết hợp đường cắt đỏ `RELEASE CUT` khóa cứng 12 Task MVP",
      "skip": "Viết danh sách 40 gạch đầu dòng rời rạc hoặc nhét bảng đặc tả Word dài 50 trang lên mặt bản vẽ Draw.io",
      "why": "Hình bầu dục + vạch cắt đỏ giúp liếc 5 giây thấy ngay ranh giới hệ thống, ai gọi gì và đâu là phạm vi MVP; còn chi tiết rẽ nhánh nhường cho Tab 02–03 thể hiện trực quan không bị ngập chữ.",
      "cost": "Phải kỷ luật đẩy các ý tưởng hấp dẫn (Thi thử RAG, MoMo, Slide PDF) xuống dưới vạch đỏ chờ xong MVP mới mở."
    },
    "svg": "<svg viewBox=\"0 0 800 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bố cục chuẩn UML Use Case Diagram và Release Cut\">\n  <defs>\n    <marker id=\"uc_open\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M1 1 L9 5 L1 9\" fill=\"none\" stroke=\"#22c55e\" stroke-width=\"1.8\"/>\n    </marker>\n    <marker id=\"uc_ext\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M1 1 L9 5 L1 9\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.8\"/>\n    </marker>\n  </defs>\n  <rect x=\"6\" y=\"6\" width=\"788\" height=\"248\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n  <!-- Left Actor -->\n  <circle cx=\"66\" cy=\"76\" r=\"13\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <line x1=\"66\" y1=\"89\" x2=\"66\" y2=\"126\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <line x1=\"44\" y1=\"102\" x2=\"88\" y2=\"102\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <line x1=\"66\" y1=\"126\" x2=\"48\" y2=\"152\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <line x1=\"66\" y1=\"126\" x2=\"84\" y2=\"152\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <text x=\"66\" y=\"170\" fill=\"#f8fafc\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">Sinh viên</text>\n  <text x=\"66\" y=\"185\" fill=\"#94a3b8\" font-size=\"9.5\" text-anchor=\"middle\">(Actor trái)</text>\n\n  <!-- Center System Boundary -->\n  <rect x=\"144\" y=\"20\" width=\"504\" height=\"220\" rx=\"8\" fill=\"#131c2e\" stroke=\"#64748b\" stroke-width=\"2\"/>\n  <text x=\"396\" y=\"40\" fill=\"#7dd3fc\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">KHUNG HỆ THỐNG: APP GHI ÂM BÀI GIẢNG AI</text>\n\n  <!-- Ovals MVP -->\n  <ellipse cx=\"268\" cy=\"78\" rx=\"98\" ry=\"22\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n  <text x=\"268\" y=\"82\" fill=\"#f8fafc\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">Nộp ghi âm bài giảng</text>\n\n  <ellipse cx=\"526\" cy=\"78\" rx=\"96\" ry=\"22\" fill=\"#133326\" stroke=\"#22c55e\" stroke-width=\"1.8\"/>\n  <text x=\"526\" y=\"82\" fill=\"#dcfce7\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">Xác thực thẻ JWT</text>\n\n  <ellipse cx=\"268\" cy=\"134\" rx=\"98\" ry=\"22\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n  <text x=\"268\" y=\"138\" fill=\"#f8fafc\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">Xem 4 Tab &amp; tua loa</text>\n\n  <ellipse cx=\"526\" cy=\"134\" rx=\"96\" ry=\"22\" fill=\"#3b2314\" stroke=\"#f59e0b\" stroke-width=\"1.8\"/>\n  <text x=\"526\" y=\"138\" fill=\"#fef3c7\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">Báo chữ sai / Thử lại</text>\n\n  <!-- Release Cut -->\n  <line x1=\"154\" y1=\"172\" x2=\"638\" y2=\"172\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-dasharray=\"7 5\"/>\n  <rect x=\"284\" y=\"161\" width=\"224\" height=\"20\" rx=\"5\" fill=\"#450a0a\" stroke=\"#ef4444\"/>\n  <text x=\"396\" y=\"175\" fill=\"#fecaca\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">✂️ RELEASE CUT (KHÓA MVP)</text>\n\n  <!-- Post-MVP Oval -->\n  <ellipse cx=\"396\" cy=\"210\" rx=\"134\" ry=\"20\" fill=\"#241b38\" stroke=\"#a855f7\" stroke-width=\"1.6\" stroke-dasharray=\"5 3\"/>\n  <text x=\"396\" y=\"214\" fill=\"#e9d5ff\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">Mua gói VIP / Thi thử RAG [GĐ 3–4]</text>\n\n  <!-- Right Supporting System -->\n  <rect x=\"676\" y=\"110\" width=\"104\" height=\"54\" rx=\"8\" fill=\"#172554\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/>\n  <text x=\"728\" y=\"133\" fill=\"#f8fafc\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">Firebase FCM</text>\n  <text x=\"728\" y=\"149\" fill=\"#93c5fd\" font-size=\"9.2\" text-anchor=\"middle\">(Hệ thống phụ)</text>\n\n  <!-- Lines -->\n  <line x1=\"92\" y1=\"98\" x2=\"170\" y2=\"78\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n  <line x1=\"92\" y1=\"112\" x2=\"170\" y2=\"134\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n  <line x1=\"366\" y1=\"78\" x2=\"426\" y2=\"78\" stroke=\"#22c55e\" stroke-width=\"1.8\" stroke-dasharray=\"5 3\" marker-end=\"url(#uc_open)\"/>\n  <text x=\"396\" y=\"71\" fill=\"#86efac\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">«include»</text>\n  <line x1=\"430\" y1=\"134\" x2=\"370\" y2=\"134\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"5 3\" marker-end=\"url(#uc_ext)\"/>\n  <text x=\"400\" y=\"127\" fill=\"#fde68a\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">«extend»</text>\n  <line x1=\"622\" y1=\"134\" x2=\"676\" y2=\"134\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/>\n</svg>",
    "walkthrough": [
      "**Nhìn 2 bên ngoài khung:** Bên trái là người bấm (`Sinh viên`), bên phải là hệ thống phụ hỗ trợ (`Firebase FCM`) — Actor tuyệt đối không nằm trong khung và không nối trực tiếp với nhau.",
      "**Nhìn mũi tên xanh lá nét đứt `«include»`:** Hễ chạy 'Nộp ghi âm' là **bắt buộc** phải chạy 'Xác thực thẻ JWT' (mũi tên trỏ vào phần bắt buộc).",
      "**Nhìn mũi tên vàng nét đứt `«extend»`:** Chỉ khi thấy chữ sai mới bấm 'Báo chữ sai' — đây là phần mở rộng tùy chọn nên mũi tên **trỏ ngược về** 'Xem 4 Tab'!"
    ],
    "whenToUse": "Vẽ đầu tiên ngay khi có ý tưởng sản phẩm để chốt phạm vi chức năng với team/khách hàng trước khi vẽ màn hình hay thiết kế Database.",
    "anatomy": [
      {
        "name": "Actor (Tác nhân ngoài khung) & Khung Hệ Thống (System Boundary)",
        "desc": "**Actor chính** (người khởi xướng, đặt bên trái) và **Hệ thống phụ** (FCM, Cron, Cổng thanh toán, đặt bên phải) luôn đứng ngoài khung chữ nhật hệ thống."
      },
      {
        "name": "Hình bầu dục Use Case (`Động từ + Danh từ`)",
        "desc": "Mỗi hình bầu dục diễn tả **1 mục tiêu mang lại giá trị trọn vẹn** ('Thu âm bài giảng', 'Xem 4 Tab học tập'), KHÔNG vẽ vụn từng nút bấm nhỏ lẻ ('Bấm nút OK', 'Nhập ô mật khẩu')."
      },
      {
        "name": "Phân biệt chuẩn chiều mũi tên `«include»` vs `«extend»`",
        "desc": "• **`«include»` (Luôn chạy kèm):** Nét đứt trỏ từ **Chính → Phần bắt buộc được gọi**.\n• **`«extend»` (Chạy khi thỏa điều kiện):** Nét đứt trỏ từ **Phần mở rộng → Chính**."
      },
      {
        "name": "Mẫu Đặc Tả Use Case 5 Dòng Gọn (Viết ở tài liệu kèm theo, không nhồi rác lên bản vẽ)",
        "desc": "Ví dụ cho Use Case **Nộp file âm thanh**: ① 'Actor:' Sinh viên · ② 'Tiền điều kiện:' Đã đăng nhập JWT & chọn môn · ③ 'Luồng chính:' Gửi `.m4a ≤100MB` → Server cất MinIO, đẩy Redis, trả `HTTP 202` · ④ 'Ngoại lệ:' Rớt 4G → đệm SQLite tự đẩy bù · ⑤ 'Hậu điều kiện:' Bản ghi ở trạng thái `queued`."
      }
    ],
    "pitfalls": [
      {
        "trap": "Vẽ từng nút bấm giao diện thành Use Case hoặc nối mũi tên thứ tự `Use Case 1 → Use Case 2`",
        "fix": "Use Case KHÔNG biểu diễn thứ tự thời gian hay màn hình! Thứ tự màn hình là việc của **Sơ đồ 02 (User Flow)**, thứ tự gọi API là việc của **Sơ đồ 06 (Sequence)**."
      },
      {
        "trap": "Ngược chiều mũi tên `«extend»`",
        "fix": "Nhớ mẹo: cái nào là tính năng 'gắn thêm' ('Báo chữ sai', 'Chia sẻ Web') thì mũi tên `«extend»` xuất phát từ nó **trỏ về** tính năng gốc ('Xem 4 Tab')."
      }
    ],
    "application": {
      "summary": "Áp dụng thẳng vào **Tab 01 (`p06_story`)** của App Ghi Âm Bài Giảng AI:",
      "mapping": [
        {
          "orig": "Actors Trái & Hệ thống phụ Phải",
          "ours": "**Bên trái:** `Sinh viên Minh (MVP)` & `Bạn cùng lớp (GĐ 2)`. **Bên phải:** `Firebase FCM`, `Cron Scheduler VPS (5p cứu kẹt & nhắc ôn mỗi sáng)`, `Cổng MoMo / VNPay (GĐ 4)`."
        },
        {
          "orig": "9 Use Case MVP (Trên vạch đỏ `RELEASE CUT`)",
          "ours": "'Đăng ký & Đăng nhập', 'Quản lý môn & Từ điển', 'Thu âm 90p', 'Nộp file & Xếp hàng', 'Xem 4 Tab & Tua loa', kèm `«include»` 'Xác thực JWT', `«include»` 'Bóc chữ & Sinh 4 Tab AI', `«extend»` 'Báo chữ sai / Thử lại', và *Tự cứu bài kẹt >15p*."
        },
        {
          "orig": "5 Use Case Mở rộng (Dưới vạch đỏ — GĐ 2–4)",
          "ours": "'Chia sẻ link Web (Zero Raw Audio)', 'Đính kèm Slide PDF', 'Tạo đề thi thử RAG & Nhắc ôn mỗi sáng', 'Mua gói VIP (49k/149k/279k/399k)', 'Xuất PDF/Word'."
        }
      ],
      "adaptations": [
        "**Kết hợp Use Case UML + Vạch đỏ `RELEASE CUT`:** Vừa giữ chuẩn ký hiệu UML 100%, vừa khóa cứng phạm vi 12 Task MVP ngay trong khung hệ thống mà không tốn thêm 1 trang Story Map trùng lặp!"
      ]
    },
    "quickCheck": {
      "q": "Giữa 'Nộp file ghi âm' và 'Xác thực thẻ JWT' dùng mũi tên gì, chiều nào? Còn giữa 'Báo chữ sai' và 'Xem 4 Tab học tập' dùng mũi tên gì, chiều nào?",
      "a": "`Nộp file ghi âm` **··«include»··>** `Xác thực thẻ JWT` (vì luôn bắt buộc chạy kèm); còn `Báo chữ sai` **··«extend»··>** `Xem 4 Tab học tập` (tùy chọn khi thấy lỗi mới bấm, trỏ từ phần mở rộng về phần chính)!"
    },
    "targetTabs": [
      {
        "pageId": "p06_story",
        "label": "Xem bản vẽ thật tại Tab 01 · Use Case →"
      }
    ]
  },
  {
    "id": "sd_userflow",
    "group": "grp_diagrams",
    "primaryTab": "Tab 02",
    "primaryPageId": "p01_userflow",
    "code": "SƠ ĐỒ 02",
    "title": "User Flow & Wireframe — Luồng Màn Hình, Nút Bấm & Nhánh Lỗi",
    "diagramQuestion": "Người dùng đi qua những màn hình nào và bấm nút nào để chuyển trang?",
    "purposeReal": "**Vẽ ra để làm chi?** Để sau khi biết 'Ai làm được gì' ở Tab 01, bạn bày toàn bộ các màn hình của ứng dụng ra theo chiều ngang **Trái → Phải**, nối mũi tên **xuất phát thẳng từ đúng nút bấm**, kiểm tra mọi màn hình đều có đường **`← Quay lại`**, và ép mình thiết kế đủ các trạng thái **Đang tải · Trống · Lỗi · Từ chối quyền · Bị gián đoạn** trước khi viết code Frontend (Task 09–11).",
    "layoutRule": "• **Bố cục:** Đánh số và xếp các khung màn hình chính (`01 → 05`) từ **Trái sang Phải** theo trình tự thao tác; toàn bộ **nhánh lỗi & màn hình phụ đặt ở hàng bên dưới**.\n• **Cách vẽ:** Khi phác nháp trên giấy có thể vẽ chì xám, còn khi dựng **User Flow kỹ thuật trên Dark Mode** thì **phối màu đúng theo vai trò ngữ nghĩa** (**Xanh dương/ngọc** = Định danh & Môn học · **Đỏ hồng** = Đang thu âm Live & Lỗi quyền · **Vàng cam** = Hình thoi mạng & SQLite Offline · **Xanh lá** = Đích hoàn tất · **Tím nét đứt** = Khóa GĐ 2–4); mỗi mũi tên chuyển trang phải **bắt nguồn từ đúng nút bấm** và có nút **`← Quay lại`**.",
    "tagline": "Xếp 5 màn hình từ Trái sang Phải phối màu theo ngữ nghĩa: mũi tên thẳng từ đúng nút bấm, có lối ← Quay lại và đủ hàng lỗi/gián đoạn bên dưới.",
    "whyExists": "Nếu nhảy vào code React Native ngay mà không vẽ User Flow, 90% người mới chỉ code mỗi 'luồng màu hồng' (khi mạng mạnh, đã có dữ liệu) — tới lúc mở app lần đầu danh sách trống trơn không có nút tạo, sinh viên từ chối quyền Micro hoặc có cuộc gọi đến giữa buổi thu 90 phút là app đơ cứng!",
    "essenceReal": "Là bản đồ hành trình màn hình nối với nhau bằng thao tác bấm nút thật và phân màu rõ ràng giữa Luồng chính – Đang thu – Cứu hộ Offline – Nhánh lỗi: giúp chốt sạch **luồng đi, đường lùi (`← Quay lại`) và mọi tình huống bất trắc trên điện thoại** chỉ trong 15 phút.",
    "realFlow": [
      "**Bước 1 (Xếp 5 màn chính Trái → Phải):** `01. Đăng nhập` (Xanh dương) → `02. Danh sách Môn & Từ điển` (Xanh ngọc) → `03. Đang ghi âm 90p` (Đỏ hồng Live) → `04. Danh sách Buổi 5 trạng thái` (Vàng cam) → `05. Chi tiết 4 Tab & Tua loa` (Xanh lá Đích).",
      "**Bước 2 (Nối mũi tên thẳng tắp từ đúng Nút bấm + đường lùi):** Từ `[Đăng nhập →]` sang `02`; từ `[● Ghi âm môn này →]` sang `03`; từ `[■ Dừng & Lưu nộp bài]` qua kiểm sóng sang `04`; từ `[✅ Mở Buổi 7 (done) →]` sang `05`; gắn `← Quay lại` ở `03, 04, 05`.",
      "**Bước 3 (Rải hàng trạng thái phụ & lỗi ngay bên dưới):** Dưới `01–02` đặt 'Đang tải / Lỗi 401 / Màn trống'; dưới `03` đặt 'Từ chối Micro / Gián đoạn cuộc gọi / Rớt 4G SQLite'; dưới `04–05` đặt 'Chuông Push FCM / Hết hạn link nghe 60p'."
    ],
    "techChoice": {
      "pick": "User Flow phân màu theo vai trò ngữ nghĩa (Luồng chính / Thu âm / Offline / Lỗi / Khóa GĐ 2–4) + mũi tên đi thẳng từ Nút bấm",
      "skip": "Vẽ một mảng xám xịt khó phân biệt hoặc sa đà vẽ chi tiết icon/bo bóng Figma bóng bẩy trước khi chốt luồng lỗi",
      "why": "Màu ngữ nghĩa trên nền tối giúp liếc 3 giây tách bạch ngay đâu là đường đi chính (Xanh), đâu là chỗ mất mạng/từ chối quyền (Cam/Đỏ), đâu là phần cấm code ở MVP (Tím đứt).",
      "cost": "Cần giữ kỷ luật đúng bảng màu ngữ nghĩa thống nhất với cả 7 Tab."
    },
    "svg": "<svg viewBox=\"0 0 800 256\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bố cục chuẩn User Flow phối màu theo ngữ nghĩa\">\n  <defs>\n    <marker id=\"wf_go\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M0 1 L10 5 L0 9 z\" fill=\"#22c55e\"/>\n    </marker>\n    <marker id=\"wf_back\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M1 1 L9 5 L1 9\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/>\n    </marker>\n  </defs>\n  <rect x=\"6\" y=\"6\" width=\"788\" height=\"244\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n  <!-- Screen 01 (Teal Subjects) -->\n  <rect x=\"24\" y=\"24\" width=\"206\" height=\"132\" rx=\"8\" fill=\"#102326\" stroke=\"#14b8a6\" stroke-width=\"2\"/>\n  <text x=\"36\" y=\"44\" fill=\"#5eead4\" font-size=\"11\" font-weight=\"700\">📚 01. Danh sách Môn</text>\n  <rect x=\"36\" y=\"54\" width=\"182\" height=\"24\" rx=\"5\" fill=\"#1e293b\" stroke=\"#475569\"/>\n  <text x=\"44\" y=\"70\" fill=\"#e2e8f0\" font-size=\"9.8\">📘 Giải tích 2 (12 buổi)</text>\n  <rect x=\"36\" y=\"88\" width=\"182\" height=\"28\" rx=\"6\" fill=\"#0d9488\" stroke=\"#5eead4\" stroke-width=\"1.5\"/>\n  <text x=\"127\" y=\"106\" fill=\"#ffffff\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">[ ● Ghi âm môn này → ]</text>\n  <text x=\"36\" y=\"138\" fill=\"#94a3b8\" font-size=\"9.2\">Màu theo vai trò ngữ nghĩa</text>\n\n  <!-- Screen 02 (Rose Live Recording) -->\n  <rect x=\"296\" y=\"24\" width=\"206\" height=\"132\" rx=\"8\" fill=\"#26121c\" stroke=\"#fb7185\" stroke-width=\"2\"/>\n  <text x=\"308\" y=\"44\" fill=\"#fda4af\" font-size=\"11\" font-weight=\"700\">🎙️ 02. Đang ghi âm 90p</text>\n  <rect x=\"308\" y=\"52\" width=\"84\" height=\"20\" rx=\"5\" fill=\"#1e293b\" stroke=\"#94a3b8\"/>\n  <text x=\"350\" y=\"66\" fill=\"#e2e8f0\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">← Quay lại</text>\n  <rect x=\"308\" y=\"78\" width=\"182\" height=\"24\" rx=\"5\" fill=\"#3b1322\" stroke=\"#f43f5e\"/>\n  <text x=\"399\" y=\"94\" fill=\"#ffe4e6\" font-size=\"9.8\" text-anchor=\"middle\">🔴 00:45:12 · .m4a ~15MB</text>\n  <rect x=\"308\" y=\"110\" width=\"182\" height=\"28\" rx=\"6\" fill=\"#e11d48\" stroke=\"#fda4af\" stroke-width=\"1.5\"/>\n  <text x=\"399\" y=\"128\" fill=\"#ffffff\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">[ ■ Dừng &amp; Nộp bài ]</text>\n\n  <!-- Screen 03 (Emerald 4-Tab Result) -->\n  <rect x=\"568\" y=\"24\" width=\"206\" height=\"132\" rx=\"8\" fill=\"#0f241c\" stroke=\"#22c55e\" stroke-width=\"2\"/>\n  <text x=\"580\" y=\"44\" fill=\"#86efac\" font-size=\"11\" font-weight=\"700\">🎓 03. Danh sách &amp; 4 Tab</text>\n  <rect x=\"580\" y=\"52\" width=\"84\" height=\"20\" rx=\"5\" fill=\"#1e293b\" stroke=\"#94a3b8\"/>\n  <text x=\"622\" y=\"66\" fill=\"#e2e8f0\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">← Quay lại</text>\n  <rect x=\"580\" y=\"78\" width=\"182\" height=\"26\" rx=\"5\" fill=\"#14532d\" stroke=\"#4ade80\"/>\n  <text x=\"671\" y=\"95\" fill=\"#f0fdf4\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">✅ Buổi 7: done (Mở 4 Tab)</text>\n  <rect x=\"580\" y=\"110\" width=\"182\" height=\"28\" rx=\"6\" fill=\"#3b181e\" stroke=\"#fb7185\"/>\n  <text x=\"671\" y=\"128\" fill=\"#fecdd3\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">[ ↻ Thử lại ] (khi failed)</text>\n\n  <!-- Straight Arrows from EXACT buttons -->\n  <line x1=\"218\" y1=\"102\" x2=\"292\" y2=\"102\" stroke=\"#22c55e\" stroke-width=\"2.2\" marker-end=\"url(#wf_go)\"/>\n  <line x1=\"308\" y1=\"62\" x2=\"234\" y2=\"62\" stroke=\"#94a3b8\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\" marker-end=\"url(#wf_back)\"/>\n  <line x1=\"490\" y1=\"124\" x2=\"564\" y2=\"124\" stroke=\"#22c55e\" stroke-width=\"2.2\" marker-end=\"url(#wf_go)\"/>\n\n  <!-- Bottom Semantic Secondary, Denied & Offline Row -->\n  <rect x=\"24\" y=\"178\" width=\"236\" height=\"56\" rx=\"6\" fill=\"#152033\" stroke=\"#60a5fa\" stroke-dasharray=\"5 3\"/>\n  <text x=\"36\" y=\"198\" fill=\"#93c5fd\" font-size=\"10.2\" font-weight=\"700\">⚡ Màn phụ: Trống &amp; Đang tải</text>\n  <text x=\"36\" y=\"216\" fill=\"#cbd5e1\" font-size=\"9.5\">Chưa có môn → [+ Tạo môn đầu tiên]</text>\n\n  <rect x=\"282\" y=\"178\" width=\"244\" height=\"56\" rx=\"6\" fill=\"#33121b\" stroke=\"#fb7185\"/>\n  <text x=\"294\" y=\"198\" fill=\"#fda4af\" font-size=\"10.2\" font-weight=\"700\">🛑 Từ chối Micro &amp; Bị gián đoạn</text>\n  <text x=\"294\" y=\"216\" fill=\"#ffe4e6\" font-size=\"9.5\">Cuộc gọi / Tắt màn → giữ mic + flush 30s</text>\n\n  <rect x=\"548\" y=\"178\" width=\"226\" height=\"56\" rx=\"6\" fill=\"#332210\" stroke=\"#f59e0b\"/>\n  <text x=\"560\" y=\"198\" fill=\"#fde047\" font-size=\"10.2\" font-weight=\"700\">📥 Rớt 4G &amp; Chuông Push FCM</text>\n  <text x=\"560\" y=\"216\" fill=\"#fef3c7\" font-size=\"9.5\">SQLite tự gửi bù · FCM mở thẳng 4 Tab</text>\n\n  <line x1=\"127\" y1=\"156\" x2=\"127\" y2=\"176\" stroke=\"#60a5fa\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/>\n  <line x1=\"399\" y1=\"156\" x2=\"399\" y2=\"176\" stroke=\"#fb7185\" stroke-width=\"1.6\" stroke-dasharray=\"3 3\"/>\n  <line x1=\"660\" y1=\"156\" x2=\"660\" y2=\"176\" stroke=\"#f59e0b\" stroke-width=\"1.6\" stroke-dasharray=\"3 3\"/>\n</svg>",
    "walkthrough": [
      "**Nhìn 3 khung màn hình hàng trên (`01 → 02 → 03`):** Mỗi màn có màu viền & nút CTA theo đúng vai trò; mũi tên xanh lá đi ra **trực tiếp từ mép nút bấm `[● Ghi âm môn này →]` và `[■ Dừng & Nộp bài]`**.",
      "**Nhìn nút `← Quay lại` kèm mũi tên nét đứt quay ngược:** Đảm bảo không có màn hình nào bị 'nhốt cụt đường'.",
      "**Nhìn 3 hộp màu ngữ nghĩa ở hàng dưới:** Xanh lam nhạt = 'Màn trống & Đang tải' · Đỏ hồng = 'Từ chối quyền Micro & Gián đoạn cuộc gọi' · Cam vàng = 'Rớt 4G SQLite & Chuông FCM'."
    ],
    "whenToUse": "Dùng ngay sau Use Case (Tab 01) để khóa luồng màn hình Frontend và danh sách API mà từng nút bấm cần gọi.",
    "anatomy": [
      {
        "name": "Phối màu theo Ngữ nghĩa User Flow & Đánh số màn hình",
        "desc": "Đặt tên dạng `01. Tên màn hình`, nút bấm bắt đầu bằng động từ rõ ràng (`Đăng nhập`, `Ghi âm`, `Dừng & Nộp`). Màu chỉ dùng để phân biệt **vai trò trạng thái** (Chính / Đang thu / Offline / Lỗi / Mở rộng), không tô màu trang trí vô nghĩa."
      },
      {
        "name": "Mũi tên thẳng từ Nút bấm & Đường `← Quay lại`",
        "desc": "Mũi tên chuyển trang phải xuất phát từ đúng nút bấm kích hoạt nó; mọi màn hình con phải có nút `← Quay lại` màn trước."
      },
      {
        "name": "5 Trạng thái phụ sống còn trên Mobile (Đặt ở hàng dưới)",
        "desc": "① **Đang tải (Loading):** khóa nút chống bấm đúp / hiện Skeleton · ② **Trống (Empty):** hiện nút kêu gọi tạo mục đầu tiên · ③ **Lỗi (Error):** báo rõ + nút `[Thử lại]` · ④ **Từ chối quyền:** dẫn mở Cài đặt cấp quyền Micro · ⑤ **Bị gián đoạn:** cuộc gọi đến, tắt màn hình, rớt 4G."
      }
    ],
    "pitfalls": [
      {
        "trap": "Chỉ vẽ luồng thành công (Happy Path), quên màn hình Trống và Từ chối quyền",
        "fix": "Luôn tự hỏi dưới mỗi màn hình: 'Mở lần đầu chưa có dữ liệu thì hiện gì? Mất mạng hay từ chối Micro lúc bấm nút này thì hiện gì?'"
      },
      {
        "trap": "Màn hình chờ xử lý ngầm (6–8 phút) không có cơ chế tự cập nhật",
        "fix": "Trên Màn 04 vừa nhận **Push FCM** khi tắt màn hình, vừa tự gọi nhẹ `GET` làm mới mỗi `10–15s` khi sinh viên đang mở màn hình chờ trực tiếp!"
      }
    ],
    "application": {
      "summary": "Áp dụng chuẩn 100% lên **Tab 02 (`p01_userflow`)** cho 4 thư mục `mobile/src/features/` (Task 09–11):",
      "mapping": [
        {
          "orig": "5 Màn hình chính xếp ngang `01 → 05`",
          "ours": "`01. Đăng nhập/Đăng ký` (Xanh dương · `auth/`) → `02. Danh sách Môn & Từ điển` (Xanh ngọc · `subjects/`) → `03. Đang ghi âm nền 90p` (Đỏ hồng · `recording/`) → `04. Danh sách Buổi 5 trạng thái` (Vàng cam · `recording/`) → `05. Chi tiết 4 Tab & Tua loa` (Xanh lá · `lecture-detail/`)."
        },
        {
          "orig": "Hàng xử lý Gián đoạn, Offline & FCM bên dưới",
          "ours": "Từ chối Micro dẫn mở Cài đặt; cuộc gọi đến / tắt màn hình có `Foreground Service` + chốt file 30s; mất 4G rẽ xuống `SQLite Offline` (Cam); AI xong bắn `Push FCM` (Cyan) chạm mở thẳng Màn 05."
        }
      ],
      "adaptations": [
        "**Khóa 3 màn GĐ 2–4 bằng dải tím nét đứt riêng ở đáy:** Ghi rõ điểm xuất phát ('Từ Màn 05 `[Chia sẻ]`', 'Từ Màn 02 `[Thi thử]`', 'Chạm giới hạn Free') mà không kéo dây cắt chéo làm rối luồng MVP."
      ]
    },
    "quickCheck": {
      "q": "Khi vẽ User Flow ở Tab 02, màu sắc được dùng theo nguyên tắc nào và hàng thẻ bên dưới 5 màn hình chính dùng để khóa những trường hợp nào?",
      "a": "Màu dùng theo **ngữ nghĩa trạng thái** (Xanh = Luồng chính/Đích · Đỏ = Thu âm/Lỗi quyền · Cam = Điều kiện mạng & Offline · Tím đứt = Khóa ngoài MVP); còn hàng dưới khóa đủ **Đang tải, Trống, Lỗi, Từ chối Micro, Gián đoạn cuộc gọi & Rớt 4G**!"
    },
    "targetTabs": [
      {
        "pageId": "p01_userflow",
        "label": "Xem bản vẽ thật tại Tab 02 · User Flow & Wireframe →"
      }
    ]
  },
  {
    "id": "sd_flow",
    "group": "grp_diagrams",
    "primaryTab": "Tab 03",
    "primaryPageId": "p07_flow",
    "code": "SƠ ĐỒ 03",
    "title": "Flowchart (3A) & Activity (3B) — Lưu Đồ Thuật Toán (>3 IF/ELSE)",
    "tagline": "Chuẩn quốc tế ISO 5807 biến logic >3 nhánh IF/ELSE thành chuỗi 4 hình khối: Viên thuốc ⬭ (Đầu/Cuối) → Chữ nhật ▭ (Xử lý) → Bình hành ▱ (I/O) → Hình thoi ◇ (Đúng/Sai).",
    "whyExists": "Lúc code hàm có 3–4 tầng `if / else` (kiểm tra mạng, kiểm tra quyền, thử lại nhiều lần), viết chay trong đầu rất dễ sót 1 nhánh `else` gây mất file hoặc lọt lỗ hổng bảo mật! **Flowchart** ép mọi hình thoi bắt buộc phải vẽ đủ cả 2 lối ra Đúng và Sai.",
    "essenceReal": "Là **lưu đồ thuật toán chuẩn ISO 5807** dùng đủ **4 hình khối** (`⬭` Đầu/Cuối · `▭` Xử lý · **`▱` Vào/Ra I/O** · `◇` Câu hỏi `IF / ELSE`) — bắt buộc mọi hình thoi có đủ 2 lối ra `Có / Không`, 0 ngõ cụt và 0 vòng lặp vô tận.",
    "realFlow": [
      "**Luồng 1 (Offline 4G — MVP):** Nén `.m4a` + `client_uuid` → `◇ Có sóng?` (`Không`: `▱ SQLite`) → `▱ POST /upload` → `◇ 202?` (`Có`: `▱ Xóa SQLite` | `Không`: `◇ 4xx/>5 lần?` dừng an toàn vs Backoff `10s→30s→2p`).",
      "**Luồng 2 (IDOR & Zero Raw Audio — MVP + GĐ 2):** App kiểm `◇ JWT?` (`401`) → `◇ Chủ môn?` (`403`) → `▱ 4 Tab + Presigned URL` | Web GĐ 2 kiểm `◇ share_token?` (`404`) → `▱ Zero Raw Audio` cắt 100% giọng gốc.",
      "**Luồng 3 (4 Trạm AI 8GB VRAM + Checkpoint 24h — MVP):** Kiểm `◇ Có sẵn Checkpoint Trạm 3 (Redis 24h)?` (`Có` nhảy thẳng Trạm 4 ~15s!) → VAD → PhoWhisper (`subprocess 2GB→0GB`) → Qwen 4-bit → `▱ Lưu Checkpoint 24h` → Trạm 4 V5 → `◇ Pydantic?` (ACID `done` vs ROLLBACK `failed`) → `finally` xóa `/tmp`!",
      "**Luồng 4 (Thi thử RAG & Spaced Repetition — GĐ 3 nét đứt):** `◇ VIP active?` (Free → Paywall) → `▱ Qdrant RAG` sinh 40–60 câu → `▱ exam_results` → `◇ Câu đúng/sai?` (`+24h/+3d/+7d` vs `+12h`) → `▱ Cron mỗi sáng`."
    ],
    "techChoice": {
      "pick": "Khóa logic rẽ nhánh ngay bằng Flowchart trước khi code (Luật `Write-Before-Send` + Kiểm IDOR tại tầng `service/repository`)",
      "skip": "Vừa nghĩ vừa viết `if/else` trực tiếp trong code hoặc chỉ ẩn nút trên giao diện Mobile để chống xem trộm",
      "why": "Ẩn nút trên UI hacker vẫn gọi thẳng API lấy dữ liệu được; chốt Flowchart giúp khóa kín 100% nhánh lỗi mạng & phân quyền ngay tại Server.",
      "cost": "Tốn thêm vài phút kiểm chứng đủ 2 nhánh Đúng/Sai trước khi code, đổi lại gần như không dính bug mất file hay lộ bài."
    },
    "svg": "<svg viewBox=\"0 0 800 226\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"4 hình khối chuẩn ISO 5807 Flowchart\">\n  <defs>\n    <marker id=\"m6_gray\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#94a3b8\"/></marker>\n    <marker id=\"m6_green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#22c55e\"/></marker>\n    <marker id=\"m6_rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fb7185\"/></marker>\n  </defs>\n  <rect x=\"8\" y=\"8\" width=\"784\" height=\"210\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n  <rect x=\"20\" y=\"86\" width=\"96\" height=\"40\" rx=\"20\" fill=\"#1e3a5f\" stroke=\"#38bdf8\"/><text x=\"68\" y=\"103\" fill=\"#f8fafc\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">⬭ Bắt đầu</text><text x=\"68\" y=\"117\" fill=\"#93c5fd\" font-size=\"8.8\" text-anchor=\"middle\">(Viên thuốc)</text>\n  <line x1=\"116\" y1=\"106\" x2=\"140\" y2=\"106\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#m6_gray)\"/>\n  <rect x=\"144\" y=\"82\" width=\"112\" height=\"48\" rx=\"7\" fill=\"#113326\" stroke=\"#34d399\"/><text x=\"200\" y=\"102\" fill=\"#ecfdf5\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">▭ Xử lý</text><text x=\"200\" y=\"118\" fill=\"#6ee7b7\" font-size=\"8.8\" text-anchor=\"middle\">Nén · Tính toán</text>\n  <line x1=\"256\" y1=\"106\" x2=\"280\" y2=\"106\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#m6_gray)\"/>\n  <polygon points=\"296,82 406,82 392,130 282,130\" fill=\"#172554\" stroke=\"#60a5fa\" stroke-width=\"1.8\"/><text x=\"344\" y=\"102\" fill=\"#dbeafe\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">▱ I/O Dữ liệu</text><text x=\"344\" y=\"118\" fill=\"#93c5fd\" font-size=\"8.6\" text-anchor=\"middle\">SQLite · API · DB</text>\n  <line x1=\"400\" y1=\"106\" x2=\"424\" y2=\"106\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#m6_gray)\"/>\n  <polygon points=\"492,58 558,106 492,154 426,106\" fill=\"#3b2610\" stroke=\"#fbbf24\" stroke-width=\"2\"/><text x=\"492\" y=\"102\" fill=\"#fde68a\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">◇ Điều kiện</text><text x=\"492\" y=\"117\" fill=\"#fef3c7\" font-size=\"9.2\" text-anchor=\"middle\">Có / Không?</text>\n  <path d=\"M558 106 L608 106 L608 62 L630 62\" stroke=\"#22c55e\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#m6_green)\"/><text x=\"580\" y=\"56\" fill=\"#86efac\" font-size=\"9.8\" font-weight=\"700\">CÓ</text>\n  <rect x=\"634\" y=\"40\" width=\"144\" height=\"44\" rx=\"22\" fill=\"#14532d\" stroke=\"#22c55e\"/><text x=\"706\" y=\"66\" fill=\"#ecfdf5\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">⬭ Kết thúc OK ✅</text>\n  <path d=\"M558 106 L608 106 L608 156 L630 156\" stroke=\"#fb7185\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#m6_rose)\"/><text x=\"576\" y=\"150\" fill=\"#fda4af\" font-size=\"9.8\" font-weight=\"700\">KHÔNG</text>\n  <rect x=\"634\" y=\"134\" width=\"144\" height=\"44\" rx=\"22\" fill=\"#4c0519\" stroke=\"#fb7185\"/><text x=\"706\" y=\"160\" fill=\"#fecdd3\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">⬭ Kết thúc Lỗi 🛑</text>\n</svg>",
    "walkthrough": [
      "**Viên thuốc (`⬭`):** 1 điểm Bắt đầu duy nhất, có thể có nhiều điểm Kết thúc (xanh thành công / đỏ lỗi).",
      "**Chữ nhật (`▭`) vs Bình hành (`▱` I/O):** Chữ nhật làm bước tính toán nội bộ; **Hình bình hành `▱`** đánh dấu mọi bước Đọc/Ghi ra ngoài (SQLite, HTTP API, Checkpoint Redis, DB).",
      "**Hình thoi (`◇` Decision):** Luôn tỏa đủ 2 nhánh có nhãn **`CÓ`** và **`KHÔNG`** — vòng lặp thử lại bắt buộc có chốt thoát!"
    ],
    "whenToUse": "Dùng trước khi code các hàm có nhiều nhánh `if / else` dễ sinh bug hoặc lỗ hổng (Đồng bộ Offline, Kiểm tra phân quyền, Giới hạn dung lượng).",
    "anatomy": [
      {
        "name": "4 Hình khối tiêu chuẩn (ISO 5807)",
        "desc": "**`⬭` Viên thuốc** = Bắt đầu/Kết thúc · **`▭` Chữ nhật** = Xử lý nội bộ · **`▱` Hình bình hành** = Vào/Ra dữ liệu (I/O SQLite, API, Redis, DB) · **`◇` Hình thoi** = Điều kiện rẽ nhánh."
      },
      {
        "name": "Kỷ luật 2 lối ra bắt buộc ở mọi Hình thoi",
        "desc": "Không bao giờ chỉ vẽ nhánh `Đúng` — chính nhánh `Sai` mới là chỗ khóa lỗ hổng bảo mật (`401/403/404`) và cứu dữ liệu khi rớt mạng."
      },
      {
        "name": "Mẹo lọc tính năng cần vẽ Flowchart & 3 Luật sắt ISO 5807",
        "desc": "• **Mẹo lọc cực nhạy:** Nhìn danh sách tính năng ở Tab 01 — **cái nào giải thích bằng lời mất > 3 câu `'Nếu... thì... ngược lại...'` mới lôi ra vẽ Flowchart** (bỏ CRUD/Login đơn giản!).\n• **3 Luật sắt:** ① Chỉ **1 điểm Bắt đầu (Elip)** nhưng có thể có nhiều điểm **Kết thúc (Elip xanh/đỏ)** · ② Mỗi hình thoi bắt buộc **≥ 2 đầu ra có ghi chữ nhãn** · ③ **CẤM ngõ cụt** (hình chữ nhật `out=0`) và **CẤM vòng lặp vô tận** (retry luôn phải có chốt thoát `4xx` / max 5 lần, AI luôn có `finally` dọn `/tmp`)!"
      }
    ],
    "pitfalls": [
      {
        "trap": "Vòng lặp thử lại quay ngược không có thời gian nghỉ",
        "fix": "Mọi nhánh lặp lại bắt buộc ghi rõ giới hạn số lần thử + giãn thời gian (`Exponential Backoff`) để tránh vòng lặp vô hạn đốt pin & treo server."
      }
    ],
    "application": {
      "summary": "Ta dùng chuẩn ISO 5807 vẽ đủ **4 luồng thuật toán phức tạp (>3 nhánh IF/ELSE) ở Tab 03**:",
      "mapping": [
        {
          "orig": "Luồng 1 · Offline 4G & Chốt Thoát Vòng Lặp [MVP]",
          "ours": "Nén `.m4a` + `client_uuid` → `◇ Có sóng?` (`Không`: `▱ SQLite`) → `▱ POST /upload` → `◇ 202?` (`Có`: `▱ Xóa SQLite` | `Không`: **`◇ Lỗi 4xx hoặc >5 lần?`** dừng báo tay vs Backoff `10s→30s→2p`)."
        },
        {
          "orig": "Luồng 2 · Khiên Chống IDOR (401/403) & Zero Raw Audio [MVP + GĐ 2]",
          "ours": "`◇ Gọi cổng API nào?` → **App (`/recordings/{id}`):** `◇ JWT?` (`401`) → `◇ Chủ môn?` (`403` IDOR) → `▱ 4 Tab + Presigned URL 60p` · **Web (`/share/{token}` · GĐ 2):** `◇ share_token?` (`404` + Rate Limit) → `▱ Zero Raw Audio` cắt 100% giọng gốc."
        },
        {
          "orig": "Luồng 3 · 4 Trạm AI 8GB VRAM & Checkpoint Redis 24h [MVP]",
          "ours": "`◇ Có sẵn Checkpoint Trạm 3 (Redis 24h)?` (`Có`: nhảy thẳng Trạm 4 ~15s!) → Silero VAD → PhoWhisper (`subprocess 2GB→0GB`) → Qwen 4-bit → `▱ Lưu Checkpoint 24h` → Trạm 4 V5 → `◇ Pydantic?` (ACID `done` vs ROLLBACK `failed`) → **`finally` xóa `/tmp`**!"
        },
        {
          "orig": "Luồng 4 · Thi Thử RAG & Nhắc Ôn Ngắt Quãng [GĐ 3 · Nét Đứt]",
          "ours": "`◇ VIP active?` (Free → Paywall GĐ 4) → `▱ Qdrant RAG` sinh 40–60 câu → `▱ exam_results` (`weak_chapters_json`) → `◇ Đúng/Sai?` (`+24h/+3d/+7d` vs `+12h`) → `▱ Cron mỗi sáng` bắn FCM."
        }
      ],
      "adaptations": [
        "**Chuyển thẳng từ Hình thoi → Test phá hoại (`Break-It Test`):** Mỗi nhánh `SAI` màu đỏ trên Tab 03 chính là 1 bài test `pytest` bắt buộc phải viết ở Chặng 3 của Task 03, Task 04, Task 07 và Task 10!"
      ]
    },
    "quickCheck": {
      "q": "Khi kiểm tra 1 bản vẽ Flowchart trước lúc viết code, lỗi sơ đẳng nhất bạn phải soi ở mọi Hình thoi là gì?",
      "a": "Kiểm tra xem **mỗi hình thoi đã có đủ cả 2 lối ra `ĐÚNG` và `SAI` chưa** (và nếu có vòng lặp thử lại thì đã có luật giãn thời gian `Backoff` chưa)!"
    },
    "targetTabs": [
      {
        "pageId": "p07_flow",
        "label": "Áp dụng 4 Luồng tại Tab 03 · Flowchart →"
      }
    ],
    "diagramQuestion": "Thuật toán bên trong (3A) hoặc quy trình phối hợp nhiều bên (3B) rẽ nhánh chạy ra sao?",
    "purposeReal": "**Vẽ ra để làm chi?** Để trước khi viết các hàm phức tạp có **hơn 3 câu `'Nếu... thì... ngược lại...'`** (đẩy bù Offline, chặn xem trộm IDOR, dây chuyền AI 8GB VRAM), bạn nhìn thấy rõ mọi nhánh rẽ `Có / Không`, khóa sạch **ngõ cụt** và gắn **điều kiện thoát cho mọi vòng lặp thử lại**.",
    "layoutRule": "• **Bố cục:** Chảy nhất quán **từ Trên xuống Dưới** (nhánh chính đi thẳng, nhánh lỗi/phụ tách sang bên cạnh); nếu nhiều bên cùng xử lý quy trình nghiệp vụ thì chia làn **Swimlane (3B Activity)**.\n• **Cách vẽ:** **3A Flowchart** dùng Viên thuốc `⬭` (Đầu/Cuối), Chữ nhật `▭` (Xử lý), **Hình bình hành `▱` (Vào/Ra dữ liệu I/O)**, Hình thoi `◇` (Điều kiện đủ nhãn `Có`/`Không`). **3B Activity** dùng `● → Bo góc → ◇ / Thanh đậm Fork-Join (song song) → ◉` (cấm dùng nhầm `Join` để gộp 2 nhánh `If/Else`!)."
  },
  {
    "id": "sd_state",
    "group": "grp_diagrams",
    "primaryTab": "Tab 04",
    "primaryPageId": "p04_state",
    "code": "SƠ ĐỒ 04",
    "title": "State Diagram (FSM) — Vòng Đời 1 Đối Tượng (● → ENUM → ◉)",
    "tagline": "Khóa chặt vòng đời của 1 đối tượng qua tập trạng thái hữu hạn — chỉ chuyển theo mũi tên hợp lệ, có điều kiện khóa (Guard) và đồng hồ cứu kẹt (Timeout).",
    "whyExists": "Nếu không khóa trạng thái, người dùng bấm nút 'Thử lại' 5 lần liên tục sẽ tạo 5 job AI chạy đúp làm nổ GPU; hoặc máy xử lý cúp điện giữa chừng thì bài cứ xoay vòng `'Đang xử lý'` mãi mãi đến sang năm! **State Machine** khóa chết mọi đường đi sai và gắn đồng hồ tự cứu hộ.",
    "essenceReal": "Là **máy trạng thái hữu hạn (FSM)** khóa cứng cột `recordings.status` vào đúng **5 giá trị `ENUM`** (`uploading → queued → processing → done / failed`) kèm 3 luật sắt: **Single Writer** (mỗi bước chỉ 1 bên được ghi), **Guard** (khóa `WHERE status='failed'`), và **Cron 5p** cứu hộ khi PC GPU cúp điện.",
    "realFlow": [
      "**Khởi tạo (`● → uploading`):** Chỉ khi request `POST /upload [JWT & ≤100MB]` chạm FastAPI thì bản ghi `recordings` mới sinh ra ở `uploading` (trạng thái Local SQLite trên máy nằm trước dấu `●` ở Tab 02–03).",
      "**Vòng đời chính (`uploading → queued → processing → done → ◉`):** FastAPI cất xong MinIO `LPUSH` sang `queued` (`202`) → GPU Worker `BRPOP` đổi `processing` (+ `updated_at=now()`) → chạy xong 4 Trạm AI ghi `1 ACID Tx` sang `done` → chốt `◉ Final State`.",
      "**Nhánh lỗi xuống `failed`:** Lỗi mềm Python (`try/except`) HOẶC PC GPU cúp điện (**`cron_5p_vps [now() - updated_at > 15p]`**) đều đẩy an toàn về `failed` (giữ nguyên `.m4a` trên MinIO + **Checkpoint Trạm 3 Redis 24h**).",
      "**Vòng hồi sinh (`failed → queued`):** Bấm `[↻ Thử lại]` (`POST /retry [status == 'failed' & file MinIO còn sẵn]`) đẩy lại vào Redis (tận dụng Checkpoint 24h nếu có) mà chống bấm đúp."
    ],
    "techChoice": {
      "pick": "PostgreSQL `ENUM` 5 trạng thái + `Cron VPS 5p` (APScheduler) quét `updated_at > 15p`",
      "skip": "Lưu trạng thái bằng chuỗi chữ tự do (`varchar`) hoặc tin tưởng máy GPU tự báo lỗi mọi lúc",
      "why": "`ENUM` khóa cứng không gõ sai chính tả ở tầng DB; còn Cron đặt trên **VPS chạy 24/7** độc lập nên PC GPU ở nhà có mất điện vẫn luôn có người kéo bài kẹt về `failed`.",
      "cost": "Bài bị cúp điện phải đợi tối đa 15–20 phút mới tự chuyển `failed` để bấm chạy lại."
    },
    "svg": "<svg viewBox=\"0 0 800 232\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"UML State Diagram 1 đối tượng recordings.status\">\n  <defs>\n    <marker id=\"m5_gray\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#94a3b8\"/></marker>\n    <marker id=\"m5_cyan\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#38bdf8\"/></marker>\n    <marker id=\"m5_green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#22c55e\"/></marker>\n    <marker id=\"m5_rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fb7185\"/></marker>\n    <marker id=\"m5_gold\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fbbf24\"/></marker>\n  </defs>\n  <rect x=\"8\" y=\"8\" width=\"784\" height=\"216\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n  <circle cx=\"36\" cy=\"76\" r=\"10\" fill=\"#f8fafc\"/><text x=\"36\" y=\"102\" fill=\"#94a3b8\" font-size=\"8.8\" text-anchor=\"middle\">● Đầu</text>\n  <line x1=\"46\" y1=\"76\" x2=\"78\" y2=\"76\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#m5_gray)\"/>\n  <rect x=\"82\" y=\"52\" width=\"118\" height=\"48\" rx=\"10\" fill=\"#0c2d48\" stroke=\"#38bdf8\"/><text x=\"141\" y=\"72\" fill=\"#f8fafc\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">uploading</text><text x=\"141\" y=\"90\" fill=\"#93c5fd\" font-size=\"9\" text-anchor=\"middle\">Ghi: FastAPI</text>\n  <line x1=\"200\" y1=\"76\" x2=\"236\" y2=\"76\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#m5_cyan)\"/>\n  <rect x=\"240\" y=\"52\" width=\"118\" height=\"48\" rx=\"10\" fill=\"#113326\" stroke=\"#34d399\"/><text x=\"299\" y=\"72\" fill=\"#f8fafc\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">queued</text><text x=\"299\" y=\"90\" fill=\"#6ee7b7\" font-size=\"9\" text-anchor=\"middle\">Ghi: FastAPI</text>\n  <line x1=\"358\" y1=\"76\" x2=\"394\" y2=\"76\" stroke=\"#22c55e\" stroke-width=\"2\" marker-end=\"url(#m5_green)\"/>\n  <rect x=\"398\" y=\"52\" width=\"132\" height=\"48\" rx=\"10\" fill=\"#27183d\" stroke=\"#a855f7\"/><text x=\"464\" y=\"72\" fill=\"#f8fafc\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">processing</text><text x=\"464\" y=\"90\" fill=\"#d8b4fe\" font-size=\"9\" text-anchor=\"middle\">Ghi: GPU Worker</text>\n  <line x1=\"530\" y1=\"76\" x2=\"570\" y2=\"76\" stroke=\"#22c55e\" stroke-width=\"2\" marker-end=\"url(#m5_green)\"/>\n  <rect x=\"574\" y=\"52\" width=\"116\" height=\"48\" rx=\"10\" fill=\"#14532d\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"632\" y=\"72\" fill=\"#f8fafc\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">done</text><text x=\"632\" y=\"90\" fill=\"#86efac\" font-size=\"9\" text-anchor=\"middle\">1 ACID + FCM</text>\n  <line x1=\"690\" y1=\"76\" x2=\"730\" y2=\"76\" stroke=\"#22c55e\" stroke-width=\"2\" marker-end=\"url(#m5_green)\"/>\n  <circle cx=\"752\" cy=\"76\" r=\"14\" fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2.2\"/><circle cx=\"752\" cy=\"76\" r=\"8\" fill=\"#22c55e\"/><text x=\"752\" y=\"106\" fill=\"#86efac\" font-size=\"8.8\" text-anchor=\"middle\">◉ Final</text>\n\n  <path d=\"M464 100 L464 148\" stroke=\"#fb7185\" stroke-width=\"2\" marker-end=\"url(#m5_rose)\"/>\n  <text x=\"580\" y=\"130\" fill=\"#fda4af\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">lỗi AI / cron_5p_vps [&gt;15p] / ROLLBACK</text>\n  <rect x=\"394\" y=\"152\" width=\"144\" height=\"48\" rx=\"10\" fill=\"#4c0519\" stroke=\"#fb7185\"/><text x=\"466\" y=\"172\" fill=\"#fecdd3\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">failed ⚠️</text><text x=\"466\" y=\"189\" fill=\"#fda4af\" font-size=\"8.8\" text-anchor=\"middle\">Còn .m4a + Checkpoint 24h</text>\n  <path d=\"M394 176 L299 176 L299 104\" stroke=\"#fbbf24\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#m5_gold)\"/>\n  <rect x=\"132\" y=\"164\" width=\"246\" height=\"24\" rx=\"5\" fill=\"#1e293b\" stroke=\"#fbbf24\"/><text x=\"255\" y=\"180\" fill=\"#fde68a\" font-size=\"9.1\" font-weight=\"700\" text-anchor=\"middle\">POST /retry [status=='failed'] / LPUSH Redis</text>\n</svg>",
    "walkthrough": [
      "**Đi theo đường thẳng trên cùng (`1 → 2 → 3 → Xong`):** Mỗi hộp ghi rõ **đúng 1 người có quyền sửa (`Single Writer`)** để tránh 2 máy ghi đè nhau.",
      "**Nhìn mũi tên nét đứt đỏ đi xuống (`Đang chạy → Lỗi`):** Lỗi phần mềm hoặc **đồng hồ quá giờ (Timeout)** đều đẩy về `Failed`, không bao giờ kẹt mãi.",
      "**Nhìn mũi tên vàng quay ngược (`Lỗi → Đang chờ`):** Chỉ được phép chạy lại nếu vượt qua **Khóa `Guard` (`WHERE status='failed'`)**!"
    ],
    "whenToUse": "Dùng cho mọi đối tượng đi qua nhiều bước xử lý (Đơn hàng, Giao dịch tiền, Bài xử lý AI) để cấm nhảy cóc trạng thái và cấm bị treo mãi mãi khi mất điện.",
    "anatomy": [
      {
        "name": "Tập trạng thái hữu hạn (`ENUM`)",
        "desc": "Liệt kê đủ và khóa cứng danh sách trạng thái bằng `ENUM` ở Database để không bao giờ gõ sai chính tả."
      },
      {
        "name": "Luật 1 Người Ghi (`Single Writer`)",
        "desc": "Mỗi trạng thái chỉ định rõ **đúng 1 tiến trình được phép chuyển tiếp** để 2 máy không ghi đè lẫn nhau."
      },
      {
        "name": "Điều kiện khóa (`Guard`) & Đồng hồ cứu kẹt (`Timeout Rescue`)",
        "desc": "Mọi mũi tên quay lại (Retry) bắt buộc có `Guard` ở tầng SQL; mọi trạng thái đang chạy (`Running`) bắt buộc có đồng hồ ngoài kéo về `Failed` nếu quá hạn."
      },
      {
        "name": "3 Quy tắc vàng của State Diagram (Tránh lỗi nhầm Hành động vs Trạng thái)",
        "desc": "• **Tên ô Trạng thái** phải là danh từ/tính từ chỉ trạng thái DB (`uploading`, `queued`, `processing`, `done`, `failed`) — **KHÔNG** vẽ hành động (`Bấm nút Thử lại`, `Cron 5p`) thành ô trạng thái, mà ghi lên **nhãn mũi tên (Event)** hoặc **Note chú thích nét đứt**!\n• **Chốt rõ `◉ Final State`:** Đánh dấu rõ `done` là trạng thái cuối không bao giờ quay ngược (khác với `failed` vẫn quay lại `queued` qua `POST /retry`)."
      }
    ],
    "pitfalls": [
      {
        "trap": "Tạo ra trạng thái kẹt vĩnh viễn (Zombie State)",
        "fix": "Hỏi ngay: *'Nếu Worker rút nguồn lúc đang ở trạng thái Đang chạy thì ai sẽ giải cứu dòng đó?'* → Phải có Cronjob ngoài theo dõi `updated_at`!"
      }
    ],
    "application": {
      "summary": "Áp dụng State Machine chuẩn vào **vòng đời bài ghi âm (`recordings.status`) ở Tab 04**:",
      "mapping": [
        {
          "orig": "5 Trạng thái hữu hạn (`ENUM`)",
          "ours": "`uploading` → `queued` → `processing` → `done` / `failed` (khóa cứng bằng `recording_status ENUM` trong Postgres)."
        },
        {
          "orig": "Single Writer (Ai được quyền ghi)",
          "ours": "**FastAPI** ghi `uploading → queued` và nút `[Thử lại]`; **GPU Worker** ghi `queued → processing → done/failed`; **Cron VPS** cứu `processing → failed`."
        },
        {
          "orig": "Guard (Khóa chống chạy đúp)",
          "ours": "Nút `[↻ Thử lại]` chạy `UPDATE recordings SET status='queued' WHERE id=$1 AND status='failed'` — bấm 5 lần chỉ sinh 1 job và tận dụng **Checkpoint Trạm 3 (Redis 24h)** nếu đã qua ASR!"
        },
        {
          "orig": "Timeout Rescue (Đồng hồ ngoài)",
          "ours": "**Cron `ghiam_scheduler` trên VPS 24/7** cứ 5 phút quét `status='processing' AND updated_at < NOW() - INTERVAL '15 minutes'` → tự kéo về `failed` (tận dụng Index kép `(status, updated_at)`)."
        }
      ],
      "adaptations": [
        "**Tại sao đặt Cron cứu hộ trên VPS thay vì đặt ngay trên PC GPU?** Vì nếu PC GPU cúp điện hay treo máy thì Cron nằm trên PC GPU cũng chết theo — đặt trên VPS 24/7 mới cứu được PC GPU!"
      ]
    },
    "quickCheck": {
      "q": "Nếu PC GPU đang xử lý bài (`status = 'processing'`) mà bị cúp điện đột ngột, cơ chế nào cứu bài đó không bị treo vĩnh viễn?",
      "a": "**Cron cứu hộ chạy trên máy VPS 24/7** cứ 5 phút quét thấy bài ở trạng thái `processing` quá 15 phút (`updated_at`) sẽ tự đổi về `failed` để người dùng bấm `[Thử lại]`!"
    },
    "targetTabs": [
      {
        "pageId": "p04_state",
        "label": "Áp dụng tại Tab 04 · State Machine →"
      }
    ],
    "diagramQuestion": "Một đối tượng dữ liệu đổi trạng thái hợp lệ ra sao từ lúc sinh ra đến lúc kết thúc?",
    "purposeReal": "**Vẽ ra để làm chi?** Để khóa chặt vòng đời của **đúng 1 đối tượng quan trọng nhất (`recordings.status`)**: cấm nhảy cóc trạng thái bậy, chống bấm đúp sinh trùng 5 job AI, và đảm bảo không có trạng thái nào bị treo kẹt vĩnh viễn khi máy GPU mất điện.",
    "layoutRule": "• **Bố cục:** Chọn **đúng 1 đối tượng duy nhất**; xếp luồng chính từ **Trái sang Phải** (`● → các trạng thái → ◉`); đặt **trạng thái lỗi (`failed`) ở phía dưới** kèm đường vòng **Thử lại**.\n• **Cách vẽ:** Điểm đầu là **chấm đen `●`** (chỉ có mũi tên đi ra); khối bo góc ghi **tên trạng thái khớp 100% ENUM DB** (không ghi tên hành động!); điểm cuối là **chấm có viền `◉`** (chỉ có mũi tên đi vào); trên mũi tên ghi chuẩn **`sự kiện [điều kiện] / hành động`**."
  },
  {
    "id": "sd_erd",
    "group": "grp_diagrams",
    "primaryTab": "Tab 05",
    "primaryPageId": "p02_db_5c",
    "code": "SƠ ĐỒ 05",
    "title": "ERD / Database Schema — 6 Cụm · 19 Bảng · Chân Chim Crow's Foot",
    "tagline": "Chuẩn quốc tế biến yêu cầu nghiệp vụ thành Bảng (Thực thể), Cột (Thuộc tính), 3 kiểu Quan hệ (1-1 · 1-N · N-N) và 3 Luật Xóa bảo vệ dữ liệu.",
    "whyExists": "Nếu cứ nghĩ tới đâu tạo cột tới đó (nhồi nhiều giá trị vào 1 ô, không có Khóa ngoại, xóa tài khoản xóa luôn cả hóa đơn tiền), cơ sở dữ liệu sẽ nhanh chóng bị trùng lặp, rác và mất chứng từ! **Sơ đồ ERD chuẩn 3NF** giúp khóa sạch toàn vẹn dữ liệu ngay từ bản vẽ trước khi gõ dòng SQL đầu tiên.",
    "essenceReal": "Là **bản vẽ thiết kế cấu trúc dữ liệu (Database)** chuẩn **3NF** trước khi gõ SQL: chia 19 bảng vào **6 Cụm nghiệp vụ** để mỗi bảng chỉ có 1 chủ sở hữu, chốt rõ quan hệ `1-1 / 1-N / N-N`, 8 kiểu **`ENUM`** cố định và 3 luật xóa (`CASCADE / SET NULL / RESTRICT`).",
    "realFlow": [
      "**Bước 1 (Chia cụm từ đề bài):** Tách 19 bảng thành 6 Cụm độc lập (`① Định danh → ② Môn học → ③ Bài giảng AI → ④ Slide PDF → ⑤ Kế toán VIP → ⑥ Thi thử RAG`).",
      "**Bước 2 (Nối khóa ngoại & chốt luật xóa):** Gắn mũi tên `1-N` / `1-1` kèm luật xử lý khi xóa cha: dữ liệu con lệ thuộc dùng `CASCADE`, tài liệu cần giữ lại dùng `SET NULL`, chứng từ tiền bạc khóa cứng `RESTRICT`.",
      "**Bước 3 (Viết DBML → Xuất SQL thật):** Viết code `DBML` dán lên `dbdiagram.io` kiểm 0 cảnh báo → chốt thành file **`database/001_schema.sql`** chạy ngay ở Task 01."
    ],
    "techChoice": {
      "pick": "PostgreSQL quan hệ chuẩn `3NF` (19 bảng · 8 ENUM) kết hợp cột `JSONB` cho Mindmap/Câu hỏi",
      "skip": "NoSQL thuần (MongoDB) hoặc gộp nhồi tất cả vào 3–4 bảng khổng lồ",
      "why": "Dữ liệu học tập & hóa đơn VIP có quan hệ chặt (User → Subject → Recording → 4 bảng AI; Order → Subscription) cần khóa ngoại, `ON DELETE RESTRICT` và `ACID` tuyệt đối; chỗ cấu trúc cây động (`mindmap_json`) dùng `JSONB` linh hoạt ngay trong Postgres.",
      "cost": "Thêm cột mới phải tạo file `Alembic Migration` bài bản thay vì ghi tự do như NoSQL."
    },
    "svg": "<svg viewBox=\"0 0 780 232\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cấu trúc chuẩn ERD 1-1 1-N N-N\">\n      <defs>\n        <marker id=\"m3_cyan\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#38bdf8\"/></marker>\n      </defs>\n      <rect x=\"8\" y=\"8\" width=\"764\" height=\"216\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n      <rect x=\"24\" y=\"34\" width=\"180\" height=\"164\" rx=\"8\" fill=\"#133326\" stroke=\"#22c55e\"/>\n      <text x=\"114\" y=\"56\" fill=\"#86efac\" font-size=\"11.2\" font-weight=\"700\" text-anchor=\"middle\">Bảng Cha (Entity A)</text>\n      <line x1=\"24\" y1=\"66\" x2=\"204\" y2=\"66\" stroke=\"#22c55e\"/>\n      <text x=\"36\" y=\"88\" fill=\"#fde68a\" font-size=\"10.8\" font-weight=\"700\">id [PK] (Khóa chính)</text>\n      <text x=\"36\" y=\"110\" fill=\"#e2e8f0\" font-size=\"10.5\">unique_key [UQ, NN]</text>\n      <text x=\"36\" y=\"132\" fill=\"#e2e8f0\" font-size=\"10.5\">status [ENUM cố định]</text>\n      <text x=\"36\" y=\"154\" fill=\"#94a3b8\" font-size=\"10.2\">deleted_at (Xóa mềm)</text>\n      <text x=\"36\" y=\"182\" fill=\"#6ee7b7\" font-size=\"9.5\">1 dòng = 1 đối tượng gốc</text>\n\n      <line x1=\"292\" y1=\"108\" x2=\"208\" y2=\"108\" stroke=\"#38bdf8\" stroke-width=\"2.2\" marker-end=\"url(#m3_cyan)\"/>\n      <rect x=\"214\" y=\"76\" width=\"74\" height=\"20\" rx=\"4\" fill=\"#0f172a\"/><text x=\"251\" y=\"90\" fill=\"#7dd3fc\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">1 ◄── N</text>\n      <text x=\"251\" y=\"124\" fill=\"#93c5fd\" font-size=\"9\" text-anchor=\"middle\">FK trỏ về Cha</text>\n\n      <rect x=\"294\" y=\"34\" width=\"198\" height=\"164\" rx=\"8\" fill=\"#102a43\" stroke=\"#38bdf8\"/>\n      <text x=\"393\" y=\"56\" fill=\"#7dd3fc\" font-size=\"11.2\" font-weight=\"700\" text-anchor=\"middle\">Bảng Con (Entity B)</text>\n      <line x1=\"294\" y1=\"66\" x2=\"492\" y2=\"66\" stroke=\"#38bdf8\"/>\n      <text x=\"306\" y=\"88\" fill=\"#fde68a\" font-size=\"10.8\" font-weight=\"700\">id [PK] (Khóa chính)</text>\n      <text x=\"306\" y=\"110\" fill=\"#38bdf8\" font-size=\"10.8\" font-weight=\"700\">parent_id [FK] → A.id</text>\n      <text x=\"306\" y=\"132\" fill=\"#e2e8f0\" font-size=\"10.5\">thuoc_tinh [NOT NULL]</text>\n      <text x=\"306\" y=\"154\" fill=\"#cbd5e1\" font-size=\"10.2\">INDEX (parent_id)</text>\n      <text x=\"306\" y=\"182\" fill=\"#93c5fd\" font-size=\"9.5\">Luật xóa: CASCADE / RESTRICT</text>\n\n      <rect x=\"520\" y=\"34\" width=\"236\" height=\"164\" rx=\"8\" fill=\"#1f1a12\" stroke=\"#f59e0b\"/>\n      <text x=\"638\" y=\"56\" fill=\"#fde68a\" font-size=\"11.2\" font-weight=\"700\" text-anchor=\"middle\">3 Luật Thiết Kế Chuẩn 3NF</text>\n      <line x1=\"520\" y1=\"66\" x2=\"756\" y2=\"66\" stroke=\"#f59e0b\"/>\n      <text x=\"532\" y=\"88\" fill=\"#e2e8f0\" font-size=\"10.3\">① 1–1: Cột FK gắn thêm [UNIQUE]</text>\n      <text x=\"532\" y=\"110\" fill=\"#e2e8f0\" font-size=\"10.3\">② 1–N: Bảng nhiều (N) giữ cột FK</text>\n      <text x=\"532\" y=\"132\" fill=\"#e2e8f0\" font-size=\"10.3\">③ N–N: Tách thêm bảng trung gian</text>\n      <text x=\"532\" y=\"158\" fill=\"#fcd34d\" font-size=\"10\" font-weight=\"700\">Luật xóa: CASCADE · SET NULL ·</text>\n      <text x=\"532\" y=\"178\" fill=\"#fca5a5\" font-size=\"10\" font-weight=\"700\">RESTRICT (khóa chặt bảng tiền!)</text>\n    </svg>",
    "walkthrough": [
      "**Nhìn Bảng Cha (Trái):** Có khóa chính `id [PK]` làm số căn cước duy nhất; nếu là tài khoản hay hóa đơn nên có `deleted_at` (Xóa mềm).",
      "**Nhìn mũi tên xanh (`1 ◄── N`):** **Bảng Con (Bên Nhiều)** luôn giữ cột khóa ngoại `parent_id [FK]` trỏ ngược về `id` của Bảng Cha — và phải đánh `INDEX` cho cột FK đó!",
      "**Nhìn khung vàng (Phải):** Nhớ nằm lòng 3 kiểu quan hệ (`1-1`, `1-N`, `N-N`) và 3 luật xóa (`CASCADE`, `SET NULL`, `RESTRICT`)."
    ],
    "whenToUse": "Dùng để chốt cấu trúc lưu trữ vật lý trước khi viết câu lệnh SQL (`CREATE TABLE`) — đảm bảo không trùng lặp dữ liệu, không lỗi khóa ngoại và dễ gom cụm thuyết trình.",
    "anatomy": [
      {
        "name": "Khóa chính (`PK`) & Khóa ngoại (`FK`)",
        "desc": "**PK** định danh duy nhất 1 dòng (thường dùng `uuid` chống đoán ID); **FK** nằm ở bảng Con trỏ về PK bảng Cha để DB tự khóa toàn vẹn dữ liệu."
      },
      {
        "name": "3 Kiểu quan hệ (`1-1`, `1-N`, `N-N`)",
        "desc": "**1–1:** Bảng con giữ `FK + UNIQUE`. **1–N:** Bảng nhiều giữ `FK` + đánh `INDEX`. **N–N:** Bắt buộc tách ra 1 bảng trung gian có khóa chính kép `(a_id, b_id)`."
      },
      {
        "name": "Gom Cụm Nghiệp Vụ (`Bounded Context`) & `ENUM`",
        "desc": "Khi hệ thống vượt 10 bảng, phải gom các bảng cùng chức năng vào từng Cụm màu riêng; mọi cột có tập giá trị cố định phải khóa bằng `ENUM` ở tầng DB."
      },
      {
        "name": "Quy tắc vẽ ERD chuẩn Crow's Foot & Bẫy máy móc `updated_at`",
        "desc": "• **Ký hiệu chân chim (Crow's Foot):** Tổng **27 Khóa ngoại SQL** = **24 đường chân chim chính** (`||` 1 bắt buộc · `o|` 0..1 tùy chọn `SET NULL` · `o<` 0..nhiều) + **3 FK phụ về `users (CASCADE)`** ghi thẳng tại cột để hạn chế dây cắt chéo; quan hệ N–N tách bảng trung gian (`subscription_members`).\n• **Không áp dụng máy móc `updated_at` cho mọi bảng:** Chỉ bảng đổi trạng thái (`recordings`) mới cần `updated_at` (cho Cron cứu kẹt `>15p`); bảng bất biến ghi 1 lần (`transcript_lines`, `exam_questions`) KHÔNG cần nhồi thêm cột thừa!"
      }
    ],
    "pitfalls": [
      {
        "trap": "Nhồi nhiều giá trị vào 1 cột chuỗi (phá chuẩn 1NF)",
        "fix": "Tuyệt đối không lưu `'A, B, C'` vào 1 cột text nếu cần lọc/đếm — phải tách thành bảng con 1–N riêng."
      },
      {
        "trap": "Gắn `ON DELETE CASCADE` cho bảng tài chính/hóa đơn",
        "fix": "Mọi bảng chứng từ tiền thật bắt buộc dùng `ON DELETE RESTRICT` kết hợp xóa mềm (`deactivated_at`) để không bao giờ bay mất sổ cái kế toán."
      }
    ],
    "application": {
      "summary": "Áp dụng chuẩn ERD 3NF vào **App Ghi Âm AI (Tab 05)**, ta thiết kế trọn vẹn **6 Cụm Nghiệp Vụ · 19 Bảng · 8 Kiểu ENUM** khớp 100% file `database/001_schema.sql` và `dbdiagram.io`:",
      "mapping": [
        {
          "orig": "Gom Cụm Nghiệp Vụ (`Bounded Context`)",
          "ours": "6 Cụm rõ ràng: **Cụm 1** Người dùng & Thiết bị (2 bảng) · **Cụm 2** Môn học & Từ điển (2) · **Cụm 3** Lõi AI Ghi âm (6) · **Cụm 4** Slide PDF (2) · **Cụm 5** VIP & Dòng tiền (3) · **Cụm 6** Thi thử RAG & Ôn tập (4)."
        },
        {
          "orig": "Quan hệ 1–1 (`FK + UNIQUE`)",
          "ours": "`recordings — ai_outputs` (1 buổi ghi âm có đúng 1 bộ sản phẩm AI) và `orders — subscriptions` (1 hóa đơn mở đúng 1 hợp đồng VIP)."
        },
        {
          "orig": "Quan hệ N–N (Bảng trung gian)",
          "ours": "`subscription_members` với khóa chính kép `(subscription_id, user_id)` giải quyết bài toán Gói Nhóm nhiều sinh viên dùng chung 1 gói VIP."
        },
        {
          "orig": "3 Luật Xóa an toàn",
          "ours": "**CASCADE** cho dữ liệu cá nhân (`subjects`, `transcript_lines`) · **SET NULL** cho `slide_pages.matched_segment_id` & `exam_questions.source_recording_id` · **RESTRICT** khóa cứng `orders` & `subscriptions`."
        }
      ],
      "adaptations": [
        "**Cố tình phá 3NF có kiểm soát (`JSONB`) ở 3 chỗ:** Lưu `mindmap_json`, `options_json`, `weak_chapters_json` bằng kiểu `JSONB` thay vì tách thêm 5–6 bảng vụn, vì App luôn đọc nguyên khối này 1 lần.",
        "**Gộp gọn vào DUY NHẤT 1 bản ERD trên Tab 05:** Nửa trên hiển thị trọn 10 bảng MVP (Cụm 1–3) để code Ngày 1; nửa dưới hiển thị sẵn 9 bảng mở rộng (Cụm 4–6) & bảng 8 ENUM — khớp 100% file `database/001_schema.sql`."
      ]
    },
    "quickCheck": {
      "q": "Trong quan hệ 1–N giữa `users` (1 sinh viên) và `subjects` (nhiều môn học), cột Khóa ngoại (`FK`) đặt ở bảng nào và có cần đánh Index không?",
      "a": "Cột `user_id [FK]` luôn đặt ở **Bảng Bên Nhiều (`subjects`)** trỏ về `users.id`, và **BẮT BUỘC đánh `INDEX(user_id)`** vì PostgreSQL không tự tạo Index cho cột Khóa ngoại!"
    },
    "targetTabs": [
      {
        "pageId": "p02_db_5c",
        "label": "Áp dụng tại Tab 05 · ERD 19 Bảng →"
      }
    ],
    "diagramQuestion": "Hệ thống lưu những dữ liệu gì và các bảng liên kết khóa với nhau ra sao?",
    "purposeReal": "**Vẽ ra để làm chi?** Để chốt cứng toàn bộ **bảng, cột, kiểu dữ liệu, khóa chính (`PK`), khóa ngoại (`FK`) và 3 luật xóa (`CASCADE / SET NULL / RESTRICT`)** trước khi tạo bảng SQL — chống nhồi danh sách phẩy vào 1 ô, chống lệch dữ liệu và bảo vệ tuyệt đối chứng từ tiền bạc.",
    "layoutRule": "• **Bố cục:** Đặt các **bảng trung tâm (`users`, `subjects`, `recordings`) ở giữa**, các bảng chi tiết tỏa ra xung quanh theo từng Cụm sao cho **hạn chế tối đa dây cắt chéo nhau**.\n• **Cách vẽ:** Tên bảng tiếng Anh, số nhiều, `snake_case`; ghi đủ `PK`, `FK`, kiểu dữ liệu & ràng buộc; dùng ký hiệu **chân chim (`||` đúng 1 · `o|` 0 hoặc 1 · `|<` 1..nhiều · `o<` 0..nhiều)**; **cột `FK` luôn nằm ở bảng phía 'Nhiều'**; quan hệ `N–N` bắt buộc tách bảng trung gian."
  },
  {
    "id": "sd_seq",
    "group": "grp_diagrams",
    "primaryTab": "Tab 06",
    "primaryPageId": "p03a_seq_up",
    "code": "SƠ ĐỒ 06",
    "title": "Sequence Diagram — Thứ Tự Gọi API Theo Thời Gian (Sync · Async · alt/opt)",
    "tagline": "Diễn tả cuộc đối thoại từng bước theo trục thời gian từ trên xuống dưới: nét liền là gọi đi, nét đứt là trả về, khung ALT là rẽ nhánh Thành công / Lỗi.",
    "whyExists": "Sơ đồ C4 chỉ cho biết ''ai nối với ai'', KHÔNG cho biết *'bước nào chạy trước, bước nào chạy sau, và nếu bước 5 bị lỗi thì xử lý sao?'*. **Sequence Diagram** giải quyết triệt để chuyện đó bằng trục thời gian chảy từ trên xuống dưới!",
    "essenceReal": "Là **sơ đồ trục thời gian chạy từ TRÊN xuống DƯỚI** qua **6 cột Lifeline** (`App`, `FastAPI`, `Postgres/MinIO`, `Redis`, `GPU Worker`, **`Firebase FCM`**): phân biệt rõ **3 loại mũi tên UML** (`──▶` Đồng bộ · `──>` Bất đồng bộ · `- ->` Trả về) và các khung **`alt` / `opt`**.",
    "realFlow": [
      "**Bước 1 (Pha Sync `<1s` + `opt 5b/5c`):** App `──▶ POST /upload` → FastAPI cất MinIO + Postgres (`uploading`), `──> LPUSH` Redis, đổi `queued` → trả `- -> HTTP 202`. Khi mở Màn 04, khung **`opt` (`5b/5c`)** tự hỏi nhẹ mỗi `10–15s`.",
      "**Bước 2 (Pha Async — GPU Worker kéo `BRPOP`):** PC GPU `──▶ BRPOP` kéo phiếu → đổi `processing` → chạy 4 Trạm AI (**lưu Checkpoint Redis 24h sau Trạm 3**).",
      "**Bước 3 (Khung `alt`):** Thành công → `1 ACID Tx` 4 bảng (`done`) + `──> Push FCM` | Lỗi → `ROLLBACK` + `failed` + `──> Push FCM` retry nhanh từ Checkpoint 24h.",
      "**Bước 4 (Tua loa & Phần B Auth/Webhook):** Mở bài nhận `Presigned URL 60p` tua thẳng `HTTP Range 206`. Phần B: Login `Argon2id` (`alt`: `3a/3b` Redis+200 vs `3c` `401`) → Upsert `/devices` → GĐ 4 Webhook MoMo (`──▶ POST /webhook` + `alt` HMAC `200` vs `400`)."
    ],
    "techChoice": {
      "pick": "Upload bất đồng bộ `HTTP 202` + Redis Queue + `Push FCM` cho tác vụ nặng; `Sync HTTP` cho API nhanh `<1s`",
      "skip": "Bắt kết nối HTTP đứng chờ AI chạy 8 phút (Sync) hoặc App gọi hỏi lặp mỗi 2 giây (`Polling`)",
      "why": "Mạng 4G & Nginx tự cắt kết nối sau 60s (`504 Timeout`), còn hỏi lặp đốt pin điện thoại và xả hàng nghìn request rỗng lên VPS.",
      "cost": "Phải thiết kế thêm bảng trạng thái (`recordings.status`) & cơ chế cứu bài kẹt `>15p`."
    },
    "svg": "<svg viewBox=\"0 0 780 238\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cấu trúc chuẩn Sequence Diagram\">\n      <defs>\n        <marker id=\"m4_cyan\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#38bdf8\"/></marker>\n        <marker id=\"m4_green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#34d399\"/></marker>\n      </defs>\n      <rect x=\"8\" y=\"8\" width=\"764\" height=\"222\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n      <rect x=\"38\" y=\"20\" width=\"132\" height=\"32\" rx=\"6\" fill=\"#0c2d48\" stroke=\"#38bdf8\"/><text x=\"104\" y=\"40\" fill=\"#f8fafc\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">Ứng dụng (Client)</text>\n      <rect x=\"248\" y=\"20\" width=\"132\" height=\"32\" rx=\"6\" fill=\"#113326\" stroke=\"#34d399\"/><text x=\"314\" y=\"40\" fill=\"#f8fafc\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">Máy chủ API</text>\n      <rect x=\"458\" y=\"20\" width=\"132\" height=\"32\" rx=\"6\" fill=\"#3b2610\" stroke=\"#f59e0b\"/><text x=\"524\" y=\"40\" fill=\"#f8fafc\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">Hàng đợi / DB</text>\n      <rect x=\"630\" y=\"20\" width=\"124\" height=\"32\" rx=\"6\" fill=\"#27183d\" stroke=\"#a855f7\"/><text x=\"692\" y=\"40\" fill=\"#f8fafc\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">Máy nền (Worker)</text>\n      <line x1=\"104\" y1=\"52\" x2=\"104\" y2=\"218\" stroke=\"#475569\" stroke-dasharray=\"4 4\"/>\n      <line x1=\"314\" y1=\"52\" x2=\"314\" y2=\"218\" stroke=\"#475569\" stroke-dasharray=\"4 4\"/>\n      <line x1=\"524\" y1=\"52\" x2=\"524\" y2=\"218\" stroke=\"#475569\" stroke-dasharray=\"4 4\"/>\n      <line x1=\"692\" y1=\"52\" x2=\"692\" y2=\"218\" stroke=\"#475569\" stroke-dasharray=\"4 4\"/>\n\n      <line x1=\"104\" y1=\"78\" x2=\"308\" y2=\"78\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#m4_cyan)\"/><text x=\"207\" y=\"71\" fill=\"#bae6fd\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">1. Gửi yêu cầu (Nét liền · Sync)</text>\n      <line x1=\"314\" y1=\"104\" x2=\"518\" y2=\"104\" stroke=\"#34d399\" stroke-width=\"2\" marker-end=\"url(#m4_green)\"/><text x=\"417\" y=\"97\" fill=\"#a7f3d0\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">2. Lưu phiếu &amp; Xếp hàng đợi</text>\n      <line x1=\"314\" y1=\"128\" x2=\"110\" y2=\"128\" stroke=\"#34d399\" stroke-width=\"2\" stroke-dasharray=\"5 3\" marker-end=\"url(#m4_green)\"/><text x=\"207\" y=\"121\" fill=\"#6ee7b7\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">3. Trả HTTP 202 ngay (Nét đứt)</text>\n\n      <rect x=\"288\" y=\"144\" width=\"450\" height=\"68\" rx=\"6\" fill=\"rgba(168,85,247,0.10)\" stroke=\"#a855f7\"/>\n      <rect x=\"288\" y=\"144\" width=\"136\" height=\"19\" rx=\"3\" fill=\"#581c87\"/><text x=\"356\" y=\"157\" fill=\"#f3e8ff\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">KHUNG ALT (IF / ELSE)</text>\n      <text x=\"513\" y=\"179\" fill=\"#86efac\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">[Thành công] COMMIT vào DB → Bắn thông báo xong</text>\n      <line x1=\"296\" y1=\"187\" x2=\"732\" y2=\"187\" stroke=\"#a855f7\" stroke-dasharray=\"4 3\"/>\n      <text x=\"513\" y=\"203\" fill=\"#fca5a5\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">[else: Có lỗi] ROLLBACK sạch → Đánh dấu failed &amp; Dọn rác</text>\n    </svg>",
    "walkthrough": [
      "**Đọc từ TRÊN xuống DƯỚI:** Mỗi cột nét đứt dọc là 1 bên tham gia; mũi tên nằm càng cao thì xảy ra càng sớm (`1 → 2 → 3`).",
      "**Phân biệt nét vẽ:** Mũi tên **nét liền** là lệnh chủ động gọi đi; mũi tên **nét đứt** là câu trả lời quay về (VD: `HTTP 202` trả về `< 1s`).",
      "**Nhìn Khung `ALT` ở đáy:** Luôn kiểm tra đủ cả 2 nửa — trên là khi chạy mượt (`COMMIT`), dưới là khi gặp sự cố (`ROLLBACK`)."
    ],
    "whenToUse": "Dùng cho mọi luồng nghiệp vụ quan trọng có nhiều bên gọi nhau theo đúng thứ tự thời gian (Upload bất đồng bộ, Đăng nhập, Đối soát thanh toán).",
    "anatomy": [
      {
        "name": "Đường sống dọc (`Lifeline`) & Trục thời gian",
        "desc": "Mỗi hệ thống là 1 cột đứng. Thời gian chảy **từ trên xuống dưới** — mũi tên trên luôn chạy trước mũi tên dưới."
      },
      {
        "name": "Nét liền (Call) vs Nét đứt (Return)",
        "desc": "**Nét liền** = Chủ động gửi yêu cầu (`POST`, `SELECT`, `PUSH`). **Nét đứt** = Trả kết quả phản hồi (`HTTP 202`, `JWT`, `JSON`)."
      },
      {
        "name": "Khung `ALT` (Rẽ nhánh Thành công / Lỗi)",
        "desc": "Hộp chia 2 phần bởi đường nét đứt ngang để bắt buộc vẽ cả **Happy Path** lẫn nhánh **`[else: Lỗi]`** — không bao giờ bỏ quên xử lý lỗi."
      },
      {
        "name": "4 Luật sắt của UML Sequence Diagram",
        "desc": "① Thời gian tuyệt đối từ **trên xuống dưới** · ② **Đồng bộ (`──▶` nét liền đầu đặc):** `POST`, `SQL`, `BRPOP`, `POST /webhook` · ③ **Bất đồng bộ (`──>` nét liền đầu hở):** `LPUSH`, **`Push FCM`** · ④ **Trả về (`- ->` nét đứt):** `202`, `200`, `401`, `400` · ⑤ Dùng khung **`alt`** / **`opt`** và **cấm Frontend gọi thẳng Database**!"
      }
    ],
    "pitfalls": [
      {
        "trap": "Vẽ Sync chờ xuyên suốt cho tác vụ nặng > 30 giây",
        "fix": "Bắt buộc cắt đôi bằng `HTTP 202 Accepted` ngay sau khi đẩy Queue để không bao giờ dính lỗi `504 Gateway Timeout`."
      },
      {
        "trap": "Quên vẽ khung `ALT` cho các trường hợp lỗi thật",
        "fix": "Chính nhánh `[else]` là chỗ kỹ sư chứng minh hệ thống không mất dữ liệu hay bị hack khi có sự cố."
      }
    ],
    "application": {
      "summary": "Cấu trúc Sequence Diagram chuẩn được áp dụng ở **2 luồng xương sống** của App Ghi Âm AI:",
      "mapping": [
        {
          "orig": "Tab 06 · Phần A: Upload 202 · opt Polling · AI (6 Lifeline)",
          "ours": "**Bước 1–5:** Upload → MinIO/DB → `──> LPUSH` → `HTTP 202 <1s` + **khung `opt` (`5b/5c` · 10–15s)**. **Bước 6–9:** Worker `──▶ BRPOP` → 4 Trạm AI (**Checkpoint 24h**) → `alt` (`8a/9a` ACID `done` + `──> FCM` vs `8b/9b` ROLLBACK `failed` + `──> FCM`). **Bước 10–12:** GET 4 Tab + `Presigned URL 60p` (`HTTP Range 206`)."
        },
        {
          "orig": "Tab 06 · Phần B: Auth Argon2id & Webhook MoMo (6 Lifeline)",
          "ours": "**Phần B1 (MVP):** Login `Argon2id` → `alt` (**`3a`** Redis Refresh TTL + **`3b`** `200 OK` vs **`3c`** `HTTP 401`) → Upsert `/devices`. **Phần B2 (GĐ 4):** Giá 149k tại Server → MoMo gọi **`──▶ POST /webhook`** → `alt` (`11a–13a` `HMAC-SHA256` + `WHERE status='pending'` ACID + `200` + `──> FCM` vs `11b` `400`)."
        }
      ],
      "adaptations": [
        "**Đánh số liên tục 1 → 12 từ trên xuống:** Giúp khi code Task 04–07, bạn cứ dò từng số trên Sequence là viết khớp từng dòng code `router → service → repo → worker`."
      ]
    },
    "quickCheck": {
      "q": "Trên Sequence Diagram, làm sao nhìn 1 giây biết đâu là bước 'gửi yêu cầu đi' và đâu là bước 'trả kết quả về'?",
      "a": "**Mũi tên nét liền** là chủ động gửi yêu cầu đi (`POST`, `LPUSH`), còn **mũi tên nét đứt** là phản hồi trả kết quả về (`HTTP 202`, `JWT`)!"
    },
    "targetTabs": [
      {
        "pageId": "p03a_seq_up",
        "label": "Áp dụng 2 Phần tại Tab 06 · Sequence →"
      }
    ],
    "diagramQuestion": "Trong một kịch bản, các thành phần gọi nhau theo đúng thứ tự trước–sau nào?",
    "purposeReal": "**Vẽ ra để làm chi?** Các sơ đồ kiến trúc chỉ cho biết 'ai nối với ai', không cho biết 'ai gọi trước, ai gọi sau'. **Sequence Diagram** ép hiện rõ trình tự thời gian từ trên xuống dưới để diệt sạch lỗi **Race Condition** (như đẩy việc vào Redis trước khi cất file xong lên MinIO!) và khóa hợp đồng Request/Response + nhánh lỗi giữa Frontend với Backend.",
    "layoutRule": "• **Bố cục:** Xếp các thành phần tham gia theo **hàng ngang trên đỉnh** theo đúng thứ tự gọi, mỗi thành phần thả **đường đời nét đứt dọc** xuống dưới; thời gian chảy tuyệt đối **từ Trên xuống Dưới**.\n• **Cách vẽ:** **Gọi đồng bộ** = nét liền đầu đặc (`──▶`) · **Đẩy bất đồng bộ** = nét liền đầu hở (`──>`) · **Trả kết quả về** = nét đứt (`- ->`). Dùng khung **`alt`** chia ngăn `[thành công]` / `[else: lỗi]`, và khung **`opt` / `loop`** cho bước tùy chọn (như hỏi trạng thái 10–15s khi đang mở màn chờ)."
  },
  {
    "id": "sd_c4",
    "group": "grp_diagrams",
    "primaryTab": "Tab 07",
    "primaryPageId": "p01_arch",
    "code": "SƠ ĐỒ 07",
    "title": "System Architecture (7A) + AI Pipeline (7B) — Hạ Tầng & Biến Đổi AI",
    "tagline": "Chuẩn quốc tế vẽ bản đồ toàn cảnh hệ thống: chia 3 vùng từ ngoài vào trong, mỗi hộp đủ 3 phần (Tên · Việc · Công nghệ) và mũi tên có hướng + giao thức.",
    "whyExists": "Khi mới học System Design, nhiều bạn vẽ hộp lộn xộn: chỗ thì vẽ bảng DB, chỗ thì vẽ tên hàm code, mũi tên trơn không ghi gửi cái gì — nhìn vào rối mù! **Sơ đồ C4 Container chia 3 vùng** giúp bất kỳ ai nhìn 30 giây cũng nắm được toàn bộ phần mềm có bao nhiêu khối chạy độc lập và chúng nói chuyện với nhau ra sao.",
    "essenceReal": "Là **bản đồ cấp độ Container** (mức 2 trong chuẩn C4 Model): mỗi hộp tương ứng đúng **1 chương trình / dịch vụ / kho dữ liệu chạy độc lập** (App Mobile, Nginx, FastAPI, Redis, GPU Worker, MinIO, PostgreSQL) chia thành 3 vùng từ Trái → Phải, mọi mũi tên bắt buộc ghi rõ **giao thức, cổng & dữ liệu đi qua**.",
    "realFlow": [
      "**7A · Vùng 1 (Public Internet & Cổng biên `:443`):** `App Mobile` / `Web SPA [GĐ 2]` gửi `HTTPS :443` qua `Tường lửa` vào **`Nginx Reverse Proxy (:443)`** (riêng phát loa đi đường nét đứt thẳng **`HTTPS Range 206`** từ App tới `MinIO`).",
      "**7A · Vùng 2 (Mạng kín VPS Docker & PC GPU VPN):** `Nginx` chuyển `HTTP :8000` vào **`FastAPI + Cron VPS`** → việc nhanh trả `<1s`; việc AI đẩy vào **Ống Queue `Redis 7 AOF (:6379)`** → **`PC GPU Worker`** qua `WireGuard VPN` kéo `BRPOP`.",
      "**7A · Vùng 3 (3 Hình trụ kín & Đối tác ngoài):** File nặng vào **`MinIO (:9000)`**, 19 bảng vào **`PostgreSQL 16 (:5432)`**, Vector RAG [GĐ 3] vào **`Qdrant (:6333)`**; thông báo/LLM/thanh toán gọi sang **`Đối tác ngoài (HTTPS TLS 1.3)`**.",
      "**7B · AI Pipeline (Zoom-in PC GPU 8GB):** `.m4a ≤100MB` → `Silero VAD` → `PhoWhisper (subprocess 2GB→0GB)` → `Qwen 4-bit + Checkpoint Redis 24h` → `LLM V5 (≤15p + Pydantic)` → `1 ACID Tx 4 bảng` (+ `finally /tmp`)."
    ],
    "techChoice": {
      "pick": "Kiến trúc 4 Trục: Modular Monolith (`FastAPI`) + Layered 3 tầng + Event-Driven nhẹ (`Redis → GPU`) + 3 Kho kín",
      "skip": "Microservices tách 5–6 server API nhỏ hoặc nhét cả AI vào chung server Backend VPS",
      "why": "MVP tải thấp (`<5 QPS`), chỉ 1 dev code nên 1 Backend chia ngăn sạch là nhanh & dễ debug nhất; tách riêng PC GPU giúp chi phí AI gần ~0đ.",
      "cost": "1 container FastAPI gánh chung 4 ngăn nghiệp vụ (sập tiến trình Python thì cả 4 ngăn cùng dừng) — chỉ tách Microservice khi đội >15 người."
    },
    "svg": "<svg viewBox=\"0 0 780 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cấu trúc chuẩn C4 Container 3 vùng\">\n      <defs>\n        <marker id=\"m2_gold\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fbbf24\"/></marker>\n        <marker id=\"m2_green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#34d399\"/></marker>\n        <marker id=\"m2_cyan\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#38bdf8\"/></marker>\n      </defs>\n      <rect x=\"8\" y=\"8\" width=\"764\" height=\"224\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n      <rect x=\"22\" y=\"24\" width=\"214\" height=\"192\" rx=\"10\" fill=\"#131c2e\" stroke=\"#38bdf8\" stroke-dasharray=\"5 3\"/>\n      <text x=\"129\" y=\"44\" fill=\"#7dd3fc\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">VÙNG 1 · NGƯỜI DÙNG &amp; CỔNG GÁC</text>\n      <rect x=\"38\" y=\"56\" width=\"182\" height=\"50\" rx=\"8\" fill=\"#0c2d48\" stroke=\"#38bdf8\"/><text x=\"129\" y=\"77\" fill=\"#f8fafc\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">Ứng dụng (Mobile / Web)</text><text x=\"129\" y=\"95\" fill=\"#93c5fd\" font-size=\"9.5\" text-anchor=\"middle\">Giao diện · Gọi API</text>\n      <line x1=\"129\" y1=\"106\" x2=\"129\" y2=\"128\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#m2_cyan)\"/>\n      <rect x=\"38\" y=\"132\" width=\"182\" height=\"68\" rx=\"8\" fill=\"#1e293b\" stroke=\"#fbbf24\"/><text x=\"129\" y=\"153\" fill=\"#fde68a\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">Cổng gác (Reverse Proxy)</text><text x=\"129\" y=\"171\" fill=\"#cbd5e1\" font-size=\"9.5\" text-anchor=\"middle\">HTTPS :443 · Chặn spam</text><text x=\"129\" y=\"188\" fill=\"#94a3b8\" font-size=\"9\" text-anchor=\"middle\">Cửa duy nhất ra Internet</text>\n\n      <rect x=\"268\" y=\"24\" width=\"244\" height=\"192\" rx=\"10\" fill=\"#131c2e\" stroke=\"#34d399\" stroke-dasharray=\"5 3\"/>\n      <text x=\"390\" y=\"44\" fill=\"#6ee7b7\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">VÙNG 2 · BỘ NÃO XỬ LÝ &amp; HÀNG ĐỢI</text>\n      <rect x=\"284\" y=\"56\" width=\"212\" height=\"44\" rx=\"8\" fill=\"#113326\" stroke=\"#34d399\"/><text x=\"390\" y=\"75\" fill=\"#ecfdf5\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">Máy chủ API (Backend)</text><text x=\"390\" y=\"92\" fill=\"#6ee7b7\" font-size=\"9.3\" text-anchor=\"middle\">Xử lý việc nhanh (&lt; 1 giây)</text>\n      <line x1=\"390\" y1=\"100\" x2=\"390\" y2=\"114\" stroke=\"#34d399\" stroke-width=\"1.8\" marker-end=\"url(#m2_green)\"/>\n      <rect x=\"284\" y=\"118\" width=\"212\" height=\"32\" rx=\"8\" fill=\"#3b2610\" stroke=\"#f59e0b\"/><text x=\"390\" y=\"138\" fill=\"#fef3c7\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">Hàng đợi (Message Queue)</text>\n      <line x1=\"390\" y1=\"164\" x2=\"390\" y2=\"152\" stroke=\"#fbbf24\" stroke-width=\"1.8\" marker-end=\"url(#m2_gold)\"/>\n      <rect x=\"284\" y=\"164\" width=\"212\" height=\"38\" rx=\"8\" fill=\"#27183d\" stroke=\"#a855f7\"/><text x=\"390\" y=\"181\" fill=\"#f3e8ff\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">Máy chạy nền (Worker)</text><text x=\"390\" y=\"196\" fill=\"#d8b4fe\" font-size=\"9\" text-anchor=\"middle\">Kéo việc nặng xử lý riêng</text>\n\n      <rect x=\"544\" y=\"24\" width=\"214\" height=\"192\" rx=\"10\" fill=\"#131c2e\" stroke=\"#a78bfa\" stroke-dasharray=\"5 3\"/>\n      <text x=\"651\" y=\"44\" fill=\"#c4b5fd\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">VÙNG 3 · KHO LƯU &amp; ĐỐI TÁC</text>\n      <rect x=\"560\" y=\"56\" width=\"182\" height=\"40\" rx=\"8\" fill=\"#172554\" stroke=\"#60a5fa\"/><text x=\"651\" y=\"74\" fill=\"#dbeafe\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">CSDL Quan hệ (SQL DB)</text><text x=\"651\" y=\"89\" fill=\"#93c5fd\" font-size=\"9\" text-anchor=\"middle\">Chữ &amp; số chuẩn ACID</text>\n      <rect x=\"560\" y=\"108\" width=\"182\" height=\"40\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\"/><text x=\"651\" y=\"126\" fill=\"#e0f2fe\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">Kho tệp (Object Storage)</text><text x=\"651\" y=\"141\" fill=\"#7dd3fc\" font-size=\"9\" text-anchor=\"middle\">File nặng (Audio, Ảnh, PDF)</text>\n      <rect x=\"560\" y=\"160\" width=\"182\" height=\"40\" rx=\"8\" fill=\"#312e81\" stroke=\"#818cf8\"/><text x=\"651\" y=\"178\" fill=\"#e0e7ff\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">Dịch vụ ngoài (3rd-Party)</text><text x=\"651\" y=\"193\" fill=\"#c7d2fe\" font-size=\"9\" text-anchor=\"middle\">Thông báo · Thanh toán · AI</text>\n\n      <line x1=\"236\" y1=\"120\" x2=\"264\" y2=\"120\" stroke=\"#fbbf24\" stroke-width=\"2.5\" marker-end=\"url(#m2_gold)\"/>\n      <line x1=\"512\" y1=\"120\" x2=\"540\" y2=\"120\" stroke=\"#34d399\" stroke-width=\"2.5\" marker-end=\"url(#m2_green)\"/>\n    </svg>",
    "walkthrough": [
      "**Bắt đầu từ Vùng 1 (Trái):** Yêu cầu của người dùng từ App/Web đi qua **Cổng gác (Reverse Proxy)** để kiểm ổ khóa HTTPS & chặn spam trước.",
      "**Đi vào Vùng 2 (Giữa):** **Máy chủ API** xử lý việc nhanh (`<1s`), còn việc nặng thả vào **Hàng đợi** để **Máy chạy nền (Worker)** tự kéo về làm riêng.",
      "**Kết thúc ở Vùng 3 (Phải):** Chữ & số cất vào **CSDL SQL**, file nặng cất vào **Kho tệp (Object Storage)**, còn thông báo/thanh toán gọi sang **Dịch vụ ngoài**."
    ],
    "whenToUse": "Dùng làm **bản đồ trung tâm (C4 Level 2 — Container Diagram)** để giải thích toàn hệ thống gồm bao nhiêu khối chạy độc lập và chúng nói chuyện qua giao thức nào.",
    "anatomy": [
      {
        "name": "3 Vùng Không Gian từ Trái → Phải",
        "desc": "**Trái (Biên):** Client & Cổng gác → **Giữa (Xử lý):** API nhanh + Hàng đợi + Worker nặng → **Phải (Lưu trữ & Đối tác):** DB + Kho file + Dịch vụ ngoài."
      },
      {
        "name": "Cấu trúc chuẩn 1 chiếc hộp C4",
        "desc": "Mỗi hộp bắt buộc đủ 3 tầng: **① Tên khối**, **② Nhiệm vụ nghiệp vụ** (chữ sáng), **③ Dòng đáy kỹ thuật** ghi rõ công nghệ, phiên bản & cổng mạng."
      },
      {
        "name": "Mũi tên có hướng & nhãn giao thức",
        "desc": "Cấm vẽ mũi tên trơn! Mỗi đường nối phải có đầu mũi tên rõ chiều chủ động gọi và ghi giao thức (`HTTPS`, `SQL`, `LPUSH`, `BRPOP`)."
      },
      {
        "name": "3 Quy tắc vẽ System Architecture thực chiến",
        "desc": "① **Gom khung bảo mật:** Tách rõ Internet (không tin cậy) ↔ Tường lửa `:443` ↔ Mạng Docker kín ↔ Hầm WireGuard VPN · ② **Ghi rõ giao thức trên mũi tên** (`HTTPS :443`, `HTTP :8000`, `SQL`, `LPUSH/BRPOP`, `UDP :51820`) · ③ **Tách luồng dữ liệu nóng (API) và luồng file tĩnh nặng** (App tải thẳng MinIO qua `Presigned URL + HTTP Range 206`, không đi qua FastAPI) — và cấm vẽ chi tiết cột DB hay dòng code vào sơ đồ kiến trúc!"
      }
    ],
    "pitfalls": [
      {
        "trap": "Nhét chi tiết bảng Database hoặc tên hàm code vào sơ đồ C4",
        "fix": "Sơ đồ C4 chỉ vẽ 1 hộp đại diện cho kho DB — chi tiết 19 bảng phải tách riêng sang sơ đồ ERD để bản vẽ không rối mù."
      },
      {
        "trap": "Vẽ mũi tên 2 chiều mờ nhạt không rõ ai gọi ai",
        "fix": "Luôn vẽ đúng chiều chủ động khởi tạo kết nối (VD: Worker chủ động kéo việc từ Queue)."
      }
    ],
    "application": {
      "summary": "Lắp đúng chuẩn **7A (System Architecture 3 Vùng)** + **7B (AI Pipeline 4 Trạm)** vào **Tab 07**, ta có trọn vẹn kiến trúc thật của App Ghi Âm AI:",
      "mapping": [
        {
          "orig": "7A · Vùng 1: Public Internet & Cổng Biên (:443)",
          "ours": "`App Mobile` (Expo TS + SQLite Offline) · `Web SPA [GĐ 2]` · `Tường lửa :443` · `Nginx Reverse Proxy (:443)` + mũi tên thẳng `HTTPS Range 206` tua loa tới `MinIO`."
        },
        {
          "orig": "7A · Vùng 2: Mạng Kín VPS Docker & PC GPU VPN",
          "ours": "`FastAPI Backend + Cron VPS (:8000)` · **Ống Queue `Redis 7 AOF (:6379)`** (Queue + Refresh TTL + Checkpoint 24h) · `PC GPU Worker [RTX 8GB · WireGuard VPN]`."
        },
        {
          "orig": "7A · Vùng 3: 3 Hình Trụ Kín (Cylinder) & Đối Tác Ngoài",
          "ours": "**3 Hình trụ:** `MinIO (:9000)` · `PostgreSQL 16 (:5432)` · **`Qdrant Vector (:6333 · GĐ 3)`** + khối `Đối tác ngoài` (`Firebase FCM`, `LLM Main API`, `MoMo/VNPay`)."
        },
        {
          "orig": "7B · AI Pipeline (Zoom-in 8GB VRAM) & Hạ Tầng 2 Máy",
          "ours": "6 ô ngang (`Input ≤100MB → VAD → PhoWhisper 2GB→0GB → Qwen + Checkpoint 24h → LLM V5 ≤15p → Output ACID`) + thanh chịu lỗi `finally /tmp` + 3 thẻ Hạ tầng 2 Máy ở đáy."
        }
      ],
      "adaptations": [
        "**Tách biệt rạch ròi MVP vs GĐ 2–4:** Khối nào chạy ngay ở MVP vẽ **viền liền đậm**, khối làm sau (Web Share, Qdrant, MoMo) vẽ **viền nét đứt** để không bao giờ code nhầm sang phần mở rộng.",
        "**Tinh giản cho 1 người:** Gom toàn bộ nghiệp vụ Backend vào 1 khối FastAPI (Modular Monolith) thay vì tách thành 5–6 Microservices."
      ]
    },
    "quickCheck": {
      "q": "Khi vẽ sơ đồ Kiến trúc tổng thể (C4 Container), có nên vẽ chi tiết từng cột của 19 bảng Database vào trong hộp PostgreSQL không?",
      "a": "**KHÔNG!** Sơ đồ C4 chỉ vẽ đúng 1 hộp `PostgreSQL 16` đại diện cho kho lưu trữ, còn chi tiết 19 bảng phải tách sang sơ đồ **ERD** riêng để mỗi trang chỉ giải quyết 1 mức độ zoom!"
    },
    "targetTabs": [
      {
        "pageId": "p01_arch",
        "label": "Áp dụng tại Tab 07 · System Architecture →"
      }
    ],
    "diagramQuestion": "(7A) Hệ thống gồm những khối nào, nối giao thức gì? · (7B) Dữ liệu AI biến đổi qua các bước nào?",
    "purposeReal": "**Vẽ ra để làm chi?** Để nắm toàn cảnh **phần mềm chạy trên mấy máy, vùng mạng nào mở ra Internet (`:443`) vs vùng nào khóa kín nội bộ Docker/VPN** khi triển khai thật (Task 01, 08, 12); đồng thời **tách riêng dải AI Pipeline (7B)** chỉ rõ `Đầu vào → Model [Giới hạn] → Đầu ra → Checkpoint` để không tràn 8GB VRAM và lỗi bước cuối không phải chạy lại GPU từ đầu.",
    "layoutRule": "• **Bố cục 7A (Kiến trúc):** Trái → Phải (`Client → Proxy/API → Queue → Worker → Lưu trữ`); dịch vụ ngoài tách riêng. Dùng **Khung nét đứt** phân vùng mạng, **Chữ nhật** (Service), **Hình trụ Cylinder** (DB/Storage), **Ống** (Queue); mũi tên ghi rõ giao thức, **cấm vẽ biến hay `if/else`**.\n• **Bố cục 7B (AI Pipeline vẽ riêng bên dưới):** Chảy tuần tự qua 4 trạm, mỗi trạm ghi rõ **Input · Model/Công cụ [Giới hạn file/VRAM/token] · Output · Lưu Checkpoint trung gian & xử lý lỗi**."
  },
  {
    "id": "tech_mobile_off",
    "group": "grp_tech",
    "primaryTab": "Tab 02–03",
    "primaryPageId": "p01_userflow",
    "code": "CẤU TRÚC 01",
    "title": "Cấu Trúc Mobile Offline-First, Foreground Service & Retry Backoff",
    "tagline": "Kiến trúc chuẩn giúp ứng dụng di động bất tử trước 2 kẻ thù kinh điển: Hệ điều hành giết app chạy ngầm & Rớt mạng bất chợt.",
    "whyExists": "Trên điện thoại thật, khóa màn hình 5 phút là Android tự tắt app chạy nền (`Doze Mode`), và bước vào giảng đường bê tông là mất sóng 4G! Nếu code kiểu ''thu xong gọi API gửi luôn'', sinh viên sẽ mất trắng cả buổi học 90 phút. **Kiến trúc Offline-First** bảo đảm không bao giờ mất dữ liệu người dùng.",
    "essenceReal": "Là **kiến trúc chống mất dữ liệu trên điện thoại Android** gồm 3 lớp nối tiếp: **`Foreground Service`** chống Android giết mic khi khóa màn hình 90p, **luật `Write-Before-Send`** cất chắc file `.m4a` + bản ghi `pending_uploads` vào **SQLite máy** trước khi đụng mạng, và **bộ tự đồng bộ `Exponential Backoff` + `client_uuid`**.",
    "realFlow": [
      "**Bước 1 (Thu âm bền 90p):** Bấm Ghi âm → bật `FOREGROUND_SERVICE_MICROPHONE` ghim thông báo `'Đang ghi âm...'` → khóa màn hình bỏ túi Android vẫn thu liên tục.",
      "**Bước 2 (Lưu máy trước — `Write-Before-Send`):** Bấm Dừng → nén `.m4a` (~15MB), sinh mã chống trùng **`client_uuid`**, ghi bản ghi + mốc Bookmark vào `pending_uploads` (SQLite).",
      "**Bước 3 (Rẽ nhánh mạng):** Mất 4G giảng đường → giữ nguyên trên máy báo ''Đã lưu an toàn''. Ra ngoài có mạng → tự gửi `POST /upload` kèm `client_uuid`; nếu lỗi mạng đợi giãn **`10s → 30s → 2p`** thử lại.",
      "**Bước 4 (Chốt xóa nháp):** Chỉ khi Server trả chắc chắn **`HTTP 202`** (nhờ `client_uuid` nên gửi lại cũng không trùng bài!) → App mới xóa file tạm / bản nháp trên máy!"
    ],
    "techChoice": {
      "pick": "Android `Foreground Service` + `expo-sqlite` (`Write-Before-Send`) + `Exponential Backoff (10s→30s→2p)` + `client_uuid`",
      "skip": "Thu âm xong gọi API upload thẳng từ RAM (rớt mạng mất trắng bài học 90 phút!)",
      "why": "Giảng đường đại học rất hay mất 4G và sinh viên luôn khóa màn hình bỏ túi — đây là rủi ro kỹ thuật số 1 của cả dự án.",
      "cost": "Bắt buộc test chạy thật trên điện thoại Android cầm tay khóa màn hình 90p (không thể chỉ test trên máy ảo PC)."
    },
    "analogy": "Giống phóng viên đi vào vùng núi mất sóng: cứ thu âm cất chắc vào thẻ nhớ máy (Local SQLite) trước, ra đồng bằng có sóng mới tự gửi về tòa soạn — chỉ xóa thẻ nhớ sau khi tòa soạn xác nhận 'Đã nhận đủ!'.",
    "svg": "<svg viewBox=\"0 0 780 232\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cấu trúc chuẩn Mobile Offline-First và Exponential Backoff\">\n      <defs>\n        <marker id=\"m15_gray\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#94a3b8\"/></marker>\n        <marker id=\"m15_cyan\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#38bdf8\"/></marker>\n        <marker id=\"m15_green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#34d399\"/></marker>\n      </defs>\n      <rect x=\"8\" y=\"8\" width=\"764\" height=\"216\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n      <rect x=\"20\" y=\"38\" width=\"154\" height=\"76\" rx=\"9\" fill=\"#4c0519\" stroke=\"#fb7185\"/><text x=\"97\" y=\"64\" fill=\"#fecdd3\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">1. Foreground Service</text><text x=\"97\" y=\"84\" fill=\"#fda4af\" font-size=\"9.3\" text-anchor=\"middle\">Ghim thông báo OS</text><text x=\"97\" y=\"100\" fill=\"#fda4af\" font-size=\"9.3\" text-anchor=\"middle\">Chống Doze Mode tắt</text>\n      <line x1=\"174\" y1=\"76\" x2=\"204\" y2=\"76\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#m15_gray)\"/>\n\n      <rect x=\"208\" y=\"38\" width=\"154\" height=\"76\" rx=\"9\" fill=\"#1e3a5f\" stroke=\"#38bdf8\"/><text x=\"285\" y=\"64\" fill=\"#f8fafc\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">2. Lưu máy trước</text><text x=\"285\" y=\"84\" fill=\"#93c5fd\" font-size=\"9.3\" text-anchor=\"middle\">File + SQLite cục bộ</text><text x=\"285\" y=\"100\" fill=\"#93c5fd\" font-size=\"9.3\" text-anchor=\"middle\">+ Mã chống trùng UUID</text>\n      <line x1=\"362\" y1=\"76\" x2=\"392\" y2=\"76\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#m15_cyan)\"/>\n\n      <rect x=\"396\" y=\"38\" width=\"174\" height=\"76\" rx=\"9\" fill=\"#3b2610\" stroke=\"#fbbf24\"/><text x=\"483\" y=\"64\" fill=\"#fde68a\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">3. Bộ tự đồng bộ</text><text x=\"483\" y=\"84\" fill=\"#fef3c7\" font-size=\"9.3\" text-anchor=\"middle\">Có sóng tự gửi bù</text><text x=\"483\" y=\"100\" fill=\"#fcd34d\" font-size=\"9.3\" text-anchor=\"middle\">Lỗi → Backoff 10s→30s→2p</text>\n      <line x1=\"570\" y1=\"76\" x2=\"600\" y2=\"76\" stroke=\"#34d399\" stroke-width=\"2\" marker-end=\"url(#m15_green)\"/>\n\n      <rect x=\"604\" y=\"38\" width=\"154\" height=\"76\" rx=\"9\" fill=\"#14532d\" stroke=\"#22c55e\"/><text x=\"681\" y=\"64\" fill=\"#ecfdf5\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">4. Chốt Server ACK</text><text x=\"681\" y=\"84\" fill=\"#86efac\" font-size=\"9.3\" text-anchor=\"middle\">Nhận HTTP 202 xác nhận</text><text x=\"681\" y=\"100\" fill=\"#86efac\" font-size=\"9.3\" text-anchor=\"middle\">Mới xóa nháp trên máy!</text>\n\n      <rect x=\"20\" y=\"138\" width=\"738\" height=\"68\" rx=\"8\" fill=\"#131c2e\" stroke=\"#a855f7\"/>\n      <text x=\"389\" y=\"160\" fill=\"#d8b4fe\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">⚡ TẠI SAO PHẢI CÓ EXPONENTIAL BACKOFF + IDEMPOTENCY KEY (client_uuid)?</text>\n      <text x=\"389\" y=\"180\" fill=\"#e2e8f0\" font-size=\"9.7\" text-anchor=\"middle\">• Exponential Backoff (giãn 10s → 30s → 2p): Không spam liên tục gây hao pin điện thoại và quá tải VPS!</text>\n      <text x=\"389\" y=\"197\" fill=\"#cbd5e1\" font-size=\"9.7\" text-anchor=\"middle\">• Idempotency Key (client_uuid): Rớt mạng ngay lúc Server vừa nhận, gửi lại lần 2 Server nhận ra mã cũ không tạo trùng!</text>\n    </svg>",
    "walkthrough": [
      "**Bước 1 (`Foreground Service`):** Khai báo quyền chạy nổi để hệ điều hành không dám giết app khi người dùng tắt màn hình.",
      "**Bước 2 (`Lưu máy trước`):** Luật vàng **`Write-Before-Send`** — ghi chắc file + mã `client_uuid` vào `SQLite` máy trước khi đụng tới mạng.",
      "**Bước 3 → 4 (`Tự đồng bộ → Chỉ xóa khi nhận ACK`):** Rớt mạng cứ giữ nguyên nháp; có mạng tự gửi kèm giãn thời gian `Exponential Backoff (10s → 30s → 2p)`, chỉ xóa nháp SAU KHI Server báo `HTTP 202`!"
    ],
    "anatomy": [
      {
        "name": "1. Android `Foreground Service` chống `Doze Mode`",
        "desc": "Hệ điều hành di động có **`Doze Mode`** tự đóng băng ứng dụng chạy nền sau vài phút để tiết kiệm pin. Khai báo **`Foreground Service`** (hiện thông báo ghim trên thanh trạng thái) báo hệ điều hành cấm giết tiến trình."
      },
      {
        "name": "2. Luật `Write-Before-Send` với SQLite Cục bộ",
        "desc": "**LUÔN ghi xong file + bản ghi hàng chờ vào SQLite trên máy TRƯỚC**, sau đó mới thử upload — và **CHỈ xóa bản nháp SAU KHI Server chốt ACK (`HTTP 202`)**."
      },
      {
        "name": "3. `Exponential Backoff` (`10s → 30s → 2p`) & `Idempotency Key` (`client_uuid`)",
        "desc": "• **`Exponential Backoff`:** Mỗi lần gửi lỗi, tăng dần thời gian nghỉ (`10s → 30s → 2p`) để không đốt sạch pin điện thoại và không spam server khi mạng chập chờn.\n• **`Idempotency Key` (`client_uuid`):** Gắn 1 mã duy nhất cho từng bản ghi ngay khi bấm Dừng — nếu lần 1 Server đã nhận nhưng rớt mạng lúc trả về, lần 2 gửi lại Server thấy trùng `client_uuid` sẽ trả `202` luôn không tạo bản trùng!"
      }
    ],
    "pitfalls": [
      {
        "trap": "Chỉ test tính năng chạy nền trên máy ảo PC (Emulator)",
        "fix": "Máy ảo không siết pin gắt như điện thoại thật (Xiaomi/Samsung/Oppo) — bắt buộc test chạy thật trên máy cầm tay và khóa màn hình!"
      }
    ],
    "application": {
      "summary": "Lắp nguyên khuôn Mobile Offline-First vào **Task 10 (Ứng dụng Android Expo TS · Tab 01 & Tab 03)**:",
      "mapping": [
        {
          "orig": "Foreground Service",
          "ours": "Khai báo quyền `FOREGROUND_SERVICE_MICROPHONE` trên Android kèm thông báo ghim `'Đang ghi âm bài giảng...'` để thu bền suốt **90 phút** kể cả khi sinh viên tắt màn hình."
        },
        {
          "orig": "Đệm SQLite Offline (Tab 04 & Tab 03)",
          "ours": "Khi bấm Dừng, App nén ngay thành `.m4a` (~15MB) + chốt `recorded_at` & `client_uuid`; nếu giảng đường mất 4G thì cất ngay vào bảng `pending_uploads` của **`expo-sqlite`** kèm danh sách mốc Bookmark (đổ vào `flagged_segments`)!"
        },
        {
          "orig": "Sync Engine (`Exponential Backoff`)",
          "ours": "Mất sóng giảng đường → App báo ''Đã lưu an toàn trên máy''. Khi ra ngoài có 4G/Wi-Fi, tự thử gửi lại theo bậc **`10s → 30s → 2p`** (`Exponential Backoff`) kèm `client_uuid` cho đến khi nhận **`HTTP 202`** mới xóa file tạm / bản nháp SQLite!"
        }
      ],
      "adaptations": [
        "**Tổ chức code Frontend sạch ngang Backend:** Chia `mobile/src/features/` (`auth/`, `subjects/`, `recording/`, `lecture-detail/`) **cấm import chéo**, còn SQLite helper & API client gom về `mobile/src/shared/`."
      ]
    },
    "quickCheck": {
      "q": "Nếu điện thoại vừa gửi xong file `.m4a` lên Server nhưng bị rớt mạng đúng lúc Server đang trả về `HTTP 202`, thì khi App tự gửi lại lần 2 làm sao để không sinh ra 2 buổi học giống hệt nhau?",
      "a": "Nhờ mã **`Idempotency Key` (`client_uuid`)** sinh sẵn trên điện thoại khi bấm Dừng và lưu cột `UNIQUE` trong bảng `recordings` — lần 2 gửi lên Server thấy trùng `client_uuid` nên trả ngay `202` bài cũ mà không tạo bản trùng!"
    },
    "targetTabs": [
      {
        "pageId": "p01_userflow",
        "label": "Áp dụng tại Tab 02 · User Flow →"
      },
      {
        "pageId": "p07_flow",
        "label": "Áp dụng Luồng 1 tại Tab 03 →"
      }
    ]
  },
  {
    "id": "tech_ai_rag",
    "group": "grp_tech",
    "primaryTab": "Tab 03",
    "primaryPageId": "p07_flow",
    "code": "CẤU TRÚC 02",
    "title": "Cấu Trúc Dây Chuyền AI (VRAM Subprocess · Quantization) & RAG",
    "tagline": "Kiến trúc gốc để chạy nhiều mô hình AI nặng trên phần cứng giới hạn VRAM (xả bộ nhớ bằng Subprocess + nén Quantization) và mô hình RAG chống AI bịa kiến thức.",
    "whyExists": "2 bài toán chết người khi làm AI thực chiến: ① Nạp cùng lúc 2 model AI lên card 8GB sẽ văng lỗi **`CUDA OOM`** sập máy ngay lập tức (ngay cả gọi `gc.collect()` trong Python cũng không nhả sạch VRAM!); ② Đưa cả 15 buổi học vào LLM vừa đắt tiền vừa khiến AI bịa kiến thức! Giải pháp là **Subprocess + Quantization** và **RAG**.",
    "essenceReal": "Là **kỷ luật vận hành AI trên card GPU 8GB VRAM tại nhà**: tách Trạm 2 (`PhoWhisper ~2GB`) chạy trong **`subprocess` độc lập** rồi tắt hẳn tiến trình để OS xả sạch VRAM về `0GB` trước khi nạp Trạm 3 (`Qwen2.5-7B nén 4-bit ~5.7GB`), sau đó ép đầu ra Trạm 4 qua **`Pydantic`** lưu DB sạch *(và lên GĐ 3 nối sang **`RAG + Qdrant`** tạo đề thi)*.",
    "realFlow": [
      "**Bước 1 (Trạm 1 CPU):** Tải `.m4a` về `/tmp` → `Silero VAD` (~5MB CPU) cắt đoạn im lặng >500ms, gom cụm ≤20s & lập `Offset Map`.",
      "**Bước 2 (Trạm 2 `subprocess` → Xả về `0GB`):** Chạy `subprocess` nạp PhoWhisper (`INT8`, ~2GB VRAM) + mớm `subject_keywords` → bóc chữ kèm mốc giây → cộng bù `Offset Map` → **tắt hẳn tiến trình con trả sạch VRAM về `0GB`**.",
      "**Bước 3 (Trạm 3 & 4 → Kiểm khuôn):** Nạp Qwen2.5-7B `4-bit` (~5.7GB < 8GB, `temp=0.1`) dọn từ đệm & sửa chữ → Trạm 4 LLM API chia khúc `≤15p` sinh 4 Tab → kiểm **`Pydantic`** → `COMMIT` 1 ACID Tx 4 bảng → `finally` xóa sạch `/tmp`.",
      "**Bước 4 (Mở rộng GĐ 3 — RAG):** Lấy 10–15 buổi sạch đã lưu ở DB trên cắt đoạn (`Chunk`) → số hóa (`Embedding`) lưu Qdrant → rút Top 20–30 đoạn trọng tâm sinh đề thi thử không bịa."
    ],
    "techChoice": {
      "pick": "Hybrid AI: Trạm 1–3 chạy cục bộ trên PC GPU 8GB (`subprocess` + nén `4-bit`, phí ~0đ) + Trạm 4 gọi LLM API giá rẻ (`Prompt V5`)",
      "skip": "Nạp 2 model chung 1 tiến trình Python (văng `CUDA OOM`) hoặc gửi thẳng audio thô lên API trả phí đắt đỏ",
      "why": "Vừa né sạch lỗi tràn 8GB VRAM, vừa triệt tiêu 95% chi phí xử lý âm thanh, lại vẫn giữ chất lượng Mindmap & Câu hỏi đỉnh cao ở Trạm 4.",
      "cost": "Tốc độ xử lý tuần tự 6–8 phút/buổi trên 1 card 8GB (vẫn đạt chuẩn SLA ≤10 phút)."
    },
    "analogy": "Card GPU VRAM nhỏ giống mặt bàn bếp gọn: không đặt cùng lúc 2 cái nồi lớn được — phải nấu xong nồi 1, nhấc hẳn nồi 1 khỏi bàn (tắt tiến trình trả sạch 0GB) rồi mới đặt nồi 2 lên!",
    "svg": "<svg viewBox=\"0 0 780 288\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cấu trúc chuẩn quản lý VRAM AI Pipeline MVP và Mở rộng RAG GĐ 3\">\n      <defs>\n        <marker id=\"m16_cyan\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#38bdf8\"/></marker>\n        <marker id=\"m16_ind\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#818cf8\"/></marker>\n        <marker id=\"m16_green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#34d399\"/></marker>\n        <marker id=\"m16_rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fb7185\"/></marker>\n        <marker id=\"m16_gold\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fbbf24\"/></marker>\n      </defs>\n      <rect x=\"8\" y=\"8\" width=\"764\" height=\"272\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n      <text x=\"24\" y=\"30\" fill=\"#d8b4fe\" font-size=\"10.6\" font-weight=\"700\">1. DÂY CHUYỀN AI LÕI MVP (TAB 10 · SUBPROCESS XẢ SẠCH VRAM + NÉN QUANTIZATION)</text>\n      <line x1=\"24\" y1=\"46\" x2=\"756\" y2=\"46\" stroke=\"#fb7185\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\"/>\n      <text x=\"750\" y=\"42\" fill=\"#fda4af\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"end\">Giới hạn cứng 8GB VRAM (Vượt trần = CUDA OOM sập máy!)</text>\n      <rect x=\"24\" y=\"94\" width=\"124\" height=\"36\" rx=\"6\" fill=\"#1e293b\" stroke=\"#38bdf8\"/><text x=\"86\" y=\"116\" fill=\"#bae6fd\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">Bước 1: Tiền xử lý</text>\n      <line x1=\"148\" y1=\"112\" x2=\"164\" y2=\"112\" stroke=\"#38bdf8\" stroke-width=\"1.8\" marker-end=\"url(#m16_cyan)\"/>\n      <rect x=\"168\" y=\"80\" width=\"146\" height=\"50\" rx=\"6\" fill=\"#113326\" stroke=\"#34d399\"/><text x=\"241\" y=\"102\" fill=\"#d1fae5\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">Bước 2: Model A (INT8)</text><text x=\"241\" y=\"119\" fill=\"#6ee7b7\" font-size=\"9\" text-anchor=\"middle\">Chạy Subprocess riêng</text>\n      <line x1=\"314\" y1=\"112\" x2=\"328\" y2=\"112\" stroke=\"#fb7185\" stroke-width=\"1.8\" marker-end=\"url(#m16_rose)\"/>\n      <rect x=\"332\" y=\"104\" width=\"76\" height=\"24\" rx=\"4\" fill=\"#4c0519\" stroke=\"#fb7185\"/><text x=\"370\" y=\"120\" fill=\"#fecdd3\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">TẮT → 0GB</text>\n      <line x1=\"408\" y1=\"112\" x2=\"422\" y2=\"112\" stroke=\"#34d399\" stroke-width=\"1.8\" marker-end=\"url(#m16_green)\"/>\n      <rect x=\"426\" y=\"54\" width=\"160\" height=\"76\" rx=\"6\" fill=\"#27183d\" stroke=\"#a855f7\"/><text x=\"506\" y=\"82\" fill=\"#f3e8ff\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">Bước 3: Model B (4-bit)</text><text x=\"506\" y=\"100\" fill=\"#d8b4fe\" font-size=\"9\" text-anchor=\"middle\">Nén Quantization vừa trần</text><text x=\"506\" y=\"116\" fill=\"#cbd5e1\" font-size=\"8.8\" text-anchor=\"middle\">Temp thấp (chống bịa)</text>\n      <line x1=\"586\" y1=\"112\" x2=\"600\" y2=\"112\" stroke=\"#34d399\" stroke-width=\"1.8\" marker-end=\"url(#m16_green)\"/>\n      <rect x=\"604\" y=\"80\" width=\"152\" height=\"50\" rx=\"6\" fill=\"#3b2610\" stroke=\"#fbbf24\"/><text x=\"680\" y=\"102\" fill=\"#fef3c7\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">Bước 4: Kiểm khuôn</text><text x=\"680\" y=\"119\" fill=\"#fcd34d\" font-size=\"9\" text-anchor=\"middle\">Pydantic → Lưu DB sạch</text>\n\n      <path d=\"M 680 130 L 680 156 L 90 156 L 90 198\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"1.8\" stroke-dasharray=\"5 3\" marker-end=\"url(#m16_gold)\"/>\n      <text x=\"390\" y=\"151\" fill=\"#fde68a\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">Lên GĐ 3 (Thi thử): Lấy chính 10–15 buổi học sạch từ DB trên đem nhúng sang dây chuyền RAG bên dưới ↓</text>\n\n      <text x=\"112\" y=\"185\" fill=\"#7dd3fc\" font-size=\"10.6\" font-weight=\"700\">2. MỞ RỘNG GĐ 3 · KIẾN TRÚC RAG (TRA CỨU NGỮ NGHĨA RỒI MỚI ĐƯA LLM TẠO ĐỀ THI)</text>\n      <rect x=\"22\" y=\"202\" width=\"136\" height=\"58\" rx=\"7\" fill=\"#0c2d48\" stroke=\"#38bdf8\"/><text x=\"90\" y=\"225\" fill=\"#f8fafc\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">1. Cắt đoạn (Chunk)</text><text x=\"90\" y=\"243\" fill=\"#93c5fd\" font-size=\"9.1\" text-anchor=\"middle\">Tách bài sạch thành khúc</text>\n      <line x1=\"158\" y1=\"231\" x2=\"180\" y2=\"231\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#m16_cyan)\"/>\n      <rect x=\"184\" y=\"202\" width=\"146\" height=\"58\" rx=\"7\" fill=\"#1e1b38\" stroke=\"#818cf8\"/><text x=\"257\" y=\"225\" fill=\"#f8fafc\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">2. Số hóa (Embedding)</text><text x=\"257\" y=\"243\" fill=\"#c7d2fe\" font-size=\"9.1\" text-anchor=\"middle\">Đổi chữ → Dãy số Vector</text>\n      <line x1=\"330\" y1=\"231\" x2=\"352\" y2=\"231\" stroke=\"#818cf8\" stroke-width=\"2\" marker-end=\"url(#m16_ind)\"/>\n      <rect x=\"356\" y=\"202\" width=\"164\" height=\"58\" rx=\"7\" fill=\"#113326\" stroke=\"#34d399\"/><text x=\"438\" y=\"225\" fill=\"#f8fafc\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">3. Kho Vector DB</text><text x=\"438\" y=\"243\" fill=\"#6ee7b7\" font-size=\"9.1\" text-anchor=\"middle\">Tìm Top-K đoạn sát ý nhất</text>\n      <line x1=\"520\" y1=\"231\" x2=\"542\" y2=\"231\" stroke=\"#34d399\" stroke-width=\"2\" marker-end=\"url(#m16_green)\"/>\n      <rect x=\"546\" y=\"202\" width=\"212\" height=\"58\" rx=\"7\" fill=\"#3b2610\" stroke=\"#fbbf24\"/><text x=\"652\" y=\"225\" fill=\"#fef3c7\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">4. LLM Sinh Đề Có Nguồn</text><text x=\"652\" y=\"243\" fill=\"#fcd34d\" font-size=\"9.1\" text-anchor=\"middle\">Chỉ dựa trên Top-K đó (cấm bịa!)</text>\n    </svg>",
    "walkthrough": [
      "**Nửa trên — MVP chạy thật tại Tab 03 (`Kỷ luật 8GB VRAM`):** Chạy Model A (`PhoWhisper`) trong `Subprocess` riêng → **Tắt hẳn tiến trình xả VRAM về `0GB`** → mới nạp Model B (`Qwen 4-bit`) vừa khít dưới đường đỏ giới hạn → kiểm khuôn `Pydantic` rồi lưu DB sạch!",
      "**Mũi tên vàng nét đứt (Nối MVP → GĐ 3):** Tab 03 MVP dừng ở việc lưu DB sạch từng buổi; sang **GĐ 3 (Phòng thi thử)**, hệ thống lấy chính 10–15 buổi sạch đã lưu ở DB trên đưa vào dây chuyền **RAG** bên dưới.",
      "**Nửa dưới — Mở rộng GĐ 3 (`RAG 1 → 2 → 3 → 4`):** Cắt đoạn (`Chunking`) → đổi thành số (`Embedding`) → cất vào `Qdrant Vector DB` → khi tạo đề thi chỉ lôi đúng Top-K đoạn trọng tâm mớm cho LLM!"
    ],
    "anatomy": [
      {
        "name": "1. Cô lập VRAM bằng `Subprocess` (thay vì `gc.collect()`)",
        "desc": "Các framework GPU (PyTorch/CUDA) thường giữ lại bộ nhớ đã cấp phát dù biến Python đã bị xóa. Chạy Model A trong 1 **tiến trình hệ điều hành con (`subprocess`)** đảm bảo khi tiến trình tắt, hệ điều hành thu hồi sạch 100% VRAM về `0GB`!"
      },
      {
        "name": "2. Kỹ thuật nén `Quantization` (`INT8 / 4-bit`)",
        "desc": "Giảm độ chính xác trọng số từ 16-bit xuống 4-bit/8-bit giúp thu nhỏ kích thước mô hình gấp 3–4 lần (14GB → ~5.7GB) mà chất lượng giữ lại > 97%."
      },
      {
        "name": "3. Cấu trúc `RAG` (GĐ 3 — Tra cứu ngữ nghĩa rồi mới hỏi LLM)",
        "desc": "Thay vì nhồi hàng trăm trang tài liệu vượt giới hạn context của LLM, `RAG` cắt đoạn (`Chunking`) → đổi thành `Vector` (`Embedding`) lưu vào `Vector DB` → mỗi lần hỏi chỉ rút đúng `Top-K` đoạn sát ý nhất đưa cho AI kèm yêu cầu trích nguồn."
      }
    ],
    "pitfalls": [
      {
        "trap": "Tin mù quáng chuỗi JSON do LLM sinh ra",
        "fix": "LLM có thể quên ngoặc hoặc bịa số liệu → bắt buộc ép qua cổng kiểm chuẩn **`Schema Validator` (`Pydantic`)** trước khi lưu vào Database."
      },
      {
        "trap": "Quên dọn file tạm trong `/tmp` khi Pipeline văng lỗi",
        "fix": "Đặt lệnh xóa file tạm trong khối **`finally`** để dù thành công hay lỗi thì ổ cứng máy Worker không bao giờ bị đầy tràn."
      }
    ],
    "application": {
      "summary": "Lắp chuẩn cô lập VRAM + Quantization + RAG vào **4 Trạm AI trên PC 8GB VRAM (Tab 03 & Task 05–07)** của App Ghi Âm AI:",
      "mapping": [
        {
          "orig": "Bước 1 · Tiền xử lý",
          "ours": "**Trạm 1 · Silero VAD (~5MB CPU):** Cắt bỏ đoạn im lặng giữa buổi giảng nhưng lưu **`Offset Map`** để cộng bù lại đúng mốc mili-giây gốc!"
        },
        {
          "orig": "Bước 2 · Model A (`INT8` + `Subprocess`)",
          "ours": "**Trạm 2 · PhoWhisper (`faster-whisper int8`, ~2.0GB):** Chạy trong `subprocess` riêng bóc lời Việt–Anh kèm mốc thời gian, xong việc tắt tiến trình xả sạch VRAM về **`0GB`**!"
        },
        {
          "orig": "Bước 3 · Model B (`4-bit Quantization`)",
          "ours": "**Trạm 3 · Qwen2.5-7B 4-bit (~5.7GB < 8GB):** Lọc bỏ từ đệm ('ờ, à, thì, là'), thêm dấu câu & dùng `subject_keywords` sửa chữ nghe nhầm theo ID dòng ở `temperature=0.1` (giữ 100% mốc giây, cấm bịa thêm ý)."
        },
        {
          "orig": "Bước 4 · Kiểm khuôn (`Schema Validator`)",
          "ours": "**Trạm 4 · LLM API (`Prompt V5`) + `Pydantic`:** Cắt bài theo từng khúc ≤15p để không mờ chi tiết, sinh đủ 4 Tab ('Tóm tắt · Chi tiết · Mindmap JSON · Câu hỏi'), qua KCS `Pydantic` rồi `COMMIT` 1 lượt."
        },
        {
          "orig": "Kiến trúc `RAG` (GĐ 3 — Thi thử)",
          "ours": "Nhúng 10–15 buổi học của cả môn vào **Qdrant Vector DB** → khi sinh viên bấm ''Tạo đề thi thử'', RAG rút Top 20–30 đoạn trọng tâm sinh đề kèm chỉ điểm chương yếu (`weak_chapters_json`)."
        }
      ],
      "adaptations": [
        "**Chừa khe linh hoạt giữa Local vs Cloud:** Trạm 1–3 chạy miễn phí tại PC nhà (0đ phí bóc băng), chỉ Trạm 4 gọi LLM API giá rẻ (vài trăm đồng/buổi) để chất lượng Mindmap & Câu hỏi đạt đỉnh!"
      ]
    },
    "quickCheck": {
      "q": "Tại sao Trạm 2 (PhoWhisper) phải chạy trong 1 `subprocess` riêng thay vì gọi `del model` và `gc.collect()` ngay trong cùng tiến trình Python?",
      "a": "Vì PyTorch/CUDA hay giữ lại bộ nhớ cache trên card GPU dù biến Python đã xóa — chỉ khi **tắt hẳn tiến trình hệ điều hành (`subprocess` exit)** thì OS mới thu hồi sạch 100% VRAM về `0GB` để Trạm 3 (`5.7GB`) không bị tràn trần 8GB!"
    },
    "targetTabs": [
      {
        "pageId": "p07_flow",
        "label": "Áp dụng Luồng 3 & 4 tại Tab 03 →"
      },
      {
        "pageId": "p02_db_5c",
        "label": "Xem bảng AI & RAG tại Tab 05 →"
      }
    ]
  },
  {
    "id": "tech_db_btree",
    "group": "grp_tech",
    "primaryTab": "Tab 05",
    "primaryPageId": "p02_db_5c",
    "code": "CẤU TRÚC 03",
    "title": "Cấu Trúc Ruột Database (Cây B-Tree Index · ACID & Row Lock)",
    "tagline": "3 cơ chế lõi bên trong PostgreSQL: cây B-Tree tìm 1 triệu dòng mất 3 bước nhảy, giao dịch ACID chống dữ liệu nửa vời và khóa dòng Row Lock chống bắn đúp.",
    "whyExists": "Khi bảng chỉ có 50 dòng, truy vấn không Index vẫn nhanh nên người mới hay chủ quan. Nhưng khi bảng lên hàng trăm nghìn dòng, thiếu **`B-Tree Index`** sẽ làm DB phải đọc từng dòng từ đầu tới cuối (**`Seq Scan`**) làm chậm cứng app! Còn thiếu **`ACID` & `Row Lock`** sẽ khiến dữ liệu lưu nửa vời khi lỗi giữa chừng hoặc cộng VIP 2 lần khi Webhook bắn đúp.",
    "essenceReal": "Là **3 cơ chế lõi bên trong PostgreSQL**: **(1) Cây `B-Tree Index`** sắp sẵn dữ liệu thành mục lục 3 tầng để tìm trong ~1ms (tuân thủ luật Trái-Qua-Phải `Leftmost Prefix`); **(2) Giao dịch `ACID`** gom nhiều lệnh ghi thành 1 khối trọn vẹn; **(3) Khóa dòng `Row Lock`** chặn 2 yêu cầu đến cùng 1 mili-giây ghi đè nhau.",
    "realFlow": [
      "**Luồng 1 (Tra nhanh Index kép):** Cron VPS 5p chạy `WHERE status='processing' AND updated_at < NOW()-15m` → Postgres đi từ Gốc → Nhánh → Lá trên cây `B-Tree (status, updated_at)` nhảy thẳng tới dòng kẹt (~1ms) thay vì quét toàn bảng.",
      "**Luồng 2 (Ghi trọn gói `ACID`):** GPU Worker mở `BEGIN` → ghi đủ 4 bảng (`transcript_lines`, `ai_outputs`, `recording_questions`, `flagged_segments`) + đổi `status='done'` → `COMMIT`. Lỗi ở bảng thứ 3 → **`ROLLBACK` sạch** cả 2 bảng đầu!",
      "**Luồng 3 (Chống bắn đúp `Row Lock`):** 2 Webhook MoMo tới cùng 1 mili-giây chạy `UPDATE orders SET status='paid' WHERE id=$1 AND status='pending'` → luồng 1 khóa dòng sửa thành `paid` (1 dòng) → luồng 2 chờ xong thấy điều kiện không khớp (`0 dòng`) tự dừng!"
    ],
    "techChoice": {
      "pick": "Đánh `B-Tree Index` có chọn lọc trên mọi khóa ngoại (`FK`) & 2 Index kép (`(status, updated_at)`, `(user_id, next_review_at)`) + bọc `ACID` khi ghi nhiều bảng",
      "skip": "Đánh Index bừa lên tất cả các cột hoặc ghi rời từng bảng không bọc Transaction",
      "why": "PostgreSQL KHÔNG tự đánh Index cho cột `FK`; đánh đúng cột hay lọc giúp đọc siêu nhanh ~1ms mà không làm chậm tốc độ ghi `INSERT/UPDATE`.",
      "cost": "Mỗi Index tốn thêm chút dung lượng đĩa và công sắp xếp lại cây mỗi khi thêm/xóa dòng."
    },
    "analogy": "B-Tree Index giống mục lục phân tầng của cuốn từ điển 1.000 trang (Chữ A–Z → Trang đầu → Dòng cụ thể): lật đúng 3 lần là thấy thay vì đọc lần lượt từ trang 1 tới trang 1.000.",
    "svg": "<svg viewBox=\"0 0 780 256\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cấu trúc chuẩn cây B-Tree Index ACID và Row Lock\">\n      <defs>\n        <marker id=\"m12_cyan\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#38bdf8\"/></marker>\n        <marker id=\"m12_green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#34d399\"/></marker>\n      </defs>\n      <rect x=\"8\" y=\"8\" width=\"764\" height=\"240\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n      <text x=\"24\" y=\"31\" fill=\"#7dd3fc\" font-size=\"11\" font-weight=\"700\">1. CÂY CÂN BẰNG B-TREE INDEX (TÌM 1.000.000 DÒNG CHỈ MẤT 3 BƯỚC NHẢY!)</text>\n      <rect x=\"255\" y=\"40\" width=\"270\" height=\"32\" rx=\"7\" fill=\"#1e3a5f\" stroke=\"#38bdf8\"/><text x=\"390\" y=\"60\" fill=\"#f8fafc\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">Nút Gốc (Root): [ 1..500k | 500k..1M ]</text>\n      <line x1=\"330\" y1=\"72\" x2=\"210\" y2=\"96\" stroke=\"#38bdf8\" stroke-width=\"1.8\" marker-end=\"url(#m12_cyan)\"/>\n      <line x1=\"450\" y1=\"72\" x2=\"570\" y2=\"96\" stroke=\"#38bdf8\" stroke-width=\"1.8\" marker-end=\"url(#m12_cyan)\"/>\n      <rect x=\"95\" y=\"98\" width=\"220\" height=\"30\" rx=\"6\" fill=\"#113326\" stroke=\"#34d399\"/><text x=\"205\" y=\"117\" fill=\"#d1fae5\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">Nhánh 1: [1..250k | 250k..500k]</text>\n      <rect x=\"465\" y=\"98\" width=\"220\" height=\"30\" rx=\"6\" fill=\"#113326\" stroke=\"#34d399\"/><text x=\"575\" y=\"117\" fill=\"#d1fae5\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">Nhánh 2: [500k..750k | 750k..1M]</text>\n      <line x1=\"160\" y1=\"128\" x2=\"112\" y2=\"148\" stroke=\"#34d399\" stroke-width=\"1.6\" marker-end=\"url(#m12_green)\"/>\n      <line x1=\"250\" y1=\"128\" x2=\"294\" y2=\"148\" stroke=\"#34d399\" stroke-width=\"1.6\" marker-end=\"url(#m12_green)\"/>\n      <line x1=\"530\" y1=\"128\" x2=\"486\" y2=\"148\" stroke=\"#34d399\" stroke-width=\"1.6\" marker-end=\"url(#m12_green)\"/>\n      <line x1=\"620\" y1=\"128\" x2=\"668\" y2=\"148\" stroke=\"#34d399\" stroke-width=\"1.6\" marker-end=\"url(#m12_green)\"/>\n      <rect x=\"28\" y=\"150\" width=\"166\" height=\"28\" rx=\"5\" fill=\"#1e293b\" stroke=\"#64748b\"/><text x=\"111\" y=\"168\" fill=\"#cbd5e1\" font-size=\"9.8\" text-anchor=\"middle\">Lá 1 → Vị trí trên đĩa</text>\n      <rect x=\"212\" y=\"150\" width=\"166\" height=\"28\" rx=\"5\" fill=\"#1e293b\" stroke=\"#64748b\"/><text x=\"295\" y=\"168\" fill=\"#cbd5e1\" font-size=\"9.8\" text-anchor=\"middle\">Lá 2 → Vị trí trên đĩa</text>\n      <rect x=\"402\" y=\"150\" width=\"166\" height=\"28\" rx=\"5\" fill=\"#3b2610\" stroke=\"#fbbf24\"/><text x=\"485\" y=\"168\" fill=\"#fde68a\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">Lá 3 → Trúng ngay dòng!</text>\n      <rect x=\"586\" y=\"150\" width=\"166\" height=\"28\" rx=\"5\" fill=\"#1e293b\" stroke=\"#64748b\"/><text x=\"669\" y=\"168\" fill=\"#cbd5e1\" font-size=\"9.8\" text-anchor=\"middle\">Lá 4 → Vị trí trên đĩa</text>\n\n      <rect x=\"22\" y=\"192\" width=\"736\" height=\"44\" rx=\"8\" fill=\"#1e1b38\" stroke=\"#818cf8\"/>\n      <text x=\"390\" y=\"211\" fill=\"#e0e7ff\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">2. BẢO VỆ DỮ LIỆU: GIAO DỊCH ACID (4 CHỮ A-C-I-D) + KHÓA DÒNG (ROW LOCK)</text>\n      <text x=\"390\" y=\"228\" fill=\"#cbd5e1\" font-size=\"9.5\" text-anchor=\"middle\">Ghi trọn gói COMMIT · Lỗi 1 lệnh → ROLLBACK sạch · Khóa từng dòng chống 2 giao dịch bắn đúp ghi đè!</text>\n    </svg>",
    "walkthrough": [
      "**Bước 1 (`Nút Gốc`):** Muốn tìm dòng số `600.000`, DB nhìn Nút Gốc thấy `600k > 500k` → lập tức bỏ luôn nửa triệu dòng bên trái!",
      "**Bước 2 → 3 (`Nhánh 2 → Lá 3`):** Tiếp tục chia đôi thêm 2 nhịp là trỏ thẳng tới đúng địa chỉ trên ổ cứng — tổng cộng chỉ tốn **3 bước nhảy** thay vì quét 1 triệu dòng!",
      "**Hộp tím ở đáy (`ACID + Row Lock`):** Đảm bảo ghi nhiều bảng thành 1 khối trọn vẹn (lỗi 1 chỗ hủy cả khối) và 2 yêu cầu cùng chạm 1 dòng trong 1 mili-giây không đè nhau."
    ],
    "anatomy": [
      {
        "name": "1. Cây cân bằng `B-Tree` & Quy tắc Trái-Qua-Phải (`Leftmost Prefix`)",
        "desc": "Cây `B-Tree` luôn sắp xếp giá trị tăng dần. Với Index kép `(A, B)`, DB sắp theo `A` trước rồi mới tới `B` — nên lọc `WHERE A=... AND B < ...` bay siêu nhanh, còn lọc mỗi `B` bỏ qua `A` thì Index kép **vô tác dụng**!"
      },
      {
        "name": "2. 4 tính chất `A-C-I-D` của Giao dịch (`Transaction`)",
        "desc": "**A (Atomicity):** Được ăn cả ngã về không (lỗi 1 lệnh là `ROLLBACK` sạch) · **C (Consistency):** Luôn tuân thủ khóa ngoại/ENUM · **I (Isolation):** Giao dịch chạy song song không dẫm chân nhau · **D (Durability):** Đã `COMMIT` thì ghi bền xuống ổ cứng, khởi động lại máy không mất!"
      },
      {
        "name": "3. Khóa dòng (`Row Lock` / `Row-Level Locking`) chống tranh chấp",
        "desc": "Khi 2 yêu cầu cùng chạm vào 1 dòng trong cùng 1 mili-giây (`Race Condition`), DB tự khóa chặt đúng dòng đó — ai tới trước cập nhật được `1 dòng`, ai tới sau thấy điều kiện không khớp (`0 dòng`) nên tự dừng an toàn."
      }
    ],
    "pitfalls": [
      {
        "trap": "Đánh Index bừa bãi lên mọi cột trong bảng",
        "fix": "Mỗi Index là 1 cây `B-Tree` phải sắp xếp lại mỗi khi `INSERT/UPDATE/DELETE` → quá nhiều Index làm thao tác ghi chậm rì và phình ổ cứng."
      },
      {
        "trap": "Tưởng PostgreSQL tự đánh Index cho cột Khóa ngoại (`FK`)",
        "fix": "PostgreSQL chỉ tự tạo Index cho `PK` và `UNIQUE`, **KHÔNG tự tạo cho `FK`** — thiếu Index trên cột FK sẽ làm quét toàn bảng (`Seq Scan`)."
      }
    ],
    "application": {
      "summary": "Áp dụng trực tiếp cơ chế `B-Tree Index`, `ACID` và `Row Lock` vào **19 Bảng PostgreSQL 16 (Tab 05)** của App Ghi Âm AI:",
      "mapping": [
        {
          "orig": "Đánh Index cho Khóa ngoại (`FK`)",
          "ours": "Đánh tường minh `INDEX(user_id)` trên `subjects`, `user_devices`, `orders`; `UNIQUE INDEX(subject_id, recording_number)` trên `recordings` (vừa chống trùng buổi vừa tra nhanh theo `subject_id` nhờ Leftmost Prefix); `INDEX(recording_id)` trên `recording_questions` & `flagged_segments`."
        },
        {
          "orig": "Index Kép chuẩn `Leftmost Prefix`",
          "ours": "① `INDEX(status, updated_at)` trên `recordings` cho Cron 5p quét bài `processing > 15p` trong ~1ms · ② `INDEX(user_id, next_review_at)` trên `question_responses` cho Cron mỗi sáng nhắc ôn tập!"
        },
        {
          "orig": "ACID Transaction (`Atomicity`)",
          "ours": "Ở **Task 07**, GPU Worker lưu đồng thời cả 4 bảng `transcript_lines` + `ai_outputs` + `recording_questions` + `flagged_segments` + đổi `recordings.status='done'` trong **đúng 1 Transaction** — lỗi giữa chừng `ROLLBACK` sạch không sinh bài nửa vời!"
        },
        {
          "orig": "`Row Lock` chống bắn đúp",
          "ours": "Ở GĐ 4 Thanh toán MoMo/VNPay: `UPDATE orders SET status='paid' WHERE id=$1 AND status='pending'` — 2 Webhook tới cùng 1 mili-giây vẫn chỉ mở đúng 1 hợp đồng VIP!"
        }
      ],
      "adaptations": [
        "**Sao lưu định kỳ:** Tới Task 08 thêm Cron `pg_dump` tự động lúc 2h sáng nén lưu bản sao dự phòng ra ngoài container Docker."
      ]
    },
    "quickCheck": {
      "q": "Nếu bạn tạo Index kép `(status, updated_at)` rồi chạy truy vấn chỉ lọc `WHERE updated_at < ...` (bỏ qua cột `status`), truy vấn đó có dùng được Index kép này không?",
      "a": "**KHÔNG!** Theo quy tắc **`Leftmost Prefix` (Trái-Qua-Phải)** của cây B-Tree, muốn tận dụng Index `(status, updated_at)` thì câu `WHERE` bắt buộc phải có cột bên trái (`status`)!"
    },
    "targetTabs": [
      {
        "pageId": "p02_db_5c",
        "label": "Áp dụng tại Tab 05 · ERD 19 Bảng →"
      }
    ]
  },
  {
    "id": "tech_queue",
    "group": "grp_tech",
    "primaryTab": "Tab 06",
    "primaryPageId": "p03a_seq_up",
    "code": "CẤU TRÚC 04",
    "title": "Cấu Trúc Hàng Đợi Việc (Message Queue · Async Worker & Push FCM)",
    "tagline": "Kiến trúc tách việc nhẹ (<1s) khỏi việc nặng (6–8 phút) bằng hàng đợi trung gian Redis — Worker rảnh mới tự kéo việc, làm xong bắn Push Notification (FCM) báo về điện thoại.",
    "whyExists": "Nếu người dùng nộp file mà bắt Backend chạy luôn tác vụ AI 8 phút mới trả lời, App sẽ văng lỗi treo mạng (`504 Timeout`) sau 60 giây, và 20 sinh viên nộp cùng lúc sẽ đánh sập server! **Message Queue** tách đôi việc nhẹ (nhận đơn trả `HTTP 202 <1s`) khỏi việc nặng (Worker làm ngầm lần lượt), rồi dùng **`Push Notification (FCM)`** báo ngược khi xong.",
    "essenceReal": "Là **hộp hàng đợi trung gian** (`Redis List` bật `AOF` ghi đĩa) đứng ngăn giữa bên nhận đơn nhanh (`FastAPI` trả `HTTP 202 <1s`) và bên chạy tác vụ nặng (`PC GPU Worker` chạy AI 6–8 phút), kết hợp **`Push Notification (FCM)`** đánh thức điện thoại báo kết quả khi làm xong.",
    "realFlow": [
      "**Bước 1 (Đẩy phiếu — FastAPI):** Lưu `.m4a` vào MinIO + ghi DB `uploading` → chạy `LPUSH queue:ai {recording_id}` thả tờ phiếu vài trăm byte vào Redis + đổi DB `queued` → trả ngay **`HTTP 202`** (<1s) cho điện thoại.",
      "**Bước 2 (Tự kéo — PC GPU Worker):** Máy GPU rảnh gọi `BRPOP queue:ai 0` rút đúng **1 phiếu** (không bao giờ kéo 2 bài cùng lúc gây tràn 8GB VRAM) → đổi DB `processing` → chạy 4 Trạm AI.",
      "**Bước 3 (Nhánh Xong vs Nhánh Kẹt):** Làm xong lưu ACID 4 bảng DB (`done`) → Worker gọi **Google Firebase FCM** rung chuông báo thẳng về điện thoại '(kể cả khi tắt màn hình bỏ túi!)' | Nếu máy GPU cúp điện giữa chừng → **Cron VPS 5p** kéo bài kẹt `>15p` về `failed`."
    ],
    "techChoice": {
      "pick": "Redis List (`LPUSH/BRPOP` + `AOF`) làm Queue + **Firebase Push FCM** báo kết quả về Mobile",
      "skip": "Dựng thêm `RabbitMQ`/`Kafka` cồng kềnh hoặc dùng `WebSocket` chờ AI 6–8 phút",
      "why": "MVP <1.000 bài/ngày nên dùng chung Redis tiết kiệm RAM VPS; chọn `Push FCM` thay `WebSocket` vì sinh viên tắt màn hình bỏ túi là Android cắt đứt WebSocket ngay, còn FCM vẫn rung chuông!",
      "cost": "Redis List đơn giản không có giao diện quản lý riêng như RabbitMQ — bù lại bằng Cron VPS 5p cứu kẹt & log rõ ràng."
    },
    "analogy": "Giống quán trà sữa giờ cao điểm: Thu ngân nhận đơn + in tem dán lên bảng (`Producer → Queue`) mất 10 giây rồi mời khách đi chỗ khác (`HTTP 202`), quầy pha chế (`Consumer`) cứ lần lượt lấy tem làm, xong bấm gọi chiếc **thẻ rung** trên tay khách (`Push FCM`)!",
    "svg": "<svg viewBox=\"0 0 780 282\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cấu trúc chuẩn Message Queue Redis Async Worker và Push Notification FCM\">\n      <defs>\n        <marker id=\"m11_green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#34d399\"/></marker>\n        <marker id=\"m11_purp\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#a855f7\"/></marker>\n        <marker id=\"m11_rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fb7185\"/></marker>\n        <marker id=\"m11_cyan\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#38bdf8\"/></marker>\n      </defs>\n      <rect x=\"8\" y=\"8\" width=\"764\" height=\"266\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n      <rect x=\"22\" y=\"42\" width=\"144\" height=\"74\" rx=\"9\" fill=\"#113326\" stroke=\"#34d399\"/><text x=\"94\" y=\"70\" fill=\"#f8fafc\" font-size=\"10.6\" font-weight=\"700\" text-anchor=\"middle\">Bên gửi (Producer)</text><text x=\"94\" y=\"90\" fill=\"#6ee7b7\" font-size=\"9.4\" text-anchor=\"middle\">Thả phiếu → Trả 202</text>\n      <line x1=\"166\" y1=\"79\" x2=\"212\" y2=\"79\" stroke=\"#34d399\" stroke-width=\"2.2\" marker-end=\"url(#m11_green)\"/><text x=\"189\" y=\"70\" fill=\"#a7f3d0\" font-size=\"9.3\" font-weight=\"700\" text-anchor=\"middle\">LPUSH</text>\n\n      <rect x=\"216\" y=\"24\" width=\"234\" height=\"112\" rx=\"10\" fill=\"#3b2610\" stroke=\"#f59e0b\"/>\n      <text x=\"333\" y=\"44\" fill=\"#fde68a\" font-size=\"10.6\" font-weight=\"700\" text-anchor=\"middle\">HÀNG ĐỢI (MESSAGE QUEUE)</text>\n      <rect x=\"226\" y=\"56\" width=\"48\" height=\"34\" rx=\"5\" fill=\"#1e293b\" stroke=\"#fbbf24\"/><text x=\"250\" y=\"77\" fill=\"#fef3c7\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">Phiếu 4</text>\n      <rect x=\"281\" y=\"56\" width=\"48\" height=\"34\" rx=\"5\" fill=\"#1e293b\" stroke=\"#fbbf24\"/><text x=\"305\" y=\"77\" fill=\"#fef3c7\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">Phiếu 3</text>\n      <rect x=\"336\" y=\"56\" width=\"48\" height=\"34\" rx=\"5\" fill=\"#1e293b\" stroke=\"#fbbf24\"/><text x=\"360\" y=\"77\" fill=\"#fef3c7\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">Phiếu 2</text>\n      <rect x=\"391\" y=\"56\" width=\"48\" height=\"34\" rx=\"5\" fill=\"#14532d\" stroke=\"#22c55e\"/><text x=\"415\" y=\"77\" fill=\"#d1fae5\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">Phiếu 1</text>\n      <text x=\"333\" y=\"110\" fill=\"#fcd34d\" font-size=\"9.2\" text-anchor=\"middle\">Xếp hàng FIFO · Bật AOF ghi đĩa bền</text>\n      <text x=\"333\" y=\"126\" fill=\"#cbd5e1\" font-size=\"9.2\" text-anchor=\"middle\">Đứng đệm chống sóng tải đột biến</text>\n\n      <line x1=\"450\" y1=\"79\" x2=\"500\" y2=\"79\" stroke=\"#a855f7\" stroke-width=\"2.2\" marker-end=\"url(#m11_purp)\"/><text x=\"475\" y=\"70\" fill=\"#d8b4fe\" font-size=\"9.3\" font-weight=\"700\" text-anchor=\"middle\">BRPOP</text>\n      <rect x=\"504\" y=\"42\" width=\"144\" height=\"74\" rx=\"9\" fill=\"#27183d\" stroke=\"#a855f7\"/><text x=\"576\" y=\"70\" fill=\"#f8fafc\" font-size=\"10.6\" font-weight=\"700\" text-anchor=\"middle\">Máy làm (Worker)</text><text x=\"576\" y=\"90\" fill=\"#d8b4fe\" font-size=\"9.4\" text-anchor=\"middle\">Rảnh mới kéo 1 việc</text>\n      <line x1=\"648\" y1=\"62\" x2=\"674\" y2=\"62\" stroke=\"#34d399\" stroke-width=\"2\" marker-end=\"url(#m11_green)\"/>\n      <rect x=\"678\" y=\"42\" width=\"72\" height=\"38\" rx=\"7\" fill=\"#14532d\" stroke=\"#22c55e\"/><text x=\"714\" y=\"65\" fill=\"#ecfdf5\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">Xong ✅</text>\n      <line x1=\"648\" y1=\"96\" x2=\"674\" y2=\"96\" stroke=\"#fb7185\" stroke-width=\"2\" marker-end=\"url(#m11_rose)\"/>\n      <rect x=\"678\" y=\"86\" width=\"72\" height=\"38\" rx=\"7\" fill=\"#4c0519\" stroke=\"#fb7185\"/><text x=\"714\" y=\"109\" fill=\"#fecdd3\" font-size=\"9.6\" font-weight=\"700\" text-anchor=\"middle\">Kẹt / Lỗi</text>\n\n      <path d=\"M 750 61 L 764 61 L 764 148 L 390 148 L 390 162\" fill=\"none\" stroke=\"#34d399\" stroke-width=\"2\" marker-end=\"url(#m11_green)\"/>\n      <text x=\"575\" y=\"143\" fill=\"#6ee7b7\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">Worker lưu DB xong → Bắn chuông báo ngược về điện thoại!</text>\n\n      <rect x=\"22\" y=\"166\" width=\"736\" height=\"44\" rx=\"8\" fill=\"#131c2e\" stroke=\"#38bdf8\"/>\n      <text x=\"390\" y=\"184\" fill=\"#7dd3fc\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">🔔 BÁO KẾT QUẢ BẰNG PUSH NOTIFICATION (FCM) THAY VÌ WEBSOCKET</text>\n      <text x=\"390\" y=\"201\" fill=\"#cbd5e1\" font-size=\"9.2\" text-anchor=\"middle\">AI chạy 6–8 phút &amp; sinh viên tắt màn hình bỏ túi (WebSocket bị đứt) → FCM vẫn đánh thức điện thoại rung chuông!</text>\n\n      <rect x=\"22\" y=\"220\" width=\"736\" height=\"44\" rx=\"8\" fill=\"#111827\" stroke=\"#475569\"/>\n      <text x=\"390\" y=\"238\" fill=\"#bae6fd\" font-size=\"9.6\" font-weight=\"700\" text-anchor=\"middle\">🛡️ 3 CHỐT AN TOÀN BẮT BUỘC CỦA HÀNG ĐỢI:</text>\n      <text x=\"390\" y=\"255\" fill=\"#e2e8f0\" font-size=\"9.2\" text-anchor=\"middle\">① AOF ghi đĩa (restart VPS không mất phiếu) · ② Lũy đẳng Idempotency (chạy lại không trùng) · ③ Cron 5p cứu bài kẹt &gt;15p</text>\n    </svg>",
    "walkthrough": [
      "**Bước 1 (`Bên gửi → Hàng đợi`):** FastAPI nhận file xong chỉ thả 1 tờ phiếu JSON nhỏ vào Redis (`LPUSH`) rồi trả ngay **`HTTP 202`** (<1s) cho điện thoại đỡ chờ.",
      "**Bước 2 (`Hàng đợi đứng đệm`):** Nếu 20 sinh viên nộp cùng lúc, các phiếu xếp hàng gọn theo thứ tự (`FIFO`) và ghi bền ra đĩa (`AOF`) để VPS khởi động lại không mất.",
      "**Bước 3 (`Máy làm tự kéo`):** PC GPU Worker rảnh mới tự rút đúng 1 phiếu (`BRPOP`) để không bao giờ tràn 8GB VRAM; nếu sập điện kẹt `>15p`, Cron VPS tự kéo về `failed`.",
      "**Bước 4 (`Xong ✅ → Push FCM`):** Sau khi ghi trọn 4 bảng DB, Worker gọi Firebase **Push FCM** rung chuông báo thẳng về App Mobile — kể cả khi sinh viên đã tắt màn hình bỏ túi!"
    ],
    "anatomy": [
      {
        "name": "1. Tách việc nhẹ khỏi việc nặng (`Producer → Queue → Consumer`) & `Backpressure`",
        "desc": "Bên nhận đơn (`FastAPI`) và bên xử lý nặng (`GPU Worker`) không gọi trực tiếp nhau mà nối qua **Hàng đợi**. Thay vì ép đẩy 20 bài cùng lúc làm sập GPU, Worker dùng chế độ **chủ động kéo (`PULL` / `BRPOP`) đúng 1 việc khi rảnh** — gọi là `Backpressure`."
      },
      {
        "name": "2. Chống mất phiếu (`AOF`), Cứu kẹt (`Cron 5p`) & Tính lũy đẳng (`Idempotency`)",
        "desc": "• **`AOF` (`--appendonly yes`):** Redis ghi nhật ký ra ổ cứng (`redis_data`) để VPS restart không bay mất phiếu chờ.\n• **Cứu kẹt khi Worker cúp điện:** Nếu Worker rút phiếu rồi mất điện đột ngột, **Cron VPS chạy mỗi 5 phút** quét các bài `processing > 15p` đẩy về `failed` để bấm `[Thử lại]`.\n• **`Idempotency`:** Chạy lại lần 2 không bao giờ tạo 2 bộ kết quả trùng nhờ `ACID Transaction` + `UNIQUE`."
      },
      {
        "name": "3. Báo kết quả xong: Tại sao chọn `Push Notification (FCM)` thay vì `WebSocket`?",
        "desc": "`WebSocket` giữ ống kết nối mở liên tục (hợp cho Chat/Game đang nhìn màn hình). Nhưng AI chạy **6–8 phút** và sinh viên sẽ **khóa màn hình bỏ túi** — Android cắt đứt WebSocket ngay lập tức, còn **`Push FCM`** đi qua Google Firebase vẫn đánh thức điện thoại rung chuông bình thường!"
      }
    ],
    "pitfalls": [
      {
        "trap": "Nhét nguyên file nặng 15MB vào trong tin nhắn Redis Queue",
        "fix": "Redis chạy trên RAM rất nhỏ — chỉ đẩy **tờ phiếu JSON vài trăm byte** (`{recording_id, audio_url}`), còn file 15MB bắt buộc cất ở MinIO!"
      },
      {
        "trap": "Dùng WebSocket để chờ tác vụ AI 6–8 phút trên Mobile",
        "fix": "Sinh viên tắt màn hình bỏ túi 1 phút là Android ngắt kết nối `WebSocket` → mất thông báo! Tác vụ chạy lâu trên Mobile phải dùng **`Push Notification (FCM)`**."
      }
    ],
    "application": {
      "summary": "Lắp trọn vòng khép kín `FastAPI → Redis Queue → GPU Worker → Push FCM` vào **Tab 06 & Tab 04**:",
      "mapping": [
        {
          "orig": "Producer (Đẩy phiếu + Trả 202)",
          "ours": "**FastAPI `POST /api/v1/recordings/upload`** cất `.m4a` vào MinIO, ghi `status='uploading'` vào Postgres, đẩy JSON siêu nhẹ bằng **`LPUSH`**, cập nhật `status='queued'` rồi trả ngay **`HTTP 202 < 1s`**."
        },
        {
          "orig": "Hàng đợi bền đĩa (`Redis 7`)",
          "ours": "**Redis 7 bật `appendonly yes` (AOF)** gắn Volume `redis_data`. GĐ 1 dùng 1 hàng FIFO; GĐ 4 thêm hàng ưu tiên `queue:vip` rút trước!"
        },
        {
          "orig": "Consumer (`PC GPU Worker`)",
          "ours": "Worker dùng lệnh **`BRPOP`** (chờ thụ động không tốn CPU) — chỉ rút đúng 1 bài để không bao giờ tràn trần **8GB VRAM**."
        },
        {
          "orig": "Cứu hộ khi sập nguồn (`Cron VPS`)",
          "ours": "**`ghiam_scheduler` trên VPS** mỗi 5 phút quét bài `processing > 15p` kéo về `failed` để sinh viên bấm `[Thử lại]` an toàn."
        },
        {
          "orig": "Báo kết quả xong (`Push FCM`)",
          "ours": "**Firebase Push FCM** (PC GPU GPU → Firebase FCM → thẳng về App Mobile, không đi qua Nginx) giúp tắt màn hình vẫn rung chuông!"
        }
      ],
      "adaptations": [
        "**Gọn hạ tầng cho MVP:** Dùng chung ngay container **Redis 7** đã có sẵn (vừa giữ Refresh Token TTL vừa làm Queue `LPUSH/BRPOP`), không cần dựng thêm container hàng đợi cồng kềnh riêng!"
      ]
    },
    "quickCheck": {
      "q": "Có nên nhét file `.m4a` 15MB vào Redis Queue không, và sau 6–8 phút AI chạy xong thì tại sao lại chọn **Push FCM** thay vì **WebSocket**?",
      "a": "**(1) TUYỆT ĐỐI KHÔNG nhét file 15MB vào Redis** — chỉ đẩy tờ phiếu JSON vài trăm byte (`{recording_id}`), còn file cất trong MinIO. **(2) Chọn Push FCM thay WebSocket** vì sinh viên sẽ khóa màn hình bỏ túi khiến `WebSocket` đứt ngay, còn `Push FCM` vẫn đánh thức điện thoại rung chuông được!"
    },
    "targetTabs": [
      {
        "pageId": "p03a_seq_up",
        "label": "Áp dụng Phần A tại Tab 06 →"
      },
      {
        "pageId": "p04_state",
        "label": "Cơ chế cứu hộ tại Tab 04 · State →"
      }
    ]
  },
  {
    "id": "tech_obj_range",
    "group": "grp_tech",
    "primaryTab": "Tab 06",
    "primaryPageId": "p03a_seq_up",
    "code": "CẤU TRÚC 05",
    "title": "Cấu Trúc Object Storage (S3), Presigned URL & HTTP Range 206",
    "tagline": "Chuẩn quốc tế lưu & phát file đa phương tiện cỡ lớn: kho phẳng Bucket+Key kín, ký vé tải tạm (Presigned URL) đi thẳng bỏ qua Backend, và tải từng mảnh byte (HTTP 206) để tua tức thì.",
    "whyExists": "Nếu cất file ghi âm vào Database thì DB phình nát ổ cứng; nếu mở Public kho file thì ai cũng tải trộm được; còn nếu bắt Backend tải hộ từ kho rồi bơm ra cho 100 điện thoại cùng nghe thì Backend hết sạch băng thông! **Object Storage + Presigned URL + HTTP 206** giải quyết gọn cả 3 vấn đề cùng lúc.",
    "essenceReal": "Là **cách lưu và phát file âm thanh/PDF chuẩn S3 (`MinIO`)**: file cất trong **thùng kín (`Private Bucket`)** tách khỏi PostgreSQL; khi chính chủ nghe bài, Backend ký 1 **link tạm sống 60 phút (`Presigned URL`)** để trình phát gọi thẳng MinIO xin từng lát cắt byte (**`HTTP Range → HTTP 206`**).",
    "realFlow": [
      "**Bước 1 (Xin quyền nghe):** Sinh viên mở buổi học → App gọi FastAPI kèm `JWT` → FastAPI kiểm đúng chủ bài (chống IDOR).",
      "**Bước 2 (Ký vé tạm ~0.1ms):** FastAPI dùng khóa S3 tự tính chữ ký tạo **`Presigned URL`** (hết hạn sau 60 phút) trả về cho App — tuyệt đối không phải đọc file audio qua FastAPI.",
      "**Bước 3 (Tua loa tức thì `HTTP 206`):** Sinh viên chạm vào câu chữ ở phút 45 (`2700s`) → App gửi thẳng `GET Presigned URL` tới MinIO kèm header `Range: bytes=...` → MinIO kiểm chữ ký hợp lệ, cắt đúng đoạn byte phút 45 trả về **`HTTP 206`** → loa phát ngay dưới 1 giây!"
    ],
    "techChoice": {
      "pick": "MinIO tự host (chuẩn `S3 API`) + `Presigned URL 60p` + `HTTP Range 206`",
      "skip": "Lưu thẳng file `.m4a` 15MB vào cột `BYTEA` của PostgreSQL hoặc bắt FastAPI đọc file từ đĩa rồi bơm ra cho App",
      "why": "Không làm phình chết Database, giảm 100% gánh băng thông qua FastAPI, tua đến phút 70 không phải tải lại từ phút 0, và sau này đổi sang Cloudflare R2 / AWS S3 chỉ đổi 3 dòng `.env`!",
      "cost": "Phải chạy thêm 1 container MinIO + gắn ổ đĩa Volume `minio_data` trên VPS."
    },
    "analogy": "Presigned URL giống chiếc vé gửi xe có đóng giờ hết hạn: người cầm vé xuống thẳng hầm lấy xe (Object Storage) mà không cần phiền lễ tân (Backend) chạy đi khuân hộ.",
    "svg": "<svg viewBox=\"0 0 780 238\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cấu trúc chuẩn Object Storage Presigned URL và HTTP 206\">\n      <defs>\n        <marker id=\"m13_cyan\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#38bdf8\"/></marker>\n        <marker id=\"m13_green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#34d399\"/></marker>\n        <marker id=\"m13_gold\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fbbf24\"/></marker>\n      </defs>\n      <rect x=\"8\" y=\"8\" width=\"764\" height=\"222\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n      <rect x=\"24\" y=\"34\" width=\"150\" height=\"68\" rx=\"9\" fill=\"#0c2d48\" stroke=\"#38bdf8\"/><text x=\"99\" y=\"62\" fill=\"#f8fafc\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">Trình phát (Client)</text><text x=\"99\" y=\"82\" fill=\"#93c5fd\" font-size=\"9.5\" text-anchor=\"middle\">Muốn tua đến mốc T</text>\n      <line x1=\"174\" y1=\"56\" x2=\"288\" y2=\"56\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#m13_cyan)\"/><text x=\"231\" y=\"48\" fill=\"#bae6fd\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">1. Xin quyền xem</text>\n      <line x1=\"292\" y1=\"80\" x2=\"178\" y2=\"80\" stroke=\"#34d399\" stroke-width=\"2\" stroke-dasharray=\"5 3\" marker-end=\"url(#m13_green)\"/><text x=\"235\" y=\"96\" fill=\"#6ee7b7\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">2. Trả Presigned URL</text>\n\n      <rect x=\"294\" y=\"34\" width=\"184\" height=\"68\" rx=\"9\" fill=\"#113326\" stroke=\"#34d399\"/><text x=\"386\" y=\"62\" fill=\"#f8fafc\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">Máy chủ API</text><text x=\"386\" y=\"82\" fill=\"#6ee7b7\" font-size=\"9.3\" text-anchor=\"middle\">Ký vé tạm cục bộ (~0.1ms)</text>\n\n      <rect x=\"536\" y=\"34\" width=\"220\" height=\"170\" rx=\"9\" fill=\"#1e293b\" stroke=\"#fbbf24\"/>\n      <text x=\"646\" y=\"56\" fill=\"#fde68a\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">KHO TỆP (OBJECT STORAGE S3)</text>\n      <rect x=\"552\" y=\"68\" width=\"188\" height=\"44\" rx=\"6\" fill=\"#0f172a\" stroke=\"#38bdf8\"/><text x=\"646\" y=\"87\" fill=\"#bae6fd\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">Thùng kín (Private Bucket)</text><text x=\"646\" y=\"103\" fill=\"#94a3b8\" font-size=\"9.2\" text-anchor=\"middle\">Key: thu_muc/ten_file.m4a</text>\n      <text x=\"646\" y=\"134\" fill=\"#e2e8f0\" font-size=\"9.6\" text-anchor=\"middle\">Kiểm chữ ký URL + giờ hết hạn</text>\n      <text x=\"646\" y=\"156\" fill=\"#6ee7b7\" font-size=\"9.6\" font-weight=\"700\" text-anchor=\"middle\">Cắt đúng mảnh byte yêu cầu</text>\n      <text x=\"646\" y=\"178\" fill=\"#fde68a\" font-size=\"9.6\" font-weight=\"700\" text-anchor=\"middle\">Trả mã HTTP 206 Partial Content</text>\n\n      <path d=\"M99 102 L99 170 L530 170\" stroke=\"#fbbf24\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#m13_gold)\"/>\n      <rect x=\"130\" y=\"148\" width=\"382\" height=\"42\" rx=\"6\" fill=\"#3b2610\" stroke=\"#f59e0b\"/>\n      <text x=\"321\" y=\"166\" fill=\"#fef3c7\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">3. Tải thẳng (KHÔNG qua API!): Header Range: bytes=X-Y</text>\n      <text x=\"321\" y=\"182\" fill=\"#fde68a\" font-size=\"9.2\" text-anchor=\"middle\">Chỉ tải ~300KB tại mốc cần tua → Phát âm thanh tức thì!</text>\n    </svg>",
    "walkthrough": [
      "**Bước 1 → 2 (`Xin vé tạm`):** Trình phát gửi JWT hỏi Backend; Backend kiểm đúng chủ rồi tự ký 1 **`Presigned URL`** có hạn giờ (`~0.1ms`) trả về.",
      "**Bước 3 (`Đường vàng đi vòng dưới`):** Trình phát dùng link đó tải **THẲNG từ Kho tệp** (bỏ qua hoàn toàn Backend!) kèm tiêu đề `Range: bytes=X-Y`.",
      "**Kho tệp trả `HTTP 206`:** Chỉ cắt gửi đúng đoạn vài trăm KB tại giây muốn nghe — tua cả buổi giảng 3 tiếng mượt như YouTube!"
    ],
    "anatomy": [
      {
        "name": "1. Cấu trúc phẳng `Bucket + Object Key + Metadata`",
        "desc": "Không giống cây thư mục truyền thống dễ nghẽn khi có hàng triệu file, Object Storage định danh mỗi file bằng 1 **Key duy nhất** trong 1 **Bucket** — mở rộng vô hạn và chuẩn hóa qua S3 API."
      },
      {
        "name": "2. Chữ ký `Presigned URL` (Không cần mở Public)",
        "desc": "Backend dùng `Secret Key` chung với Object Storage để ký chữ ký mật mã + giờ hết hạn (`Expires`) gắn thẳng lên URL. Kho tự kiểm chữ ký: đúng & còn hạn cho tải, hết giờ tự chặn `403`!"
      },
      {
        "name": "3. Cơ chế `HTTP Range` & `HTTP 206` (`Partial Content`)",
        "desc": "Trình phát media gửi tiêu đề `Range: bytes=X-Y`; Storage chỉ đọc và trả về đúng mảnh byte đó với mã **`HTTP 206`** thay vì bắt tải toàn bộ file từ đầu."
      }
    ],
    "pitfalls": [
      {
        "trap": "Mở Public cho Bucket lưu file riêng tư của người dùng",
        "fix": "Lộ URL là bất kỳ ai cũng tải trộm được — bắt buộc khóa kín Bucket và chỉ phát `Presigned URL` ngắn hạn sau khi kiểm đúng chính chủ."
      },
      {
        "trap": "Bắt Backend làm trung gian đọc file từ Storage rồi bơm lại cho Client",
        "fix": "Tốn gấp đôi băng thông và nhanh chóng làm nghẽn RAM/CPU của Backend khi nhiều người cùng nghe/xem."
      }
    ],
    "application": {
      "summary": "Lắp chuẩn Object Storage + Presigned URL + HTTP 206 vào **Hình trụ MinIO (:9000) & Luồng Chạm Chữ Tua Loa (Tab 07 & Tab 06)**:",
      "mapping": [
        {
          "orig": "Object Storage (S3 API)",
          "ours": "**MinIO** tự host trong Docker trên VPS (0đ phí Cloud S3, nhưng dùng **đúng chuẩn thư viện `boto3` S3** — sau này đổi sang AWS S3 / Cloudflare R2 chỉ sửa 2 dòng biến môi trường!)."
        },
        {
          "orig": "Private Bucket + Key",
          "ours": "Bucket đóng kín **`ghiam-audio`** lưu file nén `.m4a` (~15MB cho 90 phút) theo Key `{user_id}/{recording_id}.m4a` (cất link tương đối vào cột `recordings.audio_url`)."
        },
        {
          "orig": "Presigned URL (TTL 60p)",
          "ours": "Khi sinh viên mở bài học (Task 07), FastAPI kiểm đúng chính chủ rồi ký nhanh **Presigned URL hạn 60 phút** trả kèm dữ liệu 4 Tab."
        },
        {
          "orig": "HTTP Range & `HTTP 206`",
          "ours": "Sinh viên chạm vào dòng chữ ở phút 70 trên điện thoại → trình phát Expo Audio gửi `Range: bytes=...` thẳng tới MinIO lấy ~300KB → **loa phát đúng câu giảng tức thì!**"
        }
      ],
      "adaptations": [
        "**Cắt giảm dung lượng 10 lần ngay từ máy khách:** App nén `.m4a` (`AAC 32kbps`) trên điện thoại trước khi nộp nên 90 phút chỉ tốn ~15MB thay vì ~150MB WAV — giúp VPS ổ cứng nhỏ lưu được hàng nghìn bài giảng!"
      ]
    },
    "quickCheck": {
      "q": "Tại sao khi sinh viên tua loa tới phút thứ 70 của file ghi âm 90 phút, loa vẫn phát ngay sau chưa đầy 1 giây mà không phải tải hết 15MB?",
      "a": "Nhờ trình phát gửi tiêu đề **`Range: bytes=X-Y`** thẳng tới MinIO qua **`Presigned URL`**, và MinIO chỉ cắt trả đúng vài trăm KB ở phút 70 bằng mã **`HTTP 206 Partial Content`**!"
    },
    "targetTabs": [
      {
        "pageId": "p03a_seq_up",
        "label": "Áp dụng Tua loa tại Tab 06 →"
      },
      {
        "pageId": "p01_arch",
        "label": "Xem Hình trụ MinIO tại Tab 07 →"
      }
    ]
  },
  {
    "id": "tech_auth_sec",
    "group": "grp_tech",
    "primaryTab": "Tab 06",
    "primaryPageId": "p03a_seq_up",
    "code": "CẤU TRÚC 06",
    "title": "Cấu Trúc Bảo Mật & Xác Thực (JWT · Argon2 · Chống IDOR · HMAC)",
    "tagline": "Giải phẫu 3 phần ruột của thẻ JWT, cặp Access + Refresh Token, phân biệt băm/mã hóa/Base64 và 4 lớp khiên bảo vệ mọi ứng dụng web/mobile.",
    "whyExists": "4 lỗi bảo mật phổ biến nhất của người mới là: lưu mật khẩu dạng chữ thường, nhầm tưởng JWT mã hóa kín dữ liệu, quên kiểm tra chủ sở hữu khiến đổi ID trên URL là xem trộm bài người khác (`IDOR`), và tin lời App báo 'đã chuyển khoản'! Nắm chắc 4 lớp khiên này là chặn được 95% lỗ hổng thực tế.",
    "essenceReal": "Là **hệ thống khiên bảo mật 4 lớp** bảo vệ tài khoản, dữ liệu riêng tư và tiền bạc: **Lớp 1** Băm mật khẩu 1 chiều `Argon2id`; **Lớp 2** Cặp thẻ `Access JWT (15–30p)` + `Refresh Token (Redis TTL)`; **Lớp 3** Chống xem trộm `IDOR` bằng `WHERE user_id = current_user.id`; **Lớp 4** Đối soát thanh toán bằng chữ ký `HMAC-SHA256`.",
    "realFlow": [
      "**Phần B1 (Đăng nhập & Chống IDOR — Task 02–04):** Gửi `email + password` → FastAPI chuẩn hóa `email.lower().strip()` → so khớp `Argon2id` → cấp `Access JWT` + lưu `Refresh Token` vào Redis → App cất vào két cứng `SecureStore`. Mọi API sau gửi `JWT` → lệch chữ ký trả `401`; cố đổi ID bài người khác bị `WHERE subjects.user_id = current_user.id` chặn trả `403/404`.",
      "**Phần B2 (Đối soát tiền VIP — GĐ 4):** MoMo gọi `POST /webhooks/payment` → FastAPI tự băm lại payload bằng `MOMO_SECRET` (`HMAC-SHA256`) → lệch chữ ký trả ngay **`400`** | Khớp chữ ký + đúng `amount` + `Row Lock` `WHERE status='pending'` → chốt `paid` + mở VIP trong 1 ACID Tx!"
    ],
    "techChoice": {
      "pick": "`Argon2id` + `Access JWT` + `Refresh Token` (Redis TTL) + `Expo SecureStore` + `HMAC-SHA256`",
      "skip": "Lưu mật khẩu chữ thường/MD5, lưu JWT trong `AsyncStorage`, hoặc tin lời App báo 'em đã chuyển tiền rồi'",
      "why": "Chống lộ mật khẩu khi mất DB, hủy phiên đăng xuất tức thì qua Redis mà không thêm bảng SQL, và chặn 100% hacker giả mạo hóa đơn VIP.",
      "cost": "App phải viết logic tự dùng Refresh Token xin lại Access JWT mới khi hết hạn 15–30 phút."
    },
    "analogy": "JWT giống chiếc thẻ từ khách sạn có đóng dấu chống giả (`Signature`): đi đâu cũng tự mở đúng cửa phòng mình (chống IDOR), nhưng cố sửa số phòng trên thẻ là chữ ký sai lệch và cửa khóa cứng ngay!",
    "svg": "<svg viewBox=\"0 0 780 250\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cấu trúc chuẩn 3 phần JWT và 4 lớp bảo mật\">\n      <defs>\n        <marker id=\"m14_gold\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fbbf24\"/></marker>\n      </defs>\n      <rect x=\"8\" y=\"8\" width=\"764\" height=\"234\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n      <text x=\"24\" y=\"31\" fill=\"#fde68a\" font-size=\"11\" font-weight=\"700\">1. GIẢI PHẪU 3 PHẦN CỦA THẺ JWT (NỐI NHAU BẰNG DẤU CHẤM '.')</text>\n      <rect x=\"22\" y=\"42\" width=\"212\" height=\"74\" rx=\"8\" fill=\"#4c0519\" stroke=\"#fb7185\"/><text x=\"128\" y=\"63\" fill=\"#fecdd3\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">Phần 1 · HEADER (Base64)</text><text x=\"128\" y=\"83\" fill=\"#fda4af\" font-size=\"9.8\" text-anchor=\"middle\">{\"alg\": \"HS256\", \"typ\": \"JWT\"}</text><text x=\"128\" y=\"102\" fill=\"#e2e8f0\" font-size=\"9.3\" text-anchor=\"middle\">Khai báo thuật toán ký</text>\n      <text x=\"248\" y=\"86\" fill=\"#fde68a\" font-size=\"22\" font-weight=\"800\" text-anchor=\"middle\">.</text>\n      <rect x=\"262\" y=\"42\" width=\"234\" height=\"74\" rx=\"8\" fill=\"#27183d\" stroke=\"#a855f7\"/><text x=\"379\" y=\"63\" fill=\"#f3e8ff\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">Phần 2 · PAYLOAD (Base64)</text><text x=\"379\" y=\"83\" fill=\"#d8b4fe\" font-size=\"9.8\" text-anchor=\"middle\">{\"sub\": \"user_id\", \"exp\": 15p}</text><text x=\"379\" y=\"102\" fill=\"#fcd34d\" font-size=\"9.3\" font-weight=\"700\" text-anchor=\"middle\">⚠️ Ai cũng đọc được → Cấm nhét mật khẩu!</text>\n      <text x=\"510\" y=\"86\" fill=\"#fde68a\" font-size=\"22\" font-weight=\"800\" text-anchor=\"middle\">.</text>\n      <rect x=\"524\" y=\"42\" width=\"234\" height=\"74\" rx=\"8\" fill=\"#113326\" stroke=\"#34d399\"/><text x=\"641\" y=\"63\" fill=\"#d1fae5\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">Phần 3 · CHỮ KÝ (Signature)</text><text x=\"641\" y=\"83\" fill=\"#6ee7b7\" font-size=\"9.8\" text-anchor=\"middle\">HMAC(Phần 1 + Phần 2, SECRET)</text><text x=\"641\" y=\"102\" fill=\"#ecfdf5\" font-size=\"9.3\" text-anchor=\"middle\">Sửa 1 ký tự Payload → Chữ ký sai ngay!</text>\n\n      <line x1=\"24\" y1=\"130\" x2=\"756\" y2=\"130\" stroke=\"#334155\" stroke-dasharray=\"4 4\"/>\n      <text x=\"24\" y=\"152\" fill=\"#7dd3fc\" font-size=\"11\" font-weight=\"700\">2. BỐN (4) LỚP KHIÊN BẢO MẬT ĐI TỪ ĐĂNG NHẬP → CHẶN XEM TRỘM → ĐỐI SOÁT TIỀN</text>\n      <rect x=\"22\" y=\"164\" width=\"166\" height=\"60\" rx=\"7\" fill=\"#131c2e\" stroke=\"#38bdf8\"/><text x=\"105\" y=\"185\" fill=\"#bae6fd\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">1. Mật khẩu: Argon2id</text><text x=\"105\" y=\"205\" fill=\"#cbd5e1\" font-size=\"9.2\" text-anchor=\"middle\">Băm 1 chiều + Salt riêng</text>\n      <line x1=\"188\" y1=\"194\" x2=\"206\" y2=\"194\" stroke=\"#fbbf24\" stroke-width=\"1.8\" marker-end=\"url(#m14_gold)\"/>\n      <rect x=\"210\" y=\"164\" width=\"166\" height=\"60\" rx=\"7\" fill=\"#131c2e\" stroke=\"#34d399\"/><text x=\"293\" y=\"185\" fill=\"#a7f3d0\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">2. Phiên: Access+Refresh</text><text x=\"293\" y=\"205\" fill=\"#cbd5e1\" font-size=\"9.2\" text-anchor=\"middle\">Access ngắn · Refresh hủy được</text>\n      <line x1=\"376\" y1=\"194\" x2=\"394\" y2=\"194\" stroke=\"#fbbf24\" stroke-width=\"1.8\" marker-end=\"url(#m14_gold)\"/>\n      <rect x=\"398\" y=\"164\" width=\"166\" height=\"60\" rx=\"7\" fill=\"#131c2e\" stroke=\"#fb7185\"/><text x=\"481\" y=\"185\" fill=\"#fecdd3\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">3. Quyền: Chống IDOR</text><text x=\"481\" y=\"205\" fill=\"#cbd5e1\" font-size=\"9.2\" text-anchor=\"middle\">Soi đúng chủ ở mọi API</text>\n      <line x1=\"564\" y1=\"194\" x2=\"582\" y2=\"194\" stroke=\"#fbbf24\" stroke-width=\"1.8\" marker-end=\"url(#m14_gold)\"/>\n      <rect x=\"586\" y=\"164\" width=\"172\" height=\"60\" rx=\"7\" fill=\"#131c2e\" stroke=\"#fbbf24\"/><text x=\"672\" y=\"185\" fill=\"#fde68a\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">4. Tiền: HMAC Webhook</text><text x=\"672\" y=\"205\" fill=\"#cbd5e1\" font-size=\"9.2\" text-anchor=\"middle\">Server gọi Server + ACID</text>\n    </svg>",
    "walkthrough": [
      "**Nửa trên (3 mảnh của JWT):** Phần 1 & 2 chỉ mã hóa `Base64` (ai cũng dịch đọc được!), sức mạnh chống giả nằm hoàn toàn ở **Phần 3 (`Signature`)** ký bằng `SECRET` giữ kín trên Server.",
      "**Nửa dưới (4 lớp khiên từ Trái → Phải):** ① Băm mật khẩu không thể dịch ngược → ② Cấp thẻ ngắn hạn + thẻ làm mới có thể hủy → ③ Soi đúng chủ ở mọi API chống IDOR → ④ Chỉ tin Webhook có chữ ký mật mã cho tiền thật!"
    ],
    "anatomy": [
      {
        "name": "1. Phân biệt `Base64` vs `Băm (Hash)` vs `Chữ ký (HMAC)`",
        "desc": "**Base64** (Payload JWT) ai cũng dịch đọc được — tuyệt đối không bỏ mật khẩu vào! **Băm (`Argon2id`)** đi 1 chiều không thể dịch ngược. **Chữ ký (`HMAC`)** dùng khóa bí mật trên Server để phát hiện mọi hành vi giả mạo dữ liệu."
      },
      {
        "name": "2. Tại sao cần cặp `Access Token` + `Refresh Token`?",
        "desc": "Vì JWT là `Stateless` (không tra DB) nên đã cấp thì **không tự hủy trước hạn được**. Giải pháp chuẩn: `Access JWT` sống cực ngắn (15–30 phút) để kiểm nhanh, còn `Refresh Token` sống dài lưu trên **Redis (TTL)** — bấm Đăng xuất là xóa trên Redis hủy phiên ngay!"
      },
      {
        "name": "3. Phân biệt `401 Unauthorized` vs `403 Forbidden` & Chống `IDOR`",
        "desc": "`401` = chưa đăng nhập / thẻ hết hạn. `403` = đã đăng nhập hợp lệ NHƯNG cố sửa ID trên URL để xem trộm dữ liệu của người khác (**IDOR**)."
      }
    ],
    "pitfalls": [
      {
        "trap": "Lưu thẻ JWT vào bộ nhớ thường (`AsyncStorage`/`localStorage` không bảo vệ)",
        "fix": "Trên di động bắt buộc lưu vào két phần cứng mã hóa **`SecureStore`** (Android Keystore / iOS Keychain)."
      },
      {
        "trap": "Tin lời App báo 'Em đã thanh toán xong' mà không kiểm Webhook",
        "fix": "Mọi giao dịch tiền thật chỉ được tin tín hiệu **Server-to-Server Webhook** có chữ ký `HMAC-SHA256` khớp số tiền và khóa dòng `WHERE status='pending'`."
      }
    ],
    "application": {
      "summary": "Lắp đủ 4 lớp khiên bảo mật chuẩn vào **Task 02, Task 03, Task 04 & Task 07 (Tab 06 & Tab 03)** của App Ghi Âm AI:",
      "mapping": [
        {
          "orig": "Lớp 1 · Băm mật khẩu (`Argon2id`)",
          "ours": "Module `auth/` băm mật khẩu bằng `Argon2id` cất vào `users.password_hash`; chuẩn hóa `email.lower().strip()` và luôn trả lỗi chung `'Sai email hoặc mật khẩu'` để chống dò email."
        },
        {
          "orig": "Lớp 2 · Access + Refresh Token",
          "ours": "Cấp **`Access JWT (15–30p)`** + **`Refresh Token` lưu Redis kèm TTL** (giữ sạch 19 bảng SQL không phải đẻ thêm bảng `refresh_tokens`!). Trên Android cất vào **`Expo SecureStore`**."
        },
        {
          "orig": "Lớp 3 · Chống IDOR ở mọi API",
          "ours": "Mọi câu SQL trong `subjects/` kẹp **`AND user_id = current_user.id`**, còn trong `recordings/` bắt buộc `JOIN subjects` kẹp **`AND subjects.user_id = current_user.id`** lấy từ JWT — cấm tuyệt đối tin `user_id` do client tự gửi lên!"
        },
        {
          "orig": "Lớp 4 · HMAC Webhook (GĐ 4)",
          "ours": "Đối soát MoMo/VNPay ở Tab 06 kiểm đủ 3 điều kiện: ① Chữ ký `HMAC-SHA256`, ② Đúng `amount` gói cước, ③ `WHERE status='pending'` trong 1 ACID Transaction."
        }
      ],
      "adaptations": [
        "**Chính sách riêng tư riêng của dự án (`Zero Raw Audio`):** Khi mở Web Share ở GĐ 2, link công khai `share_token` chỉ `SELECT ai_outputs` (Tóm tắt, Chi tiết, Mindmap) & `recording_questions` — **cắt sạch 100% cả `audio_url` (không cấp Presigned URL) lẫn `transcript_lines` (lời giảng thô)** ngay tại Server!"
      ]
    },
    "quickCheck": {
      "q": "Hacker cầm thẻ JWT của mình rồi giải mã `Base64` đổi `user_id` thành của người khác để xem trộm bài giảng — chuyện gì sẽ xảy ra?",
      "a": "Server tính lại **Phần 3 (`Signature`)** bằng `SECRET` kín sẽ thấy **lệch chữ ký** và lập tức đá văng bằng mã **`401 Unauthorized`**!"
    },
    "targetTabs": [
      {
        "pageId": "p03a_seq_up",
        "label": "Áp dụng Phần B tại Tab 06 →"
      },
      {
        "pageId": "p07_flow",
        "label": "Nhánh 401/403 tại Tab 03 →"
      }
    ]
  },
  {
    "id": "tech_proxy_rt",
    "group": "grp_tech",
    "primaryTab": "Tab 07",
    "primaryPageId": "p01_arch",
    "code": "CẤU TRÚC 07",
    "title": "Vùng 1 (7A Edge): Client (App/Web) & Cổng Biên Nginx (:443)",
    "tagline": "Kiến trúc chuẩn của Vùng 1 (Client & Cửa Biên): nhiều loại máy khách ngoài Internet cùng đi qua 1 Cổng gác duy nhất (mở khóa TLS, chặn spam Rate Limit, kiểm cỡ file) trước khi chạm vào Backend nội bộ.",
    "whyExists": "Một hệ thống thường có nhiều loại Client ngoài Internet (App di động, Web trình duyệt, Webhook đối tác). Nếu để chúng gọi thẳng vào cổng Backend (`:8000`), mọi mật khẩu qua Wi-Fi công cộng sẽ bị đọc trộm (thiếu HTTPS), 1 tool spam 10.000 request/giây sẽ đánh sập server ngay lập tức (thiếu Rate Limiter), và gửi file 500MB sẽ làm tràn RAM! **Đặt 1 Reverse Proxy chắn ngay ranh giới Internet ↔ VPS** giải quyết gọn cả 3 nỗi đau đó.",
    "essenceReal": "Là **phần mềm chạy độc lập (`Nginx` viết bằng C, ~10MB RAM)** chạy trong 1 container riêng trên VPS, ngồi nghe cổng `:443` đứng đại diện cho phía Server để ẩn kín Backend bên trong. Ruột file `nginx.conf` gồm đúng 3 mảnh: cửa nghe SSL, luật lọc (`429/413`), và bảng chuyển tiếp `proxy_pass`.",
    "realFlow": [
      "**Bước 1 (Ngoài Internet):** App Mobile đóng gói `JWT + file .m4a (15MB)` mã hóa **HTTPS** bắn vào IP VPS cổng `:443` '(tương tự với Web SPA Ô 2 hoặc MoMo Webhook)'. ",
      "**Bước 2 (Nginx mở khóa TLS):** Nginx trực sẵn ở `:443` dùng chứng chỉ SSL giải mã gói HTTPS thành **HTTP chữ rõ** '(vì từ đây vào FastAPI là mạng Docker kín)'.",
      "**Bước 3 (Nginx tự lọc — Rẽ nhánh chặn ngay tại cửa):** IP spam vượt ngưỡng `limit_req_zone` → **Nginx tự đuổi thẳng `HTTP 429`**; file `>100MB` → **Nginx tự đuổi thẳng `HTTP 413`** '(FastAPI hoàn toàn không bị đụng tới!)'. ",
      "**Bước 4 (Chuyển tiếp `proxy_pass`):** Gói sạch khớp `/api/` → Nginx mở kết nối HTTP nội bộ tới **`http://ghiam_backend:8000`** (kẹp `X-Real-IP`) bơm vào FastAPI.",
      "**Bước 5 (Chiều trả ngược ra):** FastAPI xử lý trả `HTTP 202` về Nginx → Nginx mã hóa lại thành **HTTPS** gửi ngược về đúng điện thoại!"
    ],
    "techChoice": {
      "pick": "Nginx 1.27 (`Alpine`) làm Reverse Proxy ở cửa biên VPS (`HTTPS :443`, `limit_req_zone`, `100M`) → proxy vào `FastAPI :8000`",
      "skip": "Mở thẳng cổng `FastAPI/Uvicorn :8000` ra Internet hoặc dùng API Gateway nặng (Kong/Traefik phức tạp)",
      "why": "Nginx viết bằng C cực nhẹ (~10MB RAM), sinh ra chuyên chịu tải mạng, giải mã SSL & chặn spam; tách riêng giúp Python FastAPI bên trong chỉ lo chạy mượt code nghiệp vụ.",
      "cost": "Dev cục bộ (Task 01–11) gọi thẳng `:8000` cho lẹ; tới Task 12 triển khai VPS mới cần cấu hình file `nginx.conf` & chứng chỉ Let's Encrypt."
    },
    "analogy": "Giống sân bay quốc tế: hành khách đi xe máy hay taxi tới (App Mobile / Web SPA ngoài đường) ĐỀU phải đi qua đúng **1 cổng an ninh duy nhất (Reverse Proxy)** — soi hộ chiếu có tem chống giả (`TLS`), giới hạn lượt khách mỗi phút (`Rate Limit`), cân hành lý quá khổ (`Max Body Size`) rồi mới cho vào phòng chờ máy bay (`Backend`).",
    "svg": "<svg viewBox=\"0 0 780 264\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cấu trúc chuẩn Client App Web và Cổng biên Reverse Proxy TLS Rate Limiter\">\n      <defs>\n        <marker id=\"m8_cyan\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#38bdf8\"/></marker>\n        <marker id=\"m8_ind\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#818cf8\"/></marker>\n        <marker id=\"m8_gold\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fbbf24\"/></marker>\n        <marker id=\"m8_green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#34d399\"/></marker>\n      </defs>\n      <rect x=\"8\" y=\"8\" width=\"764\" height=\"248\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n\n      <rect x=\"18\" y=\"20\" width=\"144\" height=\"174\" rx=\"9\" fill=\"#111827\" stroke=\"#475569\" stroke-dasharray=\"4 3\"/>\n      <text x=\"90\" y=\"36\" fill=\"#94a3b8\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">CLIENT NGOÀI INTERNET</text>\n      <rect x=\"26\" y=\"45\" width=\"128\" height=\"52\" rx=\"7\" fill=\"#0c2d48\" stroke=\"#38bdf8\"/><text x=\"90\" y=\"67\" fill=\"#f8fafc\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">1. App Mobile</text><text x=\"90\" y=\"84\" fill=\"#93c5fd\" font-size=\"8.8\" text-anchor=\"middle\">Có Login (JWT + File)</text>\n      <rect x=\"26\" y=\"106\" width=\"128\" height=\"52\" rx=\"7\" fill=\"#1e1b38\" stroke=\"#818cf8\" stroke-dasharray=\"4 3\"/><text x=\"90\" y=\"128\" fill=\"#e0e7ff\" font-size=\"10.2\" font-weight=\"700\" text-anchor=\"middle\">2. Web SPA</text><text x=\"90\" y=\"145\" fill=\"#c7d2fe\" font-size=\"8.8\" text-anchor=\"middle\">Xem link (Không login)</text>\n      <text x=\"90\" y=\"182\" fill=\"#fcd34d\" font-size=\"8.6\" font-weight=\"700\" text-anchor=\"middle\">+ Webhook đối tác (GĐ 4)</text>\n\n      <line x1=\"176\" y1=\"20\" x2=\"176\" y2=\"196\" stroke=\"#f87171\" stroke-width=\"1.6\" stroke-dasharray=\"5 3\"/>\n      <text x=\"176\" y=\"210\" fill=\"#fca5a5\" font-size=\"8.5\" font-weight=\"700\" text-anchor=\"middle\">Tường lửa :443</text>\n\n      <path d=\"M 154 71 L 194 71 L 194 96 L 210 96\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#m8_cyan)\"/>\n      <path d=\"M 154 132 L 194 132 L 194 114 L 210 114\" fill=\"none\" stroke=\"#818cf8\" stroke-width=\"2\" stroke-dasharray=\"4 2\" marker-end=\"url(#m8_ind)\"/>\n\n      <rect x=\"214\" y=\"24\" width=\"388\" height=\"148\" rx=\"10\" fill=\"#1e222a\" stroke=\"#fbbf24\" stroke-dasharray=\"5 3\"/>\n      <text x=\"408\" y=\"42\" fill=\"#fde68a\" font-size=\"10.4\" font-weight=\"700\" text-anchor=\"middle\">3. CỔNG GÁC TRÊN VPS (REVERSE PROXY / NGINX)</text>\n      <rect x=\"224\" y=\"54\" width=\"114\" height=\"74\" rx=\"7\" fill=\"#3b2610\" stroke=\"#f59e0b\"/><text x=\"281\" y=\"76\" fill=\"#fef3c7\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">Chốt 1: TLS</text><text x=\"281\" y=\"94\" fill=\"#fde68a\" font-size=\"8.8\" text-anchor=\"middle\">Mở khóa HTTPS</text><text x=\"281\" y=\"110\" fill=\"#fde68a\" font-size=\"8.8\" text-anchor=\"middle\">Chứng chỉ SSL</text>\n      <line x1=\"338\" y1=\"91\" x2=\"352\" y2=\"91\" stroke=\"#fbbf24\" stroke-width=\"2\" marker-end=\"url(#m8_gold)\"/>\n      <rect x=\"356\" y=\"54\" width=\"114\" height=\"74\" rx=\"7\" fill=\"#4c0519\" stroke=\"#fb7185\"/><text x=\"413\" y=\"76\" fill=\"#fecdd3\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">Chốt 2: Spam</text><text x=\"413\" y=\"94\" fill=\"#fda4af\" font-size=\"8.8\" text-anchor=\"middle\">Rate Limiter / IP</text><text x=\"413\" y=\"110\" fill=\"#fda4af\" font-size=\"8.8\" text-anchor=\"middle\">Quá tải → 429</text>\n      <line x1=\"470\" y1=\"91\" x2=\"484\" y2=\"91\" stroke=\"#34d399\" stroke-width=\"2\" marker-end=\"url(#m8_green)\"/>\n      <rect x=\"488\" y=\"54\" width=\"104\" height=\"74\" rx=\"7\" fill=\"#113326\" stroke=\"#34d399\"/><text x=\"540\" y=\"76\" fill=\"#d1fae5\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">Chốt 3: Proxy</text><text x=\"540\" y=\"94\" fill=\"#6ee7b7\" font-size=\"8.8\" text-anchor=\"middle\">Cỡ file ≤ 100MB</text><text x=\"540\" y=\"110\" fill=\"#6ee7b7\" font-size=\"8.8\" text-anchor=\"middle\">Chặn lớn → 413</text>\n      <text x=\"408\" y=\"152\" fill=\"#cbd5e1\" font-size=\"9.2\" text-anchor=\"middle\">Mọi luồng Internet đều phải qua đủ 3 chốt này mới được chạm vào mạng kín!</text>\n\n      <line x1=\"602\" y1=\"88\" x2=\"634\" y2=\"88\" stroke=\"#34d399\" stroke-width=\"2.2\" marker-end=\"url(#m8_green)\"/>\n      <line x1=\"634\" y1=\"118\" x2=\"606\" y2=\"118\" stroke=\"#38bdf8\" stroke-width=\"1.8\" stroke-dasharray=\"4 3\" marker-end=\"url(#m8_cyan)\"/>\n      <text x=\"618\" y=\"136\" fill=\"#7dd3fc\" font-size=\"8.6\" font-weight=\"700\" text-anchor=\"middle\">Trả &lt;1s</text>\n\n      <rect x=\"638\" y=\"46\" width=\"124\" height=\"106\" rx=\"9\" fill=\"#113326\" stroke=\"#22c55e\"/><text x=\"700\" y=\"80\" fill=\"#f8fafc\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">Máy chủ App</text><text x=\"700\" y=\"100\" fill=\"#86efac\" font-size=\"9.2\" text-anchor=\"middle\">Mạng kín nội bộ</text><text x=\"700\" y=\"118\" fill=\"#cbd5e1\" font-size=\"8.8\" text-anchor=\"middle\">(Upstream :8000)</text>\n\n      <rect x=\"214\" y=\"186\" width=\"548\" height=\"60\" rx=\"8\" fill=\"#131c2e\" stroke=\"#38bdf8\"/>\n      <text x=\"488\" y=\"204\" fill=\"#7dd3fc\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">💡 PHÂN BIỆT 2 CHIỀU TRẢ KẾT QUẢ</text>\n      <text x=\"488\" y=\"221\" fill=\"#cbd5e1\" font-size=\"9.2\" text-anchor=\"middle\">• Việc nhanh (&lt;1s: Login, Xem bài): trả thẳng trên đường HTTP này</text>\n      <text x=\"488\" y=\"237\" fill=\"#cbd5e1\" font-size=\"9.2\" text-anchor=\"middle\">• Việc AI lâu (6–8p): trả HTTP 202 → báo qua Push FCM (Cấu Trúc 04 · Tab 06)</text>\n    </svg>",
    "walkthrough": [
      "**Cột Trái (`Client ngoài Internet` — khớp App Mobile & Web SPA trên Tab 07):** Dù là **App Mobile** (đã đăng nhập JWT, gửi audio) hay **Web SPA** (mở link công khai không login) — cả hai đều chạy trên thiết bị người dùng ngoài mạng không tin cậy.",
      "**Vạch Đỏ (`Tường lửa VPS :443`):** Ngăn cách tuyệt đối thế giới Internet với máy chủ VPS; mọi kết nối vào server đều bị ép gom qua duy nhất 1 cổng **`HTTPS :443`**.",
      "**Khối Giữa (`Cổng gác Reverse Proxy` — khớp Ô 3 Tab 07):** Chạy liên tiếp 3 chốt: **Chốt 1** giải mã ổ khóa `TLS` → **Chốt 2** chặn spam theo IP bằng **`Rate Limiter` (`HTTP 429`)** → **Chốt 3** kiểm cỡ file (`≤100MB`, vượt trả `HTTP 413`) rồi mới chuyển vào **Máy chủ App (`:8000`)** nằm kín bên trong!",
      "**Mũi tên trả về (`Trả <1s`):** Mọi tác vụ nhanh trả thẳng kết quả qua cùng đường HTTP này. Còn tác vụ AI nặng 6–8 phút thì chỉ trả ngay `HTTP 202` rồi báo kết quả sau bằng **`Push FCM`** (xem tại **Cấu Trúc 04 · Tab 06**!)."
    ],
    "anatomy": [
      {
        "name": "1. Hai loại Client ngoài Internet (`App Mobile` vs `Web SPA`) & Ranh giới Cửa Biên",
        "desc": "• **App Mobile (Vùng 1):** Chạy trực tiếp trên điện thoại, lưu được file tạm SQLite & giữ thẻ `JWT` trong vùng bảo mật phần cứng, gửi cả JSON lẫn file âm thanh nặng.\n• **Web SPA (Ô 2):** Chạy trên trình duyệt bạn cùng lớp, không cần đăng nhập — chỉ gọi 1 API đọc công khai qua `share_token`.\n• **Quy tắc kiến trúc:** Client chạy ngoài Internet luôn bị coi là **không tin cậy** (ai cũng có thể giả mạo request) → Bắt buộc gom toàn bộ về 1 cửa kiểm duyệt duy nhất là **Reverse Proxy** trên VPS!"
      },
      {
        "name": "2. Bắt tay tạo ổ khóa (`TLS Handshake` & `TLS Termination`)",
        "desc": "Bước 1: Client chào Server → Bước 2: Server gửi **Chứng chỉ SSL** chứa Khóa công khai → Bước 3: Hai bên thỏa thuận ra **1 Khóa bí mật chung** mã hóa toàn bộ đường truyền. Giải mã ở Cổng gác gọi là **`TLS Termination`** để Backend bên trong chỉ xử lý `HTTP` nội bộ nhẹ CPU."
      },
      {
        "name": "3. Chặn Spam (`Rate Limiter · HTTP 429`) & Kiểm cỡ file (`HTTP 413`)",
        "desc": "• **`Rate Limiter`:** Đếm số lượt gọi của mỗi địa chỉ IP trong mỗi giây/phút ngay tại cổng Proxy — nếu 1 IP spam vượt ngưỡng (VD: tool dò mật khẩu đăng nhập hoặc xả upload liên tục), Proxy lập tức chặn thẳng bằng **`HTTP 429` (`Too Many Requests`)** trước khi kịp chạm tới Backend.\n• **Giới hạn cỡ file (`Max Body Size`):** Chặn sớm mọi gói gửi lên nặng quá giới hạn (`HTTP 413 · Payload Too Large`) ngay tại cửa biên để chống tràn RAM Backend."
      }
    ],
    "pitfalls": [
      {
        "trap": "Mở thẳng cổng ứng dụng (`:8000`) ra Internet bỏ qua Reverse Proxy",
        "fix": "Mất ổ khóa HTTPS (lộ mật khẩu trên Wi-Fi công cộng), mất Rate Limit và phơi trực tiếp Backend ra ngoài Internet."
      },
      {
        "trap": "Quên nâng giới hạn dung lượng file (`client_max_body_size`)",
        "fix": "Mặc định Reverse Proxy như Nginx chỉ nhận **1MB** — gửi file ghi âm 15MB sẽ ăn ngay lỗi **`HTTP 413`** (`Payload Too Large`)!"
      }
    ],
    "application": {
      "summary": "Ánh xạ khớp **1-đối-1 với toàn bộ Vùng 1 (App Mobile · Web SPA · Nginx :443) và Dải Hạ Tầng 2 Máy trên **Tab 07**:",
      "mapping": [
        {
          "orig": "Client 1 · App Di động (Vùng 1 Tab 07)",
          "ours": "**App Android (React Native / Expo TS)** gọi qua `[A1] HTTPS :443` kèm thẻ `JWT` & file `.m4a` (~15MB); khi mất mạng lưu tạm vào SQLite."
        },
        {
          "orig": "Client 2 · Web SPA Trình duyệt (Ô 2 Tab 07 · GĐ 2)",
          "ours": "**Trang Web xem link chia sẻ** gọi qua `[A2] GET /api/v1/share/{share_token}` (không login), chỉ hiện Tóm tắt/Mindmap/Câu hỏi — bị khóa 100% giọng gốc (`Zero Raw Audio`)."
        },
        {
          "orig": "Cổng Biên Reverse Proxy (Ô 3 Tab 07 · Nginx)",
          "ours": "**Nginx 1.27** trong Docker trên VPS mở duy nhất cổng `HTTPS :443` (SSL miễn phí **Let's Encrypt**), bật `limit_req_zone` chặn spam (`HTTP 429`) và chỉnh `client_max_body_size 100M;` chống dính `HTTP 413`."
        },
        {
          "orig": "Máy chủ App nội bộ (`Upstream` · FastAPI Tab 07)",
          "ours": "Chuyển tiếp yêu cầu sạch qua `[A3] HTTP nội bộ` về **`FastAPI (:8000)`** nằm trong mạng kín Docker (tuyệt đối không mở cổng `8000` ra Internet)."
        }
      ],
      "adaptations": [
        "**Khi nào mới bật Nginx?** Trong Dev (Task 01–11) ta chạy thẳng FastAPI cục bộ cho lẹ; tới **Task 12 (Infra Prod)** mới dựng đầy đủ `infra/nginx/` + SSL + Rate Limit lên VPS.",
        "**Tách bạch đường báo kết quả AI (6–8 phút):** Đường HTTPS qua Nginx chỉ lo nhận file trả `HTTP 202` (<1s) và phục vụ API đọc; còn lúc AI làm xong báo rung chuông thì đi theo đường **Push FCM** — xem trọn vẹn tại **Cấu Trúc 04 (Tab 06)**!"
      ]
    },
    "quickCheck": {
      "q": "Tại sao trong Vùng 1 (Tab 07), cả App Mobile lẫn Web SPA đều không được gọi thẳng vào FastAPI `:8000` mà bắt buộc đi qua Nginx `:443` với `client_max_body_size 100M`?",
      "a": "Để **Nginx** đứng làm 1 chốt chặn duy nhất ở ranh giới VPS: mở khóa **`HTTPS/TLS`** chống nghe lén Wi-Fi, chặn spam bằng **`Rate Limiter` (`HTTP 429`)**, và nâng giới hạn từ 1MB mặc định lên **`100M`** để sinh viên nộp file ghi âm 90–180 phút không bị chặn **`HTTP 413`**!"
    },
    "targetTabs": [
      {
        "pageId": "p01_arch",
        "label": "Áp dụng Vùng 1 tại Tab 07 →"
      }
    ]
  },
  {
    "id": "tech_backend_mod",
    "group": "grp_tech",
    "primaryTab": "Tab 07",
    "primaryPageId": "p01_arch",
    "code": "CẤU TRÚC 08",
    "title": "Vùng 2 (7A Core): Mở Ruột FastAPI Backend (Modular Monolith + 3 Tầng)",
    "tagline": "Định vị 3 khối của Vùng 2 (FastAPI · Ống Redis · PC GPU), rồi mở nắp bụng FastAPI xem 1 container chia 4 ngăn nghiệp vụ & gọi 1 chiều router → service → repository nối ra các kho thế nào.",
    "whyExists": "Trên Tab 07, **Vùng 2 (C4 Core)** đã tách phần AI nặng 6–8 phút sang **PC GPU Worker** qua **Ống Redis 7**. Còn toàn bộ API nhanh (`<1s`) & Cron cứu hộ gom vào **FastAPI (`FastAPI`)**. Nếu trong FastAPI bạn nhồi hết code vào 1–2 file ('mì tôm'), sửa Đăng nhập dễ làm gãy Ghi âm; ngược lại tách FastAPI thành 4–5 Microservices riêng cho 1 người code lại tốn RAM VPS, phát sinh lỗi mạng và khó giao dịch ACID. **Modular Monolith + 3 Tầng** là cấu trúc vừa gọn 1 container vừa giữ ranh giới sạch như Microservices!",
    "essenceReal": "**Tầm Vùng 2 (C4 Core):** Vùng 2 gồm **3 container** (`FastAPI :8000` · `Redis 7` · `PC GPU Worker`) — tách `PC GPU` ra máy riêng ở nhà vì AI chạy nặng, còn mọi API nhanh (`<1s`) gom chung vào **1 container `FastAPI :8000`**. **Bên trong bụng FastAPI (`Modular Monolith + 3 Tầng`):** chia code thành **4 ngăn nghiệp vụ khóa cửa riêng** (`auth/`, `subjects/`, `recordings/`, `system/`) đặt trên đế dùng chung `platform/`; trong mỗi ngăn luôn chạy đúng 1 chiều **`router.py → service.py → repository.py`**.",
    "realFlow": [
      "**Bước ① (`Ô 3 Nginx → recordings/router.py`):** Nginx bơm `POST /api/v1/recordings/upload` (`HTTP :8000` + `JWT + .m4a`) vào đúng cửa **`recordings/router.py`**. Router dùng `Pydantic` kiểm khuôn dữ liệu — **rẽ nhánh lỗi: sai khuôn đuổi thẳng `HTTP 422`**, chưa đụng xuống dưới.",
      "**Bước ② & ②b (`recordings/service.py` ⇄ `subjects/service.py`):** `recordings/service.py` cần kiểm sinh viên có đúng chủ môn học không (chống xem trộm IDOR) → **gọi chéo hợp lệ (`✅`) sang `subjects/service.py`** '(tuyệt đối cấm chọc thẳng `subjects/repository.py` `❌`)'. **Rẽ nhánh lỗi: không phải chủ trả thẳng `HTTP 403`**.",
      "**Bước ③ (`recordings/repository.py → platform/`):** Đạt mọi luật nghiệp vụ, `recordings/repository.py` chỉ ghi bảng thuộc quyền ngăn mình và gọi xuống tầng đáy **`platform/`** (`storage.py`, `database.py`, `redis.py`) để nói chuyện với các container ngoài.",
      "**Bước ④ (`FastAPI → MinIO · PostgreSQL · Redis 7 Redis`):** `platform/` nối mạng Docker kín ra 3 container bên ngoài: `PUT .m4a` vào **MinIO (`:9000`)**, `INSERT recordings` vào **PostgreSQL (`:5432`)**, và `LPUSH` phiếu vào **Redis 7 Redis (`:6379`)** *(để **PC GPU GPU** tự kéo `BRPOP` xử lý nền — xem Cấu Trúc 04 & 02)*.",
      "**Bước ⑤ (Trả ngược ra `Ô 3 Nginx`):** `repository → service → router` trả gọn **`HTTP 202 Accepted` (`<1s`)** ra `Ô 3 Nginx` → điện thoại sinh viên báo 'Đã nhận' ngay lập tức!"
    ],
    "techChoice": {
      "pick": "Vùng 2 tách 3 container (`FastAPI :8000 Modular Monolith` + `Redis 7` + `PC GPU`), trong đó `FastAPI` chia 4 ngăn MVP × 3 tầng (`router → service → repository`)",
      "skip": "Nhồi hết API vào 1–2 file 'mì tôm' HOẶC tách `FastAPI` thành 4–5 Microservices riêng cho 1 người code",
      "why": "Giữ toàn bộ API nhanh (`<5 QPS`) chạy chung 1 container VPS dễ debug, gọi chéo trong RAM không tốn độ trễ mạng, nhưng vẫn khóa ranh giới sạch để sau này cần tách Microservice chỉ việc nhấc nguyên thư mục đi.",
      "cost": "Phải giữ kỷ luật: mỗi ngăn chỉ chạm bảng DB của mình và gọi chéo bắt buộc đi qua cửa `service.py`."
    },
    "analogy": "Vùng 2 giống xưởng gồm 3 khu tách biệt (Văn phòng `FastAPI` · Quầy phiếu `Redis 7` · Xưởng nặng `PC GPU`), trong đó Văn phòng `FastAPI` chia 4 phòng nghiệp vụ khóa cửa riêng dùng chung tầng hạ tầng `platform/`.",
    "svg": "<svg viewBox=\"0 0 780 416\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Vùng 2 C4 Core phóng to ruột FastAPI :8000 Modular Monolith 3 tầng và nối sang Ô 3, 5, 6, 7, 8\">\n      <defs>\n        <marker id=\"m9_cyan\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#38bdf8\"/></marker>\n        <marker id=\"m9_green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#34d399\"/></marker>\n        <marker id=\"m9_gold\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fbbf24\"/></marker>\n        <marker id=\"m9_rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fb7185\"/></marker>\n        <marker id=\"m9_blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#60a5fa\"/></marker>\n        <marker id=\"m9_purp\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#a855f7\"/></marker>\n      </defs>\n      <rect x=\"6\" y=\"6\" width=\"768\" height=\"404\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n\n      <text x=\"20\" y=\"25\" fill=\"#6ee7b7\" font-size=\"9.6\" font-weight=\"700\">📍 ĐỊNH VỊ TRÊN TAB 07: VÙNG 2 (C4 CORE) GỒM 3 Ô — BÀI NÀY MỞ RUỘT FastAPI (MODULAR MONOLITH)</text>\n      <rect x=\"18\" y=\"36\" width=\"84\" height=\"34\" rx=\"7\" fill=\"#1e293b\" stroke=\"#fbbf24\"/>\n      <text x=\"60\" y=\"50\" fill=\"#fde68a\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">Ô 3 · Nginx</text>\n      <text x=\"60\" y=\"63\" fill=\"#cbd5e1\" font-size=\"7.8\" text-anchor=\"middle\">Vùng 1 (:443)</text>\n      <line x1=\"102\" y1=\"53\" x2=\"128\" y2=\"53\" stroke=\"#fbbf24\" stroke-width=\"1.8\" marker-end=\"url(#m9_gold)\"/>\n\n      <rect x=\"132\" y=\"31\" width=\"490\" height=\"44\" rx=\"8\" fill=\"#0f1f1a\" stroke=\"#34d399\" stroke-dasharray=\"4 3\"/>\n      <rect x=\"140\" y=\"36\" width=\"174\" height=\"34\" rx=\"7\" fill=\"#064e3b\" stroke=\"#34d399\" stroke-width=\"2\"/>\n      <text x=\"227\" y=\"50\" fill=\"#ecfdf5\" font-size=\"9.4\" font-weight=\"700\" text-anchor=\"middle\">🔍 FastAPI · FastAPI Backend</text>\n      <text x=\"227\" y=\"63\" fill=\"#6ee7b7\" font-size=\"8\" font-weight=\"700\" text-anchor=\"middle\">Modular Monolith · Mở ruột ↓</text>\n\n      <line x1=\"314\" y1=\"53\" x2=\"344\" y2=\"53\" stroke=\"#fbbf24\" stroke-width=\"1.6\" marker-end=\"url(#m9_gold)\"/>\n      <text x=\"329\" y=\"47\" fill=\"#fcd34d\" font-size=\"7.4\" font-weight=\"700\" text-anchor=\"middle\">LPUSH</text>\n      <rect x=\"348\" y=\"36\" width=\"114\" height=\"34\" rx=\"7\" fill=\"#3b2610\" stroke=\"#f59e0b\"/>\n      <text x=\"405\" y=\"50\" fill=\"#fef3c7\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">Redis 7 · Redis 7</text>\n      <text x=\"405\" y=\"63\" fill=\"#fcd34d\" font-size=\"7.8\" text-anchor=\"middle\">Cache/Queue (CT 4, 9)</text>\n\n      <line x1=\"462\" y1=\"53\" x2=\"492\" y2=\"53\" stroke=\"#a855f7\" stroke-width=\"1.6\" marker-end=\"url(#m9_purp)\"/>\n      <text x=\"477\" y=\"47\" fill=\"#d8b4fe\" font-size=\"7.4\" font-weight=\"700\" text-anchor=\"middle\">BRPOP</text>\n      <rect x=\"496\" y=\"36\" width=\"118\" height=\"34\" rx=\"7\" fill=\"#27183d\" stroke=\"#a855f7\"/>\n      <text x=\"555\" y=\"50\" fill=\"#f3e8ff\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">PC GPU · PC GPU AI</text>\n      <text x=\"555\" y=\"63\" fill=\"#d8b4fe\" font-size=\"7.8\" text-anchor=\"middle\">Tách riêng ở nhà (CT 2)</text>\n\n      <line x1=\"622\" y1=\"53\" x2=\"644\" y2=\"53\" stroke=\"#60a5fa\" stroke-width=\"1.8\" marker-end=\"url(#m9_blue)\"/>\n      <rect x=\"648\" y=\"36\" width=\"114\" height=\"34\" rx=\"7\" fill=\"#172554\" stroke=\"#60a5fa\"/>\n      <text x=\"705\" y=\"50\" fill=\"#dbeafe\" font-size=\"9.1\" font-weight=\"700\" text-anchor=\"middle\">Vùng 3 · Kho lưu</text>\n      <text x=\"705\" y=\"63\" fill=\"#93c5fd\" font-size=\"7.8\" text-anchor=\"middle\">MinIO · PostgreSQL PG</text>\n\n      <line x1=\"140\" y1=\"70\" x2=\"126\" y2=\"96\" stroke=\"#34d399\" stroke-width=\"1.2\" stroke-dasharray=\"3 3\" opacity=\"0.75\"/>\n      <line x1=\"314\" y1=\"70\" x2=\"594\" y2=\"96\" stroke=\"#34d399\" stroke-width=\"1.2\" stroke-dasharray=\"3 3\" opacity=\"0.75\"/>\n\n      <rect x=\"14\" y=\"152\" width=\"76\" height=\"68\" rx=\"8\" fill=\"#1e293b\" stroke=\"#fbbf24\"/>\n      <text x=\"52\" y=\"173\" fill=\"#fde68a\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">Ô 3 · Nginx</text>\n      <text x=\"52\" y=\"189\" fill=\"#e2e8f0\" font-size=\"8.2\" text-anchor=\"middle\">HTTP :8000</text>\n      <text x=\"52\" y=\"204\" fill=\"#94a3b8\" font-size=\"7.8\" text-anchor=\"middle\">JWT + .m4a</text>\n\n      <rect x=\"126\" y=\"96\" width=\"468\" height=\"282\" rx=\"10\" fill=\"#0f172a\" stroke=\"#34d399\" stroke-width=\"1.8\"/>\n      <text x=\"138\" y=\"114\" fill=\"#6ee7b7\" font-size=\"9.5\" font-weight=\"700\">🔍 RUỘT FastAPI · FASTAPI MODULAR MONOLITH (1 CONTAINER CHUNG · 4 NGĂN ĐỘC LẬP)</text>\n\n      <line x1=\"90\" y1=\"170\" x2=\"142\" y2=\"170\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#m9_cyan)\"/>\n      <text x=\"108\" y=\"162\" fill=\"#7dd3fc\" font-size=\"8.2\" font-weight=\"700\" text-anchor=\"middle\">① POST</text>\n      <line x1=\"142\" y1=\"202\" x2=\"92\" y2=\"202\" stroke=\"#34d399\" stroke-width=\"2\" stroke-dasharray=\"4 2\" marker-end=\"url(#m9_green)\"/>\n      <text x=\"108\" y=\"216\" fill=\"#6ee7b7\" font-size=\"8.2\" font-weight=\"700\" text-anchor=\"middle\">⑤ 202</text>\n\n      <rect x=\"136\" y=\"124\" width=\"448\" height=\"110\" rx=\"8\" fill=\"#0d261e\" stroke=\"#22c55e\" stroke-width=\"1.4\"/>\n      <text x=\"146\" y=\"140\" fill=\"#86efac\" font-size=\"8.9\" font-weight=\"700\">NGĂN recordings/ — Chủ 6 bảng AI Core (Mỗi ngăn đều chia đúng 3 tầng 1 chiều này!)</text>\n\n      <rect x=\"144\" y=\"148\" width=\"120\" height=\"78\" rx=\"7\" fill=\"#0c2d48\" stroke=\"#38bdf8\"/>\n      <text x=\"204\" y=\"164\" fill=\"#f8fafc\" font-size=\"9.6\" font-weight=\"700\" text-anchor=\"middle\">1. router.py</text>\n      <text x=\"204\" y=\"178\" fill=\"#93c5fd\" font-size=\"8.2\" text-anchor=\"middle\">Nhận HTTP · JWT</text>\n      <text x=\"204\" y=\"191\" fill=\"#93c5fd\" font-size=\"8.2\" text-anchor=\"middle\">Pydantic kiểm khuôn</text>\n      <rect x=\"150\" y=\"200\" width=\"108\" height=\"19\" rx=\"4\" fill=\"#4c0519\" stroke=\"#fb7185\"/>\n      <text x=\"204\" y=\"213\" fill=\"#fecdd3\" font-size=\"7.9\" font-weight=\"700\" text-anchor=\"middle\">❌ Sai khuôn → 422</text>\n\n      <line x1=\"264\" y1=\"184\" x2=\"294\" y2=\"184\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#m9_cyan)\"/>\n      <text x=\"279\" y=\"176\" fill=\"#7dd3fc\" font-size=\"8.8\" font-weight=\"700\" text-anchor=\"middle\">②</text>\n\n      <rect x=\"296\" y=\"148\" width=\"128\" height=\"78\" rx=\"7\" fill=\"#113326\" stroke=\"#34d399\"/>\n      <text x=\"360\" y=\"164\" fill=\"#f8fafc\" font-size=\"9.6\" font-weight=\"700\" text-anchor=\"middle\">2. service.py</text>\n      <text x=\"360\" y=\"178\" fill=\"#6ee7b7\" font-size=\"8.2\" text-anchor=\"middle\">Luật nghiệp vụ</text>\n      <text x=\"360\" y=\"191\" fill=\"#6ee7b7\" font-size=\"8.2\" text-anchor=\"middle\">Chống xem trộm IDOR</text>\n      <rect x=\"302\" y=\"200\" width=\"116\" height=\"19\" rx=\"4\" fill=\"#4c0519\" stroke=\"#fb7185\"/>\n      <text x=\"360\" y=\"213\" fill=\"#fecdd3\" font-size=\"7.9\" font-weight=\"700\" text-anchor=\"middle\">❌ Sai chủ môn → 403</text>\n\n      <line x1=\"424\" y1=\"184\" x2=\"454\" y2=\"184\" stroke=\"#34d399\" stroke-width=\"2\" marker-end=\"url(#m9_green)\"/>\n      <text x=\"439\" y=\"176\" fill=\"#6ee7b7\" font-size=\"8.8\" font-weight=\"700\" text-anchor=\"middle\">③</text>\n\n      <rect x=\"456\" y=\"148\" width=\"120\" height=\"78\" rx=\"7\" fill=\"#172554\" stroke=\"#60a5fa\"/>\n      <text x=\"516\" y=\"164\" fill=\"#f8fafc\" font-size=\"9.6\" font-weight=\"700\" text-anchor=\"middle\">3. repository.py</text>\n      <text x=\"516\" y=\"178\" fill=\"#bfdbfe\" font-size=\"8.2\" text-anchor=\"middle\">Chỉ ghi 6 bảng</text>\n      <text x=\"516\" y=\"191\" fill=\"#bfdbfe\" font-size=\"8.2\" text-anchor=\"middle\">của recordings/</text>\n      <rect x=\"462\" y=\"200\" width=\"108\" height=\"19\" rx=\"4\" fill=\"#0f172a\" stroke=\"#60a5fa\"/>\n      <text x=\"516\" y=\"213\" fill=\"#93c5fd\" font-size=\"7.9\" font-weight=\"700\" text-anchor=\"middle\">🔒 Bảng của mình</text>\n\n      <rect x=\"136\" y=\"264\" width=\"98\" height=\"56\" rx=\"7\" fill=\"#27183d\" stroke=\"#a855f7\"/>\n      <text x=\"185\" y=\"282\" fill=\"#f3e8ff\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">NGĂN auth/</text>\n      <text x=\"185\" y=\"296\" fill=\"#d8b4fe\" font-size=\"8\" text-anchor=\"middle\">users · devices</text>\n      <text x=\"185\" y=\"310\" fill=\"#94a3b8\" font-size=\"7.6\" text-anchor=\"middle\">(cũng 3 tầng)</text>\n\n      <rect x=\"244\" y=\"264\" width=\"232\" height=\"56\" rx=\"7\" fill=\"#102a43\" stroke=\"#0ea5e9\"/>\n      <rect x=\"252\" y=\"272\" width=\"102\" height=\"26\" rx=\"5\" fill=\"#113326\" stroke=\"#34d399\"/>\n      <text x=\"303\" y=\"288\" fill=\"#ecfdf5\" font-size=\"8.4\" font-weight=\"700\" text-anchor=\"middle\">service.py ✅</text>\n      <rect x=\"366\" y=\"272\" width=\"102\" height=\"26\" rx=\"5\" fill=\"#3b0d1b\" stroke=\"#fb7185\" stroke-dasharray=\"3 2\"/>\n      <text x=\"417\" y=\"288\" fill=\"#fecdd3\" font-size=\"8.4\" font-weight=\"700\" text-anchor=\"middle\">repository.py 🔒</text>\n      <text x=\"360\" y=\"312\" fill=\"#7dd3fc\" font-size=\"8.3\" font-weight=\"700\" text-anchor=\"middle\">NGĂN subjects/ (Chủ bảng subjects)</text>\n\n      <rect x=\"486\" y=\"264\" width=\"98\" height=\"56\" rx=\"7\" fill=\"#3b2610\" stroke=\"#f59e0b\"/>\n      <text x=\"535\" y=\"282\" fill=\"#fef3c7\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">NGĂN system/</text>\n      <text x=\"535\" y=\"296\" fill=\"#fcd34d\" font-size=\"8\" text-anchor=\"middle\">/health · Cron 5p</text>\n      <text x=\"535\" y=\"310\" fill=\"#94a3b8\" font-size=\"7.6\" text-anchor=\"middle\">(cứu kẹt &gt;15p)</text>\n\n      <line x1=\"322\" y1=\"226\" x2=\"322\" y2=\"270\" stroke=\"#34d399\" stroke-width=\"2\" marker-end=\"url(#m9_green)\"/>\n      <rect x=\"184\" y=\"240\" width=\"130\" height=\"17\" rx=\"4\" fill=\"#064e3b\" stroke=\"#34d399\"/>\n      <text x=\"249\" y=\"251\" fill=\"#ecfdf5\" font-size=\"8\" font-weight=\"700\" text-anchor=\"middle\">②b ✅ Gọi service.py</text>\n\n      <line x1=\"404\" y1=\"226\" x2=\"404\" y2=\"270\" stroke=\"#fb7185\" stroke-width=\"1.8\" stroke-dasharray=\"3 2\" marker-end=\"url(#m9_rose)\"/>\n      <rect x=\"412\" y=\"240\" width=\"136\" height=\"17\" rx=\"4\" fill=\"#4c0519\" stroke=\"#fb7185\"/>\n      <text x=\"480\" y=\"251\" fill=\"#fecdd3\" font-size=\"8\" font-weight=\"700\" text-anchor=\"middle\">❌ Cấm chọc repo.py!</text>\n\n      <rect x=\"136\" y=\"332\" width=\"448\" height=\"36\" rx=\"7\" fill=\"#1e293b\" stroke=\"#64748b\"/>\n      <text x=\"360\" y=\"347\" fill=\"#e2e8f0\" font-size=\"8.9\" font-weight=\"700\" text-anchor=\"middle\">Tầng Đáy Dùng Chung — platform/ (Cả 4 ngăn gọi xuống đây để nối ra kho)</text>\n      <text x=\"360\" y=\"361\" fill=\"#94a3b8\" font-size=\"8\" text-anchor=\"middle\">storage.py (MinIO) · database.py (Postgres) · redis.py (Redis) · security.py (JWT)</text>\n\n      <path d=\"M 576 184 L 610 184 M 584 350 L 610 350 M 610 166 L 610 350\" fill=\"none\" stroke=\"#60a5fa\" stroke-width=\"1.8\"/>\n      <line x1=\"610\" y1=\"166\" x2=\"624\" y2=\"166\" stroke=\"#38bdf8\" stroke-width=\"1.8\" marker-end=\"url(#m9_cyan)\"/>\n      <line x1=\"610\" y1=\"238\" x2=\"624\" y2=\"238\" stroke=\"#60a5fa\" stroke-width=\"1.8\" marker-end=\"url(#m9_blue)\"/>\n      <line x1=\"610\" y1=\"318\" x2=\"624\" y2=\"318\" stroke=\"#fbbf24\" stroke-width=\"1.8\" marker-end=\"url(#m9_gold)\"/>\n      <rect x=\"600\" y=\"196\" width=\"20\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#60a5fa\"/>\n      <text x=\"610\" y=\"208\" fill=\"#93c5fd\" font-size=\"8.8\" font-weight=\"700\" text-anchor=\"middle\">④</text>\n\n      <rect x=\"626\" y=\"138\" width=\"136\" height=\"56\" rx=\"8\" fill=\"#0f2940\" stroke=\"#38bdf8\"/>\n      <text x=\"694\" y=\"156\" fill=\"#e0f2fe\" font-size=\"9.3\" font-weight=\"700\" text-anchor=\"middle\">MinIO · MinIO (:9000)</text>\n      <text x=\"694\" y=\"171\" fill=\"#7dd3fc\" font-size=\"8.2\" text-anchor=\"middle\">PUT file .m4a</text>\n      <text x=\"694\" y=\"185\" fill=\"#94a3b8\" font-size=\"7.8\" text-anchor=\"middle\">(Vùng 3 · Object S3)</text>\n\n      <rect x=\"626\" y=\"210\" width=\"136\" height=\"56\" rx=\"8\" fill=\"#172554\" stroke=\"#60a5fa\"/>\n      <text x=\"694\" y=\"228\" fill=\"#dbeafe\" font-size=\"9.3\" font-weight=\"700\" text-anchor=\"middle\">PostgreSQL · Postgres (:5432)</text>\n      <text x=\"694\" y=\"243\" fill=\"#93c5fd\" font-size=\"8.2\" text-anchor=\"middle\">INSERT recordings</text>\n      <text x=\"694\" y=\"257\" fill=\"#94a3b8\" font-size=\"7.8\" text-anchor=\"middle\">(Vùng 3 · 19 Bảng)</text>\n\n      <rect x=\"626\" y=\"282\" width=\"136\" height=\"72\" rx=\"8\" fill=\"#3b2610\" stroke=\"#f59e0b\"/>\n      <text x=\"694\" y=\"300\" fill=\"#fef3c7\" font-size=\"9.3\" font-weight=\"700\" text-anchor=\"middle\">Redis 7 · Redis (:6379)</text>\n      <text x=\"694\" y=\"315\" fill=\"#fcd34d\" font-size=\"8.2\" text-anchor=\"middle\">LPUSH phiếu việc</text>\n      <text x=\"694\" y=\"330\" fill=\"#d8b4fe\" font-size=\"8.1\" font-weight=\"700\" text-anchor=\"middle\">→ PC GPU GPU rút BRPOP</text>\n      <text x=\"694\" y=\"344\" fill=\"#94a3b8\" font-size=\"7.6\" text-anchor=\"middle\">(Vùng 2 · CT 04 &amp; 09)</text>\n\n      <rect x=\"16\" y=\"384\" width=\"746\" height=\"20\" rx=\"5\" fill=\"#111827\" stroke=\"#334155\"/>\n      <text x=\"389\" y=\"397\" fill=\"#bae6fd\" font-size=\"8.5\" font-weight=\"700\" text-anchor=\"middle\">① Nginx → router (sai→422) → ② service (②b gọi service ngăn khác / sai→403) → ③ repo + platform/ → ④ Redis 7, 7, 8 → ⑤ Trả 202!</text>\n    </svg>",
    "walkthrough": [
      "**Thanh định vị trên cùng:** Vùng 2 (C4 Core) của Tab 07 có 3 container (`FastAPI :8000` · `Redis 7` · `PC GPU`); bài này phóng to mở bụng **FastAPI (Modular Monolith)**.",
      "**Bên trong FastAPI (`NGĂN recordings/`):** Request từ **Ô 3 Nginx (`①`)** đi đúng 1 chiều `router.py` (sai→`422`) → `service.py` (`②b` gọi chéo `subjects/service.py ✅`, cấm chọc `subjects/repository.py ❌`; sai→`403`) → `repository.py` (`③`).",
      "**Đáy `platform/` → 3 container ngoài (`④`):** Mọi ngăn gọi qua tầng đáy `platform/` để đẩy ra **MinIO**, **PostgreSQL**, và **Redis 7 Redis** (để **PC GPU GPU** rút `BRPOP`), rồi trả ngược **`⑤ HTTP 202`** về Nginx!"
    ],
    "anatomy": [
      {
        "name": "1. Vì sao Vùng 2 (C4 Core) tách 3 container (`FastAPI · Redis 7 · PC GPU`), còn riêng `FastAPI` lại gom làm `Modular Monolith`?",
        "desc": "• **Tách `PC GPU Worker` ra máy riêng (qua `Redis 7`):** AI chạy 6–8 phút và ăn tới **8GB VRAM** — không thể nhét chung vào VPS web được.\n• **Gom 4 nghiệp vụ API nhanh vào 1 container `FastAPI :8000`:** Đăng nhập (`auth/`), Môn học (`subjects/`), Ghi âm (`recordings/`), Cron cứu hộ (`system/`) đều nhẹ (`<1s`) và dùng chung Postgres. Gom thành 1 `Modular Monolith` giúp gọi nhau ngay trong RAM (0ms mạng), deploy 1 container gọn nhẹ nhưng ranh giới code vẫn sạch như Microservices!"
      },
      {
        "name": "2. Ba (3) luật vàng chia ngăn của `Modular Monolith` (nhìn trên hình)",
        "desc": "① **Mỗi bảng DB chỉ 1 ngăn làm chủ:** `recordings/repository.py` chỉ chạm 6 bảng AI Core, tuyệt đối không tự viết SQL vào bảng `subjects` hay `users`.\n② **Gọi chéo chỉ qua cửa `service.py` (`②b ✅`), cấm chọc `repository.py` ngăn khác (`❌`):** Nhờ đó đổi cấu trúc bảng bên `subjects/` không làm gãy code bên `recordings/`.\n③ **Tầng đáy dùng chung (`platform/`):** Gom kết nối Postgres, MinIO, Redis, JWT về đúng 1 chỗ nằm dưới đáy cả 4 ngăn."
      },
      {
        "name": "3. Bên trong mỗi ngăn chia 3 tầng 1 chiều (`router → service → repository`)",
        "desc": "• **`1. router.py`:** Nhận HTTP từ `Ô 3 Nginx`, giải mã `JWT` và kiểm khuôn `Pydantic` (sai trả `422`).\n• **`2. service.py`:** Nơi duy nhất chứa luật nghiệp vụ, kiểm chủ sở hữu chống IDOR (sai trả `403`) và gọi chéo sang `service.py` ngăn khác.\n• **`3. repository.py`:** Chỉ làm 1 việc là chạy SQL trên bảng của ngăn mình thông qua `platform/database.py`."
      }
    ],
    "pitfalls": [
      {
        "trap": "Viết thẳng SQL hoặc gọi chéo `subjects/repository.py` ngay trong `recordings/router.py`",
        "fix": "Phá vỡ ranh giới Modular Monolith thành 'code mì tôm' — sau này đổi cột trong bảng `subjects` sẽ gãy dây chuyền khắp dự án!"
      },
      {
        "trap": "Tách `FastAPI :8000` thành 4–5 Microservices riêng ngay từ MVP khi chỉ có 1 người code",
        "fix": "Đội 1 người tách Microservices sớm sẽ tốn gấp 4 lần RAM VPS và ngập lỗi mạng. Giữ **Modular Monolith** trong `FastAPI`, chỉ tách riêng **PC GPU GPU Worker** vì khác hẳn phần cứng!"
      }
    ],
    "application": {
      "summary": "Ánh xạ 1-1 từ **Vùng 2 (C4 Core)** xuống cây thư mục thật `backend/app/` của **App Ghi Âm AI (Tab 07 & Task 01–04, 07–08)**:",
      "mapping": [
        {
          "orig": "3 Khối Vùng 2 (C4 Core)",
          "ours": "**FastAPI `ghiam_backend`** (`Modular Monolith` VPS) · **Redis 7 `ghiam_redis`** (Cache + Queue, học ở CT 04 & 09) · **PC GPU `GPU Worker`** (PC RTX ở nhà, học ở CT 02)."
        },
        {
          "orig": "4 Ngăn nghiệp vụ trong FastAPI",
          "ours": "`auth/` (`users`, `user_devices`) · `subjects/` (`subjects`, `subject_keywords`) · `recordings/` (6 bảng AI Core) · `system/` (`/health` + `scheduler.py` Cron 5p)."
        },
        {
          "orig": "Gọi chéo qua `service.py` (`②b ✅`)",
          "ours": "Khi `recordings/service.py` (Task 04) kiểm tra sinh viên có đúng chủ môn không, nó **cấm query thẳng bảng `subjects`** mà gọi `subjects.service.verify_subject_owner()`!"
        },
        {
          "orig": "Tầng đáy `platform/` → Redis 7, 7, 8",
          "ours": "`backend/app/platform/`: `storage.py` (nối MinIO), `database.py` (nối PostgreSQL), `redis.py` (nối Redis 7 Redis), `security.py` (JWT/Argon2id)."
        }
      ],
      "adaptations": [
        "**Chừa khe GĐ 2–4:** Sau MVP chỉ việc thêm 3 ngăn ngang hàng `slides/`, `exams/`, `billing/` nằm ngay cạnh 4 ngăn cũ trên cùng tầng đáy `platform/` — không phải đập đi xây lại!"
      ]
    },
    "quickCheck": {
      "q": "Trên Tab 07 Vùng 2, vì sao ta tách **`PC GPU Worker`** ra container/máy riêng nhưng lại gom 4 nghiệp vụ API vào chung **1 `FastAPI Modular Monolith`** — và khi `recordings/` muốn kiểm chủ môn học trong bảng `subjects`, nó phải gọi vào file nào?",
      "a": "**(1)** Tách `PC GPU` vì AI chạy 6–8p & cần 8GB VRAM; gom 4 API nhanh (`<1s`) vào `FastAPI Modular Monolith` để đỡ tốn RAM VPS, gọi nhau trong RAM không độ trễ mạng. **(2)** `recordings/service.py` **cấm query thẳng bảng `subjects`**, mà bắt buộc gọi qua cửa **`subjects/service.py`**!"
    },
    "targetTabs": [
      {
        "pageId": "p01_arch",
        "label": "Áp dụng Vùng 2 tại Tab 07 →"
      }
    ]
  },
  {
    "id": "tech_cache",
    "group": "grp_tech",
    "primaryTab": "Tab 07",
    "primaryPageId": "p01_arch",
    "code": "CẤU TRÚC 09",
    "title": "Vùng 2 · Redis 7 Cache RAM (Redis Cache-Aside · TTL & Xóa Cache)",
    "tagline": "Kiến trúc bộ nhớ đệm ngay cạnh FastAPI Backend: dùng RAM (Redis 7 ~1ms) gánh tải đọc & giữ phiên đăng nhập thay cho ổ cứng Hình trụ PostgreSQL 16 (~20–50ms), gắn hạn giờ TTL và xóa khóa (DEL) khi DB đổi.",
    "whyExists": "Đọc dữ liệu từ ổ cứng Database (`Hình trụ PostgreSQL 16`) mất ~20–50ms. Nếu 500 bạn cùng lớp cùng mở 1 link bài giảng chia sẻ, hoặc mỗi lần kiểm tra phiên đăng nhập đều chọc xuống ổ cứng, Database sẽ nặng tải vô ích! **Cache trên RAM (`Redis 7`)** trả kết quả trong **`~1ms`** (nhanh gấp 20–50 lần) và gánh trọn lượt đọc lặp lại.",
    "essenceReal": "Nằm ở **Vùng 2 · Ống `Redis 7` (chạy trên RAM `~1ms`)** ngay cạnh `FastAPI :8000` (và tầng phụ `SQLite` `~0ms` ngay trên điện thoại `App Mobile`): là **cơ chế lưu bản sao dữ liệu hay đọc & phiên đăng nhập trên bộ nhớ tốc độ cao** thay vì lần nào cũng chọc xuống ổ cứng `Hình trụ PostgreSQL 16` (`~20–50ms`), luôn gắn **hạn giờ `TTL`** và **xóa ngay (`DEL`)** khi dữ liệu gốc đổi.",
    "realFlow": [
      "**Luồng 1 — Phiên đăng nhập (MVP Task 02):** Đăng nhập xong FastAPI gọi `SET refresh:{jti} user_id EX 604800` lưu trên Redis (`TTL 7 ngày`). Khi sinh viên bấm **Đăng xuất** → FastAPI gọi ngay **`DEL refresh:{jti}`** → phiên bị hủy tức thì!",
      "**Luồng 2 — Đọc nhanh `Cache-Aside` (Web Share GĐ 2):** Bạn cùng lớp mở link chia sẻ → FastAPI hỏi `GET share:{token}` trên Redis → **HIT** (có sẵn): trả ngay `~1ms` không chạm Postgres | **MISS** (chưa có): đọc Postgres (`~20ms`) → nạp bản sao lên Redis kèm `TTL 10p` → trả về.",
      "**Luồng 3 — Chống dữ liệu cũ (`DEL`):** Khi Webhook MoMo chốt gói VIP trong Postgres (`COMMIT`), FastAPI lập tức gọi **`DEL user_vip:{id}`** trên Redis để lần mở App kế tiếp thấy ngay trạng thái VIP mới!"
    ],
    "techChoice": {
      "pick": "Redis 7 (dùng cho `Refresh Token TTL` + `Queue` ở MVP; bật thêm `Cache-Aside` cho Web Share/VIP ở GĐ 2–4)",
      "skip": "Tạo thêm bảng SQL `refresh_tokens` nặng DB hoặc bật Cache phức tạp cho mọi API ngay từ MVP 100 user",
      "why": "Giữ sạch đúng 19 bảng SQL, đăng xuất xóa khóa trên RAM trong `~1ms`, và tận dụng chung container Redis đã dựng sẵn ở Task 01 không tốn thêm RAM VPS.",
      "cost": "Luôn phải nhớ gắn `TTL` chống đầy RAM và gọi `DEL` mỗi khi sửa dữ liệu gốc trong Postgres."
    },
    "analogy": "Giống tủ lạnh mini đặt ngay cạnh bàn học (`RAM Redis`) để sẵn mấy món hay dùng nhất, thay vì mỗi lần cần lại chạy xuống siêu thị tầng trệt (`Ổ cứng Database`).",
    "svg": "<svg viewBox=\"0 0 780 258\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cấu trúc chuẩn Cache RAM Cache-Aside TTL và Xóa Cache\">\n      <defs>\n        <marker id=\"m10_cyan\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#38bdf8\"/></marker>\n        <marker id=\"m10_rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fb7185\"/></marker>\n        <marker id=\"m10_green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#34d399\"/></marker>\n      </defs>\n      <rect x=\"8\" y=\"8\" width=\"764\" height=\"242\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n      <text x=\"24\" y=\"30\" fill=\"#fde68a\" font-size=\"10.8\" font-weight=\"700\">1. HAI TẦNG LƯU TẠM DÙNG TRONG HỆ THỐNG (NHANH NHẤT → DÙNG CHUNG)</text>\n      <rect x=\"22\" y=\"42\" width=\"352\" height=\"44\" rx=\"7\" fill=\"#0c2d48\" stroke=\"#38bdf8\"/><text x=\"198\" y=\"61\" fill=\"#f8fafc\" font-size=\"10.3\" font-weight=\"700\" text-anchor=\"middle\">Tầng 1 · Lưu cục bộ trên Điện thoại (~0ms)</text><text x=\"198\" y=\"77\" fill=\"#93c5fd\" font-size=\"9\" text-anchor=\"middle\">SQLite trên App Android (mở bài gần nhất kể cả mất 4G)</text>\n      <rect x=\"394\" y=\"42\" width=\"362\" height=\"44\" rx=\"7\" fill=\"#3b2610\" stroke=\"#f59e0b\"/><text x=\"575\" y=\"61\" fill=\"#fef3c7\" font-size=\"10.3\" font-weight=\"700\" text-anchor=\"middle\">Tầng 2 · Cache RAM dùng chung trên Server (~1ms)</text><text x=\"575\" y=\"77\" fill=\"#fcd34d\" font-size=\"9\" text-anchor=\"middle\">Redis 7 (Lưu Refresh Token TTL · Cache Web Share / VIP)</text>\n\n      <line x1=\"24\" y1=\"98\" x2=\"756\" y2=\"98\" stroke=\"#334155\" stroke-dasharray=\"4 4\"/>\n      <text x=\"24\" y=\"119\" fill=\"#7dd3fc\" font-size=\"10.8\" font-weight=\"700\">2. LUỒNG CACHE-ASIDE CHUẨN (TRÚNG CACHE HIT vs TRƯỢT CACHE MISS)</text>\n      <rect x=\"22\" y=\"132\" width=\"132\" height=\"58\" rx=\"8\" fill=\"#113326\" stroke=\"#34d399\"/><text x=\"88\" y=\"156\" fill=\"#f8fafc\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">Máy chủ App</text><text x=\"88\" y=\"174\" fill=\"#6ee7b7\" font-size=\"9.2\" text-anchor=\"middle\">Cần đọc khóa X</text>\n      <line x1=\"154\" y1=\"158\" x2=\"258\" y2=\"158\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#m10_cyan)\"/><text x=\"206\" y=\"149\" fill=\"#bae6fd\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">1. Hỏi RAM trước</text>\n\n      <rect x=\"262\" y=\"128\" width=\"188\" height=\"66\" rx=\"8\" fill=\"#3b2610\" stroke=\"#f59e0b\"/><text x=\"356\" y=\"150\" fill=\"#fef3c7\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">Bộ nhớ Cache (Redis)</text>\n      <text x=\"356\" y=\"169\" fill=\"#86efac\" font-size=\"9.6\" font-weight=\"700\" text-anchor=\"middle\">✅ HIT: Có sẵn → Trả (~1ms)</text>\n      <text x=\"356\" y=\"185\" fill=\"#fda4af\" font-size=\"9.6\" font-weight=\"700\" text-anchor=\"middle\">❌ MISS: Chưa có / Hết TTL</text>\n\n      <line x1=\"450\" y1=\"160\" x2=\"552\" y2=\"160\" stroke=\"#fb7185\" stroke-width=\"2\" marker-end=\"url(#m10_rose)\"/><text x=\"501\" y=\"151\" fill=\"#fda4af\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">2. Nếu MISS</text>\n      <rect x=\"556\" y=\"132\" width=\"200\" height=\"58\" rx=\"8\" fill=\"#172554\" stroke=\"#60a5fa\"/><text x=\"656\" y=\"156\" fill=\"#f8fafc\" font-size=\"10.8\" font-weight=\"700\" text-anchor=\"middle\">CSDL Gốc (PostgreSQL)</text><text x=\"656\" y=\"174\" fill=\"#93c5fd\" font-size=\"9.2\" text-anchor=\"middle\">Đọc từ ổ cứng (~20–50ms)</text>\n\n      <path d=\"M656 190 L656 222 L356 222 L356 198\" stroke=\"#34d399\" stroke-width=\"2\" stroke-dasharray=\"5 3\" fill=\"none\" marker-end=\"url(#m10_green)\"/>\n      <rect x=\"386\" y=\"210\" width=\"254\" height=\"22\" rx=\"5\" fill=\"#0f172a\"/><text x=\"513\" y=\"225\" fill=\"#6ee7b7\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">3. Nạp ngược lên Redis + gắn hạn giờ TTL</text>\n      <text x=\"24\" y=\"241\" fill=\"#fca5a5\" font-size=\"9.4\" font-weight=\"700\">🗑️ Khi DB đổi dữ liệu / Đăng xuất: Gọi ngay DEL xóa khóa trên Redis (Cache Invalidation)!</text>\n    </svg>",
    "walkthrough": [
      "**Hàng trên (2 tầng lưu tạm thật):** Máy khách (`SQLite` trên Android ~0ms) giúp mở bài khi rớt mạng; còn trên Server (`Redis` RAM ~1ms) dùng chung cho mọi người dùng.",
      "**Bước 1 (`Hỏi RAM trước`):** Backend luôn hỏi `Redis` trước — nếu **HIT** (có sẵn) thì trả ngay `~1ms` không cần chạm tới ổ cứng `PostgreSQL`!",
      "**Bước 2 → 3 (`MISS → Đọc DB → Nạp + TTL`):** Chỉ khi chưa có mới xuống `PostgreSQL` đọc, rồi lưu bản sao lên `Redis` kèm **hạn giờ `TTL`** để người sau hưởng tốc độ `1ms`.",
      "**Dòng chân khung (`DEL`):** Khi dữ liệu trong DB vừa cập nhật (VD: nâng VIP hoặc Đăng xuất), bắt buộc chủ động xóa (`DEL`) khóa cũ trên Redis để không hiển thị dữ liệu cũ!"
    ],
    "anatomy": [
      {
        "name": "1. Vì sao RAM (`Redis ~1ms`) nhanh hơn ổ cứng DB (`20–50ms`)?",
        "desc": "Database (`PostgreSQL`) phải lưu bền xuống ổ cứng SSD và xử lý câu lệnh SQL phức tạp. Còn **`Redis`** giữ dữ liệu dạng `Key → Value` trực tiếp trên **bộ nhớ RAM** nên tra cứu gần như tức thì (`~1ms`)."
      },
      {
        "name": "2. Luồng `Cache-Aside` (Phổ biến nhất)",
        "desc": "Backend tự hỏi `Redis` trước: **Trúng (`HIT`)** thì trả luôn; **Trượt (`MISS`)** thì xuống `PostgreSQL` lấy rồi nạp ngược bản sao lên `Redis` kèm hạn giờ **`TTL`** để các lượt đọc sau không phải hỏi lại DB."
      },
      {
        "name": "3. Hạn giờ `TTL` & Xóa Cache (`DEL` / `Cache Invalidation`)",
        "desc": "RAM đắt và dung lượng nhỏ hơn ổ cứng nên **không bao giờ lưu vĩnh viễn**: mọi khóa trên Redis đều phải gắn **`TTL` (Time To Live)** để tự hết hạn. Riêng khi dữ liệu gốc vừa thay đổi (Đăng xuất hủy `Refresh Token`, hoặc Webhook vừa bật VIP), phải gọi ngay **`DEL`** xóa khóa cũ thay vì chờ hết giờ!"
      }
    ],
    "pitfalls": [
      {
        "trap": "Lưu khóa lên Redis nhưng quên đặt hạn giờ `TTL`",
        "fix": "Khóa rác tích tụ mãi không tự xóa sẽ làm **tràn sạch RAM VPS** (và với phiên đăng nhập thì không bao giờ tự hết hạn)."
      },
      {
        "trap": "Sửa dữ liệu trong Database nhưng quên xóa (`DEL`) bản sao cũ trên Redis",
        "fix": "DB đã đổi nhưng người dùng vẫn thấy thông tin cũ (`Stale Data`)! Luôn gọi **`DEL` xóa khóa Redis** ngay sau khi `UPDATE / COMMIT` thành công."
      }
    ],
    "application": {
      "summary": "Cách **App Ghi Âm AI** áp dụng gọn gàng, đúng nhu cầu lên **Ống `Redis 7 (:6379)`** và **`App Mobile (SQLite)`**:",
      "mapping": [
        {
          "orig": "Redis `Key + TTL` ở MVP (Task 02)",
          "ours": "Lưu **`Refresh Token + TTL (7–30 ngày)`** trực tiếp trên Redis (giữ sạch 19 bảng SQL không phải đẻ thêm bảng phiên). Sinh viên bấm Đăng xuất → gọi **`DEL`** là hủy phiên ngay lập tức!"
        },
        {
          "orig": "`Cache-Aside` + `DEL` ở GĐ 2 & GĐ 4",
          "ours": "Khi bật **Web Share (GĐ 2)** — 1 link bài giảng được cả lớp mở xem → cache JSON 4 Tab trên Redis (`TTL 10p`). Khi mua **VIP (GĐ 4)** → cache trạng thái VIP, hễ Webhook MoMo chốt tiền là **`DEL` khóa cũ ngay**!"
        },
        {
          "orig": "Lưu cục bộ trên máy khách (`SQLite`)",
          "ours": "App Android lưu nháp ghi âm & danh sách bài gần nhất trong **`expo-sqlite`** để mở app thấy ngay ~0ms kể cả lúc giảng đường mất 4G."
        }
      ],
      "adaptations": [
        "**Không tối ưu sớm ở MVP:** Với 100–2.000 sinh viên ban đầu, `PostgreSQL` đọc 4 Tab mất `<10ms` nên MVP chỉ dùng Redis cho **Hàng đợi Queue + Refresh Token TTL**; lên GĐ 2 đông người xem Web Share mới bật thêm ~15 dòng `Cache-Aside`!"
      ]
    },
    "quickCheck": {
      "q": "Sinh viên vừa chuyển khoản mua gói VIP xong (`PostgreSQL` đã lên `VIP`), nhưng mở App vẫn thấy báo `Free` — nguyên nhân là gì và xử lý thế nào?",
      "a": "Vì bản sao trạng thái cũ vẫn đang nằm trên **Redis Cache** (`Stale Data`). Cách xử lý chuẩn là **`Cache Invalidation`**: ngay sau khi `COMMIT` nâng VIP trong Postgres, Backend phải gọi ngay lệnh **`DEL` xóa khóa cũ trên Redis**!"
    },
    "targetTabs": [
      {
        "pageId": "p01_arch",
        "label": "Áp dụng Redis 7 Redis tại Tab 07 →"
      },
      {
        "pageId": "p02_db_5c",
        "label": "Xem bảng DB liên quan tại Tab 05 →"
      }
    ]
  },
  {
    "id": "tech_infra_scale",
    "group": "grp_tech",
    "primaryTab": "Tab 07",
    "primaryPageId": "p01_arch",
    "code": "CẤU TRÚC 10",
    "title": "Hạ Tầng Thực Chiến 2 Máy: Docker Bridge Kín, 3 Named Volume & WireGuard VPN",
    "tagline": "Toàn bộ cấu trúc mạng và lưu trữ chạy thật của Task 01, Task 08 & Task 12: VPS mở duy nhất :443, giấu kín 3 kho + 3 ổ đĩa Volume, và PC GPU nhà gọi 1 chiều qua đường hầm WireGuard VPN.",
    "whyExists": "Nếu triển khai ẩu: (1) mở thẳng cổng Postgres `:5432` hay Redis `:6379` ra Internet sẽ bị bot quét chiếm quyền trong vài giờ; (2) không gắn `Named Volume` thì mỗi lần restart container bay sạch toàn bộ database và file ghi âm; (3) mạng nhà bị nhà mạng chặn `CGNAT` nên VPS không tự gọi về PC GPU được! Cấu trúc 2 máy kín + **WireGuard VPN 1 chiều** giải quyết trọn gói cả 3 bài toán với **0đ tiền thuê GPU**.",
    "essenceReal": "Là **cách đặt toàn bộ các khối phần mềm 7A lên 2 máy vật lý thật** (Cloud VPS chạy 24/7 + PC GPU RTX 8GB ở nhà): trên VPS dựng **mạng `Docker Bridge` kín** chỉ mở duy nhất cổng `Nginx :443` và tách dữ liệu ra **3 `Named Volume`**; còn PC GPU nhà chủ động mở **đường hầm mã hóa `WireGuard VPN` 1 chiều (`UDP :51820`)** nối lên VPS để vượt CGNAT mà **không mở 1 cổng nào trên modem nhà**.",
    "realFlow": [
      "**Bước ① (Internet → Cửa duy nhất `Nginx :443`):** Mọi lưu lượng từ App Mobile / Web / Webhook đều bị tường lửa VPS ép đi qua duy nhất cổng **`HTTPS :443`** (`TLS 1.3` + `Let's Encrypt`). Cấm mở trực tiếp `:8000`, `:5432`, `:6379`, `:9000` ra Internet!",
      "**Bước ② (Mạng `Docker Bridge` kín trên VPS):** Trong cùng 1 mạng nội bộ Docker, các container gọi nhau thẳng bằng tên dịch vụ (`ghiam_backend:8000` → `ghiam_postgres:5432`, `ghiam_redis:6379`, `ghiam_minio:9000`) sau khi qua chốt `healthcheck` (`depends_on: service_healthy`).",
      "**Bước ③ (Ghi bền vào 3 `Named Volume` + Backup 2AM):** Mọi dữ liệu thật ghi xuống ổ cứng VPS qua 3 Volume rời (`pg_data`, `redis_data`, `minio_data`) để nâng cấp/xóa container không mất dữ liệu; `ghiam_scheduler` chạy `pg_dump` sao lưu lúc **2:00 AM** mỗi đêm.",
      "**Bước ④ (PC GPU nhà → Hầm `WireGuard VPN` 1 chiều `UDP :51820`):** Vì nhà mạng chặn `CGNAT`, PC GPU chủ động gọi ra VPS dựng đường hầm mã hóa kín — từ đó gọi thẳng IP nội bộ của `Redis :6379` (`BRPOP`), `MinIO :9000` (tải `.m4a`), và `Postgres :5432` (ghi 1 `ACID Transaction`) mà **0 mở port modem nhà**!"
    ],
    "techChoice": {
      "pick": "1 Cloud VPS (`Docker Compose` Bridge kín + 3 Named Volume + Multi-stage `Dockerfile` non-root) + 1 PC GPU nhà nối **`WireGuard VPN` 1 chiều (`UDP :51820`)**",
      "skip": "Thuê GPU đám mây tốn triệu đồng/tháng, mở port modem nhà trực tiếp (dễ bị hack & lỗi CGNAT), hoặc dựng Kubernetes phức tạp cho MVP",
      "why": "Chạy thực chiến 100–10.000 sinh viên với chi phí GPU ~0đ, nhà cúp điện VPS vẫn sống 24/7 phục vụ đăng nhập/xem bài cũ, và đóng gói gọn trong 1 file `docker-compose.yml` duy nhất.",
      "cost": "Khi PC GPU nhà tắt máy hoặc mất điện thì bài mới tạm xếp hàng chờ trong Redis (Cron VPS 5p cứu kẹt `>15p`); sau này đông tải chỉ cần gắn thêm 1 PC GPU thứ 2 cùng `BRPOP` từ Redis!"
    },
    "analogy": "Giống 1 tòa nhà văn phòng khóa kín mọi cửa hậu (`Docker Bridge`), chỉ mở duy nhất 1 cổng bảo vệ trước (`Nginx :443`) và cất két sắt riêng (`Named Volume`); còn xưởng AI ở nhà tự bấm đường dây nóng riêng (`WireGuard VPN 1 chiều`) gọi lên lấy việc.",
    "svg": "<svg viewBox=\"0 0 780 328\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Hạ tầng thực chiến 2 máy: VPS Docker Bridge kín, 3 Named Volume và đường hầm WireGuard VPN 1 chiều\">\n      <defs>\n        <marker id=\"m17_cyan\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#38bdf8\"/></marker>\n        <marker id=\"m17_green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#34d399\"/></marker>\n        <marker id=\"m17_purp\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#c084fc\"/></marker>\n        <marker id=\"m17_gold\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L10 5 L0 9 z\" fill=\"#fbbf24\"/></marker>\n      </defs>\n      <rect x=\"6\" y=\"6\" width=\"768\" height=\"316\" rx=\"12\" fill=\"#0b1220\" stroke=\"#334155\"/>\n      <text x=\"20\" y=\"26\" fill=\"#6ee7b7\" font-size=\"10.2\" font-weight=\"700\">HẠ TẦNG THỰC CHIẾN 2 MÁY (TASK 01, 08 &amp; 12) — DOCKER BRIDGE KÍN · 3 NAMED VOLUME · WIREGUARD VPN</text>\n\n      <!-- ZONE 1: INTERNET -->\n      <rect x=\"14\" y=\"38\" width=\"102\" height=\"248\" rx=\"8\" fill=\"#131c2e\" stroke=\"#475569\" stroke-dasharray=\"4 3\"/>\n      <text x=\"65\" y=\"54\" fill=\"#94a3b8\" font-size=\"8.6\" font-weight=\"700\" text-anchor=\"middle\">ZONE 1 · INTERNET</text>\n      <rect x=\"22\" y=\"72\" width=\"86\" height=\"58\" rx=\"7\" fill=\"#0c2d48\" stroke=\"#38bdf8\"/>\n      <text x=\"65\" y=\"92\" fill=\"#e0f2fe\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">App Mobile</text>\n      <text x=\"65\" y=\"106\" fill=\"#93c5fd\" font-size=\"8\" text-anchor=\"middle\">&amp; Web Share</text>\n      <text x=\"65\" y=\"120\" fill=\"#7dd3fc\" font-size=\"7.8\" text-anchor=\"middle\">HTTPS :443</text>\n\n      <rect x=\"22\" y=\"148\" width=\"86\" height=\"44\" rx=\"7\" fill=\"#23223b\" stroke=\"#818cf8\" stroke-dasharray=\"3 2\"/>\n      <text x=\"65\" y=\"167\" fill=\"#e0e7ff\" font-size=\"8.4\" font-weight=\"700\" text-anchor=\"middle\">MoMo IPN</text>\n      <text x=\"65\" y=\"181\" fill=\"#c7d2fe\" font-size=\"7.6\" text-anchor=\"middle\">(GĐ 4 · :443)</text>\n\n      <!-- FIREWALL LINE -->\n      <line x1=\"134\" y1=\"38\" x2=\"134\" y2=\"286\" stroke=\"#fb7185\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/>\n      <rect x=\"118\" y=\"218\" width=\"32\" height=\"46\" rx=\"4\" fill=\"#4c0519\" stroke=\"#fb7185\"/>\n      <text x=\"134\" y=\"234\" fill=\"#fecdd3\" font-size=\"7.4\" font-weight=\"700\" text-anchor=\"middle\">🧱</text>\n      <text x=\"134\" y=\"246\" fill=\"#fecdd3\" font-size=\"7.2\" font-weight=\"700\" text-anchor=\"middle\">CHỈ</text>\n      <text x=\"134\" y=\"257\" fill=\"#fecdd3\" font-size=\"7.2\" font-weight=\"700\" text-anchor=\"middle\">:443</text>\n\n      <!-- ZONE 2: CLOUD VPS -->\n      <rect x=\"156\" y=\"38\" width=\"388\" height=\"248\" rx=\"9\" fill=\"#0f172a\" stroke=\"#34d399\" stroke-width=\"1.6\"/>\n      <text x=\"350\" y=\"54\" fill=\"#6ee7b7\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">ZONE 2 · CLOUD VPS 24/7 (UBUNTU · DOCKER BRIDGE KÍN)</text>\n\n      <!-- Top row VPS: Nginx -> FastAPI + Scheduler -->\n      <rect x=\"166\" y=\"66\" width=\"96\" height=\"58\" rx=\"7\" fill=\"#1e293b\" stroke=\"#fbbf24\"/>\n      <text x=\"214\" y=\"84\" fill=\"#fde68a\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">Nginx :443</text>\n      <text x=\"214\" y=\"98\" fill=\"#cbd5e1\" font-size=\"7.8\" text-anchor=\"middle\">TLS · Rate Limit</text>\n      <text x=\"214\" y=\"112\" fill=\"#94a3b8\" font-size=\"7.5\" text-anchor=\"middle\">Max 100MB</text>\n      <line x1=\"108\" y1=\"95\" x2=\"164\" y2=\"95\" stroke=\"#38bdf8\" stroke-width=\"2\" marker-end=\"url(#m17_cyan)\"/>\n      <rect x=\"116\" y=\"74\" width=\"36\" height=\"15\" rx=\"3\" fill=\"#0b1220\" stroke=\"#38bdf8\" stroke-width=\"0.8\"/>\n      <text x=\"134\" y=\"84\" fill=\"#7dd3fc\" font-size=\"7.4\" font-weight=\"700\" text-anchor=\"middle\">① :443</text>\n\n      <line x1=\"262\" y1=\"95\" x2=\"286\" y2=\"95\" stroke=\"#fbbf24\" stroke-width=\"1.8\" marker-end=\"url(#m17_gold)\"/>\n      <text x=\"274\" y=\"88\" fill=\"#fcd34d\" font-size=\"7.4\" font-weight=\"700\" text-anchor=\"middle\">②</text>\n\n      <rect x=\"290\" y=\"66\" width=\"128\" height=\"58\" rx=\"7\" fill=\"#113326\" stroke=\"#34d399\"/>\n      <text x=\"354\" y=\"84\" fill=\"#ecfdf5\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">FastAPI :8000</text>\n      <text x=\"354\" y=\"98\" fill=\"#86efac\" font-size=\"7.8\" text-anchor=\"middle\">Non-root Dockerfile</text>\n      <text x=\"354\" y=\"112\" fill=\"#6ee7b7\" font-size=\"7.5\" text-anchor=\"middle\">/health · Modular</text>\n\n      <rect x=\"428\" y=\"66\" width=\"106\" height=\"58\" rx=\"7\" fill=\"#1e293b\" stroke=\"#38bdf8\"/>\n      <text x=\"481\" y=\"84\" fill=\"#bae6fd\" font-size=\"8.6\" font-weight=\"700\" text-anchor=\"middle\">Cron VPS (5p)</text>\n      <text x=\"481\" y=\"98\" fill=\"#93c5fd\" font-size=\"7.7\" text-anchor=\"middle\">Cứu kẹt &gt;15p</text>\n      <text x=\"481\" y=\"112\" fill=\"#7dd3fc\" font-size=\"7.5\" text-anchor=\"middle\">pg_dump 2AM</text>\n\n      <!-- Private Docker Network Box -->\n      <rect x=\"166\" y=\"138\" width=\"368\" height=\"80\" rx=\"7\" fill=\"#111827\" stroke=\"#60a5fa\" stroke-dasharray=\"4 3\"/>\n      <text x=\"350\" y=\"152\" fill=\"#93c5fd\" font-size=\"8.1\" font-weight=\"700\" text-anchor=\"middle\">🔒 3 KHO KHÓA KÍN KHỎI INTERNET (CHỈ GỌI NỘI BỘ DOCKER &amp; QUA VPN)</text>\n\n      <rect x=\"176\" y=\"160\" width=\"110\" height=\"48\" rx=\"6\" fill=\"#172554\" stroke=\"#60a5fa\"/>\n      <text x=\"231\" y=\"178\" fill=\"#dbeafe\" font-size=\"8.8\" font-weight=\"700\" text-anchor=\"middle\">Postgres :5432</text>\n      <text x=\"231\" y=\"194\" fill=\"#93c5fd\" font-size=\"7.8\" text-anchor=\"middle\">19 Bảng · ACID</text>\n\n      <rect x=\"295\" y=\"160\" width=\"110\" height=\"48\" rx=\"6\" fill=\"#3b2610\" stroke=\"#f59e0b\"/>\n      <text x=\"350\" y=\"178\" fill=\"#fef3c7\" font-size=\"8.8\" font-weight=\"700\" text-anchor=\"middle\">Redis :6379</text>\n      <text x=\"350\" y=\"194\" fill=\"#fcd34d\" font-size=\"7.8\" text-anchor=\"middle\">Queue AOF · TTL</text>\n\n      <rect x=\"414\" y=\"160\" width=\"110\" height=\"48\" rx=\"6\" fill=\"#0f2940\" stroke=\"#38bdf8\"/>\n      <text x=\"469\" y=\"178\" fill=\"#e0f2fe\" font-size=\"8.8\" font-weight=\"700\" text-anchor=\"middle\">MinIO :9000</text>\n      <text x=\"469\" y=\"194\" fill=\"#7dd3fc\" font-size=\"7.8\" text-anchor=\"middle\">Bucket .m4a</text>\n\n      <line x1=\"350\" y1=\"124\" x2=\"350\" y2=\"137\" stroke=\"#34d399\" stroke-width=\"1.8\" marker-end=\"url(#m17_green)\"/>\n\n      <!-- 3 Named Volumes -->\n      <line x1=\"231\" y1=\"208\" x2=\"231\" y2=\"232\" stroke=\"#60a5fa\" stroke-width=\"1.4\"/>\n      <line x1=\"350\" y1=\"208\" x2=\"350\" y2=\"232\" stroke=\"#fbbf24\" stroke-width=\"1.4\"/>\n      <line x1=\"469\" y1=\"208\" x2=\"469\" y2=\"232\" stroke=\"#38bdf8\" stroke-width=\"1.4\"/>\n\n      <rect x=\"176\" y=\"232\" width=\"110\" height=\"42\" rx=\"6\" fill=\"#0f172a\" stroke=\"#60a5fa\"/>\n      <text x=\"231\" y=\"249\" fill=\"#93c5fd\" font-size=\"8.2\" font-weight=\"700\" text-anchor=\"middle\">③ Vol: pg_data</text>\n      <text x=\"231\" y=\"263\" fill=\"#94a3b8\" font-size=\"7.4\" text-anchor=\"middle\">Bền đĩa + Backup</text>\n\n      <rect x=\"295\" y=\"232\" width=\"110\" height=\"42\" rx=\"6\" fill=\"#0f172a\" stroke=\"#f59e0b\"/>\n      <text x=\"350\" y=\"249\" fill=\"#fcd34d\" font-size=\"8.2\" font-weight=\"700\" text-anchor=\"middle\">③ Vol: redis_data</text>\n      <text x=\"350\" y=\"263\" fill=\"#94a3b8\" font-size=\"7.4\" text-anchor=\"middle\">Ghi nhật ký AOF</text>\n\n      <rect x=\"414\" y=\"232\" width=\"110\" height=\"42\" rx=\"6\" fill=\"#0f172a\" stroke=\"#38bdf8\"/>\n      <text x=\"469\" y=\"249\" fill=\"#7dd3fc\" font-size=\"8.2\" font-weight=\"700\" text-anchor=\"middle\">③ Vol: minio_data</text>\n      <text x=\"469\" y=\"263\" fill=\"#94a3b8\" font-size=\"7.4\" text-anchor=\"middle\">File .m4a / PDF</text>\n\n      <!-- WireGuard VPN Tunnel Arrow (Right -> Left 1-way initiated from Home PC!) -->\n      <line x1=\"618\" y1=\"184\" x2=\"548\" y2=\"184\" stroke=\"#c084fc\" stroke-width=\"2.4\" marker-end=\"url(#m17_purp)\"/>\n      <rect x=\"550\" y=\"130\" width=\"66\" height=\"44\" rx=\"5\" fill=\"#2e1065\" stroke=\"#c084fc\"/>\n      <text x=\"583\" y=\"145\" fill=\"#f3e8ff\" font-size=\"7.4\" font-weight=\"700\" text-anchor=\"middle\">④ VPN</text>\n      <text x=\"583\" y=\"157\" fill=\"#d8b4fe\" font-size=\"7.2\" font-weight=\"700\" text-anchor=\"middle\">1 chiều</text>\n      <text x=\"583\" y=\"168\" fill=\"#e9d5ff\" font-size=\"7\" text-anchor=\"middle\">UDP:51820</text>\n\n      <!-- ZONE 3: PC GPU AT HOME -->\n      <rect x=\"618\" y=\"38\" width=\"148\" height=\"248\" rx=\"9\" fill=\"#1e1233\" stroke=\"#a855f7\" stroke-width=\"1.6\"/>\n      <text x=\"692\" y=\"54\" fill=\"#d8b4fe\" font-size=\"8.6\" font-weight=\"700\" text-anchor=\"middle\">ZONE 3 · PC GPU NHÀ</text>\n\n      <rect x=\"628\" y=\"70\" width=\"128\" height=\"72\" rx=\"7\" fill=\"#27183d\" stroke=\"#c084fc\"/>\n      <text x=\"692\" y=\"88\" fill=\"#f3e8ff\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">PC RTX 8GB+</text>\n      <text x=\"692\" y=\"103\" fill=\"#d8b4fe\" font-size=\"8\" text-anchor=\"middle\">Python 3.12 Worker</text>\n      <text x=\"692\" y=\"117\" fill=\"#c4b5fd\" font-size=\"7.8\" text-anchor=\"middle\">4 Trạm AI · /tmp</text>\n      <text x=\"692\" y=\"131\" fill=\"#86efac\" font-size=\"7.8\" font-weight=\"700\" text-anchor=\"middle\">~0đ tiền thuê GPU</text>\n\n      <rect x=\"628\" y=\"156\" width=\"128\" height=\"118\" rx=\"7\" fill=\"#131c2e\" stroke=\"#a855f7\" stroke-dasharray=\"3 2\"/>\n      <text x=\"692\" y=\"174\" fill=\"#e9d5ff\" font-size=\"8.2\" font-weight=\"700\" text-anchor=\"middle\">🔐 Luật WireGuard:</text>\n      <text x=\"692\" y=\"191\" fill=\"#cbd5e1\" font-size=\"7.6\" text-anchor=\"middle\">• Chủ động gọi lên VPS</text>\n      <text x=\"692\" y=\"206\" fill=\"#cbd5e1\" font-size=\"7.6\" text-anchor=\"middle\">• Xuyên CGNAT nhà mạng</text>\n      <text x=\"692\" y=\"221\" fill=\"#86efac\" font-size=\"7.6\" font-weight=\"700\" text-anchor=\"middle\">• 0 mở port modem nhà!</text>\n      <text x=\"692\" y=\"238\" fill=\"#fcd34d\" font-size=\"7.5\" text-anchor=\"middle\">• Kéo BRPOP :6379</text>\n      <text x=\"692\" y=\"253\" fill=\"#93c5fd\" font-size=\"7.5\" text-anchor=\"middle\">• Tải :9000 &amp; Ghi :5432</text>\n      <text x=\"692\" y=\"266\" fill=\"#fda4af\" font-size=\"7.4\" text-anchor=\"middle\">• Nhà cúp điện VPS sống!</text>\n\n      <!-- Bottom summary strip -->\n      <rect x=\"14\" y=\"294\" width=\"752\" height=\"22\" rx=\"5\" fill=\"#111827\" stroke=\"#334155\"/>\n      <text x=\"390\" y=\"308\" fill=\"#bae6fd\" font-size=\"8.5\" font-weight=\"700\" text-anchor=\"middle\">🛡️ Luật sắt hạ tầng: Internet chỉ chạm :443 · 3 kho khóa kín + 3 Named Volume bền đĩa · PC GPU nối 1 chiều WireGuard VPN!</text>\n    </svg>",
    "walkthrough": [
      "**Zone 1 → Tường lửa (`①`):** Internet chỉ chạm đúng 1 cổng `Nginx :443` (SSL Let's Encrypt, Rate Limit, Max 100MB).",
      "**Zone 2 · Cloud VPS (`② & ③`):** `FastAPI` (Non-root Dockerfile) + `Cron VPS 5p` gọi 3 kho khóa kín (`Postgres`, `Redis`, `MinIO`) trong Docker Bridge; dữ liệu bền trong 3 `Named Volume` + `pg_dump` 2AM.",
      "**Zone 3 · PC GPU nhà (`④`):** Chủ động mở hầm `WireGuard VPN` 1 chiều (`UDP :51820`) lên VPS vượt CGNAT — không mở port modem nhà, 0đ tiền thuê GPU!"
    ],
    "anatomy": [
      {
        "name": "1. Mạng `Docker Bridge` kín & Quy tắc chỉ mở 1 cổng `:443`",
        "desc": "Trên Cloud VPS chạy `docker-compose.yml` gồm 6 container MVP. Chỉ duy nhất `Nginx` mở cổng `80/443` ra Internet; 5 container còn lại (`FastAPI :8000`, `Scheduler`, `Postgres :5432`, `Redis :6379`, `MinIO :9000`) chỉ nói chuyện với nhau qua mạng nội bộ Docker (bật `healthcheck` + `depends_on: service_healthy`)."
      },
      {
        "name": "2. Ba (3) ổ đĩa bền `Named Volume` & `Multi-stage Dockerfile` không chạy `root`",
        "desc": "• **`Named Volume` (`pg_data`, `redis_data`, `minio_data`):** Tách dữ liệu thật ra khỏi container để cập nhật code hay restart không bay mất DB/audio; kết hợp `pg_dump` lúc 2:00 AM.\n• **`Dockerfile` Production (Task 12):** Dùng Multi-stage giảm kích thước ảnh, copy `requirements.txt` trước `app/` để tận dụng Layer Cache, chạy dưới user thường (không `root`) + `exec` làm PID 1."
      },
      {
        "name": "3. Đường hầm `WireGuard VPN` 1 chiều (`UDP :51820`) vượt CGNAT",
        "desc": "Mạng gia đình dùng IP động sau lớp `CGNAT` nên VPS không gọi thẳng về nhà được. Giải pháp chuẩn: cài `WireGuard` để **PC GPU ở nhà chủ động gọi 1 chiều lên VPS (`UDP :51820`)** — tạo ống mạng nội bộ mã hóa để PC kéo `BRPOP`, tải `.m4a` và ghi ACID mà **tuyệt đối không phải mở port modem gia đình**!"
      }
    ],
    "pitfalls": [
      {
        "trap": "Mở thẳng `ports: '5432:5432'` hay `'6379:6379'` của Postgres/Redis ra IP công cộng VPS",
        "fix": "Bot quét toàn cầu sẽ tìm ra và mã hóa đòi tiền chuộc trong vài giờ! Trên VPS production tuyệt đối KHÔNG expose cổng 3 kho ra ngoài Internet."
      },
      {
        "trap": "Quên khai báo `volumes:` cho Postgres/MinIO/Redis trong `docker-compose.yml`",
        "fix": "Mỗi lần chạy `docker compose down && up` toàn bộ 19 bảng và file ghi âm sẽ bốc hơi sạch! Bắt buộc gắn 3 `Named Volume` bền đĩa."
      }
    ],
    "application": {
      "summary": "Lắp nguyên bản thiết kế 2 máy vào `docker-compose.yml` (**Task 01**), `ghiam_scheduler` (**Task 08**) & `infra/nginx/` + `Dockerfile` + `WireGuard` (**Task 12**) trên **Tab 07**:",
      "mapping": [
        {
          "orig": "Mạng Docker Bridge kín (Task 01 & 12)",
          "ours": "6 container VPS (`nginx`, `ghiam_backend`, `ghiam_scheduler`, `ghiam_postgres`, `ghiam_redis`, `ghiam_minio`) — chỉ `nginx` mở `:443`!"
        },
        {
          "orig": "3 Named Volume & Backup 2AM",
          "ours": "`pg_data` (19 bảng SQL + `pg_dump` 2:00 AM) · `redis_data` (`appendonly yes` AOF) · `minio_data` (bucket `ghiam-audio`)."
        },
        {
          "orig": "Đường hầm WireGuard VPN 1 chiều",
          "ours": "PC RTX 8GB+ ở nhà nối `UDP :51820` lên VPS — kéo việc AI (~0đ thuê GPU), nhà cúp điện VPS vẫn sống 24/7!"
        },
        {
          "orig": "Mở rộng khi tăng tải thật (đúng Notion)",
          "ours": "Khi 1 PC GPU xử lý không kịp giờ cao điểm cuối kỳ → cắm thêm **PC GPU thứ 2** nối cùng hầm VPN vào cùng `Redis :6379` để 2 máy cùng `BRPOP` không phải sửa 1 dòng code Backend!"
        }
      ],
      "adaptations": [
        "**2 nhịp Docker đúng `AGENTS.md`:** Ở **Task 01 (Dev)** dùng `docker-compose.yml` chạy 3 kho nền, còn FastAPI chạy thẳng `.venv/bin/uvicorn --reload` cho debug nhanh; tới **Task 12 (Prod)** mới đóng gói Multi-stage `Dockerfile` + bật `Nginx :443 SSL` + `WireGuard VPN`!"
      ]
    },
    "quickCheck": {
      "q": "Vì sao trên Cloud VPS chỉ mở duy nhất cổng `Nginx :443`, và vì sao PC GPU ở nhà phải chủ động gọi **1 chiều** lên VPS qua **`WireGuard VPN (UDP :51820)`**?",
      "a": "**(1)** Khóa kín `:5432/:6379/:9000` trong mạng Docker Bridge giúp hacker ngoài Internet không thể đụng trực tiếp vào Database/Redis/MinIO. **(2)** Mạng nhà bị nhà mạng chặn `CGNAT` nên VPS không tự gọi về nhà được — PC GPU chủ động gọi 1 chiều lên VPS vừa xuyên CGNAT vừa **không phải mở port modem gia đình**!"
    },
    "targetTabs": [
      {
        "pageId": "p01_arch",
        "label": "Áp dụng Hạ tầng tại Tab 07 →"
      }
    ]
  }
];
