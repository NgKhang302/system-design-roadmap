// ============================================================================
// THƯ VIỆN 17 CẤU TRÚC GỐC SYSTEM DESIGN (v29 LỘ TRÌNH 5 CHẶNG TỰ ĐỘNG TICK)
// NGUYÊN TẮC TÁCH BẠCH 2 TẦNG:
//   - PHẦN 1..3: 100% KIẾN TRÚC GỐC THUẦN CHUẨN (Nỗi đau gốc -> SVG có mũi tên rõ hướng
//                & nhãn song ngữ dễ hiểu -> Dẫn mắt đọc từng bước -> Mổ xẻ ruột -> Bẫy & Cách chữa)
//   - PHẦN 4:    CÁCH ÁP DỤNG (Bảng ánh xạ 1-1 Gốc -> App Ghi Âm + Tinh chỉnh MVP)
//   - PHẦN 5:    TỰ KIỂM TRA NHỚ 10 GIÂY (Lật đáp án trước khi quay lại áp dụng vào Tab!)
// ============================================================================

window.SD_LEARNING_ROADMAP = [
  {
    id: "st1",
    code: "CHẶNG 1",
    time: "~1.5 giờ",
    title: "Khung Hệ Thống, Cửa Biên & Cache Nền",
    gate: "Tự vẽ nháp được 3 vùng / 9 khối và giải thích vì sao 2 Client (App/Web) đều phải đi qua 1 cửa Nginx (TLS + Rate Limit), cùng lý do chọn Modular Monolith + Redis thay vì Microservices.",
    steps: [
      { type: "struct", id: "sd_story",        fromTab: "p06_story", label: "Sơ đồ Story Map" },
      { type: "tab",    id: "p06_story",                              label: "Tab 01 · Story Map" },
      { type: "struct", id: "sd_c4",           fromTab: "p01_arch",  label: "Sơ đồ C4 (3 Vùng · 9 Khối)" },
      { type: "struct", id: "tech_proxy_rt",   fromTab: "p01_arch",  label: "Vùng 1 · Client & Nginx Proxy" },
      { type: "struct", id: "tech_backend_mod",fromTab: "p01_arch",  label: "Vùng 2 · Ô 4 Modular Monolith (3 Tầng)" },
      { type: "struct", id: "tech_cache",      fromTab: "p01_arch",  label: "Vùng 2 · Ô 5 Cache RAM (Redis & TTL)" },
      { type: "tab",    id: "p01_arch",                               label: "Tab 02 · Kiến Trúc 9 Khối" }
    ]
  },
  {
    id: "st2",
    code: "CHẶNG 2",
    time: "~1.5 giờ",
    title: "Thiết Kế Dữ Liệu 3NF & Ruột PostgreSQL",
    gate: "Thuyết trình trôi chảy 6 Cụm DB, 3 luật xóa (CASCADE / SET NULL / RESTRICT) và vì sao Index kép (status, updated_at) phải đặt status trước.",
    steps: [
      { type: "struct", id: "sd_erd",          fromTab: "p02_db_5c",   label: "Sơ đồ ERD · 3NF · DBML" },
      { type: "tab",    id: "p02_db_5c",                                label: "Tab 03 · DB 6 Cụm (19 Bảng)" },
      { type: "struct", id: "tech_db_btree",   fromTab: "p02a_db_mvp", label: "Ruột DB: B-Tree · ACID · Row Lock" },
      { type: "tab",    id: "p02a_db_mvp",                              label: "Tab 04 · 10 Bảng MVP" },
      { type: "tab",    id: "p02b_db_ext",                              label: "Tab 05 · 9 Bảng Mở Rộng & 8 ENUM" }
    ]
  },
  {
    id: "st3",
    code: "CHẶNG 3",
    time: "~1 giờ",
    title: "Luồng Bất Đồng Bộ, Hàng Đợi & Tự Cứu Hộ",
    gate: "Trả lời gọn: (1) Sao không nhét file 15MB vào Redis? (2) AI xong sau 6–8 phút sao chọn Push FCM thay WebSocket? (3) Tua phút 70 bằng HTTP 206 & ai cứu bài kẹt?",
    steps: [
      { type: "struct", id: "sd_seq",          fromTab: "p03a_seq_up", label: "Sơ đồ Sequence (Sync/Async)" },
      { type: "struct", id: "tech_queue",      fromTab: "p03a_seq_up", label: "Message Queue · Worker & Push FCM" },
      { type: "struct", id: "tech_obj_range",  fromTab: "p03a_seq_up", label: "Object Storage · Presigned · HTTP 206" },
      { type: "tab",    id: "p03a_seq_up",                              label: "Tab 06 · Luồng Upload 202 & Tua Loa" },
      { type: "struct", id: "sd_state",        fromTab: "p04_state",   label: "Sơ đồ State Machine & Cứu Kẹt" },
      { type: "tab",    id: "p04_state",                                label: "Tab 07 · 5 Trạng Thái & Cron 5p" }
    ]
  },
  {
    id: "st4",
    code: "CHẶNG 4",
    time: "~1 giờ",
    title: "Bảo Mật 4 Lớp & Mobile Offline-First",
    gate: "Phân biệt rõ Base64 vs Hash vs HMAC, 401 vs 403 (IDOR), và giải thích vì sao cần Foreground Service + SQLite + Backoff + client_uuid.",
    steps: [
      { type: "struct", id: "tech_auth_sec",   fromTab: "p03b_seq_auth", label: "JWT · Argon2 · IDOR · HMAC" },
      { type: "tab",    id: "p03b_seq_auth",                              label: "Tab 08 · Auth JWT & Thanh Toán HMAC" },
      { type: "struct", id: "sd_flow",         fromTab: "p07_flow",      label: "Sơ đồ Flowchart IF/ELSE" },
      { type: "struct", id: "tech_mobile_off", fromTab: "p07_flow",      label: "Mobile Offline · SQLite & Backoff" },
      { type: "tab",    id: "p07_flow",                                   label: "Tab 09 · Lưu Đồ Offline 4G & IDOR" }
    ]
  },
  {
    id: "st5",
    code: "CHẶNG 5",
    time: "~1.5 giờ",
    title: "Đường Ống AI 8GB, Hạ Tầng 2 Máy & Scale Triệu Người",
    gate: "Nhìn duy nhất Tab 12 thuyết trình trôi chảy toàn bộ hệ thống trong 5 phút + giải thích cách nâng cấp từ 100 lên 100.000+ người dùng → Sẵn sàng code Task 01!",
    steps: [
      { type: "struct", id: "sd_pipe_dep",     fromTab: "p05_dflow",  label: "Sơ đồ Pipeline & Topology" },
      { type: "struct", id: "tech_ai_rag",     fromTab: "p05_dflow",  label: "AI 8GB VRAM (Subprocess) & RAG" },
      { type: "tab",    id: "p05_dflow",                               label: "Tab 10 · 4 Trạm AI & Xả 8GB VRAM" },
      { type: "struct", id: "tech_infra_scale",fromTab: "p08_deploy", label: "Docker/VPN & 6 Viên Gạch Scale" },
      { type: "tab",    id: "p08_deploy",                              label: "Tab 11 · Hạ Tầng 2 Máy VPS + VPN" },
      { type: "tab",    id: "p00_master",                              label: "Tab 12 · Master Map 12 Task Code" }
    ]
  }
];

window.TAB_STRUCTURES_MAP = {
  p06_story:     ["sd_story"],
  p01_arch:      ["sd_c4", "tech_proxy_rt", "tech_backend_mod", "tech_cache"],
  p02_db_5c:     ["sd_erd"],
  p02a_db_mvp:   ["tech_db_btree"],
  p02b_db_ext:   ["tech_db_btree", "tech_cache"],
  p03a_seq_up:   ["sd_seq", "tech_queue", "tech_obj_range"],
  p04_state:     ["sd_state", "tech_queue"],
  p03b_seq_auth: ["tech_auth_sec", "sd_seq"],
  p07_flow:      ["sd_flow", "tech_mobile_off", "tech_auth_sec"],
  p05_dflow:     ["sd_pipe_dep", "tech_ai_rag"],
  p08_deploy:    ["sd_pipe_dep", "tech_infra_scale"],
  p00_master:    ["sd_c4", "tech_backend_mod"]
};

window.SD_ROLLING_PHASES = [
  { tabPageId: "p06_story",     tabCode: "Tab 01", tabTitle: "User Story Map & Khóa Phạm Vi MVP",             ids: ["sd_story"] },
  { tabPageId: "p01_arch",      tabCode: "Tab 02", tabTitle: "Kiến Trúc Tổng Thể (9 Khối & 4 Trục)",            ids: ["sd_c4", "tech_proxy_rt", "tech_backend_mod", "tech_cache"] },
  { tabPageId: "p02_db_5c",     tabCode: "Tab 03", tabTitle: "ERD Toàn Cảnh 6 Cụm · 19 Bảng · 8 ENUM",          ids: ["sd_erd"] },
  { tabPageId: "p02a_db_mvp",   tabCode: "Tab 04", tabTitle: "10 Bảng MVP, Index & Giao Dịch ACID",             ids: ["tech_db_btree"] },
  { tabPageId: "p03a_seq_up",   tabCode: "Tab 06", tabTitle: "Luồng Upload HTTP 202, Hàng Đợi AI & Tua Loa",    ids: ["sd_seq", "tech_queue", "tech_obj_range"] },
  { tabPageId: "p04_state",     tabCode: "Tab 07", tabTitle: "Máy Trạng Thái 5 Bước & Tự Cứu Hộ",               ids: ["sd_state"] },
  { tabPageId: "p03b_seq_auth", tabCode: "Tab 08", tabTitle: "Bảo Mật, Đăng Nhập JWT & Đối Soát Tiền HMAC",     ids: ["tech_auth_sec"] },
  { tabPageId: "p07_flow",      tabCode: "Tab 09", tabTitle: "Flowchart Offline 4G & Chống Xem Trộm IDOR",      ids: ["sd_flow", "tech_mobile_off"] },
  { tabPageId: "p05_dflow",     tabCode: "Tab 10", tabTitle: "Dây Chuyền AI 4 Trạm, 8GB VRAM & RAG",            ids: ["sd_pipe_dep", "tech_ai_rag"] },
  { tabPageId: "p08_deploy",    tabCode: "Tab 11", tabTitle: "Hạ Tầng Docker/VPN & Lộ Trình Scale Triệu Người", ids: ["tech_infra_scale"] }
];

window.SD_STRUCTURES_GROUPS = [
  {
    id: "grp_diagrams",
    code: "PHẦN A · CẤU TRÚC BẢN VẼ CHUẨN",
    title: "7 Loại Cấu Trúc Sơ Đồ Trong System Design",
    desc: "Luật đọc, ký hiệu mũi tên chuẩn quốc tế và cấu tạo gốc của 7 loại bản vẽ — học chuẩn gốc trước rồi mới ghép sang 12 Tab dự án."
  },
  {
    id: "grp_tech",
    code: "PHẦN B · CẤU TRÚC KỸ THUẬT LÕI",
    title: "10 Cấu Trúc Kỹ Thuật Lõi (Cache · Proxy · Queue · B-Tree · Auth · AI · Scale)",
    desc: "Sơ đồ kiến trúc gốc 100% thuần chuẩn (có mũi tên chỉ hướng & nhãn song ngữ dễ hiểu cho người mới), kèm bảng ánh xạ cách áp dụng vào App Ghi Âm AI."
  }
];

