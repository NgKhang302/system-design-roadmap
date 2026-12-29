// ============================================================================
// GIẢI PHẪU TRỰC QUAN TRỌN BỘ 12 TAB BẢN CHỐT (AppGhiAmBaiGiang_SystemDesign_v3.0.drawio)
// Học thẳng từ bản mẫu thật: Cấu trúc khối → Luồng/Workflow → Tại sao & Trade-off → Chết ở đâu → Tự thuyết trình
// ============================================================================

window.GDRIVE_DRAWIO_BASE = "https://app.diagrams.net/#G1-3HvZJdlGnU8xmN8QwV3MDZMwWJt5fn3";

window.getGDriveTabUrl = function (pageId) {
  const pid = pageId || "p00_master";
  return `${window.GDRIVE_DRAWIO_BASE}#%7B%22pageId%22%3A%22${encodeURIComponent(pid)}%22%7D`;
};

window.TAB_DISSECTIONS = {
  p06_story: {
    pageId: "p06_story",
    tabLabel: "Tab 06 · Story Map (Phạm Vi MVP)",
    diagramType: "User Story Map (Bản đồ hành trình & Cắt ranh giới phát hành)",
    howToRead: "Đọc từ **TRÁI sang PHẢI** để thấy hành trình 4 bước của sinh viên (Ghi âm → Xem bài AI → Ôn thi/Chia sẻ → Nâng VIP). Đọc từ **TRÊN xuống DƯỚI** để thấy tầng ưu tiên: Hàng trên cùng là **GĐ 1 (MVP bắt buộc ra mắt)**, các hàng dưới đường cắt đỏ là **GĐ 2–4 (Mở rộng sau)**.",
    structure: [
      { name: "Trục ngang trên cùng (4 Bước Hành Trình)", role: "Xương sống sản phẩm: (1) Đăng nhập & Thu âm → (2) AI Xử lý & Đọc 4 Tab → (3) Slide & Đề thi thử → (4) Thanh toán VIP." },
      { name: "Đường cắt đỏ MVP (Release Line)", role: "Ranh giới sinh tử ngăn bệnh 'ôm đồm tính năng' — mọi thứ trên đường này là 12 Task MVP, dưới đường này khóa cứng làm sau." },
      { name: "Hàng GĐ 1 — MVP (Phải chạy thật)", role: "Auth JWT, Quản lý môn + Từ điển, Thu âm nền 90p + Offline SQLite, Upload HTTP 202, 4 Trạm AI, 4 Tab chạm chữ tua loa, Push FCM, Cron cứu hộ." },
      { name: "Hàng GĐ 2 · 3 · 4 (Hậu MVP)", role: "GĐ 2: Web Share SPA (Zero Raw Audio) + Slide PDF; GĐ 3: Qdrant Vector + Thi thử RAG; GĐ 4: MoMo/VNPay + 2 làn Queue VIP/Free." }
    ],
    flowSteps: [
      "Bước 1 (Góc nhìn người dùng): Sinh viên vào giảng đường → mở app đăng nhập → chọn môn → bấm thu âm 90 phút kể cả tắt màn hình / mất 4G.",
      "Bước 2 (Giá trị lõi MVP): Dừng thu → file tự đẩy lên server (hoặc lưu SQLite đẩy bù) → chờ ≤10p nhận Push FCM → mở 4 Tab chạm chữ tua đúng mili-giây.",
      "Bước 3 (Vòng lặp giữ chân — GĐ 2 & 3): Chia sẻ link tóm tắt cho bạn cùng lớp kéo thêm user mới → cuối kỳ gộp 10–15 buổi thành đề thi thử RAG.",
      "Bước 4 (Kiếm tiền — GĐ 4): Sinh viên dùng quen, chạm giới hạn Free (xóa audio >30 ngày / không có đề thi thử) → quét VietQR nâng gói VIP 149k/kỳ."
    ],
    tradeoffs: [
      { pick: "Cắt chặt MVP chỉ làm Android + 4 Tab lõi (12 Task)", skip: "Làm luôn iOS + Web Share + Thanh toán VIP + RAG ngay từ đầu", why: "Đội 1 người mà ôm cả 4 giai đoạn sẽ mất 6–9 tháng không ra được bản dùng thử nào, không biết sinh viên có thực sự cần không." },
      { pick: "Đưa Offline SQLite & Cron Cứu Hộ vào ngay MVP", skip: "Đẩy Offline & Cron sang GĐ 2 cho nhẹ việc", why: "Giảng đường đại học hay mất 4G và PC GPU nhà có thể cúp điện — thiếu 2 chốt này sinh viên mất bài giảng 90 phút là xóa app ngay!" },
      { pick: "Đặt tên đường cắt bằng từng Release (GĐ 1 → 4)", skip: "Viết danh sách tính năng dài 50 gạch đầu dòng không phân tầng", why: "Nhìn bản đồ ngang–dọc biết ngay cái nào làm trước để có luồng đi hết từ đầu đến cuối (Walking Skeleton)." }
    ],
    ifMissing: [
      "Không có Story Map + Đường cắt đỏ → dính 'Scope Creep' (đang code Auth lại nhảy sang làm MoMo/Qdrant → dở dang 100%).",
      "Bỏ sót Offline SQLite khỏi MVP → sinh viên thu âm 90 phút xong rớt 4G mất trắng file → sản phẩm chết từ buổi đầu tiên.",
      "Đưa Web Share (cho tải audio gốc) bừa bãi → vi phạm bản quyền giọng giảng viên."
    ],
    oralCheck: [
      "Chỉ lên Tab 06 và nói trong 30 giây: GĐ 1 (MVP) giải quyết trọn vẹn nỗi đau gì của sinh viên?",
      "Tại sao Thanh toán VIP và Đề thi thử RAG bị đẩy xuống dưới đường cắt đỏ dù nghe rất 'xịn'?",
      "Tại sao Offline SQLite và Cron Cứu Hộ lại BẮT BUỘC nằm trên đường cắt MVP?"
    ]
  },

  p01_arch: {
    pageId: "p01_arch",
    tabLabel: "Tab 01 · Architecture (Kiến Trúc Tổng Thể)",
    diagramType: "C4 Container / System Architecture Diagram (Kiến trúc 4 Trục: Modular Monolith · Layered 3 tầng · Event-Driven Worker)",
    howToRead: "Đọc từ **TRÁI sang PHẢI** theo đúng hướng request đi vào: **Người dùng (Mobile/Web)** → **Cổng gác (Nginx :443)** → **Bộ não điều phối (FastAPI Modular Monolith + Cron VPS)** → **Hàng đợi & Phòng máy AI (Redis + GPU Worker)** → **3 Kho lưu trữ & Dịch vụ ngoài (Postgres · MinIO · FCM)**.",
    structure: [
      { name: "Khối 1–2 · Clients (App Mobile Android & Web Share GĐ 2)", role: "Nơi người dùng tương tác. Mobile thu nền 90p + lưu SQLite khi rớt mạng; Web Share chỉ xem Tóm tắt/Mindmap (chặn audio gốc)." },
      { name: "Khối 3 · Reverse Proxy (Nginx :443 SSL)", role: "Cổng bảo vệ duy nhất lộ ra Internet: giải mã HTTPS, chặn file >100MB, chặn spam (Rate Limit) và chuyển tiếp vào mạng nội bộ." },
      { name: "Khối 4 · FastAPI Backend (Modular Monolith + Layered 3 tầng) & Cron VPS", role: "Gom 4 module (auth, subjects, recordings, system) + APScheduler Cron Cứu Hộ 5p/lần chạy 24/7 trên VPS. Chỉ làm việc nhẹ (<1s), KHÔNG tự chạy AI." },
      { name: "Khối 5 · Redis Queue (AOF bền vững)", role: "Trạm trung chuyển tin nhắn (Event-Driven nhẹ): FastAPI nhét vé LPUSH rồi trả HTTP 202 ngay; bật AOF để sập nguồn không mất đơn chờ." },
      { name: "Khối 6 · GPU Worker (PC Nhà 8GB VRAM)", role: "Tiến trình độc lập chuyên làm việc nặng: tự kéo vé BRPOP qua WireGuard VPN → chạy 4 Trạm AI → ghi kết quả về Postgres." },
      { name: "Khối 7–9 · 3 Kho Chuyên Dụng & Push (PostgreSQL · MinIO · FCM)", role: "Tách đúng 3 kho theo bản chất dữ liệu: Postgres lưu chữ/quan hệ 19 bảng ACID, MinIO lưu file âm thanh nặng, FCM bắn chuông điện thoại." }
    ],
    flowSteps: [
      "1. App Mobile gửi request (Đăng nhập / Tạo môn / Upload file .m4a) qua HTTPS (:443) tới Nginx.",
      "2. Nginx kiểm tra SSL, giới hạn kích thước (≤100MB) và Rate Limit → chuyển vào FastAPI Backend.",
      "3. FastAPI xác thực JWT, kiểm tra chủ sở hữu (chống IDOR) → cất file vào MinIO, ghi phiếu `queued` vào Postgres, thả vé `LPUSH` vào Redis → trả `HTTP 202` trong `<1s`.",
      "4. GPU Worker ở nhà kéo vé `BRPOP` từ Redis → tải file từ MinIO → chạy 4 Trạm AI → ghi 4 bảng kết quả bằng 1 ACID Transaction vào Postgres (`status = 'done'`) → gọi FCM bắn chuông.",
      "5. Nhánh cứu hộ song song: Cron `APScheduler` nằm TRÊN VPS 24/7 cứ 5 phút quét Postgres xem có bài nào kẹt `processing > 15p` do GPU nhà cúp điện không → kéo về `failed`."
    ],
    tradeoffs: [
      { pick: "Modular Monolith (1 FastAPI chia module rõ ranh giới) + 1 GPU Worker riêng", skip: "Tách 6–8 Microservices chạy trên Kubernetes", why: "Lưu lượng MVP < 5 request/giây. Microservices tạo thêm độ trễ mạng, lỗi giao dịch phân tán và tốn gấp 5 lần tiền VPS mà không giải quyết thêm vấn đề gì." },
      { pick: "Tách 3 kho: PostgreSQL (chữ) + MinIO (file nặng) + Redis (hàng đợi)", skip: "Nhét cả file ghi âm 50MB (BLOB) và hàng đợi vào 1 mình PostgreSQL", why: "Lưu file 50MB trong Postgres làm phình RAM/Disk, Backup 2AM chậm rì và khóa bảng liên tục; tách MinIO cho phép tua loa thẳng bằng Presigned URL + HTTP Range." },
      { pick: "Đặt Cron Cứu Hộ trên VPS 24/7 (Khối 4)", skip: "Đặt Cron Cứu Hộ chung với GPU Worker ở nhà (Khối 6)", why: "Máy GPU ở nhà chính là thứ dễ mất điện nhất! Nếu Cron đặt trên máy GPU thì khi máy GPU sập, Cron cũng chết theo → không ai cứu đơn kẹt!" }
    ],
    ifMissing: [
      "Không có Nginx đứng trước → FastAPI bị dội thẳng file 5GB hoặc DDoS làm sập RAM VPS ngay lập tức.",
      "Không có Redis Queue (chạy AI đồng bộ trong FastAPI) → điện thoại quay vòng 8 phút rồi đứt kết nối Timeout, 3 sinh viên nộp cùng lúc là treo cả server.",
      "Mở cổng Postgres/Redis/MinIO ra Internet thay vì giấu trong mạng nội bộ Docker → bot quét IP vào xóa sạch DB trong 1 đêm."
    ],
    oralCheck: [
      "Nhìn Tab 01 và kể tên đủ 4 Trục Kiến Trúc của App Ghi Âm AI (chia khối · giao tiếp việc nặng · hạ tầng · code bên trong).",
      "Tại sao file ghi âm cất ở MinIO mà link/metadata lại cất ở PostgreSQL?",
      "Tại sao Cron Cứu Hộ nằm ở Khối 4 (VPS) chứ tuyệt đối không được nằm ở Khối 6 (PC GPU)?"
    ]
  },

  p02_db_5c: {
    pageId: "p02_db_5c",
    tabLabel: "Tab 02 · DB Toàn Cảnh (5 Cụm · 19 Bảng)",
    diagramType: "Conceptual ERD / Clustered Domain Map (Bản đồ phân cụm sở hữu dữ liệu)",
    howToRead: "Đọc từ **Cụm 1 (Người dùng)** ở góc trái → sang **Cụm 2 (Bài ghi âm — TRÁI TIM HỆ THỐNG)** ở trung tâm → tỏa ra **Cụm 3 (Slide PDF)**, **Cụm 4 (Thi thử & Ôn tập)**, và **Cụm 5 (Thanh toán VIP)**. Chú ý màu đường nối: **CASCADE** cho dữ liệu học tập vs **RESTRICT** cho dữ liệu tiền bạc!",
    structure: [
      { name: "Cụm 1 · Danh tính & Môn học (4 bảng — MVP)", role: "`users`, `user_devices`, `subjects`, `subject_keywords` — quản lý tài khoản, điện thoại nhận Push và từ điển thuật ngữ riêng của từng môn." },
      { name: "Cụm 2 · Ghi âm & Đầu ra AI (6 bảng — Trái tim MVP)", role: "`recordings` ở trung tâm nối tới `transcript_lines`, `ai_outputs` (1-1), `recording_questions`, `flagged_segments`, `transcript_reports`." },
      { name: "Cụm 3 · Đồng bộ Slide PDF (2 bảng — GĐ 2)", role: "`slides`, `slide_pages` — khớp trang slide bài giảng với đúng câu nói trong `transcript_lines` (`ON DELETE SET NULL`)." },
      { name: "Cụm 4 · Thi thử & Lặp lại ngắt quãng (4 bảng — GĐ 3)", role: "`exams`, `exam_questions`, `exam_results`, `question_responses` — tổng hợp đề cuối kỳ và lịch ôn `next_review_at`." },
      { name: "Cụm 5 · Đơn hàng & Gói VIP (3 bảng — GĐ 4)", role: "`orders`, `subscriptions`, `subscription_members` — lưu giao dịch tài chính và gói học nhóm." }
    ],
    flowSteps: [
      "1. Một `user` sở hữu nhiều `subjects` (1-N) và nhiều `user_devices` (1-N).",
      "2. Một `subject` có nhiều `subject_keywords` (từ điển cho AI) và nhiều `recordings` (các buổi học).",
      "3. Một `recording` sinh ra đúng 1 `ai_outputs` (1-1), nhiều `transcript_lines` (1-N để chạm chữ tua loa), nhiều `recording_questions`, và nhiều `flagged_segments`.",
      "4. Khóa luật xóa dữ liệu theo nghiệp vụ: Xóa môn/bài giảng → `ON DELETE CASCADE` dọn sạch bảng con; Xóa tài khoản có hóa đơn → `ON DELETE RESTRICT` chặn đứng không cho mất chứng từ tiền bạc (dùng Soft Delete `deactivated_at`!)."
    ],
    tradeoffs: [
      { pick: "Thiết kế sẵn trọn 19 bảng (SQL-First) ngay từ đầu nhưng MVP chỉ code trên 10 bảng Cụm 1–2", skip: "Chỉ thiết kế 5 bảng nhỏ rồi tới GĐ 2–4 mới đập đi sửa khóa ngoại", why: "Tốn thêm 0 đồng chạy Postgres mà tránh được thảm họa migration vỡ khóa ngoại sau này; ranh giới module sở hữu bảng cũng rõ từ ngày đầu." },
      { pick: "Tách `transcript_lines` thành từng dòng riêng (1-N) thay vì nhét cục text dài vào `ai_outputs`", skip: "Lưu toàn bộ lời giảng thành 1 chuỗi text khổng lồ", why: "Tách dòng giúp mỗi câu có `start_time_seconds` & `end_time_seconds` chuẩn mili-giây → chạm vào câu nào loa tua đúng mili-giây đó và báo sai chính xác từng câu (`transcript_reports`)!" },
      { pick: "Dùng `ON DELETE RESTRICT` + `deactivated_at` (Soft Delete) cho Cụm 5 Tiền bạc", skip: "Dùng `ON DELETE CASCADE` cho tất cả 19 bảng", why: "Xóa cứng tài khoản mà CASCADE xóa luôn bảng `orders` sẽ làm lệch sổ kế toán và mất bằng chứng đối soát khi sinh viên khiếu nại giao dịch!" }
    ],
    ifMissing: [
      "Không chia cụm sở hữu bảng → Backend module nào cũng chọc SQL bừa bãi vào bảng nhau, biến Modular Monolith thành 'bát mì rối'.",
      "Quên `RESTRICT` ở `orders/subscriptions` → xóa user làm bốc hơi toàn bộ lịch sử doanh thu.",
      "Nhét chung `subject_keywords` thành chuỗi phẩy trong bảng `subjects` → vi phạm 1NF, không đếm tần suất và không đánh UNIQUE chống trùng từ được."
    ],
    oralCheck: [
      "Nhìn Tab 02 và đọc thuộc 5 Cụm dữ liệu: Cụm nào làm ở MVP (10 bảng), cụm nào để GĐ 2–4 (9 bảng)?",
      "Giải thích sự khác nhau giữa `ON DELETE CASCADE`, `ON DELETE SET NULL` và `ON DELETE RESTRICT` trên sơ đồ này!",
      "Tại sao bảng `recordings` không lưu trực tiếp cột `user_id` mà đi qua `subject_id`?"
    ]
  },

  p02a_db_mvp: {
    pageId: "p02a_db_mvp",
    tabLabel: "Tab 02a · DB Schema (10 Bảng MVP Chi Tiết)",
    diagramType: "Physical ERD (Sơ đồ cột, kiểu dữ liệu, Khóa chính/Khóa ngoại & Index của 10 bảng MVP)",
    howToRead: "Soi chi tiết từng hộp bảng: **[PK]** = Khóa chính `uuid` chống dò ID, **[FK]** = Khóa ngoại nối sang bảng cha, **[UQ]** = Cấm trùng, **[NN]** = Không được bỏ trống, và dòng **INDEX** ở chân hộp dùng để tăng tốc truy vấn lọc/JOIN.",
    structure: [
      { name: "Nhóm Tài khoản (`users`, `user_devices`)", role: "`users` dùng `email UNIQUE`, `password_hash` (Argon2id), `deactivated_at` (Soft Delete). `user_devices` dùng `push_token UNIQUE` để đăng ký thiết bị lũy đẳng (UPSERT)." },
      { name: "Nhóm Môn học (`subjects`, `subject_keywords`)", role: "`subjects` có Index `user_id` (lọc môn của tôi siêu nhanh). `subject_keywords` có `UNIQUE(subject_id, term)` chống trùng từ khóa trong cùng 1 môn." },
      { name: "Trái tim MVP (`recordings`)", role: "Quản lý vòng đời bài giảng (`status` kiểu Enum 5 giá trị), `audio_url` trỏ tới MinIO, `duration_seconds`, `recording_number`, `updated_at` (cho Cron cứu hộ >15p) và `client_uuid UNIQUE` (chống đẩy đúp Offline SQLite)." },
      { name: "4 Bảng Kết Quả AI (`transcript_lines`, `ai_outputs`, `recording_questions`, `flagged_segments`)", role: "Được Worker ghi trọn gói trong **1 ACID Transaction**. Dùng `decimal(10,3)` cho mốc giây (không bị sai số phẩy động `float`) và `jsonb` cho Mindmap/Đáp án trắc nghiệm." },
      { name: "Phản hồi người dùng (`transcript_reports`)", role: "Nối `transcript_line_id` + `reported_by_user_id` để sinh viên báo đúng câu AI chép sai, tạo bộ dữ liệu cải thiện model sau này." }
    ],
    flowSteps: [
      "1. Task 02 ghi vào `users` (Đăng ký) & `user_devices` (UPSERT Push token sau khi Login).",
      "2. Task 03 ghi vào `subjects` & `subject_keywords` (luôn kẹp `WHERE user_id = current_user.id`).",
      "3. Task 04 tạo 1 dòng `recordings` (`status = 'queued'`, `audio_url` trên MinIO, `client_uuid` chống đúp).",
      "4. Task 07 (sau khi GPU chạy xong) mở `BEGIN` → INSERT đồng thời 4 bảng `transcript_lines`, `ai_outputs`, `recording_questions`, `flagged_segments` → UPDATE `recordings.status = 'done'` → `COMMIT`."
    ],
    tradeoffs: [
      { pick: "Khóa chính dùng `UUID` (`gen_random_uuid()`)", skip: "Dùng số tăng dần `1, 2, 3, 4...` (SERIAL/AUTO_INCREMENT)", why: "UUID chống kẻ xấu đoán URL `/recordings/101, 102, 103` để quét trộm bài, và giúp App Offline tạo ID ngay trên điện thoại không sợ trùng với server." },
      { pick: "Dùng `JSONB` trong Postgres cho `mindmap_json` & `options_json`", skip: "Cài thêm MongoDB song song hoặc tạo thêm 4 bảng nhánh cây mindmap", why: "Cây mindmap có độ sâu biến đổi liên tục; `JSONB` của Postgres lưu cấu trúc lồng nhau cực mượt mà vẫn nằm trong cùng 1 giao dịch ACID!" },
      { pick: "Đánh Index tường minh cho MỌI cột Foreign Key (`user_id`, `subject_id`, `recording_id`) + `(status, updated_at)`", skip: "Tin rằng tạo Foreign Key thì Postgres tự đánh Index", why: "Postgres KHÔNG tự tạo Index cho cột Foreign Key! Quên đánh Index sẽ khiến mỗi lần tải danh sách bài hay chạy Cron cứu hộ phải quét toàn bảng (Full Table Scan)." }
    ],
    ifMissing: [
      "Thiếu `UNIQUE(recording_id)` ở `ai_outputs` → bấm thử lại hoặc lỗi mạng sinh ra 2 bản tóm tắt trùng cho 1 bài giảng.",
      "Dùng `float` thay vì `decimal(10,3)` cho mốc giây → tua âm thanh bị lệch lẻ mili-giây.",
      "Thiếu `updated_at` & `client_uuid` ở `recordings` → Cron cứu hộ giết oan bài đang xếp hàng lâu và Offline Sync tạo ra bài trùng!"
    ],
    oralCheck: [
      "Mở Tab 02a: Chỉ ra 4 bảng nào bắt buộc phải được ghi CÙNG 1 LÚC trong 1 ACID Transaction?",
      "Tại sao cột `recording_id` ở `ai_outputs` có `[UQ]` (quan hệ 1-1), còn ở `transcript_lines` thì không (quan hệ 1-N)?",
      "Giải thích vì sao có `UNIQUE INDEX` trên `(subject_id, term)` và `(recording_id, order_index)`!"
    ]
  },

  p02b_db_ext: {
    pageId: "p02b_db_ext",
    tabLabel: "Tab 02b · DB Schema (9 Bảng Mở Rộng GĐ 2–4)",
    diagramType: "Physical ERD (Các bảng mở rộng sau MVP & 8 kiểu ENUM dùng chung)",
    howToRead: "Tab này tách riêng **9 bảng chưa code ở MVP** thành 3 nhóm dọc (Slide PDF · Thi thử & Spaced Repetition · Thanh toán VIP) kèm hộp **8 kiểu ENUM** ở dưới cùng để bạn thấy toàn bộ bức tranh dài hạn mà không làm rối 10 bảng MVP.",
    structure: [
      { name: "Cụm 3 · Slide PDF (`slides`, `slide_pages` — GĐ 2)", role: "Tách từng trang PDF và gắn `matched_segment_id` trỏ sang câu nói tương ứng ở `transcript_lines` (dùng `SET NULL` nếu bản chép được tạo lại)." },
      { name: "Cụm 4 · Thi thử & Ôn tập (`exams`, `exam_questions`, `exam_results`, `question_responses` — GĐ 3)", role: "Tạo đề tổng hợp từ nhiều buổi học của 1 môn, chấm điểm chương yếu (`weak_chapters_json`) và tính lịch ôn ngắt quãng (`next_review_at`)." },
      { name: "Cụm 5 · Thanh toán VIP (`orders`, `subscriptions`, `subscription_members` — GĐ 4)", role: "`orders.transaction_id UNIQUE` chống cộng tiền 2 lần khi Webhook bắn đúp; `subscription_members` dùng khóa chính kép `(subscription_id, user_id)` cho gói nhóm." },
      { name: "Hộp 8 kiểu ENUM dùng chung", role: "Khóa chặt giá trị hợp lệ ngay ở tầng DB (`recording_status`, `question_type`, `plan_type`, `order_status`, `payment_gateway`...) — cấm lưu chữ rác gõ sai chính tả." }
    ],
    flowSteps: [
      "1. GĐ 2: Upload PDF slide → tách trang lưu `slide_pages` → đối chiếu từ khóa/embedding gắn `matched_segment_id`.",
      "2. GĐ 3: Sinh viên bấm 'Tạo đề thi thử' → lấy câu hỏi từ nhiều buổi vào `exams` → làm bài lưu `exam_results` & `question_responses` → Cron 6AM quét Index `(user_id, next_review_at)` nhắc ôn.",
      "3. GĐ 4: Tạo đơn `orders` (`pending`) → Webhook MoMo/VNPay gọi về kèm `transaction_id` → kiểm tra trùng + mở khóa `subscriptions` (`active`)."
    ],
    tradeoffs: [
      { pick: "Dùng `decimal(12,0)` cho cột tiền `orders.amount`", skip: "Dùng `float` / `double` lưu tiền", why: "Số thực nhị phân bị sai số làm tròn (0.1 + 0.2 = 0.30000000000000004) — trong tài chính BẮT BUỘC dùng `DECIMAL` hoặc số nguyên đồng." },
      { pick: "Tách `orders` (lịch sử trả tiền) khỏi `subscriptions` (quyền đang hưởng)", skip: "Gộp chung 1 bảng `payments` vừa lưu giao dịch vừa lưu ngày hết hạn VIP", why: "Một sinh viên gia hạn nhiều lần hoặc mua gói nhóm cho 4 người (`subscription_members`) — tách 3 bảng giúp 1 hóa đơn đối soát rạch ròi với quyền sử dụng." },
      { pick: "Đánh Index `(user_id, next_review_at)` trên `question_responses`", skip: "Quét toàn bảng mỗi 6 giờ sáng để tìm câu hỏi đến hạn ôn", why: "Bảng trả lời câu hỏi phình nhanh nhất (hàng trăm nghìn dòng) — Composite Index giúp tìm đúng câu đến hạn của từng sinh viên trong vài mili-giây." }
    ],
    ifMissing: [
      "Thiếu `transaction_id UNIQUE` ở `orders` → Webhook bắn lại 2 lần sẽ cộng thành 2 kỳ VIP hoặc báo lỗi thanh toán.",
      "Thiếu khóa chính kép `(subscription_id, user_id)` ở `subscription_members` → 1 sinh viên bị thêm trùng 2 lần vào cùng 1 gói nhóm.",
      "Không dùng ENUM mà để `varchar` tự do → nơi lưu `'Done'`, nơi lưu `'DONE'`, nơi lưu `'completed'` làm gãy hết câu query lọc trạng thái."
    ],
    oralCheck: [
      "Tại sao tiền bạc (`orders.amount`) bắt buộc dùng `decimal(12,0)` mà không dùng `float`?",
      "Cột `transaction_id UNIQUE` trong bảng `orders` giúp chống lỗi gì ngoài thực tế?",
      "Vì sao ta tách Tab 02a (10 bảng MVP) và Tab 02b (9 bảng mở rộng) thành 2 trang riêng?"
    ]
  },

  p03a_seq_up: {
    pageId: "p03a_seq_up",
    tabLabel: "Tab 03a · Sequence (Upload Bất Đồng Bộ & Luồng AI)",
    diagramType: "Sequence Diagram (Biểu đồ tuần tự theo trục thời gian từ trên xuống dưới)",
    howToRead: "Mỗi cột dọc là **1 nhân vật** (`App Mobile` · `Nginx` · `FastAPI` · `MinIO` · `PostgreSQL` · `Redis` · `GPU Worker` · `FCM`). Đọc từng mũi tên từ **TRÊN xuống DƯỚI** theo thứ tự thời gian — thấy cực rõ **ranh giới cắt đôi** giữa *Pha nhanh `<1s` (trả HTTP 202)* và *Pha chạy ngầm (GPU AI)*!",
    structure: [
      { name: "Nửa trên — Pha Tiếp Nhận Nhanh (`< 1 giây` · HTTP 202)", role: "App nộp file → Nginx kiểm ≤100MB → FastAPI kiểm JWT + chủ môn → stream file lên MinIO → ghi `recordings(queued)` → `Redis LPUSH` → trả `202 Accepted` giải phóng App ngay." },
      { name: "Nửa giữa — Pha Xử Lý Nền (`3–8 phút` · Bất đồng bộ)", role: "GPU Worker dùng `BRPOP` lấy vé → cập nhật `processing` → tải file từ MinIO → chạy 4 Trạm AI → mở 1 ACID Transaction ghi 4 bảng + đổi `status = 'done'`." },
      { name: "Nửa dưới — Pha Thông Báo & Tua Loa Tức Thì", role: "Worker bắn Push FCM qua điện thoại → sinh viên bấm mở 4 Tab (`GET /recordings/{id}`) → Backend cấp **Presigned URL** để App phát trực tiếp từ MinIO bằng `HTTP Range` (tua thẳng tới giây bất kỳ)." }
    ],
    flowSteps: [
      "1. App gửi `POST /api/v1/recordings` (Multipart file `.m4a` + `subject_id` + `client_uuid` + Bearer JWT).",
      "2. FastAPI xác thực JWT, gọi `subjects/service.py` xác nhận đúng chủ môn, đặt tên file bằng `UUID` rồi đẩy lên MinIO.",
      "3. FastAPI ghi 1 dòng vào Postgres (`status = 'queued'`) và `LPUSH` JSON `{recording_id, audio_url}` vào Redis Queue.",
      "4. FastAPI trả ngay `HTTP 202 Accepted` (`< 1s`) → sinh viên tắt app cất điện thoại đi về, không cần giữ màn hình sáng.",
      "5. GPU Worker đang chờ ở `BRPOP` nhận việc tức thì → đổi `status = 'processing'` → tải file từ MinIO → chạy 4 Trạm AI → ghi ACID 4 bảng + `status = 'done'` → bắn Push FCM.",
      "6. Sinh viên mở bài → App gọi `GET /recordings/{id}` nhận 4 Tab + `Presigned URL` (sống 15 phút) → chạm vào câu phút thứ 45, App gửi header `Range: bytes=...` tải đúng đoạn âm thanh phút 45 phát liền!"
    ],
    tradeoffs: [
      { pick: "Trả `HTTP 202 Accepted` + đẩy Redis Queue chạy nền", skip: "Giữ kết nối HTTP mở chờ AI xử lý 5–8 phút rồi trả `HTTP 200`", why: "Mạng 4G & Nginx tự ngắt kết nối sau 60 giây (504 Gateway Timeout); hơn nữa chỉ cần 4 sinh viên nộp cùng lúc là nghẽn toàn bộ FastAPI." },
      { pick: "Đẩy file lên MinIO TRƯỚC khi `LPUSH` vào Redis", skip: "`LPUSH` vào Redis trước rồi mới upload file lên MinIO", why: "GPU Worker lấy vé `BRPOP` trong 1 mili-giây! Nếu đẩy Redis trước, Worker tải file từ MinIO sẽ dính lỗi `404 File Not Found` (Race Condition)!" },
      { pick: "Trả `Presigned URL` + `HTTP Range` để App đọc thẳng từ MinIO", skip: "Bắt FastAPI tải file 50MB từ MinIO rồi stream lại cho điện thoại", why: "Tránh làm FastAPI gánh băng thông vô ích cho file âm thanh nặng, lại hỗ trợ tua tới bất kỳ giây nào mà không cần tải trọn file 90 phút." }
    ],
    ifMissing: [
      "Đảo thứ tự `LPUSH` trước khi lưu MinIO/DB → Race Condition làm Worker báo lỗi hàng loạt.",
      "Không dùng `Presigned URL` có hạn ngắn mà mở bucket MinIO public → ai có link cũng nghe trộm được mọi bài giảng riêng tư.",
      "Không dùng Push FCM mà bắt App hỏi server mỗi 2 giây (Polling) → nóng máy, hao pin và tốn băng thông VPS."
    ],
    oralCheck: [
      "Nhìn Tab 03a và chỉ rõ thứ tự 3 bước bắt buộc ở FastAPI trước khi trả `HTTP 202` (MinIO → Postgres → Redis). Đảo ngược thì lỗi gì?",
      "Tại sao khi sinh viên chạm dòng chữ ở phút thứ 60, loa phát ngay lập tức mà không phải đợi tải hết file 90 phút?",
      "Mất bao lâu từ lúc sinh viên bấm Nộp bài tới lúc App nhận phản hồi? Tại sao không phải 8 phút?"
    ]
  },

  p04_state: {
    pageId: "p04_state",
    tabLabel: "Tab 04 · State Machine (Vòng Đời 5 Trạng Thái & Tự Cứu Hộ)",
    diagramType: "State Machine Diagram (Sơ đồ máy trạng thái hữu hạn & Cơ chế tự phục hồi)",
    howToRead: "Mỗi hộp là **1 trạng thái duy nhất** trong cột `recordings.status` (cùng 1 bước tạm Offline SQLite trên điện thoại). Mũi tên chỉ rõ **đường chuyển trạng thái hợp lệ duy nhất** — đặc biệt chú ý mũi tên đỏ đứt nét của **Cron Cứu Hộ (`>15p`)** và đường vòng xanh của nút **[Thử lại]**!",
    structure: [
      { name: "Trạng thái trước Server (Offline SQLite trên App)", role: "Khi giảng đường mất 4G, file nén `.m4a` nằm tạm an toàn trên điện thoại; có mạng tự đẩy kèm `client_uuid`." },
      { name: "5 Trạng Thái Cứng Trong Postgres (`uploading → queued → processing → done / failed`)", role: "Khóa bằng PostgreSQL ENUM `recording_status` — server tự ép chuyển bước, tuyệt đối không cho client tự gửi `status='done'`." },
      { name: "Chốt Tự Cứu Hộ 1 — Cronjob VPS (`APScheduler` 5p/lần)", role: "Quét tìm bài `status = 'processing' AND updated_at < NOW() - INTERVAL '15 minutes'` (do PC GPU cúp điện hoặc `kill -9` không kịp chạy `except`) → ép hạ cánh về `failed`." },
      { name: "Chốt Tự Cứu Hộ 2 — Nút `[Thử lại]` (`POST /recordings/{id}/retry`)", role: "Chỉ cho phép gọi khi bài đang ở `failed`: giữ nguyên file âm thanh đã cất trên MinIO, đổi trạng thái về `queued` và thả vé mới vào Redis → **không cần upload lại file!**" }
    ],
    flowSteps: [
      "1. Đường đẹp (Happy Path): `uploading` → (lên MinIO + Redis) → `queued` → (Worker BRPOP) → `processing` → (ACID 4 bảng xong) → `done` (Đích cuối).",
      "2. Nhánh lỗi êm (Code Python bắt được lỗi): Đang ở `processing` gặp lỗi mạng/JSON → khối `try/except` ROLLBACK DB, xả VRAM, ghi `error_message` → chuyển về `failed`.",
      "3. Nhánh sập nguồn đột ngột (Crash / Cúp điện GPU): `except` KHÔNG kịp chạy → bài bị treo mãi ở `processing` → tối đa 15 phút sau, **Cron trên VPS** phát hiện `updated_at > 15p` → kéo về `failed`.",
      "4. Nhánh hồi sinh: Sinh viên mở bài thấy nút **[Thử lại]** → bấm 1 chạm → `failed → queued` → Worker chạy lại từ file cũ trên MinIO."
    ],
    tradeoffs: [
      { pick: "Chốt cứng 5 trạng thái + Kiểm tra điều kiện chuyển (`WHERE status = 'failed'` mới cho `/retry`)", skip: "Cho phép nhảy tự do giữa mọi trạng thái hoặc chỉ dùng 2 trạng thái `pending / done`", why: "Nếu không có `processing`, 2 worker có thể tranh nhau chạy 1 bài; nếu không khóa điều kiện `/retry`, bấm đúp nút Thử lại khi đang chạy sẽ đẻ 2 job đốt cháy 8GB VRAM!" },
      { pick: "Mốc timeout cứu hộ 15 phút tính theo `updated_at` (khi bắt đầu `processing`)", skip: "Đặt timeout 2 phút hoặc tính theo `created_at`", why: "File 90 phút chạy 4 Trạm mất ~5–8 phút → đặt 2p sẽ giết oan bài đang chạy; tính theo `created_at` sẽ giết oan bài xếp hàng chờ 20p mới tới lượt!" }
    ],
    ifMissing: [
      "Thiếu Cron Cứu Hộ trên VPS → PC GPU ở nhà cúp điện 1 lần là bài giảng kẹt ở vòng xoay 'Đang xử lý' vĩnh viễn tới đời sau.",
      "Thiếu nút `/retry` tái sử dụng file trên MinIO → lỗi 1 lần bắt sinh viên upload lại file 50MB qua 4G (hoặc mất luôn nếu đã xóa máy).",
      "Thiếu điều kiện khóa chuyển trạng thái (`failed → queued`) → sinh viên bấm spam nút Thử lại đẩy 10 vé trùng vào hàng đợi."
    ],
    oralCheck: [
      "Đọc thuộc 5 trạng thái chính xác của `recording_status` theo thứ tự!",
      "Khi PC GPU bị rút dây điện giữa chừng (`kill -9`), tại sao khối `try/except` trong Python vô dụng và ai là người cứu bài giảng đó?",
      "Tại sao nút `[Thử lại]` không bắt sinh viên phải upload lại file âm thanh?"
    ]
  },

  p03b_seq_auth: {
    pageId: "p03b_seq_auth",
    tabLabel: "Tab 03b · Sequence (Auth Argon2/JWT & Thanh Toán HMAC)",
    diagramType: "Sequence Diagram (2 luồng bảo mật sống còn: Xác thực người dùng [MVP] & Đối soát tiền tệ [GĐ 4])",
    howToRead: "Tab chia làm **2 nửa trên–dưới tách biệt hoàn toàn**: **Nửa trên (Phần A — LÀM NGAY Ở TASK 02)** là luồng Đăng nhập Argon2id + JWT + Đăng ký thiết bị FCM; **Nửa dưới (Phần B — GĐ 4)** là luồng Thanh toán MoMo/VNPay + Xác thực chữ ký Webhook HMAC-SHA256.",
    structure: [
      { name: "Phần A · Đăng nhập & Cấp Thẻ JWT (`Task 02` — MVP)", role: "Chuẩn hóa `email.lower().strip()` → đối chiếu mật khẩu bằng `Argon2id` → kiểm tra `deactivated_at IS NULL` → cấp `Access Token` (ngắn) + `Refresh Token` (lưu Redis TTL để thu hồi khi Logout)." },
      { name: "Phần A · Đăng ký thiết bị FCM lũy đẳng (`POST /auth/devices`)", role: "App gửi `push_token` sau khi Login → dùng `INSERT ... ON CONFLICT (push_token) DO UPDATE` để gọi 10 lần hay đổi tài khoản trên cùng máy vẫn sạch, không lỗi 500." },
      { name: "Phần B · Thanh toán & Webhook HMAC (`GĐ 4` — Hậu MVP)", role: "Server tạo đơn `pending` → sinh viên trả tiền trên MoMo/VNPay → Cổng thanh toán gọi ngầm Webhook về server kèm chữ ký `HMAC-SHA256` để kích hoạt VIP." }
    ],
    flowSteps: [
      "1. (MVP) App gửi `POST /api/v1/auth/login` (`email`, `password`) qua HTTPS.",
      "2. (MVP) Backend chuẩn hóa email, tìm `users`, đối chiếu `Argon2id` — sai email hay sai mật khẩu đều trả ĐÚNG 1 câu lỗi chung `401 Sai email hoặc mật khẩu` (chống dò email).",
      "3. (MVP) Đúng mật khẩu → cấp Access Token + lưu Refresh Token vào Redis kèm TTL → App cất vào `SecureStore` (kho mã hóa phần cứng, không lưu `AsyncStorage` thường).",
      "4. (MVP) App gọi ngay `POST /api/v1/auth/devices` kèm `Bearer JWT` để lưu `push_token` bằng UPSERT.",
      "5. (GĐ 4) Thanh toán VIP: Chỉ mở khóa VIP khi nhận **Webhook từ máy chủ ngân hàng** có chữ ký `HMAC-SHA256` hợp lệ VÀ `transaction_id` chưa từng tồn tại (Idempotency) — tuyệt đối không tin màn hình báo thành công trên điện thoại!"
    ],
    tradeoffs: [
      { pick: "Băm mật khẩu bằng `Argon2id`", skip: "Lưu mật khẩu chữ rõ hoặc băm bằng `MD5 / SHA-256`", why: "`SHA-256` chạy quá nhanh (hàng tỷ lần/giây trên GPU nên dò ra mật khẩu trong vài phút); `Argon2id` ép tốn cả CPU lẫn RAM (Memory-hard) là chuẩn mạnh nhất hiện nay." },
      { pick: "Access Token ngắn hạn + Refresh Token quản lý thu hồi trên Redis (TTL)", skip: "Cấp 1 JWT sống 1 năm không có cách thu hồi", why: "JWT thuần là Stateless nên không xóa ngang được; lưu Refresh Token trên Redis giúp bấm Logout hoặc khóa tài khoản là chặn được ngay mà không cần thêm bảng SQL thứ 20." },
      { pick: "Kích hoạt VIP qua Webhook ký `HMAC-SHA256` + kiểm `transaction_id UNIQUE`", skip: "Để App Mobile gọi `POST /upgrade-vip` sau khi trả tiền", why: "Hacker có thể tự gửi giả request `POST /upgrade-vip` lên VIP miễn phí; chữ ký HMAC chứng minh 100% request đến từ MoMo/VNPay và `UNIQUE` chặn bắn đúp." }
    ],
    ifMissing: [
      "Báo lỗi riêng 'Email không tồn tại' vs 'Sai mật khẩu' → hacker quét được toàn bộ danh sách email sinh viên đang dùng app (User Enumeration).",
      "Quên kiểm tra `user_id` lấy từ JWT (lại đi tin `user_id` trong body request) → dính lỗ hổng IDOR nghiêm trọng, ai cũng sửa/xóa được bài của người khác.",
      "Dùng `INSERT` thường cho `user_devices` thay vì UPSERT → sinh viên mở app lại hoặc đổi nick trên cùng 1 điện thoại bị văng lỗi trùng `push_token`."
    ],
    oralCheck: [
      "Tại sao đăng nhập sai phải báo chung 1 câu 'Sai email hoặc mật khẩu' thay vì chỉ rõ sai cái nào?",
      "Làm sao hệ thống thu hồi được phiên đăng nhập khi người dùng bấm Logout dù đang dùng JWT?",
      "Tại sao phải xác thực chữ ký `HMAC-SHA256` và kiểm tra `transaction_id UNIQUE` ở Webhook thanh toán?"
    ]
  },

  p07_flow: {
    pageId: "p07_flow",
    tabLabel: "Tab 07 · Flowchart (Rẽ Nhánh Offline SQLite & Phân Quyền)",
    diagramType: "Flowchart Diagram (Lưu đồ quyết định rẽ nhánh IF / ELSE)",
    howToRead: "Nhìn các **hình thoi (Câu hỏi Đúng / Sai)**! Mỗi hình thoi là 1 quyết định `IF / ELSE` cốt tử trong code: **Nhánh trên** xử lý bài toán *Thu âm & rớt 4G trên điện thoại (Task 10)*, **Nhánh dưới** xử lý *Phân quyền sở hữu IDOR & Giới hạn gói Free vs VIP*.",
    structure: [
      { name: "Cụm hình thoi 1 · Thu âm nền & Kiểm tra mạng 4G (`Task 10`)", role: "Dừng ghi âm → Hỏi `[Có mạng Internet không?]` → **Có:** Upload ngay HTTP 202 · **Không:** Lưu file `.m4a` + metadata vào SQLite máy, bật lắng nghe mạng (`NetInfo`) tự đẩy bù khi có sóng!" },
      { name: "Cụm hình thoi 2 · Chốt chặn Bảo mật & IDOR (`Task 02–04`)", role: "Mọi API vào → `[JWT hợp lệ?]` (Không → `401`) → `[Đúng chủ sở hữu tài nguyên?]` (Không → `403/404`, cấm rò rỉ dữ liệu người khác)." },
      { name: "Cụm hình thoi 3 · Phân luồng Free vs VIP (`GĐ 4`)", role: "Kiểm tra `subscriptions.status = 'active'` → Free giữ audio 30 ngày (Cron tự dọn file cũ, vẫn giữ chữ) · VIP giữ lâu dài, ưu tiên làn hàng đợi & mở khóa Đề thi thử." }
    ],
    flowSteps: [
      "1. Sinh viên bấm Dừng thu âm 90 phút → App nén xong file `.m4a` (~15MB) và gắn sẵn `client_uuid` + giờ thu gốc `recorded_at`.",
      "2. Hình thoi `[Có mạng ổn định?]` → Nếu **KHÔNG** (tầng hầm/giảng đường mất sóng): cất vào bảng hàng đợi `SQLite` cục bộ, báo sinh viên 'Đã lưu an toàn trên máy'.",
      "3. Khi sinh viên ra khỏi lớp có Wi-Fi/4G → App tự quét `SQLite` đẩy bù từng file lên `POST /recordings` kèm `client_uuid`.",
      "4. Nếu đang đẩy dở 95% lại rớt mạng rồi đẩy lại → Server thấy trùng `client_uuid` → trả lại đúng phiếu bài cũ (Idempotent), không chạy AI 2 lần tốn GPU!",
      "5. Ở mọi API đọc/sửa/xóa: Nginx → FastAPI kiểm `JWT` → kiểm `subjects.user_id = current_user.id` → hợp lệ mới cho đi tiếp."
    ],
    tradeoffs: [
      { pick: "Lưu Offline trên điện thoại bằng `SQLite` + File hệ thống + `client_uuid`", skip: "Bắt buộc phải có 4G mới cho bấm ghi âm hoặc chỉ lưu trong RAM app", why: "Lưu RAM bị Android giết app là mất trắng 90 phút bài giảng; SQLite sống bền kể cả khi hết pin sập nguồn điện thoại!" },
      { pick: "Gói Free sau 30 ngày chỉ xóa file audio nặng trên MinIO, GIỮ LẠI toàn bộ chữ Tóm tắt/Mindmap trong Postgres", skip: "Xóa sạch cả bài học sau 30 ngày", why: "File audio tốn 95% dung lượng đĩa (15–50MB/bài), còn chữ chỉ tốn vài KB — giữ chữ giúp sinh viên ôn thi cuối kỳ không bị ức chế mà vẫn tiết kiệm ổ cứng VPS." }
    ],
    ifMissing: [
      "Thiếu `client_uuid` khi làm Offline Sync → mạng chập chờn đẩy đi đẩy lại đẻ ra 3 bài giống hệt nhau đốt sạch GPU.",
      "Chỉ kiểm tra quyền ở màn hình App (ẩn nút Xóa trên FE) mà không kiểm tra ở Backend → ai gọi thẳng API bằng Postman vẫn xóa sạch dữ liệu người khác.",
      "Bỏ quên nhánh `ELSE` (trường hợp rớt mạng / hết dung lượng bộ nhớ máy) → App văng crash im lặng làm mất file thu âm."
    ],
    oralCheck: [
      "Vẽ/kể lại nhánh rẽ `IF / ELSE` ngay sau khi sinh viên bấm Dừng thu âm trong phòng học không có 4G!",
      "Điều gì xảy ra nếu App gửi bù file lên server tới 99% thì rớt mạng, rồi 1 phút sau App gửi lại lần 2?",
      "Gói Free quá 30 ngày bị dọn cái gì và được giữ lại cái gì? Tại sao thiết kế thế?"
    ]
  },

  p05_dflow: {
    pageId: "p05_dflow",
    tabLabel: "Tab 05 · Data Flow (4 Trạm AI & Kỷ Luật 8GB VRAM)",
    diagramType: "Data Flow / AI Pipeline Diagram (Luồng biến đổi dữ liệu qua 4 Trạm AI & Biểu đồ đỉnh VRAM)",
    howToRead: "Đọc tuần tự từ **TRÁI sang PHẢI (Trạm 1 → Trạm 2 → Trạm 3 → Trạm 4 → 1 ACID Transaction)**, đồng thời nhìn **thanh đo VRAM bên dưới mỗi Trạm**: đỉnh cao nhất chỉ **5.7GB / 8GB VRAM** nhờ kỷ luật *chạy nối tiếp + xả sạch VRAM bằng Subprocess*!",
    structure: [
      { name: "Trạm 1 · Silero VAD + Offset Map (CPU · ~0GB VRAM)", role: "Cắt sạch tiếng ồn/im lặng (giảm 30–40% thời lượng thừa) nhưng lập bảng ánh xạ `Offset Map` để quy đổi ngược về **đúng mili-giây gốc** của file bài giảng." },
      { name: "Trạm 2 · PhoWhisper int8 trong Subprocess riêng (~2.0GB VRAM → Xả về 0GB!)", role: "Nghe giọng Việt–Anh bóc chữ kèm mốc thời gian từng câu. Chạy bằng **tiến trình con (`subprocess`)**: xong việc tắt hẳn tiến trình để OS thu hồi 100% 2GB VRAM!" },
      { name: "Trạm 3 · Qwen2.5-7B nén 4-bit (~5.7GB VRAM)", role: "Đọc bản chép thô + **Từ điển thuật ngữ môn học** (`subject_keywords`) để sửa lỗi nghe nhầm tiếng Anh chuyên ngành (VD: 'đô cơ' → 'Docker')." },
      { name: "Trạm 4 · LLM Prompt V5 + Pydantic Validator + Anti-Injection", role: "Sinh trọn 4 đầu ra (*Tóm tắt · Chi tiết · Mindmap JSON · Câu hỏi ôn tập*), bọc lời giảng trong thẻ phân cách chống Prompt Injection và ép khuôn chặt bằng `Pydantic` (sai khuôn tự retry)." },
      { name: "Đích cuối · 1 ACID Transaction (4 Bảng AI) + Dọn `/tmp` trong `finally`", role: "Ghi trọn `transcript_lines`, `ai_outputs`, `recording_questions`, `flagged_segments` + `status='done'` trong 1 lượt; luôn xóa file tạm trong `finally` chống đầy ổ cứng." }
    ],
    flowSteps: [
      "1. Input: File âm thanh `.m4a` (~15MB, 60–90 phút) tải từ MinIO vào `/tmp/<uuid>.m4a` + danh sách `subject_keywords` từ Postgres.",
      "2. Trạm 1 (`Silero VAD`): Lọc ra chỉ các đoạn có tiếng giảng viên nói + sinh bảng `Offset Map` (thời gian nén ↔ thời gian gốc).",
      "3. Trạm 2 (`PhoWhisper int8` subprocess): Chép lời từng đoạn + cộng lại `Offset Map` ra mốc mili-giây gốc → tắt subprocess → **VRAM về 0GB**!",
      "4. Trạm 3 (`Qwen2.5-7B 4-bit`, 5.7GB VRAM): Dọn lỗi chính tả, sửa thuật ngữ chuyên ngành dựa trên từ điển môn học, đánh dấu đoạn nghe mờ vào `flagged_segments`.",
      "5. Trạm 4 (`Prompt V5` + `Pydantic`): Sinh JSON 4 đầu ra chuẩn xác; kiểm tra hợp lệ bằng Pydantic Schema → mở `BEGIN ... COMMIT` ghi 4 bảng + đổi `status = 'done'` → `finally` xóa file `/tmp`."
    ],
    tradeoffs: [
      { pick: "Chạy Trạm 2 (`PhoWhisper`) trong `subprocess` riêng rồi tắt hẳn để xả VRAM", skip: "Gọi `del model; torch.cuda.empty_cache()` trong cùng 1 tiến trình Python", why: "PyTorch/CTranslate2 giữ lại bộ nhớ phân mảnh trong CUDA allocator khiến Trạm 3 (`5.7GB`) nạp lên bị văng lỗi `CUDA Out of Memory (OOM)` trên card 8GB! Tắt subprocess ép hệ điều hành trả sạch 100% VRAM." },
      { pick: "Nén model 4-bit (`Quantization`) & Chạy tuần tự 4 Trạm (Workflow cố định)", skip: "Nạp bản gốc FP16 (14GB) hoặc dùng AI Agent tự suy luận nhiều vòng", why: "Card 8GB không thể chứa FP16 14GB; và Workflow cố định giúp thời gian chạy ổn định (≤10p), dễ debug từng trạm, chi phí AI ~0đ." },
      { pick: "Lập bảng `Offset Map` ở Trạm 1", skip: "Cắt khoảng lặng rồi đưa thẳng vào Trạm 2 mà không nhớ vị trí cũ", why: "Không có `Offset Map`, mốc thời gian câu nói bị co ngắn lại → sinh viên chạm vào chữ phút 40 nhưng loa lại nhảy về phút 25!" }
    ],
    ifMissing: [
      "Quên `subprocess` xả VRAM giữa Trạm 2 và Trạm 3 → `2.0GB + 5.7GB + overhead > 8GB` → sập `CUDA OOM` ngay bài giảng đầu tiên!",
      "Quên `Offset Map` sau khi cắt im lặng → tính năng đắt giá nhất 'Chạm chữ tua loa chuẩn mili-giây' bị lệch hoàn toàn!",
      "Không bọc `Pydantic` + không dùng `finally` xóa `/tmp` → AI trả sai dấu phẩy làm sập App Mobile, còn `/tmp` đầy 100% ổ cứng sau 1 tuần."
    ],
    oralCheck: [
      "Nhìn Tab 05: Tại sao `2.0GB` (Trạm 2) + `5.7GB` (Trạm 3) chạy được trên card 8GB mà không bị `Out of Memory`?",
      "Bảng `Offset Map` ở Trạm 1 sinh ra để giải quyết lỗi gì?",
      "Tại sao Trạm 4 cần cả `Pydantic` lẫn chống `Prompt Injection` khi sinh 4 đầu ra?"
    ]
  },

  p08_deploy: {
    pageId: "p08_deploy",
    tabLabel: "Tab 08 · Deployment (2 Máy VPS + PC GPU & WireGuard VPN)",
    diagramType: "Deployment / Infrastructure Diagram (Sơ đồ triển khai máy vật lý, Container Docker & Mạng bảo mật)",
    howToRead: "Nhìn **2 khung lớn đại diện cho 2 máy thật**: **Bên trái là Máy 1 — VPS CPU 24/7 (~150k/tháng)** chạy 6 container Docker; **Bên phải là Máy 2 — PC GPU 8GB đặt tại nhà** nối sang VPS qua **đường hầm mã hóa WireGuard VPN (`10.8.0.x`)**. Chú ý vùng mạng nội bộ Docker (chấm đứt): chỉ DUY NHẤT cổng `:443` của Nginx lộ ra Internet!",
    structure: [
      { name: "Máy 1 · VPS CPU 24/7 — 6 Container MVP", role: "`ghiam_nginx` (:443 SSL), `ghiam_api` (FastAPI), `ghiam_scheduler` (Cron cứu hộ 5p & Backup 2AM), `ghiam_postgres` (Volume bền), `ghiam_redis` (AOF Volume), `ghiam_minio` (Audio Volume)." },
      { name: "Mạng nội bộ Docker (`internal network`)", role: "Khóa kín Postgres (`5432`), Redis (`6379`), MinIO (`9000`) và FastAPI (`8000`) — bên ngoài Internet tuyệt đối không chọc trực tiếp vào được." },
      { name: "Đường hầm WireGuard VPN (`10.8.0.1 ↔ 10.8.0.2`)", role: "PC GPU ở nhà **chủ động gọi ra VPS** tạo đường hầm riêng mã hóa — KHÔNG cần mua IP tĩnh, KHÔNG phải mở Port trên modem nhà!" },
      { name: "Máy 2 · PC GPU 8GB VRAM (Tại nhà)", role: "Chạy `ghiam_worker` kéo việc qua IP VPN `10.8.0.1` (Redis, MinIO, Postgres). Khi nhà cúp điện, VPS vẫn sống 24/7 nhận đơn bình thường và Cron tự cứu đơn kẹt!" }
    ],
    flowSteps: [
      "1. Internet (4G điện thoại sinh viên) → DNS trỏ tên miền về IP công khai của Máy 1 (VPS) cổng `:443` (HTTPS).",
      "2. `ghiam_nginx` giải mã SSL (Let's Encrypt), chặn file >100MB & Rate Limit → đẩy request qua mạng nội bộ Docker vào `ghiam_api`.",
      "3. `ghiam_api` làm việc với `ghiam_postgres`, `ghiam_redis`, `ghiam_minio` hoàn toàn trong mạng nội bộ Docker (độ trễ <1ms).",
      "4. Máy 2 (PC GPU nhà) bật lên → tự nối `WireGuard VPN` vào VPS (`10.8.0.1`) → kéo vé Redis, tải file MinIO, ghi Postgres xuyên hầm mã hóa.",
      "5. Đêm 2h sáng: `ghiam_scheduler` trên VPS tự chạy `pg_dump` nén toàn bộ 19 bảng sao lưu ra ngoài."
    ],
    tradeoffs: [
      { pick: "Mô hình Lai 2 Máy (VPS rẻ 150k/tháng 24/7 + PC GPU 8GB sẵn ở nhà qua WireGuard)", skip: "Thuê máy chủ GPU trên Cloud 24/7 (~4–10 triệu/tháng) hoặc chạy cả Web lên PC nhà", why: "Tiết kiệm 95% chi phí thuê GPU mà vẫn giữ được độ sẵn sàng 24/7 của VPS (nhà cúp điện sinh viên vẫn đăng nhập, xem bài cũ và nộp bài mới bình thường!)." },
      { pick: "Dùng `WireGuard VPN` (PC GPU chủ động nối ra VPS)", skip: "Mở Port Forwarding trực tiếp trên router Wi-Fi nhà hoặc mở cổng Redis/Postgres ra Internet", why: "Mở cổng modem nhà vừa nguy hiểm (bị tấn công mạng gia đình) vừa hỏng khi nhà mạng đổi IP động (CGNAT); WireGuard mã hóa cực nhanh và xuyên mọi NAT!" },
      { pick: "Gắn `Docker Named Volume` cho Postgres, Redis AOF, MinIO + Multi-stage Dockerfile không chạy `root`", skip: "Lưu dữ liệu ngay trong container không gắn Volume", why: "Không gắn Volume thì mỗi lần `docker compose down` hoặc update code là mất sạch toàn bộ Database và file ghi âm của sinh viên!" }
    ],
    ifMissing: [
      "Quên gắn Docker Volume cho Postgres/MinIO → restart/update container là bay màu toàn bộ dữ liệu thật!",
      "Mở cổng Redis (`6379`) hoặc Postgres (`5432`) thẳng ra `0.0.0.0` trên VPS → bị bot đào coin và ransomware chiếm sạch trong vài giờ.",
      "Không tách `ghiam_scheduler` lên VPS và không backup 2AM → hỏng ổ cứng VPS là mất trắng sản phẩm không khôi phục được."
    ],
    oralCheck: [
      "Nhìn Tab 08: Nếu PC GPU ở nhà bị cúp điện lúc 2h chiều, sinh viên mở App có xem lại bài cũ và nộp bài mới được không? Tại sao?",
      "Tại sao ta dùng WireGuard VPN để PC GPU nối ra VPS thay vì mở cổng trên modem nhà?",
      "Trong 6 container trên VPS, duy nhất container nào được mở cổng ra Internet, và 3 kho nào bắt buộc phải gắn Docker Volume bền?"
    ]
  },

  p00_master: {
    pageId: "p00_master",
    tabLabel: "Tab 00 · Master Map (Bản Đồ Tổng Toàn Dự Án 12 Tab)",
    diagramType: "Architecture Master Index (Bản đồ điều hướng 4 tầng nối 12 Tab thiết kế sang 12 Task code thật)",
    howToRead: "Đọc từ **TRÁI sang PHẢI qua 4 Cột lớn**: **Cột 1 (Nghiệp vụ & Phạm vi)** → **Cột 2 (Kiến trúc & Luồng chạy)** → **Cột 3 (Database & Triển khai 2 máy)** → **Cột 4 (Ánh xạ thẳng sang thư mục Code thật `database/`, `backend/`, `worker/`, `mobile/`)**. Mọi ô đều bấm nhảy thẳng sang Tab chi tiết tương ứng!",
    structure: [
      { name: "Tầng 1 · Nghiệp vụ & Phạm vi (PRD → Tab 06 → Tab 07)", role: "Trả lời câu hỏi **LÀM CÁI GÌ?** và **KHÔNG LÀM GÌ?** (Cắt MVP 12 Task, luồng Offline SQLite & luật Free/VIP)." },
      { name: "Tầng 2 · Kiến trúc & Hành vi động (Tab 01 → Tab 03a/03b → Tab 04 → Tab 05)", role: "Trả lời câu hỏi **CHẠY NHƯ THẾ NÀO?** (9 khối tổng thể, Sequence HTTP 202, Auth Argon2/JWT, State Machine 5 trạng thái, 4 Trạm AI ≤5.7GB VRAM)." },
      { name: "Tầng 3 · Dữ liệu & Hạ tầng (Tab 02/02a/02b → Tab 08)", role: "Trả lời câu hỏi **LƯU Ở ĐÂU & ĐẶT MÁY Ở ĐÂU?** (5 Cụm 19 Bảng SQL-First, 2 máy VPS + PC GPU qua WireGuard VPN)." },
      { name: "Tầng 4 · Ánh xạ sang Code thật (12 Task MVP: `BE → AI → FE → DEPLOY`)", role: "Khóa nguyên tắc: **Không có khối nào trên bản vẽ bị bỏ rơi ngoài code, và không có dòng code thừa nào ngoài bản vẽ** (xong Task nào đổi viền nét đứt → viền liền!)." }
    ],
    flowSteps: [
      "1. Khi cần nhớ lại mục tiêu/phạm vi → nhìn Cột 1 (`Tab 06 Story Map` & `Tab 07 Flowchart`).",
      "2. Khi bắt đầu code 1 API hoặc module Backend/AI → nhìn Cột 2 (`Tab 01`, `03a`, `03b`, `04`, `05`) để vẽ Flowchart/Sequence khớp 100%.",
      "3. Khi viết SQL/Repository hoặc cấu hình Docker/VPS → nhìn Cột 3 (`Tab 02a`, `02b`, `08`).",
      "4. Khi code xong 1 Task (Task 01 → 12) → quay lại đối chiếu Cột 4 và đổi viền nét đứt thành **viền liền** để bản vẽ luôn sống cùng code thật!"
    ],
    tradeoffs: [
      { pick: "Dùng 1 Tab 00 Master Map làm 'Mục lục sống' nối tất cả 11 Tab còn lại sang cây thư mục code", skip: "Vẽ 12 file rời rạc không có bản đồ tổng liên kết", why: "Một hệ thống thật có nhiều góc nhìn (Tĩnh, Động, Dữ liệu, Hạ tầng); Tab 00 giúp não bạn (và đồng đội/nhà tuyển dụng) nhìn 10 giây hiểu ngay toàn bộ dự án!" },
      { pick: "Quy ước trực quan: Viền nét đứt = Đã thiết kế chưa code · Viền liền = Đã code & test xanh", skip: "Vẽ xong System Design rồi cất vào tủ không bao giờ đụng lại lúc code", why: "Biến System Design thành bản đồ thi công sống — nhìn vào sơ đồ biết ngay dự án đã hoàn thành bao nhiêu %." }
    ],
    ifMissing: [
      "Không có Master Map nối thiết kế với code → tài liệu thiết kế đi 1 đằng, code đi 1 nẻo sau 1 tuần.",
      "Chỉ vẽ 1 sơ đồ kiến trúc (Tab 01) mà thiếu góc nhìn Động (Sequence/State) và Dữ liệu (ERD) → tới lúc code mới vỡ lẽ không biết lưu cột nào, xử lý lỗi ra sao."
    ],
    oralCheck: [
      "Hãy thử thuyết trình toàn bộ dự án App Ghi Âm AI trong **2 phút** chỉ bằng cách nhìn vào Tab 00 Master Map!",
      "Chỉ ra 4 góc nhìn khác nhau của System Design (Nghiệp vụ · Tĩnh · Động · Dữ liệu/Triển khai) tương ứng với các Tab nào?",
      "Sẵn sàng bước vào `BE → AI → FE → DEPLOY` (12 Task MVP) chưa? Mỗi khi xong 1 Task bạn cần cập nhật gì trên bản vẽ?"
    ]
  }
};
