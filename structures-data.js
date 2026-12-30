// ============================================================================
// THƯ VIỆN 17 CẤU TRÚC GỐC SYSTEM DESIGN (SYSTEM DESIGN 101 · v27 CUỐN CHIẾU)
// NGUYÊN TẮC TÁCH BẠCH 2 TẦNG:
//   - PHẦN 1..3: 100% KIẾN TRÚC GỐC CHUẨN (thuần lý thuyết & sơ đồ chuẩn dùng cho MỌI dự án)
//   - PHẦN 4:    TRÌNH BÀY RÕ CÁCH ÁP DỤNG (Bảng ánh xạ 1-1 Gốc -> App Ghi Âm + Cách tinh chỉnh MVP)
//   - CUỐN CHIẾU: Gắn thẳng vào Bước 0 đầu từng Tab (Tab 01 -> Tab 12) để học tới đâu ghép tới đó!
// ============================================================================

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
  { tabPageId: "p06_story",     tabCode: "Tab 01", tabTitle: "User Story Map & Khóa Phạm Vi MVP",            ids: ["sd_story"] },
  { tabPageId: "p01_arch",      tabCode: "Tab 02", tabTitle: "Kiến Trúc Tổng Thể (9 Khối & 4 Trục)",           ids: ["sd_c4", "tech_proxy_rt", "tech_backend_mod", "tech_cache"] },
  { tabPageId: "p02_db_5c",     tabCode: "Tab 03", tabTitle: "ERD Toàn Cảnh 6 Cụm · 19 Bảng · 8 ENUM",         ids: ["sd_erd"] },
  { tabPageId: "p02a_db_mvp",   tabCode: "Tab 04", tabTitle: "10 Bảng MVP, Index & Giao Dịch ACID",            ids: ["tech_db_btree"] },
  { tabPageId: "p03a_seq_up",   tabCode: "Tab 06", tabTitle: "Luồng Upload HTTP 202, Hàng Đợi AI & Tua Loa",   ids: ["sd_seq", "tech_queue", "tech_obj_range"] },
  { tabPageId: "p04_state",     tabCode: "Tab 07", tabTitle: "Máy Trạng Thái 5 Bước & Tự Cứu Hộ",              ids: ["sd_state"] },
  { tabPageId: "p03b_seq_auth", tabCode: "Tab 08", tabTitle: "Bảo Mật, Đăng Nhập JWT & Đối Soát Tiền HMAC",    ids: ["tech_auth_sec"] },
  { tabPageId: "p07_flow",      tabCode: "Tab 09", tabTitle: "Flowchart Offline 4G & Chống Xem Trộm IDOR",     ids: ["sd_flow", "tech_mobile_off"] },
  { tabPageId: "p05_dflow",     tabCode: "Tab 10", tabTitle: "Dây Chuyền AI 4 Trạm, 8GB VRAM & RAG",           ids: ["sd_pipe_dep", "tech_ai_rag"] },
  { tabPageId: "p08_deploy",    tabCode: "Tab 11", tabTitle: "Hạ Tầng Docker/VPN & Lộ Trình Scale Triệu Người", ids: ["tech_infra_scale"] }
];

