// ============================================================================
// THƯ VIỆN 17 CẤU TRÚC GỐC SYSTEM DESIGN (SYSTEM DESIGN 101 · v26)
// Gồm 2 tầng:
//   - PHẦN A: 7 Cấu Trúc Bản Vẽ (Luật đọc & vẽ chuẩn 7 loại sơ đồ)
//   - PHẦN B: 10 Cấu Trúc Kỹ Thuật Lõi (Ruột bên trong + Sơ đồ SVG + Bẫy & Cách chữa)
// Học cấu trúc gốc ở đây → rồi nhìn sang 12 Tab Draw.io thấy ngay cách lắp ghép thật!
// ============================================================================

window.SD_STRUCTURES_GROUPS = [
  {
    id: "grp_diagrams",
    code: "PHẦN A · CẤU TRÚC BẢN VẼ",
    title: "7 Loại Cấu Trúc Sơ Đồ Trong System Design",
    desc: "Mỗi Tab trên Draw.io thuộc 1 loại sơ đồ khác nhau. Hiểu đúng ký hiệu & luật đọc của 7 loại sơ đồ này trước khi mở 12 Tab dự án!"
  },
  {
    id: "grp_tech",
    code: "PHẦN B · CẤU TRÚC KỸ THUẬT LÕI (SYSTEM DESIGN 101)",
    title: "10 Cấu Trúc Kỹ Thuật Lõi (Gồm Cache, Queue, B-Tree, Auth, AI & Scale)",
    desc: "Mổ xẻ ruột bên trong, sơ đồ luồng chạy từng bước và các căn bệnh kinh điển của từng viên gạch kiến trúc — học 1 lần dùng cho MỌI dự án sau này!"
  }
];