window.SD_STRUCTURES = [
  // ==========================================================================
  // PHẦN A · 7 CẤU TRÚC BẢN VẼ CHUẨN (100% KIẾN TRÚC GỐC → ÁP DỤNG)
  // ==========================================================================
  {
    id: "sd_story",
    group: "grp_diagrams",
    primaryTab: "Tab 01",
    primaryPageId: "p06_story",
    code: "SƠ ĐỒ 01",
    title: "Cấu Trúc User Story Map (Bản Đồ Hành Trình & Cắt Phạm Vi)",
    tagline: "Biến 1 danh sách tính năng rời rạc thành bảng 2 chiều (Trục ngang: Thời gian × Trục dọc: Độ ưu tiên) để khóa chặt bản MVP.",
    whyExists: "Nếu chỉ liệt kê 50 tính năng theo hàng dọc, người mới rất dễ sa đà code trước các tính năng phụ (làm đẹp, thu tiền, thống kê...) mà quên mất dòng chảy chính — kết quả làm 2 tháng vẫn chưa có 1 sản phẩm chạy trọn vẹn! **User Story Map** ép bạn nhìn thấy hành trình trọn vòng và kéo **1 đường cắt đỏ** khóa phạm vi MVP.",
    essenceReal: "Là **bảng lưới 2 chiều** dùng ngay trước khi vẽ kiến trúc: **Hàng ngang** xếp hành trình người dùng theo thời gian thực (`Đầu kỳ → Trong buổi → Sau buổi → Cuối kỳ`), **Cột dọc** xếp tính năng từ bắt buộc xuống tùy chọn — rồi gạch 1 đường đỏ **`RELEASE CUT`** chốt phạm vi làm ngay (MVP).",
    realFlow: ["**Bước 1 (Vẽ xương sống ngang):** Xếp 4 chặng thật của sinh viên: `Tạo môn → Thu âm 90p → Xem 4 Tab & Tua loa → Chia sẻ / Thi thử / Mua VIP`.", "**Bước 2 (Xếp tính năng xuống dưới từng chặng):** Đặt việc sống còn ở hàng trên cùng (`Thu âm nền 90p + Offline SQLite`), việc mở rộng ở hàng dưới (`Slide PDF`, `Thi thử RAG`, `MoMo`).", "**Bước 3 (Gạch đường đỏ `RELEASE CUT`):** Khóa cứng **12 Task MVP** ở trên đường đỏ để code xong trước; mọi yêu cầu phát sinh ngoài đường đỏ bị đẩy xuống GĐ 2–5 (chặn bệnh `Scope Creep`).", "**Bước 4 (Bàn giao sang Tab 02 & Tab 03):** Chỉ cần dựng kiến trúc & bảng lõi cho phần trên đường đỏ trước, phần dưới chỉ khóa sẵn khung DB."],
    techChoice: {"pick": "User Story Map 2 chiều + đường cắt `RELEASE CUT` (12 Task MVP trước, GĐ 2–5 sau)", "skip": "Liệt kê 1 danh sách dài 40 tính năng rồi lao vào code cùng lúc cả Android + iOS + Slide + Thi thử + MoMo", "why": "1 người làm mà ôm hết 40 tính năng sẽ bỏ dở giữa chừng; cắt rõ MVP giúp ra bản chạy thật trên Android kiểm chứng ngay rủi ro lớn nhất (thu âm nền 90p).", "cost": "GĐ 1 chưa có iOS, chưa có Slide PDF hay thu tiền VIP — chấp nhận để chạy mượt luồng lõi trước."},
    svg: `<svg viewBox="0 0 780 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn User Story Map">
      <defs>
        <marker id="m1_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="234" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="32" fill="#7dd3fc" font-size="11.5" font-weight="700">TRỤC NGANG (BACKBONE): HÀNH TRÌNH NGƯỜI DÙNG THEO THỜI GIAN (TRÁI → PHẢI)</text>
      <rect x="24" y="44" width="166" height="38" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="107" y="67" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">1. Vào hệ thống</text>
      <path d="M192 63 L212 63" stroke="#38bdf8" stroke-width="2" marker-end="url(#m1_cyan)"/>
      <rect x="216" y="44" width="166" height="38" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="299" y="67" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">2. Hành động cốt lõi</text>
      <path d="M384 63 L404 63" stroke="#38bdf8" stroke-width="2" marker-end="url(#m1_cyan)"/>
      <rect x="408" y="44" width="166" height="38" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="491" y="67" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">3. Nhận giá trị chính</text>
      <path d="M576 63 L596 63" stroke="#38bdf8" stroke-width="2" marker-end="url(#m1_cyan)"/>
      <rect x="600" y="44" width="156" height="38" rx="8" fill="#1e293b" stroke="#64748b"/><text x="678" y="67" fill="#cbd5e1" font-size="11" font-weight="700" text-anchor="middle">4. Mở rộng / Thu tiền</text>

      <rect x="24" y="96" width="550" height="44" rx="8" fill="#113326" stroke="#34d399"/><text x="299" y="122" fill="#d1fae5" font-size="11.2" font-weight="700" text-anchor="middle">LÁT 1 (SLICE 1 · MVP): Phải đi trọn 1 vòng khép kín Bước 1 → 2 → 3!</text>
      <line x1="20" y1="154" x2="760" y2="154" stroke="#fb7185" stroke-width="2.5" stroke-dasharray="8 5"/>
      <rect x="220" y="142" width="340" height="24" rx="6" fill="#4c0519" stroke="#fb7185"/><text x="390" y="158" fill="#fecdd3" font-size="10.8" font-weight="700" text-anchor="middle">✂️ ĐƯỜNG CẮT RELEASE CUT (KHÓA PHẠM VI MVP)</text>
      <rect x="24" y="178" width="732" height="48" rx="8" fill="#1e1b38" stroke="#818cf8" stroke-dasharray="5 3"/>
      <text x="390" y="198" fill="#e0e7ff" font-size="11.2" font-weight="700" text-anchor="middle">LÁT 2 &amp; LÁT 3 (RELEASE SAU): Tính năng nâng cao, giữ chân &amp; thu phí</text>
      <text x="390" y="216" fill="#a5b4fc" font-size="10" text-anchor="middle">Đẩy xuống dưới đường cắt → Cấm code trước khi Lát 1 chạy mượt trên tay người dùng thật!</text>
    </svg>`,
    walkthrough: [
      "**Đọc hàng trên cùng từ Trái → Phải:** Đây là hành trình tự nhiên của người dùng theo thời gian (`Bước 1 → Bước 2 → Bước 3 → Bước 4`).",
      "**Nhìn lát màu xanh lá (`Slice 1 · MVP`):** Chỉ giữ những tính năng tối thiểu nhất nhưng PHẢI đi hết 1 vòng khép kín từ đầu tới cuối.",
      "**Nhìn đường cắt đỏ (`Release Cut`):** Mọi ý tưởng hay nhưng chưa sống còn đều đẩy xuống dưới vạch đỏ để ra mắt bản 1.0 thật nhanh!"
    ],
    whenToUse: "Dùng ở **ngày đầu tiên của mọi dự án** ngay sau khi chốt đề bài (PRD), trước khi vẽ bất kỳ sơ đồ kỹ thuật hay bảng Database nào.",
    anatomy: [
      { name: "Hàng xương sống trên cùng (Backbone)", desc: "Xếp các hoạt động lớn của người dùng theo đúng **trình tự thời gian từ trái sang phải** (Bước 1 → Bước 2 → Bước 3 → Bước 4)." },
      { name: "Trục dọc theo độ ưu tiên (Horizontal Slices)", desc: "Đẩy những việc **thiếu là sản phẩm không chạy được** lên hàng trên cùng (`Slice 1 = MVP`), đẩy các tính năng 'có thì tốt' xuống các hàng dưới (`Slice 2, Slice 3`)." },
      { name: "Đường cắt đỏ (`Release Cut`) & Thẻ Rủi ro", desc: "Vạch đỏ khóa cứng phạm vi bản 1.0 chống phình phạm vi (`Scope Creep`). Ô nào có rủi ro kỹ thuật lớn nhất phải tô cảnh báo để test trên máy thật sớm nhất." }
    ],
    pitfalls: [
      { trap: "Cắt MVP bị cụt giữa đường", fix: "MVP bắt buộc đi trọn 1 đường ngang khép kín (Đầu vào → Xử lý → Đầu ra giá trị), không làm thật đẹp mỗi màn hình Đăng nhập rồi dừng." },
      { trap: "Nhồi tính năng thu tiền / AI nâng cao ngay vào Slice 1", fix: "Mọi tính năng chưa chứng minh được người dùng thích lõi sản phẩm đều phải đẩy xuống dưới đường cắt đỏ." }
    ],
    application: {
      summary: "Khi áp dụng User Story Map chuẩn vào **App Ghi Âm Bài Giảng AI (Tab 01)**, chúng ta sắp hành trình sinh viên thành **4 chặng thời gian** và kéo **1 đường cắt đỏ** chốt gọn đúng **12 Task MVP**:",
      mapping: [
        { orig: "Backbone (4 bước thời gian)", ours: "4 Cột của sinh viên: **① Đầu kỳ** (Tạo môn & từ điển) → **② Trong lớp** (Thu âm nền 90p + Bookmark) → **③ Sau lớp** (AI bóc băng 4 Tab + Tua loa) → **④ Cuối kỳ / Mở rộng** (Thi thử RAG + Mua gói VIP)." },
        { orig: "Slice 1 (MVP Khép kín)", ours: "Giữ trọn 3 cột đầu ở mức tối giản: **Auth JWT + Môn học + Ghi âm Offline SQLite + AI 4 Trạm + Xem 4 Tab & Tua loa** — khớp đúng 12 Task MVP." },
        { orig: "Thẻ Rủi ro kỹ thuật số 1", ours: "Tô đỏ ô **Ghi âm nền 90 phút trên Android + Mất 4G giữa giảng đường** để ưu tiên xử lý bằng Foreground Service + SQLite ở Task 10." },
        { orig: "Slice 2 & 3 (Dưới đường cắt đỏ)", ours: "Đẩy thẳng **Slide PDF & Web Share & iOS (GĐ 2–3), Thi thử RAG Qdrant (GĐ 3), MoMo/VNPay VIP (GĐ 4)** xuống dưới vạch đỏ — cấm code trước khi xong 12 Task!" }
      ],
      adaptations: [
        "**Cắt bớt gì cho 1 người làm MVP?** Bỏ hoàn toàn Web App & iOS trong bản 1.0, chỉ tập trung 1 app Android Expo để ra mắt nhanh trong 6–8 tuần.",
        "**Giữ khe mở rộng gì?** Tuy cắt tính năng GĐ 2–4 khỏi code MVP, ta vẫn thiết kế sẵn 9 bảng phụ trong Database (Tab 05) để sau này bật lên không phải đập đi xây lại."
      ]
    },
    quickCheck: {
      q: "Nếu khách hàng đòi làm thêm tính năng 'Thống kê biểu đồ đẹp' và 'Thanh toán MoMo' ngay tuần đầu tiên của bản MVP, bạn xử lý thế nào trên User Story Map?",
      a: "Đặt 2 thẻ đó xuống **dưới Đường Cắt Đỏ (`Release Cut`)** ở Slice 2/3 — giải thích rằng Slice 1 (MVP) chỉ giữ 1 vòng khép kín cốt lõi chạy thật trước để chống bệnh phình phạm vi (`Scope Creep`)!"
    },
    targetTabs: [{ pageId: "p06_story", label: "Áp dụng ngay tại Tab 01 · Story Map →" }]
  },
  {
    id: "sd_c4",
    group: "grp_diagrams",
    primaryTab: "Tab 02",
    primaryPageId: "p01_arch",
    code: "SƠ ĐỒ 02",
    title: "Cấu Trúc Kiến Trúc Tổng Thể (C4 Container & 3 Vùng Không Gian)",
    tagline: "Chuẩn quốc tế vẽ bản đồ toàn cảnh hệ thống: chia 3 vùng từ ngoài vào trong, mỗi hộp đủ 3 phần (Tên · Việc · Công nghệ) và mũi tên có hướng + giao thức.",
    whyExists: "Khi mới học System Design, nhiều bạn vẽ hộp lộn xộn: chỗ thì vẽ bảng DB, chỗ thì vẽ tên hàm code, mũi tên trơn không ghi gửi cái gì — nhìn vào rối mù! **Sơ đồ C4 Container chia 3 vùng** giúp bất kỳ ai nhìn 30 giây cũng nắm được toàn bộ phần mềm có bao nhiêu khối chạy độc lập và chúng nói chuyện với nhau ra sao.",
    essenceReal: "Là **bản đồ cấp độ Container** (mức 2 trong chuẩn C4 Model): mỗi hộp tương ứng đúng **1 chương trình / dịch vụ / kho dữ liệu chạy độc lập** (App Mobile, Nginx, FastAPI, Redis, GPU Worker, MinIO, PostgreSQL) chia thành 3 vùng từ Trái → Phải, mọi mũi tên bắt buộc ghi rõ **giao thức, cổng & dữ liệu đi qua**.",
    realFlow: ["**Bước 1 (Vùng 1 — Ngoài mạng → Cửa biên):** Sinh viên bấm trên **App Mobile** (`Ô 1`) hoặc bạn xem link **Web SPA** (`Ô 2`) → gói tin đi qua tường lửa vào duy nhất cổng **`Nginx :443`** (`Ô 3`).", "**Bước 2 (Vùng 2 — Xử lý nhanh vs Xử lý nền):** Nginx chuyển vào **`FastAPI :8000`** (`Ô 4`) → việc nhanh trả `<1s`; việc AI nặng thả phiếu vào **`Redis`** (`Ô 5`) rồi trả `HTTP 202` → **`PC GPU`** (`Ô 6`) rảnh tự rút làm.", "**Bước 3 (Vùng 3 — Kho dữ liệu & Đối tác ngoài):** File `.m4a` cất vào **`MinIO`** (`Ô 7`), chữ & số lưu vào **`PostgreSQL`** (`Ô 8`), xong AI thì GPU gọi **`Firebase FCM`** (`Ô 9`) báo chuông thẳng về App (`Ô 1`)."],
    techChoice: {"pick": "Kiến trúc 4 Trục: Modular Monolith (`FastAPI`) + Layered 3 tầng + Event-Driven nhẹ (`Redis → GPU`) + 3 Kho kín", "skip": "Microservices tách 5–6 server API nhỏ hoặc nhét cả AI vào chung server Backend VPS", "why": "MVP tải thấp (`<5 QPS`), chỉ 1 dev code nên 1 Backend chia ngăn sạch là nhanh & dễ debug nhất; tách riêng PC GPU giúp chi phí AI gần ~0đ.", "cost": "1 container FastAPI gánh chung 4 ngăn nghiệp vụ (sập tiến trình Python thì cả 4 ngăn cùng dừng) — chỉ tách Microservice khi đội >15 người."},
    svg: `<svg viewBox="0 0 780 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn C4 Container 3 vùng">
      <defs>
        <marker id="m2_gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fbbf24"/></marker>
        <marker id="m2_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#34d399"/></marker>
        <marker id="m2_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="224" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="22" y="24" width="214" height="192" rx="10" fill="#131c2e" stroke="#38bdf8" stroke-dasharray="5 3"/>
      <text x="129" y="44" fill="#7dd3fc" font-size="10.5" font-weight="700" text-anchor="middle">VÙNG 1 · NGƯỜI DÙNG &amp; CỔNG GÁC</text>
      <rect x="38" y="56" width="182" height="50" rx="8" fill="#0c2d48" stroke="#38bdf8"/><text x="129" y="77" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Ứng dụng (Mobile / Web)</text><text x="129" y="95" fill="#93c5fd" font-size="9.5" text-anchor="middle">Giao diện · Gọi API</text>
      <line x1="129" y1="106" x2="129" y2="128" stroke="#38bdf8" stroke-width="2" marker-end="url(#m2_cyan)"/>
      <rect x="38" y="132" width="182" height="68" rx="8" fill="#1e293b" stroke="#fbbf24"/><text x="129" y="153" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">Cổng gác (Reverse Proxy)</text><text x="129" y="171" fill="#cbd5e1" font-size="9.5" text-anchor="middle">HTTPS :443 · Chặn spam</text><text x="129" y="188" fill="#94a3b8" font-size="9" text-anchor="middle">Cửa duy nhất ra Internet</text>

      <rect x="268" y="24" width="244" height="192" rx="10" fill="#131c2e" stroke="#34d399" stroke-dasharray="5 3"/>
      <text x="390" y="44" fill="#6ee7b7" font-size="10.5" font-weight="700" text-anchor="middle">VÙNG 2 · BỘ NÃO XỬ LÝ &amp; HÀNG ĐỢI</text>
      <rect x="284" y="56" width="212" height="44" rx="8" fill="#113326" stroke="#34d399"/><text x="390" y="75" fill="#ecfdf5" font-size="11" font-weight="700" text-anchor="middle">Máy chủ API (Backend)</text><text x="390" y="92" fill="#6ee7b7" font-size="9.3" text-anchor="middle">Xử lý việc nhanh (&lt; 1 giây)</text>
      <line x1="390" y1="100" x2="390" y2="114" stroke="#34d399" stroke-width="1.8" marker-end="url(#m2_green)"/>
      <rect x="284" y="118" width="212" height="32" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="390" y="138" fill="#fef3c7" font-size="10.8" font-weight="700" text-anchor="middle">Hàng đợi (Message Queue)</text>
      <line x1="390" y1="164" x2="390" y2="152" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#m2_gold)"/>
      <rect x="284" y="164" width="212" height="38" rx="8" fill="#27183d" stroke="#a855f7"/><text x="390" y="181" fill="#f3e8ff" font-size="10.8" font-weight="700" text-anchor="middle">Máy chạy nền (Worker)</text><text x="390" y="196" fill="#d8b4fe" font-size="9" text-anchor="middle">Kéo việc nặng xử lý riêng</text>

      <rect x="544" y="24" width="214" height="192" rx="10" fill="#131c2e" stroke="#a78bfa" stroke-dasharray="5 3"/>
      <text x="651" y="44" fill="#c4b5fd" font-size="10.5" font-weight="700" text-anchor="middle">VÙNG 3 · KHO LƯU &amp; ĐỐI TÁC</text>
      <rect x="560" y="56" width="182" height="40" rx="8" fill="#172554" stroke="#60a5fa"/><text x="651" y="74" fill="#dbeafe" font-size="10.8" font-weight="700" text-anchor="middle">CSDL Quan hệ (SQL DB)</text><text x="651" y="89" fill="#93c5fd" font-size="9" text-anchor="middle">Chữ &amp; số chuẩn ACID</text>
      <rect x="560" y="108" width="182" height="40" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="651" y="126" fill="#e0f2fe" font-size="10.8" font-weight="700" text-anchor="middle">Kho tệp (Object Storage)</text><text x="651" y="141" fill="#7dd3fc" font-size="9" text-anchor="middle">File nặng (Audio, Ảnh, PDF)</text>
      <rect x="560" y="160" width="182" height="40" rx="8" fill="#312e81" stroke="#818cf8"/><text x="651" y="178" fill="#e0e7ff" font-size="10.8" font-weight="700" text-anchor="middle">Dịch vụ ngoài (3rd-Party)</text><text x="651" y="193" fill="#c7d2fe" font-size="9" text-anchor="middle">Thông báo · Thanh toán · AI</text>

      <line x1="236" y1="120" x2="264" y2="120" stroke="#fbbf24" stroke-width="2.5" marker-end="url(#m2_gold)"/>
      <line x1="512" y1="120" x2="540" y2="120" stroke="#34d399" stroke-width="2.5" marker-end="url(#m2_green)"/>
    </svg>`,
    walkthrough: [
      "**Bắt đầu từ Vùng 1 (Trái):** Yêu cầu của người dùng từ App/Web đi qua **Cổng gác (Reverse Proxy)** để kiểm ổ khóa HTTPS & chặn spam trước.",
      "**Đi vào Vùng 2 (Giữa):** **Máy chủ API** xử lý việc nhanh (`<1s`), còn việc nặng thả vào **Hàng đợi** để **Máy chạy nền (Worker)** tự kéo về làm riêng.",
      "**Kết thúc ở Vùng 3 (Phải):** Chữ & số cất vào **CSDL SQL**, file nặng cất vào **Kho tệp (Object Storage)**, còn thông báo/thanh toán gọi sang **Dịch vụ ngoài**."
    ],
    whenToUse: "Dùng làm **bản đồ trung tâm (C4 Level 2 — Container Diagram)** để giải thích toàn hệ thống gồm bao nhiêu khối chạy độc lập và chúng nói chuyện qua giao thức nào.",
    anatomy: [
      { name: "3 Vùng Không Gian từ Trái → Phải", desc: "**Trái (Biên):** Client & Cổng gác → **Giữa (Xử lý):** API nhanh + Hàng đợi + Worker nặng → **Phải (Lưu trữ & Đối tác):** DB + Kho file + Dịch vụ ngoài." },
      { name: "Cấu trúc chuẩn 1 chiếc hộp C4", desc: "Mỗi hộp bắt buộc đủ 3 tầng: **① Tên khối**, **② Nhiệm vụ nghiệp vụ** (chữ sáng), **③ Dòng đáy kỹ thuật** ghi rõ công nghệ, phiên bản & cổng mạng." },
      { name: "Mũi tên có hướng & nhãn giao thức", desc: "Cấm vẽ mũi tên trơn! Mỗi đường nối phải có đầu mũi tên rõ chiều chủ động gọi và ghi giao thức (`HTTPS`, `SQL`, `LPUSH`, `BRPOP`)." }
    ],
    pitfalls: [
      { trap: "Nhét chi tiết bảng Database hoặc tên hàm code vào sơ đồ C4", fix: "Sơ đồ C4 chỉ vẽ 1 hộp đại diện cho kho DB — chi tiết 19 bảng phải tách riêng sang sơ đồ ERD để bản vẽ không rối mù." },
      { trap: "Vẽ mũi tên 2 chiều mờ nhạt không rõ ai gọi ai", fix: "Luôn vẽ đúng chiều chủ động khởi tạo kết nối (VD: Worker chủ động kéo việc từ Queue)." }
    ],
    application: {
      summary: "Lắp đúng khung **3 Vùng C4 chuẩn** vào **Tab 02 · Architecture**, ta có trọn vẹn **9 Khối hạ tầng thật** của App Ghi Âm AI:",
      mapping: [
        { orig: "Vùng 1 · Người dùng & Cổng gác", ours: "**Khối 1:** App Android (Expo TS + SQLite Offline) · **Khối 2:** Web Share (GĐ 2) · **Khối 3:** Nginx Reverse Proxy (`HTTPS :443` + Rate Limit + Max Upload 100MB)." },
        { orig: "Vùng 2 · API + Hàng đợi + Worker", ours: "**Khối 4:** FastAPI Modular Monolith (`:8000`) + Cron cứu hộ 5p · **Khối 5:** Redis 7 AOF (`:6379`) · **Khối 6:** PC GPU Worker 8GB VRAM (nối qua WireGuard VPN)." },
        { orig: "Vùng 3 · DB + Kho tệp + Đối tác", ours: "**Khối 7:** MinIO chuẩn S3 (lưu `.m4a`/PDF) · **Khối 8:** PostgreSQL 16 (6 Cụm · 19 Bảng) · **Khối 9:** Firebase FCM + LLM API Trạm 4 + Qdrant (GĐ 3) + MoMo/VNPay (GĐ 4)." }
      ],
      adaptations: [
        "**Tách biệt rạch ròi MVP vs GĐ 2–4:** Khối nào chạy ngay ở MVP vẽ **viền liền đậm**, khối làm sau (Web Share, Qdrant, MoMo) vẽ **viền nét đứt** để không bao giờ code nhầm sang phần mở rộng.",
        "**Tinh giản cho 1 người:** Gom toàn bộ nghiệp vụ Backend vào 1 khối FastAPI (Modular Monolith) thay vì tách thành 5–6 Microservices."
      ]
    },
    quickCheck: {
      q: "Khi vẽ sơ đồ Kiến trúc tổng thể (C4 Container), có nên vẽ chi tiết từng cột của 19 bảng Database vào trong hộp PostgreSQL không?",
      a: "**KHÔNG!** Sơ đồ C4 chỉ vẽ đúng 1 hộp `PostgreSQL 16` đại diện cho kho lưu trữ, còn chi tiết 19 bảng phải tách sang sơ đồ **ERD** riêng để mỗi trang chỉ giải quyết 1 mức độ zoom!"
    },
    targetTabs: [
      { pageId: "p01_arch", label: "Áp dụng ngay tại Tab 02 · Architecture →" },
      { pageId: "p00_master", label: "Xem tổng hợp tại Tab 12 · Master Map →" }
    ]
  },
  {
    id: "sd_erd",
    group: "grp_diagrams",
    primaryTab: "Tab 03",
    primaryPageId: "p02_db_5c",
    code: "SƠ ĐỒ 03",
    title: "Cấu Trúc Sơ Đồ Cơ Sở Dữ Liệu (ERD · Chuẩn 3NF · DBML)",
    tagline: "Chuẩn quốc tế biến yêu cầu nghiệp vụ thành Bảng (Thực thể), Cột (Thuộc tính), 3 kiểu Quan hệ (1-1 · 1-N · N-N) và 3 Luật Xóa bảo vệ dữ liệu.",
    whyExists: "Nếu cứ nghĩ tới đâu tạo cột tới đó (nhồi nhiều giá trị vào 1 ô, không có Khóa ngoại, xóa tài khoản xóa luôn cả hóa đơn tiền), cơ sở dữ liệu sẽ nhanh chóng bị trùng lặp, rác và mất chứng từ! **Sơ đồ ERD chuẩn 3NF** giúp khóa sạch toàn vẹn dữ liệu ngay từ bản vẽ trước khi gõ dòng SQL đầu tiên.",
    essenceReal: "Là **bản vẽ thiết kế cấu trúc dữ liệu (Database)** chuẩn **3NF** trước khi gõ SQL: chia 19 bảng vào **6 Cụm nghiệp vụ** để mỗi bảng chỉ có 1 chủ sở hữu, chốt rõ quan hệ `1-1 / 1-N / N-N`, 8 kiểu **`ENUM`** cố định và 3 luật xóa (`CASCADE / SET NULL / RESTRICT`).",
    realFlow: ["**Bước 1 (Chia cụm từ đề bài):** Tách 19 bảng thành 6 Cụm độc lập (`① Định danh → ② Môn học → ③ Bài giảng AI → ④ Slide PDF → ⑤ Kế toán VIP → ⑥ Thi thử RAG`).", "**Bước 2 (Nối khóa ngoại & chốt luật xóa):** Gắn mũi tên `1-N` / `1-1` kèm luật xử lý khi xóa cha: dữ liệu con lệ thuộc dùng `CASCADE`, tài liệu cần giữ lại dùng `SET NULL`, chứng từ tiền bạc khóa cứng `RESTRICT`.", "**Bước 3 (Viết DBML → Xuất SQL thật):** Viết code `DBML` dán lên `dbdiagram.io` kiểm 0 cảnh báo → chốt thành file **`database/001_schema.sql`** chạy ngay ở Task 01."],
    techChoice: {"pick": "PostgreSQL quan hệ chuẩn `3NF` (19 bảng · 8 ENUM) kết hợp cột `JSONB` cho Mindmap/Câu hỏi", "skip": "NoSQL thuần (MongoDB) hoặc gộp nhồi tất cả vào 3–4 bảng khổng lồ", "why": "Dữ liệu học tập & hóa đơn VIP có quan hệ chặt (User → Subject → Recording → 4 bảng AI; Order → Subscription) cần khóa ngoại, `ON DELETE RESTRICT` và `ACID` tuyệt đối; chỗ cấu trúc cây động (`mindmap_json`) dùng `JSONB` linh hoạt ngay trong Postgres.", "cost": "Thêm cột mới phải tạo file `Alembic Migration` bài bản thay vì ghi tự do như NoSQL."},
    svg: `<svg viewBox="0 0 780 232" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn ERD 1-1 1-N N-N">
      <defs>
        <marker id="m3_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="216" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="24" y="34" width="180" height="164" rx="8" fill="#133326" stroke="#22c55e"/>
      <text x="114" y="56" fill="#86efac" font-size="11.2" font-weight="700" text-anchor="middle">Bảng Cha (Entity A)</text>
      <line x1="24" y1="66" x2="204" y2="66" stroke="#22c55e"/>
      <text x="36" y="88" fill="#fde68a" font-size="10.8" font-weight="700">id [PK] (Khóa chính)</text>
      <text x="36" y="110" fill="#e2e8f0" font-size="10.5">unique_key [UQ, NN]</text>
      <text x="36" y="132" fill="#e2e8f0" font-size="10.5">status [ENUM cố định]</text>
      <text x="36" y="154" fill="#94a3b8" font-size="10.2">deleted_at (Xóa mềm)</text>
      <text x="36" y="182" fill="#6ee7b7" font-size="9.5">1 dòng = 1 đối tượng gốc</text>

      <line x1="292" y1="108" x2="208" y2="108" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#m3_cyan)"/>
      <rect x="214" y="76" width="74" height="20" rx="4" fill="#0f172a"/><text x="251" y="90" fill="#7dd3fc" font-size="10" font-weight="700" text-anchor="middle">1 ◄── N</text>
      <text x="251" y="124" fill="#93c5fd" font-size="9" text-anchor="middle">FK trỏ về Cha</text>

      <rect x="294" y="34" width="198" height="164" rx="8" fill="#102a43" stroke="#38bdf8"/>
      <text x="393" y="56" fill="#7dd3fc" font-size="11.2" font-weight="700" text-anchor="middle">Bảng Con (Entity B)</text>
      <line x1="294" y1="66" x2="492" y2="66" stroke="#38bdf8"/>
      <text x="306" y="88" fill="#fde68a" font-size="10.8" font-weight="700">id [PK] (Khóa chính)</text>
      <text x="306" y="110" fill="#38bdf8" font-size="10.8" font-weight="700">parent_id [FK] → A.id</text>
      <text x="306" y="132" fill="#e2e8f0" font-size="10.5">thuoc_tinh [NOT NULL]</text>
      <text x="306" y="154" fill="#cbd5e1" font-size="10.2">INDEX (parent_id)</text>
      <text x="306" y="182" fill="#93c5fd" font-size="9.5">Luật xóa: CASCADE / RESTRICT</text>

      <rect x="520" y="34" width="236" height="164" rx="8" fill="#1f1a12" stroke="#f59e0b"/>
      <text x="638" y="56" fill="#fde68a" font-size="11.2" font-weight="700" text-anchor="middle">3 Luật Thiết Kế Chuẩn 3NF</text>
      <line x1="520" y1="66" x2="756" y2="66" stroke="#f59e0b"/>
      <text x="532" y="88" fill="#e2e8f0" font-size="10.3">① 1–1: Cột FK gắn thêm [UNIQUE]</text>
      <text x="532" y="110" fill="#e2e8f0" font-size="10.3">② 1–N: Bảng nhiều (N) giữ cột FK</text>
      <text x="532" y="132" fill="#e2e8f0" font-size="10.3">③ N–N: Tách thêm bảng trung gian</text>
      <text x="532" y="158" fill="#fcd34d" font-size="10" font-weight="700">Luật xóa: CASCADE · SET NULL ·</text>
      <text x="532" y="178" fill="#fca5a5" font-size="10" font-weight="700">RESTRICT (khóa chặt bảng tiền!)</text>
    </svg>`,
    walkthrough: [
      "**Nhìn Bảng Cha (Trái):** Có khóa chính `id [PK]` làm số căn cước duy nhất; nếu là tài khoản hay hóa đơn nên có `deleted_at` (Xóa mềm).",
      "**Nhìn mũi tên xanh (`1 ◄── N`):** **Bảng Con (Bên Nhiều)** luôn giữ cột khóa ngoại `parent_id [FK]` trỏ ngược về `id` của Bảng Cha — và phải đánh `INDEX` cho cột FK đó!",
      "**Nhìn khung vàng (Phải):** Nhớ nằm lòng 3 kiểu quan hệ (`1-1`, `1-N`, `N-N`) và 3 luật xóa (`CASCADE`, `SET NULL`, `RESTRICT`)."
    ],
    whenToUse: "Dùng để chốt cấu trúc lưu trữ vật lý trước khi viết câu lệnh SQL (`CREATE TABLE`) — đảm bảo không trùng lặp dữ liệu, không lỗi khóa ngoại và dễ gom cụm thuyết trình.",
    anatomy: [
      { name: "Khóa chính (`PK`) & Khóa ngoại (`FK`)", desc: "**PK** định danh duy nhất 1 dòng (thường dùng `uuid` chống đoán ID); **FK** nằm ở bảng Con trỏ về PK bảng Cha để DB tự khóa toàn vẹn dữ liệu." },
      { name: "3 Kiểu quan hệ (`1-1`, `1-N`, `N-N`)", desc: "**1–1:** Bảng con giữ `FK + UNIQUE`. **1–N:** Bảng nhiều giữ `FK` + đánh `INDEX`. **N–N:** Bắt buộc tách ra 1 bảng trung gian có khóa chính kép `(a_id, b_id)`." },
      { name: "Gom Cụm Nghiệp Vụ (`Bounded Context`) & `ENUM`", desc: "Khi hệ thống vượt 10 bảng, phải gom các bảng cùng chức năng vào từng Cụm màu riêng; mọi cột có tập giá trị cố định phải khóa bằng `ENUM` ở tầng DB." }
    ],
    pitfalls: [
      { trap: "Nhồi nhiều giá trị vào 1 cột chuỗi (phá chuẩn 1NF)", fix: "Tuyệt đối không lưu `'A, B, C'` vào 1 cột text nếu cần lọc/đếm — phải tách thành bảng con 1–N riêng." },
      { trap: "Gắn `ON DELETE CASCADE` cho bảng tài chính/hóa đơn", fix: "Mọi bảng chứng từ tiền thật bắt buộc dùng `ON DELETE RESTRICT` kết hợp xóa mềm (`deactivated_at`) để không bao giờ bay mất sổ cái kế toán." }
    ],
    application: {
      summary: "Áp dụng chuẩn ERD 3NF vào **App Ghi Âm AI (Tab 03–05)**, ta thiết kế trọn vẹn **6 Cụm Nghiệp Vụ · 19 Bảng · 8 Kiểu ENUM** khớp 100% file `database/001_schema.sql` và `dbdiagram.io`:",
      mapping: [
        { orig: "Gom Cụm Nghiệp Vụ (`Bounded Context`)", ours: "6 Cụm rõ ràng: **Cụm 1** Người dùng & Thiết bị (2 bảng) · **Cụm 2** Môn học & Từ điển (2) · **Cụm 3** Lõi AI Ghi âm (6) · **Cụm 4** Slide PDF (2) · **Cụm 5** VIP & Dòng tiền (3) · **Cụm 6** Thi thử RAG & Ôn tập (4)." },
        { orig: "Quan hệ 1–1 (`FK + UNIQUE`)", ours: "`recordings — ai_outputs` (1 buổi ghi âm có đúng 1 bộ sản phẩm AI) và `orders — subscriptions` (1 hóa đơn mở đúng 1 hợp đồng VIP)." },
        { orig: "Quan hệ N–N (Bảng trung gian)", ours: "`subscription_members` với khóa chính kép `(subscription_id, user_id)` giải quyết bài toán Gói Nhóm nhiều sinh viên dùng chung 1 gói VIP." },
        { orig: "3 Luật Xóa an toàn", ours: "**CASCADE** cho dữ liệu cá nhân (`subjects`, `transcript_lines`) · **SET NULL** cho `slide_pages.matched_segment_id` & `exam_questions.source_recording_id` · **RESTRICT** khóa cứng `orders` & `subscriptions`." }
      ],
      adaptations: [
        "**Cố tình phá 3NF có kiểm soát (`JSONB`) ở 3 chỗ:** Lưu `mindmap_json`, `options_json`, `weak_chapters_json` bằng kiểu `JSONB` thay vì tách thêm 5–6 bảng vụn, vì App luôn đọc nguyên khối này 1 lần.",
        "**Tách đôi để dễ học & dễ code:** Tab 03 nhìn toàn cảnh 6 Cụm + code DBML; Tab 04 soi kỹ 10 bảng MVP (Cụm 1–3) để code Ngày 1; Tab 05 soi 9 bảng mở rộng (Cụm 4–6) & 8 ENUM."
      ]
    },
    quickCheck: {
      q: "Trong quan hệ 1–N giữa `users` (1 sinh viên) và `subjects` (nhiều môn học), cột Khóa ngoại (`FK`) đặt ở bảng nào và có cần đánh Index không?",
      a: "Cột `user_id [FK]` luôn đặt ở **Bảng Bên Nhiều (`subjects`)** trỏ về `users.id`, và **BẮT BUỘC đánh `INDEX(user_id)`** vì PostgreSQL không tự tạo Index cho cột Khóa ngoại!"
    },
    targetTabs: [
      { pageId: "p02_db_5c", label: "Áp dụng ngay tại Tab 03 · DB 6 Cụm →" },
      { pageId: "p02a_db_mvp", label: "Xem chi tiết tại Tab 04 · 10 Bảng MVP →" }
    ]
  },
  {
    id: "sd_seq",
    group: "grp_diagrams",
    primaryTab: "Tab 06",
    primaryPageId: "p03a_seq_up",
    code: "SƠ ĐỒ 04",
    title: "Cấu Trúc Sequence Diagram (Sơ Đồ Tuần Tự Sync vs Async)",
    tagline: "Diễn tả cuộc đối thoại từng bước theo trục thời gian từ trên xuống dưới: nét liền là gọi đi, nét đứt là trả về, khung ALT là rẽ nhánh Thành công / Lỗi.",
    whyExists: "Sơ đồ C4 chỉ cho biết *'ai nối với ai'*, KHÔNG cho biết *'bước nào chạy trước, bước nào chạy sau, và nếu bước 5 bị lỗi thì xử lý sao?'*. **Sequence Diagram** giải quyết triệt để chuyện đó bằng trục thời gian chảy từ trên xuống dưới!",
    essenceReal: "Là **sơ đồ trục thời gian chạy từ TRÊN xuống DƯỚI** qua các cột nhân vật (App, FastAPI, Postgres, Redis, GPU Worker): cho thấy chính xác **ai gọi ai trước**, **ai phải đứng chờ (Sync)**, **ai thoát ngay (Async `202`)**, và khi lỗi thì **khung `ALT`** rẽ nhánh xử lý thế nào.",
    realFlow: ["**Bước 1 (Chiều Sync — Nộp bài `<1s`):** App gửi `POST /upload` → FastAPI đẩy `.m4a` vào MinIO, ghi Postgres `uploading`, đẩy phiếu Redis `LPUSH`, đổi `queued` → trả ngay **`HTTP 202`** giải phóng App.", "**Bước 2 (Chiều Async — AI nền 6–8 phút):** PC GPU `BRPOP` kéo phiếu → đổi `processing` → tải `.m4a` về `/tmp` chạy 4 Trạm AI.", "**Bước 3 (Rẽ nhánh Khung `ALT`):** Thành công → ghi **1 ACID Tx 4 bảng** + đổi `done` + bắn `FCM` | Gặp lỗi → **`ROLLBACK`** sạch + đổi `failed` + ghi `error_message`.", "**Bước 4 (Nghe tua loa):** App mở bài → nhận JSON 4 Tab + `Presigned URL` 60p → chạm chữ phút 45 gọi thẳng MinIO (`HTTP 206`) phát ngay tức thì."],
    techChoice: {"pick": "Upload bất đồng bộ `HTTP 202` + Redis Queue + `Push FCM` cho tác vụ nặng; `Sync HTTP` cho API nhanh `<1s`", "skip": "Bắt kết nối HTTP đứng chờ AI chạy 8 phút (Sync) hoặc App gọi hỏi lặp mỗi 2 giây (`Polling`)", "why": "Mạng 4G & Nginx tự cắt kết nối sau 60s (`504 Timeout`), còn hỏi lặp đốt pin điện thoại và xả hàng nghìn request rỗng lên VPS.", "cost": "Phải thiết kế thêm bảng trạng thái (`recordings.status`) & cơ chế cứu bài kẹt `>15p`."},
    svg: `<svg viewBox="0 0 780 238" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Sequence Diagram">
      <defs>
        <marker id="m4_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
        <marker id="m4_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#34d399"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="222" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="38" y="20" width="132" height="32" rx="6" fill="#0c2d48" stroke="#38bdf8"/><text x="104" y="40" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Ứng dụng (Client)</text>
      <rect x="248" y="20" width="132" height="32" rx="6" fill="#113326" stroke="#34d399"/><text x="314" y="40" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Máy chủ API</text>
      <rect x="458" y="20" width="132" height="32" rx="6" fill="#3b2610" stroke="#f59e0b"/><text x="524" y="40" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Hàng đợi / DB</text>
      <rect x="630" y="20" width="124" height="32" rx="6" fill="#27183d" stroke="#a855f7"/><text x="692" y="40" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Máy nền (Worker)</text>
      <line x1="104" y1="52" x2="104" y2="218" stroke="#475569" stroke-dasharray="4 4"/>
      <line x1="314" y1="52" x2="314" y2="218" stroke="#475569" stroke-dasharray="4 4"/>
      <line x1="524" y1="52" x2="524" y2="218" stroke="#475569" stroke-dasharray="4 4"/>
      <line x1="692" y1="52" x2="692" y2="218" stroke="#475569" stroke-dasharray="4 4"/>

      <line x1="104" y1="78" x2="308" y2="78" stroke="#38bdf8" stroke-width="2" marker-end="url(#m4_cyan)"/><text x="207" y="71" fill="#bae6fd" font-size="10" font-weight="700" text-anchor="middle">1. Gửi yêu cầu (Nét liền · Sync)</text>
      <line x1="314" y1="104" x2="518" y2="104" stroke="#34d399" stroke-width="2" marker-end="url(#m4_green)"/><text x="417" y="97" fill="#a7f3d0" font-size="10" font-weight="700" text-anchor="middle">2. Lưu phiếu &amp; Xếp hàng đợi</text>
      <line x1="314" y1="128" x2="110" y2="128" stroke="#34d399" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#m4_green)"/><text x="207" y="121" fill="#6ee7b7" font-size="10" font-weight="700" text-anchor="middle">3. Trả HTTP 202 ngay (Nét đứt)</text>

      <rect x="288" y="144" width="450" height="68" rx="6" fill="rgba(168,85,247,0.10)" stroke="#a855f7"/>
      <rect x="288" y="144" width="136" height="19" rx="3" fill="#581c87"/><text x="356" y="157" fill="#f3e8ff" font-size="9.8" font-weight="700" text-anchor="middle">KHUNG ALT (IF / ELSE)</text>
      <text x="513" y="179" fill="#86efac" font-size="10" font-weight="700" text-anchor="middle">[Thành công] COMMIT vào DB → Bắn thông báo xong</text>
      <line x1="296" y1="187" x2="732" y2="187" stroke="#a855f7" stroke-dasharray="4 3"/>
      <text x="513" y="203" fill="#fca5a5" font-size="10" font-weight="700" text-anchor="middle">[else: Có lỗi] ROLLBACK sạch → Đánh dấu failed &amp; Dọn rác</text>
    </svg>`,
    walkthrough: [
      "**Đọc từ TRÊN xuống DƯỚI:** Mỗi cột nét đứt dọc là 1 bên tham gia; mũi tên nằm càng cao thì xảy ra càng sớm (`1 → 2 → 3`).",
      "**Phân biệt nét vẽ:** Mũi tên **nét liền** là lệnh chủ động gọi đi; mũi tên **nét đứt** là câu trả lời quay về (VD: `HTTP 202` trả về `< 1s`).",
      "**Nhìn Khung `ALT` ở đáy:** Luôn kiểm tra đủ cả 2 nửa — trên là khi chạy mượt (`COMMIT`), dưới là khi gặp sự cố (`ROLLBACK`)."
    ],
    whenToUse: "Dùng cho mọi luồng nghiệp vụ quan trọng có nhiều bên gọi nhau theo đúng thứ tự thời gian (Upload bất đồng bộ, Đăng nhập, Đối soát thanh toán).",
    anatomy: [
      { name: "Đường sống dọc (`Lifeline`) & Trục thời gian", desc: "Mỗi hệ thống là 1 cột đứng. Thời gian chảy **từ trên xuống dưới** — mũi tên trên luôn chạy trước mũi tên dưới." },
      { name: "Nét liền (Call) vs Nét đứt (Return)", desc: "**Nét liền** = Chủ động gửi yêu cầu (`POST`, `SELECT`, `PUSH`). **Nét đứt** = Trả kết quả phản hồi (`HTTP 202`, `JWT`, `JSON`)." },
      { name: "Khung `ALT` (Rẽ nhánh Thành công / Lỗi)", desc: "Hộp chia 2 phần bởi đường nét đứt ngang để bắt buộc vẽ cả **Happy Path** lẫn nhánh **`[else: Lỗi]`** — không bao giờ bỏ quên xử lý lỗi." }
    ],
    pitfalls: [
      { trap: "Vẽ Sync chờ xuyên suốt cho tác vụ nặng > 30 giây", fix: "Bắt buộc cắt đôi bằng `HTTP 202 Accepted` ngay sau khi đẩy Queue để không bao giờ dính lỗi `504 Gateway Timeout`." },
      { trap: "Quên vẽ khung `ALT` cho các trường hợp lỗi thật", fix: "Chính nhánh `[else]` là chỗ kỹ sư chứng minh hệ thống không mất dữ liệu hay bị hack khi có sự cố." }
    ],
    application: {
      summary: "Cấu trúc Sequence Diagram chuẩn được áp dụng ở **2 luồng xương sống** của App Ghi Âm AI:",
      mapping: [
        { orig: "Tab 06 · Luồng Upload & AI (12 bước)", ours: "**Pha Sync (Bước 1–5):** App gửi file `.m4a` → FastAPI cất MinIO + lưu Postgres (`uploading`) + `LPUSH` Redis + đổi `queued` → trả ngay **`HTTP 202 < 1s`**. **Pha Async (Bước 6–9):** PC GPU kéo `BRPOP` chạy 4 Trạm AI → `COMMIT` 4 bảng (`done`) + bắn Push FCM (hoặc `8b/9b` lỗi → `failed` + FCM). **Pha Đọc (Bước 10–12):** Mở bài → xin Presigned URL → tua loa `HTTP 206`." },
        { orig: "Tab 08 · Luồng Auth & Thanh toán", ours: "**Nửa trên:** Đăng nhập `Argon2id` → cấp `Access JWT (15–30p) + Refresh (Redis TTL)`. **Nửa dưới:** Thanh toán MoMo/VNPay dùng khung `ALT` kiểm chữ ký `HMAC-SHA256` — `[Sai chữ ký]` chặn `400 Bad Request`, `[Đúng chữ ký]` mở VIP (`orders` + `subscriptions` + `subscription_members`) trong `ACID Transaction`." }
      ],
      adaptations: [
        "**Đánh số liên tục 1 → 12 từ trên xuống:** Giúp khi code Task 04–07, bạn cứ dò từng số trên Sequence là viết khớp từng dòng code `router → service → repo → worker`."
      ]
    },
    quickCheck: {
      q: "Trên Sequence Diagram, làm sao nhìn 1 giây biết đâu là bước 'gửi yêu cầu đi' và đâu là bước 'trả kết quả về'?",
      a: "**Mũi tên nét liền** là chủ động gửi yêu cầu đi (`POST`, `LPUSH`), còn **mũi tên nét đứt** là phản hồi trả kết quả về (`HTTP 202`, `JWT`)!"
    },
    targetTabs: [
      { pageId: "p03a_seq_up", label: "Áp dụng tại Tab 06 · Sequence Upload →" },
      { pageId: "p03b_seq_auth", label: "Áp dụng tại Tab 08 · Sequence Auth →" }
    ]
  },
  {
    id: "sd_state",
    group: "grp_diagrams",
    primaryTab: "Tab 07",
    primaryPageId: "p04_state",
    code: "SƠ ĐỒ 05",
    title: "Cấu Trúc State Machine (Máy Trạng Thái Hữu Hạn & Tự Cứu)",
    tagline: "Khóa chặt vòng đời của 1 đối tượng qua tập trạng thái hữu hạn — chỉ chuyển theo mũi tên hợp lệ, có điều kiện khóa (Guard) và đồng hồ cứu kẹt (Timeout).",
    whyExists: "Nếu không khóa trạng thái, người dùng bấm nút 'Thử lại' 5 lần liên tục sẽ tạo 5 job AI chạy đúp làm nổ GPU; hoặc máy xử lý cúp điện giữa chừng thì bài cứ xoay vòng `'Đang xử lý'` mãi mãi đến sang năm! **State Machine** khóa chết mọi đường đi sai và gắn đồng hồ tự cứu hộ.",
    essenceReal: "Là **máy trạng thái hữu hạn (FSM)** khóa cứng cột `recordings.status` vào đúng **5 giá trị `ENUM`** (`uploading → queued → processing → done / failed`) kèm 3 luật sắt: **Single Writer** (mỗi bước chỉ 1 bên được ghi), **Guard** (khóa `WHERE status='failed'`), và **Cron 5p** cứu hộ khi PC GPU cúp điện.",
    realFlow: ["**Bước 1 (Trên điện thoại):** Ghi âm xong lưu ngay `.m4a` + bản ghi `pending_uploads` (SQLite) → có mạng gửi lên Server.", "**Bước 2 (Chuyển trạng thái chuẩn trên Server):** FastAPI ghi `uploading` → đẩy Redis đổi `queued` → PC GPU nhận việc đổi `processing` → làm xong ghi `done` (lỗi mềm ghi `failed`).", "**Bước 3 (Nhánh sự cố cúp điện — Timeout Rescue):** PC GPU đang `processing` bị cúp điện đột ngột không kịp báo lỗi → **Cron VPS (5p/lần)** quét `WHERE status='processing' AND updated_at < NOW()-15m` tự kéo về `failed`.", "**Bước 4 (Bấm `[Thử lại]` qua khóa `Guard`):** Sinh viên bấm `[Thử lại]` → FastAPI chạy `UPDATE ... SET status='queued' WHERE id=$1 AND status='failed'` → đẩy lại Redis an toàn, chống bấm đúp."],
    techChoice: {"pick": "PostgreSQL `ENUM` 5 trạng thái + `Cron VPS 5p` (APScheduler) quét `updated_at > 15p`", "skip": "Lưu trạng thái bằng chuỗi chữ tự do (`varchar`) hoặc tin tưởng máy GPU tự báo lỗi mọi lúc", "why": "`ENUM` khóa cứng không gõ sai chính tả ở tầng DB; còn Cron đặt trên **VPS chạy 24/7** độc lập nên PC GPU ở nhà có mất điện vẫn luôn có người kéo bài kẹt về `failed`.", "cost": "Bài bị cúp điện phải đợi tối đa 15–20 phút mới tự chuyển `failed` để bấm chạy lại."},
    svg: `<svg viewBox="0 0 780 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn State Machine">
      <defs>
        <marker id="m5_gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#94a3b8"/></marker>
        <marker id="m5_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
        <marker id="m5_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#22c55e"/></marker>
        <marker id="m5_rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fb7185"/></marker>
        <marker id="m5_gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fbbf24"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="204" rx="12" fill="#0b1220" stroke="#334155"/>
      <circle cx="44" cy="76" r="14" fill="#38bdf8"/><text x="44" y="80" fill="#0b1220" font-size="9.5" font-weight="800" text-anchor="middle">Đầu</text>
      <line x1="58" y1="76" x2="90" y2="76" stroke="#94a3b8" stroke-width="2" marker-end="url(#m5_gray)"/>
      <rect x="94" y="52" width="124" height="48" rx="10" fill="#0c2d48" stroke="#38bdf8"/><text x="156" y="72" fill="#f8fafc" font-size="10.8" font-weight="700" text-anchor="middle">1. Khởi tạo (Init)</text><text x="156" y="90" fill="#93c5fd" font-size="9.2" text-anchor="middle">Người ghi: API</text>
      <line x1="218" y1="76" x2="254" y2="76" stroke="#38bdf8" stroke-width="2" marker-end="url(#m5_cyan)"/>
      <rect x="258" y="52" width="128" height="48" rx="10" fill="#113326" stroke="#34d399"/><text x="322" y="72" fill="#f8fafc" font-size="10.8" font-weight="700" text-anchor="middle">2. Đang chờ (Wait)</text><text x="322" y="90" fill="#6ee7b7" font-size="9.2" text-anchor="middle">Người ghi: API</text>
      <line x1="386" y1="76" x2="422" y2="76" stroke="#22c55e" stroke-width="2" marker-end="url(#m5_green)"/>
      <rect x="426" y="52" width="138" height="48" rx="10" fill="#27183d" stroke="#a855f7"/><text x="495" y="72" fill="#f8fafc" font-size="10.8" font-weight="700" text-anchor="middle">3. Đang chạy (Run)</text><text x="495" y="90" fill="#d8b4fe" font-size="9.2" text-anchor="middle">Người ghi: Worker</text>
      <line x1="564" y1="76" x2="608" y2="76" stroke="#22c55e" stroke-width="2" marker-end="url(#m5_green)"/>
      <rect x="612" y="52" width="140" height="48" rx="10" fill="#14532d" stroke="#22c55e" stroke-width="2.2"/><text x="682" y="72" fill="#f8fafc" font-size="10.8" font-weight="700" text-anchor="middle">Đích: Xong ✅</text><text x="682" y="90" fill="#86efac" font-size="9.2" text-anchor="middle">Trạng thái kết thúc</text>

      <path d="M495 100 L495 142" stroke="#fb7185" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#m5_rose)"/>
      <rect x="420" y="146" width="150" height="48" rx="10" fill="#4c0519" stroke="#fb7185"/><text x="495" y="166" fill="#fecdd3" font-size="10.8" font-weight="700" text-anchor="middle">Đích: Lỗi (Failed) ⚠️</text><text x="495" y="183" fill="#fda4af" font-size="9.2" text-anchor="middle">Lỗi mềm / Quá giờ cứu</text>
      <path d="M420 170 L322 170 L322 104" stroke="#fbbf24" stroke-width="2" fill="none" marker-end="url(#m5_gold)"/>
      <rect x="206" y="158" width="204" height="24" rx="5" fill="#1e293b" stroke="#fbbf24"/><text x="308" y="174" fill="#fde68a" font-size="9.6" font-weight="700" text-anchor="middle">Khóa Guard: WHERE status='failed'</text>
    </svg>`,
    walkthrough: [
      "**Đi theo đường thẳng trên cùng (`1 → 2 → 3 → Xong`):** Mỗi hộp ghi rõ **đúng 1 người có quyền sửa (`Single Writer`)** để tránh 2 máy ghi đè nhau.",
      "**Nhìn mũi tên nét đứt đỏ đi xuống (`Đang chạy → Lỗi`):** Lỗi phần mềm hoặc **đồng hồ quá giờ (Timeout)** đều đẩy về `Failed`, không bao giờ kẹt mãi.",
      "**Nhìn mũi tên vàng quay ngược (`Lỗi → Đang chờ`):** Chỉ được phép chạy lại nếu vượt qua **Khóa `Guard` (`WHERE status='failed'`)**!"
    ],
    whenToUse: "Dùng cho mọi đối tượng đi qua nhiều bước xử lý (Đơn hàng, Giao dịch tiền, Bài xử lý AI) để cấm nhảy cóc trạng thái và cấm bị treo mãi mãi khi mất điện.",
    anatomy: [
      { name: "Tập trạng thái hữu hạn (`ENUM`)", desc: "Liệt kê đủ và khóa cứng danh sách trạng thái bằng `ENUM` ở Database để không bao giờ gõ sai chính tả." },
      { name: "Luật 1 Người Ghi (`Single Writer`)", desc: "Mỗi trạng thái chỉ định rõ **đúng 1 tiến trình được phép chuyển tiếp** để 2 máy không ghi đè lẫn nhau." },
      { name: "Điều kiện khóa (`Guard`) & Đồng hồ cứu kẹt (`Timeout Rescue`)", desc: "Mọi mũi tên quay lại (Retry) bắt buộc có `Guard` ở tầng SQL; mọi trạng thái đang chạy (`Running`) bắt buộc có đồng hồ ngoài kéo về `Failed` nếu quá hạn." }
    ],
    pitfalls: [
      { trap: "Tạo ra trạng thái kẹt vĩnh viễn (Zombie State)", fix: "Hỏi ngay: *'Nếu Worker rút nguồn lúc đang ở trạng thái Đang chạy thì ai sẽ giải cứu dòng đó?'* → Phải có Cronjob ngoài theo dõi `updated_at`!" }
    ],
    application: {
      summary: "Áp dụng State Machine chuẩn vào **vòng đời bài ghi âm (`recordings.status`) ở Tab 07**:",
      mapping: [
        { orig: "5 Trạng thái hữu hạn (`ENUM`)", ours: "`uploading` → `queued` → `processing` → `done` / `failed` (khóa cứng bằng `recording_status ENUM` trong Postgres)." },
        { orig: "Single Writer (Ai được quyền ghi)", ours: "**FastAPI** ghi `uploading → queued` và nút `[Thử lại]`; **GPU Worker** ghi `queued → processing → done/failed`; **Cron VPS** cứu `processing → failed`." },
        { orig: "Guard (Khóa chống chạy đúp)", ours: "Nút `[Thử lại]` chạy lệnh `UPDATE recordings SET status='queued' WHERE id=$1 AND status='failed'` — bấm 5 lần liên tục chỉ sinh đúng 1 job!" },
        { orig: "Timeout Rescue (Đồng hồ ngoài)", ours: "**Cron `ghiam_scheduler` trên VPS 24/7** cứ 5 phút quét `status='processing' AND updated_at < NOW() - INTERVAL '15 minutes'` → tự kéo về `failed` (tận dụng Index kép `(status, updated_at)`)." }
      ],
      adaptations: [
        "**Tại sao đặt Cron cứu hộ trên VPS thay vì đặt ngay trên PC GPU?** Vì nếu PC GPU cúp điện hay treo máy thì Cron nằm trên PC GPU cũng chết theo — đặt trên VPS 24/7 mới cứu được PC GPU!"
      ]
    },
    quickCheck: {
      q: "Nếu PC GPU đang xử lý bài (`status = 'processing'`) mà bị cúp điện đột ngột, cơ chế nào cứu bài đó không bị treo vĩnh viễn?",
      a: "**Cron cứu hộ chạy trên máy VPS 24/7** cứ 5 phút quét thấy bài ở trạng thái `processing` quá 15 phút (`updated_at`) sẽ tự đổi về `failed` để người dùng bấm `[Thử lại]`!"
    },
    targetTabs: [{ pageId: "p04_state", label: "Áp dụng ngay tại Tab 07 · State Machine →" }]
  },
  {
    id: "sd_flow",
    group: "grp_diagrams",
    primaryTab: "Tab 09",
    primaryPageId: "p07_flow",
    code: "SƠ ĐỒ 06",
    title: "Cấu Trúc Flowchart (Lưu Đồ Thuật Toán Rẽ Nhánh IF / ELSE)",
    tagline: "Chuẩn quốc tế biến mọi quy tắc logic phức tạp thành chuỗi 3 hình khối: Oval (Đầu/Cuối) → Hình chữ nhật (Hành động) → Hình thoi (Rẽ nhánh Đúng/Sai).",
    whyExists: "Lúc code hàm có 3–4 tầng `if / else` (kiểm tra mạng, kiểm tra quyền, thử lại nhiều lần), viết chay trong đầu rất dễ sót 1 nhánh `else` gây mất file hoặc lọt lỗ hổng bảo mật! **Flowchart** ép mọi hình thoi bắt buộc phải vẽ đủ cả 2 lối ra Đúng và Sai.",
    essenceReal: "Là **lưu đồ thuật toán chuẩn ISO 5807** dùng 3 hình khối (`Oval` Đầu/Cuối · `Chữ nhật` Hành động · `Hình thoi` Câu hỏi `IF / ELSE`) — bắt buộc mọi hình thoi phải vẽ rõ **2 lối ra ĐÚNG và SAI** để không bao giờ bỏ sót nhánh lỗi khi viết code.",
    realFlow: ["**Luồng A (Offline 4G — Trái):** Bấm Dừng → nén `.m4a` + lưu SQLite (`client_uuid`) → Hình thoi `[Có mạng?]` → **SAI:** giữ nguyên nháp chờ mạng | **ĐÚNG:** gửi `POST /upload` → `[Nhận 202?]` → **ĐÚNG:** xóa nháp | **SAI:** đợi Backoff `10s→30s→2p` thử lại.", "**Luồng B (Bảo mật IDOR & Zero Raw Audio — Phải):** Nhận yêu cầu xem bài → `[Từ App hay Web Share?]` → **App:** kiểm JWT (`401`) → kiểm chủ bài qua `subjects.user_id` (**SAI:** đuổi `403/404` | **ĐÚNG:** trả đủ 4 Tab + link loa) | **Web Share:** kiểm `share_token` (**SAI:** `404` | **ĐÚNG:** lọc sạch `audio_url` & `transcript_lines`, chỉ trả Tóm tắt/Mindmap/Câu hỏi)."],
    techChoice: {"pick": "Khóa logic rẽ nhánh ngay bằng Flowchart trước khi code (Luật `Write-Before-Send` + Kiểm IDOR tại tầng `service/repository`)", "skip": "Vừa nghĩ vừa viết `if/else` trực tiếp trong code hoặc chỉ ẩn nút trên giao diện Mobile để chống xem trộm", "why": "Ẩn nút trên UI hacker vẫn gọi thẳng API lấy dữ liệu được; chốt Flowchart giúp khóa kín 100% nhánh lỗi mạng & phân quyền ngay tại Server.", "cost": "Tốn thêm vài phút kiểm chứng đủ 2 nhánh Đúng/Sai trước khi code, đổi lại gần như không dính bug mất file hay lộ bài."},
    svg: `<svg viewBox="0 0 780 218" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Flowchart IF ELSE">
      <defs>
        <marker id="m6_gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#94a3b8"/></marker>
        <marker id="m6_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#22c55e"/></marker>
        <marker id="m6_rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fb7185"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="202" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="24" y="78" width="114" height="40" rx="20" fill="#1e3a5f" stroke="#38bdf8"/><text x="81" y="102" fill="#f8fafc" font-size="10.8" font-weight="700" text-anchor="middle">Bắt đầu (Oval)</text>
      <line x1="138" y1="98" x2="170" y2="98" stroke="#94a3b8" stroke-width="2" marker-end="url(#m6_gray)"/>
      <rect x="174" y="74" width="140" height="48" rx="8" fill="#113326" stroke="#34d399"/><text x="244" y="95" fill="#ecfdf5" font-size="10.8" font-weight="700" text-anchor="middle">Hành động (Process)</text><text x="244" y="111" fill="#6ee7b7" font-size="9.3" text-anchor="middle">Thực hiện 1 bước cụ thể</text>
      <line x1="314" y1="98" x2="346" y2="98" stroke="#94a3b8" stroke-width="2" marker-end="url(#m6_gray)"/>
      <polygon points="422,50 494,98 422,146 350,98" fill="#3b2610" stroke="#fbbf24" stroke-width="2"/><text x="422" y="95" fill="#fde68a" font-size="10.8" font-weight="700" text-anchor="middle">Hình thoi</text><text x="422" y="110" fill="#fef3c7" font-size="9.8" text-anchor="middle">Đúng / Sai?</text>
      <path d="M494 98 L564 98 L564 59 L588 59" stroke="#22c55e" stroke-width="2" fill="none" marker-end="url(#m6_green)"/><text x="528" y="53" fill="#86efac" font-size="10.2" font-weight="700">ĐÚNG</text>
      <rect x="592" y="36" width="160" height="46" rx="8" fill="#14532d" stroke="#22c55e"/><text x="672" y="63" fill="#ecfdf5" font-size="10.8" font-weight="700" text-anchor="middle">Nhánh Thành Công ✅</text>
      <path d="M494 98 L564 98 L564 150 L588 150" stroke="#fb7185" stroke-width="2" fill="none" marker-end="url(#m6_rose)"/><text x="530" y="144" fill="#fda4af" font-size="10.2" font-weight="700">SAI</text>
      <rect x="592" y="126" width="160" height="46" rx="8" fill="#4c0519" stroke="#fb7185"/><text x="672" y="153" fill="#fecdd3" font-size="10.8" font-weight="700" text-anchor="middle">Nhánh Chặn / Thử Lại 🛑</text>
    </svg>`,
    walkthrough: [
      "**Hình bầu dục (Oval):** Đánh dấu điểm bắt đầu / kết thúc 1 luồng xử lý.",
      "**Hình chữ nhật (`Process`):** Làm đúng 1 việc rõ ràng (VD: nén file, giải mã JWT).",
      "**Hình thoi (`Decision`):** Câu hỏi Đúng/Sai — luôn tỏa ra đủ 2 mũi tên: **ĐÚNG (xanh)** đi tiếp, **SAI (đỏ)** chặn lỗi hoặc lưu nháp thử lại!"
    ],
    whenToUse: "Dùng trước khi code các hàm có nhiều nhánh `if / else` dễ sinh bug hoặc lỗ hổng (Đồng bộ Offline, Kiểm tra phân quyền, Giới hạn dung lượng).",
    anatomy: [
      { name: "3 Hình khối tiêu chuẩn (ISO 5807)", desc: "**Oval** = Điểm bắt đầu/kết thúc · **Hình chữ nhật** = 1 hành động xử lý · **Hình thoi** = 1 câu hỏi Đúng/Sai." },
      { name: "Kỷ luật 2 lối ra bắt buộc ở mọi Hình thoi", desc: "Không bao giờ chỉ vẽ nhánh `Đúng` — chính nhánh `Sai` mới là chỗ khóa lỗ hổng bảo mật (`401/403/404`) và cứu dữ liệu khi rớt mạng." }
    ],
    pitfalls: [
      { trap: "Vòng lặp thử lại quay ngược không có thời gian nghỉ", fix: "Mọi nhánh lặp lại bắt buộc ghi rõ giới hạn số lần thử + giãn thời gian (`Exponential Backoff`) để tránh vòng lặp vô hạn đốt pin & treo server." }
    ],
    application: {
      summary: "Ta dùng Flowchart chuẩn vẽ **2 thuật toán rẽ nhánh sống còn nhất ở Tab 09**:",
      mapping: [
        { orig: "Lưu đồ A · Đồng bộ Offline khi mất 4G", ours: "Nén `.m4a` (~15MB) → Hình thoi 1 `[Có Wi-Fi/4G?]` (**Không:** cất tạm vào SQLite `pending_uploads` chờ có sóng tự đẩy bù · **Có:** gửi ngay kèm `client_uuid`) → Hình thoi 2 `[Server trả HTTP 202?]` (**Lỗi mạng/5xx:** giữ nguyên file, giãn `10s → 30s → 2p` thử lại · **202 OK:** mới xóa file tạm / bản nháp SQLite nếu có!)." },
        { orig: "Lưu đồ B · Khiên Bảo Mật Chống IDOR & Zero Raw Audio", ours: "Hình thoi 0 `[Gọi qua cổng API nào?]` tách 2 nhánh song song: **① Nhánh App (`/recordings/{id}`):** Hình thoi `[JWT hợp lệ & đúng chủ môn?]` (Sai → chặn `401/403` diệt IDOR · Đúng → trả đủ 4 Tab + `transcript_lines` + Presigned URL 60p) · **② Nhánh Web công khai (`/share/{token}` · GĐ 2, không cần JWT):** Hình thoi `[Mã share_token có tồn tại?]` (Không → `404` + Nginx Rate Limit · Có → Bộ lọc **Zero Raw Audio** chỉ `SELECT ai_outputs & recording_questions`, cắt sạch 100% cả `audio_url` lẫn `transcript_lines`!)." }
      ],
      adaptations: [
        "**Chuyển thẳng từ Hình thoi → Test phá hoại (`Break-It Test`):** Mỗi nhánh `SAI` màu đỏ trên Tab 09 chính là 1 bài test `pytest` bắt buộc phải viết ở Chặng 3 của Task 03, Task 04, Task 07 và Task 10!"
      ]
    },
    quickCheck: {
      q: "Khi kiểm tra 1 bản vẽ Flowchart trước lúc viết code, lỗi sơ đẳng nhất bạn phải soi ở mọi Hình thoi là gì?",
      a: "Kiểm tra xem **mỗi hình thoi đã có đủ cả 2 lối ra `ĐÚNG` và `SAI` chưa** (và nếu có vòng lặp thử lại thì đã có luật giãn thời gian `Backoff` chưa)!"
    },
    targetTabs: [{ pageId: "p07_flow", label: "Áp dụng ngay tại Tab 09 · Flowchart →" }]
  },
  {
    id: "sd_pipe_dep",
    group: "grp_diagrams",
    primaryTab: "Tab 10",
    primaryPageId: "p05_dflow",
    code: "SƠ ĐỒ 07",
    title: "Cấu Trúc Data Flow Pipeline & Deployment Topology",
    tagline: "Pipeline vẽ dây chuyền biến hình dữ liệu qua từng trạm kèm cổng kiểm chuẩn; Deployment Topology vẽ ranh giới máy thật, Container & Vùng mạng bảo mật (Trust Zones).",
    whyExists: "Một dây chuyền AI/dữ liệu đi qua 4–5 bước rất dễ vỡ giữa chừng hoặc sai khuôn JSON nếu không có cổng kiểm chuẩn; còn khi đem lên server thật mà không vạch rõ **Vùng mạng tin cậy (`Trust Zones`)**, rất dễ lỡ tay mở toang cổng Database (`:5432`) ra Internet cho hacker quét sạch!",
    essenceReal: "Gom gọn 2 sơ đồ kỹ thuật chốt hạ: **(1) Data Flow Pipeline (Tab 10)** vẽ dữ liệu biến đổi tuần tự qua từng trạm kèm cổng kiểm khuôn `Pydantic` & dọn rác `finally`; **(2) Deployment Topology (Tab 11)** vẽ rõ ranh giới máy vật lý, cổng mạng, `Volume` bền đĩa và 3 vùng tin cậy `Trust Zones`.",
    realFlow: ["**Khung 1 — Data Flow (Tab 10):** File `.m4a` tải vào `/tmp` → Trạm 1 VAD cắt im lặng → Trạm 2 PhoWhisper `subprocess` (xả 2GB VRAM) → Trạm 3 Qwen 4-bit dọn chữ → Trạm 4 LLM + `Pydantic` kiểm khuôn (sai → thử lại, đúng → `COMMIT` 4 bảng DB) → khối `finally` luôn xóa sạch `/tmp`.", "**Khung 2 — Deployment (Tab 11):** Điện thoại 4G (Zone 1) chỉ chạm đúng `Nginx :443` trên Cloud VPS (Zone 2) → bên trong mạng Docker Bridge kín khóa sạch 5 container còn lại + gắn 3 Volume SSD → PC GPU nhà (Zone 3) chủ động mở đường hầm 1 chiều `WireGuard UDP :51820` vào VPS kéo việc."],
    techChoice: {"pick": "Hybrid 2 Máy: Cloud VPS 24/7 (~150k/tháng) + PC GPU sẵn có tại nhà qua WireGuard VPN (~0đ phí GPU)", "skip": "Thuê Server GPU đám mây chạy 24/7 (tốn vài triệu/tháng) hoặc chạy cả Web/DB trên PC ở nhà", "why": "VPS giữ API, DB và Cron sống ổn định 24/7 với IP tĩnh; PC nhà chỉ làm Worker chạy AI nền tốn ~0đ và không cần mở cổng modem nhà.", "cost": "PC nhà tắt máy thì bài mới sẽ nằm chờ trong Redis Queue trên VPS tới khi bật lại (nhờ AOF không mất bài)."},
    svg: `<svg viewBox="0 0 780 232" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Data Flow Pipeline và Deployment Topology">
      <defs>
        <marker id="m7_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
        <marker id="m7_purp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#a855f7"/></marker>
        <marker id="m7_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#22c55e"/></marker>
        <marker id="m7_gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fbbf24"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="216" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="26" y="31" fill="#7dd3fc" font-size="11" font-weight="700">1. DATA FLOW PIPELINE (ĐẦU VÀO → CÁC TRẠM BIẾN ĐỔI → KIỂM CHUẨN → ĐÍCH LƯU)</text>
      <rect x="24" y="42" width="114" height="40" rx="8" fill="#1e293b" stroke="#64748b"/><text x="81" y="66" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="middle">Đầu vào (Input)</text>
      <line x1="138" y1="62" x2="162" y2="62" stroke="#38bdf8" stroke-width="2" marker-end="url(#m7_cyan)"/>
      <rect x="166" y="42" width="132" height="40" rx="8" fill="#27183d" stroke="#a855f7"/><text x="232" y="66" fill="#f3e8ff" font-size="10.5" font-weight="700" text-anchor="middle">Trạm 1 → Trạm N</text>
      <line x1="298" y1="62" x2="322" y2="62" stroke="#a855f7" stroke-width="2" marker-end="url(#m7_purp)"/>
      <rect x="326" y="42" width="138" height="40" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="395" y="66" fill="#fef3c7" font-size="10.5" font-weight="700" text-anchor="middle">Kiểm khuôn (KCS)</text>
      <line x1="464" y1="62" x2="488" y2="62" stroke="#22c55e" stroke-width="2" marker-end="url(#m7_green)"/>
      <rect x="492" y="42" width="118" height="40" rx="8" fill="#113326" stroke="#22c55e"/><text x="551" y="66" fill="#d1fae5" font-size="10.5" font-weight="700" text-anchor="middle">Kho đích (DB)</text>
      <rect x="624" y="42" width="130" height="40" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-dasharray="4 3"/><text x="689" y="66" fill="#bae6fd" font-size="10" font-weight="700" text-anchor="middle">finally: Dọn rác</text>

      <line x1="24" y1="100" x2="756" y2="100" stroke="#334155" stroke-dasharray="4 4"/>
      <text x="26" y="122" fill="#fcd34d" font-size="11" font-weight="700">2. DEPLOYMENT TOPOLOGY (3 VÙNG MẠNG TIN CẬY — TRUST ZONES)</text>
      <rect x="24" y="136" width="154" height="66" rx="8" fill="#4c0519" stroke="#fb7185" stroke-dasharray="4 3"/><text x="101" y="160" fill="#fecdd3" font-size="10.8" font-weight="700" text-anchor="middle">Vùng 1 · Internet</text><text x="101" y="180" fill="#fda4af" font-size="9.3" text-anchor="middle">Không tin cậy (:443)</text>
      <line x1="178" y1="169" x2="210" y2="169" stroke="#fbbf24" stroke-width="2.2" marker-end="url(#m7_gold)"/>
      <rect x="214" y="136" width="292" height="66" rx="8" fill="#113326" stroke="#34d399"/><text x="360" y="160" fill="#d1fae5" font-size="10.8" font-weight="700" text-anchor="middle">Vùng 2 · Máy chủ Cloud (Mạng Kín)</text><text x="360" y="180" fill="#6ee7b7" font-size="9.2" text-anchor="middle">Chỉ Proxy mở :443 · DB/Queue khóa + Volume</text>
      <line x1="564" y1="169" x2="510" y2="169" stroke="#a855f7" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#m7_purp)"/><text x="537" y="159" fill="#d8b4fe" font-size="9.3" font-weight="700" text-anchor="middle">VPN 1 chiều</text>
      <rect x="566" y="136" width="188" height="66" rx="8" fill="#1e1b38" stroke="#818cf8"/><text x="660" y="160" fill="#e0e7ff" font-size="10.8" font-weight="700" text-anchor="middle">Vùng 3 · Máy xử lý riêng</text><text x="660" y="180" fill="#c7d2fe" font-size="9.2" text-anchor="middle">Chủ động nối hầm VPN lên</text>
    </svg>`,
    walkthrough: [
      "**Lưu ý cấu trúc 2 khung:** Bài này tóm gọn 2 sơ đồ kỹ thuật cuối — **Khung 1 (Nửa trên · Pipeline)** dùng cho **Tab 10**, còn **Khung 2 (Nửa dưới · Deployment)** dùng cho **Tab 11**.",
      "**Nửa trên (Pipeline · Tab 10):** Dữ liệu thô chảy qua từng Trạm biến hình → bắt buộc qua **Cổng kiểm khuôn (`KCS`)** trước khi lưu vào Kho đích → dù lỗi hay xong đều chạy `finally` dọn rác tạm!",
      "**Nửa dưới (Deployment · Tab 11):** Chia rõ 3 hàng rào bảo mật (`Trust Zones`): Internet chỉ chạm được duy nhất cổng `:443`, toàn bộ DB/Queue đóng kín bên trong; mũi tên tím **`VPN 1 chiều`** từ Vùng 3 gọi lên Vùng 2 nên không cần mở cổng mạng nhà!"
    ],
    whenToUse: "Dùng **Pipeline** cho dây chuyền biến đổi dữ liệu/AI nhiều trạm, và **Deployment Topology** để chốt máy chủ vật lý, cổng mạng, ổ đĩa bền (`Volume`) & vùng bảo mật trước khi triển khai thật.",
    anatomy: [
      { name: "Data Flow Pipeline", desc: "Làm rõ **đầu vào → biến đổi gì ở từng trạm → ngân sách RAM/VRAM → cổng kiểm khuôn (`Schema Validator`) → đích lưu (`Sink`) + dọn rác (`finally`)**." },
      { name: "Vùng Tin Cậy (`Trust Zones`) trên Deployment", desc: "Phân tách rạch ròi mạng công khai (Internet) với mạng nội bộ kín (Docker Internal Network) + chỉ rõ mọi kho dữ liệu phải gắn **Persistent Volume**." }
    ],
    pitfalls: [
      { trap: "Vẽ Deployment quên gắn ổ đĩa bền vững (`Volume`)", fix: "Container Docker có thể bị xóa/tạo lại bất kỳ lúc nào — mọi DB/Storage container bắt buộc gắn Volume ra ngoài đĩa thật của máy chủ." }
    ],
    application: {
      summary: "Một cấu trúc vẽ chuẩn nhưng phục vụ trọn **2 Tab cuối kỹ thuật (Tab 10 & Tab 11)** của App Ghi Âm AI:",
      mapping: [
        { orig: "Data Flow Pipeline (Tab 10)", ours: "File `.m4a` → **Trạm 1** Silero VAD (Offset Map) → **Trạm 2** PhoWhisper `subprocess` → **Trạm 3** Qwen2.5-7B 4-bit dọn từ đệm & sửa thuật ngữ → **Trạm 4** LLM V5 + **Pydantic Validator** → `COMMIT` 4 bảng Postgres + `finally` xóa `/tmp`." },
        { orig: "Deployment Trust Zones (Tab 11)", ours: "**Zone 1:** Điện thoại 4G → **Zone 2:** Cloud VPS 24/7 chạy Docker kín (`Nginx :443` là cửa duy nhất; `Postgres`, `Redis`, `MinIO` khóa nội bộ + 3 Volume `pg_data`, `redis_data`, `minio_data`) → **Zone 3:** PC GPU nhà chủ động mở đường hầm **WireGuard VPN (`UDP :51820`)** vượt rào CGNAT!" }
      ],
      adaptations: [
        "**Tối ưu chi phí 0 đồng GPU:** Thay vì thuê server GPU đám mây tốn hàng triệu đồng mỗi tháng, ta ghép mô hình **Hybrid Cloud + Home PC GPU qua WireGuard VPN** vẫn giữ an toàn như mạng nội bộ công ty."
      ]
    },
    quickCheck: {
      q: "Tại sao trong Deployment Topology, container PostgreSQL/MinIO bắt buộc phải gắn ổ đĩa ngoài (`Volume`)?",
      a: "Vì bản chất **Container là tạm thời** (xóa/nâng cấp container là mất sạch bên trong) — gắn **`Volume`** tách dữ liệu ra ổ cứng thật của máy chủ để nâng cấp code thoải mái mà dữ liệu sống mãi!"
    },
    targetTabs: [
      { pageId: "p05_dflow", label: "Áp dụng Pipeline tại Tab 10 →" },
      { pageId: "p08_deploy", label: "Áp dụng Topology tại Tab 11 →" }
    ]
  },

  // ==========================================================================
  // PHẦN B · 10 CẤU TRÚC KỸ THUẬT LÕI (100% KIẾN TRÚC GỐC → ÁP DỤNG DỰ ÁN)
  // ==========================================================================
  {
    id: "tech_proxy_rt",
    group: "grp_tech",
    primaryTab: "Tab 02",
    primaryPageId: "p01_arch",
    code: "CẤU TRÚC 01",
    title: "Vùng 1 (C4 Edge): Client (Ô 1–2) & Cổng Biên Reverse Proxy (Ô 3)",
    tagline: "Kiến trúc chuẩn của Vùng 1 (Client & Cửa Biên): nhiều loại máy khách ngoài Internet cùng đi qua 1 Cổng gác duy nhất (mở khóa TLS, chặn spam Rate Limit, kiểm cỡ file) trước khi chạm vào Backend nội bộ.",
    whyExists: "Một hệ thống thường có nhiều loại Client ngoài Internet (App di động, Web trình duyệt, Webhook đối tác). Nếu để chúng gọi thẳng vào cổng Backend (`:8000`), mọi mật khẩu qua Wi-Fi công cộng sẽ bị đọc trộm (thiếu HTTPS), 1 tool spam 10.000 request/giây sẽ đánh sập server ngay lập tức (thiếu Rate Limiter), và gửi file 500MB sẽ làm tràn RAM! **Đặt 1 Reverse Proxy chắn ngay ranh giới Internet ↔ VPS** giải quyết gọn cả 3 nỗi đau đó.",
    essenceReal: "Là **phần mềm chạy độc lập (`Nginx` viết bằng C, ~10MB RAM)** chạy trong 1 container riêng trên VPS, ngồi nghe cổng `:443` đứng đại diện cho phía Server để ẩn kín Backend bên trong. Ruột file `nginx.conf` gồm đúng 3 mảnh: cửa nghe SSL, luật lọc (`429/413`), và bảng chuyển tiếp `proxy_pass`.",
    realFlow: ["**Bước 1 (Ngoài Internet):** Điện thoại (Ô 1) đóng gói `JWT + file .m4a (15MB)` mã hóa **HTTPS** bắn vào IP VPS cổng `:443` *(tương tự với Web SPA Ô 2 hoặc MoMo Webhook)*. ", "**Bước 2 (Nginx mở khóa TLS):** Nginx trực sẵn ở `:443` dùng chứng chỉ SSL giải mã gói HTTPS thành **HTTP chữ rõ** *(vì từ đây vào FastAPI là mạng Docker kín)*.", "**Bước 3 (Nginx tự lọc — Rẽ nhánh chặn ngay tại cửa):** IP spam vượt ngưỡng `limit_req_zone` → **Nginx tự đuổi thẳng `HTTP 429`**; file `>100MB` → **Nginx tự đuổi thẳng `HTTP 413`** *(FastAPI hoàn toàn không bị đụng tới!)*. ", "**Bước 4 (Chuyển tiếp `proxy_pass`):** Gói sạch khớp `/api/` → Nginx mở kết nối HTTP nội bộ tới **`http://ghiam_backend:8000`** (kẹp `X-Real-IP`) bơm vào FastAPI.", "**Bước 5 (Chiều trả ngược ra):** FastAPI xử lý trả `HTTP 202` về Nginx → Nginx mã hóa lại thành **HTTPS** gửi ngược về đúng điện thoại!"],
    techChoice: {"pick": "Nginx 1.27 (`Alpine`) làm Reverse Proxy ở cửa biên VPS (`HTTPS :443`, `limit_req_zone`, `100M`) → proxy vào `FastAPI :8000`", "skip": "Mở thẳng cổng `FastAPI/Uvicorn :8000` ra Internet hoặc dùng API Gateway nặng (Kong/Traefik phức tạp)", "why": "Nginx viết bằng C cực nhẹ (~10MB RAM), sinh ra chuyên chịu tải mạng, giải mã SSL & chặn spam; tách riêng giúp Python FastAPI bên trong chỉ lo chạy mượt code nghiệp vụ.", "cost": "Dev cục bộ (Task 01–11) gọi thẳng `:8000` cho lẹ; tới Task 12 triển khai VPS mới cần cấu hình file `nginx.conf` & chứng chỉ Let's Encrypt."},
    analogy: "Giống sân bay quốc tế: hành khách đi xe máy hay taxi tới (App Mobile / Web SPA ngoài đường) ĐỀU phải đi qua đúng **1 cổng an ninh duy nhất (Reverse Proxy)** — soi hộ chiếu có tem chống giả (`TLS`), giới hạn lượt khách mỗi phút (`Rate Limit`), cân hành lý quá khổ (`Max Body Size`) rồi mới cho vào phòng chờ máy bay (`Backend`).",
    svg: `<svg viewBox="0 0 780 264" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Client App Web và Cổng biên Reverse Proxy TLS Rate Limiter">
      <defs>
        <marker id="m8_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
        <marker id="m8_ind" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#818cf8"/></marker>
        <marker id="m8_gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fbbf24"/></marker>
        <marker id="m8_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#34d399"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="248" rx="12" fill="#0b1220" stroke="#334155"/>

      <rect x="18" y="20" width="144" height="174" rx="9" fill="#111827" stroke="#475569" stroke-dasharray="4 3"/>
      <text x="90" y="36" fill="#94a3b8" font-size="9.2" font-weight="700" text-anchor="middle">CLIENT NGOÀI INTERNET</text>
      <rect x="26" y="45" width="128" height="52" rx="7" fill="#0c2d48" stroke="#38bdf8"/><text x="90" y="67" fill="#f8fafc" font-size="10.2" font-weight="700" text-anchor="middle">1. App Mobile</text><text x="90" y="84" fill="#93c5fd" font-size="8.8" text-anchor="middle">Có Login (JWT + File)</text>
      <rect x="26" y="106" width="128" height="52" rx="7" fill="#1e1b38" stroke="#818cf8" stroke-dasharray="4 3"/><text x="90" y="128" fill="#e0e7ff" font-size="10.2" font-weight="700" text-anchor="middle">2. Web SPA</text><text x="90" y="145" fill="#c7d2fe" font-size="8.8" text-anchor="middle">Xem link (Không login)</text>
      <text x="90" y="182" fill="#fcd34d" font-size="8.6" font-weight="700" text-anchor="middle">+ Webhook đối tác (GĐ 4)</text>

      <line x1="176" y1="20" x2="176" y2="196" stroke="#f87171" stroke-width="1.6" stroke-dasharray="5 3"/>
      <text x="176" y="210" fill="#fca5a5" font-size="8.5" font-weight="700" text-anchor="middle">Tường lửa :443</text>

      <path d="M 154 71 L 194 71 L 194 96 L 210 96" fill="none" stroke="#38bdf8" stroke-width="2" marker-end="url(#m8_cyan)"/>
      <path d="M 154 132 L 194 132 L 194 114 L 210 114" fill="none" stroke="#818cf8" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#m8_ind)"/>

      <rect x="214" y="24" width="388" height="148" rx="10" fill="#1e222a" stroke="#fbbf24" stroke-dasharray="5 3"/>
      <text x="408" y="42" fill="#fde68a" font-size="10.4" font-weight="700" text-anchor="middle">3. CỔNG GÁC TRÊN VPS (REVERSE PROXY / NGINX)</text>
      <rect x="224" y="54" width="114" height="74" rx="7" fill="#3b2610" stroke="#f59e0b"/><text x="281" y="76" fill="#fef3c7" font-size="9.8" font-weight="700" text-anchor="middle">Chốt 1: TLS</text><text x="281" y="94" fill="#fde68a" font-size="8.8" text-anchor="middle">Mở khóa HTTPS</text><text x="281" y="110" fill="#fde68a" font-size="8.8" text-anchor="middle">Chứng chỉ SSL</text>
      <line x1="338" y1="91" x2="352" y2="91" stroke="#fbbf24" stroke-width="2" marker-end="url(#m8_gold)"/>
      <rect x="356" y="54" width="114" height="74" rx="7" fill="#4c0519" stroke="#fb7185"/><text x="413" y="76" fill="#fecdd3" font-size="9.8" font-weight="700" text-anchor="middle">Chốt 2: Spam</text><text x="413" y="94" fill="#fda4af" font-size="8.8" text-anchor="middle">Rate Limiter / IP</text><text x="413" y="110" fill="#fda4af" font-size="8.8" text-anchor="middle">Quá tải → 429</text>
      <line x1="470" y1="91" x2="484" y2="91" stroke="#34d399" stroke-width="2" marker-end="url(#m8_green)"/>
      <rect x="488" y="54" width="104" height="74" rx="7" fill="#113326" stroke="#34d399"/><text x="540" y="76" fill="#d1fae5" font-size="9.8" font-weight="700" text-anchor="middle">Chốt 3: Proxy</text><text x="540" y="94" fill="#6ee7b7" font-size="8.8" text-anchor="middle">Cỡ file ≤ 100MB</text><text x="540" y="110" fill="#6ee7b7" font-size="8.8" text-anchor="middle">Chặn lớn → 413</text>
      <text x="408" y="152" fill="#cbd5e1" font-size="9.2" text-anchor="middle">Mọi luồng Internet đều phải qua đủ 3 chốt này mới được chạm vào mạng kín!</text>

      <line x1="602" y1="88" x2="634" y2="88" stroke="#34d399" stroke-width="2.2" marker-end="url(#m8_green)"/>
      <line x1="634" y1="118" x2="606" y2="118" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#m8_cyan)"/>
      <text x="618" y="136" fill="#7dd3fc" font-size="8.6" font-weight="700" text-anchor="middle">Trả &lt;1s</text>

      <rect x="638" y="46" width="124" height="106" rx="9" fill="#113326" stroke="#22c55e"/><text x="700" y="80" fill="#f8fafc" font-size="10.8" font-weight="700" text-anchor="middle">Máy chủ App</text><text x="700" y="100" fill="#86efac" font-size="9.2" text-anchor="middle">Mạng kín nội bộ</text><text x="700" y="118" fill="#cbd5e1" font-size="8.8" text-anchor="middle">(Upstream :8000)</text>

      <rect x="214" y="186" width="548" height="60" rx="8" fill="#131c2e" stroke="#38bdf8"/>
      <text x="488" y="204" fill="#7dd3fc" font-size="9.5" font-weight="700" text-anchor="middle">💡 PHÂN BIỆT 2 CHIỀU TRẢ KẾT QUẢ</text>
      <text x="488" y="221" fill="#cbd5e1" font-size="9.2" text-anchor="middle">• Việc nhanh (&lt;1s: Login, Xem bài): trả thẳng trên đường HTTP này</text>
      <text x="488" y="237" fill="#cbd5e1" font-size="9.2" text-anchor="middle">• Việc AI lâu (6–8p): trả HTTP 202 → báo qua Push FCM (Cấu Trúc 04 · Tab 06)</text>
    </svg>`,
    walkthrough: [
      "**Cột Trái (`Client ngoài Internet` — khớp Ô 1 & Ô 2 Tab 02):** Dù là **App Mobile** (đã đăng nhập JWT, gửi audio) hay **Web SPA** (mở link công khai không login) — cả hai đều chạy trên thiết bị người dùng ngoài mạng không tin cậy.",
      "**Vạch Đỏ (`Tường lửa VPS :443`):** Ngăn cách tuyệt đối thế giới Internet với máy chủ VPS; mọi kết nối vào server đều bị ép gom qua duy nhất 1 cổng **`HTTPS :443`**.",
      "**Khối Giữa (`Cổng gác Reverse Proxy` — khớp Ô 3 Tab 02):** Chạy liên tiếp 3 chốt: **Chốt 1** giải mã ổ khóa `TLS` → **Chốt 2** chặn spam theo IP bằng **`Rate Limiter` (`HTTP 429`)** → **Chốt 3** kiểm cỡ file (`≤100MB`, vượt trả `HTTP 413`) rồi mới chuyển vào **Máy chủ App (`:8000`)** nằm kín bên trong!",
      "**Mũi tên trả về (`Trả <1s`):** Mọi tác vụ nhanh trả thẳng kết quả qua cùng đường HTTP này. Còn tác vụ AI nặng 6–8 phút thì chỉ trả ngay `HTTP 202` rồi báo kết quả sau bằng **`Push FCM`** (xem tại **Cấu Trúc 04 · Tab 06**!)."
    ],
    anatomy: [
      { name: "1. Hai loại Client ngoài Internet (`App Mobile` vs `Web SPA`) & Ranh giới Cửa Biên", desc: "• **App Mobile (Ô 1):** Chạy trực tiếp trên điện thoại, lưu được file tạm SQLite & giữ thẻ `JWT` trong vùng bảo mật phần cứng, gửi cả JSON lẫn file âm thanh nặng.\n• **Web SPA (Ô 2):** Chạy trên trình duyệt bạn cùng lớp, không cần đăng nhập — chỉ gọi 1 API đọc công khai qua `share_token`.\n• **Quy tắc kiến trúc:** Client chạy ngoài Internet luôn bị coi là **không tin cậy** (ai cũng có thể giả mạo request) → Bắt buộc gom toàn bộ về 1 cửa kiểm duyệt duy nhất là **Reverse Proxy** trên VPS!" },
      { name: "2. Bắt tay tạo ổ khóa (`TLS Handshake` & `TLS Termination`)", desc: "Bước 1: Client chào Server → Bước 2: Server gửi **Chứng chỉ SSL** chứa Khóa công khai → Bước 3: Hai bên thỏa thuận ra **1 Khóa bí mật chung** mã hóa toàn bộ đường truyền. Giải mã ở Cổng gác gọi là **`TLS Termination`** để Backend bên trong chỉ xử lý `HTTP` nội bộ nhẹ CPU." },
      { name: "3. Chặn Spam (`Rate Limiter · HTTP 429`) & Kiểm cỡ file (`HTTP 413`)", desc: "• **`Rate Limiter`:** Đếm số lượt gọi của mỗi địa chỉ IP trong mỗi giây/phút ngay tại cổng Proxy — nếu 1 IP spam vượt ngưỡng (VD: tool dò mật khẩu đăng nhập hoặc xả upload liên tục), Proxy lập tức chặn thẳng bằng **`HTTP 429` (`Too Many Requests`)** trước khi kịp chạm tới Backend.\n• **Giới hạn cỡ file (`Max Body Size`):** Chặn sớm mọi gói gửi lên nặng quá giới hạn (`HTTP 413 · Payload Too Large`) ngay tại cửa biên để chống tràn RAM Backend." }
    ],
    pitfalls: [
      { trap: "Mở thẳng cổng ứng dụng (`:8000`) ra Internet bỏ qua Reverse Proxy", fix: "Mất ổ khóa HTTPS (lộ mật khẩu trên Wi-Fi công cộng), mất Rate Limit và phơi trực tiếp Backend ra ngoài Internet." },
      { trap: "Quên nâng giới hạn dung lượng file (`client_max_body_size`)", fix: "Mặc định Reverse Proxy như Nginx chỉ nhận **1MB** — gửi file ghi âm 15MB sẽ ăn ngay lỗi **`HTTP 413`** (`Payload Too Large`)!" }
    ],
    application: {
      summary: "Ánh xạ khớp **1-đối-1 với toàn bộ 3 Ô ở Vùng 1 (Tab 02 · Architecture)** và cấu hình thực tế tại **Tab 11**:",
      mapping: [
        { orig: "Client 1 · App Di động (Ô 1 Tab 02)", ours: "**App Android (React Native / Expo TS)** gọi qua `[A1] HTTPS :443` kèm thẻ `JWT` & file `.m4a` (~15MB); khi mất mạng lưu tạm vào SQLite." },
        { orig: "Client 2 · Web SPA Trình duyệt (Ô 2 Tab 02 · GĐ 2)", ours: "**Trang Web xem link chia sẻ** gọi qua `[A2] GET /api/v1/share/{share_token}` (không login), chỉ hiện Tóm tắt/Mindmap/Câu hỏi — bị khóa 100% giọng gốc (`Zero Raw Audio`)." },
        { orig: "Cổng Biên Reverse Proxy (Ô 3 Tab 02 · Nginx)", ours: "**Nginx 1.27** trong Docker trên VPS mở duy nhất cổng `HTTPS :443` (SSL miễn phí **Let's Encrypt**), bật `limit_req_zone` chặn spam (`HTTP 429`) và chỉnh `client_max_body_size 100M;` chống dính `HTTP 413`." },
        { orig: "Máy chủ App nội bộ (`Upstream` · Ô 4 Tab 02)", ours: "Chuyển tiếp yêu cầu sạch qua `[A3] HTTP nội bộ` về **`FastAPI (:8000)`** nằm trong mạng kín Docker (tuyệt đối không mở cổng `8000` ra Internet)." }
      ],
      adaptations: [
        "**Khi nào mới bật Nginx?** Trong Dev (Task 01–11) ta chạy thẳng FastAPI cục bộ cho lẹ; tới **Task 12 (Infra Prod)** mới dựng đầy đủ `infra/nginx/` + SSL + Rate Limit lên VPS.",
        "**Tách bạch đường báo kết quả AI (6–8 phút):** Đường HTTPS qua Nginx chỉ lo nhận file trả `HTTP 202` (<1s) và phục vụ API đọc; còn lúc AI làm xong báo rung chuông thì đi theo đường **Push FCM** — xem trọn vẹn tại **Cấu Trúc 04 (Tab 06)**!"
      ]
    },
    quickCheck: {
      q: "Tại sao trong Vùng 1 (Tab 02), cả App Mobile lẫn Web SPA đều không được gọi thẳng vào FastAPI `:8000` mà bắt buộc đi qua Nginx `:443` với `client_max_body_size 100M`?",
      a: "Để **Nginx** đứng làm 1 chốt chặn duy nhất ở ranh giới VPS: mở khóa **`HTTPS/TLS`** chống nghe lén Wi-Fi, chặn spam bằng **`Rate Limiter` (`HTTP 429`)**, và nâng giới hạn từ 1MB mặc định lên **`100M`** để sinh viên nộp file ghi âm 90–180 phút không bị chặn **`HTTP 413`**!"
    },
    targetTabs: [
      { pageId: "p01_arch", label: "Áp dụng tại Tab 02 · Vùng 1 Architecture →" },
      { pageId: "p08_deploy", label: "Cấu hình thật tại Tab 11 · Deployment →" }
    ]
  },
  {
    id: "tech_backend_mod",
    group: "grp_tech",
    primaryTab: "Tab 02",
    primaryPageId: "p01_arch",
    code: "CẤU TRÚC 02",
    title: "Vùng 2 (C4 Core): Mở Ruột Ô 4 Backend (Modular Monolith + 3 Tầng)",
    tagline: "Định vị 3 khối của Vùng 2 (Ô 4 FastAPI · Ô 5 Redis · Ô 6 GPU), rồi mở nắp bụng Ô 4 xem 1 container chia 4 ngăn nghiệp vụ & gọi 1 chiều router → service → repository nối ra các kho thế nào.",
    whyExists: "Trên Tab 02, **Vùng 2 (C4 Core)** đã tách phần AI nặng 6–8 phút sang **Ô 6 (PC GPU)** qua **Ô 5 (Redis)**. Còn toàn bộ API nhanh (`<1s`) & Cron cứu hộ gom vào **Ô 4 (`FastAPI`)**. Nếu trong Ô 4 bạn nhồi hết code vào 1–2 file ('mì tôm'), sửa Đăng nhập dễ làm gãy Ghi âm; ngược lại tách Ô 4 thành 4–5 Microservices riêng cho 1 người code lại tốn RAM VPS, phát sinh lỗi mạng và khó giao dịch ACID. **Modular Monolith + 3 Tầng** là cấu trúc vừa gọn 1 container vừa giữ ranh giới sạch như Microservices!",
    essenceReal: "**Tầm Vùng 2 (C4 Core):** Vùng 2 gồm **3 container** (`Ô 4 FastAPI` · `Ô 5 Redis` · `Ô 6 GPU Worker`) — tách `Ô 6 GPU` ra máy riêng ở nhà vì AI chạy nặng, còn mọi API nhanh (`<1s`) gom chung vào **1 container `Ô 4 FastAPI`**. **Bên trong bụng Ô 4 (`Modular Monolith + 3 Tầng`):** chia code thành **4 ngăn nghiệp vụ khóa cửa riêng** (`auth/`, `subjects/`, `recordings/`, `system/`) đặt trên đế dùng chung `platform/`; trong mỗi ngăn luôn chạy đúng 1 chiều **`router.py → service.py → repository.py`**.",
    realFlow: [
      "**Bước ① (`Ô 3 Nginx → recordings/router.py`):** Nginx bơm `POST /api/v1/recordings/upload` (`HTTP :8000` + `JWT + .m4a`) vào đúng cửa **`recordings/router.py`**. Router dùng `Pydantic` kiểm khuôn dữ liệu — **rẽ nhánh lỗi: sai khuôn đuổi thẳng `HTTP 422`**, chưa đụng xuống dưới.",
      "**Bước ② & ②b (`recordings/service.py` ⇄ `subjects/service.py`):** `recordings/service.py` cần kiểm sinh viên có đúng chủ môn học không (chống xem trộm IDOR) → **gọi chéo hợp lệ (`✅`) sang `subjects/service.py`** *(tuyệt đối cấm chọc thẳng `subjects/repository.py` `❌`)*. **Rẽ nhánh lỗi: không phải chủ trả thẳng `HTTP 403`**.",
      "**Bước ③ (`recordings/repository.py → platform/`):** Đạt mọi luật nghiệp vụ, `recordings/repository.py` chỉ ghi bảng thuộc quyền ngăn mình và gọi xuống tầng đáy **`platform/`** (`storage.py`, `database.py`, `redis.py`) để nói chuyện với các container ngoài.",
      "**Bước ④ (`Ô 4 → Ô 7 MinIO · Ô 8 Postgres · Ô 5 Redis`):** `platform/` nối mạng Docker kín ra 3 container bên ngoài: `PUT .m4a` vào **Ô 7 MinIO (`:9000`)**, `INSERT recordings` vào **Ô 8 Postgres (`:5432`)**, và `LPUSH` phiếu vào **Ô 5 Redis (`:6379`)** *(để **Ô 6 GPU** tự kéo `BRPOP` xử lý nền — xem Cấu Trúc 04 & 09)*.",
      "**Bước ⑤ (Trả ngược ra `Ô 3 Nginx`):** `repository → service → router` trả gọn **`HTTP 202 Accepted` (`<1s`)** ra `Ô 3 Nginx` → điện thoại sinh viên báo 'Đã nhận' ngay lập tức!"
    ],
    techChoice: {"pick": "Vùng 2 tách 3 container (`Ô 4 FastAPI Modular Monolith` + `Ô 5 Redis` + `Ô 6 GPU`), trong đó `Ô 4` chia 4 ngăn MVP × 3 tầng (`router → service → repository`)", "skip": "Nhồi hết API vào 1–2 file 'mì tôm' HOẶC tách `Ô 4` thành 4–5 Microservices riêng cho 1 người code", "why": "Giữ toàn bộ API nhanh (`<5 QPS`) chạy chung 1 container VPS dễ debug, gọi chéo trong RAM không tốn độ trễ mạng, nhưng vẫn khóa ranh giới sạch để sau này cần tách Microservice chỉ việc nhấc nguyên thư mục đi.", "cost": "Phải giữ kỷ luật: mỗi ngăn chỉ chạm bảng DB của mình và gọi chéo bắt buộc đi qua cửa `service.py`."},
    analogy: "Vùng 2 giống xưởng gồm 3 khu tách biệt (Văn phòng `Ô 4` · Quầy phiếu `Ô 5` · Xưởng nặng `Ô 6`), trong đó Văn phòng `Ô 4` chia 4 phòng nghiệp vụ khóa cửa riêng dùng chung tầng hạ tầng `platform/`.",
    svg: `<svg viewBox="0 0 780 416" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vùng 2 C4 Core phóng to ruột Ô 4 FastAPI Modular Monolith 3 tầng và nối sang Ô 3, 5, 6, 7, 8">
      <defs>
        <marker id="m9_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
        <marker id="m9_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#34d399"/></marker>
        <marker id="m9_gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fbbf24"/></marker>
        <marker id="m9_rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fb7185"/></marker>
        <marker id="m9_blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#60a5fa"/></marker>
        <marker id="m9_purp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#a855f7"/></marker>
      </defs>
      <rect x="6" y="6" width="768" height="404" rx="12" fill="#0b1220" stroke="#334155"/>

      <text x="20" y="25" fill="#6ee7b7" font-size="9.6" font-weight="700">📍 ĐỊNH VỊ TRÊN TAB 02: VÙNG 2 (C4 CORE) GỒM 3 Ô — BÀI NÀY MỞ RUỘT Ô 4 (MODULAR MONOLITH)</text>
      <rect x="18" y="36" width="84" height="34" rx="7" fill="#1e293b" stroke="#fbbf24"/>
      <text x="60" y="50" fill="#fde68a" font-size="9.2" font-weight="700" text-anchor="middle">Ô 3 · Nginx</text>
      <text x="60" y="63" fill="#cbd5e1" font-size="7.8" text-anchor="middle">Vùng 1 (:443)</text>
      <line x1="102" y1="53" x2="128" y2="53" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#m9_gold)"/>

      <rect x="132" y="31" width="490" height="44" rx="8" fill="#0f1f1a" stroke="#34d399" stroke-dasharray="4 3"/>
      <rect x="140" y="36" width="174" height="34" rx="7" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
      <text x="227" y="50" fill="#ecfdf5" font-size="9.4" font-weight="700" text-anchor="middle">🔍 Ô 4 · FastAPI Backend</text>
      <text x="227" y="63" fill="#6ee7b7" font-size="8" font-weight="700" text-anchor="middle">Modular Monolith · Mở ruột ↓</text>

      <line x1="314" y1="53" x2="344" y2="53" stroke="#fbbf24" stroke-width="1.6" marker-end="url(#m9_gold)"/>
      <text x="329" y="47" fill="#fcd34d" font-size="7.4" font-weight="700" text-anchor="middle">LPUSH</text>
      <rect x="348" y="36" width="114" height="34" rx="7" fill="#3b2610" stroke="#f59e0b"/>
      <text x="405" y="50" fill="#fef3c7" font-size="9.2" font-weight="700" text-anchor="middle">Ô 5 · Redis 7</text>
      <text x="405" y="63" fill="#fcd34d" font-size="7.8" text-anchor="middle">Cache/Queue (CT 3-4)</text>

      <line x1="462" y1="53" x2="492" y2="53" stroke="#a855f7" stroke-width="1.6" marker-end="url(#m9_purp)"/>
      <text x="477" y="47" fill="#d8b4fe" font-size="7.4" font-weight="700" text-anchor="middle">BRPOP</text>
      <rect x="496" y="36" width="118" height="34" rx="7" fill="#27183d" stroke="#a855f7"/>
      <text x="555" y="50" fill="#f3e8ff" font-size="9.2" font-weight="700" text-anchor="middle">Ô 6 · PC GPU AI</text>
      <text x="555" y="63" fill="#d8b4fe" font-size="7.8" text-anchor="middle">Tách riêng ở nhà (CT 9)</text>

      <line x1="622" y1="53" x2="644" y2="53" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#m9_blue)"/>
      <rect x="648" y="36" width="114" height="34" rx="7" fill="#172554" stroke="#60a5fa"/>
      <text x="705" y="50" fill="#dbeafe" font-size="9.1" font-weight="700" text-anchor="middle">Vùng 3 · Kho lưu</text>
      <text x="705" y="63" fill="#93c5fd" font-size="7.8" text-anchor="middle">Ô 7 MinIO · Ô 8 PG</text>

      <line x1="140" y1="70" x2="126" y2="96" stroke="#34d399" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.75"/>
      <line x1="314" y1="70" x2="594" y2="96" stroke="#34d399" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.75"/>

      <rect x="14" y="152" width="76" height="68" rx="8" fill="#1e293b" stroke="#fbbf24"/>
      <text x="52" y="173" fill="#fde68a" font-size="9.2" font-weight="700" text-anchor="middle">Ô 3 · Nginx</text>
      <text x="52" y="189" fill="#e2e8f0" font-size="8.2" text-anchor="middle">HTTP :8000</text>
      <text x="52" y="204" fill="#94a3b8" font-size="7.8" text-anchor="middle">JWT + .m4a</text>

      <rect x="126" y="96" width="468" height="282" rx="10" fill="#0f172a" stroke="#34d399" stroke-width="1.8"/>
      <text x="138" y="114" fill="#6ee7b7" font-size="9.5" font-weight="700">🔍 RUỘT Ô 4 · FASTAPI MODULAR MONOLITH (1 CONTAINER CHUNG · 4 NGĂN ĐỘC LẬP)</text>

      <line x1="90" y1="170" x2="142" y2="170" stroke="#38bdf8" stroke-width="2" marker-end="url(#m9_cyan)"/>
      <text x="108" y="162" fill="#7dd3fc" font-size="8.2" font-weight="700" text-anchor="middle">① POST</text>
      <line x1="142" y1="202" x2="92" y2="202" stroke="#34d399" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#m9_green)"/>
      <text x="108" y="216" fill="#6ee7b7" font-size="8.2" font-weight="700" text-anchor="middle">⑤ 202</text>

      <rect x="136" y="124" width="448" height="110" rx="8" fill="#0d261e" stroke="#22c55e" stroke-width="1.4"/>
      <text x="146" y="140" fill="#86efac" font-size="8.9" font-weight="700">NGĂN recordings/ — Chủ 6 bảng AI Core (Mỗi ngăn đều chia đúng 3 tầng 1 chiều này!)</text>

      <rect x="144" y="148" width="120" height="78" rx="7" fill="#0c2d48" stroke="#38bdf8"/>
      <text x="204" y="164" fill="#f8fafc" font-size="9.6" font-weight="700" text-anchor="middle">1. router.py</text>
      <text x="204" y="178" fill="#93c5fd" font-size="8.2" text-anchor="middle">Nhận HTTP · JWT</text>
      <text x="204" y="191" fill="#93c5fd" font-size="8.2" text-anchor="middle">Pydantic kiểm khuôn</text>
      <rect x="150" y="200" width="108" height="19" rx="4" fill="#4c0519" stroke="#fb7185"/>
      <text x="204" y="213" fill="#fecdd3" font-size="7.9" font-weight="700" text-anchor="middle">❌ Sai khuôn → 422</text>

      <line x1="264" y1="184" x2="294" y2="184" stroke="#38bdf8" stroke-width="2" marker-end="url(#m9_cyan)"/>
      <text x="279" y="176" fill="#7dd3fc" font-size="8.8" font-weight="700" text-anchor="middle">②</text>

      <rect x="296" y="148" width="128" height="78" rx="7" fill="#113326" stroke="#34d399"/>
      <text x="360" y="164" fill="#f8fafc" font-size="9.6" font-weight="700" text-anchor="middle">2. service.py</text>
      <text x="360" y="178" fill="#6ee7b7" font-size="8.2" text-anchor="middle">Luật nghiệp vụ</text>
      <text x="360" y="191" fill="#6ee7b7" font-size="8.2" text-anchor="middle">Chống xem trộm IDOR</text>
      <rect x="302" y="200" width="116" height="19" rx="4" fill="#4c0519" stroke="#fb7185"/>
      <text x="360" y="213" fill="#fecdd3" font-size="7.9" font-weight="700" text-anchor="middle">❌ Sai chủ môn → 403</text>

      <line x1="424" y1="184" x2="454" y2="184" stroke="#34d399" stroke-width="2" marker-end="url(#m9_green)"/>
      <text x="439" y="176" fill="#6ee7b7" font-size="8.8" font-weight="700" text-anchor="middle">③</text>

      <rect x="456" y="148" width="120" height="78" rx="7" fill="#172554" stroke="#60a5fa"/>
      <text x="516" y="164" fill="#f8fafc" font-size="9.6" font-weight="700" text-anchor="middle">3. repository.py</text>
      <text x="516" y="178" fill="#bfdbfe" font-size="8.2" text-anchor="middle">Chỉ ghi 6 bảng</text>
      <text x="516" y="191" fill="#bfdbfe" font-size="8.2" text-anchor="middle">của recordings/</text>
      <rect x="462" y="200" width="108" height="19" rx="4" fill="#0f172a" stroke="#60a5fa"/>
      <text x="516" y="213" fill="#93c5fd" font-size="7.9" font-weight="700" text-anchor="middle">🔒 Bảng của mình</text>

      <rect x="136" y="264" width="98" height="56" rx="7" fill="#27183d" stroke="#a855f7"/>
      <text x="185" y="282" fill="#f3e8ff" font-size="9" font-weight="700" text-anchor="middle">NGĂN auth/</text>
      <text x="185" y="296" fill="#d8b4fe" font-size="8" text-anchor="middle">users · devices</text>
      <text x="185" y="310" fill="#94a3b8" font-size="7.6" text-anchor="middle">(cũng 3 tầng)</text>

      <rect x="244" y="264" width="232" height="56" rx="7" fill="#102a43" stroke="#0ea5e9"/>
      <rect x="252" y="272" width="102" height="26" rx="5" fill="#113326" stroke="#34d399"/>
      <text x="303" y="288" fill="#ecfdf5" font-size="8.4" font-weight="700" text-anchor="middle">service.py ✅</text>
      <rect x="366" y="272" width="102" height="26" rx="5" fill="#3b0d1b" stroke="#fb7185" stroke-dasharray="3 2"/>
      <text x="417" y="288" fill="#fecdd3" font-size="8.4" font-weight="700" text-anchor="middle">repository.py 🔒</text>
      <text x="360" y="312" fill="#7dd3fc" font-size="8.3" font-weight="700" text-anchor="middle">NGĂN subjects/ (Chủ bảng subjects)</text>

      <rect x="486" y="264" width="98" height="56" rx="7" fill="#3b2610" stroke="#f59e0b"/>
      <text x="535" y="282" fill="#fef3c7" font-size="9" font-weight="700" text-anchor="middle">NGĂN system/</text>
      <text x="535" y="296" fill="#fcd34d" font-size="8" text-anchor="middle">/health · Cron 5p</text>
      <text x="535" y="310" fill="#94a3b8" font-size="7.6" text-anchor="middle">(cứu kẹt &gt;15p)</text>

      <line x1="322" y1="226" x2="322" y2="270" stroke="#34d399" stroke-width="2" marker-end="url(#m9_green)"/>
      <rect x="184" y="240" width="130" height="17" rx="4" fill="#064e3b" stroke="#34d399"/>
      <text x="249" y="251" fill="#ecfdf5" font-size="8" font-weight="700" text-anchor="middle">②b ✅ Gọi service.py</text>

      <line x1="404" y1="226" x2="404" y2="270" stroke="#fb7185" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#m9_rose)"/>
      <rect x="412" y="240" width="136" height="17" rx="4" fill="#4c0519" stroke="#fb7185"/>
      <text x="480" y="251" fill="#fecdd3" font-size="8" font-weight="700" text-anchor="middle">❌ Cấm chọc repo.py!</text>

      <rect x="136" y="332" width="448" height="36" rx="7" fill="#1e293b" stroke="#64748b"/>
      <text x="360" y="347" fill="#e2e8f0" font-size="8.9" font-weight="700" text-anchor="middle">Tầng Đáy Dùng Chung — platform/ (Cả 4 ngăn gọi xuống đây để nối ra kho)</text>
      <text x="360" y="361" fill="#94a3b8" font-size="8" text-anchor="middle">storage.py (MinIO) · database.py (Postgres) · redis.py (Redis) · security.py (JWT)</text>

      <path d="M 576 184 L 610 184 M 584 350 L 610 350 M 610 166 L 610 350" fill="none" stroke="#60a5fa" stroke-width="1.8"/>
      <line x1="610" y1="166" x2="624" y2="166" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#m9_cyan)"/>
      <line x1="610" y1="238" x2="624" y2="238" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#m9_blue)"/>
      <line x1="610" y1="318" x2="624" y2="318" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#m9_gold)"/>
      <rect x="600" y="196" width="20" height="18" rx="4" fill="#0f172a" stroke="#60a5fa"/>
      <text x="610" y="208" fill="#93c5fd" font-size="8.8" font-weight="700" text-anchor="middle">④</text>

      <rect x="626" y="138" width="136" height="56" rx="8" fill="#0f2940" stroke="#38bdf8"/>
      <text x="694" y="156" fill="#e0f2fe" font-size="9.3" font-weight="700" text-anchor="middle">Ô 7 · MinIO (:9000)</text>
      <text x="694" y="171" fill="#7dd3fc" font-size="8.2" text-anchor="middle">PUT file .m4a</text>
      <text x="694" y="185" fill="#94a3b8" font-size="7.8" text-anchor="middle">(Vùng 3 · Object S3)</text>

      <rect x="626" y="210" width="136" height="56" rx="8" fill="#172554" stroke="#60a5fa"/>
      <text x="694" y="228" fill="#dbeafe" font-size="9.3" font-weight="700" text-anchor="middle">Ô 8 · Postgres (:5432)</text>
      <text x="694" y="243" fill="#93c5fd" font-size="8.2" text-anchor="middle">INSERT recordings</text>
      <text x="694" y="257" fill="#94a3b8" font-size="7.8" text-anchor="middle">(Vùng 3 · 19 Bảng)</text>

      <rect x="626" y="282" width="136" height="72" rx="8" fill="#3b2610" stroke="#f59e0b"/>
      <text x="694" y="300" fill="#fef3c7" font-size="9.3" font-weight="700" text-anchor="middle">Ô 5 · Redis (:6379)</text>
      <text x="694" y="315" fill="#fcd34d" font-size="8.2" text-anchor="middle">LPUSH phiếu việc</text>
      <text x="694" y="330" fill="#d8b4fe" font-size="8.1" font-weight="700" text-anchor="middle">→ Ô 6 GPU rút BRPOP</text>
      <text x="694" y="344" fill="#94a3b8" font-size="7.6" text-anchor="middle">(Vùng 2 · CT 03 &amp; 04)</text>

      <rect x="16" y="384" width="746" height="20" rx="5" fill="#111827" stroke="#334155"/>
      <text x="389" y="397" fill="#bae6fd" font-size="8.5" font-weight="700" text-anchor="middle">① Nginx → router (sai→422) → ② service (②b gọi service ngăn khác / sai→403) → ③ repo + platform/ → ④ Ô 5, 7, 8 → ⑤ Trả 202!</text>
    </svg>`,
    walkthrough: [
      "**Thanh định vị trên cùng:** Vùng 2 (C4 Core) của Tab 02 có 3 container (`Ô 4 FastAPI` · `Ô 5 Redis` · `Ô 6 GPU`); bài này phóng to mở bụng **Ô 4 (Modular Monolith)**.",
      "**Bên trong Ô 4 (`NGĂN recordings/`):** Request từ **Ô 3 Nginx (`①`)** đi đúng 1 chiều `router.py` (sai→`422`) → `service.py` (`②b` gọi chéo `subjects/service.py ✅`, cấm chọc `subjects/repository.py ❌`; sai→`403`) → `repository.py` (`③`).",
      "**Đáy `platform/` → 3 container ngoài (`④`):** Mọi ngăn gọi qua tầng đáy `platform/` để đẩy ra **Ô 7 MinIO**, **Ô 8 Postgres**, và **Ô 5 Redis** (để **Ô 6 GPU** rút `BRPOP`), rồi trả ngược **`⑤ HTTP 202`** về Nginx!"
    ],
    anatomy: [
      { name: "1. Vì sao Vùng 2 (C4 Core) tách 3 container (`Ô 4 · Ô 5 · Ô 6`), còn riêng `Ô 4` lại gom làm `Modular Monolith`?", desc: "• **Tách `Ô 6 GPU Worker` ra máy riêng (qua `Ô 5 Redis`):** AI chạy 6–8 phút và ăn tới **8GB VRAM** — không thể nhét chung vào VPS web được.\n• **Gom 4 nghiệp vụ API nhanh vào 1 container `Ô 4 FastAPI`:** Đăng nhập (`auth/`), Môn học (`subjects/`), Ghi âm (`recordings/`), Cron cứu hộ (`system/`) đều nhẹ (`<1s`) và dùng chung Postgres. Gom thành 1 `Modular Monolith` giúp gọi nhau ngay trong RAM (0ms mạng), deploy 1 container gọn nhẹ nhưng ranh giới code vẫn sạch như Microservices!" },
      { name: "2. Ba (3) luật vàng chia ngăn của `Modular Monolith` (nhìn trên hình)", desc: "① **Mỗi bảng DB chỉ 1 ngăn làm chủ:** `recordings/repository.py` chỉ chạm 6 bảng AI Core, tuyệt đối không tự viết SQL vào bảng `subjects` hay `users`.\n② **Gọi chéo chỉ qua cửa `service.py` (`②b ✅`), cấm chọc `repository.py` ngăn khác (`❌`):** Nhờ đó đổi cấu trúc bảng bên `subjects/` không làm gãy code bên `recordings/`.\n③ **Tầng đáy dùng chung (`platform/`):** Gom kết nối Postgres, MinIO, Redis, JWT về đúng 1 chỗ nằm dưới đáy cả 4 ngăn." },
      { name: "3. Bên trong mỗi ngăn chia 3 tầng 1 chiều (`router → service → repository`)", desc: "• **`1. router.py`:** Nhận HTTP từ `Ô 3 Nginx`, giải mã `JWT` và kiểm khuôn `Pydantic` (sai trả `422`).\n• **`2. service.py`:** Nơi duy nhất chứa luật nghiệp vụ, kiểm chủ sở hữu chống IDOR (sai trả `403`) và gọi chéo sang `service.py` ngăn khác.\n• **`3. repository.py`:** Chỉ làm 1 việc là chạy SQL trên bảng của ngăn mình thông qua `platform/database.py`." }
    ],
    pitfalls: [
      { trap: "Viết thẳng SQL hoặc gọi chéo `subjects/repository.py` ngay trong `recordings/router.py`", fix: "Phá vỡ ranh giới Modular Monolith thành 'code mì tôm' — sau này đổi cột trong bảng `subjects` sẽ gãy dây chuyền khắp dự án!" },
      { trap: "Tách `Ô 4 FastAPI` thành 4–5 Microservices riêng ngay từ MVP khi chỉ có 1 người code", fix: "Đội 1 người tách Microservices sớm sẽ tốn gấp 4 lần RAM VPS và ngập lỗi mạng. Giữ **Modular Monolith** trong `Ô 4`, chỉ tách riêng **Ô 6 GPU Worker** vì khác hẳn phần cứng!" }
    ],
    application: {
      summary: "Ánh xạ 1-1 từ **Vùng 2 (C4 Core)** xuống cây thư mục thật `backend/app/` của **App Ghi Âm AI (Tab 02 & Task 01–04, 07–08)**:",
      mapping: [
        { orig: "3 Khối Vùng 2 (C4 Core)", ours: "**Ô 4 `ghiam_backend`** (`Modular Monolith` VPS) · **Ô 5 `ghiam_redis`** (Cache + Queue, học tiếp ở CT 03 & 04) · **Ô 6 `GPU Worker`** (PC RTX ở nhà, học ở CT 09)." },
        { orig: "4 Ngăn nghiệp vụ trong Ô 4", ours: "`auth/` (`users`, `user_devices`) · `subjects/` (`subjects`, `subject_keywords`) · `recordings/` (6 bảng AI Core) · `system/` (`/health` + `scheduler.py` Cron 5p)." },
        { orig: "Gọi chéo qua `service.py` (`②b ✅`)", ours: "Khi `recordings/service.py` (Task 04) kiểm tra sinh viên có đúng chủ môn không, nó **cấm query thẳng bảng `subjects`** mà gọi `subjects.service.verify_subject_owner()`!" },
        { orig: "Tầng đáy `platform/` → Ô 5, 7, 8", ours: "`backend/app/platform/`: `storage.py` (nối Ô 7 MinIO), `database.py` (nối Ô 8 Postgres), `redis.py` (nối Ô 5 Redis), `security.py` (JWT/Argon2id)." }
      ],
      adaptations: [
        "**Chừa khe GĐ 2–4:** Sau MVP chỉ việc thêm 3 ngăn ngang hàng `slides/`, `exams/`, `billing/` nằm ngay cạnh 4 ngăn cũ trên cùng tầng đáy `platform/` — không phải đập đi xây lại!"
      ]
    },
    quickCheck: {
      q: "Trên Tab 02 Vùng 2, vì sao ta tách **`Ô 6 GPU Worker`** ra container/máy riêng nhưng lại gom 4 nghiệp vụ API vào chung **1 `Ô 4 Modular Monolith`** — và khi `recordings/` muốn kiểm chủ môn học trong bảng `subjects`, nó phải gọi vào file nào?",
      a: "**(1)** Tách `Ô 6 GPU` vì AI chạy 6–8p & cần 8GB VRAM; gom 4 API nhanh (`<1s`) vào `Ô 4 Modular Monolith` để đỡ tốn RAM VPS, gọi nhau trong RAM không độ trễ mạng. **(2)** `recordings/service.py` **cấm query thẳng bảng `subjects`**, mà bắt buộc gọi qua cửa **`subjects/service.py`**!"
    },
    targetTabs: [
      { pageId: "p01_arch", label: "Áp dụng tại Tab 02 · Architecture →" },
      { pageId: "p00_master", label: "Xem cây thư mục ở Tab 12 →" }
    ]
  },
  {
    id: "tech_cache",
    group: "grp_tech",
    primaryTab: "Tab 02",
    primaryPageId: "p01_arch",
    code: "CẤU TRÚC 03",
    title: "Vùng 2 · Ô 5 Cache RAM (Redis Cache-Aside · TTL & Xóa Cache)",
    tagline: "Kiến trúc bộ nhớ đệm ngay cạnh Ô 4 Backend: dùng RAM (Ô 5 Redis ~1ms) gánh tải đọc & giữ phiên đăng nhập thay cho ổ cứng Ô 8 PostgreSQL (~20–50ms), gắn hạn giờ TTL và xóa khóa (DEL) khi DB đổi.",
    whyExists: "Đọc dữ liệu từ ổ cứng Database (`Ô 8 PostgreSQL`) mất ~20–50ms. Nếu 500 bạn cùng lớp cùng mở 1 link bài giảng chia sẻ, hoặc mỗi lần kiểm tra phiên đăng nhập đều chọc xuống ổ cứng, Database sẽ nặng tải vô ích! **Cache trên RAM (`Ô 5 Redis`)** trả kết quả trong **`~1ms`** (nhanh gấp 20–50 lần) và gánh trọn lượt đọc lặp lại.",
    essenceReal: "Nằm ở **Vùng 2 · Ô 5 (`Redis 7` trên RAM `~1ms`)** ngay cạnh `Ô 4 FastAPI` (và tầng phụ `SQLite` `~0ms` ngay trên điện thoại `Ô 1`): là **cơ chế lưu bản sao dữ liệu hay đọc & phiên đăng nhập trên bộ nhớ tốc độ cao** thay vì lần nào cũng chọc xuống ổ cứng `Ô 8 PostgreSQL` (`~20–50ms`), luôn gắn **hạn giờ `TTL`** và **xóa ngay (`DEL`)** khi dữ liệu gốc đổi.",
    realFlow: ["**Luồng 1 — Phiên đăng nhập (MVP Task 02):** Đăng nhập xong FastAPI gọi `SET refresh:{jti} user_id EX 604800` lưu trên Redis (`TTL 7 ngày`). Khi sinh viên bấm **Đăng xuất** → FastAPI gọi ngay **`DEL refresh:{jti}`** → phiên bị hủy tức thì!", "**Luồng 2 — Đọc nhanh `Cache-Aside` (Web Share GĐ 2):** Bạn cùng lớp mở link chia sẻ → FastAPI hỏi `GET share:{token}` trên Redis → **HIT** (có sẵn): trả ngay `~1ms` không chạm Postgres | **MISS** (chưa có): đọc Postgres (`~20ms`) → nạp bản sao lên Redis kèm `TTL 10p` → trả về.", "**Luồng 3 — Chống dữ liệu cũ (`DEL`):** Khi Webhook MoMo chốt gói VIP trong Postgres (`COMMIT`), FastAPI lập tức gọi **`DEL user_vip:{id}`** trên Redis để lần mở App kế tiếp thấy ngay trạng thái VIP mới!"],
    techChoice: {"pick": "Redis 7 (dùng cho `Refresh Token TTL` + `Queue` ở MVP; bật thêm `Cache-Aside` cho Web Share/VIP ở GĐ 2–4)", "skip": "Tạo thêm bảng SQL `refresh_tokens` nặng DB hoặc bật Cache phức tạp cho mọi API ngay từ MVP 100 user", "why": "Giữ sạch đúng 19 bảng SQL, đăng xuất xóa khóa trên RAM trong `~1ms`, và tận dụng chung container Redis đã dựng sẵn ở Task 01 không tốn thêm RAM VPS.", "cost": "Luôn phải nhớ gắn `TTL` chống đầy RAM và gọi `DEL` mỗi khi sửa dữ liệu gốc trong Postgres."},
    analogy: "Giống tủ lạnh mini đặt ngay cạnh bàn học (`RAM Redis`) để sẵn mấy món hay dùng nhất, thay vì mỗi lần cần lại chạy xuống siêu thị tầng trệt (`Ổ cứng Database`).",
    svg: `<svg viewBox="0 0 780 258" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Cache RAM Cache-Aside TTL và Xóa Cache">
      <defs>
        <marker id="m10_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
        <marker id="m10_rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fb7185"/></marker>
        <marker id="m10_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#34d399"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="242" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="30" fill="#fde68a" font-size="10.8" font-weight="700">1. HAI TẦNG LƯU TẠM DÙNG TRONG HỆ THỐNG (NHANH NHẤT → DÙNG CHUNG)</text>
      <rect x="22" y="42" width="352" height="44" rx="7" fill="#0c2d48" stroke="#38bdf8"/><text x="198" y="61" fill="#f8fafc" font-size="10.3" font-weight="700" text-anchor="middle">Tầng 1 · Lưu cục bộ trên Điện thoại (~0ms)</text><text x="198" y="77" fill="#93c5fd" font-size="9" text-anchor="middle">SQLite trên App Android (mở bài gần nhất kể cả mất 4G)</text>
      <rect x="394" y="42" width="362" height="44" rx="7" fill="#3b2610" stroke="#f59e0b"/><text x="575" y="61" fill="#fef3c7" font-size="10.3" font-weight="700" text-anchor="middle">Tầng 2 · Cache RAM dùng chung trên Server (~1ms)</text><text x="575" y="77" fill="#fcd34d" font-size="9" text-anchor="middle">Redis 7 (Lưu Refresh Token TTL · Cache Web Share / VIP)</text>

      <line x1="24" y1="98" x2="756" y2="98" stroke="#334155" stroke-dasharray="4 4"/>
      <text x="24" y="119" fill="#7dd3fc" font-size="10.8" font-weight="700">2. LUỒNG CACHE-ASIDE CHUẨN (TRÚNG CACHE HIT vs TRƯỢT CACHE MISS)</text>
      <rect x="22" y="132" width="132" height="58" rx="8" fill="#113326" stroke="#34d399"/><text x="88" y="156" fill="#f8fafc" font-size="10.8" font-weight="700" text-anchor="middle">Máy chủ App</text><text x="88" y="174" fill="#6ee7b7" font-size="9.2" text-anchor="middle">Cần đọc khóa X</text>
      <line x1="154" y1="158" x2="258" y2="158" stroke="#38bdf8" stroke-width="2" marker-end="url(#m10_cyan)"/><text x="206" y="149" fill="#bae6fd" font-size="9.5" font-weight="700" text-anchor="middle">1. Hỏi RAM trước</text>

      <rect x="262" y="128" width="188" height="66" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="356" y="150" fill="#fef3c7" font-size="10.8" font-weight="700" text-anchor="middle">Bộ nhớ Cache (Redis)</text>
      <text x="356" y="169" fill="#86efac" font-size="9.6" font-weight="700" text-anchor="middle">✅ HIT: Có sẵn → Trả (~1ms)</text>
      <text x="356" y="185" fill="#fda4af" font-size="9.6" font-weight="700" text-anchor="middle">❌ MISS: Chưa có / Hết TTL</text>

      <line x1="450" y1="160" x2="552" y2="160" stroke="#fb7185" stroke-width="2" marker-end="url(#m10_rose)"/><text x="501" y="151" fill="#fda4af" font-size="9.5" font-weight="700" text-anchor="middle">2. Nếu MISS</text>
      <rect x="556" y="132" width="200" height="58" rx="8" fill="#172554" stroke="#60a5fa"/><text x="656" y="156" fill="#f8fafc" font-size="10.8" font-weight="700" text-anchor="middle">CSDL Gốc (PostgreSQL)</text><text x="656" y="174" fill="#93c5fd" font-size="9.2" text-anchor="middle">Đọc từ ổ cứng (~20–50ms)</text>

      <path d="M656 190 L656 222 L356 222 L356 198" stroke="#34d399" stroke-width="2" stroke-dasharray="5 3" fill="none" marker-end="url(#m10_green)"/>
      <rect x="386" y="210" width="254" height="22" rx="5" fill="#0f172a"/><text x="513" y="225" fill="#6ee7b7" font-size="9.5" font-weight="700" text-anchor="middle">3. Nạp ngược lên Redis + gắn hạn giờ TTL</text>
      <text x="24" y="241" fill="#fca5a5" font-size="9.4" font-weight="700">🗑️ Khi DB đổi dữ liệu / Đăng xuất: Gọi ngay DEL xóa khóa trên Redis (Cache Invalidation)!</text>
    </svg>`,
    walkthrough: [
      "**Hàng trên (2 tầng lưu tạm thật):** Máy khách (`SQLite` trên Android ~0ms) giúp mở bài khi rớt mạng; còn trên Server (`Redis` RAM ~1ms) dùng chung cho mọi người dùng.",
      "**Bước 1 (`Hỏi RAM trước`):** Backend luôn hỏi `Redis` trước — nếu **HIT** (có sẵn) thì trả ngay `~1ms` không cần chạm tới ổ cứng `PostgreSQL`!",
      "**Bước 2 → 3 (`MISS → Đọc DB → Nạp + TTL`):** Chỉ khi chưa có mới xuống `PostgreSQL` đọc, rồi lưu bản sao lên `Redis` kèm **hạn giờ `TTL`** để người sau hưởng tốc độ `1ms`.",
      "**Dòng chân khung (`DEL`):** Khi dữ liệu trong DB vừa cập nhật (VD: nâng VIP hoặc Đăng xuất), bắt buộc chủ động xóa (`DEL`) khóa cũ trên Redis để không hiển thị dữ liệu cũ!"
    ],
    anatomy: [
      { name: "1. Vì sao RAM (`Redis ~1ms`) nhanh hơn ổ cứng DB (`20–50ms`)?", desc: "Database (`PostgreSQL`) phải lưu bền xuống ổ cứng SSD và xử lý câu lệnh SQL phức tạp. Còn **`Redis`** giữ dữ liệu dạng `Key → Value` trực tiếp trên **bộ nhớ RAM** nên tra cứu gần như tức thì (`~1ms`)." },
      { name: "2. Luồng `Cache-Aside` (Phổ biến nhất)", desc: "Backend tự hỏi `Redis` trước: **Trúng (`HIT`)** thì trả luôn; **Trượt (`MISS`)** thì xuống `PostgreSQL` lấy rồi nạp ngược bản sao lên `Redis` kèm hạn giờ **`TTL`** để các lượt đọc sau không phải hỏi lại DB." },
      { name: "3. Hạn giờ `TTL` & Xóa Cache (`DEL` / `Cache Invalidation`)", desc: "RAM đắt và dung lượng nhỏ hơn ổ cứng nên **không bao giờ lưu vĩnh viễn**: mọi khóa trên Redis đều phải gắn **`TTL` (Time To Live)** để tự hết hạn. Riêng khi dữ liệu gốc vừa thay đổi (Đăng xuất hủy `Refresh Token`, hoặc Webhook vừa bật VIP), phải gọi ngay **`DEL`** xóa khóa cũ thay vì chờ hết giờ!" }
    ],
    pitfalls: [
      { trap: "Lưu khóa lên Redis nhưng quên đặt hạn giờ `TTL`", fix: "Khóa rác tích tụ mãi không tự xóa sẽ làm **tràn sạch RAM VPS** (và với phiên đăng nhập thì không bao giờ tự hết hạn)." },
      { trap: "Sửa dữ liệu trong Database nhưng quên xóa (`DEL`) bản sao cũ trên Redis", fix: "DB đã đổi nhưng người dùng vẫn thấy thông tin cũ (`Stale Data`)! Luôn gọi **`DEL` xóa khóa Redis** ngay sau khi `UPDATE / COMMIT` thành công." }
    ],
    application: {
      summary: "Cách **App Ghi Âm AI** áp dụng gọn gàng, đúng nhu cầu lên **Khối 5 (`Redis 7 :6379`)** và **Khối 1 (`SQLite`)**:",
      mapping: [
        { orig: "Redis `Key + TTL` ở MVP (Task 02)", ours: "Lưu **`Refresh Token + TTL (7–30 ngày)`** trực tiếp trên Redis (giữ sạch 19 bảng SQL không phải đẻ thêm bảng phiên). Sinh viên bấm Đăng xuất → gọi **`DEL`** là hủy phiên ngay lập tức!" },
        { orig: "`Cache-Aside` + `DEL` ở GĐ 2 & GĐ 4", ours: "Khi bật **Web Share (GĐ 2)** — 1 link bài giảng được cả lớp mở xem → cache JSON 4 Tab trên Redis (`TTL 10p`). Khi mua **VIP (GĐ 4)** → cache trạng thái VIP, hễ Webhook MoMo chốt tiền là **`DEL` khóa cũ ngay**!" },
        { orig: "Lưu cục bộ trên máy khách (`SQLite`)", ours: "App Android lưu nháp ghi âm & danh sách bài gần nhất trong **`expo-sqlite`** để mở app thấy ngay ~0ms kể cả lúc giảng đường mất 4G." }
      ],
      adaptations: [
        "**Không tối ưu sớm ở MVP:** Với 100–2.000 sinh viên ban đầu, `PostgreSQL` đọc 4 Tab mất `<10ms` nên MVP chỉ dùng Redis cho **Hàng đợi Queue + Refresh Token TTL**; lên GĐ 2 đông người xem Web Share mới bật thêm ~15 dòng `Cache-Aside`!"
      ]
    },
    quickCheck: {
      q: "Sinh viên vừa chuyển khoản mua gói VIP xong (`PostgreSQL` đã lên `VIP`), nhưng mở App vẫn thấy báo `Free` — nguyên nhân là gì và xử lý thế nào?",
      a: "Vì bản sao trạng thái cũ vẫn đang nằm trên **Redis Cache** (`Stale Data`). Cách xử lý chuẩn là **`Cache Invalidation`**: ngay sau khi `COMMIT` nâng VIP trong Postgres, Backend phải gọi ngay lệnh **`DEL` xóa khóa cũ trên Redis**!"
    },
    targetTabs: [
      { pageId: "p01_arch", label: "Xem Khối 5 Redis tại Tab 02 →" },
      { pageId: "p02b_db_ext", label: "Xem ứng dụng VIP/Share tại Tab 05 →" }
    ]
  },
  {
    id: "tech_queue",
    group: "grp_tech",
    primaryTab: "Tab 06",
    primaryPageId: "p03a_seq_up",
    code: "CẤU TRÚC 04",
    title: "Cấu Trúc Hàng Đợi Việc (Message Queue · Async Worker & Push FCM)",
    tagline: "Kiến trúc tách việc nhẹ (<1s) khỏi việc nặng (6–8 phút) bằng hàng đợi trung gian Redis — Worker rảnh mới tự kéo việc, làm xong bắn Push Notification (FCM) báo về điện thoại.",
    whyExists: "Nếu người dùng nộp file mà bắt Backend chạy luôn tác vụ AI 8 phút mới trả lời, App sẽ văng lỗi treo mạng (`504 Timeout`) sau 60 giây, và 20 sinh viên nộp cùng lúc sẽ đánh sập server! **Message Queue** tách đôi việc nhẹ (nhận đơn trả `HTTP 202 <1s`) khỏi việc nặng (Worker làm ngầm lần lượt), rồi dùng **`Push Notification (FCM)`** báo ngược khi xong.",
    essenceReal: "Là **hộp hàng đợi trung gian** (`Redis List` bật `AOF` ghi đĩa) đứng ngăn giữa bên nhận đơn nhanh (`FastAPI` trả `HTTP 202 <1s`) và bên chạy tác vụ nặng (`PC GPU Worker` chạy AI 6–8 phút), kết hợp **`Push Notification (FCM)`** đánh thức điện thoại báo kết quả khi làm xong.",
    realFlow: ["**Bước 1 (Đẩy phiếu — FastAPI):** Lưu `.m4a` vào MinIO + ghi DB `uploading` → chạy `LPUSH queue:ai {recording_id}` thả tờ phiếu vài trăm byte vào Redis + đổi DB `queued` → trả ngay **`HTTP 202`** (<1s) cho điện thoại.", "**Bước 2 (Tự kéo — PC GPU Worker):** Máy GPU rảnh gọi `BRPOP queue:ai 0` rút đúng **1 phiếu** (không bao giờ kéo 2 bài cùng lúc gây tràn 8GB VRAM) → đổi DB `processing` → chạy 4 Trạm AI.", "**Bước 3 (Nhánh Xong vs Nhánh Kẹt):** Làm xong lưu ACID 4 bảng DB (`done`) → Worker gọi **Google Firebase FCM** rung chuông báo thẳng về điện thoại *(kể cả khi tắt màn hình bỏ túi!)* | Nếu máy GPU cúp điện giữa chừng → **Cron VPS 5p** kéo bài kẹt `>15p` về `failed`."],
    techChoice: {"pick": "Redis List (`LPUSH/BRPOP` + `AOF`) làm Queue + **Firebase Push FCM** báo kết quả về Mobile", "skip": "Dựng thêm `RabbitMQ`/`Kafka` cồng kềnh hoặc dùng `WebSocket` chờ AI 6–8 phút", "why": "MVP <1.000 bài/ngày nên dùng chung Redis tiết kiệm RAM VPS; chọn `Push FCM` thay `WebSocket` vì sinh viên tắt màn hình bỏ túi là Android cắt đứt WebSocket ngay, còn FCM vẫn rung chuông!", "cost": "Redis List đơn giản không có giao diện quản lý riêng như RabbitMQ — bù lại bằng Cron VPS 5p cứu kẹt & log rõ ràng."},
    analogy: "Giống quán trà sữa giờ cao điểm: Thu ngân nhận đơn + in tem dán lên bảng (`Producer → Queue`) mất 10 giây rồi mời khách đi chỗ khác (`HTTP 202`), quầy pha chế (`Consumer`) cứ lần lượt lấy tem làm, xong bấm gọi chiếc **thẻ rung** trên tay khách (`Push FCM`)!",
    svg: `<svg viewBox="0 0 780 282" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Message Queue Redis Async Worker và Push Notification FCM">
      <defs>
        <marker id="m11_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#34d399"/></marker>
        <marker id="m11_purp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#a855f7"/></marker>
        <marker id="m11_rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fb7185"/></marker>
        <marker id="m11_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="266" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="22" y="42" width="144" height="74" rx="9" fill="#113326" stroke="#34d399"/><text x="94" y="70" fill="#f8fafc" font-size="10.6" font-weight="700" text-anchor="middle">Bên gửi (Producer)</text><text x="94" y="90" fill="#6ee7b7" font-size="9.4" text-anchor="middle">Thả phiếu → Trả 202</text>
      <line x1="166" y1="79" x2="212" y2="79" stroke="#34d399" stroke-width="2.2" marker-end="url(#m11_green)"/><text x="189" y="70" fill="#a7f3d0" font-size="9.3" font-weight="700" text-anchor="middle">LPUSH</text>

      <rect x="216" y="24" width="234" height="112" rx="10" fill="#3b2610" stroke="#f59e0b"/>
      <text x="333" y="44" fill="#fde68a" font-size="10.6" font-weight="700" text-anchor="middle">HÀNG ĐỢI (MESSAGE QUEUE)</text>
      <rect x="226" y="56" width="48" height="34" rx="5" fill="#1e293b" stroke="#fbbf24"/><text x="250" y="77" fill="#fef3c7" font-size="9.2" font-weight="700" text-anchor="middle">Phiếu 4</text>
      <rect x="281" y="56" width="48" height="34" rx="5" fill="#1e293b" stroke="#fbbf24"/><text x="305" y="77" fill="#fef3c7" font-size="9.2" font-weight="700" text-anchor="middle">Phiếu 3</text>
      <rect x="336" y="56" width="48" height="34" rx="5" fill="#1e293b" stroke="#fbbf24"/><text x="360" y="77" fill="#fef3c7" font-size="9.2" font-weight="700" text-anchor="middle">Phiếu 2</text>
      <rect x="391" y="56" width="48" height="34" rx="5" fill="#14532d" stroke="#22c55e"/><text x="415" y="77" fill="#d1fae5" font-size="9.2" font-weight="700" text-anchor="middle">Phiếu 1</text>
      <text x="333" y="110" fill="#fcd34d" font-size="9.2" text-anchor="middle">Xếp hàng FIFO · Bật AOF ghi đĩa bền</text>
      <text x="333" y="126" fill="#cbd5e1" font-size="9.2" text-anchor="middle">Đứng đệm chống sóng tải đột biến</text>

      <line x1="450" y1="79" x2="500" y2="79" stroke="#a855f7" stroke-width="2.2" marker-end="url(#m11_purp)"/><text x="475" y="70" fill="#d8b4fe" font-size="9.3" font-weight="700" text-anchor="middle">BRPOP</text>
      <rect x="504" y="42" width="144" height="74" rx="9" fill="#27183d" stroke="#a855f7"/><text x="576" y="70" fill="#f8fafc" font-size="10.6" font-weight="700" text-anchor="middle">Máy làm (Worker)</text><text x="576" y="90" fill="#d8b4fe" font-size="9.4" text-anchor="middle">Rảnh mới kéo 1 việc</text>
      <line x1="648" y1="62" x2="674" y2="62" stroke="#34d399" stroke-width="2" marker-end="url(#m11_green)"/>
      <rect x="678" y="42" width="72" height="38" rx="7" fill="#14532d" stroke="#22c55e"/><text x="714" y="65" fill="#ecfdf5" font-size="10" font-weight="700" text-anchor="middle">Xong ✅</text>
      <line x1="648" y1="96" x2="674" y2="96" stroke="#fb7185" stroke-width="2" marker-end="url(#m11_rose)"/>
      <rect x="678" y="86" width="72" height="38" rx="7" fill="#4c0519" stroke="#fb7185"/><text x="714" y="109" fill="#fecdd3" font-size="9.6" font-weight="700" text-anchor="middle">Kẹt / Lỗi</text>

      <path d="M 750 61 L 764 61 L 764 148 L 390 148 L 390 162" fill="none" stroke="#34d399" stroke-width="2" marker-end="url(#m11_green)"/>
      <text x="575" y="143" fill="#6ee7b7" font-size="9.2" font-weight="700" text-anchor="middle">Worker lưu DB xong → Bắn chuông báo ngược về điện thoại!</text>

      <rect x="22" y="166" width="736" height="44" rx="8" fill="#131c2e" stroke="#38bdf8"/>
      <text x="390" y="184" fill="#7dd3fc" font-size="10" font-weight="700" text-anchor="middle">🔔 BÁO KẾT QUẢ BẰNG PUSH NOTIFICATION (FCM) THAY VÌ WEBSOCKET</text>
      <text x="390" y="201" fill="#cbd5e1" font-size="9.2" text-anchor="middle">AI chạy 6–8 phút &amp; sinh viên tắt màn hình bỏ túi (WebSocket bị đứt) → FCM vẫn đánh thức điện thoại rung chuông!</text>

      <rect x="22" y="220" width="736" height="44" rx="8" fill="#111827" stroke="#475569"/>
      <text x="390" y="238" fill="#bae6fd" font-size="9.6" font-weight="700" text-anchor="middle">🛡️ 3 CHỐT AN TOÀN BẮT BUỘC CỦA HÀNG ĐỢI:</text>
      <text x="390" y="255" fill="#e2e8f0" font-size="9.2" text-anchor="middle">① AOF ghi đĩa (restart VPS không mất phiếu) · ② Lũy đẳng Idempotency (chạy lại không trùng) · ③ Cron 5p cứu bài kẹt &gt;15p</text>
    </svg>`,
    walkthrough: [
      "**Bước 1 (`Bên gửi → Hàng đợi`):** FastAPI nhận file xong chỉ thả 1 tờ phiếu JSON nhỏ vào Redis (`LPUSH`) rồi trả ngay **`HTTP 202`** (<1s) cho điện thoại đỡ chờ.",
      "**Bước 2 (`Hàng đợi đứng đệm`):** Nếu 20 sinh viên nộp cùng lúc, các phiếu xếp hàng gọn theo thứ tự (`FIFO`) và ghi bền ra đĩa (`AOF`) để VPS khởi động lại không mất.",
      "**Bước 3 (`Máy làm tự kéo`):** PC GPU Worker rảnh mới tự rút đúng 1 phiếu (`BRPOP`) để không bao giờ tràn 8GB VRAM; nếu sập điện kẹt `>15p`, Cron VPS tự kéo về `failed`.",
      "**Bước 4 (`Xong ✅ → Push FCM`):** Sau khi ghi trọn 4 bảng DB, Worker gọi Firebase **Push FCM** rung chuông báo thẳng về App Mobile — kể cả khi sinh viên đã tắt màn hình bỏ túi!"
    ],
    anatomy: [
      { name: "1. Tách việc nhẹ khỏi việc nặng (`Producer → Queue → Consumer`) & `Backpressure`", desc: "Bên nhận đơn (`FastAPI`) và bên xử lý nặng (`GPU Worker`) không gọi trực tiếp nhau mà nối qua **Hàng đợi**. Thay vì ép đẩy 20 bài cùng lúc làm sập GPU, Worker dùng chế độ **chủ động kéo (`PULL` / `BRPOP`) đúng 1 việc khi rảnh** — gọi là `Backpressure`." },
      { name: "2. Chống mất phiếu (`AOF`), Cứu kẹt (`Cron 5p`) & Tính lũy đẳng (`Idempotency`)", desc: "• **`AOF` (`--appendonly yes`):** Redis ghi nhật ký ra ổ cứng (`redis_data`) để VPS restart không bay mất phiếu chờ.\n• **Cứu kẹt khi Worker cúp điện:** Nếu Worker rút phiếu rồi mất điện đột ngột, **Cron VPS chạy mỗi 5 phút** quét các bài `processing > 15p` đẩy về `failed` để bấm `[Thử lại]`.\n• **`Idempotency`:** Chạy lại lần 2 không bao giờ tạo 2 bộ kết quả trùng nhờ `ACID Transaction` + `UNIQUE`." },
      { name: "3. Báo kết quả xong: Tại sao chọn `Push Notification (FCM)` thay vì `WebSocket`?", desc: "`WebSocket` giữ ống kết nối mở liên tục (hợp cho Chat/Game đang nhìn màn hình). Nhưng AI chạy **6–8 phút** và sinh viên sẽ **khóa màn hình bỏ túi** — Android cắt đứt WebSocket ngay lập tức, còn **`Push FCM`** đi qua Google Firebase vẫn đánh thức điện thoại rung chuông bình thường!" }
    ],
    pitfalls: [
      { trap: "Nhét nguyên file nặng 15MB vào trong tin nhắn Redis Queue", fix: "Redis chạy trên RAM rất nhỏ — chỉ đẩy **tờ phiếu JSON vài trăm byte** (`{recording_id, audio_url}`), còn file 15MB bắt buộc cất ở MinIO!" },
      { trap: "Dùng WebSocket để chờ tác vụ AI 6–8 phút trên Mobile", fix: "Sinh viên tắt màn hình bỏ túi 1 phút là Android ngắt kết nối `WebSocket` → mất thông báo! Tác vụ chạy lâu trên Mobile phải dùng **`Push Notification (FCM)`**." }
    ],
    application: {
      summary: "Lắp trọn vòng khép kín `FastAPI → Redis Queue → GPU Worker → Push FCM` vào **Tab 06 & Tab 07**:",
      mapping: [
        { orig: "Producer (Đẩy phiếu + Trả 202)", ours: "**FastAPI `POST /api/v1/recordings/upload`** cất `.m4a` vào MinIO, ghi `status='uploading'` vào Postgres, đẩy JSON siêu nhẹ bằng **`LPUSH`**, cập nhật `status='queued'` rồi trả ngay **`HTTP 202 < 1s`**." },
        { orig: "Hàng đợi bền đĩa (`Redis 7`)", ours: "**Redis 7 bật `appendonly yes` (AOF)** gắn Volume `redis_data`. GĐ 1 dùng 1 hàng FIFO; GĐ 4 thêm hàng ưu tiên `queue:vip` rút trước!" },
        { orig: "Consumer (`PC GPU Worker`)", ours: "Worker dùng lệnh **`BRPOP`** (chờ thụ động không tốn CPU) — chỉ rút đúng 1 bài để không bao giờ tràn trần **8GB VRAM**." },
        { orig: "Cứu hộ khi sập nguồn (`Cron VPS`)", ours: "**`ghiam_scheduler` trên VPS** mỗi 5 phút quét bài `processing > 15p` kéo về `failed` để sinh viên bấm `[Thử lại]` an toàn." },
        { orig: "Báo kết quả xong (`Push FCM`)", ours: "**Firebase Push FCM** (Ô 6 GPU → Ô 9 Firebase → thẳng về Ô 1 App Mobile, không đi qua Nginx) giúp tắt màn hình vẫn rung chuông!" }
      ],
      adaptations: [
        "**Gọn hạ tầng cho MVP:** Dùng chung ngay container **Redis 7** đã có sẵn (vừa giữ Refresh Token TTL vừa làm Queue `LPUSH/BRPOP`), không cần dựng thêm container hàng đợi cồng kềnh riêng!"
      ]
    },
    quickCheck: {
      q: "Có nên nhét file `.m4a` 15MB vào Redis Queue không, và sau 6–8 phút AI chạy xong thì tại sao lại chọn **Push FCM** thay vì **WebSocket**?",
      a: "**(1) TUYỆT ĐỐI KHÔNG nhét file 15MB vào Redis** — chỉ đẩy tờ phiếu JSON vài trăm byte (`{recording_id}`), còn file cất trong MinIO. **(2) Chọn Push FCM thay WebSocket** vì sinh viên sẽ khóa màn hình bỏ túi khiến `WebSocket` đứt ngay, còn `Push FCM` vẫn đánh thức điện thoại rung chuông được!"
    },
    targetTabs: [
      { pageId: "p03a_seq_up", label: "Áp dụng tại Tab 06 · Sequence Upload →" },
      { pageId: "p04_state", label: "Cơ chế cứu hộ tại Tab 07 · State →" }
    ]
  },
  {
    id: "tech_db_btree",
    group: "grp_tech",
    primaryTab: "Tab 04",
    primaryPageId: "p02a_db_mvp",
    code: "CẤU TRÚC 05",
    title: "Cấu Trúc Ruột Database (Cây B-Tree Index · ACID & Row Lock)",
    tagline: "3 cơ chế lõi bên trong PostgreSQL: cây B-Tree tìm 1 triệu dòng mất 3 bước nhảy, giao dịch ACID chống dữ liệu nửa vời và khóa dòng Row Lock chống bắn đúp.",
    whyExists: "Khi bảng chỉ có 50 dòng, truy vấn không Index vẫn nhanh nên người mới hay chủ quan. Nhưng khi bảng lên hàng trăm nghìn dòng, thiếu **`B-Tree Index`** sẽ làm DB phải đọc từng dòng từ đầu tới cuối (**`Seq Scan`**) làm chậm cứng app! Còn thiếu **`ACID` & `Row Lock`** sẽ khiến dữ liệu lưu nửa vời khi lỗi giữa chừng hoặc cộng VIP 2 lần khi Webhook bắn đúp.",
    essenceReal: "Là **3 cơ chế lõi bên trong PostgreSQL**: **(1) Cây `B-Tree Index`** sắp sẵn dữ liệu thành mục lục 3 tầng để tìm trong ~1ms (tuân thủ luật Trái-Qua-Phải `Leftmost Prefix`); **(2) Giao dịch `ACID`** gom nhiều lệnh ghi thành 1 khối trọn vẹn; **(3) Khóa dòng `Row Lock`** chặn 2 yêu cầu đến cùng 1 mili-giây ghi đè nhau.",
    realFlow: ["**Luồng 1 (Tra nhanh Index kép):** Cron VPS 5p chạy `WHERE status='processing' AND updated_at < NOW()-15m` → Postgres đi từ Gốc → Nhánh → Lá trên cây `B-Tree (status, updated_at)` nhảy thẳng tới dòng kẹt (~1ms) thay vì quét toàn bảng.", "**Luồng 2 (Ghi trọn gói `ACID`):** GPU Worker mở `BEGIN` → ghi đủ 4 bảng (`transcript_lines`, `ai_outputs`, `recording_questions`, `flagged_segments`) + đổi `status='done'` → `COMMIT`. Lỗi ở bảng thứ 3 → **`ROLLBACK` sạch** cả 2 bảng đầu!", "**Luồng 3 (Chống bắn đúp `Row Lock`):** 2 Webhook MoMo tới cùng 1 mili-giây chạy `UPDATE orders SET status='paid' WHERE id=$1 AND status='pending'` → luồng 1 khóa dòng sửa thành `paid` (1 dòng) → luồng 2 chờ xong thấy điều kiện không khớp (`0 dòng`) tự dừng!"],
    techChoice: {"pick": "Đánh `B-Tree Index` có chọn lọc trên mọi khóa ngoại (`FK`) & 2 Index kép (`(status, updated_at)`, `(user_id, next_review_at)`) + bọc `ACID` khi ghi nhiều bảng", "skip": "Đánh Index bừa lên tất cả các cột hoặc ghi rời từng bảng không bọc Transaction", "why": "PostgreSQL KHÔNG tự đánh Index cho cột `FK`; đánh đúng cột hay lọc giúp đọc siêu nhanh ~1ms mà không làm chậm tốc độ ghi `INSERT/UPDATE`.", "cost": "Mỗi Index tốn thêm chút dung lượng đĩa và công sắp xếp lại cây mỗi khi thêm/xóa dòng."},
    analogy: "B-Tree Index giống mục lục phân tầng của cuốn từ điển 1.000 trang (Chữ A–Z → Trang đầu → Dòng cụ thể): lật đúng 3 lần là thấy thay vì đọc lần lượt từ trang 1 tới trang 1.000.",
    svg: `<svg viewBox="0 0 780 256" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn cây B-Tree Index ACID và Row Lock">
      <defs>
        <marker id="m12_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
        <marker id="m12_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#34d399"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="240" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="31" fill="#7dd3fc" font-size="11" font-weight="700">1. CÂY CÂN BẰNG B-TREE INDEX (TÌM 1.000.000 DÒNG CHỈ MẤT 3 BƯỚC NHẢY!)</text>
      <rect x="255" y="40" width="270" height="32" rx="7" fill="#1e3a5f" stroke="#38bdf8"/><text x="390" y="60" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="middle">Nút Gốc (Root): [ 1..500k | 500k..1M ]</text>
      <line x1="330" y1="72" x2="210" y2="96" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#m12_cyan)"/>
      <line x1="450" y1="72" x2="570" y2="96" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#m12_cyan)"/>
      <rect x="95" y="98" width="220" height="30" rx="6" fill="#113326" stroke="#34d399"/><text x="205" y="117" fill="#d1fae5" font-size="10" font-weight="700" text-anchor="middle">Nhánh 1: [1..250k | 250k..500k]</text>
      <rect x="465" y="98" width="220" height="30" rx="6" fill="#113326" stroke="#34d399"/><text x="575" y="117" fill="#d1fae5" font-size="10" font-weight="700" text-anchor="middle">Nhánh 2: [500k..750k | 750k..1M]</text>
      <line x1="160" y1="128" x2="112" y2="148" stroke="#34d399" stroke-width="1.6" marker-end="url(#m12_green)"/>
      <line x1="250" y1="128" x2="294" y2="148" stroke="#34d399" stroke-width="1.6" marker-end="url(#m12_green)"/>
      <line x1="530" y1="128" x2="486" y2="148" stroke="#34d399" stroke-width="1.6" marker-end="url(#m12_green)"/>
      <line x1="620" y1="128" x2="668" y2="148" stroke="#34d399" stroke-width="1.6" marker-end="url(#m12_green)"/>
      <rect x="28" y="150" width="166" height="28" rx="5" fill="#1e293b" stroke="#64748b"/><text x="111" y="168" fill="#cbd5e1" font-size="9.8" text-anchor="middle">Lá 1 → Vị trí trên đĩa</text>
      <rect x="212" y="150" width="166" height="28" rx="5" fill="#1e293b" stroke="#64748b"/><text x="295" y="168" fill="#cbd5e1" font-size="9.8" text-anchor="middle">Lá 2 → Vị trí trên đĩa</text>
      <rect x="402" y="150" width="166" height="28" rx="5" fill="#3b2610" stroke="#fbbf24"/><text x="485" y="168" fill="#fde68a" font-size="9.8" font-weight="700" text-anchor="middle">Lá 3 → Trúng ngay dòng!</text>
      <rect x="586" y="150" width="166" height="28" rx="5" fill="#1e293b" stroke="#64748b"/><text x="669" y="168" fill="#cbd5e1" font-size="9.8" text-anchor="middle">Lá 4 → Vị trí trên đĩa</text>

      <rect x="22" y="192" width="736" height="44" rx="8" fill="#1e1b38" stroke="#818cf8"/>
      <text x="390" y="211" fill="#e0e7ff" font-size="10.2" font-weight="700" text-anchor="middle">2. BẢO VỆ DỮ LIỆU: GIAO DỊCH ACID (4 CHỮ A-C-I-D) + KHÓA DÒNG (ROW LOCK)</text>
      <text x="390" y="228" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Ghi trọn gói COMMIT · Lỗi 1 lệnh → ROLLBACK sạch · Khóa từng dòng chống 2 giao dịch bắn đúp ghi đè!</text>
    </svg>`,
    walkthrough: [
      "**Bước 1 (`Nút Gốc`):** Muốn tìm dòng số `600.000`, DB nhìn Nút Gốc thấy `600k > 500k` → lập tức bỏ luôn nửa triệu dòng bên trái!",
      "**Bước 2 → 3 (`Nhánh 2 → Lá 3`):** Tiếp tục chia đôi thêm 2 nhịp là trỏ thẳng tới đúng địa chỉ trên ổ cứng — tổng cộng chỉ tốn **3 bước nhảy** thay vì quét 1 triệu dòng!",
      "**Hộp tím ở đáy (`ACID + Row Lock`):** Đảm bảo ghi nhiều bảng thành 1 khối trọn vẹn (lỗi 1 chỗ hủy cả khối) và 2 yêu cầu cùng chạm 1 dòng trong 1 mili-giây không đè nhau."
    ],
    anatomy: [
      { name: "1. Cây cân bằng `B-Tree` & Quy tắc Trái-Qua-Phải (`Leftmost Prefix`)", desc: "Cây `B-Tree` luôn sắp xếp giá trị tăng dần. Với Index kép `(A, B)`, DB sắp theo `A` trước rồi mới tới `B` — nên lọc `WHERE A=... AND B < ...` bay siêu nhanh, còn lọc mỗi `B` bỏ qua `A` thì Index kép **vô tác dụng**!" },
      { name: "2. 4 tính chất `A-C-I-D` của Giao dịch (`Transaction`)", desc: "**A (Atomicity):** Được ăn cả ngã về không (lỗi 1 lệnh là `ROLLBACK` sạch) · **C (Consistency):** Luôn tuân thủ khóa ngoại/ENUM · **I (Isolation):** Giao dịch chạy song song không dẫm chân nhau · **D (Durability):** Đã `COMMIT` thì ghi bền xuống ổ cứng, khởi động lại máy không mất!" },
      { name: "3. Khóa dòng (`Row Lock` / `Row-Level Locking`) chống tranh chấp", desc: "Khi 2 yêu cầu cùng chạm vào 1 dòng trong cùng 1 mili-giây (`Race Condition`), DB tự khóa chặt đúng dòng đó — ai tới trước cập nhật được `1 dòng`, ai tới sau thấy điều kiện không khớp (`0 dòng`) nên tự dừng an toàn." }
    ],
    pitfalls: [
      { trap: "Đánh Index bừa bãi lên mọi cột trong bảng", fix: "Mỗi Index là 1 cây `B-Tree` phải sắp xếp lại mỗi khi `INSERT/UPDATE/DELETE` → quá nhiều Index làm thao tác ghi chậm rì và phình ổ cứng." },
      { trap: "Tưởng PostgreSQL tự đánh Index cho cột Khóa ngoại (`FK`)", fix: "PostgreSQL chỉ tự tạo Index cho `PK` và `UNIQUE`, **KHÔNG tự tạo cho `FK`** — thiếu Index trên cột FK sẽ làm quét toàn bảng (`Seq Scan`)." }
    ],
    application: {
      summary: "Áp dụng trực tiếp cơ chế `B-Tree Index`, `ACID` và `Row Lock` vào **19 Bảng PostgreSQL 16 (Tab 04 & Tab 05)** của App Ghi Âm AI:",
      mapping: [
        { orig: "Đánh Index cho Khóa ngoại (`FK`)", ours: "Đánh tường minh `INDEX(user_id)` trên `subjects`, `user_devices`, `orders`; `UNIQUE INDEX(subject_id, recording_number)` trên `recordings` (vừa chống trùng buổi vừa tra nhanh theo `subject_id` nhờ Leftmost Prefix); `INDEX(recording_id)` trên `recording_questions` & `flagged_segments`." },
        { orig: "Index Kép chuẩn `Leftmost Prefix`", ours: "① `INDEX(status, updated_at)` trên `recordings` cho Cron 5p quét bài `processing > 15p` trong ~1ms · ② `INDEX(user_id, next_review_at)` trên `question_responses` cho Cron 8:00 AM nhắc ôn tập!" },
        { orig: "ACID Transaction (`Atomicity`)", ours: "Ở **Task 07**, GPU Worker lưu đồng thời cả 4 bảng `transcript_lines` + `ai_outputs` + `recording_questions` + `flagged_segments` + đổi `recordings.status='done'` trong **đúng 1 Transaction** — lỗi giữa chừng `ROLLBACK` sạch không sinh bài nửa vời!" },
        { orig: "`Row Lock` chống bắn đúp", ours: "Ở GĐ 4 Thanh toán MoMo/VNPay: `UPDATE orders SET status='paid' WHERE id=$1 AND status='pending'` — 2 Webhook tới cùng 1 mili-giây vẫn chỉ mở đúng 1 hợp đồng VIP!" }
      ],
      adaptations: [
        "**Sao lưu định kỳ:** Tới Task 08 thêm Cron `pg_dump` tự động lúc 2h sáng nén lưu bản sao dự phòng ra ngoài container Docker."
      ]
    },
    quickCheck: {
      q: "Nếu bạn tạo Index kép `(status, updated_at)` rồi chạy truy vấn chỉ lọc `WHERE updated_at < ...` (bỏ qua cột `status`), truy vấn đó có dùng được Index kép này không?",
      a: "**KHÔNG!** Theo quy tắc **`Leftmost Prefix` (Trái-Qua-Phải)** của cây B-Tree, muốn tận dụng Index `(status, updated_at)` thì câu `WHERE` bắt buộc phải có cột bên trái (`status`)!"
    },
    targetTabs: [
      { pageId: "p02a_db_mvp", label: "Áp dụng tại Tab 04 · 10 Bảng MVP →" },
      { pageId: "p02b_db_ext", label: "Áp dụng tại Tab 05 · 9 Bảng Mở Rộng →" }
    ]
  },
  {
    id: "tech_obj_range",
    group: "grp_tech",
    primaryTab: "Tab 06",
    primaryPageId: "p03a_seq_up",
    code: "CẤU TRÚC 06",
    title: "Cấu Trúc Object Storage (S3), Presigned URL & HTTP Range 206",
    tagline: "Chuẩn quốc tế lưu & phát file đa phương tiện cỡ lớn: kho phẳng Bucket+Key kín, ký vé tải tạm (Presigned URL) đi thẳng bỏ qua Backend, và tải từng mảnh byte (HTTP 206) để tua tức thì.",
    whyExists: "Nếu cất file ghi âm vào Database thì DB phình nát ổ cứng; nếu mở Public kho file thì ai cũng tải trộm được; còn nếu bắt Backend tải hộ từ kho rồi bơm ra cho 100 điện thoại cùng nghe thì Backend hết sạch băng thông! **Object Storage + Presigned URL + HTTP 206** giải quyết gọn cả 3 vấn đề cùng lúc.",
    essenceReal: "Là **cách lưu và phát file âm thanh/PDF chuẩn S3 (`MinIO`)**: file cất trong **thùng kín (`Private Bucket`)** tách khỏi PostgreSQL; khi chính chủ nghe bài, Backend ký 1 **link tạm sống 60 phút (`Presigned URL`)** để trình phát gọi thẳng MinIO xin từng lát cắt byte (**`HTTP Range → HTTP 206`**).",
    realFlow: ["**Bước 1 (Xin quyền nghe):** Sinh viên mở buổi học → App gọi FastAPI kèm `JWT` → FastAPI kiểm đúng chủ bài (chống IDOR).", "**Bước 2 (Ký vé tạm ~0.1ms):** FastAPI dùng khóa S3 tự tính chữ ký tạo **`Presigned URL`** (hết hạn sau 60 phút) trả về cho App — tuyệt đối không phải đọc file audio qua FastAPI.", "**Bước 3 (Tua loa tức thì `HTTP 206`):** Sinh viên chạm vào câu chữ ở phút 45 (`2700s`) → App gửi thẳng `GET Presigned URL` tới MinIO kèm header `Range: bytes=...` → MinIO kiểm chữ ký hợp lệ, cắt đúng đoạn byte phút 45 trả về **`HTTP 206`** → loa phát ngay dưới 1 giây!"],
    techChoice: {"pick": "MinIO tự host (chuẩn `S3 API`) + `Presigned URL 60p` + `HTTP Range 206`", "skip": "Lưu thẳng file `.m4a` 15MB vào cột `BYTEA` của PostgreSQL hoặc bắt FastAPI đọc file từ đĩa rồi bơm ra cho App", "why": "Không làm phình chết Database, giảm 100% gánh băng thông qua FastAPI, tua đến phút 70 không phải tải lại từ phút 0, và sau này đổi sang Cloudflare R2 / AWS S3 chỉ đổi 3 dòng `.env`!", "cost": "Phải chạy thêm 1 container MinIO + gắn ổ đĩa Volume `minio_data` trên VPS."},
    analogy: "Presigned URL giống chiếc vé gửi xe có đóng giờ hết hạn: người cầm vé xuống thẳng hầm lấy xe (Object Storage) mà không cần phiền lễ tân (Backend) chạy đi khuân hộ.",
    svg: `<svg viewBox="0 0 780 238" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Object Storage Presigned URL và HTTP 206">
      <defs>
        <marker id="m13_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
        <marker id="m13_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#34d399"/></marker>
        <marker id="m13_gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fbbf24"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="222" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="24" y="34" width="150" height="68" rx="9" fill="#0c2d48" stroke="#38bdf8"/><text x="99" y="62" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Trình phát (Client)</text><text x="99" y="82" fill="#93c5fd" font-size="9.5" text-anchor="middle">Muốn tua đến mốc T</text>
      <line x1="174" y1="56" x2="288" y2="56" stroke="#38bdf8" stroke-width="2" marker-end="url(#m13_cyan)"/><text x="231" y="48" fill="#bae6fd" font-size="9.5" font-weight="700" text-anchor="middle">1. Xin quyền xem</text>
      <line x1="292" y1="80" x2="178" y2="80" stroke="#34d399" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#m13_green)"/><text x="235" y="96" fill="#6ee7b7" font-size="9.5" font-weight="700" text-anchor="middle">2. Trả Presigned URL</text>

      <rect x="294" y="34" width="184" height="68" rx="9" fill="#113326" stroke="#34d399"/><text x="386" y="62" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Máy chủ API</text><text x="386" y="82" fill="#6ee7b7" font-size="9.3" text-anchor="middle">Ký vé tạm cục bộ (~0.1ms)</text>

      <rect x="536" y="34" width="220" height="170" rx="9" fill="#1e293b" stroke="#fbbf24"/>
      <text x="646" y="56" fill="#fde68a" font-size="10.8" font-weight="700" text-anchor="middle">KHO TỆP (OBJECT STORAGE S3)</text>
      <rect x="552" y="68" width="188" height="44" rx="6" fill="#0f172a" stroke="#38bdf8"/><text x="646" y="87" fill="#bae6fd" font-size="10" font-weight="700" text-anchor="middle">Thùng kín (Private Bucket)</text><text x="646" y="103" fill="#94a3b8" font-size="9.2" text-anchor="middle">Key: thu_muc/ten_file.m4a</text>
      <text x="646" y="134" fill="#e2e8f0" font-size="9.6" text-anchor="middle">Kiểm chữ ký URL + giờ hết hạn</text>
      <text x="646" y="156" fill="#6ee7b7" font-size="9.6" font-weight="700" text-anchor="middle">Cắt đúng mảnh byte yêu cầu</text>
      <text x="646" y="178" fill="#fde68a" font-size="9.6" font-weight="700" text-anchor="middle">Trả mã HTTP 206 Partial Content</text>

      <path d="M99 102 L99 170 L530 170" stroke="#fbbf24" stroke-width="2.2" fill="none" marker-end="url(#m13_gold)"/>
      <rect x="130" y="148" width="382" height="42" rx="6" fill="#3b2610" stroke="#f59e0b"/>
      <text x="321" y="166" fill="#fef3c7" font-size="9.8" font-weight="700" text-anchor="middle">3. Tải thẳng (KHÔNG qua API!): Header Range: bytes=X-Y</text>
      <text x="321" y="182" fill="#fde68a" font-size="9.2" text-anchor="middle">Chỉ tải ~300KB tại mốc cần tua → Phát âm thanh tức thì!</text>
    </svg>`,
    walkthrough: [
      "**Bước 1 → 2 (`Xin vé tạm`):** Trình phát gửi JWT hỏi Backend; Backend kiểm đúng chủ rồi tự ký 1 **`Presigned URL`** có hạn giờ (`~0.1ms`) trả về.",
      "**Bước 3 (`Đường vàng đi vòng dưới`):** Trình phát dùng link đó tải **THẲNG từ Kho tệp** (bỏ qua hoàn toàn Backend!) kèm tiêu đề `Range: bytes=X-Y`.",
      "**Kho tệp trả `HTTP 206`:** Chỉ cắt gửi đúng đoạn vài trăm KB tại giây muốn nghe — tua cả buổi giảng 3 tiếng mượt như YouTube!"
    ],
    anatomy: [
      { name: "1. Cấu trúc phẳng `Bucket + Object Key + Metadata`", desc: "Không giống cây thư mục truyền thống dễ nghẽn khi có hàng triệu file, Object Storage định danh mỗi file bằng 1 **Key duy nhất** trong 1 **Bucket** — mở rộng vô hạn và chuẩn hóa qua S3 API." },
      { name: "2. Chữ ký `Presigned URL` (Không cần mở Public)", desc: "Backend dùng `Secret Key` chung với Object Storage để ký chữ ký mật mã + giờ hết hạn (`Expires`) gắn thẳng lên URL. Kho tự kiểm chữ ký: đúng & còn hạn cho tải, hết giờ tự chặn `403`!" },
      { name: "3. Cơ chế `HTTP Range` & `HTTP 206` (`Partial Content`)", desc: "Trình phát media gửi tiêu đề `Range: bytes=X-Y`; Storage chỉ đọc và trả về đúng mảnh byte đó với mã **`HTTP 206`** thay vì bắt tải toàn bộ file từ đầu." }
    ],
    pitfalls: [
      { trap: "Mở Public cho Bucket lưu file riêng tư của người dùng", fix: "Lộ URL là bất kỳ ai cũng tải trộm được — bắt buộc khóa kín Bucket và chỉ phát `Presigned URL` ngắn hạn sau khi kiểm đúng chính chủ." },
      { trap: "Bắt Backend làm trung gian đọc file từ Storage rồi bơm lại cho Client", fix: "Tốn gấp đôi băng thông và nhanh chóng làm nghẽn RAM/CPU của Backend khi nhiều người cùng nghe/xem." }
    ],
    application: {
      summary: "Lắp chuẩn Object Storage + Presigned URL + HTTP 206 vào **Khối 7 (MinIO) & Luồng Chạm Chữ Tua Loa (Tab 02 & Tab 06)**:",
      mapping: [
        { orig: "Object Storage (S3 API)", ours: "**MinIO** tự host trong Docker trên VPS (0đ phí Cloud S3, nhưng dùng **đúng chuẩn thư viện `boto3` S3** — sau này đổi sang AWS S3 / Cloudflare R2 chỉ sửa 2 dòng biến môi trường!)." },
        { orig: "Private Bucket + Key", ours: "Bucket đóng kín **`ghiam-audio`** lưu file nén `.m4a` (~15MB cho 90 phút) theo Key `{user_id}/{recording_id}.m4a` (cất link tương đối vào cột `recordings.audio_url`)." },
        { orig: "Presigned URL (TTL 60p)", ours: "Khi sinh viên mở bài học (Task 07), FastAPI kiểm đúng chính chủ rồi ký nhanh **Presigned URL hạn 60 phút** trả kèm dữ liệu 4 Tab." },
        { orig: "HTTP Range & `HTTP 206`", ours: "Sinh viên chạm vào dòng chữ ở phút 70 trên điện thoại → trình phát Expo Audio gửi `Range: bytes=...` thẳng tới MinIO lấy ~300KB → **loa phát đúng câu giảng tức thì!**" }
      ],
      adaptations: [
        "**Cắt giảm dung lượng 10 lần ngay từ máy khách:** App nén `.m4a` (`AAC 32kbps`) trên điện thoại trước khi nộp nên 90 phút chỉ tốn ~15MB thay vì ~150MB WAV — giúp VPS ổ cứng nhỏ lưu được hàng nghìn bài giảng!"
      ]
    },
    quickCheck: {
      q: "Tại sao khi sinh viên tua loa tới phút thứ 70 của file ghi âm 90 phút, loa vẫn phát ngay sau chưa đầy 1 giây mà không phải tải hết 15MB?",
      a: "Nhờ trình phát gửi tiêu đề **`Range: bytes=X-Y`** thẳng tới MinIO qua **`Presigned URL`**, và MinIO chỉ cắt trả đúng vài trăm KB ở phút 70 bằng mã **`HTTP 206 Partial Content`**!"
    },
    targetTabs: [
      { pageId: "p03a_seq_up", label: "Áp dụng tại Tab 06 · Luồng Tua Loa →" },
      { pageId: "p01_arch", label: "Xem Khối 7 MinIO tại Tab 02 →" }
    ]
  },
  {
    id: "tech_auth_sec",
    group: "grp_tech",
    primaryTab: "Tab 08",
    primaryPageId: "p03b_seq_auth",
    code: "CẤU TRÚC 07",
    title: "Cấu Trúc Bảo Mật & Xác Thực (JWT · Argon2 · Chống IDOR · HMAC)",
    tagline: "Giải phẫu 3 phần ruột của thẻ JWT, cặp Access + Refresh Token, phân biệt băm/mã hóa/Base64 và 4 lớp khiên bảo vệ mọi ứng dụng web/mobile.",
    whyExists: "4 lỗi bảo mật phổ biến nhất của người mới là: lưu mật khẩu dạng chữ thường, nhầm tưởng JWT mã hóa kín dữ liệu, quên kiểm tra chủ sở hữu khiến đổi ID trên URL là xem trộm bài người khác (`IDOR`), và tin lời App báo 'đã chuyển khoản'! Nắm chắc 4 lớp khiên này là chặn được 95% lỗ hổng thực tế.",
    essenceReal: "Là **hệ thống khiên bảo mật 4 lớp** bảo vệ tài khoản, dữ liệu riêng tư và tiền bạc: **Lớp 1** Băm mật khẩu 1 chiều `Argon2id`; **Lớp 2** Cặp thẻ `Access JWT (15–30p)` + `Refresh Token (Redis TTL)`; **Lớp 3** Chống xem trộm `IDOR` bằng `WHERE user_id = current_user.id`; **Lớp 4** Đối soát thanh toán bằng chữ ký `HMAC-SHA256`.",
    realFlow: ["**Luồng A (Đăng nhập & Chống IDOR — Task 02–04):** Gửi `email + password` → FastAPI chuẩn hóa `email.lower().strip()` → so khớp `Argon2id` → cấp `Access JWT` + lưu `Refresh Token` vào Redis → App cất vào két cứng `SecureStore`. Mọi API sau gửi `JWT` → lệch chữ ký trả `401`; cố đổi ID bài người khác bị `WHERE subjects.user_id = current_user.id` chặn trả `403/404`.", "**Luồng B (Đối soát tiền VIP — GĐ 4):** MoMo gọi `POST /webhooks/payment` → FastAPI tự băm lại payload bằng `MOMO_SECRET` (`HMAC-SHA256`) → lệch chữ ký trả ngay **`400`** | Khớp chữ ký + đúng `amount` + `Row Lock` `WHERE status='pending'` → chốt `paid` + mở VIP trong 1 ACID Tx!"],
    techChoice: {"pick": "`Argon2id` + `Access JWT` + `Refresh Token` (Redis TTL) + `Expo SecureStore` + `HMAC-SHA256`", "skip": "Lưu mật khẩu chữ thường/MD5, lưu JWT trong `AsyncStorage`, hoặc tin lời App báo 'em đã chuyển tiền rồi'", "why": "Chống lộ mật khẩu khi mất DB, hủy phiên đăng xuất tức thì qua Redis mà không thêm bảng SQL, và chặn 100% hacker giả mạo hóa đơn VIP.", "cost": "App phải viết logic tự dùng Refresh Token xin lại Access JWT mới khi hết hạn 15–30 phút."},
    analogy: "JWT giống chiếc thẻ từ khách sạn có đóng dấu chống giả (`Signature`): đi đâu cũng tự mở đúng cửa phòng mình (chống IDOR), nhưng cố sửa số phòng trên thẻ là chữ ký sai lệch và cửa khóa cứng ngay!",
    svg: `<svg viewBox="0 0 780 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn 3 phần JWT và 4 lớp bảo mật">
      <defs>
        <marker id="m14_gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fbbf24"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="234" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="31" fill="#fde68a" font-size="11" font-weight="700">1. GIẢI PHẪU 3 PHẦN CỦA THẺ JWT (NỐI NHAU BẰNG DẤU CHẤM '.')</text>
      <rect x="22" y="42" width="212" height="74" rx="8" fill="#4c0519" stroke="#fb7185"/><text x="128" y="63" fill="#fecdd3" font-size="10.8" font-weight="700" text-anchor="middle">Phần 1 · HEADER (Base64)</text><text x="128" y="83" fill="#fda4af" font-size="9.8" text-anchor="middle">{"alg": "HS256", "typ": "JWT"}</text><text x="128" y="102" fill="#e2e8f0" font-size="9.3" text-anchor="middle">Khai báo thuật toán ký</text>
      <text x="248" y="86" fill="#fde68a" font-size="22" font-weight="800" text-anchor="middle">.</text>
      <rect x="262" y="42" width="234" height="74" rx="8" fill="#27183d" stroke="#a855f7"/><text x="379" y="63" fill="#f3e8ff" font-size="10.8" font-weight="700" text-anchor="middle">Phần 2 · PAYLOAD (Base64)</text><text x="379" y="83" fill="#d8b4fe" font-size="9.8" text-anchor="middle">{"sub": "user_id", "exp": 15p}</text><text x="379" y="102" fill="#fcd34d" font-size="9.3" font-weight="700" text-anchor="middle">⚠️ Ai cũng đọc được → Cấm nhét mật khẩu!</text>
      <text x="510" y="86" fill="#fde68a" font-size="22" font-weight="800" text-anchor="middle">.</text>
      <rect x="524" y="42" width="234" height="74" rx="8" fill="#113326" stroke="#34d399"/><text x="641" y="63" fill="#d1fae5" font-size="10.8" font-weight="700" text-anchor="middle">Phần 3 · CHỮ KÝ (Signature)</text><text x="641" y="83" fill="#6ee7b7" font-size="9.8" text-anchor="middle">HMAC(Phần 1 + Phần 2, SECRET)</text><text x="641" y="102" fill="#ecfdf5" font-size="9.3" text-anchor="middle">Sửa 1 ký tự Payload → Chữ ký sai ngay!</text>

      <line x1="24" y1="130" x2="756" y2="130" stroke="#334155" stroke-dasharray="4 4"/>
      <text x="24" y="152" fill="#7dd3fc" font-size="11" font-weight="700">2. BỐN (4) LỚP KHIÊN BẢO MẬT ĐI TỪ ĐĂNG NHẬP → CHẶN XEM TRỘM → ĐỐI SOÁT TIỀN</text>
      <rect x="22" y="164" width="166" height="60" rx="7" fill="#131c2e" stroke="#38bdf8"/><text x="105" y="185" fill="#bae6fd" font-size="10.2" font-weight="700" text-anchor="middle">1. Mật khẩu: Argon2id</text><text x="105" y="205" fill="#cbd5e1" font-size="9.2" text-anchor="middle">Băm 1 chiều + Salt riêng</text>
      <line x1="188" y1="194" x2="206" y2="194" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#m14_gold)"/>
      <rect x="210" y="164" width="166" height="60" rx="7" fill="#131c2e" stroke="#34d399"/><text x="293" y="185" fill="#a7f3d0" font-size="10.2" font-weight="700" text-anchor="middle">2. Phiên: Access+Refresh</text><text x="293" y="205" fill="#cbd5e1" font-size="9.2" text-anchor="middle">Access ngắn · Refresh hủy được</text>
      <line x1="376" y1="194" x2="394" y2="194" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#m14_gold)"/>
      <rect x="398" y="164" width="166" height="60" rx="7" fill="#131c2e" stroke="#fb7185"/><text x="481" y="185" fill="#fecdd3" font-size="10.2" font-weight="700" text-anchor="middle">3. Quyền: Chống IDOR</text><text x="481" y="205" fill="#cbd5e1" font-size="9.2" text-anchor="middle">Soi đúng chủ ở mọi API</text>
      <line x1="564" y1="194" x2="582" y2="194" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#m14_gold)"/>
      <rect x="586" y="164" width="172" height="60" rx="7" fill="#131c2e" stroke="#fbbf24"/><text x="672" y="185" fill="#fde68a" font-size="10.2" font-weight="700" text-anchor="middle">4. Tiền: HMAC Webhook</text><text x="672" y="205" fill="#cbd5e1" font-size="9.2" text-anchor="middle">Server gọi Server + ACID</text>
    </svg>`,
    walkthrough: [
      "**Nửa trên (3 mảnh của JWT):** Phần 1 & 2 chỉ mã hóa `Base64` (ai cũng dịch đọc được!), sức mạnh chống giả nằm hoàn toàn ở **Phần 3 (`Signature`)** ký bằng `SECRET` giữ kín trên Server.",
      "**Nửa dưới (4 lớp khiên từ Trái → Phải):** ① Băm mật khẩu không thể dịch ngược → ② Cấp thẻ ngắn hạn + thẻ làm mới có thể hủy → ③ Soi đúng chủ ở mọi API chống IDOR → ④ Chỉ tin Webhook có chữ ký mật mã cho tiền thật!"
    ],
    anatomy: [
      { name: "1. Phân biệt `Base64` vs `Băm (Hash)` vs `Chữ ký (HMAC)`", desc: "**Base64** (Payload JWT) ai cũng dịch đọc được — tuyệt đối không bỏ mật khẩu vào! **Băm (`Argon2id`)** đi 1 chiều không thể dịch ngược. **Chữ ký (`HMAC`)** dùng khóa bí mật trên Server để phát hiện mọi hành vi giả mạo dữ liệu." },
      { name: "2. Tại sao cần cặp `Access Token` + `Refresh Token`?", desc: "Vì JWT là `Stateless` (không tra DB) nên đã cấp thì **không tự hủy trước hạn được**. Giải pháp chuẩn: `Access JWT` sống cực ngắn (15–30 phút) để kiểm nhanh, còn `Refresh Token` sống dài lưu trên **Redis (TTL)** — bấm Đăng xuất là xóa trên Redis hủy phiên ngay!" },
      { name: "3. Phân biệt `401 Unauthorized` vs `403 Forbidden` & Chống `IDOR`", desc: "`401` = chưa đăng nhập / thẻ hết hạn. `403` = đã đăng nhập hợp lệ NHƯNG cố sửa ID trên URL để xem trộm dữ liệu của người khác (**IDOR**)." }
    ],
    pitfalls: [
      { trap: "Lưu thẻ JWT vào bộ nhớ thường (`AsyncStorage`/`localStorage` không bảo vệ)", fix: "Trên di động bắt buộc lưu vào két phần cứng mã hóa **`SecureStore`** (Android Keystore / iOS Keychain)." },
      { trap: "Tin lời App báo 'Em đã thanh toán xong' mà không kiểm Webhook", fix: "Mọi giao dịch tiền thật chỉ được tin tín hiệu **Server-to-Server Webhook** có chữ ký `HMAC-SHA256` khớp số tiền và khóa dòng `WHERE status='pending'`." }
    ],
    application: {
      summary: "Lắp đủ 4 lớp khiên bảo mật chuẩn vào **Task 02, Task 03, Task 04 & Task 07 (Tab 08 & Tab 09)** của App Ghi Âm AI:",
      mapping: [
        { orig: "Lớp 1 · Băm mật khẩu (`Argon2id`)", ours: "Module `auth/` băm mật khẩu bằng `Argon2id` cất vào `users.password_hash`; chuẩn hóa `email.lower().strip()` và luôn trả lỗi chung `'Sai email hoặc mật khẩu'` để chống dò email." },
        { orig: "Lớp 2 · Access + Refresh Token", ours: "Cấp **`Access JWT (15–30p)`** + **`Refresh Token` lưu Redis kèm TTL** (giữ sạch 19 bảng SQL không phải đẻ thêm bảng `refresh_tokens`!). Trên Android cất vào **`Expo SecureStore`**." },
        { orig: "Lớp 3 · Chống IDOR ở mọi API", ours: "Mọi câu SQL trong `subjects/` kẹp **`AND user_id = current_user.id`**, còn trong `recordings/` bắt buộc `JOIN subjects` kẹp **`AND subjects.user_id = current_user.id`** lấy từ JWT — cấm tuyệt đối tin `user_id` do client tự gửi lên!" },
        { orig: "Lớp 4 · HMAC Webhook (GĐ 4)", ours: "Đối soát MoMo/VNPay ở Tab 08 kiểm đủ 3 điều kiện: ① Chữ ký `HMAC-SHA256`, ② Đúng `amount` gói cước, ③ `WHERE status='pending'` trong 1 ACID Transaction." }
      ],
      adaptations: [
        "**Chính sách riêng tư riêng của dự án (`Zero Raw Audio`):** Khi mở Web Share ở GĐ 2, link công khai `share_token` chỉ `SELECT ai_outputs` (Tóm tắt, Chi tiết, Mindmap) & `recording_questions` — **cắt sạch 100% cả `audio_url` (không cấp Presigned URL) lẫn `transcript_lines` (lời giảng thô)** ngay tại Server!"
      ]
    },
    quickCheck: {
      q: "Hacker cầm thẻ JWT của mình rồi giải mã `Base64` đổi `user_id` thành của người khác để xem trộm bài giảng — chuyện gì sẽ xảy ra?",
      a: "Server tính lại **Phần 3 (`Signature`)** bằng `SECRET` kín sẽ thấy **lệch chữ ký** và lập tức đá văng bằng mã **`401 Unauthorized`**!"
    },
    targetTabs: [
      { pageId: "p03b_seq_auth", label: "Áp dụng tại Tab 08 · Auth & HMAC →" },
      { pageId: "p07_flow", label: "Xem khiên IDOR tại Tab 09 →" }
    ]
  },
  {
    id: "tech_mobile_off",
    group: "grp_tech",
    primaryTab: "Tab 09",
    primaryPageId: "p07_flow",
    code: "CẤU TRÚC 08",
    title: "Cấu Trúc Mobile Offline-First, Foreground Service & Retry Backoff",
    tagline: "Kiến trúc chuẩn giúp ứng dụng di động bất tử trước 2 kẻ thù kinh điển: Hệ điều hành giết app chạy ngầm & Rớt mạng bất chợt.",
    whyExists: "Trên điện thoại thật, khóa màn hình 5 phút là Android tự tắt app chạy nền (`Doze Mode`), và bước vào giảng đường bê tông là mất sóng 4G! Nếu code kiểu *'thu xong gọi API gửi luôn'*, sinh viên sẽ mất trắng cả buổi học 90 phút. **Kiến trúc Offline-First** bảo đảm không bao giờ mất dữ liệu người dùng.",
    essenceReal: "Là **kiến trúc chống mất dữ liệu trên điện thoại Android** gồm 3 lớp nối tiếp: **`Foreground Service`** chống Android giết mic khi khóa màn hình 90p, **luật `Write-Before-Send`** cất chắc file `.m4a` + bản ghi `pending_uploads` vào **SQLite máy** trước khi đụng mạng, và **bộ tự đồng bộ `Exponential Backoff` + `client_uuid`**.",
    realFlow: ["**Bước 1 (Thu âm bền 90p):** Bấm Ghi âm → bật `FOREGROUND_SERVICE_MICROPHONE` ghim thông báo `'Đang ghi âm...'` → khóa màn hình bỏ túi Android vẫn thu liên tục.", "**Bước 2 (Lưu máy trước — `Write-Before-Send`):** Bấm Dừng → nén `.m4a` (~15MB), sinh mã chống trùng **`client_uuid`**, ghi bản ghi + mốc Bookmark vào `pending_uploads` (SQLite).", "**Bước 3 (Rẽ nhánh mạng):** Mất 4G giảng đường → giữ nguyên trên máy báo *'Đã lưu an toàn'*. Ra ngoài có mạng → tự gửi `POST /upload` kèm `client_uuid`; nếu lỗi mạng đợi giãn **`10s → 30s → 2p`** thử lại.", "**Bước 4 (Chốt xóa nháp):** Chỉ khi Server trả chắc chắn **`HTTP 202`** (nhờ `client_uuid` nên gửi lại cũng không trùng bài!) → App mới xóa file tạm / bản nháp trên máy!"],
    techChoice: {"pick": "Android `Foreground Service` + `expo-sqlite` (`Write-Before-Send`) + `Exponential Backoff (10s→30s→2p)` + `client_uuid`", "skip": "Thu âm xong gọi API upload thẳng từ RAM (rớt mạng mất trắng bài học 90 phút!)", "why": "Giảng đường đại học rất hay mất 4G và sinh viên luôn khóa màn hình bỏ túi — đây là rủi ro kỹ thuật số 1 của cả dự án.", "cost": "Bắt buộc test chạy thật trên điện thoại Android cầm tay khóa màn hình 90p (không thể chỉ test trên máy ảo PC)."},
    analogy: "Giống phóng viên đi vào vùng núi mất sóng: cứ thu âm cất chắc vào thẻ nhớ máy (Local SQLite) trước, ra đồng bằng có sóng mới tự gửi về tòa soạn — chỉ xóa thẻ nhớ sau khi tòa soạn xác nhận 'Đã nhận đủ!'.",
    svg: `<svg viewBox="0 0 780 232" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Mobile Offline-First và Exponential Backoff">
      <defs>
        <marker id="m15_gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#94a3b8"/></marker>
        <marker id="m15_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
        <marker id="m15_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#34d399"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="216" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="20" y="38" width="154" height="76" rx="9" fill="#4c0519" stroke="#fb7185"/><text x="97" y="64" fill="#fecdd3" font-size="10.5" font-weight="700" text-anchor="middle">1. Foreground Service</text><text x="97" y="84" fill="#fda4af" font-size="9.3" text-anchor="middle">Ghim thông báo OS</text><text x="97" y="100" fill="#fda4af" font-size="9.3" text-anchor="middle">Chống Doze Mode tắt</text>
      <line x1="174" y1="76" x2="204" y2="76" stroke="#94a3b8" stroke-width="2" marker-end="url(#m15_gray)"/>

      <rect x="208" y="38" width="154" height="76" rx="9" fill="#1e3a5f" stroke="#38bdf8"/><text x="285" y="64" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="middle">2. Lưu máy trước</text><text x="285" y="84" fill="#93c5fd" font-size="9.3" text-anchor="middle">File + SQLite cục bộ</text><text x="285" y="100" fill="#93c5fd" font-size="9.3" text-anchor="middle">+ Mã chống trùng UUID</text>
      <line x1="362" y1="76" x2="392" y2="76" stroke="#38bdf8" stroke-width="2" marker-end="url(#m15_cyan)"/>

      <rect x="396" y="38" width="174" height="76" rx="9" fill="#3b2610" stroke="#fbbf24"/><text x="483" y="64" fill="#fde68a" font-size="10.5" font-weight="700" text-anchor="middle">3. Bộ tự đồng bộ</text><text x="483" y="84" fill="#fef3c7" font-size="9.3" text-anchor="middle">Có sóng tự gửi bù</text><text x="483" y="100" fill="#fcd34d" font-size="9.3" text-anchor="middle">Lỗi → Backoff 10s→30s→2p</text>
      <line x1="570" y1="76" x2="600" y2="76" stroke="#34d399" stroke-width="2" marker-end="url(#m15_green)"/>

      <rect x="604" y="38" width="154" height="76" rx="9" fill="#14532d" stroke="#22c55e"/><text x="681" y="64" fill="#ecfdf5" font-size="10.5" font-weight="700" text-anchor="middle">4. Chốt Server ACK</text><text x="681" y="84" fill="#86efac" font-size="9.3" text-anchor="middle">Nhận HTTP 202 xác nhận</text><text x="681" y="100" fill="#86efac" font-size="9.3" text-anchor="middle">Mới xóa nháp trên máy!</text>

      <rect x="20" y="138" width="738" height="68" rx="8" fill="#131c2e" stroke="#a855f7"/>
      <text x="389" y="160" fill="#d8b4fe" font-size="10.5" font-weight="700" text-anchor="middle">⚡ TẠI SAO PHẢI CÓ EXPONENTIAL BACKOFF + IDEMPOTENCY KEY (client_uuid)?</text>
      <text x="389" y="180" fill="#e2e8f0" font-size="9.7" text-anchor="middle">• Exponential Backoff (giãn 10s → 30s → 2p): Không spam liên tục gây hao pin điện thoại và quá tải VPS!</text>
      <text x="389" y="197" fill="#cbd5e1" font-size="9.7" text-anchor="middle">• Idempotency Key (client_uuid): Rớt mạng ngay lúc Server vừa nhận, gửi lại lần 2 Server nhận ra mã cũ không tạo trùng!</text>
    </svg>`,
    walkthrough: [
      "**Bước 1 (`Foreground Service`):** Khai báo quyền chạy nổi để hệ điều hành không dám giết app khi người dùng tắt màn hình.",
      "**Bước 2 (`Lưu máy trước`):** Luật vàng **`Write-Before-Send`** — ghi chắc file + mã `client_uuid` vào `SQLite` máy trước khi đụng tới mạng.",
      "**Bước 3 → 4 (`Tự đồng bộ → Chỉ xóa khi nhận ACK`):** Rớt mạng cứ giữ nguyên nháp; có mạng tự gửi kèm giãn thời gian `Exponential Backoff (10s → 30s → 2p)`, chỉ xóa nháp SAU KHI Server báo `HTTP 202`!"
    ],
    anatomy: [
      { name: "1. Android `Foreground Service` chống `Doze Mode`", desc: "Hệ điều hành di động có **`Doze Mode`** tự đóng băng ứng dụng chạy nền sau vài phút để tiết kiệm pin. Khai báo **`Foreground Service`** (hiện thông báo ghim trên thanh trạng thái) báo hệ điều hành cấm giết tiến trình." },
      { name: "2. Luật `Write-Before-Send` với SQLite Cục bộ", desc: "**LUÔN ghi xong file + bản ghi hàng chờ vào SQLite trên máy TRƯỚC**, sau đó mới thử upload — và **CHỈ xóa bản nháp SAU KHI Server chốt ACK (`HTTP 202`)**." },
      { name: "3. `Exponential Backoff` (`10s → 30s → 2p`) & `Idempotency Key` (`client_uuid`)", desc: "• **`Exponential Backoff`:** Mỗi lần gửi lỗi, tăng dần thời gian nghỉ (`10s → 30s → 2p`) để không đốt sạch pin điện thoại và không spam server khi mạng chập chờn.\n• **`Idempotency Key` (`client_uuid`):** Gắn 1 mã duy nhất cho từng bản ghi ngay khi bấm Dừng — nếu lần 1 Server đã nhận nhưng rớt mạng lúc trả về, lần 2 gửi lại Server thấy trùng `client_uuid` sẽ trả `202` luôn không tạo bản trùng!" }
    ],
    pitfalls: [
      { trap: "Chỉ test tính năng chạy nền trên máy ảo PC (Emulator)", fix: "Máy ảo không siết pin gắt như điện thoại thật (Xiaomi/Samsung/Oppo) — bắt buộc test chạy thật trên máy cầm tay và khóa màn hình!" }
    ],
    application: {
      summary: "Lắp nguyên khuôn Mobile Offline-First vào **Task 10 (Ứng dụng Android Expo TS · Tab 01 & Tab 09)**:",
      mapping: [
        { orig: "Foreground Service", ours: "Khai báo quyền `FOREGROUND_SERVICE_MICROPHONE` trên Android kèm thông báo ghim `'Đang ghi âm bài giảng...'` để thu bền suốt **90 phút** kể cả khi sinh viên tắt màn hình." },
        { orig: "Đệm SQLite Offline (Tab 07 & Tab 09)", ours: "Khi bấm Dừng, App nén ngay thành `.m4a` (~15MB) + chốt `recorded_at` & `client_uuid`; nếu giảng đường mất 4G thì cất ngay vào bảng `pending_uploads` của **`expo-sqlite`** kèm danh sách mốc Bookmark (đổ vào `flagged_segments`)!" },
        { orig: "Sync Engine (`Exponential Backoff`)", ours: "Mất sóng giảng đường → App báo *'Đã lưu an toàn trên máy'*. Khi ra ngoài có 4G/Wi-Fi, tự thử gửi lại theo bậc **`10s → 30s → 2p`** (`Exponential Backoff`) kèm `client_uuid` cho đến khi nhận **`HTTP 202`** mới xóa file tạm / bản nháp SQLite!" }
      ],
      adaptations: [
        "**Tổ chức code Frontend sạch ngang Backend:** Chia `mobile/src/features/` (`auth/`, `subjects/`, `recording/`, `lecture-detail/`) **cấm import chéo**, còn SQLite helper & API client gom về `mobile/src/shared/`."
      ]
    },
    quickCheck: {
      q: "Nếu điện thoại vừa gửi xong file `.m4a` lên Server nhưng bị rớt mạng đúng lúc Server đang trả về `HTTP 202`, thì khi App tự gửi lại lần 2 làm sao để không sinh ra 2 buổi học giống hệt nhau?",
      a: "Nhờ mã **`Idempotency Key` (`client_uuid`)** sinh sẵn trên điện thoại khi bấm Dừng và lưu cột `UNIQUE` trong bảng `recordings` — lần 2 gửi lên Server thấy trùng `client_uuid` nên trả ngay `202` bài cũ mà không tạo bản trùng!"
    },
    targetTabs: [
      { pageId: "p07_flow", label: "Áp dụng tại Tab 09 · Flowchart Offline →" },
      { pageId: "p06_story", label: "Xem Rủi Ro Số 1 tại Tab 01 →" }
    ]
  },
  {
    id: "tech_ai_rag",
    group: "grp_tech",
    primaryTab: "Tab 10",
    primaryPageId: "p05_dflow",
    code: "CẤU TRÚC 09",
    title: "Cấu Trúc Dây Chuyền AI (VRAM Subprocess · Quantization) & RAG",
    tagline: "Kiến trúc gốc để chạy nhiều mô hình AI nặng trên phần cứng giới hạn VRAM (xả bộ nhớ bằng Subprocess + nén Quantization) và mô hình RAG chống AI bịa kiến thức.",
    whyExists: "2 bài toán chết người khi làm AI thực chiến: ① Nạp cùng lúc 2 model AI lên card 8GB sẽ văng lỗi **`CUDA OOM`** sập máy ngay lập tức (ngay cả gọi `gc.collect()` trong Python cũng không nhả sạch VRAM!); ② Đưa cả 15 buổi học vào LLM vừa đắt tiền vừa khiến AI bịa kiến thức! Giải pháp là **Subprocess + Quantization** và **RAG**.",
    essenceReal: "Là **kỷ luật vận hành AI trên card GPU 8GB VRAM tại nhà**: tách Trạm 2 (`PhoWhisper ~2GB`) chạy trong **`subprocess` độc lập** rồi tắt hẳn tiến trình để OS xả sạch VRAM về `0GB` trước khi nạp Trạm 3 (`Qwen2.5-7B nén 4-bit ~5.7GB`), sau đó ép đầu ra Trạm 4 qua **`Pydantic`** lưu DB sạch *(và lên GĐ 3 nối sang **`RAG + Qdrant`** tạo đề thi)*.",
    realFlow: ["**Bước 1 (Trạm 1 CPU):** Tải `.m4a` về `/tmp` → `Silero VAD` (~5MB CPU) cắt đoạn im lặng >500ms, gom cụm ≤20s & lập `Offset Map`.", "**Bước 2 (Trạm 2 `subprocess` → Xả về `0GB`):** Chạy `subprocess` nạp PhoWhisper (`INT8`, ~2GB VRAM) + mớm `subject_keywords` → bóc chữ kèm mốc giây → cộng bù `Offset Map` → **tắt hẳn tiến trình con trả sạch VRAM về `0GB`**.", "**Bước 3 (Trạm 3 & 4 → Kiểm khuôn):** Nạp Qwen2.5-7B `4-bit` (~5.7GB < 8GB, `temp=0.1`) dọn từ đệm & sửa chữ → Trạm 4 LLM API chia khúc `≤15p` sinh 4 Tab → kiểm **`Pydantic`** → `COMMIT` 1 ACID Tx 4 bảng → `finally` xóa sạch `/tmp`.", "**Bước 4 (Mở rộng GĐ 3 — RAG):** Lấy 10–15 buổi sạch đã lưu ở DB trên cắt đoạn (`Chunk`) → số hóa (`Embedding`) lưu Qdrant → rút Top 20–30 đoạn trọng tâm sinh đề thi thử không bịa."],
    techChoice: {"pick": "Hybrid AI: Trạm 1–3 chạy cục bộ trên PC GPU 8GB (`subprocess` + nén `4-bit`, phí ~0đ) + Trạm 4 gọi LLM API giá rẻ (`Prompt V5`)", "skip": "Nạp 2 model chung 1 tiến trình Python (văng `CUDA OOM`) hoặc gửi thẳng audio thô lên API trả phí đắt đỏ", "why": "Vừa né sạch lỗi tràn 8GB VRAM, vừa triệt tiêu 95% chi phí xử lý âm thanh, lại vẫn giữ chất lượng Mindmap & Câu hỏi đỉnh cao ở Trạm 4.", "cost": "Tốc độ xử lý tuần tự 6–8 phút/buổi trên 1 card 8GB (vẫn đạt chuẩn SLA ≤10 phút)."},
    analogy: "Card GPU VRAM nhỏ giống mặt bàn bếp gọn: không đặt cùng lúc 2 cái nồi lớn được — phải nấu xong nồi 1, nhấc hẳn nồi 1 khỏi bàn (tắt tiến trình trả sạch 0GB) rồi mới đặt nồi 2 lên!",
    svg: `<svg viewBox="0 0 780 288" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn quản lý VRAM AI Pipeline MVP và Mở rộng RAG GĐ 3">
      <defs>
        <marker id="m16_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
        <marker id="m16_ind" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#818cf8"/></marker>
        <marker id="m16_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#34d399"/></marker>
        <marker id="m16_rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fb7185"/></marker>
        <marker id="m16_gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fbbf24"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="272" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="30" fill="#d8b4fe" font-size="10.6" font-weight="700">1. DÂY CHUYỀN AI LÕI MVP (TAB 10 · SUBPROCESS XẢ SẠCH VRAM + NÉN QUANTIZATION)</text>
      <line x1="24" y1="46" x2="756" y2="46" stroke="#fb7185" stroke-width="1.5" stroke-dasharray="6 4"/>
      <text x="750" y="42" fill="#fda4af" font-size="9.2" font-weight="700" text-anchor="end">Giới hạn cứng 8GB VRAM (Vượt trần = CUDA OOM sập máy!)</text>
      <rect x="24" y="94" width="124" height="36" rx="6" fill="#1e293b" stroke="#38bdf8"/><text x="86" y="116" fill="#bae6fd" font-size="9.8" font-weight="700" text-anchor="middle">Bước 1: Tiền xử lý</text>
      <line x1="148" y1="112" x2="164" y2="112" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#m16_cyan)"/>
      <rect x="168" y="80" width="146" height="50" rx="6" fill="#113326" stroke="#34d399"/><text x="241" y="102" fill="#d1fae5" font-size="9.8" font-weight="700" text-anchor="middle">Bước 2: Model A (INT8)</text><text x="241" y="119" fill="#6ee7b7" font-size="9" text-anchor="middle">Chạy Subprocess riêng</text>
      <line x1="314" y1="112" x2="328" y2="112" stroke="#fb7185" stroke-width="1.8" marker-end="url(#m16_rose)"/>
      <rect x="332" y="104" width="76" height="24" rx="4" fill="#4c0519" stroke="#fb7185"/><text x="370" y="120" fill="#fecdd3" font-size="9" font-weight="700" text-anchor="middle">TẮT → 0GB</text>
      <line x1="408" y1="112" x2="422" y2="112" stroke="#34d399" stroke-width="1.8" marker-end="url(#m16_green)"/>
      <rect x="426" y="54" width="160" height="76" rx="6" fill="#27183d" stroke="#a855f7"/><text x="506" y="82" fill="#f3e8ff" font-size="10" font-weight="700" text-anchor="middle">Bước 3: Model B (4-bit)</text><text x="506" y="100" fill="#d8b4fe" font-size="9" text-anchor="middle">Nén Quantization vừa trần</text><text x="506" y="116" fill="#cbd5e1" font-size="8.8" text-anchor="middle">Temp thấp (chống bịa)</text>
      <line x1="586" y1="112" x2="600" y2="112" stroke="#34d399" stroke-width="1.8" marker-end="url(#m16_green)"/>
      <rect x="604" y="80" width="152" height="50" rx="6" fill="#3b2610" stroke="#fbbf24"/><text x="680" y="102" fill="#fef3c7" font-size="9.8" font-weight="700" text-anchor="middle">Bước 4: Kiểm khuôn</text><text x="680" y="119" fill="#fcd34d" font-size="9" text-anchor="middle">Pydantic → Lưu DB sạch</text>

      <path d="M 680 130 L 680 156 L 90 156 L 90 198" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#m16_gold)"/>
      <text x="390" y="151" fill="#fde68a" font-size="9" font-weight="700" text-anchor="middle">Lên GĐ 3 (Thi thử): Lấy chính 10–15 buổi học sạch từ DB trên đem nhúng sang dây chuyền RAG bên dưới ↓</text>

      <text x="112" y="185" fill="#7dd3fc" font-size="10.6" font-weight="700">2. MỞ RỘNG GĐ 3 · KIẾN TRÚC RAG (TRA CỨU NGỮ NGHĨA RỒI MỚI ĐƯA LLM TẠO ĐỀ THI)</text>
      <rect x="22" y="202" width="136" height="58" rx="7" fill="#0c2d48" stroke="#38bdf8"/><text x="90" y="225" fill="#f8fafc" font-size="10.2" font-weight="700" text-anchor="middle">1. Cắt đoạn (Chunk)</text><text x="90" y="243" fill="#93c5fd" font-size="9.1" text-anchor="middle">Tách bài sạch thành khúc</text>
      <line x1="158" y1="231" x2="180" y2="231" stroke="#38bdf8" stroke-width="2" marker-end="url(#m16_cyan)"/>
      <rect x="184" y="202" width="146" height="58" rx="7" fill="#1e1b38" stroke="#818cf8"/><text x="257" y="225" fill="#f8fafc" font-size="10.2" font-weight="700" text-anchor="middle">2. Số hóa (Embedding)</text><text x="257" y="243" fill="#c7d2fe" font-size="9.1" text-anchor="middle">Đổi chữ → Dãy số Vector</text>
      <line x1="330" y1="231" x2="352" y2="231" stroke="#818cf8" stroke-width="2" marker-end="url(#m16_ind)"/>
      <rect x="356" y="202" width="164" height="58" rx="7" fill="#113326" stroke="#34d399"/><text x="438" y="225" fill="#f8fafc" font-size="10.2" font-weight="700" text-anchor="middle">3. Kho Vector DB</text><text x="438" y="243" fill="#6ee7b7" font-size="9.1" text-anchor="middle">Tìm Top-K đoạn sát ý nhất</text>
      <line x1="520" y1="231" x2="542" y2="231" stroke="#34d399" stroke-width="2" marker-end="url(#m16_green)"/>
      <rect x="546" y="202" width="212" height="58" rx="7" fill="#3b2610" stroke="#fbbf24"/><text x="652" y="225" fill="#fef3c7" font-size="10.2" font-weight="700" text-anchor="middle">4. LLM Sinh Đề Có Nguồn</text><text x="652" y="243" fill="#fcd34d" font-size="9.1" text-anchor="middle">Chỉ dựa trên Top-K đó (cấm bịa!)</text>
    </svg>`,
    walkthrough: [
      "**Nửa trên — MVP chạy thật tại Tab 10 (`Kỷ luật 8GB VRAM`):** Chạy Model A (`PhoWhisper`) trong `Subprocess` riêng → **Tắt hẳn tiến trình xả VRAM về `0GB`** → mới nạp Model B (`Qwen 4-bit`) vừa khít dưới đường đỏ giới hạn → kiểm khuôn `Pydantic` rồi lưu DB sạch!",
      "**Mũi tên vàng nét đứt (Nối MVP → GĐ 3):** Tab 10 MVP dừng ở việc lưu DB sạch từng buổi; sang **GĐ 3 (Phòng thi thử)**, hệ thống lấy chính 10–15 buổi sạch đã lưu ở DB trên đưa vào dây chuyền **RAG** bên dưới.",
      "**Nửa dưới — Mở rộng GĐ 3 (`RAG 1 → 2 → 3 → 4`):** Cắt đoạn (`Chunking`) → đổi thành số (`Embedding`) → cất vào `Qdrant Vector DB` → khi tạo đề thi chỉ lôi đúng Top-K đoạn trọng tâm mớm cho LLM!"
    ],
    anatomy: [
      { name: "1. Cô lập VRAM bằng `Subprocess` (thay vì `gc.collect()`)", desc: "Các framework GPU (PyTorch/CUDA) thường giữ lại bộ nhớ đã cấp phát dù biến Python đã bị xóa. Chạy Model A trong 1 **tiến trình hệ điều hành con (`subprocess`)** đảm bảo khi tiến trình tắt, hệ điều hành thu hồi sạch 100% VRAM về `0GB`!" },
      { name: "2. Kỹ thuật nén `Quantization` (`INT8 / 4-bit`)", desc: "Giảm độ chính xác trọng số từ 16-bit xuống 4-bit/8-bit giúp thu nhỏ kích thước mô hình gấp 3–4 lần (14GB → ~5.7GB) mà chất lượng giữ lại > 97%." },
      { name: "3. Cấu trúc `RAG` (GĐ 3 — Tra cứu ngữ nghĩa rồi mới hỏi LLM)", desc: "Thay vì nhồi hàng trăm trang tài liệu vượt giới hạn context của LLM, `RAG` cắt đoạn (`Chunking`) → đổi thành `Vector` (`Embedding`) lưu vào `Vector DB` → mỗi lần hỏi chỉ rút đúng `Top-K` đoạn sát ý nhất đưa cho AI kèm yêu cầu trích nguồn." }
    ],
    pitfalls: [
      { trap: "Tin mù quáng chuỗi JSON do LLM sinh ra", fix: "LLM có thể quên ngoặc hoặc bịa số liệu → bắt buộc ép qua cổng kiểm chuẩn **`Schema Validator` (`Pydantic`)** trước khi lưu vào Database." },
      { trap: "Quên dọn file tạm trong `/tmp` khi Pipeline văng lỗi", fix: "Đặt lệnh xóa file tạm trong khối **`finally`** để dù thành công hay lỗi thì ổ cứng máy Worker không bao giờ bị đầy tràn." }
    ],
    application: {
      summary: "Lắp chuẩn cô lập VRAM + Quantization + RAG vào **4 Trạm AI trên PC 8GB VRAM (Tab 10 & Task 05–07)** của App Ghi Âm AI:",
      mapping: [
        { orig: "Bước 1 · Tiền xử lý", ours: "**Trạm 1 · Silero VAD (~5MB CPU):** Cắt bỏ đoạn im lặng giữa buổi giảng nhưng lưu **`Offset Map`** để cộng bù lại đúng mốc mili-giây gốc!" },
        { orig: "Bước 2 · Model A (`INT8` + `Subprocess`)", ours: "**Trạm 2 · PhoWhisper (`faster-whisper int8`, ~2.0GB):** Chạy trong `subprocess` riêng bóc lời Việt–Anh kèm mốc thời gian, xong việc tắt tiến trình xả sạch VRAM về **`0GB`**!" },
        { orig: "Bước 3 · Model B (`4-bit Quantization`)", ours: "**Trạm 3 · Qwen2.5-7B 4-bit (~5.7GB < 8GB):** Lọc bỏ từ đệm ('ờ, à, thì, là'), thêm dấu câu & dùng `subject_keywords` sửa chữ nghe nhầm theo ID dòng ở `temperature=0.1` (giữ 100% mốc giây, cấm bịa thêm ý)." },
        { orig: "Bước 4 · Kiểm khuôn (`Schema Validator`)", ours: "**Trạm 4 · LLM API (`Prompt V5`) + `Pydantic`:** Cắt bài theo từng khúc ≤15p để không mờ chi tiết, sinh đủ 4 Tab (*Tóm tắt · Chi tiết · Mindmap JSON · Câu hỏi*), qua KCS `Pydantic` rồi `COMMIT` 1 lượt." },
        { orig: "Kiến trúc `RAG` (GĐ 3 — Thi thử)", ours: "Nhúng 10–15 buổi học của cả môn vào **Qdrant Vector DB** → khi sinh viên bấm *'Tạo đề thi thử'*, RAG rút Top 20–30 đoạn trọng tâm sinh đề kèm chỉ điểm chương yếu (`weak_chapters_json`)." }
      ],
      adaptations: [
        "**Chừa khe linh hoạt giữa Local vs Cloud:** Trạm 1–3 chạy miễn phí tại PC nhà (0đ phí bóc băng), chỉ Trạm 4 gọi LLM API giá rẻ (vài trăm đồng/buổi) để chất lượng Mindmap & Câu hỏi đạt đỉnh!"
      ]
    },
    quickCheck: {
      q: "Tại sao Trạm 2 (PhoWhisper) phải chạy trong 1 `subprocess` riêng thay vì gọi `del model` và `gc.collect()` ngay trong cùng tiến trình Python?",
      a: "Vì PyTorch/CUDA hay giữ lại bộ nhớ cache trên card GPU dù biến Python đã xóa — chỉ khi **tắt hẳn tiến trình hệ điều hành (`subprocess` exit)** thì OS mới thu hồi sạch 100% VRAM về `0GB` để Trạm 3 (`5.7GB`) không bị tràn trần 8GB!"
    },
    targetTabs: [
      { pageId: "p05_dflow", label: "Áp dụng ngay tại Tab 10 · Data Flow AI →" },
      { pageId: "p02b_db_ext", label: "Xem bảng Thi thử RAG tại Tab 05 →" }
    ]
  },
  {
    id: "tech_infra_scale",
    group: "grp_tech",
    primaryTab: "Tab 11",
    primaryPageId: "p08_deploy",
    code: "CẤU TRÚC 10",
    title: "Cấu Trúc Mạng Docker/VPN & 6 Viên Gạch Scale Triệu Người",
    tagline: "Toàn bộ lộ trình tiến hóa hạ tầng: từ mạng kín Docker Bridge + đường hầm WireGuard VPN 1 chiều đang chạy thật ở MVP (Tab 11) đến 6 viên gạch mở rộng triệu người (CDN · LB · Stateless · Replica · Sharding · Sentinel · Circuit Breaker).",
    whyExists: "Hai nỗi đau thực tế về hạ tầng: ① Khi mới dựng MVP trên VPS + PC nhà, nếu mở bừa cổng DB (`:5432`) hay cổng modem gia đình ra Internet là bị hacker quét sập ngay! ② Khi người dùng tăng gấp 100 lần, 1 máy đơn lẻ sẽ chạm trần CPU/RAM! Hiểu đúng **Mạng Docker kín + VPN 1 chiều** (để triển khai thật ở Tab 11) nối tiếp sang **6 viên gạch Scale** giúp bạn vừa chạy an toàn hôm nay vừa tự tin phỏng vấn Big Tech.",
    essenceReal: "Gồm 2 lớp nối tiếp: **(1) Hạ tầng chạy thật ở MVP (Tab 11):** `Docker Compose` đóng 6 container vào **mạng Bridge nội bộ kín** trên 1 Cloud VPS + **PC GPU nhà** chủ động nối đường hầm **`WireGuard VPN 1 chiều`** (`UDP :51820`); **(2) Lộ trình nâng cấp** khi lên 10k–1M user nhờ thiết kế `Stateless` ngay từ ngày 1.",
    realFlow: ["**Luồng 1 — Vào VPS (Internet → Docker kín):** Mọi request từ 4G chỉ chạm được duy nhất cổng `Nginx :443` → Nginx chuyển vào mạng Docker nội bộ kín (`ghiam_backend:8000` → `postgres:5432`, `redis:6379`, `minio:9000` đều khóa tuyệt đối khỏi Internet, dữ liệu ghi ra 3 `Named Volume`).", "**Luồng 2 — Nối PC GPU tại nhà (Vượt CGNAT):** PC nhà chủ động gọi 1 chiều tới `UDP :51820` trên VPS dựng hầm mã hóa **WireGuard** → qua hầm đó PC gọi thẳng IP nội bộ của `Redis/MinIO/Postgres` mà **không mở 1 cổng nào trên modem nhà**.", "**Luồng 3 — Khi đông khách (10k → 1M user):** Nhờ `FastAPI Stateless` + `Redis` + `MinIO S3`, lần lượt bật thêm CDN → nhân bản nhiều container API sau `Load Balancer` → thêm PC GPU thứ 2 → bật `Read Replica` & `Sentinel / Circuit Breaker` mà không phải viết lại code lõi!"],
    techChoice: {"pick": "MVP: 1 VPS Docker Compose (mạng Bridge kín + 3 Volume) + 1 PC GPU nhà qua WireGuard VPN 1 chiều", "skip": "Triển khai Kubernetes / nhiều server ngay ở MVP hoặc mở thẳng cổng modem nhà / cổng `:5432` ra Internet", "why": "Chi phí cực thấp (~150k/tháng cho VPS, ~0đ GPU), bảo mật kín chuẩn sản xuất (chỉ mở `:443` & `:51820`), nhưng kiến trúc `Stateless` vẫn sẵn sàng mở rộng lớn sau này.", "cost": "1 VPS là điểm đơn (SPOF) ở MVP — kiểm soát bằng sao lưu `pg_dump` 2h sáng & Docker tự khởi động lại."},
    analogy: "MVP giống 1 quán ăn khóa chặt cửa bếp bằng 1 cửa trước duy nhất (`Nginx :443`), đầu bếp nhà nối điện thoại nội bộ lên quán (`WireGuard VPN`). Khi thành chuỗi 1 triệu khách (`Scale`), bạn thêm lễ tân chia bàn (`Load Balancer`), mở thêm 3 bếp phụ (`Read Replica`) và chia chi nhánh theo quận (`Sharding + Hash Ring`)!",
    svg: `<svg viewBox="0 0 780 374" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc mạng Docker VPN MVP và 6 viên gạch Scale triệu người">
      <defs>
        <marker id="m17_cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#38bdf8"/></marker>
        <marker id="m17_ind" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#818cf8"/></marker>
        <marker id="m17_gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#fbbf24"/></marker>
        <marker id="m17_green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#34d399"/></marker>
        <marker id="m17_purp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#a855f7"/></marker>
      </defs>
      <rect x="8" y="8" width="764" height="358" rx="12" fill="#0b1220" stroke="#334155"/>

      <text x="24" y="30" fill="#6ee7b7" font-size="10.6" font-weight="700">1. HẠ TẦNG MVP CHẠY THẬT (TAB 11 · MẠNG DOCKER KÍN + ĐƯỜNG HẦM WIREGUARD VPN 1 CHIỀU)</text>
      <rect x="20" y="42" width="112" height="58" rx="8" fill="#4c0519" stroke="#fb7185" stroke-dasharray="4 3"/><text x="76" y="66" fill="#fecdd3" font-size="10" font-weight="700" text-anchor="middle">Internet</text><text x="76" y="84" fill="#fda4af" font-size="8.8" text-anchor="middle">Chỉ chạm :443</text>
      <line x1="132" y1="71" x2="154" y2="71" stroke="#fbbf24" stroke-width="2" marker-end="url(#m17_gold)"/>
      <rect x="158" y="42" width="334" height="58" rx="8" fill="#113326" stroke="#34d399"/><text x="325" y="63" fill="#d1fae5" font-size="10.2" font-weight="700" text-anchor="middle">Cloud VPS · Mạng Docker Bridge Kín</text><text x="325" y="81" fill="#6ee7b7" font-size="8.9" text-anchor="middle">Nginx (:443) → FastAPI · Postgres · Redis · MinIO (+ Volume)</text>
      <line x1="572" y1="71" x2="496" y2="71" stroke="#a855f7" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#m17_purp)"/><text x="534" y="62" fill="#d8b4fe" font-size="8.8" font-weight="700" text-anchor="middle">VPN 1 chiều</text><text x="534" y="86" fill="#c4b5fd" font-size="8.4" text-anchor="middle">UDP :51820</text>
      <rect x="576" y="42" width="184" height="58" rx="8" fill="#1e1b38" stroke="#818cf8"/><text x="668" y="64" fill="#e0e7ff" font-size="10" font-weight="700" text-anchor="middle">PC GPU Tại Nhà (8GB)</text><text x="668" y="82" fill="#c7d2fe" font-size="8.8" text-anchor="middle">Tự nối ra · 0 mở port modem</text>

      <line x1="390" y1="100" x2="390" y2="122" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#m17_gold)"/>
      <text x="404" y="116" fill="#fde68a" font-size="9" font-weight="700">Đông khách (10k → 1M): Giữ code Stateless &amp; bật 6 Viên Gạch ↓</text>

      <line x1="20" y1="128" x2="760" y2="128" stroke="#334155" stroke-dasharray="4 4"/>
      <text x="24" y="148" fill="#fde68a" font-size="10.6" font-weight="700">2. LỘ TRÌNH MỞ RỘNG CHUẨN BIG TECH (HIGH-SCALE · 10.000 → 1.000.000+ USERS)</text>
      <rect x="20" y="160" width="106" height="54" rx="8" fill="#0c2d48" stroke="#38bdf8"/><text x="73" y="184" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="middle">1M Người dùng</text><text x="73" y="202" fill="#93c5fd" font-size="9.2" text-anchor="middle">Mobile &amp; Web</text>
      <line x1="126" y1="187" x2="150" y2="187" stroke="#38bdf8" stroke-width="2" marker-end="url(#m17_cyan)"/>
      <rect x="154" y="160" width="110" height="54" rx="8" fill="#1e1b38" stroke="#818cf8"/><text x="209" y="182" fill="#e0e7ff" font-size="10.5" font-weight="700" text-anchor="middle">1. Mạng CDN</text><text x="209" y="200" fill="#c7d2fe" font-size="9.2" text-anchor="middle">Gánh file tĩnh</text>
      <line x1="264" y1="187" x2="288" y2="187" stroke="#818cf8" stroke-width="2" marker-end="url(#m17_ind)"/>
      <rect x="292" y="160" width="140" height="54" rx="8" fill="#3b2610" stroke="#fbbf24"/><text x="362" y="182" fill="#fde68a" font-size="10.5" font-weight="700" text-anchor="middle">2. Chia tải (LB)</text><text x="362" y="200" fill="#fef3c7" font-size="9.2" text-anchor="middle">Round-Robin / LeastConn</text>
      <line x1="432" y1="187" x2="458" y2="187" stroke="#fbbf24" stroke-width="2" marker-end="url(#m17_gold)"/>
      <rect x="462" y="156" width="136" height="62" rx="8" fill="#113326" stroke="#34d399"/><text x="530" y="176" fill="#d1fae5" font-size="10.4" font-weight="700" text-anchor="middle">N Máy Stateless</text><text x="530" y="193" fill="#6ee7b7" font-size="9.1" text-anchor="middle">API 1 · API 2 · API N</text><text x="530" y="209" fill="#fca5a5" font-size="8.6" text-anchor="middle">+ Cầu dao Circuit Breaker</text>
      <line x1="598" y1="187" x2="622" y2="187" stroke="#34d399" stroke-width="2" marker-end="url(#m17_green)"/>
      <rect x="626" y="156" width="134" height="62" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="693" y="176" fill="#fef3c7" font-size="10.2" font-weight="700" text-anchor="middle">3. Cụm Cache</text><text x="693" y="193" fill="#fcd34d" font-size="9.1" text-anchor="middle">+ Sentinel tự chuyển</text><text x="693" y="209" fill="#cbd5e1" font-size="8.6" text-anchor="middle">Phiên &amp; Hàng đợi chung</text>

      <rect x="20" y="234" width="360" height="120" rx="9" fill="#131c2e" stroke="#60a5fa"/>
      <text x="200" y="256" fill="#93c5fd" font-size="10.5" font-weight="700" text-anchor="middle">4. MỞ RỘNG DATABASE: REPLICA &amp; SHARDING</text>
      <text x="34" y="278" fill="#e2e8f0" font-size="9.8">• <tspan fill="#86efac" font-weight="700">Read Replica (Bản đọc):</tspan> 1 máy Chính GHI → nhân bản</text>
      <text x="44" y="294" fill="#cbd5e1" font-size="9.5">sang 3 máy Phụ chuyên ĐỌC (gánh 90% lưu lượng đọc).</text>
      <text x="34" y="316" fill="#e2e8f0" font-size="9.8">• <tspan fill="#fde68a" font-weight="700">Sharding + Vòng băm (Hash Ring):</tspan> Hết ổ đĩa → cắt</text>
      <text x="44" y="332" fill="#cbd5e1" font-size="9.5">ngang bảng theo user_id chia đều lên nhiều máy DB!</text>

      <rect x="398" y="234" width="362" height="120" rx="9" fill="#131c2e" stroke="#a855f7"/>
      <text x="579" y="256" fill="#d8b4fe" font-size="10.5" font-weight="700" text-anchor="middle">5. CHỐNG SẬP &amp; TỰ PHỤC HỒI (HIGH AVAILABILITY)</text>
      <text x="412" y="278" fill="#e2e8f0" font-size="9.8">• <tspan fill="#fcd34d" font-weight="700">Redis Sentinel (Tự chuyển):</tspan> Máy chính chết → tự bầu</text>
      <text x="422" y="294" fill="#cbd5e1" font-size="9.5">máy phụ lên thay trong vài giây (không gián đoạn).</text>
      <text x="412" y="316" fill="#e2e8f0" font-size="9.8">• <tspan fill="#fca5a5" font-weight="700">Circuit Breaker (Cầu dao):</tspan> Đối tác lỗi liên tiếp → tự</text>
      <text x="422" y="332" fill="#cbd5e1" font-size="9.5">ngắt tạm 30s trả fallback, không kéo sập toàn hệ thống!</text>
    </svg>`,
    walkthrough: [
      "**Khung 1 — Hạ tầng MVP đang chạy thật (Tab 11):** Toàn bộ Backend + 3 Kho nằm kín trong **Mạng Docker Bridge** (chỉ duy nhất `Nginx :443` mở ra Internet), còn **PC GPU ở nhà** tự chủ động gọi đường hầm **`WireGuard VPN 1 chiều`** lên VPS nên không cần mở port modem gia đình!",
      "**Khung 2 (Hàng trên `1 → 2 → N Máy Stateless → 3`):** Khi lên 10k–1M người dùng, gắn thêm CDN gánh file tĩnh → Load Balancer chia đều khách vào N máy Backend `Stateless` giống hệt nhau → mọi phiên đăng nhập để chung trên Cụm Cache.",
      "**Khung 2 (Hộp xanh & hộp tím bên dưới):** Bật **`Read Replica`** gánh 90% lượt đọc trước, cực lớn mới cắt **`Sharding + Hash Ring`**; chống sập bằng **`Redis Sentinel`** & **`Circuit Breaker`**!"
    ],
    anatomy: [
      { name: "1. Mạng Docker Bridge Kín (`Internal Network`) & Đường hầm `WireGuard VPN 1 chiều`", desc: "• **Docker Internal Network:** Các container (`FastAPI`, `Postgres`, `Redis`, `MinIO`) gọi nhau bằng **tên dịch vụ nội bộ** (`postgres:5432`, `redis:6379`) và **không ánh xạ `ports:` ra ngoài Internet** — khóa kín 100% bề mặt tấn công.\n• **WireGuard VPN 1 chiều (`UDP :51820`):** Mạng gia đình thường bị nhà mạng khóa sau **`CGNAT`** (không có IP công khai). PC GPU nhà chủ động mở đường hầm mã hóa gọi ra IP tĩnh của Cloud VPS → nối thông mạng nội bộ như đặt cùng phòng máy mà **không mở bất kỳ cổng nào trên modem nhà**!" },
      { name: "2. `Load Balancer` & Máy chủ `Stateless` (Ngang vs Dọc)", desc: "Tăng RAM/CPU 1 máy gọi là **`Vertical Scaling`** (dễ nhưng chạm trần). Nhân bản 1 Server thành N Server giống hệt nhau đặt sau **`Load Balancer`** gọi là **`Horizontal Scaling`** — điều kiện bắt buộc: Server phải **`Stateless`** (không cất phiên đăng nhập trên RAM máy lẻ mà đẩy sang Redis dùng chung!)." },
      { name: "3. `Read Replica` · `Sharding` · `Consistent Hashing` (`Hash Ring`)", desc: "• **`Read Replica`:** Tách Đọc sang các máy phụ (làm trước vì dễ và gánh 90% tải).\n• **`Sharding`:** Cắt ngang bảng khổng lồ thành nhiều mảnh trên nhiều máy.\n• **`Hash Ring` (`Consistent Hashing`):** Xếp máy chủ lên vòng tròn băm — khi thêm/bớt 1 máy chỉ phải dời phần nhỏ dữ liệu thay vì đảo lộn toàn bộ!" },
      { name: "4. Tự chuyển dự phòng (`Redis Sentinel`) & Cầu dao (`Circuit Breaker`)", desc: "**`Redis Sentinel`** tự bầu máy phụ lên thay khi máy chính chết; **`Circuit Breaker`** như cầu dao điện — hễ API bên thứ 3 lỗi liên tiếp thì tự ngắt tạm 30s để bảo vệ phần lõi hệ thống vẫn sống." }
    ],
    pitfalls: [
      { trap: "Lôi Kubernetes, Sharding, Hash Ring vào dự án MVP 100 người", fix: "Đó là **Over-engineering** đốt tiền & thời gian! Hiểu chắc 6 viên gạch này để thiết kế sẵn kiến trúc **`Stateless`** ngay từ ngày 1 và biết chính xác cột mốc nào mới bấm nút nâng cấp." }
    ],
    application: {
      summary: "Cách **App Ghi Âm AI** áp dụng thực tế theo **2 cấp độ (MVP hôm nay → Lộ trình Scale ngày mai ở Tab 11)**:",
      mapping: [
        { orig: "Hạ tầng MVP (100 – 2.000 sinh viên)", ours: "**Docker Compose** trên 1 VPS 24/7 (mạng nội bộ kín, chỉ Nginx mở `:443`) + **1 PC GPU nhà** nối 1 chiều qua **WireGuard VPN (`UDP :51820`)** vượt rào CGNAT + **FastAPI Stateless** (JWT + Refresh lưu Redis)." },
        { orig: "Mốc Scale 10.000+ sinh viên", ours: "Bật **Cloudflare CDN** gánh Web Share/file tĩnh · nhân bản 2–3 container FastAPI sau Nginx **`Load Balancer`** (nhờ đã thiết kế `Stateless` từ MVP!) · thêm **1 PC GPU thứ 2** cùng `BRPOP` từ Redis!" },
        { orig: "Mốc Scale 100.000+ sinh viên", ours: "Thêm **PostgreSQL `Read Replica`** tách luồng đọc 4 Tab · bật **`Redis Sentinel`** chống chết đơn điểm · bọc **`Circuit Breaker`** cho Trạm 4 LLM API & cổng thanh toán MoMo/VNPay." }
      ],
      adaptations: [
        "**Chủ đích vàng của dự án:** Thiết kế sẵn `Stateless Backend` + `Queue Pull Worker` + `S3 API MinIO` ngay từ MVP tốn **0 đồng thêm**, nhưng giúp sau này nâng cấp từng viên gạch Scale mà **không phải viết lại code lõi**!"
      ]
    },
    quickCheck: {
      q: "Điều kiện tiên quyết để bạn nhân bản 1 Backend thành 5 Backend chạy song song sau Load Balancer (**Horizontal Scaling**) là gì?",
      a: "Backend phải là **`Stateless`** — tuyệt đối không cất phiên đăng nhập hay file tạm trong RAM/ổ cứng riêng của từng máy, mà đẩy toàn bộ sang kho dùng chung (`Redis` / `PostgreSQL` / `MinIO`)!"
    },
    targetTabs: [{ pageId: "p08_deploy", label: "Áp dụng ngay tại Tab 11 · Deployment →" }]
  }
];
