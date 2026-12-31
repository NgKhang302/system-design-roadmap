// ============================================================================
// TRUNG TÂM HỌC & GIẢI THÍCH 7 TAB SYSTEM DESIGN — ĐỒNG BỘ 1-1 DRAW.IO (v40)
// ============================================================================

window.GDRIVE_DRAWIO_BASE = "https://app.diagrams.net/#G1-3HvZJdlGnU8xmN8QwV3MDZMwWJt5fn3";
window.getGDriveTabUrl = function (pageId) {
  if (!pageId) return window.GDRIVE_DRAWIO_BASE;
  return window.GDRIVE_DRAWIO_BASE + '#' + encodeURIComponent(JSON.stringify({ pageId: pageId }));
};

window.MASTER_12TABS_STAGES = [
  {
    "id": "st1",
    "code": "NHÓM 1",
    "title": "Chốt Ý Tưởng & Giao Diện (Tab 01 → Tab 02)",
    "desc": "1. Use Case (2 Actor trái · 3 Hệ thống phụ phải · 9 MVP + 5 GĐ 2–4 & vạch đỏ RELEASE CUT) · 2. User Flow (5 màn phối màu ngữ nghĩa · ← Quay lại · đủ nhánh lỗi/gián đoạn).",
    "tabs": [
      "p06_story",
      "p01_userflow"
    ]
  },
  {
    "id": "st2",
    "code": "NHÓM 2",
    "title": "Chốt Logic Nghiệp Vụ Để Không Sót Lỗi (Tab 03 → Tab 04)",
    "desc": "3. Flowchart ISO 5807 (Đủ 4 Luồng >3 nhánh IF/ELSE · Bình hành ▱ I/O · Checkpoint 24h) · 4. State Diagram (1 đối tượng recordings.status · ● → 5 ENUM → ◉).",
    "tabs": [
      "p07_flow",
      "p04_state"
    ]
  },
  {
    "id": "st3",
    "code": "NHÓM 3",
    "title": "Chốt Kỹ Thuật, Dữ Liệu & Kiến Trúc Sát Giờ Code (Tab 05 → Tab 07)",
    "desc": "5. ERD 19 Bảng (27 FK · Crow's Foot) · 6. Sequence 6 Lifeline (Upload 202/opt/AI + Auth/Webhook) · 7. System Architecture (7A) + AI Pipeline (7B) & VPS/VPN.",
    "tabs": [
      "p02_db_5c",
      "p03a_seq_up",
      "p01_arch"
    ]
  }
];