window.SD_STRUCTURES_GROUPS = [
  {
    id: "grp_diagrams",
    code: "PHẦN A · CẤU TRÚC BẢN VẼ CHUẨN",
    title: "7 Loại Cấu Trúc Sơ Đồ Trong System Design",
    desc: "Luật đọc, ký hiệu chuẩn quốc tế và cấu tạo gốc của 7 loại bản vẽ — học chuẩn gốc trước rồi mới ghép sang 12 Tab dự án."
  },
  {
    id: "grp_tech",
    code: "PHẦN B · CẤU TRÚC KỸ THUẬT LÕI (SYSTEM DESIGN 101)",
    title: "10 Cấu Trúc Kỹ Thuật Lõi (Cache · Proxy · Queue · B-Tree · Auth · AI · Scale)",
    desc: "Sơ đồ kiến trúc gốc 100% thuần chuẩn (dùng cho MỌI dự án & phỏng vấn), sau đó trình bày rõ bảng ánh xạ & cách tinh chỉnh vào App Ghi Âm AI."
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
    tagline: "Biến 1 danh sách tính năng rời rạc thành ma trận 2 chiều (Trục ngang: Thời gian × Trục dọc: Độ ưu tiên) để khóa chặt bản MVP.",
    svg: `<svg viewBox="0 0 780 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn User Story Map">
      <defs><marker id="arrCyan1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/></marker></defs>
      <rect x="8" y="8" width="764" height="234" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="32" fill="#7dd3fc" font-size="11.5" font-weight="700">TRỤC NGANG (BACKBONE): HÀNH TRÌNH NGƯỜI DÙNG THEO THỜI GIAN (TRÁI → PHẢI)</text>
      <rect x="24" y="44" width="165" height="38" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="106" y="67" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">1. Khởi tạo / Vào hệ thống</text>
      <path d="M192 63 L212 63" stroke="#38bdf8" stroke-width="2" marker-end="url(#arrCyan1)"/>
      <rect x="216" y="44" width="165" height="38" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="298" y="67" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">2. Hành động cốt lõi</text>
      <path d="M384 63 L404 63" stroke="#38bdf8" stroke-width="2" marker-end="url(#arrCyan1)"/>
      <rect x="408" y="44" width="165" height="38" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="490" y="67" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">3. Nhận giá trị cốt lõi</text>
      <path d="M576 63 L596 63" stroke="#38bdf8" stroke-width="2" marker-end="url(#arrCyan1)"/>
      <rect x="600" y="44" width="156" height="38" rx="8" fill="#1e293b" stroke="#64748b"/><text x="678" y="67" fill="#cbd5e1" font-size="11.5" font-weight="700" text-anchor="middle">4. Mở rộng / Kiếm tiền</text>

      <rect x="24" y="96" width="549" height="44" rx="8" fill="#113326" stroke="#34d399"/><text x="298" y="122" fill="#d1fae5" font-size="11.5" font-weight="700" text-anchor="middle">SLICE 1 (RELEASE 1 · MVP): Đi trọn 1 vòng khép kín Bước 1 → 2 → 3 (Sống còn!)</text>
      <line x1="20" y1="154" x2="760" y2="154" stroke="#fb7185" stroke-width="2.5" stroke-dasharray="8 5"/>
      <rect x="235" y="142" width="310" height="24" rx="6" fill="#4c0519" stroke="#fb7185"/><text x="390" y="158" fill="#fecdd3" font-size="11" font-weight="700" text-anchor="middle">✂️ ĐƯỜNG CẮT RELEASE CUT (KHÓA PHẠM VI MVP)</text>
      <rect x="24" y="178" width="732" height="48" rx="8" fill="#1e1b38" stroke="#818cf8" stroke-dasharray="5 3"/>
      <text x="390" y="198" fill="#e0e7ff" font-size="11.5" font-weight="700" text-anchor="middle">SLICE 2 &amp; SLICE 3 (RELEASE SAU): Tính năng giữ chân, nâng cao &amp; thu phí</text>
      <text x="390" y="216" fill="#a5b4fc" font-size="10" text-anchor="middle">Đẩy xuống dưới đường cắt → Cấm code trước khi Slice 1 chạy mượt trên tay người dùng thật!</text>
    </svg>`,
    whenToUse: "Dùng ở **ngày đầu tiên của mọi dự án** ngay sau khi chốt yêu cầu (PRD), trước khi vẽ bất kỳ sơ đồ kỹ thuật hay bảng Database nào.",
    anatomy: [
      { name: "Hàng xương sống trên cùng (Backbone)", desc: "Xếp các hoạt động lớn của người dùng theo đúng **trình tự thời gian từ trái sang phải** (Bước 1 → Bước 2 → Bước 3 → Bước 4)." },
      { name: "Trục dọc theo độ ưu tiên (Horizontal Slices)", desc: "Đẩy những việc **thiếu là sản phẩm không chạy được** lên hàng trên cùng (`Slice 1 = MVP`), đẩy các tính năng 'có thì tốt' xuống các hàng dưới (`Slice 2, Slice 3`)." },
      { name: "Đường cắt đỏ (Release Cut) & Thẻ Rủi ro", desc: "Vạch đỏ khóa cứng phạm vi ra mắt bản 1.0 chống phình phạm vi (`Scope Creep`). Ô nào có rủi ro kỹ thuật lớn nhất phải được tô cảnh báo để test sớm nhất." }
    ],
    pitfalls: [
      { trap: "Cắt MVP bị cụt giữa đường", fix: "MVP bắt buộc phải đi trọn 1 đường ngang khép kín (có Đầu vào → Xử lý → Đầu ra giá trị), không làm thật đẹp mỗi màn hình Đăng nhập rồi dừng." },
      { trap: "Nhồi tính năng thu tiền / AI nâng cao ngay vào Slice 1", fix: "Mọi tính năng chưa chứng minh được người dùng thích lõi sản phẩm đều phải đẩy xuống dưới đường cắt đỏ." }
    ],
    application: {
      summary: "Khi áp dụng User Story Map chuẩn vào **App Ghi Âm Bài Giảng AI (Tab 01)**, chúng ta sắp hành trình sinh viên thành **4 chặng thời gian** và kéo **1 đường cắt đỏ** chốt gọn đúng **12 Task MVP**:",
      mapping: [
        { orig: "Backbone (4 bước thời gian)", ours: "4 Cột của sinh viên: **① Đầu kỳ** (Tạo môn & từ điển) → **② Trong lớp** (Thu âm nền 90p + Bookmark) → **③ Sau lớp** (AI bóc băng 4 Tab + Tua loa) → **④ Cuối kỳ / Mở rộng** (Thi thử RAG + Mua gói VIP)." },
        { orig: "Slice 1 (MVP Khép kín)", ours: "Giữ trọn 3 cột đầu ở mức tối giản: **Auth JWT + Môn học + Ghi âm Offline SQLite + AI 4 Trạm + Xem 4 Tab & Tua loa** — khớp đúng 12 Task MVP." },
        { orig: "Thẻ Rủi ro kỹ thuật số 1", ours: "Tô đỏ ô **Ghi âm nền 90 phút trên Android + Mất 4G giữa giảng đường** để ưu tiên xử lý bằng Foreground Service + SQLite ở Task 10." },
        { orig: "Slice 2 & 3 (Dưới đường cắt đỏ)", ours: "Đẩy thẳng **Slide PDF (GĐ 2), Web Share (GĐ 2), Thi thử RAG Qdrant (GĐ 3), MoMo/VNPay VIP & iOS (GĐ 4)** xuống dưới vạch đỏ — cấm code trước khi xong 12 Task!" }
      ],
      adaptations: [
        "**Cắt bớt gì cho 1 người làm MVP?** Bỏ hoàn toàn Web App & iOS trong bản 1.0, chỉ tập trung 1 app Android Expo để ra mắt trong 3 ngày.",
        "**Giữ khe mở rộng gì?** Tuy cắt tính năng GĐ 2–4 khỏi code MVP, ta vẫn thiết kế sẵn 9 bảng phụ trong Database (Tab 05) để sau này bật lên không phải đập đi xây lại."
      ]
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
    tagline: "Chuẩn quốc tế vẽ bản đồ toàn cảnh hệ thống: chia 3 lớp từ ngoài vào trong, mỗi hộp đủ 3 phần (Tên · Việc · Công nghệ) và mũi tên có giao thức.",
    svg: `<svg viewBox="0 0 780 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn C4 Container 3 vùng">
      <rect x="8" y="8" width="764" height="219" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="24" y="24" width="210" height="186" rx="10" fill="#131c2e" stroke="#38bdf8" stroke-dasharray="5 3"/>
      <text x="129" y="45" fill="#7dd3fc" font-size="11" font-weight="700" text-anchor="middle">VÙNG 1 · CLIENT &amp; EDGE GATEWAY</text>
      <rect x="42" y="58" width="174" height="54" rx="8" fill="#0c2d48" stroke="#38bdf8"/><text x="129" y="80" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Client App (Mobile/Web)</text><text x="129" y="99" fill="#93c5fd" font-size="9.5" text-anchor="middle">[Giao diện · Gọi API]</text>
      <rect x="42" y="130" width="174" height="62" rx="8" fill="#1e293b" stroke="#fbbf24"/><text x="129" y="152" fill="#fde68a" font-size="11.5" font-weight="700" text-anchor="middle">API Gateway / Proxy</text><text x="129" y="170" fill="#cbd5e1" font-size="9.5" text-anchor="middle">[TLS :443 · Rate Limit]</text><text x="129" y="184" fill="#94a3b8" font-size="9" text-anchor="middle">Cửa duy nhất ra Internet</text>

      <rect x="268" y="24" width="244" height="186" rx="10" fill="#131c2e" stroke="#34d399" stroke-dasharray="5 3"/>
      <text x="390" y="45" fill="#6ee7b7" font-size="11" font-weight="700" text-anchor="middle">VÙNG 2 · COMPUTE &amp; ASYNC LAYER</text>
      <rect x="286" y="58" width="208" height="46" rx="8" fill="#113326" stroke="#34d399"/><text x="390" y="78" fill="#ecfdf5" font-size="11.5" font-weight="700" text-anchor="middle">Application API Server</text><text x="390" y="95" fill="#6ee7b7" font-size="9.5" text-anchor="middle">[Xử lý Sync nhanh &lt; 1s]</text>
      <rect x="286" y="114" width="208" height="32" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="390" y="134" fill="#fef3c7" font-size="11" font-weight="700" text-anchor="middle">Message Broker / Queue</text>
      <rect x="286" y="156" width="208" height="38" rx="8" fill="#27183d" stroke="#a855f7"/><text x="390" y="174" fill="#f3e8ff" font-size="11" font-weight="700" text-anchor="middle">Background Worker</text><text x="390" y="188" fill="#d8b4fe" font-size="9" text-anchor="middle">[Xử lý việc nặng nhiều phút]</text>

      <rect x="546" y="24" width="210" height="186" rx="10" fill="#131c2e" stroke="#a78bfa" stroke-dasharray="5 3"/>
      <text x="651" y="45" fill="#c4b5fd" font-size="11" font-weight="700" text-anchor="middle">VÙNG 3 · DATA &amp; EXTERNAL</text>
      <rect x="564" y="58" width="174" height="40" rx="8" fill="#172554" stroke="#60a5fa"/><text x="651" y="76" fill="#dbeafe" font-size="11" font-weight="700" text-anchor="middle">Relational Database</text><text x="651" y="91" fill="#93c5fd" font-size="9" text-anchor="middle">[Dữ liệu có cấu trúc · ACID]</text>
      <rect x="564" y="108" width="174" height="40" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="651" y="126" fill="#e0f2fe" font-size="11" font-weight="700" text-anchor="middle">Object Storage (S3)</text><text x="651" y="141" fill="#7dd3fc" font-size="9" text-anchor="middle">[File nhị phân nặng]</text>
      <rect x="564" y="158" width="174" height="36" rx="8" fill="#312e81" stroke="#818cf8"/><text x="651" y="180" fill="#e0e7ff" font-size="11" font-weight="700" text-anchor="middle">External 3rd-Party APIs</text>

      <line x1="234" y1="118" x2="268" y2="118" stroke="#fbbf24" stroke-width="2.5"/>
      <line x1="512" y1="118" x2="546" y2="118" stroke="#34d399" stroke-width="2.5"/>
    </svg>`,
    whenToUse: "Dùng làm **bản đồ trung tâm (C4 Level 2 — Container Diagram)** để giải thích toàn hệ thống gồm bao nhiêu khối phần mềm chạy độc lập và chúng nói chuyện với nhau qua giao thức nào.",
    anatomy: [
      { name: "3 Vùng Không Gian từ Trái → Phải", desc: "**Trái (Biên):** Client & Cổng gác Edge → **Giữa (Xử lý):** API nhanh + Hàng đợi + Worker nặng → **Phải (Lưu trữ & Đối tác):** DB + Kho file + Dịch vụ ngoài." },
      { name: "Cấu trúc chuẩn 1 chiếc hộp C4", desc: "Mỗi hộp bắt buộc đủ 3 tầng: **① Tên khối**, **② Nhiệm vụ nghiệp vụ** (chữ sáng), **③ Dòng đáy kỹ thuật** ghi rõ công nghệ, phiên bản & cổng mạng." },
      { name: "Mũi tên có giao thức & chiều chủ động", desc: "Cấm vẽ mũi tên trơn! Mỗi đường nối phải ghi rõ **giao thức (`HTTPS`, `SQL`, `LPUSH`, `BRPOP`)** và **mang theo dữ liệu gì**." }
    ],
    pitfalls: [
      { trap: "Nhét chi tiết bảng Database hoặc tên hàm code vào sơ đồ C4", fix: "Sơ đồ C4 chỉ vẽ 1 hộp đại diện cho kho DB — chi tiết 19 bảng phải tách riêng sang ERD để bản vẽ không rối mù." },
      { trap: "Vẽ mũi tên 2 chiều mờ nhạt không rõ ai gọi ai", fix: "Luôn vẽ đúng chiều chủ động khởi tạo kết nối (VD: Worker chủ động gọi ra kéo việc từ Queue)." }
    ],
    application: {
      summary: "Lắp đúng khung **3 Vùng C4 chuẩn** vào **Tab 02 · Architecture**, ta có trọn vẹn **9 Khối hạ tầng thật** của App Ghi Âm AI:",
      mapping: [
        { orig: "Vùng 1 · Client & Edge Gateway", ours: "**Khối 1:** App Android (Expo TS + SQLite Offline) · **Khối 2:** Web Share (GĐ 2) · **Khối 3:** Nginx Reverse Proxy (`HTTPS :443` + Rate Limit 100MB)." },
        { orig: "Vùng 2 · API + Queue + Worker", ours: "**Khối 4:** FastAPI Modular Monolith (`:8000`) + Cron cứu hộ 5p · **Khối 5:** Redis 7 AOF (`:6379`) · **Khối 8:** PC GPU Worker 8GB VRAM (nối qua WireGuard VPN)." },
        { orig: "Vùng 3 · DB + Object Storage + 3rd-Party", ours: "**Khối 6:** PostgreSQL 16 (6 Cụm · 19 Bảng) · **Khối 7:** MinIO chuẩn S3 (lưu `.m4a`/PDF) · **Khối 9:** Firebase FCM + LLM API + MoMo/VNPay (GĐ 4)." }
      ],
      adaptations: [
        "**Tách biệt rạch ròi MVP vs GĐ 2–4:** Khối nào chạy ngay ở MVP vẽ **viền liền đậm**, khối làm sau (Web Share, Qdrant, MoMo) vẽ **viền nét đứt** để không bao giờ code nhầm sang phần mở rộng.",
        "**Tinh giản cho 1 người:** Gom toàn bộ nghiệp vụ Backend vào 1 khối FastAPI (Modular Monolith) thay vì tách thành 5–6 Microservices."
      ]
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
    tagline: "Chuẩn quốc tế biến yêu cầu nghiệp vụ thành Thực thể (Bảng), Thuộc tính (Cột), 3 kiểu Quan hệ (1-1 · 1-N · N-N) và 3 Luật Xóa bảo vệ dữ liệu.",
    svg: `<svg viewBox="0 0 780 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn ERD 1-1 1-N N-N">
      <rect x="8" y="8" width="764" height="214" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="26" y="34" width="176" height="162" rx="8" fill="#133326" stroke="#22c55e"/>
      <text x="114" y="56" fill="#86efac" font-size="11.5" font-weight="700" text-anchor="middle">Entity A (Bảng Cha)</text>
      <line x1="26" y1="66" x2="202" y2="66" stroke="#22c55e"/>
      <text x="38" y="88" fill="#fde68a" font-size="11" font-weight="700">id [PK] uuid</text>
      <text x="38" y="110" fill="#e2e8f0" font-size="11">natural_key [UQ, NN]</text>
      <text x="38" y="132" fill="#e2e8f0" font-size="11">status [ENUM]</text>
      <text x="38" y="154" fill="#94a3b8" font-size="10.5">deleted_at (Soft Del)</text>
      <text x="38" y="180" fill="#6ee7b7" font-size="9.5">1 dòng = 1 đối tượng độc lập</text>

      <path d="M202 92 L292 92" stroke="#38bdf8" stroke-width="2.2"/>
      <rect x="210" y="70" width="74" height="18" rx="4" fill="#0f172a"/><text x="247" y="83" fill="#7dd3fc" font-size="10" font-weight="700" text-anchor="middle">1 ─── N</text>

      <rect x="292" y="34" width="198" height="162" rx="8" fill="#102a43" stroke="#38bdf8"/>
      <text x="391" y="56" fill="#7dd3fc" font-size="11.5" font-weight="700" text-anchor="middle">Entity B (Bảng Con)</text>
      <line x1="292" y1="66" x2="490" y2="66" stroke="#38bdf8"/>
      <text x="304" y="88" fill="#fde68a" font-size="11" font-weight="700">id [PK] uuid</text>
      <text x="304" y="110" fill="#38bdf8" font-size="11" font-weight="700">parent_id [FK] → A.id</text>
      <text x="304" y="132" fill="#e2e8f0" font-size="11">attribute_1 [NN]</text>
      <text x="304" y="154" fill="#cbd5e1" font-size="10.5">INDEX (parent_id)</text>
      <text x="304" y="180" fill="#93c5fd" font-size="9.5">Luật xóa: CASCADE / RESTRICT</text>

      <rect x="524" y="34" width="232" height="162" rx="8" fill="#1f1a12" stroke="#f59e0b"/>
      <text x="640" y="56" fill="#fde68a" font-size="11.5" font-weight="700" text-anchor="middle">3 Luật Thiết Kế Chuẩn 3NF</text>
      <line x1="524" y1="66" x2="756" y2="66" stroke="#f59e0b"/>
      <text x="536" y="88" fill="#e2e8f0" font-size="10.5">① 1–1: FK gắn thêm [UNIQUE]</text>
      <text x="536" y="110" fill="#e2e8f0" font-size="10.5">② 1–N: Bảng N giữ cột [FK]</text>
      <text x="536" y="132" fill="#e2e8f0" font-size="10.5">③ N–N: Tách bảng trung gian</text>
      <text x="536" y="158" fill="#fcd34d" font-size="10.2" font-weight="700">Xóa: CASCADE · SET NULL ·</text>
      <text x="536" y="178" fill="#fca5a5" font-size="10.2" font-weight="700">RESTRICT (khóa sổ kế toán!)</text>
    </svg>`,
    whenToUse: "Dùng để chốt cấu trúc dữ liệu vật lý trước khi viết SQL (`CREATE TABLE`) — đảm bảo không trùng lặp dữ liệu, không lỗi khóa ngoại và dễ gom nhóm thuyết trình.",
    anatomy: [
      { name: "Khóa chính (`PK`) & Khóa ngoại (`FK`)", desc: "**PK** định danh duy nhất 1 dòng (thường dùng `uuid` chống đoán ID); **FK** nằm ở bảng Con trỏ về PK bảng Cha để DB tự khóa toàn vẹn dữ liệu." },
      { name: "3 Kiểu quan hệ (`1-1`, `1-N`, `N-N`)", desc: "**1–1:** Bảng con giữ `FK + UNIQUE`. **1–N:** Bảng nhiều giữ `FK` + đánh `INDEX`. **N–N:** Bắt buộc tách ra 1 bảng trung gian có khóa chính kép `(a_id, b_id)`." },
      { name: "Gom Cụm Nghiệp Vụ (`Bounded Contexts`) & `ENUM`", desc: "Khi hệ thống vượt 10 bảng, phải gom các bảng cùng chức năng vào từng Cụm màu riêng; mọi cột có tập giá trị cố định phải khóa bằng `ENUM` ở tầng DB." }
    ],
    pitfalls: [
      { trap: "Nhồi nhiều giá trị vào 1 cột chuỗi (phá chuẩn 1NF)", fix: "Tuyệt đối không lưu `'A, B, C'` vào 1 cột text nếu cần lọc/đếm — phải tách thành bảng con 1–N riêng." },
      { trap: "Gắn `ON DELETE CASCADE` cho bảng tài chính/hóa đơn", fix: "Mọi bảng chứng từ tiền thật bắt buộc dùng `ON DELETE RESTRICT` kết hợp xóa mềm (`deactivated_at`) để không bao giờ bay mất sổ cái kế toán." }
    ],
    application: {
      summary: "Áp dụng chuẩn ERD 3NF vào **App Ghi Âm AI (Tab 03–05)**, ta thiết kế trọn vẹn **6 Cụm Nghiệp Vụ · 19 Bảng · 8 Kiểu ENUM** khớp 100% file `database/001_schema.sql` và `dbdiagram.io`:",
      mapping: [
        { orig: "Gom Cụm Nghiệp Vụ", ours: "6 Cụm rõ ràng: **Cụm 1** Người dùng & Thiết bị (2 bảng) · **Cụm 2** Môn học & Từ điển (2) · **Cụm 3** Lõi AI Ghi âm (6) · **Cụm 4** Slide PDF (2) · **Cụm 5** VIP & Dòng tiền (3) · **Cụm 6** Thi thử RAG & Ôn tập (4)." },
        { orig: "Quan hệ 1–1 (FK + UNIQUE)", ours: "`recordings — ai_outputs` (1 buổi ghi âm có đúng 1 bộ sản phẩm AI) và `orders — subscriptions` (1 hóa đơn mở đúng 1 hợp đồng VIP)." },
        { orig: "Quan hệ N–N (Bảng trung gian)", ours: "`subscription_members` với khóa chính kép `(subscription_id, user_id)` giải quyết bài toán Gói Nhóm nhiều sinh viên dùng chung 1 gói VIP." },
        { orig: "3 Luật Xóa an toàn", ours: "**CASCADE** cho dữ liệu cá nhân (`subjects`, `transcript_lines`) · **SET NULL** cho `slide_pages.matched_segment_id` & `exam_questions.source_recording_id` · **RESTRICT** khóa cứng `orders` & `subscriptions`." }
      ],
      adaptations: [
        "**Cố tình phá 3NF có kiểm soát (JSONB) ở 3 chỗ:** Lưu `mindmap_json`, `options_json`, `weak_chapters_json` bằng kiểu `JSONB` thay vì tách thêm 5–6 bảng vụn, vì App luôn đọc nguyên khối này 1 lần.",
        "**Tách đôi để dễ học & dễ code:** Tab 03 nhìn toàn cảnh 6 Cụm + code DBML; Tab 04 soi kỹ 10 bảng MVP (Cụm 1–3) để code Ngày 1; Tab 05 soi 9 bảng mở rộng (Cụm 4–6) & 8 ENUM."
      ]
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
    tagline: "Diễn tả chính xác cuộc đối thoại từng bước theo trục thời gian từ trên xuống dưới: ai gọi đi (nét liền), ai trả về (nét đứt) và lỗi thì rẽ khung ALT đi đâu.",
    svg: `<svg viewBox="0 0 780 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Sequence Diagram">
      <rect x="8" y="8" width="764" height="219" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="44" y="22" width="120" height="32" rx="6" fill="#0c2d48" stroke="#38bdf8"/><text x="104" y="42" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Client</text>
      <rect x="254" y="22" width="120" height="32" rx="6" fill="#113326" stroke="#34d399"/><text x="314" y="42" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">API Server</text>
      <rect x="464" y="22" width="120" height="32" rx="6" fill="#3b2610" stroke="#f59e0b"/><text x="524" y="42" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Queue / DB</text>
      <rect x="636" y="22" width="116" height="32" rx="6" fill="#27183d" stroke="#a855f7"/><text x="694" y="42" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Async Worker</text>
      <line x1="104" y1="54" x2="104" y2="214" stroke="#475569" stroke-dasharray="4 4"/>
      <line x1="314" y1="54" x2="314" y2="214" stroke="#475569" stroke-dasharray="4 4"/>
      <line x1="524" y1="54" x2="524" y2="214" stroke="#475569" stroke-dasharray="4 4"/>
      <line x1="694" y1="54" x2="694" y2="214" stroke="#475569" stroke-dasharray="4 4"/>

      <line x1="104" y1="78" x2="310" y2="78" stroke="#38bdf8" stroke-width="2"/><text x="207" y="72" fill="#bae6fd" font-size="10.2" font-weight="700" text-anchor="middle">1. Request đi (Nét liền · Sync)</text>
      <line x1="314" y1="104" x2="520" y2="104" stroke="#34d399" stroke-width="2"/><text x="417" y="98" fill="#a7f3d0" font-size="10.2" font-weight="700" text-anchor="middle">2. Lưu phiếu &amp; Enqueue Job</text>
      <line x1="310" y1="126" x2="108" y2="126" stroke="#34d399" stroke-width="2" stroke-dasharray="5 3"/><text x="207" y="120" fill="#6ee7b7" font-size="10.2" font-weight="700" text-anchor="middle">3. HTTP 202 Accepted (Nét đứt)</text>

      <rect x="290" y="142" width="446" height="66" rx="6" fill="rgba(168,85,247,0.10)" stroke="#a855f7"/>
      <rect x="290" y="142" width="124" height="18" rx="3" fill="#581c87"/><text x="352" y="155" fill="#f3e8ff" font-size="10" font-weight="700" text-anchor="middle">KHUNG ALT (IF/ELSE)</text>
      <text x="515" y="176" fill="#86efac" font-size="10.2" font-weight="700" text-anchor="middle">[Nhánh Đẹp · Thành công] COMMIT DB → Gửi thông báo xong</text>
      <line x1="296" y1="184" x2="730" y2="184" stroke="#a855f7" stroke-dasharray="4 3"/>
      <text x="515" y="200" fill="#fca5a5" font-size="10.2" font-weight="700" text-anchor="middle">[else: Lỗi hệ thống] ROLLBACK → Đánh dấu failed &amp; Dọn tài nguyên</text>
    </svg>`,
    whenToUse: "Dùng cho mọi luồng nghiệp vụ quan trọng có nhiều bên gọi nhau theo đúng thứ tự thời gian (Upload bất đồng bộ, Đăng nhập, Đối soát thanh toán).",
    anatomy: [
      { name: "Đường sống dọc (`Lifeline`) & Trục thời gian", desc: "Mỗi hệ thống/actor là 1 cột đứng. Thời gian chảy **từ trên xuống dưới** — mũi tên trên luôn chạy trước mũi tên dưới." },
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
        { orig: "Tab 06 · Luồng Upload & AI (12 bước)", ours: "**Pha Sync (Bước 1–4):** App gửi file `.m4a` → FastAPI cất MinIO + lưu Postgres + `LPUSH` Redis → trả ngay **`HTTP 202 < 1s`**. **Pha Async (Bước 5–10):** PC GPU kéo `BRPOP` chạy 4 Trạm AI → `COMMIT` 1 lượt + bắn Push FCM. **Pha Đọc (Bước 11–12):** Xin Presigned URL → tua loa `HTTP 206`." },
        { orig: "Tab 08 · Luồng Auth & Thanh toán", ours: "**Nửa trên:** Đăng nhập `Argon2id` → cấp `Access JWT (15p) + Refresh (Redis TTL)`. **Nửa dưới:** Thanh toán MoMo/VNPay dùng khung `ALT` kiểm chữ ký `HMAC-SHA256` — `[Sai chữ ký]` chặn `403`, `[Đúng chữ ký]` mở VIP trong `ACID Transaction`." }
      ],
      adaptations: [
        "**Đánh số liên tục 1 → 12 từ trên xuống:** Giúp khi code Task 04–07, bạn cứ dò từng số trên Sequence là viết khớp từng dòng code `router → service → repo → worker`."
      ]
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
    svg: `<svg viewBox="0 0 780 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn State Machine">
      <rect x="8" y="8" width="764" height="199" rx="12" fill="#0b1220" stroke="#334155"/>
      <circle cx="46" cy="76" r="14" fill="#38bdf8"/><text x="46" y="80" fill="#0b1220" font-size="9.5" font-weight="800" text-anchor="middle">Start</text>
      <line x1="60" y1="76" x2="94" y2="76" stroke="#94a3b8" stroke-width="2"/>
      <rect x="96" y="52" width="124" height="48" rx="10" fill="#0c2d48" stroke="#38bdf8"/><text x="158" y="72" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">State 1 · Init</text><text x="158" y="90" fill="#93c5fd" font-size="9.5" text-anchor="middle">Writer: Service A</text>
      <line x1="220" y1="76" x2="260" y2="76" stroke="#38bdf8" stroke-width="2"/>
      <rect x="262" y="52" width="124" height="48" rx="10" fill="#113326" stroke="#34d399"/><text x="324" y="72" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">State 2 · Pending</text><text x="324" y="90" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Writer: Service A</text>
      <line x1="386" y1="76" x2="426" y2="76" stroke="#34d399" stroke-width="2"/>
      <rect x="428" y="52" width="136" height="48" rx="10" fill="#27183d" stroke="#a855f7"/><text x="496" y="72" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">State 3 · Running</text><text x="496" y="90" fill="#d8b4fe" font-size="9.5" text-anchor="middle">Writer: Worker</text>
      <line x1="564" y1="76" x2="612" y2="76" stroke="#22c55e" stroke-width="2"/>
      <rect x="614" y="52" width="136" height="48" rx="10" fill="#14532d" stroke="#22c55e" stroke-width="2.2"/><text x="682" y="72" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Terminal: Done ✅</text><text x="682" y="90" fill="#86efac" font-size="9.5" text-anchor="middle">Trạng thái đích</text>

      <path d="M496 100 L496 144" stroke="#fb7185" stroke-width="2" stroke-dasharray="5 3"/>
      <rect x="422" y="144" width="148" height="46" rx="10" fill="#4c0519" stroke="#fb7185"/><text x="496" y="164" fill="#fecdd3" font-size="11" font-weight="700" text-anchor="middle">Terminal: Failed ⚠️</text><text x="496" y="180" fill="#fda4af" font-size="9.5" text-anchor="middle">Error / Timeout Rescue</text>
      <path d="M422 167 L324 167 L324 102" stroke="#fbbf24" stroke-width="2"/>
      <rect x="242" y="156" width="166" height="22" rx="5" fill="#1e293b" stroke="#fbbf24"/><text x="325" y="171" fill="#fde68a" font-size="9.8" font-weight="700" text-anchor="middle">Guard: [WHERE status='failed']</text>
    </svg>`,
    whenToUse: "Dùng cho mọi đối tượng đi qua nhiều bước xử lý (Đơn hàng, Giao dịch tiền, Bài xử lý AI) để cấm nhảy cóc trạng thái và cấm bị treo mãi mãi khi mất điện.",
    anatomy: [
      { name: "Tập trạng thái hữu hạn (`Finite States`)", desc: "Liệt kê đủ và khóa cứng danh sách trạng thái bằng `ENUM` ở Database để không bao giờ gõ sai chính tả." },
      { name: "Luật 1 Người Ghi (`Single Writer`)", desc: "Mỗi trạng thái chỉ định rõ **đúng 1 tiến trình được phép chuyển tiếp** để 2 máy không ghi đè lẫn nhau." },
      { name: "Điều kiện khóa (`Guard`) & Đồng hồ cứu kẹt (`Timeout Rescue`)", desc: "Mọi mũi tên quay lại (Retry) bắt buộc có `Guard` ở tầng SQL; mọi trạng thái đang chạy (`Running`) bắt buộc có đồng hồ ngoài kéo về `Failed` nếu quá hạn." }
    ],
    pitfalls: [
      { trap: "Tạo ra trạng thái kẹt vĩnh viễn (Zombie State)", fix: "Hỏi ngay: *'Nếu Worker rút nguồn lúc đang ở trạng thái Running thì ai sẽ giải cứu dòng đó?'* → Phải có Cronjob ngoài theo dõi `updated_at`!" }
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
    svg: `<svg viewBox="0 0 780 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Flowchart IF ELSE">
      <rect x="8" y="8" width="764" height="199" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="26" y="78" width="110" height="40" rx="20" fill="#1e3a5f" stroke="#38bdf8"/><text x="81" y="102" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Start (Oval)</text>
      <line x1="136" y1="98" x2="174" y2="98" stroke="#94a3b8" stroke-width="2"/>
      <rect x="176" y="74" width="136" height="48" rx="8" fill="#113326" stroke="#34d399"/><text x="244" y="95" fill="#ecfdf5" font-size="11" font-weight="700" text-anchor="middle">Process (Hành động)</text><text x="244" y="111" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Thực thi 1 bước cụ thể</text>
      <line x1="312" y1="98" x2="352" y2="98" stroke="#94a3b8" stroke-width="2"/>
      <polygon points="424,52 496,98 424,144 352,98" fill="#3b2610" stroke="#fbbf24" stroke-width="2"/><text x="424" y="95" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">Decision</text><text x="424" y="110" fill="#fef3c7" font-size="10" text-anchor="middle">Điều kiện?</text>
      <path d="M496 98 L570 98 L570 60 L592 60" stroke="#22c55e" stroke-width="2"/><text x="536" y="54" fill="#86efac" font-size="10.5" font-weight="700">ĐÚNG</text>
      <rect x="594" y="36" width="156" height="46" rx="8" fill="#14532d" stroke="#22c55e"/><text x="672" y="63" fill="#ecfdf5" font-size="11" font-weight="700" text-anchor="middle">Nhánh Thành Công ✅</text>
      <path d="M496 98 L570 98 L570 150 L592 150" stroke="#fb7185" stroke-width="2"/><text x="536" y="144" fill="#fda4af" font-size="10.5" font-weight="700">SAI</text>
      <rect x="594" y="126" width="156" height="46" rx="8" fill="#4c0519" stroke="#fb7185"/><text x="672" y="153" fill="#fecdd3" font-size="11" font-weight="700" text-anchor="middle">Nhánh Chặn / Thử Lại 🛑</text>
    </svg>`,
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
        { orig: "Lưu đồ A · Đồng bộ Offline khi mất 4G", ours: "Nén `.m4a` → lưu ngay vào SQLite máy → Hình thoi `[Có mạng không?]` → **Có:** gửi kèm `client_uuid` → chờ `HTTP 202` mới xóa nháp · **Không/Lỗi:** giãn `10s → 30s → 2p` tự gửi bù." },
        { orig: "Lưu đồ B · Khiên Bảo Mật Chống IDOR & Zero Raw Audio", ours: "Hình thoi 1 `[JWT hợp lệ?]` (Sai → `401`) → Hình thoi 2 `[Đúng chủ bài user_id?]` (Sai → `403 IDOR`) → Hình thoi 3 `[Đủ quyền chia sẻ Web Share?]` → chỉ xuất chữ/tóm tắt, **tuyệt đối chặn file ghi âm thô**." }
      ],
      adaptations: [
        "**Chuyển thẳng từ Hình thoi → Test phá hoại (`Break-It Test`):** Mỗi nhánh `SAI` màu đỏ trên Tab 09 chính là 1 bài test `pytest` bắt buộc phải viết ở Chặng 3 của Task 03, Task 04 và Task 10!"
      ]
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
    svg: `<svg viewBox="0 0 780 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Data Flow Pipeline và Deployment Topology">
      <rect x="8" y="8" width="764" height="209" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="26" y="31" fill="#7dd3fc" font-size="11" font-weight="700">1. DATA FLOW PIPELINE (SOURCE → STAGES → SCHEMA VALIDATOR → SINK)</text>
      <rect x="26" y="42" width="110" height="40" rx="8" fill="#1e293b" stroke="#64748b"/><text x="81" y="66" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Raw Source</text>
      <line x1="136" y1="62" x2="164" y2="62" stroke="#38bdf8" stroke-width="2"/>
      <rect x="166" y="42" width="132" height="40" rx="8" fill="#27183d" stroke="#a855f7"/><text x="232" y="66" fill="#f3e8ff" font-size="11" font-weight="700" text-anchor="middle">Stage 1 → Stage N</text>
      <line x1="298" y1="62" x2="326" y2="62" stroke="#a855f7" stroke-width="2"/>
      <rect x="328" y="42" width="134" height="40" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="395" y="66" fill="#fef3c7" font-size="11" font-weight="700" text-anchor="middle">Schema Validator</text>
      <line x1="462" y1="62" x2="490" y2="62" stroke="#22c55e" stroke-width="2"/>
      <rect x="492" y="42" width="118" height="40" rx="8" fill="#113326" stroke="#22c55e"/><text x="551" y="66" fill="#d1fae5" font-size="11" font-weight="700" text-anchor="middle">Data Sink (DB)</text>
      <rect x="624" y="42" width="130" height="40" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-dasharray="4 3"/><text x="689" y="66" fill="#bae6fd" font-size="10.2" font-weight="700" text-anchor="middle">finally: Cleanup</text>

      <line x1="24" y1="100" x2="756" y2="100" stroke="#334155" stroke-dasharray="4 4"/>
      <text x="26" y="122" fill="#fcd34d" font-size="11" font-weight="700">2. DEPLOYMENT TOPOLOGY (TRUST ZONES: PUBLIC → PRIVATE APP → ISOLATED WORKER)</text>
      <rect x="26" y="136" width="152" height="62" rx="8" fill="#4c0519" stroke="#fb7185" stroke-dasharray="4 3"/><text x="102" y="160" fill="#fecdd3" font-size="11" font-weight="700" text-anchor="middle">Zone 1 · Untrusted</text><text x="102" y="180" fill="#fda4af" font-size="9.5" text-anchor="middle">Public Internet (:443)</text>
      <line x1="178" y1="167" x2="212" y2="167" stroke="#fbbf24" stroke-width="2.5"/>
      <rect x="214" y="136" width="294" height="62" rx="8" fill="#113326" stroke="#34d399"/><text x="361" y="160" fill="#d1fae5" font-size="11" font-weight="700" text-anchor="middle">Zone 2 · Cloud Host (Private Network)</text><text x="361" y="180" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Proxy mở :443 · App/DB/Queue đóng kín + Volume</text>
      <line x1="508" y1="167" x2="564" y2="167" stroke="#a855f7" stroke-width="2.5" stroke-dasharray="5 3"/><text x="536" y="159" fill="#d8b4fe" font-size="9.5" font-weight="700" text-anchor="middle">VPN</text>
      <rect x="566" y="136" width="188" height="62" rx="8" fill="#1e1b38" stroke="#818cf8"/><text x="660" y="160" fill="#e0e7ff" font-size="11" font-weight="700" text-anchor="middle">Zone 3 · Private Compute</text><text x="660" y="180" fill="#c7d2fe" font-size="9.5" text-anchor="middle">Worker nối hầm VPN ra ngoài</text>
    </svg>`,
    whenToUse: "Dùng **Pipeline** cho dây chuyền biến đổi dữ liệu/AI nhiều trạm, và **Deployment Topology** để chốt máy chủ vật lý, cổng mạng, ổ đĩa bền (`Volume`) & vùng bảo mật trước khi triển khai thật.",
    anatomy: [
      { name: "Data Flow Pipeline", desc: "Làm rõ **đầu vào → biến đổi gì ở từng trạm → ngân sách RAM/VRAM → cổng kiểm khuôn (`Schema Validator`) → đích lưu (`Sink`) + dọn rác (`finally`)**." },
      { name: "Trust Zones trên Deployment", desc: "Phân tách rạch ròi mạng công khai (Untrusted) với mạng nội bộ kín (Private Docker Network) + chỉ rõ mọi kho dữ liệu phải gắn **Persistent Volume**." }
    ],
    pitfalls: [
      { trap: "Vẽ Deployment quên gắn ổ đĩa bền vững (`Volume`)", fix: "Container Docker có thể bị xóa/tạo lại bất kỳ lúc nào — mọi DB/Storage container bắt buộc gắn Volume ra ngoài đĩa thật của máy chủ." }
    ],
    application: {
      summary: "Một cấu trúc vẽ chuẩn nhưng phục vụ trọn **2 Tab cuối kỹ thuật (Tab 10 & Tab 11)** của App Ghi Âm AI:",
      mapping: [
        { orig: "Data Flow Pipeline (Tab 10)", ours: "File `.m4a` → **Trạm 1** Silero VAD (Offset Map) → **Trạm 2** PhoWhisper `subprocess` → **Trạm 3** Qwen2.5-7B 4-bit sửa thuật ngữ → **Trạm 4** LLM V5 + **Pydantic Validator** → `COMMIT` 4 bảng Postgres + `finally` xóa `/tmp`." },
        { orig: "Deployment Trust Zones (Tab 11)", ours: "**Zone 1:** Điện thoại 4G → **Zone 2:** Cloud VPS 24/7 chạy Docker kín (`Nginx :443` là cửa duy nhất; `Postgres`, `Redis`, `MinIO` khóa nội bộ + 3 Volume `pg_data`, `redis_data`, `minio_data`) → **Zone 3:** PC GPU nhà chủ động mở đường hầm **WireGuard VPN (`UDP :51820`)** vượt rào CGNAT!" }
      ],
      adaptations: [
        "**Tối ưu chi phí 0 đồng GPU:** Thay vì thuê server GPU đám mây tốn 10–15 triệu/tháng, ta ghép mô hình **Hybrid Cloud + Home PC GPU qua WireGuard VPN** vẫn giữ an toàn như mạng nội bộ công ty."
      ]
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
    title: "Cấu Trúc Reverse Proxy, HTTPS/TLS, Rate Limiter & 4 Kiểu Real-time",
    tagline: "Kiến trúc chuẩn của lớp cửa biên bảo vệ máy chủ: bắt tay tạo ổ khóa TLS, thuật toán chặn spam Token Bucket và 4 cơ chế server đẩy kết quả về client.",
    analogy: "Giống cổng an ninh sân bay: soi hộ chiếu có tem chống giả (TLS), khống chế lượng khách qua mỗi phút (Rate Limiter), rồi điều hướng đúng cửa lên máy bay (Reverse Proxy).",
    svg: `<svg viewBox="0 0 780 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Reverse Proxy TLS Rate Limiter và 4 kiểu Real-time">
      <rect x="8" y="8" width="764" height="234" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="24" y="34" width="122" height="74" rx="9" fill="#0c2d48" stroke="#38bdf8"/><text x="85" y="64" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Clients</text><text x="85" y="84" fill="#93c5fd" font-size="10" text-anchor="middle">HTTPS :443</text>
      <line x1="146" y1="71" x2="184" y2="71" stroke="#fbbf24" stroke-width="2.2"/>
      <rect x="186" y="24" width="388" height="106" rx="10" fill="#1e222a" stroke="#fbbf24" stroke-dasharray="5 3"/>
      <text x="380" y="42" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">BÊN TRONG REVERSE PROXY / EDGE GATEWAY</text>
      <rect x="200" y="52" width="112" height="64" rx="7" fill="#3b2610" stroke="#f59e0b"/><text x="256" y="74" fill="#fef3c7" font-size="10.5" font-weight="700" text-anchor="middle">1. TLS Termination</text><text x="256" y="91" fill="#fde68a" font-size="9.2" text-anchor="middle">Bắt tay &amp; giải mã</text><text x="256" y="105" fill="#fde68a" font-size="9.2" text-anchor="middle">Chứng chỉ SSL</text>
      <line x1="312" y1="84" x2="328" y2="84" stroke="#fbbf24" stroke-width="2"/>
      <rect x="330" y="52" width="112" height="64" rx="7" fill="#4c0519" stroke="#fb7185"/><text x="386" y="74" fill="#fecdd3" font-size="10.5" font-weight="700" text-anchor="middle">2. Rate Limiter</text><text x="386" y="91" fill="#fda4af" font-size="9.2" text-anchor="middle">Token Bucket / IP</text><text x="386" y="105" fill="#fda4af" font-size="9.2" text-anchor="middle">Vượt hạn → 429</text>
      <line x1="442" y1="84" x2="458" y2="84" stroke="#34d399" stroke-width="2"/>
      <rect x="460" y="52" width="102" height="64" rx="7" fill="#113326" stroke="#34d399"/><text x="511" y="74" fill="#d1fae5" font-size="10.5" font-weight="700" text-anchor="middle">3. Routing/Guard</text><text x="511" y="91" fill="#6ee7b7" font-size="9.2" text-anchor="middle">Kiểm Body Size</text><text x="511" y="105" fill="#6ee7b7" font-size="9.2" text-anchor="middle">Forward nội bộ</text>
      <line x1="574" y1="71" x2="614" y2="71" stroke="#34d399" stroke-width="2.2"/>
      <rect x="616" y="34" width="140" height="74" rx="9" fill="#113326" stroke="#22c55e"/><text x="686" y="64" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Upstream App</text><text x="686" y="84" fill="#86efac" font-size="10" text-anchor="middle">Private Network</text>

      <rect x="24" y="146" width="732" height="82" rx="9" fill="#131c2e" stroke="#38bdf8"/>
      <text x="390" y="166" fill="#7dd3fc" font-size="11" font-weight="700" text-anchor="middle">4 CƠ CHẾ SERVER BÁO KẾT QUẢ VỀ CLIENT (CHỌN THEO BÀI TOÁN)</text>
      <text x="40" y="188" fill="#cbd5e1" font-size="10.2">• <tspan fill="#fca5a5" font-weight="700">Short/Long Polling:</tspan> Client hỏi lặp liên tục (dễ làm nhưng tốn tải)</text>
      <text x="412" y="188" fill="#cbd5e1" font-size="10.2">• <tspan fill="#fde68a" font-weight="700">SSE:</tspan> Server đẩy chữ 1 chiều (giống AI gõ chữ)</text>
      <text x="40" y="212" fill="#cbd5e1" font-size="10.2">• <tspan fill="#c4b5fd" font-weight="700">WebSocket:</tspan> Ống 2 chiều giữ kết nối (Chat / Game)</text>
      <text x="412" y="212" fill="#cbd5e1" font-size="10.2">• <tspan fill="#6ee7b7" font-weight="700">Mobile Push (FCM/APNs):</tspan> Tắt app vẫn rung chuông!</text>
    </svg>`,
    anatomy: [
      { name: "1. TLS Handshake (Cách ổ khóa HTTPS sinh ra)", desc: "Bước 1: Client chào Server → Bước 2: Server gửi **Chứng chỉ SSL** chứa Khóa công khai (`Public Key`) → Bước 3: Hai bên thỏa thuận ra **1 Khóa bí mật chung** dùng mã hóa toàn bộ lưu lượng đi về cực nhanh!" },
      { name: "2. 4 Thuật toán Rate Limiter chuẩn System Design", desc: "• **Fixed Window:** Đếm theo từng phút cố định (dễ bị dồn request ở ranh giới giây 59–01).\n• **Sliding Window:** Đếm cửa sổ trượt mượt mà.\n• **Token Bucket (phổ biến nhất):** Xô chứa thẻ nạp đều mỗi giây; mỗi request tốn 1 thẻ — hết thẻ lập tức chặn bằng **`HTTP 429 Too Many Requests`**.\n• **Leaky Bucket:** Xả đều đặn từng giọt ở tốc độ cố định." },
      { name: "3. Chọn đúng 1 trong 4 kiểu Real-time", desc: "Không phải cứ thấy 'cập nhật' là lôi WebSocket ra! Phải xét **thời gian chờ** (vài giây hay nhiều phút) và **trạng thái client** (đang mở màn hình hay khóa máy bỏ túi)." }
    ],
    pitfalls: [
      { trap: "Mở thẳng cổng ứng dụng (`:8000`) ra Internet bỏ qua Reverse Proxy", fix: "Mất ổ khóa HTTPS, mất Rate Limit và phơi trực tiếp server ứng dụng trước tấn công Slowloris/DDoS." },
      { trap: "Quên nâng giới hạn dung lượng file (`client_max_body_size`)", fix: "Mặc định Reverse Proxy như Nginx chỉ nhận **1MB** — gửi file lớn hơn sẽ ăn ngay lỗi `413 Payload Too Large`!" }
    ],
    application: {
      summary: "Khi lắp kiến trúc cửa biên & Real-time chuẩn vào **App Ghi Âm AI (Tab 02, Tab 06 & Tab 11)**:",
      mapping: [
        { orig: "Reverse Proxy + TLS Termination", ours: "**Nginx** trong Docker trên VPS mở duy nhất cổng `HTTPS :443` với chứng chỉ miễn phí **Let's Encrypt** (tự gia hạn mỗi 90 ngày)." },
        { orig: "Rate Limiter & Body Size Guard", ours: "Bật `limit_req_zone` chặn spam API login/upload (`HTTP 429`) và chỉnh `client_max_body_size 100M;` để nhận file ghi âm 90–180 phút." },
        { orig: "Upstream App (Private Network)", ours: "Chuyển tiếp nội bộ về **`FastAPI (:8000)`** nằm trong mạng kín Docker (không mở cổng 8000 ra ngoài)." },
        { orig: "Chọn cơ chế cập nhật kết quả", ours: "Chọn **Firebase Push FCM** thay vì WebSocket/Polling vì AI chạy 6–8 phút và sinh viên khóa màn hình bỏ túi đi ăn cơm — tắt app vẫn rung chuông!" }
      ],
      adaptations: [
        "**Khi nào mới bật Nginx?** Trong Dev (Task 01–11) ta chạy thẳng FastAPI cục bộ cho lẹ; tới **Task 12 (Infra Prod)** mới dựng đầy đủ `infra/nginx/` + SSL + Rate Limit lên VPS."
      ]
    },
    targetTabs: [
      { pageId: "p01_arch", label: "Áp dụng tại Tab 02 · Architecture →" },
      { pageId: "p08_deploy", label: "Cấu hình thật tại Tab 11 · Deployment →" }
    ]
  },
  {
    id: "tech_backend_mod",
    group: "grp_tech",
    primaryTab: "Tab 02",
    primaryPageId: "p01_arch",
    code: "CẤU TRÚC 02",
    title: "Cấu Trúc Tổ Chức Backend (Modular Monolith + Layered 3 Tầng)",
    tagline: "Kiến trúc tổ chức code Backend chuẩn mực: 1 khối triển khai gọn nhưng chia ngăn độc lập theo nghiệp vụ, bên trong mỗi ngăn chia đúng 3 tầng gọi 1 chiều.",
    analogy: "Giống 1 tòa nhà chung cư (1 app duy nhất) chia thành nhiều căn hộ khóa cửa riêng theo nghiệp vụ và dùng chung 1 trạm điện–nước trung tâm (`platform/`).",
    svg: `<svg viewBox="0 0 780 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Modular Monolith và Layered 3 tầng">
      <rect x="8" y="8" width="764" height="229" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="26" y="32" fill="#6ee7b7" font-size="11.2" font-weight="700">1. MODULAR MONOLITH — CHIA NGĂN THEO NGHIỆP VỤ (MỖI NGĂN LÀM CHỦ BẢNG DB RIÊNG)</text>
      <rect x="26" y="44" width="170" height="56" rx="8" fill="#133326" stroke="#22c55e"/><text x="111" y="68" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Module A</text><text x="111" y="86" fill="#86efac" font-size="9.5" text-anchor="middle">Sở hữu: Bảng nhóm A</text>
      <rect x="212" y="44" width="170" height="56" rx="8" fill="#102a43" stroke="#0ea5e9"/><text x="297" y="68" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Module B</text><text x="297" y="86" fill="#7dd3fc" font-size="9.5" text-anchor="middle">Sở hữu: Bảng nhóm B</text>
      <rect x="398" y="44" width="170" height="56" rx="8" fill="#27183d" stroke="#a855f7"/><text x="483" y="68" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Module C</text><text x="483" y="86" fill="#d8b4fe" font-size="9.5" text-anchor="middle">Sở hữu: Bảng nhóm C</text>
      <rect x="584" y="44" width="172" height="56" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="670" y="68" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Module D (System)</text><text x="670" y="86" fill="#fcd34d" font-size="9.5" text-anchor="middle">Health · Cron Jobs</text>

      <rect x="26" y="112" width="730" height="32" rx="7" fill="#1e293b" stroke="#64748b"/><text x="391" y="132" fill="#cbd5e1" font-size="10.8" font-weight="700" text-anchor="middle">Shared Platform Layer (Đồ dùng chung 1 chỗ: Config · DB Pool · Cache · Storage · Security · Logger)</text>

      <text x="26" y="168" fill="#7dd3fc" font-size="11.2" font-weight="700">2. LAYERED ARCHITECTURE — MỖI NGĂN CHIA 3 TẦNG CHỈ GỌI 1 CHIỀU (TRÁI → PHẢI)</text>
      <rect x="26" y="180" width="194" height="44" rx="8" fill="#0c2d48" stroke="#38bdf8"/><text x="123" y="199" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">1. Presentation (Router)</text><text x="123" y="216" fill="#93c5fd" font-size="9.5" text-anchor="middle">Nhận HTTP · Kiểm Schema</text>
      <line x1="220" y1="202" x2="262" y2="202" stroke="#38bdf8" stroke-width="2"/>
      <rect x="264" y="180" width="218" height="44" rx="8" fill="#113326" stroke="#34d399"/><text x="373" y="199" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">2. Business Logic (Service)</text><text x="373" y="216" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Luật nghiệp vụ · Mặt tiền giao tiếp</text>
      <line x1="482" y1="202" x2="524" y2="202" stroke="#34d399" stroke-width="2"/>
      <rect x="526" y="180" width="230" height="44" rx="8" fill="#172554" stroke="#60a5fa"/><text x="641" y="199" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">3. Data Access (Repository)</text><text x="641" y="216" fill="#bfdbfe" font-size="9.5" text-anchor="middle">Chỉ chạy SQL vào bảng của ngăn này</text>
    </svg>`,
    anatomy: [
      { name: "3 Luật vàng của Modular Monolith", desc: "① **Mỗi bảng DB đúng 1 module làm chủ** (cấm module A tự chạy SQL vào bảng module B). ② **Gọi chéo bắt buộc qua `service`**, không chọc thẳng `repository` nhà hàng xóm. ③ **Hạ tầng chung gom vào 1 chỗ (`platform/`)**." },
      { name: "Tại sao chia 3 tầng `Router → Service → Repository`?", desc: "Tách sạch lớp mạng (`Router`), lớp luật nghiệp vụ (`Service`) và lớp truy vấn dữ liệu (`Repository`). Nhờ đó test `Service` không cần bật web server và đổi DB không làm gãy API." },
      { name: "Chạy bất đồng bộ (`Async Event Loop`)", desc: "Khi 1 request chờ DB/mạng trả về (I/O wait), máy chủ lập tức quay sang phục vụ request khác thay vì đứng đực ra chờ." }
    ],
    pitfalls: [
      { trap: "Viết thẳng SQL và logic tính tiền vào trong `Router`", fix: "Tạo ra 'code mì tôm' khó test; khi Worker/Cron cần dùng lại logic đó phải copy-paste ra 2 bản rồi sửa lệch nhau." },
      { trap: "Tách thành Microservices quá sớm khi đội chỉ có 1–3 người", fix: "Modular Monolith giữ sẵn ranh giới sạch hệt Microservices — khi nào 1 ngăn thực sự quá tải mới nhấc đúng thư mục đó tách ra server riêng!" }
    ],
    application: {
      summary: "Lắp nguyên khuôn Modular Monolith + 3 tầng vào thư mục `backend/app/` của **App Ghi Âm AI (Tab 02 & Task 01–04)**:",
      mapping: [
        { orig: "4 Module nghiệp vụ MVP", ours: "`auth/` (chủ `users`, `user_devices`) · `subjects/` (chủ `subjects`, `subject_keywords`) · `recordings/` (chủ 6 bảng AI Core) · `system/` (`/health` + `scheduler.py`)." },
        { orig: "Shared Platform Layer", ours: "`backend/app/platform/`: `config.py`, `database.py`, `redis.py`, `storage.py`, `security.py`, `exceptions.py`, `logger.py`." },
        { orig: "Giao tiếp liên ngăn qua `service.py`", ours: "Khi `recordings/` (Task 04) cần kiểm tra sinh viên có đúng chủ môn học không, nó **cấm query thẳng bảng `subjects`** mà phải gọi hàm `subjects.service.verify_subject_owner()`!" },
        { orig: "3 Tầng bên trong mỗi ngăn", ours: "`router.py` (FastAPI) → `service.py` (Nghiệp vụ + IDOR) → `repository.py` (SQL/asyncpg) + `schemas.py` (Pydantic)." }
      ],
      adaptations: [
        "**Chừa khe GĐ 2–4:** Sau khi xong MVP, chỉ việc tạo thêm 3 ngăn mới `slides/`, `exams/`, `billing/` nằm ngang hàng mà không phải sửa nát 4 ngăn cũ!"
      ]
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
    title: "Cấu Trúc Cache Chuyên Sâu (4 Tầng · Cache-Aside · TTL/LRU & 3 Căn Bệnh)",
    tagline: "Toàn bộ cấu trúc chuẩn của Caching trong System Design 101: 4 tầng bộ nhớ đệm, luồng Cache-Aside 5 bước, hạn giờ TTL/LRU và cách trị 3 căn bệnh kinh điển.",
    analogy: "Giống tủ lạnh mini đặt ngay cạnh bàn học (RAM Cache) để sẵn vài lon nước hay uống nhất, thay vì mỗi lần khát lại chạy xuống siêu thị tầng trệt (Database ổ cứng).",
    svg: `<svg viewBox="0 0 780 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn 4 tầng Cache và luồng Cache-Aside">
      <rect x="8" y="8" width="764" height="254" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="32" fill="#fde68a" font-size="11.2" font-weight="700">1. BỐN (4) TẦNG CACHE TỪ GẦN NGƯỜI DÙNG ĐẾN SÂU MÁY CHỦ</text>
      <rect x="24" y="42" width="166" height="44" rx="7" fill="#0c2d48" stroke="#38bdf8"/><text x="107" y="61" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Tầng 1 · Browser / App</text><text x="107" y="77" fill="#93c5fd" font-size="9.5" text-anchor="middle">~0ms (Ngay máy khách)</text>
      <line x1="190" y1="64" x2="210" y2="64" stroke="#64748b" stroke-width="2"/>
      <rect x="212" y="42" width="166" height="44" rx="7" fill="#1e1b38" stroke="#818cf8"/><text x="295" y="61" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Tầng 2 · CDN Edge</text><text x="295" y="77" fill="#c7d2fe" font-size="9.5" text-anchor="middle">~10ms (Ảnh, JS, Media tĩnh)</text>
      <line x1="378" y1="64" x2="398" y2="64" stroke="#64748b" stroke-width="2"/>
      <rect x="400" y="42" width="166" height="44" rx="7" fill="#113326" stroke="#34d399"/><text x="483" y="61" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Tầng 3 · Local RAM</text><text x="483" y="77" fill="#6ee7b7" font-size="9.5" text-anchor="middle">~0.1ms (Trong từng App)</text>
      <line x1="566" y1="64" x2="586" y2="64" stroke="#64748b" stroke-width="2"/>
      <rect x="588" y="42" width="168" height="44" rx="7" fill="#3b2610" stroke="#f59e0b"/><text x="672" y="61" fill="#fef3c7" font-size="11" font-weight="700" text-anchor="middle">Tầng 4 · Distributed Cache</text><text x="672" y="77" fill="#fcd34d" font-size="9.5" text-anchor="middle">~1ms (Redis / Memcached)</text>

      <line x1="24" y1="100" x2="756" y2="100" stroke="#334155" stroke-dasharray="4 4"/>
      <text x="24" y="122" fill="#7dd3fc" font-size="11.2" font-weight="700">2. LUỒNG CACHE-ASIDE CHUẨN (CACHE HIT vs CACHE MISS)</text>
      <rect x="24" y="138" width="130" height="56" rx="8" fill="#113326" stroke="#34d399"/><text x="89" y="162" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">App Server</text><text x="89" y="180" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Cần đọc khóa X</text>
      <path d="M154 156 L262 156" stroke="#38bdf8" stroke-width="2"/><text x="208" y="150" fill="#bae6fd" font-size="10" font-weight="700" text-anchor="middle">1. Đọc Cache trước</text>
      <rect x="264" y="134" width="186" height="64" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="357" y="156" fill="#fef3c7" font-size="11.5" font-weight="700" text-anchor="middle">In-Memory Cache (RAM)</text>
      <text x="357" y="174" fill="#86efac" font-size="10" font-weight="700" text-anchor="middle">✅ HIT: Trả ngay (~1ms)</text>
      <text x="357" y="190" fill="#fda4af" font-size="10" font-weight="700" text-anchor="middle">❌ MISS: Chưa có / Hết TTL</text>
      <path d="M450 166 L556 166" stroke="#fb7185" stroke-width="2"/><text x="503" y="158" fill="#fda4af" font-size="10" font-weight="700" text-anchor="middle">2. Nếu MISS</text>
      <rect x="558" y="138" width="198" height="56" rx="8" fill="#172554" stroke="#60a5fa"/><text x="657" y="162" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Primary Database (Disk)</text><text x="657" y="180" fill="#93c5fd" font-size="9.5" text-anchor="middle">Đọc dữ liệu gốc (~20ms)</text>
      <path d="M657 194 L657 224 L357 224 L357 198" stroke="#34d399" stroke-width="2" stroke-dasharray="5 3"/>
      <rect x="394" y="213" width="246" height="20" rx="5" fill="#0f172a"/><text x="517" y="227" fill="#6ee7b7" font-size="10" font-weight="700" text-anchor="middle">3. Nạp ngược lên Cache + gắn hạn giờ TTL</text>
      <text x="24" y="250" fill="#c4b5fd" font-size="10.2" font-weight="700">🧹 Khi RAM đầy: Thuật toán Eviction (LRU — Least Recently Used) tự đuổi món lâu nhất không ai dùng!</text>
    </svg>`,
    anatomy: [
      { name: "1. Ba chiến lược ghi Cache kinh điển", desc: "• **`Cache-Aside` (Phổ biến 90%):** App tự hỏi Cache trước; `Miss` thì xuống DB lấy rồi nạp ngược lên Cache + đặt `TTL`.\n• **`Write-Through`:** Mỗi lần ghi mới đều ghi đồng thời vào cả Cache & DB (khớp 100%, ghi hơi chậm hơn).\n• **`Write-Back`:** Chỉ ghi vào Cache trả OK ngay, sau mới gom xả xuống DB (cực nhanh nhưng có rủi ro mất dữ liệu nếu sập RAM)." },
      { name: "2. Hạn giờ `TTL` & Chính sách đuổi rác `LRU`", desc: "RAM đắt và nhỏ hơn ổ cứng nhiều lần nên **không lưu vĩnh viễn**: bắt buộc gắn **`TTL` (Time To Live)** để tự hết hạn và bật luật **`LRU`** tự đuổi món cũ ít dùng khi RAM đầy." },
      { name: "3. Chỉ số sức khỏe `Cache Hit Rate`", desc: "Hệ thống Cache hiệu quả thường đạt **`Hit Rate > 90%`** — 9/10 yêu cầu trả ngay từ RAM trong ~1ms, giảm tới 90% tải cho Database." }
    ],
    pitfalls: [
      { trap: "Bệnh 1 · Cache Stampede (Vỡ đê)", fix: "1 dữ liệu siêu nóng vừa hết `TTL` đúng lúc 10.000 người cùng bấm → cả 10.000 cùng `Miss` đánh sập DB! **Chữa:** Cộng thêm số giây ngẫu nhiên (**TTL Jitter**) hoặc dùng khóa **Mutex Lock** chỉ cho 1 người đi nạp lại." },
      { trap: "Bệnh 2 · Cache Penetration (Đâm thủng Cache)", fix: "Kẻ xấu gửi liên tục ID không tồn tại (`id=-999`) → Cache không có, DB cũng không có → mọi request đâm xuyên thẳng xuống DB! **Chữa:** Cache luôn kết quả rỗng (`NULL`) trong 30 giây hoặc lọc bằng **Bloom Filter**." },
      { trap: "Bệnh 3 · Stale Data (Dữ liệu cũ lệch DB)", fix: "DB vừa cập nhật mà Cache vẫn giữ bản cũ! **Chữa:** Ngay sau khi `UPDATE` DB xong, **chủ động xóa (`DEL`) khóa trên Cache** (Cache Invalidation)." }
    ],
    application: {
      summary: "Cách **App Ghi Âm AI** áp dụng có chọn lọc cấu trúc Cache gốc lên **Khối 5 (`Redis 7 :6379`)** để không bị over-engineer ở MVP mà vẫn mở rộng tức thì ở GĐ 2–4:",
      mapping: [
        { orig: "Tầng 4 · Distributed Cache (Redis) ở MVP", ours: "MVP dùng Redis lưu **`Refresh Token + TTL (7–30 ngày)`** (đăng xuất chỉ cần `DEL` khóa là hủy phiên tức thì) và đếm **Rate Limit** — chưa cần cache nội dung bài học vì 100 user Postgres đọc < 10ms quá nhẹ." },
        { orig: "Cache-Aside + Invalidation (GĐ 2 & GĐ 4)", ours: "Khi bật **Web Share (GĐ 2)** — 1 link bài giảng được 500 bạn cùng lớp bấm xem → áp dụng thẳng **`Cache-Aside`** lưu JSON 4 Tab trên Redis (`TTL 10p`). Khi mua **VIP (GĐ 4)** → cache `user_vip_status`, hễ Webhook MoMo mở VIP là **`DEL` khóa ngay** để trị bệnh Stale Data!" },
        { orig: "Tầng 1 · Local Client Cache", ours: "Trên App Android, lưu nháp ghi âm và danh sách bài gần nhất trong **SQLite cục bộ** để mở app thấy ngay ~0ms kể cả khi rớt mạng." }
      ],
      adaptations: [
        "**Tại sao không bật Cache-Aside cho mọi API ngay từ Task 01?** Quy tắc vàng: *Không tối ưu sớm khi chưa có nút thắt cổ chai* — ta đã dựng sẵn Redis 7 ở Task 01 nên tới lúc cần bật Cache-Aside chỉ tốn đúng ~15 dòng code!"
      ]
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
    title: "Cấu Trúc Message Queue, Async Worker & Dead-Letter Queue (DLQ)",
    tagline: "Kiến trúc tách việc nhẹ (<1s) khỏi việc nặng (nhiều phút) bằng hộp hàng đợi trung gian để hấp thụ sóng tải đột biến mà không bao giờ sập hệ thống.",
    analogy: "Giống quán trà sữa giờ cao điểm: Thu ngân nhận đơn + in tem dán lên bảng (Producer → Queue) mất 10 giây rồi mời khách ngồi, còn quầy pha chế (Consumer) cứ theo thứ tự tem mà làm đều tay.",
    svg: `<svg viewBox="0 0 780 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Message Queue Producer Consumer và DLQ">
      <rect x="8" y="8" width="764" height="219" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="24" y="54" width="146" height="72" rx="9" fill="#113326" stroke="#34d399"/><text x="97" y="82" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Producer (API)</text><text x="97" y="102" fill="#6ee7b7" font-size="10" text-anchor="middle">Đẩy phiếu → Trả 202</text>
      <line x1="170" y1="90" x2="218" y2="90" stroke="#34d399" stroke-width="2.2"/><text x="194" y="82" fill="#a7f3d0" font-size="9.5" font-weight="700" text-anchor="middle">ENQUEUE</text>

      <rect x="220" y="34" width="234" height="114" rx="10" fill="#3b2610" stroke="#f59e0b"/>
      <text x="337" y="54" fill="#fde68a" font-size="11.2" font-weight="700" text-anchor="middle">MESSAGE BROKER (QUEUE)</text>
      <rect x="236" y="66" width="44" height="36" rx="5" fill="#1e293b" stroke="#fbbf24"/><text x="258" y="88" fill="#fef3c7" font-size="10" font-weight="700" text-anchor="middle">Msg 4</text>
      <rect x="288" y="66" width="44" height="36" rx="5" fill="#1e293b" stroke="#fbbf24"/><text x="310" y="88" fill="#fef3c7" font-size="10" font-weight="700" text-anchor="middle">Msg 3</text>
      <rect x="340" y="66" width="44" height="36" rx="5" fill="#1e293b" stroke="#fbbf24"/><text x="362" y="88" fill="#fef3c7" font-size="10" font-weight="700" text-anchor="middle">Msg 2</text>
      <rect x="392" y="66" width="46" height="36" rx="5" fill="#14532d" stroke="#22c55e"/><text x="415" y="88" fill="#d1fae5" font-size="10" font-weight="700" text-anchor="middle">Msg 1</text>
      <text x="337" y="122" fill="#fcd34d" font-size="9.5" text-anchor="middle">FIFO Queue / Priority Queue · Bền đĩa</text>
      <text x="337" y="138" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Đứng đệm chống dồn tải (Peak Shaving)</text>

      <line x1="454" y1="90" x2="508" y2="90" stroke="#a855f7" stroke-width="2.2"/><text x="481" y="82" fill="#d8b4fe" font-size="9.5" font-weight="700" text-anchor="middle">PULL</text>
      <rect x="510" y="54" width="146" height="72" rx="9" fill="#27183d" stroke="#a855f7"/><text x="583" y="82" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Consumer (Worker)</text><text x="583" y="102" fill="#d8b4fe" font-size="10" text-anchor="middle">Rảnh mới kéo 1 việc</text>
      <line x1="656" y1="74" x2="684" y2="74" stroke="#22c55e" stroke-width="2"/>
      <rect x="686" y="54" width="72" height="38" rx="7" fill="#14532d" stroke="#22c55e"/><text x="722" y="77" fill="#ecfdf5" font-size="10.5" font-weight="700" text-anchor="middle">ACK ✅</text>
      <line x1="656" y1="106" x2="684" y2="106" stroke="#fb7185" stroke-width="2"/>
      <rect x="686" y="98" width="72" height="38" rx="7" fill="#4c0519" stroke="#fb7185"/><text x="722" y="121" fill="#fecdd3" font-size="10" font-weight="700" text-anchor="middle">DLQ / Fail</text>

      <rect x="24" y="164" width="734" height="48" rx="8" fill="#131c2e" stroke="#38bdf8"/>
      <text x="391" y="185" fill="#bae6fd" font-size="10.2" font-weight="700" text-anchor="middle">🛡️ 3 CƠ CHẾ BẢO VỆ BẮT BUỘC CỦA HÀNG ĐỢI CHUẨN SẢN XUẤT:</text>
      <text x="391" y="203" fill="#e2e8f0" font-size="9.8" text-anchor="middle">① Durability (ghi đĩa chống mất khi restart) · ② Idempotency (chạy lại không đẻ dữ liệu trùng) · ③ DLQ / Timeout Rescue (cứu job lỗi)</text>
    </svg>`,
    anatomy: [
      { name: "1. Tách rời 3 vai (`Decoupling`): Producer → Broker → Consumer", desc: "Bên tạo việc và bên làm việc **không cần biết nhau tồn tại** — chỉ nói chuyện gián tiếp qua hộp hàng đợi. Muốn tăng gấp đôi tốc độ xử lý, chỉ việc bật thêm Consumer thứ 2 cùng rút việc!" },
      { name: "2. Chế độ Pull bảo vệ chống quá tải (`Backpressure`)", desc: "Thay vì Server cứ ép đẩy 50 việc nặng cùng lúc làm sập Worker, Worker **chủ động kéo (`PULL`) đúng 1 việc khi rảnh** — 49 việc còn lại nằm yên trong hàng đợi." },
      { name: "3. Dead-Letter Queue (DLQ) & Timeout Rescue", desc: "Khi 1 phiếu bị lỗi liên tục hoặc Consumer sập nguồn giữa chừng sau khi đã rút phiếu, phải có nơi chứa phiếu hỏng (**DLQ**) hoặc đồng hồ ngoài cứu hộ." }
    ],
    pitfalls: [
      { trap: "Nhét nguyên file nặng 15MB vào trong tin nhắn Queue", fix: "Hàng đợi chỉ chứa **tờ phiếu nhỏ vài trăm byte** (`{job_id, file_url}`), còn file nặng bắt buộc cất ở Object Storage (S3/MinIO)!" },
      { trap: "Quên tính lũy đẳng (`Idempotency`) khi Job chạy lại lần 2", fix: "Nếu Job chạy nửa chừng sập rồi chạy lại, lệnh ghi DB phải đảm bảo **không sinh ra 2 bộ dữ liệu trùng nhau** (nhờ `ACID Transaction` + `UNIQUE`)." }
    ],
    application: {
      summary: "Lắp nguyên mô hình Producer → Queue → Consumer vào trục **Upload & Xử lý AI (Tab 06 & Tab 07)** của App Ghi Âm AI:",
      mapping: [
        { orig: "Producer (Đẩy phiếu + Trả 202)", ours: "**FastAPI `POST /api/v1/recordings`** cất file `.m4a` vào MinIO, ghi phiếu `status='queued'` vào Postgres, đẩy JSON siêu nhẹ (`{recording_id}`) bằng **`LPUSH`** rồi trả ngay **`HTTP 202 < 1s`**." },
        { orig: "Message Broker (Hàng đợi bền đĩa)", ours: "**Redis 7 bật `appendonly yes` (AOF)** để lỡ VPS khởi động lại không bay mất hàng chờ của sinh viên. GĐ 1 dùng 1 hàng FIFO; GĐ 4 thêm 1 hàng ưu tiên `queue:vip` rút trước!" },
        { orig: "Consumer (Rảnh mới kéo việc)", ours: "**PC GPU Worker** dùng lệnh **`BRPOP`** (chặn chờ không tốn CPU) — chỉ rút đúng 1 bài để không bao giờ tràn trần **8GB VRAM**." },
        { orig: "DLQ / Timeout Rescue", ours: "**Cron `ghiam_scheduler` trên VPS** mỗi 5 phút quét các bài `processing > 15p` kéo về `failed` để sinh viên bấm `[Thử lại]` an toàn." }
      ],
      adaptations: [
        "**Tại sao chọn Redis List (`LPUSH/BRPOP`) thay vì RabbitMQ hay Kafka?** Vì MVP lưu lượng vừa phải (< 1.000 bài/ngày) và dự án đã có sẵn Redis cho Refresh Token/Cache — dùng chung Redis giúp bớt 1 container nặng RAM!"
      ]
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
    title: "Cấu Trúc Ruột Database (Cây B-Tree Index · WAL · ACID & Row Lock)",
    tagline: "Cơ chế bên trong mọi hệ quản trị CSDL quan hệ (PostgreSQL/MySQL): tại sao B-Tree tìm 1 triệu dòng mất 3 bước nhảy, WAL chống mất dữ liệu khi cúp điện và Row Lock chống tranh chấp.",
    analogy: "B-Tree Index giống mục lục phân tầng của cuốn từ điển 1.000 trang (Chữ A–Z → Trang đầu → Dòng cụ thể): lật đúng 3 lần là thấy thay vì đọc lần lượt từ trang 1 tới trang 1.000.",
    svg: `<svg viewBox="0 0 780 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn cây B-Tree Index và cơ chế WAL ACID">
      <rect x="8" y="8" width="764" height="234" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="32" fill="#7dd3fc" font-size="11.2" font-weight="700">1. CẤU TRÚC CÂY CÂN BẰNG B-TREE INDEX (TÌM 1.000.000 DÒNG CHỈ MẤT 3 BƯỚC!)</text>
      <rect x="295" y="42" width="190" height="32" rx="7" fill="#1e3a5f" stroke="#38bdf8"/><text x="390" y="62" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Root Node: [ 1..500k | 500k..1M ]</text>
      <line x1="340" y1="74" x2="205" y2="98" stroke="#38bdf8" stroke-width="1.8"/>
      <line x1="440" y1="74" x2="575" y2="98" stroke="#38bdf8" stroke-width="1.8"/>
      <rect x="105" y="98" width="200" height="30" rx="6" fill="#113326" stroke="#34d399"/><text x="205" y="117" fill="#d1fae5" font-size="10.2" font-weight="700" text-anchor="middle">Branch 1: [1..250k | 250k..500k]</text>
      <rect x="475" y="98" width="200" height="30" rx="6" fill="#113326" stroke="#34d399"/><text x="575" y="117" fill="#d1fae5" font-size="10.2" font-weight="700" text-anchor="middle">Branch 2: [500k..750k | 750k..1M]</text>
      <line x1="165" y1="128" x2="110" y2="148" stroke="#34d399" stroke-width="1.6"/>
      <line x1="245" y1="128" x2="295" y2="148" stroke="#34d399" stroke-width="1.6"/>
      <line x1="535" y1="128" x2="485" y2="148" stroke="#34d399" stroke-width="1.6"/>
      <line x1="615" y1="128" x2="670" y2="148" stroke="#34d399" stroke-width="1.6"/>
      <rect x="36" y="148" width="150" height="28" rx="5" fill="#1e293b" stroke="#64748b"/><text x="111" y="166" fill="#cbd5e1" font-size="10" text-anchor="middle">Leaf 1 → Disk Ptr</text>
      <rect x="220" y="148" width="150" height="28" rx="5" fill="#1e293b" stroke="#64748b"/><text x="295" y="166" fill="#cbd5e1" font-size="10" text-anchor="middle">Leaf 2 → Disk Ptr</text>
      <rect x="410" y="148" width="150" height="28" rx="5" fill="#3b2610" stroke="#fbbf24"/><text x="485" y="166" fill="#fde68a" font-size="10" font-weight="700" text-anchor="middle">Leaf 3 → Trúng dòng!</text>
      <rect x="594" y="148" width="150" height="28" rx="5" fill="#1e293b" stroke="#64748b"/><text x="669" y="166" fill="#cbd5e1" font-size="10" text-anchor="middle">Leaf 4 → Disk Ptr</text>

      <rect x="24" y="188" width="732" height="44" rx="8" fill="#1e1b38" stroke="#818cf8"/>
      <text x="390" y="207" fill="#e0e7ff" font-size="10.5" font-weight="700" text-anchor="middle">2. CƠ CHẾ BỀN VỮNG WAL (Write-Ahead Log) + 4 TÍNH CHẤT ACID + ROW LOCK</text>
      <text x="390" y="224" fill="#cbd5e1" font-size="9.8" text-anchor="middle">Ghi nhật ký WAL ra đĩa trước khi chốt COMMIT · Lỗi 1 lệnh → ROLLBACK sạch · Khóa từng dòng (Row Lock) chống 2 tiến trình ghi đè!</text>
    </svg>`,
    anatomy: [
      { name: "1. Cây cân bằng B-Tree & Quy tắc Trái-Qua-Phải (`Leftmost Prefix`)", desc: "Cây B-Tree luôn sắp xếp giá trị tăng dần. Với Index kép `(A, B)`, DB sắp theo `A` trước rồi mới tới `B` — nên lọc `WHERE A=... AND B < ...` bay siêu nhanh, còn lọc mỗi `B` bỏ qua `A` thì Index kép **vô tác dụng**!" },
      { name: "2. Write-Ahead Log (`WAL`) & 4 chữ `A-C-I-D`", desc: "**A (Atomicity):** Được ăn cả ngã về không · **C (Consistency):** Luôn đúng ràng buộc khóa ngoại/ENUM · **I (Isolation):** Giao dịch chạy song song không dẫm chân nhau · **D (Durability):** Ghi trước vào nhật ký `WAL` trên đĩa nên mất điện vẫn khôi phục nguyên vẹn 100%." },
      { name: "3. Row-Level Locking chống tranh chấp (`Race Condition`)", desc: "Khi 2 yêu cầu cùng chạm vào 1 dòng trong cùng 1 mili-giây, DB tự khóa chặt đúng dòng đó — ai tới trước cập nhật được `1 dòng`, ai tới sau thấy điều kiện không khớp (`0 dòng`) nên tự dừng an toàn." }
    ],
    pitfalls: [
      { trap: "Đánh Index bừa bãi lên mọi cột trong bảng", fix: "Mỗi Index là 1 cây B-Tree phải sắp xếp lại mỗi khi `INSERT/UPDATE/DELETE` → quá nhiều Index làm thao tác ghi chậm rì và phình ổ cứng." },
      { trap: "Tưởng PostgreSQL tự đánh Index cho cột Khóa ngoại (`FK`)", fix: "PostgreSQL chỉ tự tạo Index cho `PK` và `UNIQUE`, **KHÔNG tự tạo cho `FK`** — thiếu Index trên cột FK sẽ làm quét toàn bảng (`Seq Scan`)." }
    ],
    application: {
      summary: "Áp dụng trực tiếp cơ chế B-Tree, WAL, ACID và Row Lock vào **19 Bảng PostgreSQL 16 (Tab 04 & Tab 05)** của App Ghi Âm AI:",
      mapping: [
        { orig: "Đánh Index cho Khóa ngoại (`FK`)", ours: "Đánh tường minh `INDEX(user_id)` trên `subjects`, `user_devices`, `orders`; `INDEX(subject_id)` trên `recordings`; `INDEX(recording_id)` trên `recording_questions` & `flagged_segments`." },
        { orig: "Index Kép chuẩn Leftmost Prefix", ours: "① `INDEX(status, updated_at)` trên `recordings` cho Cron 5p quét bài `processing > 15p` trong ~1ms · ② `INDEX(user_id, next_review_at)` trên `question_responses` cho Cron 6h sáng nhắc ôn tập!" },
        { orig: "ACID Transaction (Atomicity)", ours: "Ở **Task 07**, GPU Worker lưu đồng thời `transcript_lines` + `ai_outputs` + `recording_questions` + đổi `recordings.status='done'` trong **đúng 1 Transaction** — lỗi giữa chừng `ROLLBACK` sạch không sinh bài nửa vời!" },
        { orig: "Row Lock chống bắn đúp", ours: "Ở GĐ 4 Thanh toán MoMo/VNPay: `UPDATE orders SET status='paid' WHERE id=$1 AND status='pending'` — 2 Webhook tới cùng 1 mili-giây vẫn chỉ mở đúng 1 hợp đồng VIP!" }
      ],
      adaptations: [
        "**Tự sao lưu kết hợp WAL:** Tới Task 08 thêm Cron `pg_dump` tự động lúc 2h sáng nén lưu bản sao dự phòng bên cạnh cơ chế WAL có sẵn của Postgres."
      ]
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
    analogy: "Presigned URL giống chiếc vé gửi xe có đóng giờ hết hạn: người cầm vé xuống thẳng hầm lấy xe (Object Storage) mà không cần phiền lễ tân (Backend) chạy đi khuân hộ.",
    svg: `<svg viewBox="0 0 780 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Object Storage Presigned URL và HTTP 206">
      <rect x="8" y="8" width="764" height="214" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="28" y="42" width="150" height="66" rx="9" fill="#0c2d48" stroke="#38bdf8"/><text x="103" y="70" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Client Player</text><text x="103" y="90" fill="#93c5fd" font-size="10" text-anchor="middle">Muốn tua đến mốc T</text>
      <path d="M178 62 L292 62" stroke="#38bdf8" stroke-width="2"/><text x="235" y="54" fill="#bae6fd" font-size="9.5" font-weight="700" text-anchor="middle">1. Xin quyền truy cập</text>
      <path d="M292 86 L178 86" stroke="#34d399" stroke-width="2" stroke-dasharray="5 3"/><text x="235" y="102" fill="#6ee7b7" font-size="9.5" font-weight="700" text-anchor="middle">2. Presigned URL (TTL)</text>

      <rect x="294" y="42" width="180" height="66" rx="9" fill="#113326" stroke="#34d399"/><text x="384" y="68" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">App Backend API</text><text x="384" y="88" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Ký HMAC cục bộ (~0.1ms)</text>

      <rect x="536" y="42" width="218" height="156" rx="9" fill="#1e293b" stroke="#fbbf24"/>
      <text x="645" y="64" fill="#fde68a" font-size="11.2" font-weight="700" text-anchor="middle">OBJECT STORAGE (S3 API)</text>
      <rect x="552" y="76" width="186" height="44" rx="6" fill="#0f172a" stroke="#38bdf8"/><text x="645" y="95" fill="#bae6fd" font-size="10.2" font-weight="700" text-anchor="middle">Private Bucket (Đóng kín)</text><text x="645" y="111" fill="#94a3b8" font-size="9.5" text-anchor="middle">Key: prefix/object_id.bin</text>
      <text x="645" y="142" fill="#e2e8f0" font-size="9.8" text-anchor="middle">Xác thực chữ ký + hạn giờ</text>
      <text x="645" y="162" fill="#6ee7b7" font-size="9.8" font-weight="700" text-anchor="middle">Cắt đúng đoạn byte yêu cầu</text>
      <text x="645" y="182" fill="#fde68a" font-size="9.8" font-weight="700" text-anchor="middle">Trả HTTP 206 Partial Content</text>

      <path d="M103 108 L103 166 L534 166" stroke="#fbbf24" stroke-width="2.2"/>
      <rect x="148" y="148" width="352" height="36" rx="6" fill="#3b2610" stroke="#f59e0b"/>
      <text x="324" y="164" fill="#fef3c7" font-size="10.2" font-weight="700" text-anchor="middle">3. Tải thẳng từ Storage (KHÔNG qua Backend): Header Range: bytes=X-Y</text>
      <text x="324" y="179" fill="#fde68a" font-size="9.5" text-anchor="middle">Chỉ tải đúng vài trăm KB tại mốc cần tua → Phát ngay tức thì!</text>
    </svg>`,
    anatomy: [
      { name: "1. Cấu trúc phẳng `Bucket + Object Key + Metadata`", desc: "Không giống cây thư mục truyền thống dễ nghẽn khi có hàng triệu file, Object Storage định danh mỗi file bằng 1 **Key duy nhất** trong 1 **Bucket** — mở rộng vô hạn và chuẩn hóa qua S3 API." },
      { name: "2. Chữ ký `Presigned URL` (Không cần mở Public)", desc: "Backend dùng `Secret Key` chung với Object Storage để ký chữ ký mật mã + giờ hết hạn (`Expires`) gắn thẳng lên URL. Kho tự kiểm chữ ký: đúng & còn hạn cho tải, hết giờ tự chặn `403`!" },
      { name: "3. Cơ chế `HTTP Range` & `206 Partial Content`", desc: "Trình phát media gửi tiêu đề `Range: bytes=X-Y`; Storage chỉ đọc và trả về đúng mảnh byte đó với mã `206 Partial Content` thay vì bắt tải toàn bộ file từ đầu." }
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
        { orig: "HTTP Range 206 Partial Content", ours: "Sinh viên chạm vào dòng chữ ở phút 70 trên điện thoại → trình phát Expo Audio gửi `Range: bytes=...` thẳng tới MinIO lấy ~300KB → **loa phát đúng câu giảng tức thì!**" }
      ],
      adaptations: [
        "**Cắt giảm dung lượng 10 lần ngay từ máy khách:** App nén `.m4a` (`AAC 32kbps`) trên điện thoại trước khi nộp nên 90 phút chỉ tốn ~15MB thay vì ~150MB WAV — giúp VPS ổ cứng nhỏ lưu được hàng nghìn bài giảng!"
      ]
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
    analogy: "JWT giống chiếc thẻ từ khách sạn có đóng dấu chống giả (Signature): đi đâu cũng tự mở đúng cửa phòng mình (chống IDOR), nhưng cố sửa số phòng trên thẻ là chữ ký sai lệch và cửa khóa cứng ngay!",
    svg: `<svg viewBox="0 0 780 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn 3 phần JWT và 4 lớp bảo mật">
      <rect x="8" y="8" width="764" height="229" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="32" fill="#fde68a" font-size="11.2" font-weight="700">1. GIẢI PHẪU 3 PHẦN CỦA THẺ JWT (NỐI NHAU BẰNG DẤU CHẤM '.')</text>
      <rect x="24" y="44" width="210" height="72" rx="8" fill="#4c0519" stroke="#fb7185"/><text x="129" y="64" fill="#fecdd3" font-size="11" font-weight="700" text-anchor="middle">Phần 1 · HEADER (Base64)</text><text x="129" y="84" fill="#fda4af" font-size="10" text-anchor="middle">{"alg": "HS256", "typ": "JWT"}</text><text x="129" y="102" fill="#e2e8f0" font-size="9.5" text-anchor="middle">Khai báo thuật toán ký</text>
      <text x="248" y="86" fill="#fde68a" font-size="22" font-weight="800" text-anchor="middle">.</text>
      <rect x="262" y="44" width="234" height="72" rx="8" fill="#27183d" stroke="#a855f7"/><text x="379" y="64" fill="#f3e8ff" font-size="11" font-weight="700" text-anchor="middle">Phần 2 · PAYLOAD (Base64)</text><text x="379" y="84" fill="#d8b4fe" font-size="10" text-anchor="middle">{"sub": "user_id", "exp": ...}</text><text x="379" y="102" fill="#fcd34d" font-size="9.5" font-weight="700" text-anchor="middle">⚠️ Đọc được → Cấm bỏ mật khẩu!</text>
      <text x="510" y="86" fill="#fde68a" font-size="22" font-weight="800" text-anchor="middle">.</text>
      <rect x="524" y="44" width="232" height="72" rx="8" fill="#113326" stroke="#34d399"/><text x="640" y="64" fill="#d1fae5" font-size="11" font-weight="700" text-anchor="middle">Phần 3 · SIGNATURE (HMAC)</text><text x="640" y="84" fill="#6ee7b7" font-size="10" text-anchor="middle">HMAC(Header + Payload, SECRET)</text><text x="640" y="102" fill="#ecfdf5" font-size="9.5" text-anchor="middle">Sửa 1 ký tự → Chữ ký sai ngay!</text>

      <line x1="24" y1="130" x2="756" y2="130" stroke="#334155" stroke-dasharray="4 4"/>
      <text x="24" y="152" fill="#7dd3fc" font-size="11.2" font-weight="700">2. BỐN (4) LỚP KHIÊN BẢO MẬT CHUẨN OWASP CHO MỌI ỨNG DỤNG</text>
      <rect x="24" y="164" width="174" height="58" rx="7" fill="#131c2e" stroke="#38bdf8"/><text x="111" y="185" fill="#bae6fd" font-size="10.5" font-weight="700" text-anchor="middle">1. Mật khẩu: Argon2id</text><text x="111" y="205" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Băm 1 chiều + Salt riêng</text>
      <rect x="210" y="164" width="174" height="58" rx="7" fill="#131c2e" stroke="#34d399"/><text x="297" y="185" fill="#a7f3d0" font-size="10.5" font-weight="700" text-anchor="middle">2. Phiên: Access+Refresh</text><text x="297" y="205" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Access ngắn · Refresh thu hồi</text>
      <rect x="396" y="164" width="174" height="58" rx="7" fill="#131c2e" stroke="#fb7185"/><text x="483" y="185" fill="#fecdd3" font-size="10.5" font-weight="700" text-anchor="middle">3. Quyền: Chống IDOR</text><text x="483" y="205" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Soi chủ sở hữu ở mọi API</text>
      <rect x="582" y="164" width="174" height="58" rx="7" fill="#131c2e" stroke="#fbbf24"/><text x="669" y="185" fill="#fde68a" font-size="10.5" font-weight="700" text-anchor="middle">4. Đối tác: HMAC Webhook</text><text x="669" y="205" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Server-to-Server + ACID</text>
    </svg>`,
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
      summary: "Lắp đủ 4 lớp khiên bảo mật chuẩn vào **Task 02, Task 03 (Tab 08 & Tab 09)** của App Ghi Âm AI:",
      mapping: [
        { orig: "Lớp 1 · Băm mật khẩu (`Argon2id`)", ours: "Module `auth/` băm mật khẩu bằng `Argon2id` cất vào `users.password_hash`; chuẩn hóa `email.lower().strip()` và luôn trả lỗi chung `'Sai email hoặc mật khẩu'` để chống dò email." },
        { orig: "Lớp 2 · Access + Refresh Token", ours: "Cấp **`Access JWT (15–30p)`** + **`Refresh Token` lưu Redis kèm TTL** (giữ sạch 19 bảng SQL không phải đẻ thêm bảng `refresh_tokens`!). Trên Android cất vào **`Expo SecureStore`**." },
        { orig: "Lớp 3 · Chống IDOR ở mọi API", ours: "Mọi câu SQL trong `subjects/` và `recordings/` bắt buộc kẹp **`AND user_id = current_user.id`** lấy từ JWT — cấm tuyệt đối tin `user_id` do client tự gửi lên!" },
        { orig: "Lớp 4 · HMAC Webhook (GĐ 4)", ours: "Đối soát MoMo/VNPay ở Tab 08 kiểm đủ 3 điều kiện: ① Chữ ký `HMAC-SHA256`, ② Đúng `amount` gói cước, ③ `WHERE status='pending'` trong 1 ACID Transaction." }
      ],
      adaptations: [
        "**Chính sách riêng tư riêng của dự án (`Zero Raw Audio`):** Khi mở Web Share ở GĐ 2, link công khai `share_token` chỉ trả Tóm tắt/Mindmap/Transcript chữ — tuyệt đối KHÔNG cấp Presigned URL file giọng nói thầy cô!"
      ]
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
    analogy: "Giống phóng viên đi vào vùng núi mất sóng: cứ thu âm cất chắc vào thẻ nhớ máy (Local SQLite) trước, ra đồng bằng có sóng mới tự gửi về tòa soạn — chỉ xóa thẻ nhớ sau khi tòa soạn xác nhận 'Đã nhận đủ!'.",
    svg: `<svg viewBox="0 0 780 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn Mobile Offline-First và Exponential Backoff">
      <rect x="8" y="8" width="764" height="209" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="24" y="40" width="150" height="74" rx="9" fill="#4c0519" stroke="#fb7185"/><text x="99" y="66" fill="#fecdd3" font-size="11" font-weight="700" text-anchor="middle">1. Foreground Service</text><text x="99" y="86" fill="#fda4af" font-size="9.5" text-anchor="middle">Khai báo OS đang chạy</text><text x="99" y="102" fill="#fda4af" font-size="9.5" text-anchor="middle">Chống Doze Mode tắt</text>
      <line x1="174" y1="77" x2="208" y2="77" stroke="#94a3b8" stroke-width="2"/>
      <rect x="210" y="40" width="150" height="74" rx="9" fill="#1e3a5f" stroke="#38bdf8"/><text x="285" y="66" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">2. Write-Before-Send</text><text x="285" y="86" fill="#93c5fd" font-size="9.5" text-anchor="middle">Lưu file + Local SQLite</text><text x="285" y="102" fill="#93c5fd" font-size="9.5" text-anchor="middle">+ Idempotency UUID</text>
      <line x1="360" y1="77" x2="394" y2="77" stroke="#38bdf8" stroke-width="2"/>
      <rect x="396" y="40" width="176" height="74" rx="9" fill="#3b2610" stroke="#fbbf24"/><text x="484" y="66" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">3. Sync Engine</text><text x="484" y="86" fill="#fef3c7" font-size="9.5" text-anchor="middle">Nghe sự kiện có mạng</text><text x="484" y="102" fill="#fcd34d" font-size="9.5" text-anchor="middle">Lỗi → Backoff + Jitter</text>
      <line x1="572" y1="77" x2="606" y2="77" stroke="#34d399" stroke-width="2"/>
      <rect x="608" y="40" width="148" height="74" rx="9" fill="#14532d" stroke="#22c55e"/><text x="682" y="66" fill="#ecfdf5" font-size="11" font-weight="700" text-anchor="middle">4. Server ACK</text><text x="682" y="86" fill="#86efac" font-size="9.5" text-anchor="middle">Nhận 200/202 xác nhận</text><text x="682" y="102" fill="#86efac" font-size="9.5" text-anchor="middle">Mới xóa bản nháp máy!</text>

      <rect x="24" y="136" width="732" height="64" rx="8" fill="#131c2e" stroke="#a855f7"/>
      <text x="390" y="158" fill="#d8b4fe" font-size="10.8" font-weight="700" text-anchor="middle">⚡ TẠI SAO PHẢI CÓ EXPONENTIAL BACKOFF + JITTER + IDEMPOTENCY KEY?</text>
      <text x="390" y="178" fill="#e2e8f0" font-size="10" text-anchor="middle">• Backoff + Jitter (giãn 2^n giây + ngẫu nhiên): Chống bão thử lại (Retry Storm) đánh sập Server khi mạng vừa có lại!</text>
      <text x="390" y="194" fill="#cbd5e1" font-size="10" text-anchor="middle">• Idempotency Key (UUID): Lỡ đứt mạng ngay lúc Server vừa nhận xong, gửi lại lần 2 Server nhận ra mã cũ không tạo 2 bản trùng!</text>
    </svg>`,
    anatomy: [
      { name: "1. Android Foreground Service", desc: "Hệ điều hành di động có **Doze Mode** tự đóng băng ứng dụng chạy nền sau vài phút để tiết kiệm pin. Khai báo **Foreground Service** (hiện thông báo ghim trên thanh trạng thái) báo hệ điều hành cấm giết tiến trình." },
      { name: "2. Luật `Write-Before-Send` với SQLite Cục bộ", desc: "**LUÔN ghi xong file + bản ghi hàng chờ vào SQLite trên máy TRƯỚC**, sau đó mới thử upload — và **CHỈ xóa bản nháp SAU KHI Server chốt ACK (`HTTP 202`)**." },
      { name: "3. Thuật toán `Exponential Backoff + Jitter` & `Idempotency Key`", desc: "Mỗi lần gửi lỗi, tăng gấp đôi thời gian chờ kèm chút số ngẫu nhiên (**Jitter**) để tránh hàng trăm thiết bị đập vào Server cùng 1 giây; gắn mã **`UUID`** duy nhất chống tạo bản ghi trùng." }
    ],
    pitfalls: [
      { trap: "Chỉ test tính năng chạy nền trên máy ảo PC (Emulator)", fix: "Máy ảo không siết pin gắt như điện thoại thật (Xiaomi/Samsung/Oppo) — bắt buộc test chạy thật trên máy cầm tay và khóa màn hình!" }
    ],
    application: {
      summary: "Lắp nguyên khuôn Mobile Offline-First vào **Task 10 (Ứng dụng Android Expo TS · Tab 01 & Tab 09)**:",
      mapping: [
        { orig: "Foreground Service", ours: "Khai báo quyền `FOREGROUND_SERVICE_MICROPHONE` trên Android kèm thông báo ghim `'Đang ghi âm bài giảng...'` để thu bền suốt **90 phút** kể cả khi sinh viên tắt màn hình." },
        { orig: "Write-Before-Send (Local SQLite)", ours: "Khi bấm Dừng, App nén ngay thành `.m4a` (~15MB) và lưu 1 dòng vào bảng `pending_uploads` của **`expo-sqlite`** kèm `client_uuid` + danh sách mốc giờ Bookmark." },
        { orig: "Sync Engine (Backoff + Jitter)", ours: "Mất sóng giảng đường → App báo *'Đã lưu an toàn trên máy'*. Khi ra ngoài có 4G/Wi-Fi, tự thử gửi lại theo bậc **`10s → 30s → 2p` (+ Jitter)** cho đến khi nhận **`HTTP 202`** mới xóa nháp!" }
      ],
      adaptations: [
        "**Tổ chức code Frontend sạch ngang Backend:** Chia `mobile/src/features/` (`auth/`, `subjects/`, `recording/`, `lecture-detail/`) **cấm import chéo**, còn SQLite helper & API client gom về `mobile/src/shared/`."
      ]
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
    analogy: "Card GPU VRAM nhỏ giống mặt bàn bếp gọn: không đặt cùng lúc 2 cái nồi lớn được — phải nấu xong nồi 1, nhấc hẳn nồi 1 khỏi bàn (tắt tiến trình trả sạch 0GB) rồi mới đặt nồi 2 lên!",
    svg: `<svg viewBox="0 0 780 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn quản lý VRAM AI Pipeline và RAG">
      <rect x="8" y="8" width="764" height="249" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="32" fill="#d8b4fe" font-size="11.2" font-weight="700">1. MÔ HÌNH CÔ LẬP BỘ NHỚ GPU (SUBPROCESS VRAM ISOLATION + QUANTIZATION)</text>
      <line x1="24" y1="48" x2="756" y2="48" stroke="#fb7185" stroke-width="1.5" stroke-dasharray="6 4"/>
      <text x="750" y="44" fill="#fda4af" font-size="9.5" font-weight="700" text-anchor="end">Giới hạn cứng VRAM (Vượt trần = CUDA OOM Crash!)</text>
      <rect x="34" y="96" width="124" height="34" rx="6" fill="#1e293b" stroke="#38bdf8"/><text x="96" y="117" fill="#bae6fd" font-size="10" font-weight="700" text-anchor="middle">Stage 1: Pre-process</text>
      <rect x="174" y="82" width="144" height="48" rx="6" fill="#113326" stroke="#34d399"/><text x="246" y="104" fill="#d1fae5" font-size="10" font-weight="700" text-anchor="middle">Stage 2: Model A (INT8)</text><text x="246" y="120" fill="#6ee7b7" font-size="9.2" text-anchor="middle">Chạy trong Subprocess</text>
      <rect x="330" y="112" width="72" height="18" rx="4" fill="#4c0519" stroke="#fb7185"/><text x="366" y="125" fill="#fecdd3" font-size="9" font-weight="700" text-anchor="middle">EXIT → 0GB</text>
      <rect x="414" y="56" width="166" height="74" rx="6" fill="#27183d" stroke="#a855f7"/><text x="497" y="85" fill="#f3e8ff" font-size="10.2" font-weight="700" text-anchor="middle">Stage 3: Model B (4-bit)</text><text x="497" y="103" fill="#d8b4fe" font-size="9.2" text-anchor="middle">Nén Quantization vừa trần</text><text x="497" y="119" fill="#cbd5e1" font-size="9" text-anchor="middle">Low temp (chống bịa)</text>
      <rect x="596" y="82" width="158" height="48" rx="6" fill="#3b2610" stroke="#fbbf24"/><text x="675" y="104" fill="#fef3c7" font-size="10" font-weight="700" text-anchor="middle">Stage 4: Structured Out</text><text x="675" y="120" fill="#fcd34d" font-size="9.2" text-anchor="middle">Schema Validator → DB</text>

      <line x1="24" y1="146" x2="756" y2="146" stroke="#334155" stroke-dasharray="4 4"/>
      <text x="24" y="168" fill="#7dd3fc" font-size="11.2" font-weight="700">2. KIẾN TRÚC RAG CHUẨN (RETRIEVAL-AUGMENTED GENERATION — TRA SÁCH TRƯỚC KHI TRẢ LỜI)</text>
      <rect x="24" y="180" width="136" height="58" rx="7" fill="#0c2d48" stroke="#38bdf8"/><text x="92" y="204" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="middle">1. Chunking</text><text x="92" y="222" fill="#93c5fd" font-size="9.3" text-anchor="middle">Cắt tài liệu thành đoạn</text>
      <line x1="160" y1="209" x2="184" y2="209" stroke="#38bdf8" stroke-width="2"/>
      <rect x="186" y="180" width="146" height="58" rx="7" fill="#1e1b38" stroke="#818cf8"/><text x="259" y="204" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="middle">2. Embedding</text><text x="259" y="222" fill="#c7d2fe" font-size="9.3" text-anchor="middle">Đổi văn bản → Vector</text>
      <line x1="332" y1="209" x2="356" y2="209" stroke="#818cf8" stroke-width="2"/>
      <rect x="358" y="180" width="164" height="58" rx="7" fill="#113326" stroke="#34d399"/><text x="440" y="204" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="middle">3. Vector Database</text><text x="440" y="222" fill="#6ee7b7" font-size="9.3" text-anchor="middle">Tìm Top-K đoạn sát nghĩa</text>
      <line x1="522" y1="209" x2="546" y2="209" stroke="#34d399" stroke-width="2"/>
      <rect x="548" y="180" width="208" height="58" rx="7" fill="#3b2610" stroke="#fbbf24"/><text x="652" y="204" fill="#fef3c7" font-size="10.5" font-weight="700" text-anchor="middle">4. Grounded LLM Prompt</text><text x="652" y="222" fill="#fcd34d" font-size="9.3" text-anchor="middle">Chỉ sinh đáp án từ Top-K đó!</text>
    </svg>`,
    anatomy: [
      { name: "1. Cô lập VRAM bằng `Subprocess` (thay vì `gc.collect()`)", desc: "Các framework GPU (PyTorch/CUDA) thường giữ lại bộ nhớ đã cấp phát dù biến Python đã bị xóa. Chạy Model A trong 1 **tiến trình hệ điều hành con (`subprocess`)** đảm bảo khi tiến trình tắt, hệ điều hành thu hồi sạch 100% VRAM về `0GB`!" },
      { name: "2. Kỹ thuật nén `Quantization (INT8 / 4-bit)`", desc: "Giảm độ chính xác trọng số từ 16-bit xuống 4-bit/8-bit giúp thu nhỏ kích thước mô hình gấp 3–4 lần (14GB → ~5.7GB) mà chất lượng giữ lại > 97%." },
      { name: "3. Cấu trúc `RAG` (Tra cứu ngữ nghĩa rồi mới hỏi LLM)", desc: "Thay vì nhồi hàng trăm trang tài liệu vượt giới hạn context của LLM, RAG cắt đoạn (`Chunking`) → đổi thành `Vector` lưu vào `Vector DB` → mỗi lần hỏi chỉ rút đúng `Top-K` đoạn sát ý nhất đưa cho AI kèm yêu cầu trích nguồn." }
    ],
    pitfalls: [
      { trap: "Tin mù quáng chuỗi JSON do LLM sinh ra", fix: "LLM có thể quên ngoặc hoặc bịa số liệu → bắt buộc ép qua cổng kiểm chuẩn **`Schema Validator` (`Pydantic`)** trước khi lưu vào Database." },
      { trap: "Quên dọn file tạm trong `/tmp` khi Pipeline văng lỗi", fix: "Đặt lệnh xóa file tạm trong khối **`finally`** để dù thành công hay lỗi thì ổ cứng máy Worker không bao giờ bị đầy tràn." }
    ],
    application: {
      summary: "Lắp chuẩn cô lập VRAM + Quantization + RAG vào **4 Trạm AI trên PC 8GB VRAM (Tab 10 & Task 05–06)** của App Ghi Âm AI:",
      mapping: [
        { orig: "Stage 1 · Pre-process", ours: "**Trạm 1 · Silero VAD (~0.1GB):** Cắt bỏ đoạn im lặng giữa buổi giảng nhưng lưu **`Offset Map`** để cộng bù lại đúng mốc mili-giây gốc!" },
        { orig: "Stage 2 · Model A (INT8 + Subprocess)", ours: "**Trạm 2 · PhoWhisper (`faster-whisper int8`, ~2.0GB):** Chạy trong `subprocess` riêng bóc lời Việt–Anh kèm mốc thời gian, xong việc tắt tiến trình xả sạch VRAM về **`0GB`**!" },
        { orig: "Stage 3 · Model B (4-bit Quantization)", ours: "**Trạm 3 · Qwen2.5-7B 4-bit (~5.7GB < 8GB):** Dùng danh sách từ vựng môn học (`subject_keywords`) sửa chữ nghe nhầm theo ID dòng ở `temperature=0.1` (cấm bịa thêm ý)." },
        { orig: "Stage 4 · Structured Out + Validator", ours: "**Trạm 4 · LLM API (`Prompt V5`) + `Pydantic`:** Cắt bài theo từng khúc ≤15p để không mờ chi tiết, sinh đủ 4 Tab (*Tóm tắt · Chi tiết · Mindmap JSON · Câu hỏi*), qua KCS `Pydantic` rồi `COMMIT` 1 lượt." },
        { orig: "Kiến trúc RAG (GĐ 3 — Thi thử)", ours: "Nhúng 10–15 buổi học của cả môn vào **Qdrant Vector DB** → khi sinh viên bấm *'Tạo đề thi thử'*, RAG rút Top 20–30 đoạn trọng tâm sinh đề kèm chỉ điểm chương yếu (`weak_chapters_json`)." }
      ],
      adaptations: [
        "**Chừa khe linh hoạt giữa Local vs Cloud:** Trạm 1–3 chạy miễn phí tại PC nhà (0đ phí bóc băng), chỉ Trạm 4 gọi LLM API giá rẻ (vài trăm đồng/buổi) để chất lượng Mindmap & Câu hỏi đạt đỉnh!"
      ]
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
    tagline: "Toàn bộ lộ trình tiến hóa hạ tầng chuẩn Big Tech: từ mạng kín Docker/VPN gọn nhẹ cho MVP đến 6 viên gạch mở rộng triệu người (CDN · LB · Stateless · Replica · Sharding/Hash Ring · Sentinel · Circuit Breaker).",
    analogy: "MVP giống 1 quán ăn gọn gàng khóa cửa bếp cẩn thận (Docker + VPN). Khi thành chuỗi 1 triệu khách (Scale), bạn thêm lễ tân chia bàn (Load Balancer), mở thêm 3 bếp phụ chỉ bán món sẵn (Read Replica) và chia chi nhánh theo quận (Sharding + Hash Ring)!",
    svg: `<svg viewBox="0 0 780 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc chuẩn 6 viên gạch Scale triệu người">
      <rect x="8" y="8" width="764" height="249" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="32" fill="#fde68a" font-size="11.2" font-weight="700">KIẾN TRÚC MỞ RỘNG CHUẨN (HIGH-SCALE SYSTEM DESIGN 101 · 100 → 1.000.000+ USERS)</text>
      <rect x="24" y="46" width="110" height="54" rx="8" fill="#0c2d48" stroke="#38bdf8"/><text x="79" y="70" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">1M Clients</text><text x="79" y="88" fill="#93c5fd" font-size="9.5" text-anchor="middle">Mobile &amp; Web</text>
      <line x1="134" y1="73" x2="158" y2="73" stroke="#38bdf8" stroke-width="2"/>
      <rect x="160" y="46" width="112" height="54" rx="8" fill="#1e1b38" stroke="#818cf8"/><text x="216" y="68" fill="#e0e7ff" font-size="11" font-weight="700" text-anchor="middle">1. CDN Edge</text><text x="216" y="86" fill="#c7d2fe" font-size="9.5" text-anchor="middle">Gánh file tĩnh</text>
      <line x1="272" y1="73" x2="296" y2="73" stroke="#818cf8" stroke-width="2"/>
      <rect x="298" y="46" width="136" height="54" rx="8" fill="#3b2610" stroke="#fbbf24"/><text x="366" y="68" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">2. Load Balancer</text><text x="366" y="86" fill="#fef3c7" font-size="9.5" text-anchor="middle">Round-Robin / LeastConn</text>
      <line x1="434" y1="73" x2="462" y2="73" stroke="#fbbf24" stroke-width="2"/>
      <rect x="464" y="40" width="134" height="66" rx="8" fill="#113326" stroke="#34d399"/><text x="531" y="62" fill="#d1fae5" font-size="11" font-weight="700" text-anchor="middle">N App Stateless</text><text x="531" y="80" fill="#6ee7b7" font-size="9.5" text-anchor="middle">API 1 · API 2 · API N</text><text x="531" y="96" fill="#fca5a5" font-size="9" text-anchor="middle">+ Circuit Breaker</text>
      <line x1="598" y1="73" x2="624" y2="73" stroke="#34d399" stroke-width="2"/>
      <rect x="626" y="40" width="132" height="66" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="692" y="62" fill="#fef3c7" font-size="10.5" font-weight="700" text-anchor="middle">3. Cache Cluster</text><text x="692" y="80" fill="#fcd34d" font-size="9.5" text-anchor="middle">+ Sentinel Failover</text><text x="692" y="96" fill="#cbd5e1" font-size="9" text-anchor="middle">Shared Session/Queue</text>

      <rect x="24" y="124" width="356" height="118" rx="9" fill="#131c2e" stroke="#60a5fa"/>
      <text x="202" y="146" fill="#93c5fd" font-size="10.8" font-weight="700" text-anchor="middle">4. DATABASE SCALING: REPLICA &amp; SHARDING</text>
      <text x="38" y="168" fill="#e2e8f0" font-size="10">• <tspan fill="#86efac" font-weight="700">Read Replica:</tspan> 1 máy Chính chuyên GHI → nhân bản sang</text>
      <text x="48" y="184" fill="#cbd5e1" font-size="9.8">3 máy Phụ chuyên ĐỌC (gánh 90% lưu lượng đọc).</text>
      <text x="38" y="206" fill="#e2e8f0" font-size="10">• <tspan fill="#fde68a" font-weight="700">Sharding + Hash Ring:</tspan> Khi 1 ổ đĩa hết chứa nổi → cắt</text>
      <text x="48" y="222" fill="#cbd5e1" font-size="9.8">ngang bảng theo shard_key lên nhiều máy bằng Vòng Băm!</text>

      <rect x="400" y="124" width="358" height="118" rx="9" fill="#131c2e" stroke="#a855f7"/>
      <text x="579" y="146" fill="#d8b4fe" font-size="10.8" font-weight="700" text-anchor="middle">5. HIGH AVAILABILITY &amp; FAULT ISOLATION</text>
      <text x="414" y="168" fill="#e2e8f0" font-size="10">• <tspan fill="#fcd34d" font-weight="700">Auto-Failover (Sentinel):</tspan> Tự phát hiện máy chính chết</text>
      <text x="424" y="184" fill="#cbd5e1" font-size="9.8">và bầu máy phụ lên thay trong vài giây (không gián đoạn).</text>
      <text x="414" y="206" fill="#e2e8f0" font-size="10">• <tspan fill="#fca5a5" font-weight="700">Circuit Breaker (Cầu dao):</tspan> Đối tác lỗi liên tục → tự ngắt</text>
      <text x="424" y="222" fill="#cbd5e1" font-size="9.8">tạm 30s trả fallback, không kéo sập toàn bộ hệ thống!</text>
    </svg>`,
    anatomy: [
      { name: "1. Load Balancer & Server Stateless (Ngang vs Dọc)", desc: "Tăng RAM/CPU 1 máy gọi là **Vertical Scaling** (dễ nhưng chạm trần). Nhân bản 1 Server thành N Server giống hệt nhau đặt sau **Load Balancer** gọi là **Horizontal Scaling** — điều kiện bắt buộc: Server phải **`Stateless`** (không cất phiên đăng nhập trên RAM máy lẻ mà đẩy sang Redis dùng chung!)." },
      { name: "2. Read Replica · Sharding · Consistent Hashing (`Hash Ring`)", desc: "• **Read Replica:** Tách Đọc sang các máy phụ (làm trước vì dễ và gánh 90% tải).\n• **Sharding:** Cắt ngang bảng khổng lồ thành nhiều mảnh trên nhiều máy.\n• **Hash Ring (Consistent Hashing):** Xếp máy chủ lên vòng tròn băm — khi thêm/bớt 1 máy chỉ phải dời phần nhỏ dữ liệu thay vì đảo lộn toàn bộ!" },
      { name: "3. Auto-Failover (`Sentinel`) & `Circuit Breaker`", desc: "**Sentinel** tự bầu máy phụ lên thay khi máy chính chết; **Circuit Breaker** như cầu dao điện — hễ API bên thứ 3 lỗi liên tiếp thì tự ngắt tạm 30s để bảo vệ phần lõi hệ thống vẫn sống." }
    ],
    pitfalls: [
      { trap: "Lôi Kubernetes, Sharding, Hash Ring vào dự án MVP 100 người", fix: "Đó là **Over-engineering** đốt tiền & thời gian! Hiểu chắc 6 viên gạch này để thiết kế sẵn kiến trúc **Stateless** ngay từ ngày 1 và biết chính xác cột mốc nào mới bấm nút nâng cấp." }
    ],
    application: {
      summary: "Cách **App Ghi Âm AI** áp dụng thực tế theo **2 cấp độ (MVP hôm nay → Lộ trình Scale ngày mai ở Tab 11)**:",
      mapping: [
        { orig: "Hạ tầng MVP (100 – 2.000 sinh viên)", ours: "**Docker Compose** trên 1 VPS 24/7 (mạng nội bộ kín, chỉ Nginx mở `:443`) + **1 PC GPU nhà** nối 1 chiều qua **WireGuard VPN (`UDP :51820`)** vượt rào CGNAT + **FastAPI Stateless** (JWT + Refresh lưu Redis)." },
        { orig: "Mốc Scale 10.000+ sinh viên", ours: "Bật **Cloudflare CDN** gánh Web Share/file tĩnh · nhân bản 2–3 container FastAPI sau Nginx **Load Balancer** (nhờ đã thiết kế Stateless từ MVP!) · thêm **1 PC GPU thứ 2** cùng `BRPOP` từ Redis!" },
        { orig: "Mốc Scale 100.000+ sinh viên", ours: "Thêm **PostgreSQL Read Replica** tách luồng đọc 4 Tab · bật **Redis Sentinel** chống chết đơn điểm · bọc **Circuit Breaker** cho Trạm 4 LLM API & cổng thanh toán MoMo/VNPay." }
      ],
      adaptations: [
        "**Chủ đích vàng của dự án:** Thiết kế sẵn `Stateless Backend` + `Queue Pull Worker` + `S3 API MinIO` ngay từ MVP tốn **0 đồng thêm**, nhưng giúp sau này nâng cấp từng viên gạch Scale mà **không phải viết lại code lõi**!"
      ]
    },
    targetTabs: [{ pageId: "p08_deploy", label: "Áp dụng ngay tại Tab 11 · Deployment →" }]
  }
];