window.SD_STRUCTURES = [
  // ==========================================================================
  // PHẦN A · 7 CẤU TRÚC BẢN VẼ
  // ==========================================================================
  {
    id: "sd_story",
    group: "grp_diagrams",
    code: "SƠ ĐỒ 01",
    title: "Cấu Trúc User Story Map (Bản Đồ Hành Trình & Cắt Phạm Vi)",
    tagline: "Biến 1 danh sách tính năng dài ngoằng thành bảng 2 chiều (Thời gian × Ưu tiên) để cắt gọn bản MVP.",
    svg: `<svg viewBox="0 0 780 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc User Story Map">
      <defs><marker id="arrCyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/></marker></defs>
      <rect x="8" y="8" width="764" height="234" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="34" fill="#7dd3fc" font-size="12" font-weight="700">TRỤC NGANG: HÀNH TRÌNH NGƯỜI DÙNG (TRÁI → PHẢI)</text>
      <rect x="24" y="46" width="165" height="38" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="106" y="70" fill="#f8fafc" font-size="12" font-weight="700" text-anchor="middle">1. Chuẩn bị / Đăng nhập</text>
      <path d="M192 65 L212 65" stroke="#38bdf8" stroke-width="2" marker-end="url(#arrCyan)"/>
      <rect x="216" y="46" width="165" height="38" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="298" y="70" fill="#f8fafc" font-size="12" font-weight="700" text-anchor="middle">2. Hành động cốt lõi</text>
      <path d="M384 65 L404 65" stroke="#38bdf8" stroke-width="2" marker-end="url(#arrCyan)"/>
      <rect x="408" y="46" width="165" height="38" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="490" y="70" fill="#f8fafc" font-size="12" font-weight="700" text-anchor="middle">3. Nhận kết quả</text>
      <path d="M576 65 L596 65" stroke="#38bdf8" stroke-width="2" marker-end="url(#arrCyan)"/>
      <rect x="600" y="46" width="156" height="38" rx="8" fill="#1e293b" stroke="#64748b"/><text x="678" y="70" fill="#cbd5e1" font-size="12" font-weight="700" text-anchor="middle">4. Mở rộng / Thu tiền</text>
      <rect x="24" y="98" width="549" height="44" rx="8" fill="#113326" stroke="#34d399"/><text x="298" y="125" fill="#d1fae5" font-size="12" font-weight="700" text-anchor="middle">SLICE 1: MVP — Phải đi trọn 1 vòng Khép Kín từ Bước 1 → 2 → 3</text>
      <line x1="20" y1="156" x2="760" y2="156" stroke="#fb7185" stroke-width="2.5" stroke-dasharray="8 5"/>
      <rect x="245" y="144" width="290" height="24" rx="6" fill="#4c0519" stroke="#fb7185"/><text x="390" y="160" fill="#fecdd3" font-size="11" font-weight="700" text-anchor="middle">✂️ ĐƯỜNG CẮT RELEASE CUT (KHÓA PHẠM VI MVP)</text>
      <rect x="24" y="180" width="732" height="44" rx="8" fill="#1e1b38" stroke="#818cf8" stroke-dasharray="5 3"/><text x="390" y="207" fill="#e0e7ff" font-size="12" font-weight="700" text-anchor="middle">SLICE 2 &amp; 3: Tính năng giữ chân &amp; thu tiền (Đẩy xuống dưới đường cắt, làm sau khi MVP chạy ngon)</text>
    </svg>`,
    whenToUse: "Dùng ở **ngày đầu tiên của mọi dự án** ngay sau khi chốt đề bài (PRD), trước khi vẽ bất kỳ sơ đồ kỹ thuật hay bảng Database nào.",
    anatomy: [
      { name: "Hàng xương sống trên cùng (Backbone)", desc: "Xếp các hoạt động lớn của người dùng theo đúng **trình tự thời gian từ trái sang phải** (Đầu kỳ → Trong lớp → Sau lớp → Cuối kỳ)." },
      { name: "Trục dọc theo độ ưu tiên (Slices)", desc: "Đẩy những việc **sống còn bắt buộc có** lên hàng trên cùng (Slice 1 = MVP), đẩy các tính năng 'có thì tốt' xuống các hàng dưới (Slice 2, Slice 3)." },
      { name: "Đường cắt đỏ (Release Cut)", desc: "Vạch khóa cứng phạm vi ra mắt bản 1.0 — mọi thứ nằm dưới vạch đỏ bị **cấm code trước khi MVP ra mắt** để chữa bệnh phình phạm vi (`Scope Creep`)." }
    ],
    pitfalls: [
      { trap: "Cắt MVP bị cụt giữa đường", fix: "MVP bắt buộc phải đi trọn 1 đường ngang (có Đăng nhập → Thu âm → Xem kết quả) chứ không làm thật đẹp mỗi màn hình Đăng nhập rồi dừng." },
      { trap: "Bỏ quên rủi ro kỹ thuật số 1", fix: "Phải tô đỏ ô rủi ro nhất ngay trên Slice 1 (VD: Thu âm nền 90p + Offline SQLite) để ưu tiên test trên máy thật sớm nhất." }
    ],
    appliedIn: "Trong App Ghi Âm AI, cấu trúc này được ứng dụng trọn vẹn ở **Tab 01 · Story Map** để khóa gọn **12 Task MVP** và đẩy Slide PDF, Web Share, Thi thử RAG, MoMo xuống dưới vạch đỏ.",
    targetTabs: [{ pageId: "p06_story", label: "Mở Tab 01 · Story Map →" }]
  },
  {
    id: "sd_c4",
    group: "grp_diagrams",
    code: "SƠ ĐỒ 02",
    title: "Cấu Trúc Kiến Trúc Tổng Thể (C4 Container & 3 Vùng Không Gian)",
    tagline: "Cách vẽ bức tranh toàn cảnh hệ thống chuẩn Big Tech: chia 3 lớp từ ngoài vào trong, mỗi hộp đủ 2 phần Nghiệp vụ + Công nghệ.",
    svg: `<svg viewBox="0 0 780 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc C4 Container 3 vùng">
      <rect x="8" y="8" width="764" height="214" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="24" y="24" width="210" height="182" rx="10" fill="#131c2e" stroke="#38bdf8" stroke-dasharray="5 3"/>
      <text x="129" y="46" fill="#7dd3fc" font-size="11.5" font-weight="700" text-anchor="middle">VÙNG 1 · NGƯỜI DÙNG &amp; CỔNG BIÊN</text>
      <rect x="42" y="60" width="174" height="52" rx="8" fill="#0c2d48" stroke="#38bdf8"/><text x="129" y="82" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">App Mobile / Web SPA</text><text x="129" y="100" fill="#93c5fd" font-size="10" text-anchor="middle">Giao diện người dùng</text>
      <rect x="42" y="130" width="174" height="58" rx="8" fill="#1e293b" stroke="#fbbf24"/><text x="129" y="154" fill="#fde68a" font-size="11.5" font-weight="700" text-anchor="middle">Reverse Proxy (Nginx)</text><text x="129" y="174" fill="#cbd5e1" font-size="10" text-anchor="middle">HTTPS :443 · Rate Limit</text>

      <rect x="268" y="24" width="244" height="182" rx="10" fill="#131c2e" stroke="#34d399" stroke-dasharray="5 3"/>
      <text x="390" y="46" fill="#6ee7b7" font-size="11.5" font-weight="700" text-anchor="middle">VÙNG 2 · BỘ NÃO XỬ LÝ &amp; HÀNG ĐỢI</text>
      <rect x="286" y="60" width="208" height="44" rx="8" fill="#113326" stroke="#34d399"/><text x="390" y="86" fill="#ecfdf5" font-size="11.5" font-weight="700" text-anchor="middle">Backend API + Cron (Sync &lt;1s)</text>
      <rect x="286" y="114" width="208" height="32" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="390" y="134" fill="#fef3c7" font-size="11" font-weight="700" text-anchor="middle">Message Queue (Redis)</text>
      <rect x="286" y="156" width="208" height="36" rx="8" fill="#27183d" stroke="#a855f7"/><text x="390" y="178" fill="#f3e8ff" font-size="11" font-weight="700" text-anchor="middle">Background Worker (Việc nặng)</text>

      <rect x="546" y="24" width="210" height="182" rx="10" fill="#131c2e" stroke="#a78bfa" stroke-dasharray="5 3"/>
      <text x="651" y="46" fill="#c4b5fd" font-size="11.5" font-weight="700" text-anchor="middle">VÙNG 3 · KHO LƯU TRỮ &amp; ĐỐI TÁC</text>
      <rect x="564" y="60" width="174" height="38" rx="8" fill="#172554" stroke="#60a5fa"/><text x="651" y="83" fill="#dbeafe" font-size="11" font-weight="700" text-anchor="middle">SQL Database (Chữ &amp; Số)</text>
      <rect x="564" y="108" width="174" height="38" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="651" y="131" fill="#e0f2fe" font-size="11" font-weight="700" text-anchor="middle">Object Storage (File nặng)</text>
      <rect x="564" y="156" width="174" height="36" rx="8" fill="#312e81" stroke="#818cf8"/><text x="651" y="178" fill="#e0e7ff" font-size="11" font-weight="700" text-anchor="middle">Đối tác (FCM · Thanh toán)</text>

      <path d="M234 115 L268 115" stroke="#fbbf24" stroke-width="2.5"/>
      <path d="M512 115 L546 115" stroke="#34d399" stroke-width="2.5"/>
    </svg>`,
    whenToUse: "Dùng làm **bản đồ trung tâm** giải thích toàn hệ thống gồm bao nhiêu khối chạy độc lập (Container/Process) và chúng giao tiếp với nhau qua giao thức nào.",
    anatomy: [
      { name: "3 Vùng từ trái sang phải", desc: "**Trái:** Thiết bị người dùng & Cổng biên (Nginx) → **Giữa:** Xử lý nghiệp vụ (API, Queue, Worker) → **Phải:** Lưu trữ bền vững & Dịch vụ đối tác." },
      { name: "Cấu trúc chuẩn 1 chiếc hộp (C4 Box)", desc: "Mỗi hộp luôn có 3 phần: **① Tên khối**, **② Chức năng nghiệp vụ làm gì** (chữ trắng), **③ Dòng đáy kỹ thuật** ghi rõ công cụ, cổng mạng & công nghệ (chữ xanh sáng)." },
      { name: "Mũi tên có nhãn giao thức", desc: "Không bao giờ vẽ mũi tên trơn! Mỗi mũi tên bắt buộc ghi rõ **đi bằng giao thức nào & mang theo cái gì** (VD: `HTTPS :443 (JWT + Audio)`, `LPUSH phiếu việc`)." }
    ],
    pitfalls: [
      { trap: "Vẽ lẫn lộn bảng Database vào sơ đồ tổng thể", fix: "Sơ đồ C4 chỉ vẽ 1 hộp `PostgreSQL 16` đại diện cho kho DB — chi tiết 19 bảng phải tách riêng sang sơ đồ ERD!" },
      { trap: "Vẽ mũi tên 2 chiều mờ nhạt không biết ai gọi ai", fix: "Luôn vẽ rõ chiều chủ động gọi (Client → Nginx → FastAPI; Worker chủ động kéo `BRPOP` từ Redis)." }
    ],
    appliedIn: "Ứng dụng trực tiếp ở **Tab 02 · Architecture (9 Khối & 4 Trục)** của dự án App Ghi Âm AI.",
    targetTabs: [{ pageId: "p01_arch", label: "Mở Tab 02 · Architecture →" }]
  },
  {
    id: "sd_erd",
    group: "grp_diagrams",
    code: "SƠ ĐỒ 03",
    title: "Cấu Trúc Sơ Đồ Cơ Sở Dữ Liệu (ERD · 3NF · DBML)",
    tagline: "Cách biến nghiệp vụ thành Thực thể (Bảng), Thuộc tính (Cột), Mối quan hệ (1-1 / 1-N / N-N) và 3 Luật Xóa an toàn.",
    svg: `<svg viewBox="0 0 780 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc ERD 1-1 1-N N-N">
      <rect x="8" y="8" width="764" height="214" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="26" y="34" width="175" height="162" rx="8" fill="#133326" stroke="#22c55e"/>
      <text x="113" y="56" fill="#86efac" font-size="12" font-weight="700" text-anchor="middle">Bảng Cha (users)</text>
      <line x1="26" y1="66" x2="201" y2="66" stroke="#22c55e"/>
      <text x="38" y="88" fill="#fde68a" font-size="11" font-weight="700">id [PK] uuid</text>
      <text x="38" y="110" fill="#e2e8f0" font-size="11">email [UQ, NN]</text>
      <text x="38" y="132" fill="#e2e8f0" font-size="11">password_hash</text>
      <text x="38" y="154" fill="#94a3b8" font-size="10.5">deactivated_at</text>
      <text x="38" y="180" fill="#6ee7b7" font-size="10">1 dòng = 1 sinh viên</text>

      <path d="M201 92 L292 92" stroke="#38bdf8" stroke-width="2.2"/>
      <rect x="210" y="70" width="74" height="18" rx="4" fill="#0f172a"/><text x="247" y="83" fill="#7dd3fc" font-size="10" font-weight="700" text-anchor="middle">1 — N</text>

      <rect x="292" y="34" width="196" height="162" rx="8" fill="#102a43" stroke="#38bdf8"/>
      <text x="390" y="56" fill="#7dd3fc" font-size="12" font-weight="700" text-anchor="middle">Bảng Con (subjects)</text>
      <line x1="292" y1="66" x2="488" y2="66" stroke="#38bdf8"/>
      <text x="304" y="88" fill="#fde68a" font-size="11" font-weight="700">id [PK] uuid</text>
      <text x="304" y="110" fill="#38bdf8" font-size="11" font-weight="700">user_id [FK] → users.id</text>
      <text x="304" y="132" fill="#e2e8f0" font-size="11">name [NN] varchar</text>
      <text x="304" y="154" fill="#cbd5e1" font-size="10.5">INDEX (user_id)</text>
      <text x="304" y="180" fill="#93c5fd" font-size="10">Luật: ON DELETE CASCADE</text>

      <rect x="524" y="34" width="232" height="162" rx="8" fill="#1f1a12" stroke="#f59e0b"/>
      <text x="640" y="56" fill="#fde68a" font-size="12" font-weight="700" text-anchor="middle">3 Luật Bắt Buộc Khi Thiết Kế</text>
      <line x1="524" y1="66" x2="756" y2="66" stroke="#f59e0b"/>
      <text x="536" y="90" fill="#e2e8f0" font-size="11">① 1–1: FK gắn thêm [UNIQUE]</text>
      <text x="536" y="114" fill="#e2e8f0" font-size="11">② 1–N: Bảng N giữ cột [FK]</text>
      <text x="536" y="138" fill="#e2e8f0" font-size="11">③ N–N: Tách bảng trung gian</text>
      <text x="536" y="164" fill="#fcd34d" font-size="10.5" font-weight="700">Xóa: CASCADE · SET NULL ·</text>
      <text x="536" y="182" fill="#fca5a5" font-size="10.5" font-weight="700">RESTRICT (khóa bảng tiền!)</text>
    </svg>`,
    whenToUse: "Dùng để chốt cấu trúc lưu trữ vật lý trước khi viết câu lệnh SQL (`CREATE TABLE`) — giúp mọi người nhìn thấy dữ liệu liên kết nhau ra sao.",
    anatomy: [
      { name: "Khóa chính (PK) & Khóa ngoại (FK)", desc: "**PK** định danh duy nhất 1 dòng; **FK** nằm ở bảng Con trỏ về PK của bảng Cha để PostgreSQL khóa chặt toàn vẹn dữ liệu." },
      { name: "3 Kiểu quan hệ (`1-1`, `1-N`, `N-N`)", desc: "`1-1` (thêm `UNIQUE` lên FK như `recordings — ai_outputs`), `1-N` (phổ biến nhất), và `N-N` (bắt buộc đẻ thêm bảng trung gian có khóa chính kép như `subscription_members`)." },
      { name: "Gom Cụm chức năng (`TableGroup`)", desc: "Khi DB trên 10 bảng, phải gom các bảng cùng nghiệp vụ vào từng Cụm màu riêng để người đọc hiểu nhanh trong 30 giây." }
    ],
    pitfalls: [
      { trap: "Nhồi nhiều giá trị vào 1 cột chuỗi (phá chuẩn 1NF)", fix: "Tuyệt đối không lưu `'Toán, Lý, Hóa'` vào 1 ô — tách thành bảng con (`subject_keywords`) để lọc, đếm và đánh Index được." },
      { trap: "Đặt `CASCADE` bừa bãi cho bảng hóa đơn", fix: "Mọi bảng dính tới tiền thật (`orders`, `subscriptions`) bắt buộc dùng `ON DELETE RESTRICT` + Xóa mềm (`deactivated_at`)." }
    ],
    appliedIn: "Ứng dụng ở **Tab 03 (6 Cụm Toàn Cảnh)**, **Tab 04 (Cụm 1–3 MVP)** và **Tab 05 (Cụm 4–6 & 8 ENUM)**.",
    targetTabs: [
      { pageId: "p02_db_5c", label: "Mở Tab 03 · DB 6 Cụm →" },
      { pageId: "p02a_db_mvp", label: "Mở Tab 04 · 10 Bảng MVP →" }
    ]
  },
  {
    id: "sd_seq",
    group: "grp_diagrams",
    code: "SƠ ĐỒ 04",
    title: "Cấu Trúc Sequence Diagram (Sơ Đồ Trình Tự Thời Gian)",
    tagline: "Diễn tả cuộc đối thoại từng giây từ trên xuống dưới giữa các thành phần — ai gọi ai trước, ai trả lời ai sau, lỗi thì rẽ đi đâu.",
    svg: `<svg viewBox="0 0 780 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc Sequence Diagram">
      <rect x="8" y="8" width="764" height="214" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="44" y="22" width="120" height="32" rx="6" fill="#0c2d48" stroke="#38bdf8"/><text x="104" y="42" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">App Mobile</text>
      <rect x="254" y="22" width="120" height="32" rx="6" fill="#113326" stroke="#34d399"/><text x="314" y="42" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">FastAPI</text>
      <rect x="464" y="22" width="120" height="32" rx="6" fill="#3b2610" stroke="#f59e0b"/><text x="524" y="42" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Redis / DB</text>
      <rect x="636" y="22" width="116" height="32" rx="6" fill="#27183d" stroke="#a855f7"/><text x="694" y="42" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">GPU Worker</text>
      <line x1="104" y1="54" x2="104" y2="210" stroke="#475569" stroke-dasharray="4 4"/>
      <line x1="314" y1="54" x2="314" y2="210" stroke="#475569" stroke-dasharray="4 4"/>
      <line x1="524" y1="54" x2="524" y2="210" stroke="#475569" stroke-dasharray="4 4"/>
      <line x1="694" y1="54" x2="694" y2="210" stroke="#475569" stroke-dasharray="4 4"/>
      <line x1="104" y1="78" x2="310" y2="78" stroke="#38bdf8" stroke-width="2"/><text x="207" y="72" fill="#bae6fd" font-size="10.5" font-weight="700" text-anchor="middle">1. POST /upload (Nét liền: Gọi đi)</text>
      <line x1="314" y1="104" x2="520" y2="104" stroke="#34d399" stroke-width="2"/><text x="417" y="98" fill="#a7f3d0" font-size="10.5" font-weight="700" text-anchor="middle">2. LPUSH phiếu việc</text>
      <line x1="310" y1="126" x2="108" y2="126" stroke="#34d399" stroke-width="2" stroke-dasharray="5 3"/><text x="207" y="120" fill="#6ee7b7" font-size="10.5" font-weight="700" text-anchor="middle">3. HTTP 202 (Nét đứt: Trả về)</text>
      <rect x="290" y="142" width="445" height="62" rx="6" fill="rgba(168,85,247,0.10)" stroke="#a855f7"/>
      <rect x="290" y="142" width="120" height="18" rx="3" fill="#581c87"/><text x="350" y="155" fill="#f3e8ff" font-size="10" font-weight="700" text-anchor="middle">KHUNG ALT (IF/ELSE)</text>
      <text x="515" y="174" fill="#86efac" font-size="10.5" font-weight="700" text-anchor="middle">[Thành công] COMMIT 4 bảng → Bắn chuông FCM</text>
      <line x1="296" y1="181" x2="728" y2="181" stroke="#a855f7" stroke-dasharray="4 3"/>
      <text x="515" y="197" fill="#fca5a5" font-size="10.5" font-weight="700" text-anchor="middle">[else: Lỗi] ROLLBACK + Xả VRAM → status = failed</text>
    </svg>`,
    whenToUse: "Dùng cho các luồng quan trọng có nhiều bên tham gia theo đúng thứ tự thời gian (Upload file, Đăng nhập, Thanh toán Webhook).",
    anatomy: [
      { name: "Đường sống dọc (Lifeline)", desc: "Mỗi hệ thống là 1 cột thẳng đứng. Thời gian chạy **từ trên xuống dưới** — mũi tên nằm trên luôn xảy ra TRƯỚC mũi tên nằm dưới." },
      { name: "Nét liền vs Nét đứt", desc: "**Mũi tên nét liền:** Lệnh gọi yêu cầu đi (`POST`, `LPUSH`, `SELECT`). **Mũi tên nét đứt:** Kết quả phản hồi trả về (`HTTP 202`, `JWT`, `JSON`)." },
      { name: "Khung `ALT` (Alternative)", desc: "Hộp chia 2 nửa bằng đường nét đứt ngang để vẽ đủ cả 2 kịch bản: **nhánh đẹp (Happy Path)** ở trên và **`[else: Lỗi]`** ở dưới." }
    ],
    pitfalls: [
      { trap: "Chỉ vẽ mỗi đường thành công (quên khung ALT)", fix: "Lập trình viên thực chiến luôn phải vẽ rõ nhánh `[else: Sai chữ ký HMAC / Tràn VRAM]` để biết hệ thống tự cứu ra sao." },
      { trap: "Đánh số nhảy cóc không theo trục từ trên xuống", fix: "Đánh số `1, 2, 3...` chặt chẽ từ trên xuống để người xem đối chiếu từng bước với code thật." }
    ],
    appliedIn: "Ứng dụng ở **Tab 06 (Upload 202 & AI)** và **Tab 08 (Đăng nhập JWT & Thanh toán HMAC)**.",
    targetTabs: [
      { pageId: "p03a_seq_up", label: "Mở Tab 06 · Sequence Upload →" },
      { pageId: "p03b_seq_auth", label: "Mở Tab 08 · Sequence Auth →" }
    ]
  },
  {
    id: "sd_state",
    group: "grp_diagrams",
    code: "SƠ ĐỒ 05",
    title: "Cấu Trúc State Machine (Máy Trạng Thái Hữu Hạn)",
    tagline: "Khóa chặt vòng đời của 1 đối tượng (đơn hàng, bài ghi âm) qua các trạng thái hợp lệ — cấm nhảy cóc và cấm kẹt vĩnh viễn.",
    svg: `<svg viewBox="0 0 780 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc State Machine">
      <rect x="8" y="8" width="764" height="199" rx="12" fill="#0b1220" stroke="#334155"/>
      <circle cx="48" cy="78" r="14" fill="#38bdf8"/><text x="48" y="82" fill="#0b1220" font-size="10" font-weight="800" text-anchor="middle">Đầu</text>
      <line x1="62" y1="78" x2="96" y2="78" stroke="#94a3b8" stroke-width="2"/>
      <rect x="98" y="54" width="124" height="48" rx="10" fill="#0c2d48" stroke="#38bdf8"/><text x="160" y="74" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">1. uploading</text><text x="160" y="92" fill="#93c5fd" font-size="9.5" text-anchor="middle">Ghi: FastAPI</text>
      <line x1="222" y1="78" x2="262" y2="78" stroke="#38bdf8" stroke-width="2"/>
      <rect x="264" y="54" width="124" height="48" rx="10" fill="#113326" stroke="#34d399"/><text x="326" y="74" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">2. queued</text><text x="326" y="92" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Ghi: FastAPI</text>
      <line x1="388" y1="78" x2="428" y2="78" stroke="#34d399" stroke-width="2"/>
      <rect x="430" y="54" width="136" height="48" rx="10" fill="#27183d" stroke="#a855f7"/><text x="498" y="74" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">3. processing</text><text x="498" y="92" fill="#d8b4fe" font-size="9.5" text-anchor="middle">Ghi: GPU Worker</text>
      <line x1="566" y1="78" x2="612" y2="78" stroke="#22c55e" stroke-width="2"/>
      <rect x="614" y="54" width="136" height="48" rx="10" fill="#14532d" stroke="#22c55e" stroke-width="2.2"/><text x="682" y="74" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">4A. done ✅</text><text x="682" y="92" fill="#86efac" font-size="9.5" text-anchor="middle">Đích thành công</text>

      <path d="M498 102 L498 144" stroke="#fb7185" stroke-width="2" stroke-dasharray="5 3"/>
      <rect x="424" y="144" width="148" height="46" rx="10" fill="#4c0519" stroke="#fb7185"/><text x="498" y="164" fill="#fecdd3" font-size="11.5" font-weight="700" text-anchor="middle">4B. failed ⚠️</text><text x="498" y="180" fill="#fda4af" font-size="9.5" text-anchor="middle">Lỗi mềm / Cron &gt;15p</text>
      <path d="M424 167 L326 167 L326 104" stroke="#fbbf24" stroke-width="2"/>
      <rect x="255" y="156" width="145" height="22" rx="5" fill="#1e293b" stroke="#fbbf24"/><text x="327" y="171" fill="#fde68a" font-size="10" font-weight="700" text-anchor="middle">Guard: WHERE status='failed'</text>
    </svg>`,
    whenToUse: "Dùng cho mọi đối tượng có **vòng đời nhiều bước** (bài ghi âm, đơn hàng thanh toán, giao hàng) cần kiểm soát chặt không bị lỗi trạng thái.",
    anatomy: [
      { name: "Tập trạng thái đóng (`ENUM`)", desc: "Liệt kê hữu hạn tất cả trạng thái có thể xảy ra (VD đúng 5 trạng thái) — khóa cứng ở tầng DB bằng `ENUM`." },
      { name: "Điều kiện khóa chuyển trạng thái (`Guard`)", desc: "Chỉ cho phép chuyển khi thỏa điều kiện (VD: nút `[Thử lại]` chỉ chạy khi `WHERE status = 'failed'`, cấm tạo job trùng khi đang `processing`)." },
      { name: "Luật 1 người ghi (`Single Writer`) & Lối thoát kẹt (`Timeout`)", desc: "Mỗi trạng thái ghi rõ ai có quyền sửa, và **bắt buộc có mũi tên cứu hộ bằng thời gian** (Cron 5p cứu kẹt >15p) nếu máy xử lý sập đột ngột." }
    ],
    pitfalls: [
      { trap: "Tạo ra 'trạng thái ma' không có lối thoát", fix: "Kiểm tra mọi trạng thái trung gian (như `processing`): nếu máy chạy nó cúp điện thì có đồng hồ ngoài tự kéo nó về `failed` không?" }
    ],
    appliedIn: "Ứng dụng trọn vẹn ở **Tab 07 · State Machine (5 Trạng Thái & Cron 5p)**.",
    targetTabs: [{ pageId: "p04_state", label: "Mở Tab 07 · State Machine →" }]
  },
  {
    id: "sd_flow",
    group: "grp_diagrams",
    code: "SƠ ĐỒ 06",
    title: "Cấu Trúc Flowchart (Lưu Đồ Thuật Toán Rẽ Nhánh IF / ELSE)",
    tagline: "Biến mọi quy tắc rẽ nhánh phức tạp (mất mạng, phân quyền, giới hạn) thành chuỗi ô hành động & hình thoi câu hỏi Có / Không.",
    svg: `<svg viewBox="0 0 780 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc Flowchart IF ELSE">
      <rect x="8" y="8" width="764" height="199" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="26" y="78" width="110" height="40" rx="20" fill="#1e3a5f" stroke="#38bdf8"/><text x="81" y="102" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Bắt đầu (Oval)</text>
      <line x1="136" y1="98" x2="174" y2="98" stroke="#94a3b8" stroke-width="2"/>
      <rect x="176" y="74" width="136" height="48" rx="8" fill="#113326" stroke="#34d399"/><text x="244" y="95" fill="#ecfdf5" font-size="11" font-weight="700" text-anchor="middle">Ô Hành Động</text><text x="244" y="111" fill="#6ee7b7" font-size="9.5" text-anchor="middle">(Nén file / Kiểm JWT)</text>
      <line x1="312" y1="98" x2="352" y2="98" stroke="#94a3b8" stroke-width="2"/>
      <polygon points="424,52 496,98 424,144 352,98" fill="#3b2610" stroke="#fbbf24" stroke-width="2"/><text x="424" y="95" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">Hình Thoi</text><text x="424" y="110" fill="#fef3c7" font-size="10" text-anchor="middle">Đúng / Có?</text>
      <path d="M496 98 L570 98 L570 60 L592 60" stroke="#22c55e" stroke-width="2"/><text x="536" y="54" fill="#86efac" font-size="10.5" font-weight="700">ĐÚNG</text>
      <rect x="594" y="36" width="156" height="46" rx="8" fill="#14532d" stroke="#22c55e"/><text x="672" y="63" fill="#ecfdf5" font-size="11" font-weight="700" text-anchor="middle">Nhánh Thành Công ✅</text>
      <path d="M496 98 L570 98 L570 150 L592 150" stroke="#fb7185" stroke-width="2"/><text x="536" y="144" fill="#fda4af" font-size="10.5" font-weight="700">SAI</text>
      <rect x="594" y="126" width="156" height="46" rx="8" fill="#4c0519" stroke="#fb7185"/><text x="672" y="153" fill="#fecdd3" font-size="11" font-weight="700" text-anchor="middle">Nhánh Chặn / Thử Lại 🛑</text>
    </svg>`,
    whenToUse: "Dùng để khóa chặt logic `if / else` ở những chỗ nhạy cảm dễ sinh bug hoặc lỗ hổng bảo mật (Đồng bộ Offline, Phân quyền IDOR, Lọc dữ liệu).",
    anatomy: [
      { name: "3 Hình khối chuẩn quốc tế", desc: "**Oval** = Điểm bắt đầu/kết thúc · **Hình chữ nhật** = 1 bước xử lý cụ thể · **Hình thoi** = Câu hỏi rẽ nhánh chỉ có Đúng/Sai." },
      { name: "Mọi hình thoi đều phải có đủ 2 lối ra", desc: "Không bao giờ chỉ vẽ nhánh `Có` mà quên nhánh `Không` — chính nhánh `Không` là nơi chặn lỗ hổng (`401/403/404`) và chống mất file (`SQLite`)." }
    ],
    pitfalls: [
      { trap: "Vòng lặp thử lại không có độ giãn (Infinite tight loop)", fix: "Mọi nhánh quay ngược thử lại bắt buộc ghi rõ luật giãn thời gian (`Exponential Backoff: 10s → 30s → 2p`) để không đốt pin/sập server." }
    ],
    appliedIn: "Ứng dụng ở **Tab 09 · Flowchart (Luồng A Offline 4G & Luồng B Chống IDOR / Zero Raw Audio)**.",
    targetTabs: [{ pageId: "p07_flow", label: "Mở Tab 09 · Flowchart →" }]
  },
  {
    id: "sd_pipe_dep",
    group: "grp_diagrams",
    code: "SƠ ĐỒ 07",
    title: "Cấu Trúc Data Flow Pipeline & Deployment Topology",
    tagline: "Pipeline vẽ dây chuyền biến đổi dữ liệu qua từng trạm; Deployment vẽ ranh giới máy thật, hộp Docker và vùng mạng bảo mật.",
    svg: `<svg viewBox="0 0 780 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc Pipeline và Deployment">
      <rect x="8" y="8" width="764" height="204" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="26" y="32" fill="#7dd3fc" font-size="11.5" font-weight="700">1. DATA FLOW PIPELINE (BIẾN ĐỔI DỮ LIỆU QUA TỪNG TRẠM)</text>
      <rect x="26" y="42" width="110" height="40" rx="8" fill="#1e293b" stroke="#64748b"/><text x="81" y="66" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Input (.m4a)</text>
      <line x1="136" y1="62" x2="164" y2="62" stroke="#38bdf8" stroke-width="2"/>
      <rect x="166" y="42" width="125" height="40" rx="8" fill="#27183d" stroke="#a855f7"/><text x="228" y="66" fill="#f3e8ff" font-size="11" font-weight="700" text-anchor="middle">Trạm 1→3 (AI)</text>
      <line x1="291" y1="62" x2="319" y2="62" stroke="#a855f7" stroke-width="2"/>
      <rect x="321" y="42" width="140" height="40" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="391" y="66" fill="#fef3c7" font-size="11" font-weight="700" text-anchor="middle">KCS Validator</text>
      <line x1="461" y1="62" x2="489" y2="62" stroke="#22c55e" stroke-width="2"/>
      <rect x="491" y="42" width="120" height="40" rx="8" fill="#113326" stroke="#22c55e"/><text x="551" y="66" fill="#d1fae5" font-size="11" font-weight="700" text-anchor="middle">Sink (4 Bảng DB)</text>
      <rect x="626" y="42" width="128" height="40" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-dasharray="4 3"/><text x="690" y="66" fill="#bae6fd" font-size="10.5" font-weight="700" text-anchor="middle">finally: Xóa /tmp</text>

      <line x1="24" y1="100" x2="756" y2="100" stroke="#334155" stroke-dasharray="4 4"/>
      <text x="26" y="122" fill="#fcd34d" font-size="11.5" font-weight="700">2. DEPLOYMENT TOPOLOGY (VÙNG MẠNG TIN CẬY — TRUST ZONES)</text>
      <rect x="26" y="134" width="150" height="60" rx="8" fill="#4c0519" stroke="#fb7185" stroke-dasharray="4 3"/><text x="101" y="158" fill="#fecdd3" font-size="11" font-weight="700" text-anchor="middle">Zone 1 · Internet</text><text x="101" y="178" fill="#fda4af" font-size="10" text-anchor="middle">Không tin cậy (:443)</text>
      <line x1="176" y1="164" x2="210" y2="164" stroke="#fbbf24" stroke-width="2.5"/>
      <rect x="212" y="134" width="296" height="60" rx="8" fill="#113326" stroke="#34d399"/><text x="360" y="158" fill="#d1fae5" font-size="11" font-weight="700" text-anchor="middle">Zone 2 · Cloud VPS (Mạng Docker Kín)</text><text x="360" y="178" fill="#6ee7b7" font-size="10" text-anchor="middle">Chỉ Nginx mở :443 · DB/Redis/MinIO đóng kín!</text>
      <line x1="508" y1="164" x2="564" y2="164" stroke="#a855f7" stroke-width="2.5" stroke-dasharray="5 3"/><text x="536" y="156" fill="#d8b4fe" font-size="9.5" font-weight="700" text-anchor="middle">VPN</text>
      <rect x="566" y="134" width="188" height="60" rx="8" fill="#1e1b38" stroke="#818cf8"/><text x="660" y="158" fill="#e0e7ff" font-size="11" font-weight="700" text-anchor="middle">Zone 3 · PC GPU Nhà</text><text x="660" y="178" fill="#c7d2fe" font-size="10" text-anchor="middle">Tự nối ra (vượt CGNAT)</text>
    </svg>`,
    whenToUse: "Dùng **Pipeline** cho dây chuyền xử lý dữ liệu/AI nhiều bước, và **Deployment Topology** để chốt rõ máy chủ vật lý, cổng mạng (`:443`, `:5432`) & ổ lưu trữ (`Volume`) khi chạy thật.",
    anatomy: [
      { name: "Data Flow Pipeline", desc: "Chú trọng **dữ liệu đầu vào biến hình thành gì** qua từng trạm + giới hạn tài nguyên (`VRAM 8GB`, ổ tạm `/tmp`) + cổng KCS (`Pydantic`)." },
      { name: "Trust Zones trên Deployment", desc: "Phải vẽ rõ ranh giới mạng công khai (Internet) vs mạng nội bộ kín (Docker Internal Network) để chứng minh không ai chọc thẳng vào DB được." }
    ],
    pitfalls: [
      { trap: "Vẽ Deployment quên vẽ ổ lưu trữ bền vững (`Volume`)", fix: "Container Docker có thể bị xóa bất cứ lúc nào — luôn vẽ rõ ổ đĩa ngoài (`pg_data`, `redis_data`, `minio_data`) gắn vào kho dữ liệu." }
    ],
    appliedIn: "Ứng dụng trực tiếp ở **Tab 10 (Data Flow 4 Trạm AI)**, **Tab 11 (Deployment VPS & VPN)** và **Tab 12 (Master Map)**.",
    targetTabs: [
      { pageId: "p05_dflow", label: "Mở Tab 10 · Data Flow AI →" },
      { pageId: "p08_deploy", label: "Mở Tab 11 · Deployment →" }
    ]
  },

  // ==========================================================================
  // PHẦN B · 10 CẤU TRÚC KỸ THUẬT LÕI (SYSTEM DESIGN 101)
  // ==========================================================================
  {
    id: "tech_proxy_rt",
    group: "grp_tech",
    code: "CẤU TRÚC 01",
    title: "Cấu Trúc Reverse Proxy, HTTPS/TLS, Rate Limiter & 4 Kiểu Real-time",
    tagline: "Hiểu tận gốc lớp cửa biên bảo vệ máy chủ: bắt tay tạo ổ khóa TLS, thuật toán chặn spam Token Bucket và chọn đúng kiểu cập nhật về App.",
    analogy: "Giống trạm kiểm soát an ninh sân bay: kiểm hộ chiếu có khóa chống giả (TLS), giới hạn số khách đi qua mỗi phút (Rate Limit) rồi mới chỉ đường ra đúng cửa lên máy bay (Reverse Proxy).",
    svg: `<svg viewBox="0 0 780 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc Reverse Proxy TLS Rate Limiter">
      <rect x="8" y="8" width="764" height="234" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="24" y="34" width="122" height="74" rx="9" fill="#0c2d48" stroke="#38bdf8"/><text x="85" y="64" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Client (App/Web)</text><text x="85" y="84" fill="#93c5fd" font-size="10" text-anchor="middle">HTTPS :443</text>
      <line x1="146" y1="71" x2="184" y2="71" stroke="#fbbf24" stroke-width="2.2"/>
      <rect x="186" y="24" width="388" height="106" rx="10" fill="#1e222a" stroke="#fbbf24" stroke-dasharray="5 3"/>
      <text x="380" y="42" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">BÊN TRONG REVERSE PROXY (NGINX · CỔNG DUY NHẤT RA INTERNET)</text>
      <rect x="200" y="52" width="112" height="64" rx="7" fill="#3b2610" stroke="#f59e0b"/><text x="256" y="75" fill="#fef3c7" font-size="10.5" font-weight="700" text-anchor="middle">1. TLS / SSL</text><text x="256" y="92" fill="#fde68a" font-size="9.5" text-anchor="middle">Giải mã ổ khóa</text><text x="256" y="106" fill="#fde68a" font-size="9.5" text-anchor="middle">HTTPS (Let's Encrypt)</text>
      <line x1="312" y1="84" x2="328" y2="84" stroke="#fbbf24" stroke-width="2"/>
      <rect x="330" y="52" width="112" height="64" rx="7" fill="#4c0519" stroke="#fb7185"/><text x="386" y="75" fill="#fecdd3" font-size="10.5" font-weight="700" text-anchor="middle">2. Rate Limiter</text><text x="386" y="92" fill="#fda4af" font-size="9.5" text-anchor="middle">Token Bucket / IP</text><text x="386" y="106" fill="#fda4af" font-size="9.5" text-anchor="middle">Quá tải → 429</text>
      <line x1="442" y1="84" x2="458" y2="84" stroke="#34d399" stroke-width="2"/>
      <rect x="460" y="52" width="102" height="64" rx="7" fill="#113326" stroke="#34d399"/><text x="511" y="75" fill="#d1fae5" font-size="10.5" font-weight="700" text-anchor="middle">3. Router/Limit</text><text x="511" y="92" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Max 100MB</text><text x="511" y="106" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Proxy → :8000</text>
      <line x1="574" y1="71" x2="614" y2="71" stroke="#34d399" stroke-width="2.2"/>
      <rect x="616" y="34" width="140" height="74" rx="9" fill="#113326" stroke="#22c55e"/><text x="686" y="64" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Backend Nội Bộ</text><text x="686" y="84" fill="#86efac" font-size="10" text-anchor="middle">FastAPI (:8000)</text>

      <rect x="24" y="146" width="732" height="82" rx="9" fill="#131c2e" stroke="#38bdf8"/>
      <text x="390" y="166" fill="#7dd3fc" font-size="11" font-weight="700" text-anchor="middle">4 CƠ CHẾ SERVER BÁO KẾT QUẢ VỀ CLIENT (CHỌN ĐÚNG THEO BÀI TOÁN)</text>
      <text x="40" y="188" fill="#cbd5e1" font-size="10.5">• <tspan fill="#fca5a5" font-weight="700">Polling:</tspan> App hỏi mỗi 2s (tốn pin &amp; rác server)</text>
      <text x="400" y="188" fill="#cbd5e1" font-size="10.5">• <tspan fill="#fde68a" font-weight="700">SSE:</tspan> Server đẩy chữ 1 chiều (giống ChatGPT gõ chữ)</text>
      <text x="40" y="212" fill="#cbd5e1" font-size="10.5">• <tspan fill="#c4b5fd" font-weight="700">WebSocket:</tspan> Ống 2 chiều liên tục (Chat / Game)</text>
      <text x="400" y="212" fill="#cbd5e1" font-size="10.5">• <tspan fill="#6ee7b7" font-weight="700">Push FCM (App mình chọn):</tspan> Tắt App vẫn rung chuông!</text>
    </svg>`,
    anatomy: [
      { name: "1. TLS Handshake (Cách ổ khóa HTTPS sinh ra)", desc: "Bước 1: Client chào Server → Bước 2: Server gửi **Chứng chỉ SSL** có Khóa công khai (`Public Key`) → Bước 3: Hai bên thỏa thuận ra **1 Khóa bí mật chung** dùng mã hóa toàn bộ dữ liệu đi về cực nhanh!" },
      { name: "2. 4 Thuật toán Rate Limiter chống spam", desc: "• **Fixed Window:** Đếm theo từng phút cố định (dễ bị dồn request ở ranh giới giây 59 & giây 01).\n• **Sliding Window:** Đếm theo cửa sổ trượt mượt mà.\n• **Token Bucket (phổ biến nhất — Nginx/AWS dùng):** Có 1 xô chứa thẻ, mỗi giây rót thêm N thẻ; mỗi request tốn 1 thẻ — hết thẻ lập tức chặn bằng mã **`HTTP 429 Too Many Requests`**.\n• **Leaky Bucket:** Xả đều đặn từng giọt ở tốc độ cố định." },
      { name: "3. Chọn đúng cơ chế cập nhật về App", desc: "Không phải lúc nào cũng dùng WebSocket! Vì AI chạy 6–8 phút và sinh viên **tắt màn hình bỏ túi**, `WebSocket` sẽ đứt ngay khi ngủ máy → **`Push FCM`** là lựa chọn chuẩn xác nhất." }
    ],
    pitfalls: [
      { trap: "Mở thẳng cổng `:8000` của FastAPI ra Internet", fix: "Bỏ qua Nginx là mất ổ khóa HTTPS, mất Rate Limit và phơi trực tiếp ứng dụng Python trước tấn công Slowloris/DDoS." },
      { trap: "Quên tăng `client_max_body_size` của Nginx", fix: "Mặc định Nginx chỉ cho tải file **1MB** — nộp file ghi âm 15MB sẽ ăn lỗi `413 Payload Too Large` ngay lập tức! Phải cấu hình `100M`." }
    ],
    appliedIn: "Ghép vào **Khối 3 (Nginx)** ở Tab 02 & Tab 11, và chọn **Push FCM** thay Polling/WebSocket ở Tab 06.",
    targetTabs: [
      { pageId: "p01_arch", label: "Xem ứng dụng tại Tab 02 →" },
      { pageId: "p08_deploy", label: "Xem ứng dụng tại Tab 11 →" }
    ]
  },
  {
    id: "tech_backend_mod",
    group: "grp_tech",
    code: "CẤU TRÚC 02",
    title: "Cấu Trúc Tổ Chức Backend (Modular Monolith + Layered 3 Tầng)",
    tagline: "Cách chia code Backend cho 1 dự án chạy mượt, dễ bảo trì và khiến AI code hộ KHÔNG BAO GIỜ phá hỏng tính năng khác.",
    analogy: "Giống 1 tòa nhà chung cư (1 app duy nhất) nhưng chia thành 5 căn hộ khóa cửa riêng (`auth`, `subjects`, `recordings`...) và dùng chung 1 khu điện-nước trung tâm (`platform/`).",
    svg: `<svg viewBox="0 0 780 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc Modular Monolith và Layered 3 tầng">
      <rect x="8" y="8" width="764" height="229" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="26" y="32" fill="#6ee7b7" font-size="11.5" font-weight="700">1. CẤU TRÚC 5 NGĂN ĐỘC LẬP (MODULAR MONOLITH — MỖI NGĂN LÀM CHỦ BẢNG DB RIÊNG)</text>
      <rect x="26" y="44" width="136" height="58" rx="8" fill="#133326" stroke="#22c55e"/><text x="94" y="68" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">auth/</text><text x="94" y="88" fill="#86efac" font-size="9.5" text-anchor="middle">Chủ: users, devices</text>
      <rect x="174" y="44" width="136" height="58" rx="8" fill="#113032" stroke="#14b8a6"/><text x="242" y="68" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">subjects/</text><text x="242" y="88" fill="#5eead4" font-size="9.5" text-anchor="middle">Chủ: subjects, kw</text>
      <rect x="322" y="44" width="150" height="58" rx="8" fill="#102a43" stroke="#0ea5e9"/><text x="397" y="68" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">recordings/</text><text x="397" y="88" fill="#7dd3fc" font-size="9.5" text-anchor="middle">Chủ: 6 bảng AI Core</text>
      <rect x="484" y="44" width="132" height="58" rx="8" fill="#27183d" stroke="#a855f7"/><text x="550" y="68" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">notifications/</text><text x="550" y="88" fill="#d8b4fe" font-size="9.5" text-anchor="middle">Bắn chuông FCM</text>
      <rect x="628" y="44" width="128" height="58" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="692" y="68" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">scheduler/</text><text x="692" y="88" fill="#fcd34d" font-size="9.5" text-anchor="middle">Cron 5p cứu kẹt</text>

      <rect x="26" y="114" width="730" height="32" rx="7" fill="#1e293b" stroke="#64748b"/><text x="391" y="134" fill="#cbd5e1" font-size="11" font-weight="700" text-anchor="middle">platform/ (ĐỒ DÙNG CHUNG 1 CHỖ: config · db_pool · redis_client · minio_client · jwt_security · logger)</text>

      <text x="26" y="170" fill="#7dd3fc" font-size="11.5" font-weight="700">2. BÊN TRONG MỖI NGĂN CHIA ĐÚNG 3 TẦNG (LAYERED ARCHITECTURE — CHỈ GỌI 1 CHIỀU TỪ TRÁI SANG PHẢI)</text>
      <rect x="26" y="182" width="180" height="42" rx="8" fill="#0c2d48" stroke="#38bdf8"/><text x="116" y="200" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">1. router.py (Lễ tân)</text><text x="116" y="216" fill="#93c5fd" font-size="9.5" text-anchor="middle">Nhận HTTP · Kiểm Pydantic</text>
      <line x1="206" y1="203" x2="246" y2="203" stroke="#38bdf8" stroke-width="2"/>
      <rect x="248" y="182" width="210" height="42" rx="8" fill="#113326" stroke="#34d399"/><text x="353" y="200" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">2. service.py (Bộ não)</text><text x="353" y="216" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Luật nghiệp vụ · Kiểm IDOR</text>
      <line x1="458" y1="203" x2="498" y2="203" stroke="#34d399" stroke-width="2"/>
      <rect x="500" y="182" width="256" height="42" rx="8" fill="#172554" stroke="#60a5fa"/><text x="628" y="200" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">3. repo.py (Thủ kho SQL)</text><text x="628" y="216" fill="#bfdbfe" font-size="9.5" text-anchor="middle">Chỉ chạy SELECT / INSERT / UPDATE</text>
    </svg>`,
    anatomy: [
      { name: "3 Luật vàng giữ code sạch của Modular Monolith", desc: "① **Mỗi bảng đúng 1 module làm chủ** (cấm module A tự chạy SQL vào bảng của module B). ② **Gọi nhau qua `service.py`**, không chọc thẳng vào `repo.py` của ngăn khác. ③ **Thứ dùng chung gom vào 1 chỗ duy nhất là `platform/`** (không copy-paste mỗi nơi 1 bản)." },
      { name: "Tại sao chia 3 tầng `router → service → repo`?", desc: "Để tách rạch ròi giao tiếp mạng (`router`), luật nghiệp vụ (`service`) và câu lệnh SQL (`repo`). Nhờ đó viết Unit Test cho `service` siêu dễ mà không cần bật cả mạng HTTP!" },
      { name: "Động cơ bất đồng bộ ASGI (`Uvicorn` + `asyncpg`)", desc: "Khi 1 request đang chờ Database trả kết quả (I/O wait), Python Event Loop lập tức quay sang phục vụ request khác thay vì đứng đực ra chờ — giúp 1 VPS nhỏ gánh hàng trăm kết nối cùng lúc." }
    ],
    pitfalls: [
      { trap: "Viết thẳng câu SQL vào trong `router.py`", fix: "Làm vậy gọi là 'code mì tôm' — sau muốn tái sử dụng logic đó ở Cronjob hay Worker phải copy-paste lại rồi sửa 2 nơi lệch nhau." },
      { trap: "Vội tách thành 6 Microservices khi chỉ có 1 người làm", fix: "Modular Monolith đã vẽ sẵn ranh giới sạch như Microservices — sau này cần tách ngăn nào ra server riêng chỉ việc nhấc đúng thư mục đó đi!" }
    ],
    appliedIn: "Áp dụng cho toàn bộ `backend/app/` trong dự án `/home/khang/APP-GHI-AM` (**Tab 02 & Tab 12**).",
    targetTabs: [
      { pageId: "p01_arch", label: "Xem ứng dụng tại Tab 02 →" },
      { pageId: "p00_master", label: "Xem ứng dụng tại Tab 12 →" }
    ]
  },
  {
    id: "tech_cache",
    group: "grp_tech",
    code: "CẤU TRÚC 03",
    title: "Cấu Trúc Cache Chuyên Sâu (4 Tầng · Cache-Aside · TTL · LRU & 3 Căn Bệnh)",
    tagline: "Toàn bộ cấu trúc bên trong của Caching (giống System Design 101 Bài 2) — hiểu xong trả lời trơn tru mọi câu hỏi về Cache!",
    analogy: "Giống tủ lạnh mini đặt ngay cạnh bàn học (Cache RAM) đựng vài lon nước hay uống nhất, thay vì mỗi lần khát lại phải đi bộ xuống siêu thị tầng trệt (Database ổ cứng).",
    svg: `<svg viewBox="0 0 780 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc 4 tầng Cache và luồng Cache-Aside">
      <rect x="8" y="8" width="764" height="254" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="32" fill="#fde68a" font-size="11.5" font-weight="700">1. BỐN (4) TẦNG CACHE TỪ GẦN NGƯỜI DÙNG ĐẾN SÂU MÁY CHỦ</text>
      <rect x="24" y="42" width="166" height="44" rx="7" fill="#0c2d48" stroke="#38bdf8"/><text x="107" y="61" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Tầng 1 · Browser / App</text><text x="107" y="77" fill="#93c5fd" font-size="9.5" text-anchor="middle">~0ms (Lưu ngay máy khách)</text>
      <line x1="190" y1="64" x2="210" y2="64" stroke="#64748b" stroke-width="2"/>
      <rect x="212" y="42" width="166" height="44" rx="7" fill="#1e1b38" stroke="#818cf8"/><text x="295" y="61" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Tầng 2 · CDN Edge</text><text x="295" y="77" fill="#c7d2fe" font-size="9.5" text-anchor="middle">~10ms (Ảnh, JS, Audio tĩnh)</text>
      <line x1="378" y1="64" x2="398" y2="64" stroke="#64748b" stroke-width="2"/>
      <rect x="400" y="42" width="166" height="44" rx="7" fill="#113326" stroke="#34d399"/><text x="483" y="61" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Tầng 3 · Local RAM</text><text x="483" y="77" fill="#6ee7b7" font-size="9.5" text-anchor="middle">~0.1ms (Trong từng Backend)</text>
      <line x1="566" y1="64" x2="586" y2="64" stroke="#64748b" stroke-width="2"/>
      <rect x="588" y="42" width="168" height="44" rx="7" fill="#3b2610" stroke="#f59e0b"/><text x="672" y="61" fill="#fef3c7" font-size="11" font-weight="700" text-anchor="middle">Tầng 4 · Redis Dùng Chung</text><text x="672" y="77" fill="#fcd34d" font-size="9.5" text-anchor="middle">~1ms (Tất cả server dùng chung)</text>

      <line x1="24" y1="100" x2="756" y2="100" stroke="#334155" stroke-dasharray="4 4"/>
      <text x="24" y="122" fill="#7dd3fc" font-size="11.5" font-weight="700">2. LUỒNG CACHE-ASIDE (PHỔ BIẾN NHẤT — CACHE HIT vs CACHE MISS)</text>
      <rect x="24" y="138" width="130" height="56" rx="8" fill="#113326" stroke="#34d399"/><text x="89" y="162" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Backend API</text><text x="89" y="180" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Cần đọc dữ liệu X</text>
      <path d="M154 156 L262 156" stroke="#38bdf8" stroke-width="2"/><text x="208" y="150" fill="#bae6fd" font-size="10" font-weight="700" text-anchor="middle">1. Hỏi Redis trước</text>
      <rect x="264" y="134" width="186" height="64" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="357" y="156" fill="#fef3c7" font-size="11.5" font-weight="700" text-anchor="middle">Redis Cache (RAM)</text>
      <text x="357" y="174" fill="#86efac" font-size="10" font-weight="700" text-anchor="middle">✅ HIT: Trả ngay (~1ms)</text>
      <text x="357" y="190" fill="#fda4af" font-size="10" font-weight="700" text-anchor="middle">❌ MISS: Chưa có / Hết TTL</text>
      <path d="M450 166 L556 166" stroke="#fb7185" stroke-width="2"/><text x="503" y="158" fill="#fda4af" font-size="10" font-weight="700" text-anchor="middle">2. Nếu MISS</text>
      <rect x="558" y="138" width="198" height="56" rx="8" fill="#172554" stroke="#60a5fa"/><text x="657" y="162" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">PostgreSQL (Ổ cứng)</text><text x="657" y="180" fill="#93c5fd" font-size="9.5" text-anchor="middle">Đọc dữ liệu gốc (~20ms)</text>
      <path d="M657 194 L657 224 L357 224 L357 198" stroke="#34d399" stroke-width="2" stroke-dasharray="5 3"/>
      <rect x="396" y="213" width="240" height="20" rx="5" fill="#0f172a"/><text x="516" y="227" fill="#6ee7b7" font-size="10" font-weight="700" text-anchor="middle">3. Ghi ngược vào Redis + gắn TTL (VD: 5p)</text>
      <text x="24" y="250" fill="#c4b5fd" font-size="10.5" font-weight="700">🧹 Khi RAM đầy: Thuật toán LRU (Least Recently Used) tự động đuổi món lâu nhất không ai đụng để nhường chỗ cho món nóng!</text>
    </svg>`,
    anatomy: [
      { name: "1. Ba chiến lược ghi Cache kinh điển", desc: "• **`Cache-Aside` (Phổ biến 90%):** App tự hỏi Cache trước; `Miss` thì tự xuống DB lấy rồi nạp ngược lên Cache + đặt `TTL`.\n• **`Write-Through`:** Mỗi lần ghi dữ liệu mới, ghi đồng thời vào cả Cache lẫn DB (luôn khớp 100%, nhưng ghi hơi chậm hơn).\n• **`Write-Back`:** Chỉ ghi vào Cache rồi trả OK ngay, sau mới gom ghi ngầm xuống DB (cực nhanh nhưng rủi ro mất dữ liệu nếu sập RAM)." },
      { name: "2. Hạn giờ `TTL` & Chính sách đuổi rác `LRU`", desc: "RAM đắt và nhỏ hơn ổ cứng rất nhiều nên **không bao giờ lưu vĩnh viễn trên Cache**: phải đặt **`TTL` (Time To Live)** để tự hết hạn, kết hợp luật **`LRU` (đuổi món lâu nhất không ai xem)** khi RAM chạm trần." },
      { name: "3. Tỷ lệ Hit Rate", desc: "Một hệ thống Cache khỏe thường đạt **`Cache Hit Rate > 90%`** — nghĩa là 9/10 yêu cầu được giải quyết ngay trên RAM trong 1ms, giúp Database giảm tới 90% gánh nặng!" }
    ],
    pitfalls: [
      { trap: "Bệnh 1 · Cache Stampede (Thundering Herd — Vỡ đê)", fix: "1 dữ liệu cực nóng (VD: deal Flash Sale) vừa hết `TTL` đúng lúc 10.000 người cùng bấm → cả 10.000 yêu cầu cùng `Miss` và lao thẳng xuống đánh sập DB! **Cách chữa:** Cộng thêm số giây ngẫu nhiên (**TTL Jitter**) hoặc dùng khóa **Mutex Lock** chỉ cho đúng 1 người xuống DB nạp lại Cache." },
      { trap: "Bệnh 2 · Cache Penetration (Đâm thủng Cache)", fix: "Hacker cố tình gửi 1 triệu ID không tồn tại (`id=-999`) → Cache không có, DB cũng không có → mọi request đều đâm xuyên thẳng xuống DB! **Cách chữa:** Cache luôn cả kết quả rỗng (`NULL`) trong 30 giây hoặc chặn bằng **Bloom Filter**." },
      { trap: "Bệnh 3 · Stale Data (Dữ liệu cũ lệch với DB)", fix: "DB vừa sửa (VD: sinh viên vừa mua VIP) mà Cache vẫn giữ `'Free'` cũ! **Cách chữa:** Khi cập nhật DB xong, **chủ động xóa (`DEL`) khóa đó trên Redis ngay lập tức** (Cache Invalidation)." }
    ],
    appliedIn: "Trong App Ghi Âm AI: hiện MVP đã bật sẵn **Redis 7 (:6379)** để giữ `Refresh Token (TTL)` và hàng đợi AI; khi mở rộng sang GĐ 2–4 sẽ áp dụng thẳng **`Cache-Aside`** ngay trên Redis này để cache **trạng thái gói VIP** và **trang Web Share đọc nhiều** (đỡ truy vấn Postgres lặp lại)!",
    targetTabs: [{ pageId: "p01_arch", label: "Xem Khối 5 Redis tại Tab 02 →" }]
  },
  {
    id: "tech_queue",
    group: "grp_tech",
    code: "CẤU TRÚC 04",
    title: "Cấu Trúc Message Queue & Event-Driven Worker",
    tagline: "Cách tách việc nhẹ (<1s) khỏi việc nặng (nhiều phút) để hệ thống chịu được sóng người dùng tăng đột biến mà không bao giờ sập.",
    analogy: "Giống tiệm trà sữa giờ cao điểm: Thu ngân nhận đơn + in tem dán lên bảng (Producer → Queue) mất 10 giây rồi mời khách ngồi, còn quầy pha chế (Consumer/Worker) cứ theo thứ tự tem mà làm đều tay.",
    svg: `<svg viewBox="0 0 780 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc Message Queue và Worker">
      <rect x="8" y="8" width="764" height="219" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="24" y="54" width="146" height="72" rx="9" fill="#113326" stroke="#34d399"/><text x="97" y="82" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Producer (FastAPI)</text><text x="97" y="102" fill="#6ee7b7" font-size="10" text-anchor="middle">Thả phiếu → Trả 202</text>
      <line x1="170" y1="90" x2="218" y2="90" stroke="#34d399" stroke-width="2.2"/><text x="194" y="82" fill="#a7f3d0" font-size="9.5" font-weight="700" text-anchor="middle">LPUSH</text>

      <rect x="220" y="34" width="234" height="114" rx="10" fill="#3b2610" stroke="#f59e0b"/>
      <text x="337" y="54" fill="#fde68a" font-size="11.5" font-weight="700" text-anchor="middle">MESSAGE QUEUE (REDIS AOF)</text>
      <rect x="236" y="66" width="44" height="36" rx="5" fill="#1e293b" stroke="#fbbf24"/><text x="258" y="88" fill="#fef3c7" font-size="10" font-weight="700" text-anchor="middle">Job 4</text>
      <rect x="288" y="66" width="44" height="36" rx="5" fill="#1e293b" stroke="#fbbf24"/><text x="310" y="88" fill="#fef3c7" font-size="10" font-weight="700" text-anchor="middle">Job 3</text>
      <rect x="340" y="66" width="44" height="36" rx="5" fill="#1e293b" stroke="#fbbf24"/><text x="362" y="88" fill="#fef3c7" font-size="10" font-weight="700" text-anchor="middle">Job 2</text>
      <rect x="392" y="66" width="46" height="36" rx="5" fill="#14532d" stroke="#22c55e"/><text x="415" y="88" fill="#d1fae5" font-size="10" font-weight="700" text-anchor="middle">Job 1</text>
      <text x="337" y="122" fill="#fcd34d" font-size="9.5" text-anchor="middle">FIFO (GĐ 1) · Priority VIP (GĐ 4) · Ghi đĩa AOF</text>
      <text x="337" y="138" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Đứng đệm chống dồn tải (Peak Shaving)</text>

      <line x1="454" y1="90" x2="508" y2="90" stroke="#a855f7" stroke-width="2.2"/><text x="481" y="82" fill="#d8b4fe" font-size="9.5" font-weight="700" text-anchor="middle">BRPOP</text>
      <rect x="510" y="54" width="146" height="72" rx="9" fill="#27183d" stroke="#a855f7"/><text x="583" y="82" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Consumer (Worker)</text><text x="583" y="102" fill="#d8b4fe" font-size="10" text-anchor="middle">Rảnh mới rút 1 việc</text>
      <line x1="656" y1="74" x2="684" y2="74" stroke="#22c55e" stroke-width="2"/>
      <rect x="686" y="54" width="72" height="38" rx="7" fill="#14532d" stroke="#22c55e"/><text x="722" y="77" fill="#ecfdf5" font-size="10.5" font-weight="700" text-anchor="middle">Done ✅</text>
      <line x1="656" y1="106" x2="684" y2="106" stroke="#fb7185" stroke-width="2"/>
      <rect x="686" y="98" width="72" height="38" rx="7" fill="#4c0519" stroke="#fb7185"/><text x="722" y="121" fill="#fecdd3" font-size="10" font-weight="700" text-anchor="middle">DLQ / Fail</text>

      <rect x="24" y="164" width="734" height="48" rx="8" fill="#131c2e" stroke="#38bdf8"/>
      <text x="391" y="185" fill="#bae6fd" font-size="10.5" font-weight="700" text-anchor="middle">🛡️ 3 CƠ CHẾ CHỐNG MẤT / TRÙNG VIỆC CỦA HÀNG ĐỢI CHUYÊN NGHIỆP:</text>
      <text x="391" y="203" fill="#e2e8f0" font-size="10" text-anchor="middle">① Độ bền AOF (chống mất khi restart) · ② Idempotency (chạy lại không đẻ dữ liệu trùng) · ③ Cron Rescue / Dead-Letter Queue (cứu job chết giữa chừng)</text>
    </svg>`,
    anatomy: [
      { name: "1. Kiến trúc 3 vai: Producer → Broker (Queue) → Consumer", desc: "Bên tạo việc (`Producer`) và bên làm việc (`Consumer`) **không biết nhau tồn tại** — chỉ nói chuyện gián tiếp qua chiếc hộp hàng đợi ở giữa. Muốn tăng gấp đôi tốc độ xử lý, chỉ việc bật thêm Consumer thứ 2 cùng rút việc!" },
      { name: "2. Chế độ Pull (`BRPOP`) bảo vệ chống quá tải (Backpressure)", desc: "Thay vì Server cứ ép đẩy 50 bài vào máy GPU làm nổ VRAM, máy GPU **tự chủ động rút đúng 1 bài khi rảnh** (`BRPOP`). 20 người nộp cùng lúc thì 19 bài còn lại nằm ngoan trong hàng đợi chờ tới lượt." },
      { name: "3. Dead-Letter Queue (DLQ) & Cron Rescue", desc: "Khi 1 phiếu bị lỗi liên tục hoặc Consumer sập nguồn giữa chừng sau khi đã rút phiếu (`BRPOP`), phải có **cơ chế cứu hộ** (Cron 5p quét bài `processing > 15p` kéo về `failed` hoặc đẩy sang hàng đợi DLQ để xử lý riêng)." }
    ],
    pitfalls: [
      { trap: "Nhét nguyên file nặng 15MB vào trong tin nhắn Queue", fix: "Hàng đợi chỉ được chứa **tờ phiếu nhỏ gọn vài trăm byte** (`{recording_id, audio_url}`), còn file nặng phải cất ở Object Storage (MinIO/S3)!" },
      { trap: "Quên tính lũy đẳng (Idempotency) khi chạy lại Job", fix: "Nếu Job chạy nửa chừng sập rồi chạy lại lần 2, code ghi DB phải đảm bảo **không sinh ra 2 bộ câu hỏi trùng nhau** (nhờ `ACID Transaction` + `UNIQUE`)." }
    ],
    appliedIn: "Ứng dụng trực tiếp ở trục **FastAPI → Redis Queue → GPU Worker + Cron 5p** (**Tab 02, Tab 06, Tab 07**).",
    targetTabs: [
      { pageId: "p03a_seq_up", label: "Xem ứng dụng tại Tab 06 →" },
      { pageId: "p04_state", label: "Xem ứng dụng tại Tab 07 →" }
    ]
  },
  {
    id: "tech_db_btree",
    group: "grp_tech",
    code: "CẤU TRÚC 05",
    title: "Cấu Trúc Ruột Database (Cây B-Tree Index · WAL · ACID & Locking)",
    tagline: "Tại sao đánh Index lại tìm 1 triệu dòng nhanh gấp 1.000 lần, và Database dùng cơ chế gì để mất điện vẫn không hỏng giao dịch?",
    analogy: "B-Tree Index giống mục lục phân tầng của cuốn từ điển 1.000 trang (Chữ A–Z → Trang bắt đầu → Dòng cụ thể): chỉ lật đúng 3 lần là thấy, thay vì đọc từng trang từ trang 1 đến 1.000.",
    svg: `<svg viewBox="0 0 780 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc cây B-Tree Index và ACID WAL">
      <rect x="8" y="8" width="764" height="234" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="32" fill="#7dd3fc" font-size="11.5" font-weight="700">1. CẤU TRÚC CÂY B-TREE INDEX (TÌM TRONG 1.000.000 DÒNG CHỈ MẤT 3 BƯỚC NHẢY!)</text>
      <rect x="295" y="42" width="190" height="32" rx="7" fill="#1e3a5f" stroke="#38bdf8"/><text x="390" y="62" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">Nút Gốc (Root): [ 1..500k | 500k..1M ]</text>
      <line x1="340" y1="74" x2="205" y2="98" stroke="#38bdf8" stroke-width="1.8"/>
      <line x1="440" y1="74" x2="575" y2="98" stroke="#38bdf8" stroke-width="1.8"/>
      <rect x="105" y="98" width="200" height="30" rx="6" fill="#113326" stroke="#34d399"/><text x="205" y="117" fill="#d1fae5" font-size="10.5" font-weight="700" text-anchor="middle">Nhánh 1: [1..250k | 250k..500k]</text>
      <rect x="475" y="98" width="200" height="30" rx="6" fill="#113326" stroke="#34d399"/><text x="575" y="117" fill="#d1fae5" font-size="10.5" font-weight="700" text-anchor="middle">Nhánh 2: [500k..750k | 750k..1M]</text>
      <line x1="165" y1="128" x2="110" y2="148" stroke="#34d399" stroke-width="1.6"/>
      <line x1="245" y1="128" x2="295" y2="148" stroke="#34d399" stroke-width="1.6"/>
      <line x1="535" y1="128" x2="485" y2="148" stroke="#34d399" stroke-width="1.6"/>
      <line x1="615" y1="128" x2="670" y2="148" stroke="#34d399" stroke-width="1.6"/>
      <rect x="36" y="148" width="150" height="28" rx="5" fill="#1e293b" stroke="#64748b"/><text x="111" y="166" fill="#cbd5e1" font-size="10" text-anchor="middle">Lá 1 → Con trỏ đĩa</text>
      <rect x="220" y="148" width="150" height="28" rx="5" fill="#1e293b" stroke="#64748b"/><text x="295" y="166" fill="#cbd5e1" font-size="10" text-anchor="middle">Lá 2 → Con trỏ đĩa</text>
      <rect x="410" y="148" width="150" height="28" rx="5" fill="#3b2610" stroke="#fbbf24"/><text x="485" y="166" fill="#fde68a" font-size="10" font-weight="700" text-anchor="middle">Lá 3 → Đúng dòng cần!</text>
      <rect x="594" y="148" width="150" height="28" rx="5" fill="#1e293b" stroke="#64748b"/><text x="669" y="166" fill="#cbd5e1" font-size="10" text-anchor="middle">Lá 4 → Con trỏ đĩa</text>

      <rect x="24" y="188" width="732" height="44" rx="8" fill="#1e1b38" stroke="#818cf8"/>
      <text x="390" y="207" fill="#e0e7ff" font-size="10.5" font-weight="700" text-anchor="middle">2. CƠ CHẾ BỀN VỮNG WAL (Write-Ahead Log) + ACID + ROW LOCK</text>
      <text x="390" y="224" fill="#cbd5e1" font-size="10" text-anchor="middle">Ghi nhật ký WAL trước khi chốt COMMIT · Lỗi 1 lệnh → ROLLBACK sạch · Khóa dòng (Row Lock) chống 2 giao dịch cùng sửa 1 hóa đơn!</text>
    </svg>`,
    anatomy: [
      { name: "1. Cây cân bằng B-Tree & Quy tắc Trái-Qua-Phải (Leftmost Prefix)", desc: "Cây B-Tree luôn sắp xếp giá trị tăng dần. Với Index kép `(status, updated_at)`, DB sắp theo `status` trước rồi mới tới `updated_at` — nên truy vấn `WHERE status='processing' AND updated_at < ...` bay siêu nhanh, còn nếu chỉ lọc mỗi `updated_at` bỏ qua `status` thì Index này **vô tác dụng**!" },
      { name: "2. Write-Ahead Log (WAL) — Bí mật giúp ACID không mất dữ liệu", desc: "Trước khi sửa dữ liệu trong bảng chính, PostgreSQL ghi trước thao tác vào 1 cuốn nhật ký nối tiếp trên đĩa gọi là **WAL**. Nếu server mất điện đúng lúc vừa `COMMIT`, bật máy lên Postgres đọc lại WAL khôi phục nguyên vẹn 100%!" },
      { name: "3. Row-Level Locking chống tranh chấp (`Race Condition`)", desc: "Khi 2 yêu cầu Webhook MoMo gửi tới cùng 1 mili-giây cho cùng 1 hóa đơn, lệnh `UPDATE orders SET status='paid' WHERE id=... AND status='pending'` tự động **khóa chặt đúng dòng đó** — ai tới trước cập nhật được `1 dòng` và mở VIP, ai tới sau thấy `0 dòng` nên dừng lại an toàn!" }
    ],
    pitfalls: [
      { trap: "Đánh Index bừa bãi lên TẤT CẢ mọi cột", fix: "Mỗi Index là 1 cây B-Tree phải cập nhật lại mỗi khi `INSERT/UPDATE/DELETE` → quá nhiều Index sẽ làm thao tác ghi chậm rì và phình ổ cứng!" },
      { trap: "Quên đánh Index cho cột Khóa ngoại (`FK`)", fix: "PostgreSQL chỉ tự đánh Index cho `PK` và `UNIQUE`, **KHÔNG tự đánh cho `FK`** — thiếu Index trên `subjects.user_id` hay `recordings.subject_id` sẽ làm quét toàn bảng (`Seq Scan`)." }
    ],
    appliedIn: "Ứng dụng xuyên suốt 19 bảng PostgreSQL (**Tab 03, Tab 04, Tab 05**), đặc biệt Index kép `(status, updated_at)` cho Cron 5p và `(user_id, next_review_at)` cho nhắc ôn 6AM.",
    targetTabs: [
      { pageId: "p02a_db_mvp", label: "Xem ứng dụng tại Tab 04 →" },
      { pageId: "p02b_db_ext", label: "Xem ứng dụng tại Tab 05 →" }
    ]
  },
  {
    id: "tech_obj_range",
    group: "grp_tech",
    code: "CẤU TRÚC 06",
    title: "Cấu Trúc Object Storage (S3/MinIO), Presigned URL & HTTP Range",
    tagline: "Hiểu tại sao kho file chuẩn S3 khác ổ cứng thường, cách ký link tải tạm 60p không cần mở kho và cơ chế tua loa tức thì không cần tải cả file.",
    analogy: "Presigned URL giống chiếc vé gửi xe có đóng dấu giờ hết hạn: người giữ vé xuống thẳng hầm lấy xe (MinIO) mà không cần phiền lễ tân (FastAPI) chạy đi lấy hộ.",
    svg: `<svg viewBox="0 0 780 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc Object Storage Presigned URL và HTTP Range">
      <rect x="8" y="8" width="764" height="214" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="28" y="42" width="150" height="66" rx="9" fill="#0c2d48" stroke="#38bdf8"/><text x="103" y="70" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">App Mobile</text><text x="103" y="90" fill="#93c5fd" font-size="10" text-anchor="middle">Chạm chữ phút 70</text>
      <path d="M178 62 L292 62" stroke="#38bdf8" stroke-width="2"/><text x="235" y="54" fill="#bae6fd" font-size="9.5" font-weight="700" text-anchor="middle">1. Xin mở bài (JWT)</text>
      <path d="M292 86 L178 86" stroke="#34d399" stroke-width="2" stroke-dasharray="5 3"/><text x="235" y="102" fill="#6ee7b7" font-size="9.5" font-weight="700" text-anchor="middle">2. Link ký tạm 60p</text>

      <rect x="294" y="42" width="180" height="66" rx="9" fill="#113326" stroke="#34d399"/><text x="384" y="68" fill="#f8fafc" font-size="11.5" font-weight="700" text-anchor="middle">Backend (FastAPI)</text><text x="384" y="88" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Ký HMAC cục bộ (~0.1ms)</text>

      <rect x="536" y="42" width="218" height="156" rx="9" fill="#1e293b" stroke="#fbbf24"/>
      <text x="645" y="64" fill="#fde68a" font-size="11.5" font-weight="700" text-anchor="middle">OBJECT STORAGE (MINIO / S3)</text>
      <rect x="552" y="76" width="186" height="44" rx="6" fill="#0f172a" stroke="#38bdf8"/><text x="645" y="95" fill="#bae6fd" font-size="10.5" font-weight="700" text-anchor="middle">Bucket: 'ghiam-audio' (Kín)</text><text x="645" y="111" fill="#94a3b8" font-size="9.5" text-anchor="middle">Key: subj_1/rec_9.m4a (15MB)</text>
      <text x="645" y="142" fill="#e2e8f0" font-size="10" text-anchor="middle">Kiểm chữ ký URL + hạn 60p</text>
      <text x="645" y="162" fill="#6ee7b7" font-size="10" font-weight="700" text-anchor="middle">Cắt đúng mảnh byte yêu cầu!</text>
      <text x="645" y="182" fill="#fde68a" font-size="10" font-weight="700" text-anchor="middle">Trả HTTP 206 Partial Content</text>

      <path d="M103 108 L103 166 L534 166" stroke="#fbbf24" stroke-width="2.2"/>
      <rect x="148" y="148" width="352" height="36" rx="6" fill="#3b2610" stroke="#f59e0b"/>
      <text x="324" y="164" fill="#fef3c7" font-size="10.5" font-weight="700" text-anchor="middle">3. Tải thẳng (KHÔNG qua FastAPI!): Header Range: bytes=11200000-11500000</text>
      <text x="324" y="179" fill="#fde68a" font-size="9.5" text-anchor="middle">Tải đúng ~300KB tại phút 70 → Loa phát tức thì không chờ tải hết 15MB!</text>
    </svg>`,
    anatomy: [
      { name: "1. Cấu trúc phẳng `Bucket + Object Key + Metadata`", desc: "Khác ổ cứng có cây thư mục lồng nhau, Object Storage lưu mọi file dưới dạng 1 **Key duy nhất** bên trong 1 **Bucket** — mở rộng lên hàng tỷ file cực rẻ và đọc song song cực khỏe." },
      { name: "2. Chữ ký `Presigned URL` hoạt động thế nào?", desc: "FastAPI dùng `Secret Key` chung với MinIO để ký 1 chữ ký mật mã gắn thẳng vào cuối URL kèm mốc giờ hết hạn (`X-Amz-Expires=3600`). MinIO tự kiểm lại chữ ký — đúng chữ ký & chưa hết giờ thì cho tải, hết giờ tự chặn `403`!" },
      { name: "3. Cơ chế `HTTP Range` & `206 Partial Content`", desc: "Trình phát âm thanh gửi tiêu đề `Range: bytes=X-Y`. MinIO trả mã **`206 Partial Content`** chứa đúng đoạn byte vài trăm KB đó — giúp tua đi tua lại cả buổi giảng 3 tiếng mà mượt như YouTube!" }
    ],
    pitfalls: [
      { trap: "Mở Public cho Bucket `'ghiam-audio'` cho dễ code", fix: "Lộ URL là ai trên Internet cũng tải trộm được mọi bài ghi âm — bắt buộc khóa kín Bucket và chỉ cấp `Presigned URL` ngắn hạn cho đúng chính chủ." },
      { trap: "Bắt Backend tải file từ MinIO rồi stream lại cho điện thoại", fix: "Làm vậy lãng phí gấp đôi băng thông và nhanh chóng làm nghẽn RAM/CPU của FastAPI." }
    ],
    appliedIn: "Ứng dụng trực tiếp ở **Khối 7 (MinIO)** và **Mũi tên 11–12 của Tab 06 (Tua loa theo chữ)**.",
    targetTabs: [
      { pageId: "p01_arch", label: "Xem Khối 7 MinIO tại Tab 02 →" },
      { pageId: "p03a_seq_up", label: "Xem Luồng Tua Loa tại Tab 06 →" }
    ]
  },
  {
    id: "tech_auth_sec",
    group: "grp_tech",
    code: "CẤU TRÚC 07",
    title: "Cấu Trúc Bảo Mật & Xác Thực (JWT · Argon2 · IDOR · HMAC Webhook)",
    tagline: "Mổ xẻ ruột 3 phần của chiếc thẻ JWT, cách xoay vòng Access/Refresh Token, chống xem trộm IDOR và ký mật mã Webhook tiền thật.",
    analogy: "JWT giống chiếc thẻ từ khách sạn có đóng dấu chống giả (Signature): đi đâu cũng mở được đúng cửa phòng mình (chống IDOR), nhưng cố sửa số phòng trên thẻ là chữ ký sai lệch và cửa khóa cứng ngay!",
    svg: `<svg viewBox="0 0 780 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc 3 phần JWT và 4 lớp bảo mật">
      <rect x="8" y="8" width="764" height="229" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="32" fill="#fde68a" font-size="11.5" font-weight="700">1. GIẢI PHẪU RUỘT 3 PHẦN CỦA THẺ JWT (CÁCH NHAU BẰNG DẤU CHẤM '.')</text>
      <rect x="24" y="44" width="210" height="72" rx="8" fill="#4c0519" stroke="#fb7185"/><text x="129" y="64" fill="#fecdd3" font-size="11" font-weight="700" text-anchor="middle">Phần 1 · HEADER (Base64)</text><text x="129" y="84" fill="#fda4af" font-size="10" text-anchor="middle">{"alg": "HS256", "typ": "JWT"}</text><text x="129" y="102" fill="#e2e8f0" font-size="9.5" text-anchor="middle">Khai báo thuật toán ký</text>
      <text x="248" y="86" fill="#fde68a" font-size="22" font-weight="800" text-anchor="middle">.</text>
      <rect x="262" y="44" width="234" height="72" rx="8" fill="#27183d" stroke="#a855f7"/><text x="379" y="64" fill="#f3e8ff" font-size="11" font-weight="700" text-anchor="middle">Phần 2 · PAYLOAD (Base64)</text><text x="379" y="84" fill="#d8b4fe" font-size="10" text-anchor="middle">{"sub": "user_id", "exp": 15p}</text><text x="379" y="102" fill="#fcd34d" font-size="9.5" font-weight="700" text-anchor="middle">⚠️ Ai cũng đọc được → Cấm bỏ mật khẩu!</text>
      <text x="510" y="86" fill="#fde68a" font-size="22" font-weight="800" text-anchor="middle">.</text>
      <rect x="524" y="44" width="232" height="72" rx="8" fill="#113326" stroke="#34d399"/><text x="640" y="64" fill="#d1fae5" font-size="11" font-weight="700" text-anchor="middle">Phần 3 · SIGNATURE (HMAC)</text><text x="640" y="84" fill="#6ee7b7" font-size="10" text-anchor="middle">HMAC(Header + Payload, SECRET)</text><text x="640" y="102" fill="#ecfdf5" font-size="9.5" text-anchor="middle">Sửa 1 ký tự Payload → Chữ ký sai ngay!</text>

      <line x1="24" y1="130" x2="756" y2="130" stroke="#334155" stroke-dasharray="4 4"/>
      <text x="24" y="152" fill="#7dd3fc" font-size="11.5" font-weight="700">2. BỐN (4) LỚP KHÓA BẢO MẬT PHẢI CÓ TRONG MỌI HỆ THỐNG THẬT</text>
      <rect x="24" y="164" width="174" height="58" rx="7" fill="#131c2e" stroke="#38bdf8"/><text x="111" y="185" fill="#bae6fd" font-size="10.5" font-weight="700" text-anchor="middle">Mật khẩu: Argon2id</text><text x="111" y="205" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Băm 1 chiều + Salt riêng</text>
      <rect x="210" y="164" width="174" height="58" rx="7" fill="#131c2e" stroke="#34d399"/><text x="297" y="185" fill="#a7f3d0" font-size="10.5" font-weight="700" text-anchor="middle">Phiên: Access + Refresh</text><text x="297" y="205" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Access 15p · Refresh Redis</text>
      <rect x="396" y="164" width="174" height="58" rx="7" fill="#131c2e" stroke="#fb7185"/><text x="483" y="185" fill="#fecdd3" font-size="10.5" font-weight="700" text-anchor="middle">Quyền: Chống IDOR</text><text x="483" y="205" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Soi đúng chủ ở mọi API</text>
      <rect x="582" y="164" width="174" height="58" rx="7" fill="#131c2e" stroke="#fbbf24"/><text x="669" y="185" fill="#fde68a" font-size="10.5" font-weight="700" text-anchor="middle">Tiền: HMAC Webhook</text><text x="669" y="205" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Server-to-Server + ACID</text>
    </svg>`,
    anatomy: [
      { name: "1. Hiểu đúng `Base64` vs `Mã hóa` vs `Băm`", desc: "**Base64** (phần Payload của JWT) chỉ là đổi định dạng — ai cũng giải mã đọc được bằng 1 dòng lệnh! **Băm (`Argon2id`)** chỉ có 1 chiều đi không bao giờ dịch ngược lại mật khẩu gốc được. **Chữ ký (`HMAC`)** chứng minh nội dung không bị chỉnh sửa." },
      { name: "2. Tại sao cần cặp `Access Token` + `Refresh Token`?", desc: "Vì JWT là `Stateless` (Server không tra DB) nên 1 khi đã cấp thì **không thu hồi trước hạn được**. Giải pháp chuẩn: cho `Access JWT` sống cực ngắn (15–30 phút) để kiểm nhanh, còn `Refresh Token` sống 7–30 ngày lưu trên **Redis (TTL)** — khi bấm Đăng xuất chỉ cần xóa khóa trên Redis là đá phiên vĩnh viễn!" },
      { name: "3. Phân biệt `401` vs `403` & Chống `IDOR`", desc: "`401 Unauthorized` = chưa đăng nhập / thẻ JWT hết hạn. `403 Forbidden` = đã đăng nhập hợp lệ NHƯNG cố mở bài không thuộc `user_id` của mình (lỗ hổng IDOR)." }
    ],
    pitfalls: [
      { trap: "Lưu thẻ JWT vào `AsyncStorage` thường trên điện thoại", fix: "Bắt buộc lưu vào két mã hóa phần cứng **`SecureStore`** (Android Keystore / iOS Keychain) để app khác không đọc trộm được." },
      { trap: "Bỏ qua kiểm tra số tiền khi nhận Webhook thanh toán", fix: "Luôn đối chiếu đủ 3 thứ: ① Chữ ký `HMAC-SHA256`, ② Đúng `amount` (`149.000đ`), ③ Điều kiện `WHERE status = 'pending'` chống bắn đúp!" }
    ],
    appliedIn: "Ứng dụng trực tiếp ở **Tab 08 (Auth JWT & Webhook HMAC)** và **Tab 09 Luồng B (IDOR & Zero Raw Audio)**.",
    targetTabs: [
      { pageId: "p03b_seq_auth", label: "Xem ứng dụng tại Tab 08 →" },
      { pageId: "p07_flow", label: "Xem ứng dụng tại Tab 09 →" }
    ]
  },
  {
    id: "tech_mobile_off",
    group: "grp_tech",
    code: "CẤU TRÚC 08",
    title: "Cấu Trúc Mobile Offline-First & Thuật Toán Retry Sync",
    tagline: "Cách thiết kế ứng dụng di động 'bất tử' trước 2 kẻ thù lớn nhất: Android giết app chạy ngầm & Giảng đường rớt sóng Wi-Fi/4G.",
    analogy: "Giống phóng viên đi vào vùng núi mất sóng: vẫn thu âm cất gọn vào thẻ nhớ máy (SQLite), ra tới đồng bằng có sóng là tự động gửi bài về tòa soạn — chỉ xóa thẻ nhớ sau khi tòa soạn xác nhận 'Đã nhận đủ!'.",
    svg: `<svg viewBox="0 0 780 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc Mobile Offline-First và Exponential Backoff">
      <rect x="8" y="8" width="764" height="209" rx="12" fill="#0b1220" stroke="#334155"/>
      <rect x="24" y="42" width="150" height="74" rx="9" fill="#4c0519" stroke="#fb7185"/><text x="99" y="68" fill="#fecdd3" font-size="11" font-weight="700" text-anchor="middle">1. Foreground Service</text><text x="99" y="88" fill="#fda4af" font-size="9.5" text-anchor="middle">Khóa màn hình 90p</text><text x="99" y="104" fill="#fda4af" font-size="9.5" text-anchor="middle">không bị Android tắt</text>
      <line x1="174" y1="79" x2="208" y2="79" stroke="#94a3b8" stroke-width="2"/>
      <rect x="210" y="42" width="150" height="74" rx="9" fill="#1e3a5f" stroke="#38bdf8"/><text x="285" y="68" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">2. Nén + SQLite Local</text><text x="285" y="88" fill="#93c5fd" font-size="9.5" text-anchor="middle">.m4a (~15MB) + UUID</text><text x="285" y="104" fill="#93c5fd" font-size="9.5" text-anchor="middle">Bảng pending_uploads</text>
      <line x1="360" y1="79" x2="394" y2="79" stroke="#38bdf8" stroke-width="2"/>
      <rect x="396" y="42" width="176" height="74" rx="9" fill="#3b2610" stroke="#fbbf24"/><text x="484" y="68" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">3. Sync + Backoff</text><text x="484" y="88" fill="#fef3c7" font-size="9.5" text-anchor="middle">Gửi kèm client_uuid</text><text x="484" y="104" fill="#fcd34d" font-size="9.5" text-anchor="middle">Lỗi → chờ 10s→30s→2p</text>
      <line x1="572" y1="79" x2="606" y2="79" stroke="#34d399" stroke-width="2"/>
      <rect x="608" y="42" width="148" height="74" rx="9" fill="#14532d" stroke="#22c55e"/><text x="682" y="68" fill="#ecfdf5" font-size="11" font-weight="700" text-anchor="middle">4. Chốt HTTP 202</text><text x="682" y="88" fill="#86efac" font-size="9.5" text-anchor="middle">Mới DELETE bản nháp</text><text x="682" y="104" fill="#86efac" font-size="9.5" text-anchor="middle">trong SQLite máy!</text>

      <rect x="24" y="138" width="732" height="62" rx="8" fill="#131c2e" stroke="#a855f7"/>
      <text x="390" y="160" fill="#d8b4fe" font-size="11" font-weight="700" text-anchor="middle">⚡ TẠI SAO PHẢI CÓ EXPONENTIAL BACKOFF + JITTER + CLIENT_UUID?</text>
      <text x="390" y="182" fill="#e2e8f0" font-size="10.2" text-anchor="middle">• Backoff + Jitter (cộng vài giây ngẫu nhiên): Tránh 500 máy cùng bấm gửi lại 1 giây làm sập VPS (Retry Storm)!</text>
      <text x="390" y="196" fill="#cbd5e1" font-size="10.2" text-anchor="middle">• client_uuid (Idempotency Key): Lỡ mạng đứt ngay lúc Server trả 202, gửi lại lần 2 Server nhận ra mã cũ không tạo 2 bài trùng!</text>
    </svg>`,
    anatomy: [
      { name: "1. Android Foreground Service", desc: "Hệ điều hành Android có cơ chế **Doze Mode** tự giết app chạy ngầm sau vài phút để tiết kiệm pin. Khai báo **Foreground Service** (kèm thông báo *'Đang thu âm...'* trên thanh trạng thái) báo Android đây là tác vụ người dùng đang chủ động dùng, cấm giết!" },
      { name: "2. Hàng chờ cục bộ SQLite (`Write-Before-Send`)", desc: "Luật thép của App Offline-first: **LUÔN ghi xong file + metadata vào SQLite trên máy TRƯỚC**, rồi mới thử gửi lên mạng — và **CHỈ xóa khỏi SQLite SAU KHI Server chốt `HTTP 202`**." },
      { name: "3. Thuật toán `Exponential Backoff + Jitter`", desc: "Mỗi lần gửi thất bại, nhân đôi thời gian chờ (`10s → 30s → 2p`) và cộng thêm chút số ngẫu nhiên (**Jitter**) để các điện thoại không đồng loạt đập vào Server cùng 1 nhịp giây." }
    ],
    pitfalls: [
      { trap: "Chỉ test thu âm trên máy ảo PC (Emulator)", fix: "Máy ảo không có chế độ tiết kiệm pin khắt khe như Xiaomi/Samsung/Oppo thật — bắt buộc kiểm thử 90 phút trên điện thoại thật!" }
    ],
    appliedIn: "Ứng dụng ở **Ô Rủi Ro Số 1 (Tab 01)**, **Vùng 1 Điện thoại (Tab 07)** và **Luồng A (Tab 09)**.",
    targetTabs: [
      { pageId: "p06_story", label: "Xem Rủi Ro Số 1 tại Tab 01 →" },
      { pageId: "p07_flow", label: "Xem Luồng Offline tại Tab 09 →" }
    ]
  },
  {
    id: "tech_ai_rag",
    group: "grp_tech",
    code: "CẤU TRÚC 09",
    title: "Cấu Trúc Dây Chuyền AI Pipeline, Quản Lý 8GB VRAM & Kiến Trúc RAG",
    tagline: "Cách ép nhiều mô hình AI nặng chạy mượt trên card 8GB VRAM giá 0đ, chống AI bịa kiến thức và xây hệ thống tìm kiếm ý nghĩa RAG.",
    analogy: "Card 8GB VRAM giống mặt bàn bếp nhỏ: không đặt cùng lúc 2 cái nồi to được — phải nấu xong nồi 1 (trạm bóc chữ), cất hẳn nồi 1 khỏi bàn (tắt subprocess trả sạch 0GB) rồi mới bắc nồi 2 lên!",
    svg: `<svg viewBox="0 0 780 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc AI Pipeline 8GB VRAM và RAG">
      <rect x="8" y="8" width="764" height="249" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="32" fill="#d8b4fe" font-size="11.5" font-weight="700">1. BIỂU ĐỒ KỶ LUẬT XẢ 8GB VRAM (TRẦN AN TOÀN: 8.0 GB)</text>
      <line x1="24" y1="48" x2="756" y2="48" stroke="#fb7185" stroke-width="1.5" stroke-dasharray="6 4"/>
      <text x="750" y="44" fill="#fda4af" font-size="9.5" font-weight="700" text-anchor="end">Giới hạn chết: 8.0 GB VRAM (CUDA OOM)</text>
      <rect x="34" y="98" width="120" height="32" rx="6" fill="#1e293b" stroke="#38bdf8"/><text x="94" y="118" fill="#bae6fd" font-size="10" font-weight="700" text-anchor="middle">Trạm 1: VAD (~0.1GB)</text>
      <rect x="172" y="84" width="144" height="46" rx="6" fill="#113326" stroke="#34d399"/><text x="244" y="105" fill="#d1fae5" font-size="10" font-weight="700" text-anchor="middle">Trạm 2: PhoWhisper</text><text x="244" y="121" fill="#6ee7b7" font-size="9.5" text-anchor="middle">~2.0GB (subprocess)</text>
      <rect x="330" y="114" width="66" height="16" rx="4" fill="#4c0519" stroke="#fb7185"/><text x="363" y="126" fill="#fecdd3" font-size="9" font-weight="700" text-anchor="middle">TẮT → 0GB!</text>
      <rect x="410" y="56" width="166" height="74" rx="6" fill="#27183d" stroke="#a855f7"/><text x="493" y="86" fill="#f3e8ff" font-size="10.5" font-weight="700" text-anchor="middle">Trạm 3: Qwen-7B 4-bit</text><text x="493" y="104" fill="#d8b4fe" font-size="9.5" text-anchor="middle">~5.7GB &lt; 8GB (An toàn!)</text><text x="493" y="120" fill="#cbd5e1" font-size="9" text-anchor="middle">temp=0.1 · sửa theo ID dòng</text>
      <rect x="594" y="84" width="160" height="46" rx="6" fill="#3b2610" stroke="#fbbf24"/><text x="674" y="105" fill="#fef3c7" font-size="10" font-weight="700" text-anchor="middle">Trạm 4 + Pydantic</text><text x="674" y="121" fill="#fcd34d" font-size="9.5" text-anchor="middle">Cắt ≤15p → LLM API → DB</text>

      <line x1="24" y1="146" x2="756" y2="146" stroke="#334155" stroke-dasharray="4 4"/>
      <text x="24" y="168" fill="#7dd3fc" font-size="11.5" font-weight="700">2. CẤU TRÚC RAG (RETRIEVAL-AUGMENTED GENERATION — DÙNG CHO THI THỬ GĐ 3)</text>
      <rect x="24" y="180" width="136" height="58" rx="7" fill="#0c2d48" stroke="#38bdf8"/><text x="92" y="204" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="middle">1. Chunking</text><text x="92" y="222" fill="#93c5fd" font-size="9.5" text-anchor="middle">Cắt 15 buổi thành đoạn</text>
      <line x1="160" y1="209" x2="184" y2="209" stroke="#38bdf8" stroke-width="2"/>
      <rect x="186" y="180" width="146" height="58" rx="7" fill="#1e1b38" stroke="#818cf8"/><text x="259" y="204" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="middle">2. Embedding</text><text x="259" y="222" fill="#c7d2fe" font-size="9.5" text-anchor="middle">Đổi chữ → Dãy số Vector</text>
      <line x1="332" y1="209" x2="356" y2="209" stroke="#818cf8" stroke-width="2"/>
      <rect x="358" y="180" width="164" height="58" rx="7" fill="#113326" stroke="#34d399"/><text x="440" y="204" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="middle">3. Vector DB (Qdrant)</text><text x="440" y="222" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Tìm Top 20–30 đoạn sát ý</text>
      <line x1="522" y1="209" x2="546" y2="209" stroke="#34d399" stroke-width="2"/>
      <rect x="548" y="180" width="208" height="58" rx="7" fill="#3b2610" stroke="#fbbf24"/><text x="652" y="204" fill="#fef3c7" font-size="10.5" font-weight="700" text-anchor="middle">4. LLM Sinh Đề + Trích Nguồn</text><text x="652" y="222" fill="#fcd34d" font-size="9.5" text-anchor="middle">Chỉ dùng 20–30 đoạn đó (cấm bịa!)</text>
    </svg>`,
    anatomy: [
      { name: "1. Tại sao dùng `subprocess` thay vì `gc.collect()`?", desc: "PyTorch/CUDA có thói quen giữ lại bộ nhớ đã cấp phát trên card đồ họa dù biến Python đã xóa. Chạy Trạm 2 trong 1 **`subprocess` (tiến trình hệ điều hành riêng)** đảm bảo khi tiến trình tắt, hệ điều hành thu hồi sạch 100% VRAM về `0GB`!" },
      { name: "2. Kỹ thuật nén `Quantization (int8 / 4-bit)`", desc: "Giảm độ chính xác trọng số từ 16-bit xuống 4-bit hoặc 8-bit giúp thu nhỏ kích thước model gấp 3–4 lần (14GB → 5.7GB) mà chất lượng giữ lại > 97%." },
      { name: "3. Cấu trúc `RAG` (Tra sách trước khi trả lời)", desc: "Thay vì nhét cả 15 buổi học (hàng trăm nghìn chữ) vào LLM, RAG cắt đoạn (`Chunking`) → đổi thành `Vector` lưu vào `Qdrant` → khi tạo đề thi chỉ lôi đúng 20–30 đoạn trọng tâm nhất đưa cho AI." }
    ],
    pitfalls: [
      { trap: "Tin mù quáng JSON do LLM trả về", fix: "LLM có thể quên dấu phẩy hoặc bịa số giây vượt quá thời lượng bài → bắt buộc chặn bằng **`Pydantic Schema Validator`** trước khi ghi DB." },
      { trap: "Không dọn file tạm trong `/tmp` khi gặp lỗi", fix: "Đặt lệnh xóa `/tmp` vào khối **`finally`** để dù AI chạy thành công hay văng exception thì ổ SSD máy GPU không bao giờ bị đầy cứng!" }
    ],
    appliedIn: "Ứng dụng trọn vẹn ở **Tab 10 (Data Flow 4 Trạm AI & 8GB VRAM)** và **Cụm 6 Thi thử RAG (Tab 05 & Tab 11)**.",
    targetTabs: [{ pageId: "p05_dflow", label: "Xem ứng dụng tại Tab 10 →" }]
  },
  {
    id: "tech_infra_scale",
    group: "grp_tech",
    code: "CẤU TRÚC 10",
    title: "Cấu Trúc Mạng Docker/VPN & 6 Viên Gạch Scale Triệu Người",
    tagline: "Hiểu cấu trúc mạng kín Docker + WireGuard VPN cho MVP, VÀ trọn bộ 6 cấu trúc mở rộng triệu người (Load Balancer · CDN · Replica · Sharding · Hash Ring · Sentinel · Circuit Breaker).",
    analogy: "MVP giống quán ăn 1 bếp gọn gàng có khóa cửa sau riêng cho shipper (Docker + VPN). Khi lên chuỗi 1 triệu khách (Scale), bạn thêm lễ tân chia bàn (Load Balancer), mở thêm 5 bếp phụ chỉ bán món có sẵn (Read Replica) và chia chi nhánh theo quận (Sharding + Hash Ring)!",
    svg: `<svg viewBox="0 0 780 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cấu trúc Scale Triệu Người">
      <rect x="8" y="8" width="764" height="249" rx="12" fill="#0b1220" stroke="#334155"/>
      <text x="24" y="32" fill="#fde68a" font-size="11.5" font-weight="700">KIẾN TRÚC MỞ RỘNG TỪ 100 NGƯỜI (MVP) → 1.000.000 NGƯỜI (HIGH-SCALE SYSTEM DESIGN 101)</text>
      <rect x="24" y="46" width="110" height="54" rx="8" fill="#0c2d48" stroke="#38bdf8"/><text x="79" y="70" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">1M Users</text><text x="79" y="88" fill="#93c5fd" font-size="9.5" text-anchor="middle">App &amp; Web</text>
      <line x1="134" y1="73" x2="158" y2="73" stroke="#38bdf8" stroke-width="2"/>
      <rect x="160" y="46" width="112" height="54" rx="8" fill="#1e1b38" stroke="#818cf8"/><text x="216" y="68" fill="#e0e7ff" font-size="11" font-weight="700" text-anchor="middle">1. CDN</text><text x="216" y="86" fill="#c7d2fe" font-size="9.5" text-anchor="middle">Gánh file tĩnh</text>
      <line x1="272" y1="73" x2="296" y2="73" stroke="#818cf8" stroke-width="2"/>
      <rect x="298" y="46" width="136" height="54" rx="8" fill="#3b2610" stroke="#fbbf24"/><text x="366" y="68" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">2. Load Balancer</text><text x="366" y="86" fill="#fef3c7" font-size="9.5" text-anchor="middle">Chia tải (Round-Robin)</text>
      <line x1="434" y1="73" x2="462" y2="73" stroke="#fbbf24" stroke-width="2"/>
      <rect x="464" y="40" width="134" height="66" rx="8" fill="#113326" stroke="#34d399"/><text x="531" y="62" fill="#d1fae5" font-size="11" font-weight="700" text-anchor="middle">N Server Stateless</text><text x="531" y="80" fill="#6ee7b7" font-size="9.5" text-anchor="middle">API 1 · API 2 · API N</text><text x="531" y="96" fill="#fca5a5" font-size="9" text-anchor="middle">+ Circuit Breaker</text>
      <line x1="598" y1="73" x2="624" y2="73" stroke="#34d399" stroke-width="2"/>
      <rect x="626" y="40" width="132" height="66" rx="8" fill="#3b2610" stroke="#f59e0b"/><text x="692" y="62" fill="#fef3c7" font-size="10.5" font-weight="700" text-anchor="middle">3. Redis Cluster</text><text x="692" y="80" fill="#fcd34d" font-size="9.5" text-anchor="middle">+ Sentinel (Tự chuyển)</text><text x="692" y="96" fill="#cbd5e1" font-size="9" text-anchor="middle">Cache &amp; Queue</text>

      <rect x="24" y="124" width="356" height="118" rx="9" fill="#131c2e" stroke="#60a5fa"/>
      <text x="202" y="146" fill="#93c5fd" font-size="11" font-weight="700" text-anchor="middle">4. DATABASE SCALING: REPLICA &amp; SHARDING</text>
      <text x="38" y="168" fill="#e2e8f0" font-size="10.2">• <tspan fill="#86efac" font-weight="700">Read Replica:</tspan> 1 máy Chính chuyên GHI → nhân bản sang</text>
      <text x="48" y="184" fill="#cbd5e1" font-size="10">3 máy Phụ chuyên ĐỌC (gánh 90% lượt mở bài xem).</text>
      <text x="38" y="206" fill="#e2e8f0" font-size="10.2">• <tspan fill="#fde68a" font-weight="700">Sharding + Hash Ring:</tspan> Khi 1 ổ đĩa hết chứa nổi → cắt</text>
      <text x="48" y="222" fill="#cbd5e1" font-size="10">bảng theo user_id chia lên nhiều máy bằng Vòng Băm!</text>

      <rect x="400" y="124" width="358" height="118" rx="9" fill="#131c2e" stroke="#a855f7"/>
      <text x="579" y="146" fill="#d8b4fe" font-size="11" font-weight="700" text-anchor="middle">5. BẢO VỆ &amp; TỰ PHỤC HỒI (HIGH AVAILABILITY)</text>
      <text x="414" y="168" fill="#e2e8f0" font-size="10.2">• <tspan fill="#fcd34d" font-weight="700">Redis Sentinel:</tspan> Tự phát hiện máy Redis chính chết &amp; bầu</text>
      <text x="424" y="184" fill="#cbd5e1" font-size="10">máy phụ lên thay trong vài giây (không cần người thức dậy).</text>
      <text x="414" y="206" fill="#e2e8f0" font-size="10.2">• <tspan fill="#fca5a5" font-weight="700">Circuit Breaker (Cầu dao):</tspan> Đối tác lỗi 50% → tự ngắt</text>
      <text x="424" y="222" fill="#cbd5e1" font-size="10">tạm 30s trả fallback, không kéo chết toàn hệ thống mình!</text>
    </svg>`,
    anatomy: [
      { name: "1. Mạng Docker kín & Đường hầm WireGuard VPN (MVP đang dùng)", desc: "Tất cả container nằm chung 1 mạng nội bộ kín (chỉ Nginx mở `:443`). PC GPU ở nhà chủ động gọi 1 chiều lên VPS qua `UDP :51820` để vượt rào `CGNAT` của nhà mạng gia đình." },
      { name: "2. Load Balancer & Server Stateless", desc: "Khi 1 máy Backend không chịu nổi, bật thành 5 máy giống hệt nhau đặt sau **Load Balancer** (chia khách theo `Round-Robin` / `Least Connections`). Điều kiện tiên quyết: Backend phải **`Stateless`** (không cất phiên đăng nhập trên RAM máy lẻ mà đẩy sang Redis!)." },
      { name: "3. Replication · Sharding · Consistent Hashing (`Hash Ring`)", desc: "• **Read Replica:** Nhân bản DB để chia tải Đọc (nhanh, dễ làm trước).\n• **Sharding:** Cắt ngang 1 bảng khổng lồ thành nhiều mảnh đặt lên nhiều máy DB khác nhau.\n• **Hash Ring (Consistent Hashing):** Xếp các máy chủ lên 1 vòng tròn băm — khi thêm hoặc bớt 1 máy, chỉ phải di chuyển 1 phần nhỏ dữ liệu thay vì đảo lộn toàn bộ!" },
      { name: "4. Redis Sentinel / Cluster & Circuit Breaker", desc: "**Sentinel** canh gác tự động bầu Redis phụ lên thay khi máy chính chết; **Circuit Breaker** hoạt động như cầu dao điện trong nhà — hễ LLM API / MoMo lỗi liên tục thì tự bật ngắt tạm để bảo vệ các tính năng khác vẫn sống." }
    ],
    pitfalls: [
      { trap: "Lôi Sharding / Hash Ring / Kubernetes vào dự án MVP 100 người", fix: "Đó là **Over-engineering**! Hiểu rõ 6 viên gạch này để biết đường nâng cấp khi lớn lên và trả lời phỏng vấn sắc bén — còn MVP cứ giữ gọn Docker Compose + 1 VPS + 1 PC GPU." }
    ],
    appliedIn: "Phần mạng kín Docker + WireGuard VPN chạy ngay ở **Tab 11 (Deployment)**; còn 6 viên gạch Scale là bản đồ nâng cấp khi App Ghi Âm vượt từ 100 lên **100.000+ sinh viên**!",
    targetTabs: [{ pageId: "p08_deploy", label: "Xem hạ tầng thật tại Tab 11 →" }]
  }
];