window.MASTER_12TABS = [
  {
    "step": 1,
    "pageId": "p06_story",
    "chain": {
      "fromTab": "Bắt đầu từ Bài toán thật trong Notion PRD (sinh viên thu âm 90p, giảng đường mất 4G, tận dụng PC GPU 8GB ở nhà).",
      "whyNeed": "Chốt rõ AI DÙNG & HỆ THỐNG PHỤ (2 Actor người dùng bên trái · 3 Hệ thống phụ bên phải) + PHẠM VI (9 Use Case MVP trên vạch đỏ vs 5 Use Case GĐ 2–4 dưới vạch đỏ) trước khi vẽ màn hình hay kiến trúc.",
      "feedsTo": "Chuyển đúng 9 Use Case MVP trên vạch đỏ sang **Tab 02 (User Flow & Wireframe)** để vẽ 5 màn hình bấm nút, đường ← Quay lại và trạng thái lỗi."
    },
    "stageId": "st1",
    "tabCode": "Tab 01",
    "title": "Use Case Diagram — Ai Làm Được Gì & Đường Cắt Khóa MVP",
    "oneLineGoal": "Chốt rõ 2 Actor người dùng (Trái), 3 Hệ thống phụ (Phải), 9 Use Case MVP (Trên vạch đỏ) vs 5 Use Case GĐ 2–4 (Dưới vạch đỏ) cùng quan hệ «include» / «extend».",
    "diagramType": "UML Use Case Diagram + Đường cắt đỏ RELEASE CUT (Actor ngoài khung · Hình bầu dục Động từ + Danh từ · «include» / «extend»)",
    "howToRead": "Nhìn **bên trái** là 2 Actor người dùng (`Sinh viên Minh`, `Bạn cùng lớp`), **bên phải** là 3 Hệ thống phụ (`FCM`, `Cron VPS`, `MoMo/VNPay`), **ở giữa** là Khung hệ thống chia 2 nửa bằng đường đỏ `RELEASE CUT`: **9 hình bầu dục viền liền ở trên = 12 Task MVP làm ngay**, **5 hình bầu dục nét đứt ở dưới = GĐ 2–4 để dành**.",
    "sqlTables": [],
    "foundations": [
      {
        "term": "UML Use Case Diagram (Actor · System Boundary · Hình bầu dục Động từ + Danh từ)",
        "plain": "Sơ đồ ranh giới chức năng chuẩn UML trả lời đúng 1 câu hỏi: **'Ai làm được gì trong hệ thống?'** — **Actor người dùng** đứng bên trái ngoài khung, **Hệ thống phụ** đứng bên phải ngoài khung, còn bên trong khung là các **hình bầu dục** đặt tên dạng **`Động từ + Danh từ`** (VD: `'Thu âm bài giảng 90 phút'`, không vẽ vụn từng nút bấm).",
        "whyHere": "Chính là toàn bộ cấu trúc của Tab 01 — giúp liếc 5 giây biết ngay hệ thống có mấy nhóm tác nhân và những mục tiêu cốt lõi nào."
      },
      {
        "term": "Quan hệ `«include»` (Bắt buộc) vs `«extend»` (Tùy chọn có điều kiện)",
        "plain": "• **`«include»` (nét đứt, Chính → Phần bắt buộc):** Hễ chạy Use Case chính thì **luôn phải** chạy kèm phần được gọi (VD: `Nộp file âm thanh ··«include»··> Xác thực thẻ JWT` và `··«include»··> Bóc chữ Việt–Anh & Sinh 4 Tab AI`).\n• **`«extend»` (nét đứt, Phần mở rộng → Chính):** Chỉ chạy khi thỏa điều kiện hoặc người dùng chủ động bấm thêm (VD: `Báo chữ sai / Thử lại ··«extend»··> Xem 4 Tab học tập`).",
        "whyHere": "Trên Tab 01 có đúng **4 mũi tên `«include»`** và **4 mũi tên `«extend»`** — đọc đúng chiều giúp bạn không bao giờ vẽ ngược chuẩn UML."
      },
      {
        "term": "Đường cắt đỏ `RELEASE CUT` (Khóa 12 Task MVP) & Bệnh `Scope Creep`",
        "plain": "`RELEASE CUT` là vạch đỏ ngang giữa Khung hệ thống: **trên vạch đỏ là 9 hình bầu dục viền liền làm ngay ở 12 Task MVP**, **dưới vạch đỏ là 5 hình bầu dục nét đứt đẩy sang GĐ 2–4**. `Scope Creep` là căn bệnh đang code MVP lại nổi hứng làm thêm Slide PDF, Thi thử RAG hay MoMo khiến dự án mãi không ra mắt nổi.",
        "whyHere": "Giúp 1 mình bạn hoàn thành gọn 12 Task MVP cho 100 sinh viên dùng thật trước khi mở rộng GĐ 2–4."
      },
      {
        "term": "Android `Foreground Service` & `SQLite Offline` (Thu âm 90 phút không mất bài)",
        "plain": "`Foreground Service` ghim thanh thông báo đang ghi âm để Android không tự tắt app khi sinh viên khóa màn hình bỏ túi. `SQLite` là kho nhỏ ngay trên điện thoại: giảng đường mất 4G thì cất tạm `.m4a (~15MB)` + `client_uuid` trên máy, có sóng tự gửi bù.",
        "whyHere": "Nằm trong hình bầu dục **`Thu âm bài giảng 90 phút`** — rủi ro số 1 vì mất file ghi âm là mất trắng vĩnh viễn, còn AI lỗi vẫn bấm `Thử lại` được."
      },
      {
        "term": "React Native · Expo (TypeScript) & `Zero Raw Audio` [GĐ 2]",
        "plain": "• **Expo (TypeScript):** Bộ khung làm App Mobile cho Task 09–11 (có sẵn thu âm, `SecureStore`, `SQLite`, `FCM`).\n• **Zero Raw Audio:** Khi chia sẻ link Web cho `Bạn cùng lớp` ở GĐ 2, Server cắt sạch 100% file ghi âm gốc & lời giảng thô để bảo vệ bản quyền thầy cô.",
        "whyHere": "Giải thích rõ công cụ làm App MVP và ranh giới bảo mật của Actor thứ 2 (`Bạn cùng lớp · GĐ 2`)."
      },
      {
        "term": "RAG / Qdrant Vector DB & Spaced Repetition [GĐ 3] · Gói VIP 49k–399k [GĐ 4]",
        "plain": "**RAG (Qdrant)** gom 10–15 buổi học sinh đề thi thử 40–60 câu; **Spaced Repetition** nhắc ôn lại câu sai mỗi sáng; **4 gói VIP** (`49k · 149k · 279k · Nhóm 399k`) thanh toán qua `MoMo / VNPay` có đối soát `Webhook HMAC`.",
        "whyHere": "Là 5 hình bầu dục nét đứt dưới vạch đỏ `RELEASE CUT` — đã tính sẵn đường mở rộng trong DB nhưng cố tình khóa lại chưa code ở MVP."
      }
    ],
    "elements": [
      {
        "label": "Bên Ngoài Khung — 2 Actor Người Dùng (Trái) & 3 Hệ Thống Phụ (Phải)",
        "whatWritten": "• **2 Actor người dùng (Trái):**\n  1. `Sinh viên Minh (Actor chính · MVP)` — người trực tiếp đăng nhập, tạo môn, thu âm 90p, nộp bài, xem 4 Tab & báo lỗi.\n  2. `Bạn cùng lớp (Xem link Web · GĐ 2)` — chỉ tương tác với 1 Use Case nét đứt `Chia sẻ link Web công khai`.\n• **3 Hệ thống phụ (Phải):**\n  1. `🔔 Firebase FCM [MVP]` — nhận lệnh bắn chuông Push khi AI xong hoặc lỗi.\n  2. `⏰ Cron Scheduler VPS [Task 08 & GĐ 3]` — quét 5p cứu bài kẹt >15p (MVP) & nhắc ôn mỗi sáng (GĐ 3).\n  3. `💳 Cổng MoMo / VNPay [GĐ 4]` — thanh toán QR & gọi IPN Webhook HMAC.",
        "explain": "Đúng chuẩn UML: Actor luôn đứng NGOÀI khung hệ thống, tuyệt đối không nối mũi tên trực tiếp giữa 2 Actor với nhau, và tách rõ người bấm (trái) với hệ thống phụ hỗ trợ (phải).",
        "summary": "Gồm đúng 5 tác nhân ngoài khung: 2 người dùng bên trái (Sinh viên Minh MVP · Bạn cùng lớp GĐ 2) và 3 hệ thống phụ bên phải (Firebase FCM · Cron VPS · MoMo/VNPay).",
        "flow": "Actor trái (`Sinh viên Minh`) kích hoạt các Use Case trong khung bằng nét liền → Hệ thống gọi sang Hệ thống phụ phải (`FCM` báo chuông · `Cron VPS` cứu bài kẹt · `MoMo/VNPay` thanh toán GĐ 4)."
      },
      {
        "label": "Nửa Trên Vạch Đỏ — 9 Hình Bầu Dục MVP (Khóa Cứng 12 Task MVP)",
        "whatWritten": "**5 Use Case chính của Sinh viên Minh:**\n1. `Đăng ký & Đăng nhập tài khoản` (`Argon2id · JWT · Lưu thiết bị FCM` · Task 02, 09)\n2. `Quản lý môn học & Từ điển thuật ngữ` (`Tạo cây môn · Thêm từ khó cho AI` · Task 03, 09)\n3. `Thu âm bài giảng 90 phút` (`Foreground Service · Nén .m4a · SQLite Offline` · Task 10)\n4. `Nộp file âm thanh & Xếp hàng chờ` (`MinIO ≤100MB · Redis Queue · HTTP 202` · Task 04, 10)\n5. `Xem 4 Tab học tập & Chạm chữ tua loa` (`Presigned URL 60p · HTTP Range 206` · Task 07, 11)\n\n**4 Use Case lõi phụ trợ & tự cứu trong MVP:**\n6. `Xác thực thẻ JWT & Quyền chủ môn` (`Chặn IDOR 401/403` · Task 02–04)\n7. `Bóc chữ Việt–Anh & Sinh 4 Tab AI` (`4 Trạm GPU 8GB · 1 ACID Commit` · Task 05–07)\n8. `Báo chữ sai / Thử lại khi AI lỗi` (`Góp từ điển · POST /retry từ Checkpoint` · Task 07, 11)\n9. `Tự cứu bài kẹt >15p & Dọn rác >30 ngày` (`Đưa về failed · Xóa audio Free cũ` · Task 08)",
        "explain": "Tất cả 9 hình bầu dục này đều vẽ viền liền và đặt tên chuẩn `Động từ + Danh từ` — tạo thành trọn vẹn 1 vòng khép kín cho 12 Task MVP.",
        "summary": "Toàn bộ phạm vi 12 Task MVP gói gọn trong đúng 9 hình bầu dục viền liền phía trên vạch đỏ: 5 mục tiêu chính của sinh viên + 4 lõi xác thực/AI/báo lỗi/cứu kẹt.",
        "flow": "Đăng nhập → Quản lý môn & từ điển → Thu âm 90p → Nộp file (`«include»` JWT & Bóc chữ AI → `FCM` rung chuông) → Xem 4 Tab & tua loa (nếu lỗi có `«extend»` Báo sai/Thử lại & `Cron` cứu kẹt >15p)."
      },
      {
        "label": "Vạch Đỏ `RELEASE CUT` & 5 Hình Bầu Dục Mở Rộng (GĐ 2–4 · Nét Đứt)",
        "whatWritten": "✂️ **Đường cắt đỏ `RELEASE CUT · KHÓA MVP (TRÊN = 12 TASK · DƯỚI = GĐ 2–4)`:**\n1. `Chia sẻ link Web công khai` (`Zero Raw Audio — ẩn 100% giọng gốc` · **GĐ 2**, nối `Bạn cùng lớp`)\n2. `Đính kèm & Khớp trang Slide PDF` (`Ghép trang slide vào mốc câu giảng` · **GĐ 2**)\n3. `Tạo đề thi thử RAG & Nhắc ôn mỗi sáng` (`Qdrant 40–60 câu · Spaced Repetition` · **GĐ 3**, nối `Cron VPS`)\n4. `Mua gói VIP & Mở làn ưu tiên mùa thi` (`49k · 149k · 279k · Nhóm 399k` · **GĐ 4**, nối `MoMo/VNPay`)\n5. `Xuất bộ ghi chú ra PDF / Word` (`Quyền lợi in đề cương gói Học kỳ VIP` · **GĐ 4**)",
        "explain": "Vẽ bằng hình bầu dục **viền tím nét đứt** dưới vạch đỏ để chứng minh tầm nhìn sản phẩm dài hạn nhưng kỷ luật khóa cứng 12 Task MVP không bị phình phạm vi.",
        "summary": "Kẻ vạch đỏ khóa phạm vi 12 Task MVP ở trên và đẩy 5 tính năng mở rộng (Web Share, Slide PDF, Thi thử RAG, VIP MoMo/VNPay, Xuất PDF/Word) xuống dưới dạng nét đứt.",
        "flow": "Hoàn thành 100% 9 Use Case MVP cho 100 sinh viên dùng thật → Mở GĐ 2 (Share Web + Slide PDF) → GĐ 3 (Thi thử RAG + Nhắc ôn) → GĐ 4 (4 gói VIP + Xuất PDF/Word)."
      },
      {
        "label": "Cách Đọc Đúng 4 Mũi Tên `«include»` & 4 Mũi Tên `«extend»` Trên Bản Vẽ",
        "whatWritten": "• **4 mũi tên `«include»` (Bắt buộc chạy kèm — Chính → Phần được gọi):**\n  1. `Quản lý môn học` ··`«include»`··> `Xác thực thẻ JWT & Quyền chủ môn`\n  2. `Nộp file âm thanh` ··`«include»`··> `Xác thực thẻ JWT & Quyền chủ môn`\n  3. `Xem 4 Tab học tập` ··`«include»`··> `Xác thực thẻ JWT & Quyền chủ môn`\n  4. `Nộp file âm thanh` ··`«include»`··> `Bóc chữ Việt–Anh & Sinh 4 Tab AI`\n• **4 mũi tên `«extend»` (Tùy chọn có điều kiện — Phần mở rộng → Chính):**\n  1. `Báo chữ sai / Thử lại` ··`«extend»`··> `Xem 4 Tab học tập`\n  2. `Chia sẻ link Web` ··`«extend»`··> `Xem 4 Tab học tập`\n  3. `Đính kèm Slide PDF` ··`«extend»`··> `Xem 4 Tab học tập`\n  4. `Xuất PDF / Word` ··`«extend» [Gói Học kỳ]`··> `Mua gói VIP & Mở làn ưu tiên mùa thi`",
        "explain": "Nhớ mẹo: mũi tên `«include»` đi RA khỏi Use Case chính (vì nó cần gọi phần bắt buộc), còn mũi tên `«extend»` chĩa VÀO Use Case chính (vì nó là tính năng gắn thêm tùy chọn).",
        "summary": "Khóa chuẩn chiều mũi tên UML: 4 đường `«include»` trỏ vào JWT/AI (bắt buộc chạy kèm), 3 đường `«extend»` trỏ về `Xem 4 Tab` (`Báo sai`, `Chia sẻ`, `Slide PDF`) và 1 đường `Xuất PDF/Word` trỏ về `Mua gói VIP` (`[Gói Học kỳ]`).",
        "flow": "Thao tác dữ liệu chính → bắt buộc `«include»` JWT & AI · Khi cần gắn thêm (`Báo sai`, `Chia sẻ`, `Slide`) → `«extend»` về `Xem 4 Tab`; riêng `Xuất PDF/Word [Gói Học kỳ]` → `«extend»` về `Mua gói VIP`."
      }
    ],
    "tradeoffs": [
      {
        "pick": "Khóa cứng MVP chỉ làm Android + 9 Use Case MVP trên vạch đỏ `RELEASE CUT`",
        "skip": "Làm luôn iPhone (iOS), Web Share, Thi thử 40–60 câu RAG và Thanh toán MoMo ở bản 1.0",
        "why": "1 người làm ôm đủ 40 tính năng rất dễ bỏ dở; cắt rõ **12 Task MVP (Android trước)** giúp ra bản chạy thật sớm và kiểm chứng ngay rủi ro số 1 (thu âm nền 90p).",
        "cost": "GĐ 1 chưa có iOS, Slide PDF, Thi thử RAG hay thu tiền VIP.",
        "whenSwitch": "Chỉ mở khóa GĐ 2–5 sau khi MVP chạy mượt trên máy Android thật."
      },
      {
        "pick": "Đưa Thu âm nền 90p (`Foreground Service`) + Lưu tạm `SQLite` vào ngay MVP",
        "skip": "Bắt sinh viên giữ sáng màn hình & phải có Wi-Fi mạnh mới được ghi âm",
        "why": "Giảng đường đại học sóng 4G rất yếu và sinh viên hay khóa màn hình bỏ túi; mất file ghi âm 90 phút là lỗi chí mạng khiến người dùng xóa app ngay buổi đầu.",
        "cost": "Tốn thêm công sức code phần Android native/background và phải kiểm thử thật trên máy Android (không chỉ chạy giả lập).",
        "whenSwitch": "Không bao giờ bỏ — đây là lõi giữ sống sản phẩm ở mọi giai đoạn."
      }
    ],
    "ifMissing": [
      "Không có Use Case + Vạch đỏ `RELEASE CUT` → dự án phình vô hạn (`Scope Creep`), ôm làm luôn Slide PDF / RAG / MoMo khiến 3 tháng vẫn chưa ra nổi bản MVP chạy thật.",
      "Quên tách Hệ thống phụ bên phải (`Firebase FCM`, `Cron Scheduler VPS`) → khi code dễ quên mất cơ chế bắn chuông và đồng hồ cứu bài kẹt >15p!"
    ],
    "qaDrills": [
      {
        "q": "Nhìn Tab 01 và tóm tắt trong 30 giây: Hệ thống có mấy Actor và 9 Use Case MVP làm đúng những gì?",
        "a": "Có 2 Actor người dùng bên trái (Sinh viên Minh MVP · Bạn cùng lớp GĐ 2) và 3 Hệ thống phụ bên phải (Firebase FCM · Cron VPS · MoMo/VNPay GĐ 4). Phía trên vạch đỏ `RELEASE CUT` là 9 Use Case MVP: Đăng nhập, Quản lý môn & từ điển, Thu âm 90p bền nền/Offline, Nộp file `HTTP 202`, Xem 4 Tab & tua loa, kèm Xác thực JWT, Bóc chữ 4 Trạm AI, Báo sai/Thử lại từ Checkpoint, và Cron tự cứu kẹt >15p."
      },
      {
        "q": "Giữa `Nộp file âm thanh` và `Xác thực thẻ JWT` dùng mũi tên gì? Còn giữa `Báo chữ sai / Thử lại` và `Xem 4 Tab` dùng mũi tên gì?",
        "a": "`Nộp file` ··`«include»`··> `Xác thực thẻ JWT` (nét đứt trỏ vào phần bắt buộc luôn phải chạy kèm). Còn `Báo chữ sai / Thử lại` ··`«extend»`··> `Xem 4 Tab` (nét đứt trỏ ngược từ phần mở rộng tùy chọn về Use Case chính)."
      },
      {
        "q": "Tại sao 5 hình bầu dục dưới vạch đỏ (Share Web, Slide PDF, Thi thử RAG, VIP MoMo, Xuất PDF) lại vẽ nét đứt chưa code ở MVP?",
        "a": "Vì phải chứng minh được lõi 9 Use Case MVP (thu âm 90p không mất file → 4 Tab AI + tua loa) có sinh viên dùng hằng tuần trước đã — làm sớm RAG/MoMo khi chưa có user sẽ tốn thời gian và vỡ tiến độ."
      }
    ],
    "masteryChecks": [
      "Đọc đúng bố cục UML Use Case Tab 01: **2 Actor người dùng (Trái)**, **3 Hệ thống phụ (Phải)**, Khung hệ thống ở giữa có vạch đỏ **`RELEASE CUT`** và quy tắc đặt tên **`Động từ + Danh từ`**.",
      "Kể đủ **9 Use Case MVP** viền liền trên vạch đỏ và **5 Use Case GĐ 2–4** nét đứt dưới vạch đỏ (kèm lý do khóa cứng 12 Task MVP chống `Scope Creep`).",
      "Phân biệt chuẩn chiều mũi tên nét đứt **`«include»`** (4 mũi tên trỏ sang JWT & AI) và **`«extend»`** (3 mũi tên trỏ về `Xem 4 Tab` + `Xuất PDF/Word` trỏ về `Mua gói VIP`).",
      "Giải thích vì sao **`Thu âm bài giảng 90 phút` (`Foreground Service` + `SQLite Offline`)** là rủi ro số 1 của MVP (mất file là mất vĩnh viễn, còn AI lỗi vẫn bấm `Thử lại` từ Checkpoint được).",
      "Nói được đầu ra của Tab 01 đưa sang **Tab 02 (User Flow & Wireframe)** để làm gì (biến các Use Case MVP thành 5 màn hình bấm nút cụ thể kèm trạng thái phụ)."
    ],
    "tldrFlow": {
      "chain": "[Trái: Sinh viên Minh · Bạn cùng lớp] ──▶ [Khung Hệ Thống · 9 Use Case MVP trên vạch đỏ RELEASE CUT: Đăng nhập · Môn & Từ điển · Thu âm 90p · Nộp file · Xem 4 Tab + «include» JWT/AI + «extend» Báo sai/Thử lại + Cron cứu kẹt] ✂️ [Dưới vạch đỏ: 5 Use Case GĐ 2–4 nét đứt] ──▶ [Phải: Firebase FCM · Cron VPS · MoMo/VNPay]",
      "takeaway": "Tóm lại Tab 01 khóa chặt câu hỏi 'Ai làm được gì?' theo đúng chuẩn UML Use Case: 2 Actor trái, 3 Hệ thống phụ phải, 9 bầu dục viền liền làm ngay ở 12 Task MVP và 5 bầu dục nét đứt để dành GĐ 2–4!"
    },
    "diagramQuestion": "Ai làm được gì trong hệ thống?",
    "diagramPurpose": "Chốt rõ các nhóm người dùng/hệ thống phụ (Actors), mục tiêu họ làm được (Động từ + Danh từ) và kéo vạch đỏ RELEASE CUT khóa phạm vi 12 Task MVP để không bị ôm đồm phình dự án.",
    "layoutStandard": "**Bố cục:** Khung hệ thống ở giữa (tên App trên đỉnh, vạch đỏ cắt MVP vs GĐ 2–4); Actor người dùng bên trái, Hệ thống phụ bên phải; các hình bầu dục Use Case nằm trong khung. — **Cách vẽ:** Tên dạng 'Động từ + Danh từ'; Actor nối Use Case bằng nét liền; «include» (nét đứt: chính → phần bắt buộc); «extend» (nét đứt: phần mở rộng → chính)."
  },
  {
    "step": 2,
    "pageId": "p01_userflow",
    "chain": {
      "fromTab": "Nhận 2 Actor người dùng, 3 Hệ thống phụ & 9 Use Case MVP từ **Tab 01 (Use Case Diagram)**.",
      "whyNeed": "Chốt rõ App Mobile có đúng 5 màn hình MVP (4 thư mục `features/` không import chéo) kèm đủ **Empty / Loading / Error** để code Task 09–11 không sót edge case.",
      "feedsTo": "Đẩy các tính năng có **> 3 nhánh `Nếu... thì...`** sang **Tab 03 (Flowchart)** để khóa logic không sót lỗi."
    },
    "stageId": "st1",
    "tabCode": "Tab 02",
    "title": "User Flow & Wireframe — 5 Màn Hình Phối Màu Chuẩn, Nút Bấm & Nhánh Lỗi",
    "oneLineGoal": "Chốt luồng chuyển màn hình MVP (Task 09–11), nhánh rớt 4G SQLite, chuông Push FCM và đủ trạng thái phụ Empty / Loading / Error (gồm từ chối quyền Micro).",
    "diagramType": "Semantic Color-Coded User Flow & Wireframe (5 Màn hình theo màu vai trò · Mũi tên thẳng từ nút bấm · Hàng lỗi/Offline/FCM bên dưới)",
    "howToRead": "Đọc **hàng trên từ Trái sang Phải (`01 Xanh dương → 02 Xanh ngọc → 03 Đỏ thu âm → 04 Vàng tiến trình → 05 Xanh lá 4 Tab`)**: mỗi mũi tên đi thẳng từ đúng **Nút bấm** và có nút **`← Quay lại`**; sau đó liếc xuống **hàng dưới** để kiểm đủ 5 tình huống thực chiến ('Đang tải · Trống · Từ chối Micro · Gián đoạn cuộc gọi · Rớt 4G SQLite & Chuông FCM').",
    "sqlTables": [
      "users",
      "user_devices",
      "subjects",
      "subject_keywords",
      "recordings",
      "ai_outputs",
      "transcript_lines",
      "recording_questions",
      "transcript_reports"
    ],
    "foundations": [
      {
        "term": "User Flow (Luồng Màn Hình) & Feature-Isolated Mobile (`features/`)",
        "plain": "**User Flow** vẽ chính xác người dùng thấy màn hình nào, bấm nút nào và chuyển tiếp ra sao (gồm cả nhánh lỗi/rớt mạng). Trên code Expo (`mobile/src/features/`), 5 màn MVP chia đúng **4 thư mục độc lập** (`auth/`, `subjects/`, `recording/`, `lecture-detail/`) **cấm import chéo** nhau; đồ dùng chung (API client, nút bấm, màu sắc) để ở `shared/`.",
        "whyHere": "Là quy tắc khóa cứng của `AGENTS.md` cho Task 09–11 để sửa màn Thu âm không làm hỏng màn Đăng nhập."
      },
      {
        "term": "Bắt buộc chọn Môn trước khi Ghi âm & Lưu nháp Offline SQLite",
        "plain": "Theo Notion Flow 1, sinh viên phải vào Màn 2 chọn môn (hoặc tạo môn + thêm từ chuyên ngành `subject_keywords`) rồi mới bấm Ghi âm ở Màn 3 để bài tự gom theo cây `Môn → Buổi`. Hết giờ bấm `[Dừng & Nộp]`, nếu giảng đường mất sóng 4G thì file `.m4a` cất ngay vào **SQLite trên máy** kèm `client_uuid` chống gửi trùng.",
        "whyHere": "Giải quyết 2 nỗi đau lớn nhất trên giảng đường: 20 file vô danh khó tìm và rớt sóng mất bài 90 phút."
      },
      {
        "term": "Push FCM đánh thức điện thoại & Audio Sync (Chạm chữ tua mili-giây)",
        "plain": "AI chạy 6–8 phút trên PC GPU nên Màn 4 chỉ hiện trạng thái chờ để sinh viên tắt màn hình bỏ túi. Khi xong, **Push FCM** rung chuông → chạm thông báo mở thẳng **Màn 5 (4 Tab AI)**; chạm bất kỳ dòng chữ nào ở Tab Chi tiết sẽ tua loa đúng mốc `start_time_seconds` qua **Presigned URL + HTTP Range**.",
        "whyHere": "Là điểm chốt giá trị của toàn App (Flow 1 Bước 5 Notion & Task 11)."
      }
    ],
    "elements": [
      {
        "label": "Màn 01 Xanh Dương (`features/auth/`) & Màn 02 Xanh Ngọc (`features/subjects/`) [Task 09]",
        "whatWritten": "• **Màn 01 (`01. Đăng nhập / Đăng ký`):** Mở app kiểm `JWT` trong `SecureStore` (còn hạn tự vào thẳng Màn 02). Chưa login nhập Email + Mật khẩu → bấm `[Đăng nhập →]` hoặc `[Tạo tài khoản mới]` → lưu JWT & gọi ngầm `POST /devices` lưu FCM.\n• **⚡ Trạng thái phụ Màn 01:** `Đang tải` khóa nút chống bấm đúp · `Lỗi 401` báo chung `'Sai email hoặc mật khẩu'`.\n• **Màn 02 (`02. Danh sách Môn & Từ điển`):** Hiện cây môn học (`Giải tích 2`), `[+ Tạo môn mới]`, từ khóa mồi AI (`subject_keywords`), nút `[📂 Xem danh sách buổi đã thu]` (⇄ Màn 04) và nút **`[● Ghi âm môn này →]`** (sang Màn 03).\n• **⚡ Trạng thái phụ Màn 02:** `Màn trống (Empty)` hiện nút lớn `[+ Tạo môn đầu tiên]` · `Đang tải` Skeleton · `Lỗi mạng` hiện `[Thử lại]`.",
        "explain": "Hai màn đầu kỳ chuẩn bị tài khoản, mã thiết bị nhận chuông và cây môn học + từ điển trước khi vào giảng đường.",
        "summary": "Tự kiểm JWT trong `SecureStore` → đăng ký ngầm FCM Token → chọn môn học + từ điển rồi rẽ sang Thu âm (`Màn 03`) hoặc Xem buổi cũ (`Màn 04`).",
        "flow": "Màn 01 `[Đăng nhập →]` (lỗi `401` hiện hộp dưới) → Màn 02 (`GET/POST /subjects` + `/keywords`) → Bấm `[● Ghi âm môn này →]` sang Màn 03 hoặc `[📂 Xem danh sách buổi]` sang Màn 04."
      },
      {
        "label": "Màn 03 Đỏ Thu Âm (`features/recording/`) · Từ Chối Quyền, Gián Đoạn & Rẽ Nhánh 4G [Task 10]",
        "whatWritten": "• **Màn 03 (`03. Đang ghi âm nền 90 phút`):** Có nút **`← Quay lại 02`**, sóng âm `.m4a (~15MB)`, `Foreground Service` ghim thông báo + **chốt file (flush) mỗi 30s**, nút `[⭐ Đánh dấu mốc đoạn khó]` và nút **`[■ Dừng & Lưu nộp bài]`**.\n• **🛑 Hộp đỏ hàng dưới — Từ chối quyền & Bị gián đoạn:** Từ chối quyền Micro → mở hộp thoại dẫn vào Cài đặt Android · Gián đoạn (Cuộc gọi đến / Tắt màn / Pin yếu) → `Foreground Service` giữ tiến trình + flush 30s không mất bài!\n• **◇ Hình thoi `Có sóng 4G / Wi-Fi?`:** **Có sóng** → `POST /upload → HTTP 202` lên thẳng Màn 04 · **Mất sóng 4G** → cất `.m4a + client_uuid` vào **SQLite Offline** (`10s → 30s → 2p`), chỉ xóa bản nháp sau khi nhận `HTTP 202`!",
        "explain": "Màn rủi ro số 1 — vẽ đủ cả 3 lớp bảo hiểm thực tế ngoài giảng đường: từ chối quyền Micro, cuộc gọi đến/tắt màn (flush 30s) và mất sóng 4G (SQLite Offline).",
        "summary": "Thu âm nền 90p có đường `← Quay lại 02`, chống mất bài khi có cuộc gọi/tắt màn (flush 30s) và tự đệm SQLite Offline khi giảng đường rớt 4G.",
        "flow": "Màn 03 `[■ Dừng & Lưu nộp bài]` → `◇ Có sóng 4G/Wi-Fi?` → [Có: `POST /upload → 202` lên Màn 04] | [Mất sóng: SQLite Offline → Có sóng tự gửi bù `202` lên Màn 04]."
      },
      {
        "label": "Màn 04 Vàng Tiến Trình (5 Trạng Thái · Tự Hỏi 10–15s) & Chuông Push FCM [Task 10–11]",
        "whatWritten": "• **Màn 04 (`04. Danh sách Buổi — 5 Trạng thái`):** Có nút **`← Quay lại 02`**, hiển thị `processing (AI chạy 6–8p)` kèm cơ chế **đang mở màn tự hỏi trạng thái mỗi `10–15s`** (dự phòng máy chặn Push), bài lỗi `failed` hiện nút **`[↻ Thử lại]`**, bài xong hiện **`[✅ Mở Buổi 7 (done) →]`**.\n• **🔔 Hộp Push FCM & Màn trống hàng dưới:** Chưa có buổi nào hiện nút `[● Thu buổi đầu tiên]`; khi AI xong (6–8p), kể cả đã đóng App, điện thoại nổ chuông **FCM** → chạm chuông mở thẳng Màn 05!",
        "explain": "Kết hợp thông minh cả **Push FCM** (khi tắt màn hình bỏ túi) lẫn **tự làm mới nhẹ `10–15s`** (khi sinh viên đang mở trực tiếp Màn 04 chờ).",
        "summary": "Theo dõi 5 trạng thái buổi học (tự cập nhật 10–15s khi đang mở màn), có `[↻ Thử lại]` khi lỗi, và 1 chạm từ chuông Push FCM mở thẳng Màn 05.",
        "flow": "Màn 04 (5 trạng thái + `10–15s` khi mở màn) → AI xong bắn `Push FCM` → Chạm chuông (hoặc bấm `[✅ Mở Buổi (done) →]`) → Mở thẳng Màn 05!"
      },
      {
        "label": "Màn 05 Xanh Lá (`features/lecture-detail/`) — 4 Tab AI, Tua Loa & Xin Lại Link 60p [Task 11]",
        "whatWritten": "• **Màn 05 (`05. Chi tiết 4 Tab AI & Tua loa`):** Có nút **`← Quay lại 04`**, đủ 4 Tab `[1.Tóm tắt] [2.Chi tiết] [3.Mindmap] [4.Câu hỏi]`, chạm dòng chữ `[12:34]` loa tua đúng giây (`Presigned GET URL 60p + HTTP Range 206`), thanh phát `[1.25x]` và nút **`[🚩 Báo chữ sai]`**.\n• **⚡ Trạng thái phụ Màn 05 (hàng dưới):** `Đang tải` hiện khung Skeleton tải JSON 4 Tab · `Quá hạn link nghe (>60p)` tự gọi API xin Presigned URL mới không làm gián đoạn tua loa.",
        "explain": "Màn đích mang lại giá trị học tập cốt lõi nhất, có đủ đường lùi `← Quay lại 04` và tự làm mới link nghe khi quá 60 phút.",
        "summary": "Gom trọn 4 Tab AI + tua loa tức thì theo dòng chữ + báo lỗi sửa từ điển, tự động xin lại Presigned URL nếu nghe quá 60 phút.",
        "flow": "Màn 05 (`GET /recordings/{id}`) → Chạm dòng chữ tua thẳng MinIO (`HTTP 206`, quá 60p tự xin link mới) · Bấm `[🚩 Báo chữ sai]` hoặc `← Quay lại 04`."
      },
      {
        "label": "Dải Tím Nét Đứt Ở Đáy — 3 Luồng Màn Hình Mở Rộng Khóa Cứng GĐ 2–4 (Cấm Code MVP)",
        "whatWritten": "• **[GĐ 2] Từ Màn 05 bấm `[Chia sẻ]` → Web SPA:** Bạn học mở trên trình duyệt không cần đăng nhập; khóa 100% giọng gốc (`Zero Raw Audio`).\n• **[GĐ 3] Từ Màn 02 bấm `[Thi thử]` → Phòng Thi RAG:** Qdrant gom 10–15 buổi sinh đề 40–60 câu đếm ngược 60p, chỉ chương yếu & nhắc ôn mỗi sáng.\n• **[GĐ 4] Chạm giới hạn Free → Màn Paywall Gói VIP:** 49k · 149k (Học kỳ) · 279k · 399k (Nhóm 4), mở Deeplink MoMo/VNPay QR đợi Webhook HMAC.",
        "explain": "Đặt gọn thành 1 dải tím nét đứt ở đáy để giữ chỗ điểm nối mà không kéo dây cắt chéo làm rối 5 màn hình MVP phía trên.",
        "summary": "Khóa cứng 3 màn hình mở rộng GĐ 2–4 (Web Share, Phòng Thi RAG, Paywall VIP) bằng khung tím nét đứt ở đáy — cấm code ở 12 Task MVP.",
        "flow": "Hoàn thành 5 màn MVP (`01 → 05`) trước → GĐ 2 mở Web Share từ Màn 05 → GĐ 3 mở Phòng Thi RAG từ Màn 02 → GĐ 4 mở Paywall VIP."
      }
    ],
    "tradeoffs": [
      {
        "pick": "Bắt buộc chọn Môn học (Màn 2) trước khi vào Màn 3 Ghi âm",
        "skip": "Mở app hiện ngay nút Ghi âm không cần chọn môn (như app Ghi âm mặc định)",
        "why": "Mọi buổi ghi âm tự sắp ngăn nắp theo `Môn → Buổi` và lấy đúng từ điển `subject_keywords` của môn đó nạp cho AI ngay khi upload.",
        "cost": "Tốn thêm 1 chạm chọn môn lúc mở app.",
        "whenSwitch": "Có thể thêm nút 'Ghi nhanh vào môn học gần nhất' ở GĐ 2 sau khi xong MVP."
      },
      {
        "pick": "Chia Mobile thành 4 thư mục `features/` độc lập (KHÔNG import chéo)",
        "skip": "Nhét chung tất cả màn hình & state vào 1 thư mục `screens/` gọi loạn sang nhau",
        "why": "Sửa màn Ghi âm (`recording/`) hay 4 Tab (`lecture-detail/`) không bao giờ làm gãy màn Đăng nhập (`auth/`); dễ test từng Task 09 → 10 → 11.",
        "cost": "Các phần dùng chung (API client, nút, type) phải đưa về `mobile/src/shared/`.",
        "whenSwitch": "Giữ nguyên kỷ luật này suốt vòng đời App Mobile."
      }
    ],
    "ifMissing": [
      "Không vẽ User Flow trước khi code Task 09–11 sẽ dễ quên trạng thái `failed` (không có nút `[Thử lại]`), quên badge `'Chờ có sóng'` khi rớt 4G, hoặc quên gọi `POST /devices` sau khi đăng nhập.",
      "Không đánh dấu rõ 3 màn GĐ 2–4 nét đứt sẽ rất dễ vẽ nhầm nút Chia sẻ / Thanh toán VIP vào bản MVP làm trễ tiến độ."
    ],
    "qaDrills": [
      {
        "q": "Tại sao không cho mở App lên là bấm Ghi âm ngay mà bắt chọn Môn học ở Màn 2 trước?",
        "a": "Để mọi buổi ghi tự xếp gọn theo cây `Môn → Buổi` (không sinh ra 20 file vô danh) và gửi đúng `subject_id` lên Backend để AI nạp đúng bộ từ điển chuyên ngành (`subject_keywords`) của môn đó!"
      },
      {
        "q": "Khi sinh viên bấm `[Dừng & Nộp]` ở Màn 3 mà phòng học mất sóng 4G thì màn hình báo gì và App làm gì?",
        "a": "App không báo lỗi đỏ làm mất file, mà lưu file `.m4a` + `client_uuid` vào **SQLite trên máy**, hiện badge `'Chờ có sóng sẽ tự gửi bù'`, rồi tự chạy vòng lặp gửi bù khi có sóng (chỉ xóa nháp sau khi nhận đúng `HTTP 202`)."
      },
      {
        "q": "Bấm vào thông báo Push FCM lúc điện thoại đang tắt màn hình thì App mở màn hình nào?",
        "a": "Mở thẳng **Màn 5 (`features/lecture-detail/`)** với đủ 4 Tab học tập (Tóm tắt · Chi tiết · Mindmap · Câu hỏi) và trình phát tua loa theo từng dòng chữ!"
      }
    ],
    "masteryChecks": [
      "Kể trôi chảy hành trình qua **5 màn hình MVP phối màu ngữ nghĩa** (`01 Auth → 02 Môn & Từ điển → 03 Thu âm 90p → 04 5 Trạng thái → 05 4 Tab & Tua loa`), thư mục `features/` tương ứng và các đường **`← Quay lại`**.",
      "Giải thích được tại sao bắt buộc chọn Môn học trước khi Ghi âm và gọi ngầm `POST /devices` ngay sau khi đăng nhập.",
      "Trình bày đủ hàng dưới xử lý sự cố: **Lỗi 401 Màn 01**, **Màn trống Màn 02/04**, **Từ chối Micro & Gián đoạn cuộc gọi (flush 30s) Màn 03**, **nhánh `SQLite Offline`** khi mất 4G, và **xin lại link >60p Màn 05**.",
      "Giải thích cơ chế kết hợp trên Màn 04: **tự hỏi trạng thái `10–15s`** khi đang mở màn chờ + **chuông Push FCM** khi đã đóng app + nút **`[↻ Thử lại]`** khi `failed`.",
      "Phân biệt rạch ròi 5 màn hình MVP (Task 09–11) với **dải tím nét đứt 3 luồng GĐ 2–4** ở đáy (Web Share, Phòng Thi RAG, Paywall VIP)."
    ],
    "tldrFlow": {
      "chain": "01 Auth (JWT + FCM · Lỗi 401) → 02 Môn & Từ điển (Empty/Skeleton) ⇄ 03 Thu âm 90p (Từ chối Micro · Gián đoạn flush 30s) → [Có 4G: HTTP 202 | Mất 4G: SQLite gửi bù] → 04 Danh sách 5 trạng thái (Tự hỏi 10–15s · Push FCM · [↻ Thử lại]) ⇄ 05 Chi tiết 4 Tab AI & Tua loa (Tự xin lại link >60p)!",
      "takeaway": "Tóm lại Tab 02 chốt chặt 5 màn hình Android MVP phối màu theo ngữ nghĩa, mũi tên thẳng từ đúng nút bấm, có đủ đường `← Quay lại` và hàng xử lý sự cố ở dưới — còn 3 luồng GĐ 2–4 khóa gọn vào dải tím nét đứt ở đáy."
    },
    "diagramQuestion": "Người dùng đi qua những màn hình nào?",
    "diagramPurpose": "Chốt trình tự chuyển màn hình khi bấm nút, đường ← Quay lại và toàn bộ màn phụ/nhánh lỗi trước khi code giao diện để không bị màn hình cụt đường hay sót trạng thái mất mạng/mất quyền.",
    "layoutStandard": "**Bố cục:** Các khung màn hình đánh số 01 → 05 xếp từ Trái sang Phải theo thao tác; toàn bộ nhánh lỗi và trạng thái phụ đặt gọn ở hàng bên dưới. — **Cách vẽ:** Phối màu theo đúng ngữ nghĩa luồng (Xanh = Luồng chính/Đích · Đỏ = Đang thu/Lỗi quyền · Cam = Điều kiện/Offline · Tím đứt = Khóa ngoài MVP); mũi tên bắt nguồn từ đúng nút bấm; đủ Đang tải, Trống, Lỗi, Từ chối quyền, Gián đoạn & ← Quay lại."
  },
  {
    "step": 3,
    "pageId": "p07_flow",
    "chain": {
      "fromTab": "Lọc từ danh sách tính năng ở **Tab 01–02** theo mẹo thực chiến: **chỉ vẽ Flowchart cho tính năng mất >3 câu 'Nếu... thì...'** (bỏ CRUD/Login đơn giản!).",
      "whyNeed": "Gộp đủ 4 luồng phức tạp nhất toàn dự án lên 1 trang Flowchart chuẩn ISO 5807 — vá sạch vòng lặp retry vô tận, tách rõ `401` vs `403`, giữ nguyên lõi 4 Trạm AI 8GB VRAM và vẽ sẵn GĐ 3 RAG để sau khỏi vẽ lại.",
      "feedsTo": "Gom mọi kịch bản thành công, lỗi AI & mất điện từ 4 luồng này sang **Tab 04 (State Machine)** để khóa vòng đời 5 trạng thái."
    },
    "stageId": "st2",
    "tabCode": "Tab 03",
    "title": "Flowchart (ISO 5807) — 4 Luồng >3 Nhánh IF/ELSE (Bình Hành I/O & Checkpoint)",
    "oneLineGoal": "Khóa chặt toàn bộ 4 luồng nghiệp vụ phức tạp (>3 câu 'Nếu... thì...') của cả dự án với 0 ngõ cụt và 0 vòng lặp vô tận.",
    "diagramType": "ISO 5807 Flowchart (Viên thuốc ⬭ Đầu/Cuối · Chữ nhật ▭ Xử lý · Bình hành ▱ I/O · Hình thoi ◇ Điều kiện — chảy thẳng từ trên xuống)",
    "howToRead": "Mỗi khung là 1 thuật toán có **>3 nhánh `Nếu... thì...`** chảy một chiều **từ Trên xuống Dưới**: chú ý các khối **Hình bình hành `▱`** đánh dấu bước Đọc/Ghi (SQLite, HTTP API, DB, Redis Checkpoint 24h sau Trạm 3) và mọi Hình thoi đều có đủ 2 nhánh `Có / Không`.",
    "sqlTables": [
      "recordings",
      "subjects",
      "ai_outputs",
      "recording_questions",
      "transcript_lines"
    ],
    "foundations": [
      {
        "term": "4 Hình Khối Chuẩn ISO 5807 (`⬭` Viên thuốc · `▭` Xử lý · `▱` Bình hành I/O · `◇` Điều kiện)",
        "plain": "• **Viên thuốc `⬭`:** 1 điểm Bắt đầu duy nhất, có thể có nhiều điểm Kết thúc (xanh thành công / đỏ lỗi).\n• **Chữ nhật `▭`:** Bước xử lý / tính toán bên trong.\n• **Hình bình hành `▱` (I/O):** Mọi bước **Đọc/Ghi ra ngoài** (ghi SQLite, gọi HTTP API, lưu Checkpoint Redis, COMMIT/ROLLBACK DB).\n• **Hình thoi `◇`:** Câu hỏi rẽ nhánh bắt buộc đủ `Có / Không`, 0 ngõ cụt và 0 lặp vô tận.",
        "whyHere": "Toàn bộ 4 Luồng trên Tab 03 tuân thủ nghiêm ngặt đúng 4 hình khối chuẩn ISO 5807 này."
      },
      {
        "term": "Nén `.m4a` (~15MB) · `Exponential Backoff` (`10s → 30s → 2p`) · Chốt thoát `> 5 lần` · `client_uuid`",
        "plain": "Nén 90p giọng nói xuống ~15MB (`.m4a`), kẹp mã chống trùng `client_uuid`. Khi lỗi mạng/`5xx`, giãn thời gian `10s → 30s → 2p` chống `Retry Storm`; và bắt buộc có hình thoi **`Lỗi 4xx hoặc thử lại > 5 lần?`** làm chốt thoát chống vòng lặp vô tận!",
        "whyHere": "Là xương sống bảo vệ file ghi âm ở **Luồng 1 (Offline 4G)**."
      },
      {
        "term": "Tách `401` vs `403 (IDOR)` vs `404` & Bộ Lọc `Zero Raw Audio` [GĐ 2]",
        "plain": "`401` = Chưa login / JWT hết hạn · `403` = Đã login nhưng xem trộm bài người khác (**IDOR**: `subjects.user_id != JWT`) · `404` = Sai `share_token` (kèm `Nginx Rate Limit`). **Zero Raw Audio** chỉ `SELECT` 4 Tab ở Server, cắt sạch 100% `audio_url` & `transcript_lines`.",
        "whyHere": "Là 3 điểm kết thúc lỗi và bộ lọc bảo mật ở **Luồng 2**."
      },
      {
        "term": "`Subprocess` Xả Sạch 2GB VRAM · **Checkpoint Redis 24h Sau Trạm 3** · Khối `finally`",
        "plain": "Trạm 2 (`PhoWhisper ~2GB`) chạy trong `subprocess` riêng để thoát xong trả sạch VRAM về `0GB` trước khi nạp Trạm 3 (`Qwen 4-bit ~5.7GB`). Sau Trạm 3, Worker lưu **Checkpoint Transcript sạch lên Redis (TTL 24h)** — nếu Trạm 4 lỗi mạng/JSON thì bấm `[↻ Thử lại]` nhảy thẳng Trạm 4 (~15 giây, không cày lại GPU 5 phút!). Khối **`finally`** chạy ở cả 2 nhánh xóa sạch `/tmp`.",
        "whyHere": "Là điểm đột phá tiết kiệm GPU & chống treo ổ cứng ngay trong **Luồng 3 (AI 4 Trạm 8GB VRAM)**."
      },
      {
        "term": "RAG trên Qdrant (`:6333`) & Thuật Toán `Spaced Repetition` [GĐ 3]",
        "plain": "Chỉ tài khoản VIP (`subscriptions.status='active'`) mới qua được cổng vào Qdrant gom 10–15 buổi sinh đề 40–60 câu; nộp bài lưu `weak_chapters_json` rồi chia 2 nhánh: **Câu Đúng** giãn lịch (`+24h → +3d → +7d`), **Câu Sai** kéo về gần (`+12h`), Cron mỗi sáng quét bắn FCM.",
        "whyHere": "Vẽ sẵn bằng khung nét đứt ở **Luồng 4 [GĐ 3]** để sau mở ra code thẳng không phải vẽ lại."
      }
    ],
    "elements": [
      {
        "label": "LUỒNG 1 [MVP · Task 04 & 10] · Thu Âm, Đệm SQLite & Đẩy Bù Offline (Có Chốt Thoát >5 Lần)",
        "whatWritten": "• **Khởi đầu & Xử lý (`⬭` → `▭`):** Bấm `[■ Dừng & Lưu nộp bài]` → Nén `.m4a (~15MB)` + chốt `recorded_at` & `client_uuid`.\n• **Hình thoi 1 `◇ Có sóng 4G / Wi-Fi?`:** `Không` → **`▱ I/O: Ghi vào SQLite pending_uploads`** chờ có sóng lại · `Có` → **`▱ I/O: POST /api/v1/recordings/upload`**.\n• **Hình thoi 2 `◇ Server trả HTTP 202?`:** `Có (202 OK)` → **`▱ I/O: Xóa bản nháp tạm SQLite`** → `⬭ Kết thúc: Bài đã vào Redis Queue an toàn`.\n• **Hình thoi 3 `◇ Lỗi 4xx hoặc thử lại > 5 lần?` (Chốt thoát chống lặp vô tận):** `Có (Dừng lặp)` → `⬭ Kết thúc lỗi: Giữ file SQLite & báo SV gửi lại tay` · `Không (5xx/Mạng ≤5 lần)` → `▭ Chờ Exponential Backoff (10s → 30s → 2p)` tăng `retry_count + 1` rồi thử lại!",
        "explain": "Khóa kín cả 2 lỗi kinh điển: tuyệt đối không xóa bản nháp trước khi có `HTTP 202`, và không bao giờ rơi vào vòng lặp retry vô tận.",
        "summary": "Luồng 1 (`Task 04, 10`): nén `.m4a` + `client_uuid`, rớt sóng cất `▱ SQLite`, có sóng đẩy `▱ POST /upload`, lỗi `4xx/>5 lần` dừng an toàn, chỉ xóa nháp khi nhận `202`.",
        "flow": "Dừng thu → Nén `.m4a` + `client_uuid` → `◇ Có sóng?` [Không: `▱ SQLite`] → `▱ POST /upload` → `◇ 202?` [Có: `▱ Xóa SQLite` → Xong | Không: `◇ 4xx/>5 lần?` (Có: Dừng giữ file | Không: Backoff `10s→30s→2p`)]!"
      },
      {
        "label": "LUỒNG 2 [MVP + GĐ 2] · Kiểm Quyền Chống IDOR (`401` vs `403`) & Bộ Lọc `Zero Raw Audio`",
        "whatWritten": "• **Hình thoi 0 `◇ Gọi qua cổng API nào?`** tách 2 nhánh song song:\n  1. **Nhánh App (`/recordings/{id}` · MVP):** `◇ Thẻ JWT hợp lệ?` (`Không` → `⬭ HTTP 401`) → `◇ Đúng chủ môn? (user_id == JWT)` (`Không` → `⬭ HTTP 403 chặn IDOR!`) → **`▱ I/O: Trả đủ 4 Tab + transcript_lines + Presigned URL 60p`**.\n  2. **Nhánh Web (`/share/{token}` · GĐ 2):** `◇ share_token tồn tại?` (`Không` → `⬭ HTTP 404 + Nginx Rate Limit`) → **`▱ I/O: Bộ lọc Zero Raw Audio`** (chỉ SELECT 4 Tab, cắt 100% `audio_url` & lời thô).\n• **Điểm kết chung:** `⬭ Kết thúc: Trả JSON đúng phạm vi quyền hạn`.",
        "explain": "Tách bạch 3 điểm kết thúc lỗi đỏ (`401`, `403`, `404`) và khóa bộ lọc `Zero Raw Audio` ngay tại câu SELECT của Server.",
        "summary": "Luồng 2 (`Task 02–04, 07` + GĐ 2): chặn đứng xem trộm bằng 2 chốt `401 (JWT)` → `403 (IDOR)`, và nhánh Web Share cắt sạch 100% giọng gốc thầy cô tại Server.",
        "flow": "`◇ Cổng API?` → [App: `◇ JWT?` (`401`) → `◇ Chủ môn?` (`403`) → `▱ 4 Tab + Presigned URL`] | [Web GĐ 2: `◇ share_token?` (`404`) → `▱ Zero Raw Audio`] → Trả JSON!"
      },
      {
        "label": "LUỒNG 3 [MVP · Task 05–07] · 4 Trạm AI 8GB VRAM (Checkpoint Redis 24h · Pydantic · `finally`)",
        "whatWritten": "• **Bắt đầu & Nhánh tắt Checkpoint:** `⬭ GPU Worker BRPOP → Tải .m4a về /tmp` → **`◇ Có sẵn Checkpoint Trạm 3 (Redis 24h)?`**:\n  - **`Có` (Bấm Thử lại sau lỗi Trạm 4):** Nhảy thẳng tới **Trạm 4 (~15 giây!)**, bỏ qua 5 phút chạy GPU!\n  - **`Không` (Bài mới):** `▭ Trạm 1 Silero VAD (CPU ~5MB, cắt lặng >500ms, cụm ≤20s, Offset Map)` → `▭ Trạm 2 PhoWhisper int8 (~2GB VRAM · Subprocess riêng → thoát trả sạch 2GB về 0GB!)` → `▭ Trạm 3 Qwen2.5-7B 4-bit (~5.7GB VRAM · temp=0.1 + từ điển môn + cờ Mức B/C)` → **`▱ I/O: Lưu Checkpoint Transcript sạch (Redis TTL 24h)`**.\n• **Trạm 4 & KCS:** `▭ Trạm 4 LLM Main (Prompt V5 · Chia khúc ≤15p chống tràn token)` → **`◇ KCS Pydantic JSON hợp lệ?`**:\n  - `Có`: **`▱ I/O: 1 ACID Commit 4 bảng SQL + status='done' + Push FCM`**.\n  - `Không / Lỗi`: **`▱ I/O: ROLLBACK + Xả CUDA + status='failed' + ghi [TRẠM_X] + Push FCM`**.\n• **Chốt dọn rác bắt buộc:** Cả 2 nhánh đều hội tụ về **`▭ Khối finally: Xóa sạch file tạm /tmp`** rồi mới tách ra `⬭ done ✅` và `⬭ failed ⚠️`!",
        "explain": "Điểm nâng cấp cực đáng giá trên Draw.io: nhờ `▱ Checkpoint Redis 24h` sau Trạm 3, nếu LLM API Trạm 4 đứt mạng thì sinh viên bấm `[↻ Thử lại]` chỉ mất ~15 giây!",
        "summary": "Luồng 3 (`Task 05–07`): kiểm `◇ Checkpoint Redis 24h` trước, chạy tuần tự 4 Trạm (xả sạch 2GB bằng `subprocess`, lưu Checkpoint sau Trạm 3), KCS `Pydantic`, và `finally` luôn xóa `/tmp`.",
        "flow": "BRPOP tải `/tmp` → `◇ Có Checkpoint 24h?` [Có: nhảy thẳng Trạm 4 ~15s | Không: VAD → PhoWhisper (2GB→0GB) → Qwen 4-bit → `▱ Lưu Checkpoint 24h`] → Trạm 4 V5 → `◇ Pydantic?` [ACID `done` vs ROLLBACK `failed`] → `finally` xóa `/tmp`!"
      },
      {
        "label": "LUỒNG 4 [GĐ 3 · Nét Đứt] · Thi Thử Cuối Kỳ RAG & Nhắc Ôn Ngắt Quãng",
        "whatWritten": "• **Cổng VIP (`◇ Tài khoản VIP đang active?`):** `Không (Free)` → `⬭ Kết thúc (Chặn Free): Mở màn Paywall gói VIP [GĐ 4]`.\n• **Sinh đề & Chấm điểm (`▱ I/O`):** `Có (VIP)` → **`▱ Truy vấn Cosine Qdrant (:6333)`** (gom 10–15 buổi sinh đề 40–60 câu) → **`▱ Nộp bài & Ghi exam_results`** (tính điểm + `weak_chapters_json`).\n• **Spaced Repetition (`◇ Từng câu trả lời Đúng hay Sai?`):** `Đúng` → `▭ Giãn lịch ôn (+24h → +3d → +7d)` · `Sai` → `▭ Kéo lịch về gần (+12h vào question_responses)` → **`▱ Cron quét lịch mỗi sáng (Index kép ~1ms)`** bắn Push FCM → `⬭ Kết thúc`!",
        "explain": "Vẽ sẵn 1 lần bằng khung nét đứt chuẩn ISO 5807 (chưa code ở MVP) để sang GĐ 3 mở ra thi công thẳng.",
        "summary": "Luồng 4 (GĐ 3 nét đứt): gác cổng VIP → `▱ Qdrant RAG` sinh đề 40–60 câu → `▱ chấm điểm` chỉ chương yếu → giãn/kéo lịch ôn → `▱ Cron mỗi sáng` bắn FCM.",
        "flow": "Bấm Thi thử → `◇ VIP?` [Không: Paywall | Có: `▱ Qdrant RAG` → `▱ exam_results` → `◇ Câu đúng?` (+24h/+3d/+7d vs +12h) → `▱ Cron mỗi sáng FCM`]."
      }
    ],
    "tradeoffs": [
      {
        "pick": "Cắt sạch `audio_url` & `transcript_lines` ngay trong câu SQL trên Server (`Zero Raw Audio`)",
        "skip": "Trả trọn gói JSON về Web Share rồi dùng code Frontend ẩn nút nghe loa đi",
        "why": "Ẩn nút nghe trên UI thì bấm F12 Network vẫn lộ link audio → cắt sạch `audio_url` & `transcript_lines` ngay trong câu SQL trên Server bảo vệ bản quyền thầy cô 100%.",
        "cost": "Tách riêng endpoint `GET /api/v1/share/{share_token}` & khuôn JSON riêng khỏi API chính chủ.",
        "whenSwitch": "Tuyệt đối không bao giờ đẩy logic bảo mật/phân quyền xuống Frontend."
      },
      {
        "pick": "Gửi bù Offline theo kiểu giãn thời gian `Exponential Backoff` (`10s → 30s → 2p`) kèm `client_uuid`",
        "skip": "Gặp lỗi mạng là vòng lặp `while True` gửi lại ngay mỗi 1 giây",
        "why": "Thử lại mỗi 1s sẽ đốt cạn pin điện thoại và tạo bão request đánh sập VPS; giãn `10s → 30s → 2p` kèm `client_uuid` vừa bền pin vừa chống tạo 2 bài trùng.",
        "cost": "Có sóng lại đúng nhịp nghỉ 2p có thể trễ vài chục giây (khắc phục bằng nghe sự kiện mạng đánh thức ngay).",
        "whenSwitch": "Chuẩn vàng cho mọi App Offline-first — giữ nguyên ở mọi quy mô."
      },
      {
        "pick": "Chạy tuần tự 4 Trạm + `subprocess` xả sạch 2GB VRAM + `Qwen` nén `4-bit` (`~5.7GB`)",
        "skip": "Nạp cả `PhoWhisper` và `Qwen` chung 1 tiến trình hoặc dùng model gốc `FP16` (14GB VRAM)",
        "why": "Cách duy nhất chạy mượt cả bóc băng tiếng Việt lẫn Qwen dọn chữ trên card 8GB sẵn có (đỉnh chỉ ~5.7GB, không bao giờ văng `CUDA OOM`).",
        "cost": "Tắt/mở `subprocess` tốn thêm ~3–5s nạp model; nén 4-bit giảm ~1–2% so với FP16 (không ảnh hưởng dọn từ đệm).",
        "whenSwitch": "Lên card 16GB–24GB (RTX 3090/4090) → giữ cả 2 model nóng trên VRAM tiết kiệm ~15–20s/bài."
      }
    ],
    "ifMissing": [
      "Xóa file trên máy ngay khi bấm gửi (trước khi nhận `HTTP 202`) → rớt mạng giữa đường là mất sạch file ghi âm.",
      "Không đặt Rate Limit cho `/share/{token}` → tool tự động quét brute-force link chia sẻ.",
      "Quên kẹp điều kiện kiểm chủ môn ở API `/recordings/{id}` → lộ toàn bộ bài ghi âm riêng tư (IDOR)."
    ],
    "qaDrills": [
      {
        "q": "Nhìn Luồng 1 trên Tab 03: Tại sao ngoài `Exponential Backoff (10s → 30s → 2p)`, mình bắt buộc phải có thêm hình thoi `Lỗi 4xx hoặc thử lại > 5 lần?`?",
        "a": "Để diệt vòng lặp vô tận theo chuẩn ISO 5807! Nếu JWT hết hạn (`401`) hoặc file lỗi (`400/413`), thử lại 1000 lần vẫn lỗi — chốt thoát sẽ dừng retry tự động, giữ nguyên file trong SQLite và báo sinh viên đăng nhập / gửi lại tay."
      },
      {
        "q": "Phân biệt 3 mã lỗi `401`, `403`, `404` và bộ lọc `Zero Raw Audio` trong Luồng 2!",
        "a": "`401` = JWT sai/hết hạn; `403` = đã login nhưng mở bài người khác (chặn IDOR); `404` = sai `share_token` (kèm Rate Limit). Bộ lọc `Zero Raw Audio` chỉ `SELECT` 4 Tab ở Server, cắt sạch 100% `audio_url` & `transcript_lines`."
      },
      {
        "q": "Trong Luồng 3, vì sao phải lưu `Checkpoint Transcript sạch (Redis TTL 24h)` ngay sau Trạm 3 Qwen?",
        "a": "Vì Trạm 1–3 chạy GPU mất ~5–6 phút, còn Trạm 4 gọi LLM API chỉ mất ~15 giây nhưng dễ lỗi mạng/JSON. Có Checkpoint 24h thì khi Trạm 4 lỗi, sinh viên bấm `[↻ Thử lại]` sẽ nhảy thẳng qua Trạm 4 trong ~15 giây thay vì chạy lại GPU từ đầu!"
      }
    ],
    "masteryChecks": [
      "Áp dụng được **mẹo lọc Flowchart (`> 3 câu Nếu... thì...`)** và phân biệt đúng **4 hình khối chuẩn ISO 5807** (đặc biệt vai trò **Hình bình hành `▱` I/O**).",
      "Đọc trọn **Luồng 1 (Offline 4G)**: nén `.m4a` + `client_uuid`, `▱ SQLite`, `▱ POST /upload`, **chốt thoát `Lỗi 4xx hoặc > 5 lần`** chống lặp vô tận, chỉ xóa nháp sau `HTTP 202`.",
      "Phân biệt rạch ròi 3 điểm dừng lỗi ở **Luồng 2**: `401` (JWT) vs `403` (IDOR) vs `404` (sai `share_token`), và luật **Zero Raw Audio** cắt sạch cả audio lẫn lời thô tại Server.",
      "Giải thích trọn **Luồng 3 (4 Trạm AI 8GB VRAM)**: hình thoi **`◇ Checkpoint Trạm 3 (Redis 24h)`** giúp retry ~15s, `subprocess` xả 2GB→`0GB`, lọc Mức A/B/C, `Pydantic` và khối **`finally`** xóa `/tmp`.",
      "Trình bày gọn **Luồng 4 [GĐ 3 nét đứt]**: gác cổng VIP trước `▱ Qdrant RAG`, `weak_chapters_json`, 2 nhánh giãn (`+24h/+3d/+7d`) vs kéo (`+12h`) và `▱ Cron mỗi sáng`."
    ],
    "tldrFlow": {
      "chain": "[LUỒNG 1 · Offline 4G] Dừng → Nén .m4a → ◇ Có sóng? (▱ SQLite) → ▱ POST /upload → ◇ 202? (▱ Xóa SQLite | ◇ 4xx/>5 lần? Dừng vs Backoff) ═══ [LUỒNG 2 · Bảo mật] App: 401/403 IDOR → ▱ 4 Tab | Web GĐ 2: 404 → ▱ Zero Raw Audio ═══ [LUỒNG 3 · AI 8GB] ◇ Checkpoint 24h? (Nhảy Trạm 4 ~15s | VAD → PhoWhisper 2GB→0GB → Qwen → ▱ Lưu Checkpoint) → Trạm 4 V5 → ◇ Pydantic (ACID vs ROLLBACK) → finally xóa /tmp ═══ [LUỒNG 4 · GĐ 3] ◇ VIP? → ▱ Qdrant RAG → ◇ Đúng/Sai (+24h/+3d/+7d vs +12h) → ▱ Cron mỗi sáng!",
      "takeaway": "Tóm lại Tab 03 khóa kín trọn bộ 4 thuật toán có >3 nhánh IF/ELSE của cả dự án bằng đúng 4 hình khối ISO 5807 (có Hình bình hành `▱` I/O và Checkpoint Redis 24h), đảm bảo 0 ngõ cụt và 0 lặp vô tận!"
    },
    "diagramQuestion": "Thuật toán rẽ nhánh chạy sao?",
    "diagramPurpose": "Chỉ lôi ra vẽ cho tính năng phức tạp (>3 câu 'Nếu... thì...') để khóa kín mọi nhánh Có/Không, triệt tiêu ngõ cụt và vòng lặp vô tận trước khi viết if/else trong code.",
    "layoutStandard": "**Bố cục:** Chảy nhất quán từ Trên xuống Dưới (nhánh chính bên trái, nhánh lỗi tách bên phải); dùng Swimlane (3B Activity) khi có nhiều bên cùng xử lý. — **Cách vẽ:** Viên thuốc ⬭ (Đầu/Cuối), Chữ nhật ▭ (Xử lý), Bình hành ▱ (Vào/Ra I/O), Hình thoi ◇ (Điều kiện đủ nhánh Có / Không); vòng lặp thử lại phải có chốt thoát."
  },
  {
    "step": 4,
    "pageId": "p04_state",
    "chain": {
      "fromTab": "Nhận toàn bộ kịch bản thành công, lỗi AI & cúp điện từ **Tab 03 (Flowchart 4 Luồng)**.",
      "whyNeed": "Khóa cứng đúng 5 trạng thái DB, chốt `done` là `◉ Final State` không quay ngược, và tách rạch ròi **Trạng thái** với **Sự kiện/Hành động** (`Cron 5p >15p`, `POST /retry`).",
      "feedsTo": "Chốt cứng cột `recordings.status`, `updated_at`, `client_uuid` & ENUM `recording_status` cho **Tab 05 (ERD 19 Bảng)**."
    },
    "stageId": "st2",
    "tabCode": "Tab 04",
    "title": "State Diagram (FSM) — Vòng Đời recordings.status (● → 5 ENUM → ◉)",
    "oneLineGoal": "Khóa chặt vòng đời đúng 1 đối tượng `recordings.status` trong PostgreSQL (`● → uploading → queued → processing → done → ◉` + `failed` ở dưới kèm Cron cứu kẹt >15p & nút `[↻ Thử lại]`).",
    "diagramType": "UML State Diagram khóa đúng 1 đối tượng `recordings.status` (● → uploading → queued → processing → done → ◉, failed ở dưới có đường Thử lại)",
    "howToRead": "Đi từ **chấm đen `●`** bên trái qua 4 trạng thái chính tới **chấm có viền `◉`** bên phải; nhìn xuống dưới thấy trạng thái dừng an toàn **`failed`** nhận 2 nhánh lỗi từ `processing` ('ngoại lệ AI' & *Cron VPS >15p*) và vòng sang trái lên lại `queued` khi bấm **`[↻ Thử lại]`** theo đúng cú pháp `sự kiện [điều kiện] / hành động`.",
    "sqlTables": [
      "recordings"
    ],
    "foundations": [
      {
        "term": "UML State Diagram cho ĐÚNG 1 Đối Tượng (`recordings.status`) & Ranh Giới Dấu `●`",
        "plain": "Một State Diagram chuẩn chỉ theo dõi vòng đời của **1 đối tượng duy nhất** (`recordings.status` với 5 giá trị ENUM SQL). Mọi trạng thái thu âm hay đợi sóng 4G trên điện thoại (`SQLite pending_uploads`) nằm ở Local App **trước dấu `●`** (xem Tab 02 & 03) — chỉ khi request chạm FastAPI thì bản ghi `recordings` mới sinh ra ở `uploading`!",
        "whyHere": "Giúp Tab 04 cực sạch và khớp 100% từng chữ với ENUM `recording_status` trên Tab 05."
      },
      {
        "term": "Cú Pháp Nhãn Mũi Tên `sự kiện [điều kiện] / hành động` & Luật `Single Writer`",
        "plain": "Khối bo góc chỉ ghi **tên Trạng thái (ENUM)**, KHÔNG vẽ hành động thành hộp riêng! Hành động (`POST /upload`, `Cron 5p`, `POST /retry`) được ghi chuẩn trên mũi tên: **`sự kiện [điều kiện] / hành động`** (VD: `cron_5p_vps [now() - updated_at > 15p] / gỡ bài kẹt`). Mỗi trạng thái chỉ có đúng 1 bên được quyền ghi (`Single Writer`).",
        "whyHere": "Tránh lỗi sơ đẳng hay gặp nhất khi vẽ State Diagram là nhầm Hành động thành Trạng thái."
      },
      {
        "term": "Lỗi Mềm (`try/except`) vs Lỗi Cứng (`kill -9` / Cúp Điện) & Cron VPS 5p (`>15p` theo `updated_at`)",
        "plain": "Lỗi mềm Python kịp chạy `except` đưa về `failed`. Lỗi cứng (PC GPU cúp điện, `kill -9`) khiến code chết đứng ngay lập tức không chạy `except` → bắt buộc có **Cron `ghiam_scheduler` trên VPS 24/7** cứ 5p quét `status='processing' AND now() - updated_at > 15p` (nhờ Index kép `(status, updated_at)`) kéo bài kẹt về `failed`.",
        "whyHere": "Là 2 mũi tên sự kiện từ `processing` trỏ xuống `failed` trên Tab 04."
      },
      {
        "term": "Trạng Thái `failed` An Toàn · Guard `WHERE status='failed'` & Checkpoint Trạm 3 (Redis 24h)",
        "plain": "Khi hạ cánh về `failed`, file `.m4a` gốc **VẪN CÒN trên MinIO** (và nếu đã qua Trạm 3 thì còn sẵn **Checkpoint trên Redis 24h**). Nút `[↻ Thử lại]` (`POST /retry`) khóa điều kiện `[status == 'failed' & file MinIO còn sẵn]` để chống bấm đúp 5 lần sinh 5 job, rồi đẩy ngược lên `queued`!",
        "whyHere": "Là mũi tên vòng từ `failed` quay lên `queued` — hồi sinh bài lỗi mà không cần sinh viên thu âm hay upload lại."
      },
      {
        "term": "Điểm Đầu `●` & Điểm Cuối `◉` (`Final State` — Không Quay Ngược)",
        "plain": "Chấm đen `●` chỉ có mũi tên đi ra (khởi tạo bản ghi ở `uploading`). Chấm có viền `◉` gắn sau `done` là trạng thái kết thúc vĩnh viễn — bài đã `done` không bao giờ quay ngược lại `processing` hay `failed`.",
        "whyHere": "Chốt khóa vòng đời hợp lệ theo chuẩn UML FSM."
      }
    ],
    "elements": [
      {
        "label": "Điểm Đầu `●` & Thanh Ranh Giới Đối Tượng (`recordings.status`)",
        "whatWritten": "• **Mũi tên khởi tạo từ `●`:** `POST /upload [JWT chủ môn & ≤100MB] / INSERT uploading`.\n• **📌 Thanh ghi chú ranh giới đáy bản vẽ:** Trạng thái thu âm & đợi sóng trên điện thoại (`SQLite pending_uploads`) nằm ở Local App **trước dấu `●`** (xem Tab 02 & 03) — chỉ khi gói tin chạm FastAPI thì bản ghi `recordings` trong PostgreSQL mới sinh ra ở `uploading`. Mọi tên trạng thái trên Tab 04 khớp 100% từng chữ với ENUM `recording_status` ở Tab 05!",
        "explain": "Giữ đúng chuẩn UML '1 State Diagram = 1 đối tượng' để không trộn lẫn trạng thái Local điện thoại với trạng thái bảng PostgreSQL.",
        "summary": "Đánh dấu điểm sinh ra của bản ghi `recordings` ngay khi request chạm FastAPI (`● → uploading`), tách bạch rạch ròi với phần Local SQLite trên điện thoại.",
        "flow": "[Trước ●: Thu âm & SQLite trên App (Tab 02–03)] ──▶ ● `POST /upload [JWT & ≤100MB] / INSERT uploading` → Vào vòng đời 5 ENUM SQL!"
      },
      {
        "label": "Trạng Thái `uploading` → `queued` (Quyền ghi: FastAPI · Task 04, 07)",
        "whatWritten": "• **`uploading`:** Đang truyền file `.m4a` vào kho MinIO; chống tạo trùng bằng khóa `client_uuid`; Người ghi: **FastAPI (Task 04)**.\n• **Mũi tên chuyển:** `PUT MinIO xong [file lưu an toàn] / LPUSH Redis & trả 202`.\n• **`queued`:** File đã an toàn trên MinIO; đang nằm trong Redis Queue (AOF) chờ tới lượt GPU; Người ghi: **FastAPI (Task 04, 07)**.",
        "explain": "Tách riêng `uploading` và `queued` để nếu rớt mạng giữa chừng khi đang ghi MinIO thì phiếu chưa bị đẩy nhầm vào Redis.",
        "summary": "Hai trạng thái đầu do duy nhất FastAPI ghi: cất file xong vào MinIO mới `LPUSH` sang `queued` và trả `HTTP 202`.",
        "flow": "`uploading` (đang stream MinIO, khóa `client_uuid`) ── `PUT MinIO xong / LPUSH Redis & 202` ──▶ `queued` (an toàn trong Redis AOF)!"
      },
      {
        "label": "Trạng Thái `processing` → `done` → `◉` (Quyền ghi: GPU Worker · Task 05–07)",
        "whatWritten": "• **Mũi tên vào `processing`:** `Worker BRPOP [PC GPU rảnh] / updated_at = now()`.\n• **`processing`:** PC GPU đang chạy 4 Trạm AI; đóng dấu `updated_at = now()` để làm mốc tính giờ chống treo; Người ghi: **GPU Worker (Task 05–06)**.\n• **Mũi tên sang `done`:** `4 Trạm AI xong [JSON đạt Pydantic] / ACID Commit + FCM`.\n• **`done` → `◉` (khóa vòng đời):** Đã ghi trọn 4 bảng AI (`1 ACID Tx`), sẵn sàng mở 4 Tab & tua loa; chạm chấm có viền **`◉ Final State`** không bao giờ quay ngược!",
        "explain": "Là Happy Path đi thẳng từ trái sang phải qua 4 khối rồi khóa lại ở `◉ Final State`.",
        "summary": "GPU Worker kéo việc, đóng dấu `updated_at = now()`, chạy xong 4 Trạm AI thì `1 ACID Commit` sang `done` và chốt `◉ Final State`.",
        "flow": "`queued` ── `Worker BRPOP / updated_at=now()` ──▶ `processing` ── `4 Trạm xong [Pydantic] / ACID + FCM` ──▶ `done` ──▶ `◉`!"
      },
      {
        "label": "Trạng Thái `failed` (Phía Dưới) · 2 Đường Lỗi & Vòng Quay Lại `POST /retry`",
        "whatWritten": "• **2 mũi tên từ `processing` đi xuống `failed`:**\n  1. **Lỗi mềm:** `ngoại lệ AI / tràn VRAM [try/except bắt được] / ROLLBACK + bắn FCM lỗi`.\n  2. **Lỗi cứng (Cúp điện GPU):** `cron_5p_vps [now() - updated_at > 15p] / gỡ bài kẹt khi GPU cúp điện`.\n• **Khối `failed (Trạng thái dừng lỗi an toàn)`:** File âm thanh gốc **VẪN CÒN trên MinIO** (+ **Checkpoint Trạm 3 trên Redis 24h** nếu đã qua ASR); cột `error_message` ghi rõ `[TRẠM_X]`.\n• **Mũi tên hồi sinh quay lên `queued`:** `bấm [↻ Thử lại] (POST /retry) [status == 'failed' & file MinIO còn sẵn] / LPUSH Redis (tận dụng Checkpoint Trạm 3 nếu có)`!",
        "explain": "Vừa không để bài treo vĩnh viễn khi PC GPU nhà cúp điện, vừa không bắt sinh viên upload lại 15MB hay cày lại GPU nếu đã có Checkpoint Trạm 3.",
        "summary": "Hạ cánh an toàn về `failed` qua 2 nhánh (lỗi mềm & Cron VPS >15p), giữ nguyên `.m4a` + Checkpoint 24h và hồi sinh bằng `POST /retry` có khóa Guard.",
        "flow": "`processing` ── [Lỗi mềm `try/except` HOẶC `cron_5p_vps >15p`] ──▶ `failed` (còn `.m4a` + Checkpoint 24h) ── `POST /retry [status=='failed'] / LPUSH` ──▶ `queued`!"
      }
    ],
    "tradeoffs": [
      {
        "pick": "Khóa chặt 5 trạng thái (`uploading → queued → processing → done/failed`) + `/retry` bắt buộc `WHERE status='failed'`",
        "skip": "Chỉ dùng 2 trạng thái đơn giản (`pending / done`) và cho bấm `[Thử lại]` lúc nào cũng được",
        "why": "Tách `uploading/queued` chống nhét bài lỗi mạng vào Redis; có `processing` mới cứu được bài kẹt >15p; khóa `WHERE status='failed'` chặn bấm spam `[Thử lại]` đốt 8GB VRAM.",
        "cost": "Bắt buộc tuân thủ đúng 1 người ghi ở từng bước (FastAPI / Worker / Cron VPS).",
        "whenSwitch": "Muốn hiện tiến độ chi tiết (VD `Trạm 2/4`) thì thêm cột phụ `current_step`, không phình ENUM."
      },
      {
        "pick": "Chọn mốc cứu hộ tự động `> 15 phút` tính theo cột `updated_at` (chạy mỗi 5 phút trên VPS)",
        "skip": "Đặt mốc 2 phút (quá ngắn), 2 tiếng (quá lâu) hoặc tính theo `created_at`",
        "why": "AI chạy 5–8p → mốc `>15p` đủ dư không giết nhầm bài đang chạy, đủ nhanh cứu ca PC nhà cúp điện; tính theo `updated_at` để không tính oan giờ nằm chờ `queued`!",
        "cost": "Nếu PC nhà cúp điện lúc mới bắt đầu chạy, phải đợi tối đa 15–20p để Cron kéo về `failed`.",
        "whenSwitch": "Khi có nhiều Worker GPU, thêm nhịp tim `heartbeat` 30s lên Redis để phát hiện sập trong 90s."
      }
    ],
    "ifMissing": [
      "Thiếu Cron Cứu Hộ trên VPS → PC GPU nhà cúp điện là bài kẹt ở `processing` vĩnh viễn.",
      "Xóa file âm thanh trên MinIO khi AI gặp lỗi → sinh viên bấm **[Thử lại]** không còn file để chạy lại."
    ],
    "qaDrills": [
      {
        "q": "Em đã bọc `try / except` trong code Python GPU Worker rồi, sao vẫn phải vẽ thêm mũi tên sự kiện `cron_5p_vps >15p` từ `processing` xuống `failed` làm gì?",
        "a": "Vì `try / except` chỉ bắt được lỗi phần mềm khi máy còn điện! Nếu PC GPU ở nhà bị cúp điện đột ngột hoặc hệ điều hành giết nóng bằng `kill -9`, Python dừng ngay lập tức không kịp chạy `except` → bài sẽ treo mãi ở `processing` nếu không có Cron trên VPS 24/7 đứng ngoài quét cứu!"
      },
      {
        "q": "Khi bài bị chuyển về `failed`, sinh viên bấm nút **[Thử lại]** thì điện thoại có phải gửi lại file âm thanh 15MB qua 4G không?",
        "a": "Không cần! Vì file âm thanh gốc vẫn được giữ nguyên trên MinIO từ bước upload đầu tiên. API `POST /recordings/{id}/retry` chỉ kiểm tra `status = 'failed'`, đổi lại thành `queued` và thả lại vé vào Redis."
      }
    ],
    "masteryChecks": [
      "Kể đúng thứ tự 5 trạng thái ENUM (`● → uploading → queued → processing → done → ◉` + `failed` phía dưới) và nói rõ ai được quyền ghi từng trạng thái (`Single Writer`).",
      "Giải thích nguyên tắc **1 State Diagram = 1 đối tượng** (vì sao SQLite điện thoại nằm trước dấu `●` ở Tab 02–03) và cú pháp nhãn mũi tên **`sự kiện [điều kiện] / hành động`**.",
      "Phân biệt Lỗi mềm (`try/except`) vs Lỗi cứng (`kill -9` / cúp điện) và TẠI SAO `cron_5p_vps` bắt buộc phải chạy trên VPS 24/7.",
      "Giải thích vì sao mốc cứu hộ là **`> 15 phút`** tính theo **`updated_at`** (không phải `created_at`) và dùng Index kép `(status, updated_at)`.",
      "Giải thích vì sao nút **`[↻ Thử lại]`** không cần upload lại audio, tận dụng được **Checkpoint Trạm 3 (Redis 24h)**, và bắt buộc khóa `[status == 'failed']` chống spam trùng job."
    ],
    "tldrFlow": {
      "chain": "● → uploading (FastAPI) → queued (FastAPI · Redis AOF) → processing (GPU Worker · updated_at=now()) → done (1 ACID Tx + FCM) → ◉ Final State | [Sự cố: Lỗi mềm try/except HOẶC cron_5p_vps >15p] → failed (còn .m4a + Checkpoint 24h) → [POST /retry · Guard status=='failed'] → quay lại queued!",
      "takeaway": "Tóm lại Tab 04 khóa chặt vòng đời của đúng 1 đối tượng `recordings.status` (khớp 100% 5 ENUM SQL), ghi rõ mọi hành động bằng cú pháp `sự kiện [điều kiện] / hành động` và gắn 2 lớp bảo hiểm chống treo vĩnh viễn!"
    },
    "diagramQuestion": "Một đối tượng đổi trạng thái ra sao?",
    "diagramPurpose": "Khóa chặt vòng đời của đúng 1 đối tượng sống còn (recordings.status) để cấm nhảy cóc trạng thái, chống bấm đúp chạy trùng job AI và gắn cửa thoát hiểm khi máy GPU sập nguồn.",
    "layoutStandard": "**Bố cục:** Chỉ chọn 1 đối tượng; vòng đời chính xếp Trái → Phải (● → các trạng thái → ◉); trạng thái lỗi (failed) đặt phía dưới kèm vòng quay lại Thử lại. — **Cách vẽ:** Chấm đen ● (chỉ có mũi tên ra) → Khối bo góc tên ENUM → Chấm có viền ◉ (chỉ có mũi tên vào); trên mũi tên ghi chuẩn: sự kiện [điều kiện] / hành động."
  },
  {
    "step": 5,
    "pageId": "p02_db_5c",
    "chain": {
      "fromTab": "Nhận thực thể, 5 trạng thái & luật nghiệp vụ đã khóa ở **Nhóm 1 & Nhóm 2 (Tab 01 → Tab 04)**.",
      "whyNeed": "Gộp trọn 6 Cụm · 19 Bảng · 8 ENUM · **27 Khóa ngoại SQL** (24 đường chân chim Crow's Foot chính + 3 FK phụ về `users` ghi tại cột chống rối dây) vào **DUY NHẤT 1 bản ERD** khớp 100% `database/001_schema.sql`.",
      "feedsTo": "Cung cấp đúng tên bảng, cột & ràng buộc ACID cho cả 2 luồng API ở **Tab 06 (Sequence Diagram)**."
    },
    "stageId": "st3",
    "tabCode": "Tab 05",
    "title": "ERD Schema Duy Nhất — 6 Cụm · 19 Bảng · 27 FK (Chân Chim Crow's Foot)",
    "oneLineGoal": "Khóa trọn 10 bảng MVP + 9 bảng mở rộng + 8 ENUM + 27 Khóa ngoại (24 cạnh chân chim chính + 3 FK phụ về users ghi tại cột chống rối dây) khớp 100% file 001_schema.sql.",
    "diagramType": "Unified ERD / Database Schema (Conceptual 6 Cụm + Physical 19 Bảng · 27 FK SQL · Chân chim Crow's Foot)",
    "howToRead": "Đọc 1 bản ERD duy nhất chia 2 nửa: **Cụm 1–3 (10 bảng MVP)** và **Cụm 4–6 (9 bảng GĐ 2–4 + 8 ENUM)**. Tổng cộng **27 Khóa ngoại SQL** = **24 đường chân chim Crow's Foot chính** (`||` = 1 bắt buộc · `o|` = 0..1 tùy chọn · `o<` = 0..nhiều) + **3 FK phụ về `users (CASCADE)`** ghi thẳng tại cột (`transcript_reports`, `exam_results`, `question_responses`) để hạn chế dây cắt chéo.",
    "sqlTables": [
      "users",
      "user_devices",
      "subjects",
      "subject_keywords",
      "recordings",
      "transcript_lines",
      "ai_outputs",
      "recording_questions",
      "flagged_segments",
      "transcript_reports",
      "slides",
      "slide_pages",
      "orders",
      "subscriptions",
      "subscription_members",
      "exams",
      "exam_questions",
      "exam_results",
      "question_responses"
    ],
    "dbmlSample": "// ============================================================================\n// DỰ ÁN: APP GHI ÂM BÀI GIẢNG AI — DATABASE SCHEMA (CHUẨN 3NF - 19 BẢNG)\n// Cấu trúc: 8 Kiểu Enum cố định & 6 Cụm Nghiệp Vụ (Chuẩn 0 Warning dbdiagram.io)\n// ============================================================================\n\n// PHẦN 0: 8 KIỂU ENUM CỐ ĐỊNH\nenum recording_status { uploading queued processing done failed }\nenum question_type { mcq essay }\nenum plan_type { month semester year group }\nenum subscription_status { active canceled }\nenum order_status { pending paid failed }\nenum payment_gateway { momo vnpay }\nenum question_source { recording_question exam_question }\nenum content_type { giang_bai hop_nhom hoi_dap hon_hop }\n\n// CỤM 1: ĐỊNH DANH KHÁCH HÀNG & THIẾT BỊ (2 BẢNG — MVP · auth/)\nTable users {\n  id uuid [pk, default: `gen_random_uuid()`]\n  email varchar [unique, not null]\n  password_hash varchar [not null]\n  full_name varchar [not null]\n  created_at timestamptz [default: `now()`]\n  deactivated_at timestamptz\n}\nTable user_devices {\n  id uuid [pk, default: `gen_random_uuid()`]\n  user_id uuid [not null]\n  push_token varchar [unique, not null]\n  platform varchar [not null]\n  created_at timestamptz [default: `now()`]\n  indexes { user_id }\n}\nRef: user_devices.user_id > users.id [delete: cascade]\n\n// CỤM 2: MÔN HỌC & TỪ ĐIỂN CHUYÊN NGÀNH AI (2 BẢNG — MVP · subjects/)\nTable subjects {\n  id uuid [pk, default: `gen_random_uuid()`]\n  user_id uuid [not null]\n  name varchar [not null]\n  semester varchar\n  created_at timestamptz [default: `now()`]\n  indexes { user_id }\n}\nRef: subjects.user_id > users.id [delete: cascade]\n\nTable subject_keywords {\n  id uuid [pk, default: `gen_random_uuid()`]\n  subject_id uuid [not null]\n  term varchar [not null]\n  frequency int [not null, default: 1]\n  indexes { (subject_id, term) [unique] }\n}\nRef: subject_keywords.subject_id > subjects.id [delete: cascade]\n\n// CỤM 3: BÀI GIẢNG AI CORE — TRỌNG TÂM SINH NỘI DUNG (6 BẢNG — TRÁI TIM MVP · recordings/)\nTable recordings {\n  id uuid [pk, default: `gen_random_uuid()`]\n  subject_id uuid [not null]\n  title varchar\n  recording_number int\n  recorded_at timestamptz\n  audio_url varchar\n  duration_seconds int\n  status recording_status [not null, default: 'uploading']\n  client_uuid uuid [unique]\n  error_message text\n  share_token varchar [unique]\n  created_at timestamptz [default: `now()`]\n  updated_at timestamptz [not null, default: `now()`]\n  indexes { (subject_id, recording_number) [unique]\n            (status, updated_at) }\n}\nRef: recordings.subject_id > subjects.id [delete: cascade]\n\nTable transcript_lines {\n  id uuid [pk, default: `gen_random_uuid()`]\n  recording_id uuid [not null]\n  order_index int [not null]\n  start_time_seconds decimal(10,3) [not null]\n  end_time_seconds decimal(10,3) [not null]\n  text text [not null]\n  indexes { (recording_id, order_index) [unique] }\n}\nRef: transcript_lines.recording_id > recordings.id [delete: cascade]\n\nTable ai_outputs {\n  id uuid [pk, default: `gen_random_uuid()`]\n  recording_id uuid [unique, not null]\n  content_type content_type\n  summary_text text\n  detail_text text\n  mindmap_json jsonb\n  created_at timestamptz [default: `now()`]\n}\nRef: ai_outputs.recording_id - recordings.id [delete: cascade]\n\nTable recording_questions {\n  id uuid [pk, default: `gen_random_uuid()`]\n  recording_id uuid [not null]\n  question_text text [not null]\n  question_type question_type [not null]\n  options_json jsonb\n  correct_answer text\n  created_at timestamptz [default: `now()`]\n  indexes { recording_id }\n}\nRef: recording_questions.recording_id > recordings.id [delete: cascade]\n\nTable flagged_segments {\n  id uuid [pk, default: `gen_random_uuid()`]\n  recording_id uuid [not null]\n  start_time_seconds decimal(10,3) [not null]\n  end_time_seconds decimal(10,3) [not null]\n  reason text\n  is_resolved boolean [not null, default: false]\n  created_at timestamptz [default: `now()`]\n  indexes { recording_id }\n}\nRef: flagged_segments.recording_id > recordings.id [delete: cascade]\n\nTable transcript_reports {\n  id uuid [pk, default: `gen_random_uuid()`]\n  transcript_line_id uuid [not null]\n  reported_by_user_id uuid [not null]\n  note text\n  created_at timestamptz [default: `now()`]\n  indexes { transcript_line_id\n            reported_by_user_id }\n}\nRef: transcript_reports.transcript_line_id > transcript_lines.id [delete: cascade]\nRef: transcript_reports.reported_by_user_id > users.id [delete: cascade]\n\n// CỤM 4: TÀI LIỆU SLIDE BÀI GIẢNG (2 BẢNG — GĐ 2)\nTable slides {\n  id uuid [pk, default: `gen_random_uuid()`]\n  recording_id uuid [not null]\n  file_url varchar [not null]\n  uploaded_at timestamptz [default: `now()`]\n  indexes { recording_id }\n}\nRef: slides.recording_id > recordings.id [delete: cascade]\n\nTable slide_pages {\n  id uuid [pk, default: `gen_random_uuid()`]\n  slide_id uuid [not null]\n  page_number int [not null]\n  matched_segment_id uuid\n  indexes { (slide_id, page_number) [unique]\n            matched_segment_id }\n}\nRef: slide_pages.slide_id > slides.id [delete: cascade]\nRef: slide_pages.matched_segment_id >? transcript_lines.id [delete: set null]\n\n// CỤM 5: KẾ TOÁN VIP & DÒNG TIỀN (3 BẢNG — GĐ 4 · ON DELETE RESTRICT)\nTable orders {\n  id uuid [pk, default: `gen_random_uuid()`]\n  user_id uuid [not null]\n  plan_type plan_type [not null]\n  amount decimal(12,0) [not null]\n  gateway payment_gateway [not null]\n  transaction_id varchar [unique]\n  status order_status [not null, default: 'pending']\n  created_at timestamptz [default: `now()`]\n  indexes { user_id }\n}\nRef: orders.user_id > users.id [delete: restrict]\n\nTable subscriptions {\n  id uuid [pk, default: `gen_random_uuid()`]\n  owner_user_id uuid [not null]\n  order_id uuid [unique, not null]\n  plan_type plan_type [not null]\n  start_date date\n  end_date date\n  status subscription_status [not null, default: 'active']\n  created_at timestamptz [default: `now()`]\n  indexes { owner_user_id }\n}\nRef: subscriptions.owner_user_id > users.id [delete: restrict]\nRef: subscriptions.order_id - orders.id [delete: restrict]\n\nTable subscription_members {\n  subscription_id uuid [not null]\n  user_id uuid [not null]\n  joined_at timestamptz [default: `now()`]\n  indexes { (subscription_id, user_id) [pk]\n            user_id }\n}\nRef: subscription_members.subscription_id > subscriptions.id [delete: cascade]\nRef: subscription_members.user_id > users.id [delete: cascade]\n\n// CỤM 6: PHÒNG THI THỬ RAG & NHẮC ÔN NGẮT QUÃNG (4 BẢNG — GĐ 3)\nTable exams {\n  id uuid [pk, default: `gen_random_uuid()`]\n  subject_id uuid [not null]\n  created_at timestamptz [default: `now()`]\n  indexes { subject_id }\n}\nRef: exams.subject_id > subjects.id [delete: cascade]\n\nTable exam_questions {\n  id uuid [pk, default: `gen_random_uuid()`]\n  exam_id uuid [not null]\n  source_recording_id uuid\n  question_text text [not null]\n  question_type question_type [not null]\n  options_json jsonb\n  correct_answer text\n  indexes { exam_id\n            source_recording_id }\n}\nRef: exam_questions.exam_id > exams.id [delete: cascade]\nRef: exam_questions.source_recording_id >? recordings.id [delete: set null]\n\nTable exam_results {\n  id uuid [pk, default: `gen_random_uuid()`]\n  exam_id uuid [not null]\n  user_id uuid [not null]\n  score decimal(5,2)\n  weak_chapters_json jsonb\n  taken_at timestamptz [default: `now()`]\n  indexes { (user_id, exam_id)\n            exam_id }\n}\nRef: exam_results.exam_id > exams.id [delete: cascade]\nRef: exam_results.user_id > users.id [delete: cascade]\n\nTable question_responses {\n  id uuid [pk, default: `gen_random_uuid()`]\n  user_id uuid [not null]\n  source_type question_source [not null]\n  recording_question_id uuid\n  exam_question_id uuid\n  exam_result_id uuid\n  is_correct boolean\n  answered_at timestamptz [default: `now()`]\n  next_review_at timestamptz\n  indexes { (user_id, next_review_at)\n            next_review_at\n            recording_question_id\n            exam_question_id\n            exam_result_id }\n}\nRef: question_responses.user_id > users.id [delete: cascade]\nRef: question_responses.recording_question_id >? recording_questions.id [delete: cascade]\nRef: question_responses.exam_question_id >? exam_questions.id [delete: cascade]\nRef: question_responses.exam_result_id >? exam_results.id [delete: cascade]",
    "foundations": [
      {
        "term": "Thực thể (Entity) · Bảng (Table) · Dòng (Row) · Cột (Column) · Giá trị `NULL`",
        "plain": "Mỗi đối tượng nghiệp vụ (`users`, `subjects`, `recordings`...) thành 1 **Bảng**; mỗi **Dòng** là 1 bản ghi cụ thể; mỗi **Cột** là 1 thuộc tính có kiểu cứng. **`NULL`** = 'chưa có / không áp dụng' (khác `0` và `\"\"` — VD: `deactivated_at = NULL` nghĩa là tài khoản còn hoạt động).",
        "whyHere": "Nền tảng đọc mọi hộp bảng trên Tab 05 — biết cột nào bắt buộc có dữ liệu (`NOT NULL`) và cột nào cố tình cho phép `NULL`."
      },
      {
        "term": "Khóa chính (`PK`) · Khóa ngoại (`FK`) & Toàn vẹn tham chiếu (Referential Integrity)",
        "plain": "**`PK`** là mã định danh duy nhất không bao giờ trùng của mỗi dòng (`UUID`). **`FK`** là cột ở bảng con trỏ tới `PK` bảng cha (`recordings.subject_id → subjects.id`). **Luồng bảo vệ:** Khi `INSERT/DELETE`, Postgres tự kiểm khóa ngoại — cấm lưu bài trỏ vào môn không tồn tại và tự chạy luật xóa `CASCADE / SET NULL / RESTRICT`.",
        "whyHere": "Mọi mũi tên chân chim nối giữa 19 ô trên Tab 05 đều là 1 cặp `FK → PK`."
      },
      {
        "term": "3 Kiểu Quan Hệ: `1-1` · `1-N` · `N-N` (Tại sao `N-N` phải tách bảng trung gian?)",
        "plain": "• **`1-1`** (1 đối 1): 1 buổi ghi âm có ĐÚNG 1 bản tóm tắt → đặt `UNIQUE` lên cột FK (`ai_outputs.recording_id UQ`).\n• **`1-N`** (1 đối nhiều): 1 môn học có NHIỀU buổi ghi âm → bảng phía `N` (`recordings`) cầm FK `subject_id`.\n• **`N-N`** (Nhiều đối nhiều): 1 gói nhóm có tới 4 sinh viên, và 1 sinh viên qua nhiều kỳ có thể tham gia nhiều gói → CSDL quan hệ KHÔNG vẽ thẳng `N-N` được mà bắt buộc tách bảng trung gian (`subscription_members`) biến thành hai quan hệ `1-N`!",
        "whyHere": "Giải thích chính xác vì sao dự án có 19 bảng chứ không gộp bừa vào 3–4 bảng."
      },
      {
        "term": "Chuẩn hóa `1NF → 2NF → 3NF` (Ví dụ trực tiếp trên App Ghi Âm)",
        "plain": "• **1NF (Mỗi ô đúng 1 giá trị đơn):** Cấm nhét chuỗi `'Docker, Redis, JWT'` vào 1 ô của `subjects` → phải tách thành bảng `subject_keywords` (mỗi từ 1 dòng).\n• **2NF (Mọi cột phụ thuộc toàn bộ khóa chính):** Không để thông tin tên gói `plan_name` lặp lại ở từng dòng `subscription_members` — để trên `subscriptions`.\n• **3NF (Không lưu dữ liệu suy ra gián tiếp):** `recordings` đã có `subject_id` (mà `subjects` đã biết `user_id` rồi) → KHÔNG lưu thừa cột `user_id` hay `user_email` lặp lại trong `recordings`, tránh sửa tên ở chỗ này quên sửa chỗ kia!",
        "whyHere": "Lý do ta tách sạch `subject_keywords`, `transcript_lines`, `recording_questions`, `flagged_segments` thành các bảng con độc lập."
      },
      {
        "term": "3 Luật Xóa Sống Còn: `ON DELETE CASCADE` vs `SET NULL` vs `RESTRICT`",
        "plain": "Khi xóa 1 dòng ở bảng CHA thì các dòng CON đang trỏ tới sẽ ra sao?\n• **`CASCADE`**: Xóa cha → tự xóa sạch con (xóa môn học → xóa hết bài ghi âm & câu bóc băng của môn đó).\n• **`SET NULL`**: Xóa cha → giữ nguyên con nhưng xóa mối nối về `NULL` (chạy lại AI xóa `transcript_lines` cũ → trang slide `slide_pages` vẫn còn nguyên, chỉ bỏ liên kết `matched_segment_id = NULL`).\n• **`RESTRICT`**: CẤM XÓA cha nếu vẫn còn con (cấm xóa cứng `users` nếu đã từng có hóa đơn `orders`!).",
        "whyHere": "Luật vàng ngay trên Tab 05: **Học tập dùng `CASCADE` · Slide & nguồn câu hỏi dùng `SET NULL` · Tiền bạc dùng `RESTRICT`**! (Trong `001_schema.sql` còn thêm `DEFERRABLE INITIALLY IMMEDIATE` để cho phép kiểm tra khóa ngoại linh hoạt trong giao dịch ACID.)"
      },
      {
        "term": "Xóa Mềm (`Soft Delete`: `deactivated_at`) vs Xóa Cứng (`DELETE`)",
        "plain": "**Xóa cứng** là xóa bay dòng dữ liệu khỏi ổ cứng — nguy hiểm với dữ liệu tài chính hoặc cần khôi phục. **Xóa mềm** là giữ nguyên dòng trong DB nhưng điền ngày giờ vào cột `deactivated_at` (chỉ cần câu lệnh login kiểm `WHERE deactivated_at IS NULL` là khóa ngay tài khoản!).",
        "whyHere": "Đi cặp hoàn hảo với `RESTRICT` ở Cụm 5: sinh viên bấm xóa tài khoản thì khóa mềm `users.deactivated_at`, không đụng vào hóa đơn `orders`!"
      },
      {
        "term": "Ngôn ngữ **DBML** (`dbdiagram.io` — Cách kỹ sư vẽ & chia nhóm bảng nhanh)",
        "plain": "Thay vì vẽ tay từng hình chữ nhật dễ sai, kỹ sư viết file **DBML** (Database Markup Language) cực ngắn: khai báo `Table`, `Enum`, `Indexes`, và quan hệ `Ref: con.fk > cha.id [delete: cascade]` rồi thả vào `dbdiagram.io` để tự sinh sơ đồ ERD kéo thành 6 cụm + bấm 1 nút xuất ra file `001_schema.sql` chuẩn PostgreSQL!",
        "whyHere": "Chính là quy trình thực tế đã tạo ra file `001_schema.sql` và sơ đồ 6 cụm trên Tab 05!"
      },
      {
        "term": "Tư duy giải thích ERD theo Chức năng (Khung nắm ý 3 bước — không học vẹt)",
        "plain": "Khi giải thích sơ đồ 19 bảng, đừng đọc tên từng bảng rời rạc. Hãy gom theo **từng Chức năng thật** và nhớ đúng **3 ý neo**:\n• **Ý 1 — Chức năng:** Sinh viên đang làm việc gì trên App?\n• **Ý 2 — Thực thể (Bảng):** Việc đó cần tạo những bảng nào để lưu dữ liệu?\n• **Ý 3 — Quan hệ & Luật xóa:** Các bảng nối nhau `1-1`, `1-N` hay `N-N` (tại sao?), và khi xóa bảng cha thì bảng con dùng `CASCADE`, `SET NULL` hay `RESTRICT`?",
        "whyHere": "Nắm chắc 7 nền tảng ở trên rồi ghép vào khung 3 ý này, bạn chỉ cần nhìn lướt 6 khung màu trên Tab 05 là tự bật lời giải thích mượt mà bằng chính suy nghĩ của mình!"
      }
    ],
    "elements": [
      {
        "label": "Cụm 1 · Định Danh Khách Hàng & Thiết Bị (2 bảng — MVP · Module `auth/` · Task 02)",
        "whatWritten": "🧱 **2 Thực thể (Bảng) sinh ra:** `users` (Hồ sơ sinh viên, Xóa mềm qua `deactivated_at`) · `user_devices` (Thiết bị nhận chuông `FCM`).\n🔗 **Mối quan hệ cần nhớ:**\n• `users` **`1 — N`** `user_devices` (`ON DELETE CASCADE`): 1 sinh viên có thể đăng nhập trên nhiều thiết bị (điện thoại Android, iPad...) để nhận chuông thông báo `FCM`.",
        "summary": "Chức năng tài khoản & nhận thông báo: quản lý danh tính sinh viên và biết AI làm xong thì bắn chuông về những chiếc điện thoại nào.",
        "flow": "`users` (bảng gốc toàn hệ thống, nằm trên cùng bản vẽ) → `user_devices` (`1-N`, `UNIQUE push_token` chống trùng) · Luật xóa: **`ON DELETE CASCADE`**.",
        "explain": "**Điểm nắm ý để tự giải thích:**\n• **Tại sao tách riêng `user_devices` khỏi `users`?** Vì 1 sinh viên có thể dùng nhiều máy cùng lúc (`1-N`); nếu nhét 1 cột `push_token` vào `users`, mở máy mới sẽ đè mất máy cũ!\n• **Tại sao tách Cụm 1 riêng với Cụm 2?** Khớp 1-1 với kiến trúc `Modular Monolith`: ngăn `auth/` chỉ quản lý người dùng & thiết bị, không đụng sang môn học."
      },
      {
        "label": "Cụm 2 · Môn Học & Từ Điển Chuyên Ngành AI (2 bảng — MVP · Module `subjects/` · Task 03)",
        "whatWritten": "🧱 **2 Thực thể (Bảng) sinh ra:** `subjects` (Danh mục môn học theo kỳ) · `subject_keywords` (Từ điển thuật ngữ chuyên ngành của từng môn).\n🔗 **2 Mối quan hệ cần nhớ:**\n1. `users` **`1 — N`** `subjects` (`CASCADE`): 1 sinh viên học nhiều môn theo học kỳ — đây cũng là chốt kiểm tra chủ sở hữu chống xem trộm `IDOR`.\n2. `subjects` **`1 — N`** `subject_keywords` (`CASCADE` · `UNIQUE (subject_id, term)`): 1 môn có nhiều thuật ngữ khó (VD: `Backpropagation`, `PostgreSQL`) mớm vào `initial_prompt` cho Trạm 2 `PhoWhisper` nghe chuẩn.",
        "summary": "Chức năng tổ chức môn học đầu kỳ & nuôi bộ từ điển thuật ngữ riêng từng môn giúp AI nghe giọng Việt xen tiếng Anh cực chuẩn.",
        "flow": "`users` (`1`) → `subjects` (`N`, phân loại bài & chốt quyền `IDOR`) → `subject_keywords` (`N`, mớm từ khó cho `PhoWhisper`) · Luật xóa: **`ON DELETE CASCADE`**.",
        "explain": "**Điểm nắm ý để tự giải thích:**\n• **Tại sao cần bảng `subject_keywords` riêng thay vì nhét vào 1 chuỗi trong `subjects`?** Để đạt chuẩn `1NF`, đếm được tần suất xuất hiện (`frequency`) và khóa `UNIQUE (subject_id, term)` chống trùng từ khóa.\n• **Module làm chủ:** Ngăn `subjects/` trong Backend quản lý trọn 2 bảng này."
      },
      {
        "label": "Cụm 3 · Bài Giảng AI Core — Trọng Tâm Sinh Nội Dung (6 bảng — TRÁI TIM MVP · Module `recordings/` · Task 04–07)",
        "whatWritten": "🧱 **6 Thực thể (Bảng) sinh ra:** `recordings` (Buổi ghi âm — nằm giữa trên cùng) + hàng 4 bảng kết quả AI dàn ngang ngay dưới (`transcript_lines`, `ai_outputs`, `recording_questions`, `flagged_segments`) + `transcript_reports` (báo lỗi nghe sai).\n🔗 **6 Mối quan hệ cần nhớ:**\n1. `subjects` **`1 — N`** `recordings` (`CASCADE`): 1 môn có nhiều buổi ghi âm (đánh số `recording_number` không trùng).\n2. `recordings` **`1 — 1`** `ai_outputs` (`CASCADE` · `recording_id UNIQUE`): 1 buổi có đúng 1 bộ 3 Tab (Tóm tắt, Chi tiết, `Mindmap` `JSONB`).\n3. `recordings` **`1 — N`** `transcript_lines` (`CASCADE`): 1 buổi 90p tách thành hàng trăm câu kèm mốc mili-giây `decimal(10,3)` để chạm chữ tua loa.\n4. `recordings` **`1 — N`** `recording_questions` (`CASCADE`): 1 buổi sinh 5–10 câu ôn tập (Tab 4).\n5. `recordings` **`1 — N`** `flagged_segments` (`CASCADE`): 1 buổi có nhiều đoạn ồn/mờ cần tô vàng nhắc nghe lại.\n6. `transcript_lines` **`1 — N`** `transcript_reports` (& nối `users`): SV báo dòng chữ bóc sai để cải thiện từ điển AI.",
        "summary": "Xưởng sản xuất tri thức — trái tim của toàn bộ bản MVP: nhận 1 file ghi âm ở bảng `recordings` trung tâm rồi tỏa ra 4 bảng kết quả AI + 1 bảng báo lỗi.",
        "flow": "`subjects` (`1`) → `recordings` (`N`, trung tâm) → GPU Worker ghi 1 gói `ACID` xuống 4 bảng đầu ra AI dàn ngang (`1-1` & `1-N`) → từ `transcript_lines` rẽ xuống `transcript_reports` · Luật xóa: **`ON DELETE CASCADE`**.",
        "explain": "**Điểm nắm ý để tự giải thích:**\n• **Tại sao `recordings` nối `1-1` với `ai_outputs` mà không gộp chung?** Màn hình danh sách buổi học tải liên tục rất nhẹ — tách phần chữ tóm tắt & `Mindmap` nặng sang `ai_outputs` giúp App load nhanh gấp nhiều lần!\n• **Tại sao tách từng câu vào `transcript_lines` (`1-N`)?** Để mỗi câu mang đúng mốc `start_time_seconds` / `end_time_seconds` giúp chạm chữ tua loa tức thì.\n• **Mẹo nhớ bố cục ảnh:** `recordings` ở giữa trên → 4 bảng AI dàn ngang hàng ngay dưới → `transcript_reports` nằm ngay dưới `transcript_lines`!"
      },
      {
        "label": "Cụm 4 · Tài Liệu Slide Bài Giảng PDF (2 bảng — GĐ 2 · `SET NULL`)",
        "whatWritten": "🧱 **2 Thực thể (Bảng) sinh ra:** `slides` (File PDF thầy phát đính kèm buổi học) · `slide_pages` (Từng trang slide đã cắt & khớp mốc câu giảng).\n🔗 **3 Mối quan hệ cần nhớ:**\n1. `recordings` **`1 — N`** `slides` (`CASCADE`): 1 buổi học có thể đính kèm nhiều file Slide PDF.\n2. `slides` **`1 — N`** `slide_pages` (`CASCADE` · `UNIQUE (slide_id, page_number)`): 1 file Slide gồm nhiều trang 1, 2, 3...\n3. `transcript_lines` **`1 — N`** `slide_pages` (**`ON DELETE SET NULL`** qua `matched_segment_id` · ký hiệu `>?` trong `DBML`): Khớp từng trang slide với đúng câu thầy đang giảng.",
        "summary": "Chức năng mở rộng GĐ 2 (nằm gọn góc dưới-trái ngay dưới `transcript_lines`): lưu Slide PDF của thầy cô và lật trang khớp đúng câu giảng.",
        "flow": "`recordings` (`1`) → `slides` (`N`) → `slide_pages` (`N`, nối ngược lên `transcript_lines` bằng **`SET NULL`**).",
        "explain": "**Điểm nắm ý để tự giải thích:**\n• **Tại sao `matched_segment_id` dùng `>?` (cho phép `NULL`) và `ON DELETE SET NULL`?** Nếu sinh viên bấm chạy lại AI tạo bộ `transcript_lines` mới, các trang slide đã tải lên vẫn nguyên vẹn (chỉ đặt mốc khớp về `NULL` để ghép lại, không bao giờ bị xóa oan!)."
      },
      {
        "label": "Cụm 5 · Kế Toán VIP & Dòng Tiền (3 bảng — GĐ 4 · `ON DELETE RESTRICT`)",
        "whatWritten": "🧱 **3 Thực thể (Bảng) sinh ra (xếp dọc riêng ở Cột Phải sát `users`):** `orders` (Hóa đơn tiền thật) · `subscriptions` (Hợp đồng gói VIP đang hiệu lực) · `subscription_members` (Thành viên Gói Nhóm 399k).\n🔗 **4 Mối quan hệ cần nhớ:**\n1. `users` **`1 — N`** `orders` (**`ON DELETE RESTRICT`**): 1 sinh viên có thể mua nhiều hóa đơn qua các kỳ (`decimal(12,0)` chống sai số tiền VND).\n2. `users` **`1 — N`** `subscriptions` (**`ON DELETE RESTRICT`** qua `owner_user_id`): Khóa chủ sở hữu hợp đồng gói VIP.\n3. `orders` **`1 — 1`** `subscriptions` (**`ON DELETE RESTRICT`** · `order_id UNIQUE`): 1 hóa đơn trả tiền xong sinh đúng 1 gói VIP.\n4. `subscriptions` **`N — N`** `users` → **Tách bảng trung gian** `subscription_members` (Khóa chính kép `subscription_id + user_id` · `CASCADE`): 1 Gói Nhóm 399k có tối đa 4 bạn dùng chung (mua trước mời sau).",
        "summary": "Sổ cái tài chính `ACID` ở GĐ 4: đối soát `Webhook` `MoMo`/`VNPay`, tách bạch hóa đơn khỏi quyền VIP và hỗ trợ Gói Nhóm 4 sinh viên.",
        "flow": "`users` → `orders` (`RESTRICT`) → `subscriptions` (`1-1`, `order_id UNIQUE`, `RESTRICT`) → `subscription_members` (`N-N`, tối đa 4 bạn) · Xóa user chỉ được **Xóa mềm** `deactivated_at`!",
        "explain": "**Điểm nắm ý để tự giải thích (hay bị hỏi vặn nhất!):**\n• **Tại sao tách riêng `orders` và `subscriptions` (`1-1`)?** `orders` là tờ hóa đơn kế toán (`amount`, `transaction_id`), còn `subscriptions` là thẻ quyền VIP (`start_date`, `end_date`). Khóa `order_id UNIQUE` chặn luôn `Webhook` bắn đúp sinh 2 gói!\n• **Tại sao Cụm 5 dùng `ON DELETE RESTRICT`?** Dính đến tiền thật tuyệt đối CẤM xóa cứng tài khoản hay hóa đơn — bảo toàn 100% chứng từ kế toán!\n• **Tại sao có bảng `subscription_members`?** Vì Gói Nhóm là quan hệ `N-N` giữa `subscriptions` và `users` nên bắt buộc tách bảng trung gian có Khóa chính kép."
      },
      {
        "label": "Cụm 6 · Phòng Thi Thử RAG & Nhắc Ôn Ngắt Quãng (4 bảng — GĐ 3 · `SET NULL`)",
        "whatWritten": "🧱 **4 Thực thể (Bảng) sinh ra (nằm gọn dưới-giữa bản vẽ):** `exams` (Đề thi thử tổng hợp cả môn) · `exam_questions` (Ngân hàng 40–60 câu trong đề) · `exam_results` (Điểm chấm & chương yếu `weak_chapters_json`) · `question_responses` (Nhật ký trả lời đúng/sai & lịch nhắc ôn `next_review_at`).\n🔗 **4 Mối quan hệ cần nhớ:**\n1. `subjects` **`1 — N`** `exams` (`CASCADE`): 1 môn học sinh được nhiều đợt đề thi thử từ 10–15 buổi học (`Qdrant` `RAG`).\n2. `exams` **`1 — N`** `exam_questions` (`CASCADE`) & `recordings` **`1 — N`** `exam_questions` (**`SET NULL`** qua `source_recording_id` `>?`): Ghi dấu câu hỏi trích từ buổi nào.\n3. `exams` & `users` **`1 — N`** `exam_results` (`CASCADE`): 1 sinh viên có thể thi thử nhiều lần, lưu điểm `decimal(5,2)` & chương yếu.\n4. `question_responses` nối **`N — 1`** tới `users`, `recording_questions` (`>?`), `exam_questions` (`>?`), `exam_results` (`>?`): Gom chung mọi lượt làm bài để `Cron` mỗi sáng quét `next_review_at` nhắc ôn.",
        "summary": "Chức năng mở rộng GĐ 3: tổng hợp 10–15 buổi học thành đề thi thử `RAG`, chỉ điểm chương yếu và tự nhắc ôn lại câu hay sai lúc mỗi sáng (`Spaced Repetition`).",
        "flow": "`subjects` (`1`) → `exams` (`N`) → `exam_questions` (`N`, trỏ `recordings` bằng **`SET NULL`**) & `exam_results` (`N`) → dồn mọi lượt trả lời vào `question_responses` (`next_review_at`) → `Cron` mỗi sáng nhắc ôn!",
        "explain": "**Điểm nắm ý để tự giải thích:**\n• **Tại sao `exam_questions.source_recording_id` dùng `SET NULL`?** Để lỡ sinh viên xóa 1 buổi ghi âm cũ cho nhẹ dung lượng thì bộ đề thi thử đã tạo vẫn còn nguyên vẹn câu hỏi!\n• **Tại sao `question_responses` có 2 khóa ngoại đều cho phép `NULL` (`recording_question_id` & `exam_question_id`)?** Vì sinh viên có thể trả lời câu hỏi từ 1 trong 2 nguồn (ôn 1 buổi lẻ HOẶC thi thử cả môn) — cột `source_type` (`ENUM`) sẽ chỉ rõ dòng đó đến từ nguồn nào."
      },
      {
        "label": "Điểm Nóng Vật Lý: Kiểu Cột, 8 ENUM & Index Sống Còn (001_schema.sql)",
        "whatWritten": "• **Kiểu cột khóa chuẩn:** `uuid` (ID chống đoán) · `decimal(10,3)` (mốc mili-giây không sai số) · `decimal(12,0)` (VNĐ chính xác) · `jsonb` (Mindmap/Đáp án/Chương yếu) · `timestamptz` (`recorded_at` ≠ `created_at` ≠ `updated_at`).\n• **4 cột vận hành MVP của `recordings`:** `title`, `client_uuid` (UQ chống gửi đúp Offline), `error_message`, `updated_at` (cho Cron cứu kẹt `>15p`).\n• **Index sống còn:** PostgreSQL **KHÔNG tự tạo Index cho FK** → bắt buộc đánh Index FK + Index kép `(status, updated_at)` cứu kẹt & `(user_id, next_review_at)` nhắc ôn 8AM + 3 `UNIQUE` kép `(subject_id, term)`, `(subject_id, recording_number)`, `(recording_id, order_index)`.\n• **8 ENUM cố định:** 3 cái chạy ngay MVP (`recording_status`, `question_type`, `content_type`) · 5 cái khóa sẵn cho GĐ 3–4 (`question_source`, `plan_type`, `subscription_status`, `order_status`, `payment_gateway`).",
        "explain": "Gộp trọn toàn bộ chi tiết vật lý cốt lõi từ 2 tab cũ vào đúng 1 ô tra cứu — không phải lật qua lại 3 tab ERD trùng nhau!",
        "summary": "Nhớ đúng 4 thứ sát giờ code: kiểu cột chống sai số (`uuid`, `decimal`, `jsonb`), 8 ENUM khóa cứng, Index FK/kép chống quét bảng, và 4 cột vận hành của `recordings`.",
        "flow": "Viết chuẩn 1 file `database/001_schema.sql` (hoặc DBML trên `dbdiagram.io`) → Task 01 chạy 1 phát tạo trọn 19 bảng & 8 ENUM → MVP dùng 10 bảng Cụm 1–3, GĐ 2–4 mở thêm 9 bảng không đụng DB cũ."
      }
    ],
    "tradeoffs": [
      {
        "pick": "Thiết kế sẵn trọn 19 bảng (SQL-First qua DBML) ngay từ ngày đầu, MVP code trước 10 bảng Cụm 1–3",
        "skip": "Chỉ tạo 4–5 bảng tạm, tới GĐ 2–4 mới đập đi sửa lại khóa ngoại",
        "why": "Tạo sẵn 9 bảng GĐ 2–4 rỗng tốn **0MB RAM**, nhưng khóa chặt ranh giới 6 cụm ngay Task 01, tránh cảnh migration vỡ khóa ngoại về sau.",
        "cost": "Mất thêm 1–2 ngày đầu chốt kỹ toàn bộ 6 cụm trước khi code.",
        "whenSwitch": "Luôn chốt schema SQL-First chuẩn trước khi làm MVP chạy thật."
      },
      {
        "pick": "Tách `transcript_lines` thành từng câu con (`1-N`) thay vì gộp vào 1 ô chữ dài trong `ai_outputs`",
        "skip": "Lưu nguyên văn bản bài giảng 90 phút vào 1 cột `text` duy nhất",
        "why": "Tách từng dòng câu mới gắn được mốc `start_time_seconds / end_time_seconds` (mili-giây) để chạm chữ tua loa chuẩn và báo lỗi đúng từng dòng (`transcript_reports`).",
        "cost": "1 buổi 90p sinh ~300–600 dòng → phải đánh `UNIQUE INDEX(recording_id, order_index)` để đọc nhanh.",
        "whenSwitch": "Không bao giờ gộp — chạm chữ tua loa là tính năng cốt lõi."
      },
      {
        "pick": "Áp 3 luật xóa khác nhau theo tính chất dữ liệu (`CASCADE` · `SET NULL` · `RESTRICT`)",
        "skip": "Đặt mặc định `ON DELETE CASCADE` cho tất cả mọi bảng cho nhanh",
        "why": "Cụm 1–3 dữ liệu phụ thuộc xóa sạch (`CASCADE`); Slide & Câu thi giữ lại (`SET NULL`); Hóa đơn/VIP khóa cứng (`RESTRICT`) chống mất chứng từ kế toán.",
        "cost": "Xóa tài khoản bắt buộc làm Xóa mềm (`deactivated_at = NOW()`) và lọc `deactivated_at IS NULL` khi login.",
        "whenSwitch": "Chuẩn bắt buộc cho mọi app thu tiền thật — tuyệt đối không `CASCADE` lên bảng hóa đơn."
      },
      {
        "pick": "Dùng `UUID` cho mọi khóa chính + `client_uuid UNIQUE` trên `recordings`",
        "skip": "Dùng số nguyên tự tăng `SERIAL` (`1, 2, 3...`) và không có `client_uuid`",
        "why": "`UUID` 36 ký tự ngẫu nhiên chống mò ID (`/recordings/1,2,3`), còn `client_uuid UNIQUE` chặn gửi trùng khi App đồng bộ Offline.",
        "cost": "Nặng 16 byte (gấp 4 lần `int`) và chèn ngẫu nhiên tốn công sắp Index hơn một chút.",
        "whenSwitch": "Lên hàng trăm triệu dòng có thể đổi sang `UUIDv7` (tăng dần theo thời gian)."
      }
    ],
    "ifMissing": [
      "Quên `RESTRICT` ở Cụm 5 → xóa 1 tài khoản làm bay luôn hóa đơn doanh thu, lệch sổ đối soát ngân hàng.",
      "Không chia 6 cụm sở hữu theo module → sau này code Backend các module chọc SQL lẫn lộn vào bảng nhau, sửa 1 chỗ hỏng 5 chỗ.",
      "Không tách bảng theo 1NF–3NF → nhét danh sách từ khóa hoặc câu hỏi thành chuỗi text rời rạc, không lọc/thống kê/chấm điểm được."
    ],
    "qaDrills": [
      {
        "q": "Tại sao hệ thống cần tới 19 bảng chia 6 cụm? MVP bạn có phải code hết cả 19 bảng không?",
        "a": "19 bảng chia đúng 6 cụm nghiệp vụ rõ ranh giới (1. Định danh & Thiết bị · 2. Môn học & Từ điển · 3. Bài giảng AI Core · 4. Slide PDF · 5. Kế toán VIP · 6. Thi thử RAG & Nhắc ôn). Ở MVP mình chạy `001_schema.sql` tạo sẵn khung 19 bảng cho chuẩn từ đầu, nhưng chỉ code trên đúng 10 bảng Cụm 1–3 — 9 bảng Cụm 4–6 để sẵn cho GĐ 2–4."
      },
      {
        "q": "Giải thích vì sao `recordings` dùng `ON DELETE CASCADE`, `slide_pages.matched_segment_id` dùng `SET NULL`, còn `orders` lại bắt buộc dùng `RESTRICT`?",
        "a": "Xóa 1 môn học thì bài giảng của môn đó không còn ý nghĩa nên `CASCADE` dọn sạch luôn. Xóa bản chép lời thì file slide PDF vẫn còn nguyên giá trị nên chỉ `SET NULL` bỏ mối nối. Còn hóa đơn tiền bạc `orders` là chứng từ kế toán tuyệt đối không được xóa mất dấu nên phải `RESTRICT` và dùng xóa mềm `deactivated_at` ở bảng `users`!"
      },
      {
        "q": "Vì sao trong bảng `recordings` KHÔNG có cột `user_id` dù mỗi bài ghi âm rõ ràng thuộc về 1 sinh viên?",
        "a": "Đó là chuẩn hóa 3NF! Vì `recordings` đã có `subject_id`, mà bảng `subjects` đã trỏ sang `user_id` rồi → chỉ cần `JOIN subjects` là biết chủ bài (chống IDOR) mà không lưu lặp dữ liệu dễ gây lệch chủ sở hữu."
      }
    ],
    "masteryChecks": [
      "Nắm chắc nền tảng ERD (`PK/FK`, `1-1 / 1-N / N-N`, chuẩn hóa `1NF–3NF`, cú pháp DBML `> / - / >?`) và đọc trôi chảy **6 Cụm · 19 Bảng** (10 MVP + 9 GĐ 2–4).",
      "Giải thích được vì sao tách `ai_outputs` (`1-1`) khỏi `recordings`, tách `subscription_members` (`N-N`), và ý nghĩa 4 cột vận hành MVP (`title`, `client_uuid`, `error_message`, `updated_at`).",
      "Phân biệt 3 luật xóa (`CASCADE` Cụm 1–3 · `SET NULL` `slide_pages` & `exam_questions` · `RESTRICT` + Xóa mềm Cụm 5 kế toán).",
      "Giải thích được vì sao **PostgreSQL không tự đánh Index cho FK**, vai trò 2 Index kép `(status, updated_at)` & `(user_id, next_review_at)` và 3 ràng buộc `UNIQUE` kép.",
      "Kể đủ nhóm **8 ENUM cố định** (3 cái chạy ngay MVP + 5 cái khóa sẵn cho GĐ 3–4) và kiểu cột chống sai số (`uuid`, `decimal(10,3)`, `decimal(12,0)`, `jsonb`)."
    ],
    "tldrFlow": {
      "chain": "Bước 1: Nắm chắc 8 kiến thức nền (Bảng/PK/FK → 1-1/1-N/N-N → 3NF → CASCADE/SET NULL/RESTRICT → DBML) → Bước 2: Tư duy 19 bảng theo đúng 6 Cụm bản gốc dbdiagram.io (① Định danh & Thiết bị · ② Môn học & Từ điển · ③ Bài giảng AI Core · ④ Slide PDF · ⑤ Kế toán VIP · ⑥ Thi thử RAG & Nhắc ôn)",
      "takeaway": "Cách nắm ý để TỰ GIẢI THÍCH được cả 6 cụm ERD bằng lời của mình (không học vẹt): Với mỗi Cụm, chỉ cần nhớ đúng 3 ý neo — ① Chức năng này làm gì? → ② Đẻ ra những Thực thể (bảng) nào? → ③ Nối nhau kiểu 1-1 / 1-N / N-N & Luật xóa là gì + Tại sao?"
    },
    "shortTitle": "DB Toàn Cảnh (6 Cụm · 19 Bảng)",
    "diagramQuestion": "Lưu dữ liệu gì, liên hệ với nhau ra sao?",
    "diagramPurpose": "Chốt bảng, cột, kiểu dữ liệu, PK/FK và 3 luật xóa (CASCADE / SET NULL / RESTRICT) trước khi gõ SQL để dữ liệu không trùng rác, không bay mất hóa đơn tiền khi xóa user.",
    "layoutStandard": "**Bố cục:** Các bảng trung tâm (users, subjects, recordings) ở trục giữa, các bảng chi tiết tỏa ra 6 Cụm xung quanh sao cho hạn chế tối đa dây cắt chéo nhau. — **Cách vẽ:** Tên bảng tiếng Anh, số nhiều, snake_case; ghi rõ PK, FK, kiểu & ràng buộc; nối bằng chân chim (||, o|, |<, o<); FK luôn đặt ở phía 'nhiều'; N–N tách bảng trung gian."
  },
  {
    "step": 6,
    "pageId": "p03a_seq_up",
    "chain": {
      "fromTab": "Ghép 19 bảng ở **Tab 05 (ERD)** + 5 trạng thái ở **Tab 04 (State)** vào trục thời gian gọi API giữa FE, BE, Redis, GPU, DB & Đối tác.",
      "whyNeed": "Gộp cả 2 kịch bản API sống còn (Upload 202/AI & Auth JWT/Webhook) vào **1 trang Sequence duy nhất** chuẩn UML: nét liền Request, nét đứt Response, khung ALT Thành công/Lỗi, không bao giờ cho FE gọi thẳng DB.",
      "feedsTo": "Đặt toàn bộ 6 thành phần tham gia gọi nhau trên 2 phần Sequence này lên bức tranh **7A System Architecture (3 Vùng) + 7B AI Pipeline** ở **Tab 07**."
    },
    "stageId": "st3",
    "tabCode": "Tab 06",
    "title": "Sequence Diagram — Phần A (Upload 202 · opt Polling · AI) + Phần B (Auth & Webhook)",
    "oneLineGoal": "Nắm trọn trục thời gian gọi API trên 6 Lifeline (Đồng bộ ──▶ · Bất đồng bộ ──> · Trả về - -> · khung alt & opt): Phần A Upload 202/opt 10–15s/AI & Phần B Auth Argon2id (3c: 401) & Webhook MoMo.",
    "diagramType": "UML Sequence Diagram (6 cột Lifeline gồm Firebase FCM · Trục thời gian trên → dưới · 3 loại mũi tên: Đồng bộ ──▶ · Bất đồng bộ ──> · Trả về - -> · Khung alt & opt)",
    "howToRead": "Đọc **từ trên xuống dưới**: **Nét liền đầu đặc (`──▶`)** = gọi đồng bộ (`POST`, `SQL`, `BRPOP`); **Nét liền đầu hở (`──>`)** = đẩy bất đồng bộ (`LPUSH`, `FCM`); **Nét đứt (`- ->`)** = trả về (`202`, `200`, `401`, `400`). Chú ý khung **`opt [Đang mở Màn 04]`** hỏi trạng thái 10–15s và 3 khung **`alt`** rẽ nhánh Thành công / Lỗi!",
    "sqlTables": [
      "users",
      "user_devices",
      "subjects",
      "recordings",
      "transcript_lines",
      "ai_outputs",
      "recording_questions",
      "flagged_segments",
      "orders",
      "subscriptions",
      "subscription_members"
    ],
    "foundations": [
      {
        "term": "Đồng bộ (Synchronous) vs Bất đồng bộ (Asynchronous) & `HTTP 202 Accepted`",
        "plain": "Đồng bộ = đứng chờ làm xong mới về (VD: chờ AI 8 phút → đứt mạng). Bất đồng bộ = gửi đồ nhận số thứ tự (`HTTP 202` = 'Tôi đã nhận đơn, đang xếp hàng làm ngầm') rồi đi về luôn trong `<1s`!",
        "whyHere": "Cắt đôi Tab 06: Bước 1–5 là Pha nhận đơn `<1s`; Bước 6–9 là Pha xử lý ngầm trên GPU."
      },
      {
        "term": "Multipart Upload & Bearer JWT",
        "plain": "Multipart là chuẩn HTTP gửi kèm file nhị phân (`.m4a`) cùng dữ liệu chữ (`subject_id`) trong 1 request. `Bearer JWT` đặt trong Header `Authorization` để server biết chính xác ai đang gửi.",
        "whyHere": "Là Mũi tên `1.` ngay đầu Tab 06."
      },
      {
        "term": "`LPUSH` và `BRPOP` trong Redis Queue (Hàng đợi FIFO)",
        "plain": "FIFO = Vào trước ra trước (như xếp hàng mua trà sữa). FastAPI dùng `LPUSH` nhét vé vào đầu hàng; GPU Worker dùng `BRPOP` (Blocking Right Pop) đứng chờ êm không tốn CPU — có vé phát là rút đuôi hàng ra làm ngay!",
        "whyHere": "Là Mũi tên `3.` và Mũi tên `6.` nối FastAPI với GPU Worker."
      },
      {
        "term": "ACID Transaction (`COMMIT` vs `ROLLBACK`)",
        "plain": "Cơ chế 'được ăn cả, ngã về không' của PostgreSQL: ghi cả 4 bảng kết quả AI trong 1 bọc. Thành công cả 4 mới `COMMIT` (chốt lưu); lỗi 1 bảng thì `ROLLBACK` (hủy sạch về trạng thái cũ, không để bài dở dang).",
        "whyHere": "Là Mũi tên `8a.` (ACID Commit) và `8b.` (ROLLBACK sạch + xả CUDA)."
      },
      {
        "term": "Presigned URL (hạn 60 phút) & HTTP Range (Tua loa tức thì)",
        "plain": "Kho MinIO khóa kín không mở công khai. Khi chính chủ xem bài, Backend ký 1 link tạm sống 60 phút (Presigned URL). Khi sinh viên chạm vào chữ phút 45, App gửi yêu cầu `HTTP Range: bytes=...` tải đúng vài trăm KB âm thanh quanh phút 45 phát ngay lập tức!",
        "whyHere": "Là Mũi tên `11.` và `12.` ở cuối Tab 06 — bí quyết để chạm chữ tua loa không cần đợi tải hết file 90 phút."
      },
      {
        "term": "Đánh số **buổi MAX+1** (`recording_number`) & JSON trả về `{recording_id}`",
        "plain": "Khi sinh viên nộp bài vào môn Giải Tích đã có Buổi 1, 2, 3, Backend tự tính `MAX(recording_number) + 1 = 4` (khóa bởi `UNIQUE(subject_id, recording_number)` để chống 2 request nộp cùng lúc trùng số buổi), rồi trả ngay `HTTP 202` kèm `{recording_id}` để App theo dõi trạng thái bài đó.",
        "whyHere": "Xuất hiện ngay ở Mũi tên `2.` và `5.` trên Tab 06."
      },
      {
        "term": "Argon2id vs MD5 / SHA-256",
        "plain": "MD5/SHA-256 tính quá nhanh nên hacker dùng GPU thử hàng tỷ mật khẩu/giây. `Argon2id` cố tình ép tốn cả CPU lẫn RAM (Memory-hard) — là thuật toán băm mật khẩu mạnh nhất hiện nay.",
        "whyHere": "Dùng ở Mũi tên `2.` (đối chiếu mật khẩu) và bảng `users.password_hash`."
      },
      {
        "term": "JWT (`Access Token` + `Refresh Token` lưu Redis TTL) & `SecureStore`",
        "plain": "**JWT** gồm 3 phần `Header.Payload.Signature` (ký bằng `SECRET` kín trên Server để chống sửa giả). **Luồng:** `Đăng nhập đúng Argon2id → FastAPI cấp Access JWT (15–30p) + lưu Refresh Token vào Redis có TTL → App cất vào két cứng SecureStore → mọi API sau kẹp Authorization: Bearer <JWT> → Logout gọi DEL trên Redis hủy phiên ngay`.",
        "whyHere": "Dùng ở Mũi tên `3.` và `4.` — khóa bảo vệ toàn bộ API về sau."
      },
      {
        "term": "Deeplink · IPN Webhook · Chữ ký `HMAC-SHA256` & `WHERE status='pending'` [GĐ 4]",
        "plain": "**Deeplink** là đường link đặc biệt giúp bấm nút trên App Ghi Âm sẽ nhảy thẳng sang mở App MoMo/VNPay đã điền sẵn số tiền (App mình không bao giờ chạm thẻ ngân hàng hay mã PIN!). **IPN** (Instant Payment Notification) Webhook là máy chủ MoMo TỰ GỌI NGẦM sang máy chủ bạn báo khách đã trả tiền. **`HMAC-SHA256`** là chữ ký băm kèm khóa bí mật chỉ bạn & MoMo biết để chống hacker gửi gói tin giả. **`WHERE status='pending'`** chặn bắn đúp Webhook 2 lần.",
        "whyHere": "Là linh hồn của Mũi tên `8–9` (Deeplink) và Khung ALT Mũi tên `10 → 12a / 11b` ở Phần B."
      }
    ],
    "elements": [
      {
        "label": "Phần A · Bước 1 → 5: Pha Tiếp Nhận Nhanh (< 1 giây · HTTP 202) & Khung `opt` (`5b/5c` · 10–15s)",
        "whatWritten": "• **1 (`──▶` Đồng bộ):** `App → FastAPI`: `POST /api/v1/recordings/upload` (`JWT + .m4a ≤100MB + subject_id + client_uuid`).\n• **2 (`──▶` Đồng bộ):** `FastAPI → Postgres & MinIO`: Kiểm chủ môn → PUT file vào MinIO + `INSERT recordings (status='uploading')`.\n• **3 (`──>` Bất đồng bộ):** `FastAPI → Redis Queue`: `LPUSH` phiếu việc JSON (`recording_id, audio_url, subject_id`).\n• **4 (`──▶` Đồng bộ):** `FastAPI → Postgres`: `UPDATE recordings SET status='queued'`.\n• **5 (`- ->` Trả về):** `FastAPI ⇢ App`: `HTTP 202 Accepted {recording_id}` (`<1s` giải phóng điện thoại).\n• **Khung `opt [Sinh viên đang mở trực tiếp Màn 04 chờ]`:** **`5b`** (`──▶` Mỗi `10–15s`): `GET /api/v1/subjects/{id}/recordings` → **`5c`** (`- ->`): Trả danh sách & `status` mới nhất (dự phòng máy Android chặn Push FCM!).",
        "explain": "Thứ tự sống còn: **PUT MinIO + INSERT DB (bước 2) xong rồi mới LPUSH Redis (bước 3)** để chống Race Condition! Còn khung `opt 5b/5c` chỉ chạy khi sinh viên mở trực tiếp Màn 04.",
        "summary": "Nhận bài dưới 1 giây (`1→5`) trả `HTTP 202`, kết hợp khung `opt 5b/5c` hỏi nhẹ mỗi `10–15s` khi đang mở Màn 04 chờ.",
        "flow": "(1) POST `/upload` → (2) PUT MinIO + INSERT `uploading` → (3) `──>` `LPUSH` Redis → (4) UPDATE `queued` → (5) `- ->` `HTTP 202 <1s` · [`opt` Màn 04: `5b/5c` GET status mỗi `10–15s`]."
      },
      {
        "label": "Phần A · Bước 6 → 7 & Khung `alt` (`8a/9a` Thành Công vs `8b/9b` Lỗi · Checkpoint 24h)",
        "whatWritten": "• **6 (`──▶` Đồng bộ):** `PC GPU Worker → Redis Queue`: `BRPOP` kéo 1 phiếu việc (chỉ kéo khi PC GPU đang rảnh — tuyệt đối không để Queue tự đẩy!).\n• **7 (`──▶` Đồng bộ):** `Worker → Postgres & MinIO`: `UPDATE status='processing', updated_at=now()` + tải `.m4a` về `/tmp` → Chạy 4 Trạm AI (**lưu Checkpoint Redis 24h sau Trạm 3**).\n• **Khung `alt [4 Trạm AI thành công & JSON đạt Pydantic]`:**\n  - **`8a` (`──▶`):** `1 ACID Transaction`: COMMIT đủ 4 bảng kết quả AI + `UPDATE status='done'`.\n  - **`9a` (`──>` Bất đồng bộ):** `Worker → Firebase FCM → App`: Bắn Push FCM hoàn tất đánh thức App mở 4 Tab!\n• **`[else: Tràn VRAM / Lỗi model hoặc mạng LLM → finally vẫn xóa sạch /tmp]`:**\n  - **`8b` (`──▶`):** `ROLLBACK` sạch + `UPDATE status='failed', error_message='[TRẠM_X]...'`.\n  - **`9b` (`──>` Bất đồng bộ):** Bắn FCM báo lỗi → bấm `[↻ Thử lại]` (**nạp nhanh từ Checkpoint Trạm 3**).",
        "explain": "Chú ý chuẩn UML trên Draw.io: **`BRPOP` (bước 6)** là nét liền đầu đặc (Worker chủ động kéo), còn **`LPUSH` (bước 3)** và **`Push FCM` (bước 9a/9b)** là nét liền đầu hở (`──>` bất đồng bộ)!",
        "summary": "Worker kéo `BRPOP`, chạy 4 Trạm có Checkpoint 24h, rồi rẽ nhánh `alt`: COMMIT 4 bảng + Push FCM (`8a/9a`) hoặc ROLLBACK + `failed` + Push báo Thử lại (`8b/9b`).",
        "flow": "(6) `BRPOP` → (7) `processing` + 4 Trạm (Checkpoint 24h) → `alt` [`8a` ACID `done` + `9a ──>` FCM | `8b` ROLLBACK `failed` + `9b ──>` FCM retry Checkpoint]."
      },
      {
        "label": "Phần A · Bước 10 → 12: Mở Xem 4 Tab & Nghe Tua Loa (`Presigned URL 60p + HTTP Range 206`)",
        "whatWritten": "• **10 (`──▶`):** `App → FastAPI`: `GET /api/v1/recordings/{id}` (kèm thẻ Bearer JWT chính chủ).\n• **11 (`──▶`):** `FastAPI → Postgres & MinIO`: Đọc 4 bảng AI + ký `Presigned GET URL` (MinIO sống 60 phút).\n• **12 (`- ->` Trả về):** `FastAPI ⇢ App`: Trả JSON 4 Tab + `Presigned URL` (chạm chữ tua giây thẳng MinIO bằng **`HTTP Range 206`**).",
        "explain": "Chính chủ tải JSON chữ cực nhẹ qua FastAPI, còn audio nặng đọc thẳng từ MinIO qua Presigned URL để FastAPI không bị nghẽn băng thông.",
        "summary": "Mở bài trả JSON 4 Tab + `Presigned GET URL (60p)` để chạm dòng chữ nào loa tua đúng giây đó bằng `HTTP Range 206`.",
        "flow": "(10) GET `/recordings/{id}` + JWT → (11) Đọc 4 bảng + Ký Presigned URL 60p → (12) `- ->` Trả JSON 4 Tab + link tua thẳng `HTTP Range 206`!"
      },
      {
        "label": "Phần B1 [MVP · Task 02] · Đăng Nhập Argon2id, Khung `alt` (`3a/3b` vs `3c: 401`) & `/devices`",
        "whatWritten": "• **1–2 (`──▶`):** `POST /api/v1/auth/login` → Chuẩn hóa `email.lower().strip()` → `SELECT users` & kiểm **`Argon2id`**.\n• **Khung `alt [Mật khẩu khớp Argon2id & tài khoản hoạt động]`:**\n  - **`3a` (`──▶`):** Lưu `Refresh Token` kèm `TTL` trên **Redis Cache** (để Logout thu hồi ngay).\n  - **`3b` (`- ->`):** `HTTP 200 OK`: `Access JWT (15–30p)` + `Refresh Token` (cất vào `SecureStore`).\n• **`[else: Sai email hoặc sai mật khẩu — chống dò tài khoản]`:**\n  - **`3c` (`- ->`):** `HTTP 401 Unauthorized` (`'Sai email hoặc mật khẩu'`).\n• **4–5 (`──▶`):** `POST /api/v1/devices (push_token)` → `INSERT user_devices ON CONFLICT (push_token) DO UPDATE` (chống trùng máy).",
        "explain": "Khớp từng số bước trên Draw.io Page 06 Phần B: `3a` ghi Redis, `3b` trả `200 OK`, `3c` trả `401 Unauthorized`.",
        "summary": "Chuẩn hóa email → đối chiếu `Argon2id` → `alt` [`3a/3b` Redis TTL + `200 OK` | `3c` `401` chống dò email] → Upsert `FCM Token` lũy đẳng.",
        "flow": "(1–2) Login + `Argon2id` → `alt` [`3a` Redis Refresh + `3b` `200 OK` | `3c` `401`] → (4–5) `POST /devices` (`ON CONFLICT DO UPDATE`)."
      },
      {
        "label": "Phần B2 [GĐ 4 · Nét Đứt] · Tạo Đơn 149k & Đối Soát Webhook MoMo/VNPay (`SOLID POST` + `alt` HMAC)",
        "whatWritten": "• **6–9 (Tạo đơn):** `POST /api/v1/payments/create-order` → lấy giá chuẩn **149.000đ tại Server** → `INSERT orders (status='pending')` → khởi tạo phiên thanh toán HTTPS → trả `pay_url` mở Deeplink ví MoMo (App không chạm thẻ/PIN).\n• **10 (`──▶` Nét liền đầu đặc):** MoMo gọi Server-to-Server `POST /api/v1/payments/webhook` (kèm chữ ký `HMAC-SHA256`).\n• **Khung `alt [Khớp chữ ký HMAC-SHA256 & khớp đúng 149.000đ]`:**\n  - **`11a` (`──▶`):** `1 ACID Tx`: `UPDATE orders SET status='paid' WHERE status='pending'` + `INSERT subscriptions`.\n  - **`12a` (`- ->`):** Trả `HTTP 200 OK` để cổng ví ngừng bắn lặp (`WHERE status='pending'` khóa lũy đẳng).\n  - **`13a` (`──>` Bất đồng bộ):** Bắn **Firebase FCM** mở khóa ngay Thi thử RAG & Làn ưu tiên VIP!\n• **`[else: Sai chữ ký HMAC hoặc sai số tiền]`:** **`11b` (`- ->`)** từ chối ngay **`HTTP 400 Bad Request`** + ghi cảnh báo bảo mật.",
        "explain": "Mũi tên `10.` là yêu cầu chủ động từ MoMo gọi vào Server nên bắt buộc vẽ **nét liền đầu đặc**, còn `13a` bắn chuông FCM là **nét liền đầu hở** bất đồng bộ.",
        "summary": "Giá 149k lấy tại Server → tạo đơn `pending` → MoMo gọi `──▶ POST /webhook` → `alt` [`11a–13a` HMAC đúng + ACID + `200` + FCM | `11b` `400`].",
        "flow": "(6–9) `/create-order` (`pending`) → Deeplink MoMo → (10) `──▶ POST /webhook` → `alt` [`11a` ACID `paid` + `12a` `200` + `13a ──>` FCM | `11b` `400`]."
      }
    ],
    "tradeoffs": [
      {
        "pick": "Trả `HTTP 202 Accepted` (< 1s) + `Redis` `LPUSH`/`BRPOP` + Chuông `Firebase FCM`",
        "skip": "Giữ kết nối HTTP chờ AI 8 phút (đồng bộ) hoặc cho App hỏi liên tục mỗi 2 giây (`Polling`)",
        "why": "4G & Nginx tự cắt kết nối sau 60s (`504 Timeout`), còn App hỏi lặp liên tục đốt pin & spam VPS → tách Queue trả `202 <1s` + báo `Push FCM` là chuẩn nhất.",
        "cost": "Phải dựng thêm 3 thứ: Redis Queue, 5 trạng thái DB và cơ chế bắn thông báo FCM.",
        "whenSwitch": "Chỉ gọi đồng bộ (`HTTP 200` chờ ngay) cho tác vụ dưới `1–2s` (Login, Xem danh sách)."
      },
      {
        "pick": "Upload file `.m4a` (`~15MB`, `≤100MB`) bằng `Multipart POST /recordings/upload` qua Nginx `:443` → FastAPI stream vào MinIO nội bộ; kết hợp `Push FCM` + `opt Polling 10–15s` khi mở Màn 04",
        "skip": "Mở cổng MinIO ra Internet để App `Presigned PUT` trực tiếp ở MVP, hoặc chỉ phụ thuộc 100% vào Push FCM",
        "why": "File ghi âm nén `.m4a` 90p chỉ nặng `12–16MB` nên tải qua Nginx mất vài giây mà giữ được **MinIO khóa kín 100% trong mạng nội bộ Docker** (không phải mở domain/CORS MinIO + viết 3 API xin link/PUT/complete); còn `opt Polling 10–15s` cứu ngay các máy Android chặn thông báo FCM!",
        "cost": "Băng thông upload đi qua Nginx/FastAPI trên VPS.",
        "whenSwitch": "Khi mở rộng cho phép tải video bài giảng nặng `>200MB` hoặc chuyển kho lưu trữ lên **Cloudflare R2 / AWS S3** đám mây thì nâng cấp chiều tải lên sang `Presigned PUT URL`."
      },
      {
        "pick": "Cấp `Presigned URL` (hạn 60p) cho App tải & tua loa trực tiếp từ `MinIO` (`HTTP Range`)",
        "skip": "Mở công khai (Public) kho MinIO hoặc bắt FastAPI đọc file rồi chuyền tay về App",
        "why": "Không mở Public lộ bài riêng tư, không bắt FastAPI tải hộ làm nghẽn băng thông — chính chủ cầm link tạm 60p tải & tua loa (`HTTP 206`) thẳng từ MinIO.",
        "cost": "Nghe liên tục quá 60 phút link hết hạn → App tự gọi lại `GET /recordings/{id}` lấy link mới.",
        "whenSwitch": "Vượt hàng chục nghìn người nghe cùng lúc → đặt Cloudflare R2 + Signed URL phía trước."
      },
      {
        "pick": "Băm mật khẩu `Argon2id` + `Access JWT` ngắn hạn + `Refresh Token` lưu `Redis` (`TTL`)",
        "skip": "Băm bằng `SHA-256`/`MD5` + cấp 1 `JWT` sống 1 năm không lưu phiên",
        "why": "`Argon2id` tốn cả CPU + RAM chống dò mật khẩu bằng GPU; `Refresh Token` lưu Redis TTL giúp bấm Đăng xuất là hủy phiên tức thì không cần bảng SQL thứ 20.",
        "cost": "Login cố tình tốn ~50–150ms CPU (an toàn), và App phải viết bước tự xin lại Access JWT khi hết 15–30p.",
        "whenSwitch": "Không bao giờ hạ về SHA-256/MD5 — Argon2id là chuẩn bảo mật lâu dài."
      },
      {
        "pick": "Giá tiền tra cứng trên Server + Chỉ mở VIP qua `Webhook` đối tác có chữ ký `HMAC-SHA256`",
        "skip": "Tin số tiền App gửi lên & để App tự gọi API mở VIP ngay sau khi khách bấm 'Tôi đã chuyển khoản'",
        "why": "Dữ liệu từ điện thoại có thể bị sửa giả (đổi 149k thành 1k) → chỉ tin Webhook Server-to-Server có chữ ký `HMAC-SHA256` khớp với `MOMO_SECRET` & đúng `amount`!",
        "cost": "Phải mở 1 endpoint Webhook HTTPS công khai (khi test ở local cần tunnel như ngrok/Cloudflare Tunnel).",
        "whenSwitch": "Bắt buộc 100% cho mọi hệ thống thanh toán thật — không thỏa hiệp."
      }
    ],
    "ifMissing": [
      "Đẩy `LPUSH` vào Redis TRƯỚC khi PUT file lên MinIO → dính Race Condition, Worker tải file báo `404 Not Found`.",
      "Bắn Push FCM TRƯỚC khi `COMMIT` DB → sinh viên bấm thông báo vào mở thấy bài rỗng.",
      "Không ghi 4 bảng bằng 1 ACID Transaction → lỗi ở bảng câu hỏi làm bài chỉ có tóm tắt mà không có câu hỏi."
    ],
    "qaDrills": [
      {
        "q": "Nhìn mũi tên 2 và 3 trên Tab 06: Nếu mình đẩy vé vào Redis (bước 3) trước rồi mới upload file lên MinIO (bước 2) thì chuyện gì xảy ra?",
        "a": "Sẽ dính Race Condition! Vì GPU Worker đang chờ `BRPOP` sẽ bốc vé ngay trong vài mili-giây trong khi file âm thanh chưa upload xong lên MinIO → Worker tải file bị lỗi `404` hoặc file cụt!"
      },
      {
        "q": "Tại sao sinh viên bấm vào dòng chữ ở phút thứ 70 là loa phát ngay lập tức mà không phải chờ tải hết file 90 phút?",
        "a": "Vì FastAPI cấp cho App một `Presigned URL` (hạn 60 phút) trỏ thẳng vào MinIO hỗ trợ chuẩn `HTTP Range` — App chỉ yêu cầu tải đúng dải byte quanh phút thứ 70 để phát luôn."
      },
      {
        "q": "Nếu Trạm 4 AI trả JSON lỗi giữa chừng (nhánh `8b`), hệ thống làm đúng 3 việc gì?",
        "a": "(1) `ROLLBACK` sạch Database để không lưu dữ liệu dở; (2) xả bộ nhớ CUDA và cập nhật `status = 'failed'`; (3) bắn Push FCM báo sinh viên bấm nút **[Thử lại]**."
      }
    ],
    "masteryChecks": [
      "Đọc trôi chảy **6 cột Lifeline của Phần A (Upload 202 · `opt` Polling · AI)**: thứ tự bắt buộc **PUT MinIO + INSERT DB (2) trước → `LPUSH` Redis (3) sau**, trả `HTTP 202 <1s` (5), và khung **`opt` (`5b/5c`)** tự hỏi `10–15s` khi mở Màn 04.",
      "Giải thích khung **`alt` Phần A** (`8a/9a` ACID 4 bảng `done` + FCM vs `8b/9b` ROLLBACK + `failed` + FCM retry từ **Checkpoint 24h**) và tua loa **`Presigned URL 60p + HTTP Range 206`** (10–12).",
      "Đọc trôi chảy **Phần B1 (Auth MVP · Task 02)**: `email.lower().strip()`, **`Argon2id`**, khung `alt` (**`3a` Redis Refresh TTL + `3b` 200 OK** vs **`3c` HTTP 401** chống dò email) và `ON CONFLICT DO UPDATE` cho `/devices`.",
      "Giải thích khung **`alt` Phần B2 (Webhook GĐ 4)**: giá 149k lấy tại Server, `10. POST /webhook` là nét liền đồng bộ, và **`HMAC-SHA256` + `WHERE status='pending'` ACID** (`11a–13a` vs `11b: 400`).",
      "Phân biệt chuẩn **3 loại mũi tên UML Sequence**: **Đồng bộ (`──▶` nét liền đầu đặc: `POST`, `SQL`, `BRPOP`)**, **Bất đồng bộ (`──>` nét liền đầu hở: `LPUSH`, `Push FCM`)**, **Trả về (`- ->` nét đứt: `202`, `200`, `401`, `400`)** và cấm FE gọi thẳng DB!"
    ],
    "tldrFlow": {
      "chain": "[PHẦN A · 6 Lifeline] (1–5) Upload → MinIO/DB → ──> LPUSH → HTTP 202 <1s · [opt Màn 04: 5b/5c GET 10–15s] · (6–7) Worker ──▶ BRPOP → 4 Trạm AI (Checkpoint 24h) → alt [8a/9a ACID done + ──> FCM | 8b/9b ROLLBACK failed + ──> FCM] · (10–12) GET 4 Tab + Presigned URL 60p ═══ [PHẦN B · 6 Lifeline] (1–5) Login Argon2id → alt [3a/3b Redis+200 | 3c 401] → Upsert /devices · (6–13 GĐ 4) Create-order 149k → MoMo ──▶ POST /webhook → alt [11a–13a HMAC+ACID+200+FCM | 11b 400]",
      "takeaway": "Tóm lại Tab 06 ghép đủ 6 cột Lifeline (kể cả `Firebase FCM`) với 3 chuẩn mũi tên UML (`──▶` đồng bộ · `──>` bất đồng bộ · `- ->` trả về) cùng khung `opt` và 3 khung `alt` rẽ nhánh thành công/lỗi!"
    },
    "diagramQuestion": "Các thành phần gọi nhau theo thứ tự nào?",
    "diagramPurpose": "Khóa thứ tự trước–sau theo trục thời gian giữa App – Backend – DB/MinIO – Queue – Worker – Đối tác ngoài (chống lỗi đẩy Queue trước khi cất xong file!) và chốt hợp đồng API.",
    "layoutStandard": "**Bố cục:** Các thành phần xếp ngang trên đỉnh theo thứ tự gọi, mỗi khối thả đường đời nét đứt dọc xuống; thời gian chảy tuyệt đối từ Trên xuống Dưới. — **Cách vẽ:** Gọi đồng bộ: nét liền đầu đặc (──▶). Bất đồng bộ: nét liền đầu hở (──>). Trả về: nét đứt (- ->). Dùng khung alt (rẽ nhánh lỗi) và opt/loop (tùy chọn/hỏi lặp)."
  },
  {
    "step": 7,
    "pageId": "p01_arch",
    "chain": {
      "fromTab": "Tổng hợp trọn bộ Màn hình (**Tab 02**), 4 Luồng Logic (**Tab 03**), 5 Trạng thái (**Tab 04**), 19 Bảng ERD (**Tab 05**) và 2 Luồng API Sequence (**Tab 06**).",
      "whyNeed": "Đặt toàn bộ hệ thống lên **7A System Architecture (3 Vùng môi trường · 3 Hình trụ lưu trữ · Ống Queue Redis · Mũi tên giao thức thật)**, tách riêng **7B AI Pipeline (6 ô ngang + Checkpoint 24h)** và **Dải Hạ Tầng 2 Máy** ở đáy.",
      "feedsTo": "Cầm trọn bộ **7 Tab (01 → 07)** mở `/home/khang/APP-GHI-AM` bắt tay thi công **12 Task MVP** (`Task 01 → Task 12`) theo đúng `AGENTS.md`!"
    },
    "stageId": "st3",
    "tabCode": "Tab 07",
    "title": "System Architecture (7A) + AI Pipeline (7B) — 3 Vùng Mạng & 4 Trạm AI 8GB",
    "oneLineGoal": "Nắm trọn bản đồ hạ tầng 7A (3 vùng mạng, cổng :443 duy nhất, hình trụ Postgres/MinIO, WireGuard VPN) và dây chuyền 7B (4 Trạm AI trên 8GB VRAM kèm giới hạn & Checkpoint Redis 24h).",
    "diagramType": "7A. System Architecture (Khung nét đứt môi trường · Service chữ nhật · DB/Storage hình trụ · Queue ống) + 7B. AI Pipeline (Input → Model [Giới hạn] → Output → Checkpoint)",
    "howToRead": "Đọc theo **3 tầng từ trên xuống**: ① **7A · System Architecture** đọc từ Trái → Phải qua 3 vùng mạng nét đứt (`Vùng 1 Public & Nginx :443 → Vùng 2 VPS Docker & PC GPU VPN → Vùng 3 3 Hình trụ kín & Đối tác ngoài`), chú ý mũi tên thẳng **`HTTPS Range 206`** từ App tới MinIO; ② **7B · AI Pipeline** đọc ngang 6 ô (`Input → Trạm 1..4 → Output`) + thanh chịu lỗi Checkpoint 24h; ③ **Dải Hạ Tầng 2 Máy** ở đáy.",
    "sqlTables": [
      "users",
      "subjects",
      "recordings",
      "ai_outputs"
    ],
    "foundations": [
      {
        "term": "Ký Hiệu Chuẩn Kiến Trúc (7A): Chữ Nhật · Hình Trụ (`Cylinder`) · Ống Queue · Khung Nét Đứt",
        "plain": "• **Khung nét đứt:** Ranh giới vùng mạng bảo mật (`Public Internet` vs `Mạng kín Docker/VPN`) và khối mở rộng `GĐ 2–4`.\n• **Hình chữ nhật:** Service / Client (`App Mobile`, `Nginx`, `FastAPI`, `PC GPU Worker`).\n• **Hình trụ (`Cylinder`):** Kho lưu trữ bền (`MinIO :9000`, `PostgreSQL 16 :5432`, `Qdrant :6333 [GĐ 3]`).\n• **Ống Queue:** Hàng đợi `Redis 7 AOF (:6379)`.",
        "whyHere": "Giúp nhìn 3 giây trên 7A phân biệt ngay đâu là Service chạy logic, đâu là Kho dữ liệu bền và đâu là Hàng đợi."
      },
      {
        "term": "Cổng Biên Duy Nhất `Nginx Reverse Proxy (:443)` & Tách 2 Luồng Nóng vs Tĩnh",
        "plain": "**Nginx (`:443`)** mở khóa TLS/SSL (`Let's Encrypt`), Rate Limit chống spam (`429`) và chặn upload `>100MB (413)` trước khi bơm HTTP nội bộ vào `FastAPI :8000`. Còn **luồng phát loa tĩnh nặng** đi theo mũi tên nét đứt thẳng **`HTTPS Range 206 (Presigned URL 60p)`** từ App vào `MinIO`, không đi qua FastAPI!",
        "whyHere": "Nằm ở **Vùng 1** trên 7A — vừa bảo vệ VPS vừa không làm nghẽn băng thông Backend khi tua loa."
      },
      {
        "term": "Modular Monolith (`FastAPI :8000` · 4 module × 3 tầng) + `Cron VPS` (`ghiam_scheduler`)",
        "plain": "Mọi API nhanh (`<1s`) gom vào 1 container `FastAPI + Uvicorn (:8000)` chia 4 module độc lập (`auth · subjects · recordings · system`) theo 3 tầng `router → service → repository` + `asyncpg` + `GET /api/v1/health`. Đi cùng là `ghiam_scheduler` chạy 24/7 trên VPS để quét 5p cứu bài kẹt `>15p` và dọn rác Free `>30d`.",
        "whyHere": "Là trái tim của **Vùng 2** trên 7A — gọn 1 container cho lưu lượng `<5 QPS` nhưng sạch ranh giới như Microservices."
      },
      {
        "term": "Hàng Đợi `Redis 7 AOF (:6379)` & Đường Hầm `WireGuard VPN` 1 Chiều (`UDP :51820`)",
        "plain": "`Redis 7 AOF` giữ hàng đợi phiếu việc (`LPUSH`/`BRPOP`), `Refresh Token TTL` và **Checkpoint Trạm 3 (24h)**. Vì mạng gia đình bị nhà mạng chặn `CGNAT`, **PC GPU RTX 8GB ở nhà chủ động mở đường hầm WireGuard VPN 1 chiều lên VPS** — vừa vượt CGNAT vừa **0 mở port modem nhà**, 0đ tiền thuê GPU Cloud!",
        "whyHere": "Là cầu nối giữa VPS 24/7 với PC GPU tại nhà trong **Vùng 2** và **Dải Hạ Tầng 2 Máy**."
      },
      {
        "term": "Tách 3 Kho Dữ Liệu Hình Trụ (`PostgreSQL 16` · `MinIO S3` · `Qdrant [GĐ 3]`)",
        "plain": "`PostgreSQL 16 (:5432)` giữ 19 bảng quan hệ chuẩn ACID; `MinIO (:9000)` giữ file `.m4a`/PDF nặng phát tua loa Range 206; **`Qdrant Vector (:6333 · GĐ 3)`** tách thành hình trụ nét đứt riêng cho kho tọa độ Cosine thi thử RAG.",
        "whyHere": "Là 3 hình trụ đặt gọn trong **Vùng 3** trên 7A — mỗi loại dữ liệu vào đúng kho chuyên dụng."
      },
      {
        "term": "AI Pipeline (7B) Tách Riêng: Input → 4 Trạm [Giới Hạn] → Output + Checkpoint Redis 24h",
        "plain": "Tách riêng dải **7B** bên dưới 7A để zoom vào bụng PC GPU 8GB VRAM: ghi rõ từng trạm **Input · Model [Giới hạn file ≤100MB, VRAM 2GB→0GB / 5.7GB, khúc ≤15p] · Output · Checkpoint Redis 24h sau Trạm 3** và cơ chế chịu lỗi (`ROLLBACK` + `[TRẠM_X]` + `finally /tmp`).",
        "whyHere": "Giải quyết triệt để lỗi vẽ kiến trúc hay quên giới hạn token/VRAM và không lưu kết quả trung gian."
      }
    ],
    "elements": [
      {
        "label": "7A · Vùng 1: Public Internet & Cổng Biên (`App Mobile` · `Web SPA [GĐ 2]` · `Tường lửa :443` · `Nginx`)",
        "whatWritten": "• **`App Mobile [React Native / Expo TS]`:** Thu âm nền 90p (`Foreground Service`, `.m4a ~15MB`), đệm SQLite Offline khi rớt 4G, chạm chữ tua loa.\n• **`Web SPA Xem Link Share [GĐ 2 · nét đứt]`:** Bạn cùng lớp mở trên trình duyệt không cần login, chỉ nhận JSON 4 Tab (`Zero Raw Audio`).\n• **`🧱 Tường lửa VPS (Mở :443)` → `Nginx Reverse Proxy [Nginx 1.27 · :443]`:** Giải mã TLS/SSL (`Let's Encrypt`), Rate Limit chống spam & chặn upload `>100MB (413)` → chuyển tiếp `HTTP nội bộ :8000` vào FastAPI.\n• **Tách 2 luồng chuẩn kiến trúc:** Dữ liệu nóng đi `HTTPS :443 (REST + Multipart)` qua Nginx; còn **luồng tua loa tĩnh** đi theo đường nét đứt thẳng **`HTTPS Range 206 (Presigned URL tua loa)`** từ App tới `MinIO`!",
        "explain": "Khóa duy nhất cổng `:443` ra Internet, đồng thời tách rõ luồng dữ liệu nóng (API) với luồng phát audio tĩnh nặng (`Range 206`).",
        "summary": "Vùng 1 gồm 2 Client (`App Mobile` MVP · `Web SPA` GĐ 2) và cổng bảo vệ duy nhất `Nginx :443`, kèm luồng tua loa thẳng `HTTPS Range 206` tới MinIO.",
        "flow": "`App Mobile` / `Web SPA` ── `HTTPS :443` ──▶ `Nginx :443` ── `HTTP nội bộ :8000` ──▶ `FastAPI` · Song song: `App Mobile` ╌ `HTTPS Range 206` ╌▶ `MinIO`!"
      },
      {
        "label": "7A · Vùng 2: Mạng Kín VPS Docker & PC GPU (`FastAPI + Cron` · Ống `Redis 7` · `PC GPU Worker VPN`)",
        "whatWritten": "• **`FastAPI Backend + Cron VPS [Python · :8000]`:** Modular Monolith 4 module (`auth · subjects · recordings · system`), xác thực `Argon2id/JWT`, nhận upload trả `HTTP 202 (<1s)`, ký Presigned URL; kèm `ghiam_scheduler` 24/7 trên VPS quét 5p cứu kẹt `>15p`, dọn rác `>30d`.\n• **Ống Queue `Redis Queue & Cache [Redis 7 AOF · :6379]`:** Hàng đợi phiếu việc AI (`TCP :6379 · LPUSH` / `BRPOP`) + Lưu `Refresh Token TTL` & **Checkpoint Trạm 3 (24h)**.\n• **`PC GPU Worker [Python 3.12 · RTX 8GB · Đặt tại nhà]`:** Nối 1 chiều lên VPS qua hầm **`WireGuard VPN`** (xuyên CGNAT, 0 mở port nhà), chủ động kéo việc `BRPOP` → chạy dây chuyền 4 Trạm AI (xem 7B).",
        "explain": "Tách phần nhận đơn nhẹ (`<1s` trên VPS 24/7) khỏi phần chạy AI nặng (`6–8p` trên PC GPU ở nhà) nhờ ống Queue `Redis` ở giữa.",
        "summary": "Vùng 2 kết nối `FastAPI + Cron VPS` → Ống `Redis 7 AOF` ← `PC GPU Worker` qua hầm WireGuard VPN 1 chiều.",
        "flow": "`FastAPI :8000` ── `LPUSH :6379` ──▶ `Redis 7 AOF` ◄── `WireGuard VPN · BRPOP` ── `PC GPU Worker` → tải `.m4a` (`S3 GET`) & ghi `1 ACID Tx` (`SQL :5432`)!"
      },
      {
        "label": "7A · Vùng 3: 3 Hình Trụ Lưu Trữ Kín (`MinIO` · `PostgreSQL 16` · `Qdrant [GĐ 3]`) & Đối Tác Ngoài",
        "whatWritten": "• **Hình trụ 1 — `MinIO Storage [S3 · :9000]`:** Bucket kín `ghiam-audio` (`.m4a`, PDF); cấp Presigned GET URL 60p (`Range 206`).\n• **Hình trụ 2 — `PostgreSQL 16 [:5432]`:** 6 Cụm · 19 Bảng · 8 ENUM; khóa `ACID Transaction` toàn vẹn.\n• **Hình trụ 3 (nét đứt) — `Qdrant Vector [:6333 · GĐ 3]`:** Kho tọa độ Cosine phục vụ thi thử RAG.\n• **`Dịch Vụ Đối Tác Ngoài (HTTPS TLS 1.3)`:** `Firebase FCM [MVP]` (bắn chuông) · `LLM Main API [MVP]` (Prompt V5 sinh 4 Tab) · `MoMo / VNPay [GĐ 4]` (gọi ngược `HTTPS :443 · IPN Webhook HMAC-SHA256` vào Nginx).",
        "explain": "Tách rõ 3 kho lưu trữ nội bộ (hình trụ Cylinder) với khối dịch vụ đối tác bên ngoài (HTTPS TLS 1.3), trong đó `Qdrant` được tách riêng thành hình trụ nét đứt của GĐ 3.",
        "summary": "Vùng 3 gồm đúng 3 Hình trụ kho dữ liệu kín (`MinIO`, `PostgreSQL 16`, `Qdrant GĐ 3`) và 1 khối Đối tác ngoài (`FCM`, `LLM API`, `MoMo/VNPay`).",
        "flow": "File nặng → `MinIO :9000` · Bảng ACID → `PostgreSQL :5432` · Vector RAG [GĐ 3] → `Qdrant :6333` · Chuông/LLM/Tiền → Đối tác ngoài (`HTTPS TLS 1.3`, Webhook đi ngược vào `Nginx :443`)."
      },
      {
        "label": "7B · AI Pipeline (Zoom-In Máy GPU 8GB VRAM): 6 Ô Ngang Biến Đổi Dữ Liệu & Checkpoint 24h",
        "whatWritten": "1. **`Đầu vào (Input)`:** File `.m4a (12–16MB)`, giới hạn `≤ 100MB`, tải về `/tmp` (xóa ở `finally`).\n2. **`Trạm 1: Silero VAD`:** Chạy CPU (`~5MB RAM`), cắt lặng `>500ms`, cụm `≤20s` → Ra: Audio sạch + `Offset Map`.\n3. **`Trạm 2: PhoWhisper int8`:** **`Subprocess` riêng (`~2GB VRAM`)** → xong thoát trả sạch về `0GB`! → Ra: Raw Transcript Việt–Anh + mili-giây.\n4. **`Trạm 3: Qwen2.5-7B 4-bit`:** `~5.7GB VRAM · temp=0.1` + từ điển môn → Ra: Clean Transcript + Cờ Mức B/C + **Lưu Checkpoint Redis 24h!**\n5. **`Trạm 4: LLM Main (Prompt V5)`:** Giới hạn chia khúc `≤15p` chống tràn token, ép khuôn `Pydantic JSON` → Ra: Tóm tắt · Chi tiết · Mindmap · Quiz.\n6. **`Đầu ra (Output)`:** `1 ACID Tx` ghi 4 bảng SQL · `[GĐ 3]` Embedding → `Qdrant`.\n• **🛡️ Thanh chịu lỗi Pipeline:** Lỗi bất kỳ trạm nào → `ROLLBACK` + ghi `[TRẠM_X]` vào `error_message` + xóa `/tmp` trong `finally`. Nhờ **Checkpoint Redis 24h sau Trạm 3**, lỗi Trạm 4 bấm `[↻ Thử lại]` chỉ chạy lại Trạm 4 (**~15 giây**, không cày lại GPU 5 phút)!",
        "explain": "Dải 7B vẽ tách riêng ngay dưới 7A đúng chuẩn quy trình: mỗi bước ghi đủ Đầu vào, Model/Giới hạn, Đầu ra, và cơ chế Checkpoint trung gian chống chạy lại từ đầu.",
        "summary": "Dải 7B zoom sâu vào 4 Trạm AI trên card 8GB VRAM: xả sạch 2GB bằng `subprocess`, cắt khúc `≤15p` chống tràn token, và lưu Checkpoint Redis 24h sau Trạm 3.",
        "flow": "`.m4a ≤100MB` → `Silero VAD` → `PhoWhisper (2GB→0GB)` → `Qwen 4-bit (5.7GB) + Checkpoint Redis 24h` → `LLM V5 (≤15p + Pydantic)` → `1 ACID Tx 4 bảng` (+ `[GĐ 3] Qdrant`)!"
      },
      {
        "label": "Dải Hạ Tầng Triển Khai 2 Máy Ở Đáy (Task 01, Task 08 & Task 12 — 0đ Thuê Cloud GPU)",
        "whatWritten": "• **`1. Cloud VPS 24/7 (Ubuntu · Docker Bridge Kín)` [Task 01, 12]:** Mở duy nhất cổng `HTTPS :443` (`Nginx`); khóa kín nội bộ `:8000, :5432, :6379, :9000`; Multi-stage Dockerfile (user thường, không chạy `root`) + `healthcheck`.\n• **`2. 3 Ổ Đĩa Bền (Named Volume) & Cron Cứu Hộ` [Task 01, 08]:** Tách 3 ổ đĩa `pg_data · redis_data (AOF) · minio_data` khỏi vòng đời container; `ghiam_scheduler` trên VPS quét 5p cứu kẹt `>15p`, xóa audio Free `>30d`, backup `pg_dump` 2h sáng.\n• **`3. Đường Hầm WireGuard VPN 1 Chiều — PC GPU Nhà` [Task 05–06, 12]:** PC RTX 8GB ở nhà chủ động nối `UDP :51820` lên VPS → xuyên CGNAT, **0 mở port modem nhà**, kéo việc Redis, tải audio MinIO và ghi ACID vào Postgres an toàn.",
        "explain": "Gộp gọn toàn bộ hạ tầng triển khai thực tế của 2 máy (VPS + PC GPU nhà) ngay đáy Tab 07, sạch 100% rác lý thuyết scale 1 triệu user.",
        "summary": "VPS mở duy nhất `:443`, tách 3 Named Volume bền + `pg_dump` 2AM, và PC GPU nhà đục hầm WireGuard 1 chiều lên lấy việc.",
        "flow": "Internet `:443` → `Nginx` → Docker Bridge kín (`FastAPI · Postgres · Redis · MinIO` + 3 Volume) ◄── `WireGuard UDP :51820` ── PC GPU nhà!"
      }
    ],
    "tradeoffs": [
      {
        "pick": "Kiến trúc `Modular Monolith` (1 app `FastAPI` chia 4 ngăn MVP) + 1 `GPU Worker` riêng",
        "skip": "Tách 6 `Microservices` + `Kafka` + `Kubernetes`",
        "why": "MVP tải nhẹ (`<5 QPS`), chỉ 1 dev code → 1 container `FastAPI` chia 4 ngăn sạch (`auth`, `subjects`, `recordings`, `system`) vừa debug siêu nhanh vừa giữ ranh giới chặt.",
        "cost": "Không scale riêng từng ngăn được; 1 lỗi làm sập tiến trình Python thì cả 4 ngăn dừng chung.",
        "whenSwitch": "Chỉ tách 1 ngăn thành Microservice khi team >15 người hoặc 1 ngăn tải gấp 50 lần."
      },
      {
        "pick": "Backend `FastAPI` (`Python` 3.12 + `Uvicorn` + `asyncpg`)",
        "skip": "`Node.js` (Express/NestJS), `Go` (Gin) hoặc `Java` (Spring Boot)",
        "why": "Toàn bộ hệ sinh thái AI (`PyTorch`, `PhoWhisper`, `Qwen`, `Pydantic`) đều dùng Python → Backend & Worker chung 1 ngôn ngữ, dùng chung schema `Pydantic` & có sẵn Swagger `/docs`.",
        "cost": "Tác vụ tính CPU nặng chậm hơn Go/Java và tốn RAM hơn Go một chút.",
        "whenSwitch": "Dư sức tới vài nghìn user nhờ `asyncpg`; chỉ đổi cổng nặng sang Go khi vượt `>5.000 QPS`."
      },
      {
        "pick": "App Mobile `React Native` (`Expo` + `TypeScript`)",
        "skip": "`Flutter` (Dart) hoặc viết 2 bản Native riêng (`Kotlin` cho Android + `Swift` cho iOS)",
        "why": "1 bộ code TypeScript xuất được cả Android (MVP) lẫn iOS (GĐ 2); Expo có sẵn thu âm, `SecureStore`, `SQLite`, `FCM` giúp code nhanh gấp 2–3 lần viết Native riêng.",
        "cost": "Đồ họa nặng kém Native thuần một chút và `Foreground Service` Android phải cấu hình plugin kỹ.",
        "whenSwitch": "Chỉ viết Native riêng (`Kotlin/Swift`) khi có 2 team Mobile riêng cần tối ưu âm thanh cấp phần cứng."
      },
      {
        "pick": "Kho dữ liệu chính `PostgreSQL` 16 (`SQL` + cột `JSONB` + `ENUM`)",
        "skip": "`MongoDB` (NoSQL) hoặc `MySQL`",
        "why": "19 bảng có quan hệ chặt cần khóa ngoại, `ENUM` & `ACID` tuyệt đối; Postgres lại có sẵn **`JSONB`** lưu luôn `mindmap_json` & `options_json` mà khỏi cài thêm MongoDB!",
        "cost": "Đổi cấu trúc bảng phải viết `Alembic Migration` bài bản thay vì ghi tự do như NoSQL.",
        "whenSwitch": "1 máy Postgres + đánh đúng B-Tree Index gánh gọn 10.000+ sinh viên; chỉ cần nâng RAM/SSD VPS khi ổ đĩa lớn."
      },
      {
        "pick": "Hàng đợi việc `Redis` 7 (`LPUSH`/`BRPOP` + bật `AOF`)",
        "skip": "`RabbitMQ` hoặc `Apache Kafka`",
        "why": "MVP đã cần Redis cho `Refresh Token TTL` → dùng luôn Redis (`LPUSH/BRPOP` + `AOF`, ~50MB RAM, ~1ms) làm hàng đợi AI giúp bớt 1 container nặng trên VPS.",
        "cost": "Không có tính năng phát lại lịch sử tin nhắn (replay) như Kafka; bắt buộc bật `AOF` kẻo mất chờ khi restart VPS.",
        "whenSwitch": "Chỉ đổi sang RabbitMQ/Kafka khi vượt hàng chục nghìn bài/giờ cho nhiều cụm Worker khác loại."
      },
      {
        "pick": "Kho chứa file `MinIO` (chuẩn `S3` tự dựng trên VPS) + `Presigned URL` 60p",
        "skip": "Lưu file `.m4a` thẳng vào cột `BYTEA` của PostgreSQL hoặc thuê `AWS S3` ngay từ đầu",
        "why": "Tách file `.m4a` nặng khỏi Postgres giúp DB nhẹ, tua loa trực tiếp (`HTTP Range 206`), chi phí ~0đ trên VPS và vì chuẩn **`S3 API`** nên đổi sang Cloudflare R2 / AWS S3 không sửa code!",
        "cost": "File nằm chung ổ cứng VPS (giới hạn dung lượng → gói Free phải xóa audio sau 30 ngày).",
        "whenSwitch": "Tổng audio vượt `>200GB` hoặc nghẽn băng thông VPS → trỏ `S3_ENDPOINT` sang Cloudflare R2."
      },
      {
        "pick": "Cổng bảo vệ `Nginx` Reverse Proxy (mở duy nhất `HTTPS :443` → `:8000`)",
        "skip": "Mở thẳng cổng `FastAPI :8000` ra Internet hoặc cài `Traefik` / `AWS ALB`",
        "why": "Nginx viết bằng C siêu nhẹ (~10MB RAM), gánh trọn `HTTPS :443` (SSL Let's Encrypt), chặn spam `429` & chặn file `>100MB (413)` ở vòng ngoài để FastAPI chạy mượt nghiệp vụ.",
        "cost": "Phải viết tay file cấu hình `nginx.conf` ở Task 12.",
        "whenSwitch": "Lên cụm nhiều VPS cần chia tải động → đặt Cloudflare / AWS ALB phía trước."
      },
      {
        "pick": "Đặt Đồng hồ Cứu Hộ `Cron` (`APScheduler` 5p/lần) trên VPS 24/7",
        "skip": "Đặt Cron cứu hộ ngay trên PC GPU ở nhà",
        "why": "PC GPU ở nhà dễ cúp điện/rớt mạng — đặt Cron trên **VPS 24/7** độc lập đảm bảo hễ PC nhà sập luôn có người kéo bài kẹt `>15p` về `failed`.",
        "cost": "Chạy thêm 1 container `ghiam_scheduler` trên VPS (~60MB RAM).",
        "whenSwitch": "Giữ nguyên tách riêng ở mọi quy mô (lớn hơn thì đổi sang CronJob / Celery Beat)."
      },
      {
        "pick": "Mô hình Lai 2 Máy: Cloud VPS CPU rẻ (`~150k/tháng`) 24/7 + PC GPU nhà nối `WireGuard VPN`",
        "skip": "Thuê máy chủ GPU Cloud 24/7 (tốn hàng triệu đồng/tháng) hoặc đặt cả Web/DB lên máy tính ở nhà",
        "why": "Cắt 95% tiền thuê GPU Cloud, đồng thời nhà có cúp điện thì VPS vẫn chạy 24/7 cho sinh viên mở xem bài cũ & nộp bài mới bình thường.",
        "cost": "Nhà cúp điện kéo dài thì bài mới tạm xếp hàng `queued` trên Redis tới khi PC nhà bật lại.",
        "whenSwitch": "Vượt `>1.000 buổi/ngày` → gắn thêm Worker thứ 2 trên GPU Cloud cùng kéo việc từ Redis."
      }
    ],
    "ifMissing": [
      "Bỏ `Nginx Reverse Proxy (:443)` → FastAPI hứng trực tiếp file 5GB / spam request, sập RAM VPS ngay lập tức.",
      "Bỏ `Redis Queue (:6379)` → App quay vòng 8 phút chờ AI rồi lỗi Timeout `504`; 3 người nộp cùng lúc treo cả server.",
      "Đặt sai `ghiam_scheduler` sang PC GPU thay vì VPS 24/7 → cúp điện PC GPU là bài giảng kẹt ở `processing` vĩnh viễn.",
      "Quên lưu `Checkpoint Redis 24h` sau Trạm 3 ở dải 7B → LLM API Trạm 4 đứt mạng phải cày lại 5 phút GPU từ đầu!"
    ],
    "qaDrills": [
      {
        "q": "Nhìn Tab 07 (7A), hệ thống của bạn dùng kiến trúc gì? Tại sao không dùng Microservices cho 'xịn'?",
        "a": "Backend dùng `Modular Monolith` (1 container `FastAPI :8000` chia 4 module `auth · subjects · recordings · system` × 3 tầng), tách phần AI nặng sang `PC GPU Worker` qua `Redis Queue` (`Event-Driven` nhẹ) trên mô hình 2 máy (VPS + PC nhà). Lưu lượng MVP `<5 QPS` và 1 người code nên không tách Microservices gây nặng RAM & chậm tiến độ."
      },
      {
        "q": "Chỉ lên 7A, kể nhanh đường đi của 1 file ghi âm từ lúc bấm Nộp tới lúc tua loa trên điện thoại!",
        "a": "App gửi `HTTPS :443` → `Nginx` lọc `≤100MB` đẩy `HTTP :8000` vào `FastAPI` → cất file `MinIO (:9000)`, lưu `PostgreSQL (:5432)`, `LPUSH` vào ống `Redis (:6379)` trả `HTTP 202 <1s` → `PC GPU Worker` qua `WireGuard VPN` kéo `BRPOP`, tải `.m4a`, chạy 4 Trạm 7B → ghi `1 ACID Tx` vào Postgres → bắn `Firebase FCM`. Khi mở xem, App tua loa thẳng từ `MinIO` qua mũi tên `HTTPS Range 206`!"
      },
      {
        "q": "Nhìn dải 7B AI Pipeline: làm sao card RTX 8GB chạy lọt cả `PhoWhisper` lẫn `Qwen2.5-7B` và tối ưu khi Trạm 4 lỗi?",
        "a": "Trạm 2 (`PhoWhisper ~2GB`) chạy trong `subprocess` riêng — xong thoát tiến trình trả sạch VRAM về `0GB` rồi mới nạp Trạm 3 (`Qwen 4-bit ~5.7GB`). Sau Trạm 3 lưu ngay **Checkpoint Transcript sạch lên Redis (24h)**, nên nếu Trạm 4 (`LLM V5`, chia khúc `≤15p`) lỗi mạng thì bấm `[↻ Thử lại]` chỉ chạy lại Trạm 4 trong ~15 giây!"
      }
    ],
    "masteryChecks": [
      "Đọc trôi chảy **7A · System Architecture (3 Vùng môi trường)**: ký hiệu chuẩn (Chữ nhật Service · 3 Hình trụ `MinIO/Postgres/Qdrant` · Ống `Redis`), giao thức trên mũi tên và tách **luồng nóng API (:443→:8000)** vs **luồng tĩnh tua loa (`HTTPS Range 206`)**.",
      "Giải thích **Kiến trúc Backend (`Modular Monolith` 4 module × 3 tầng)** + `Redis Queue` + `PC GPU Worker` và TẠI SAO không tách Microservices ở MVP.",
      "Giải thích trọn **7B · AI Pipeline (6 ô ngang)**: Input `≤100MB` → Silero VAD (`≤20s`) → PhoWhisper (`subprocess 2GB→0GB`) → Qwen 4-bit (`5.7GB` + **Checkpoint Redis 24h**) → LLM V5 (`≤15p` + `Pydantic`) → `1 ACID Tx` & thanh chịu lỗi `finally /tmp`.",
      "Trình bày rõ **Dải Hạ Tầng 2 Máy (Task 01, 08, 12)**: mở duy nhất `Nginx :443`, khóa kín `:8000/:5432/:6379/:9000` trong Docker Bridge, gắn 3 `Named Volume` (`pg_data`, `redis_data`, `minio_data`) + `ghiam_scheduler` VPS + `pg_dump` 2AM.",
      "Giải thích vì sao dùng **WireGuard VPN 1 chiều (`UDP :51820`)** từ PC GPU nhà gọi lên VPS (xuyên CGNAT, 0 mở port modem nhà, 0đ thuê GPU)."
    ],
    "tldrFlow": {
      "chain": "[7A Kiến trúc] App/Web (HTTPS :443) → Nginx :443 → FastAPI :8000 + Cron VPS → Ống Redis :6379 ◄── WireGuard VPN ── PC GPU Worker → 3 Hình trụ kín (MinIO :9000 · PostgreSQL :5432 · Qdrant :6333 [GĐ 3]) & Đối tác ngoài (FCM · LLM · MoMo) · App tua loa thẳng MinIO (HTTPS Range 206) ═══ [7B AI Pipeline] .m4a ≤100MB → Silero VAD → PhoWhisper (2GB→0GB) → Qwen 4-bit + Checkpoint 24h → LLM V5 (≤15p + Pydantic) → 1 ACID Tx 4 bảng!",
      "takeaway": "Tóm lại Tab 07 tách mạch lạc 2 góc nhìn: **7A** chốt 3 vùng mạng, 3 hình trụ lưu trữ & giao thức hạ tầng 2 máy; **7B** zoom vào 4 Trạm AI trên 8GB VRAM kèm giới hạn & Checkpoint Redis 24h!"
    },
    "diagramQuestion": "Hệ thống gồm những khối nào & dữ liệu AI biến đổi ra sao?",
    "diagramPurpose": "Cho thấy toàn cảnh hệ thống chạy trên mấy máy, vùng mạng nào mở/khóa, nối bằng giao thức gì để triển khai VPS/Docker/VPN; đồng thời tách rõ 4 trạm AI kèm giới hạn & Checkpoint.",
    "layoutStandard": "**Bố cục:** 7A (trên): Trái → Phải (Client → Proxy/API → Queue → Worker → Lưu trữ & Đối tác ngoài). 7B (dưới): Dây chuyền Input → Trạm 1..4 → Output. — **Cách vẽ:** 7A dùng Khung nét đứt phân vùng mạng, Chữ nhật (Service), Hình trụ (DB/Storage), Ống (Queue), ghi giao thức trên mũi tên, cấm vẽ biến/if-else. 7B ghi rõ Input, Model [Giới hạn], Output & Checkpoint."
  }
];
