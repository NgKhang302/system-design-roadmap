// ============================================================================
// REAL PROJECT REFERENCES (v37 — 9 Tabs chuẩn 3 Nhóm + 19 Bảng SQL + 8 ENUM)
// Auto-synced 1-to-1 from AppGhiAmBaiGiang_SystemDesign_v3.0.drawio & 001_schema.sql
// ============================================================================
window.REAL_PROJECT_REFS = {
  "tabs": {
    "p06_story": {
      "id": "p06_story",
      "name": "01. Story Map (Use Case & MVP)",
      "items": [
        {
          "title": "SLICE 1: MVP",
          "bullets": [
            "GIAI ĐOẠN 1",
            "(12 TASK · GỒM TASK 12 DEPLOY)"
          ]
        },
        {
          "title": "SLICE 2: GĐ 2–3",
          "bullets": [
            "GIỮ CHÂN &",
            "THI THỬ RAG"
          ]
        },
        {
          "title": "SLICE 3: GĐ 4–5",
          "bullets": [
            "THU TIỀN &",
            "MỞ RỘNG"
          ]
        },
        {
          "title": "1. ĐẦU KỲ & TRƯỚC BUỔI HỌC",
          "bullets": [
            "Tạo cây Môn học một lần duy nhất"
          ]
        },
        {
          "title": "2. NGỒI TRONG GIẢNG ĐƯỜNG (90p)",
          "bullets": [
            "Bấm thu âm và tập trung nghe giảng"
          ]
        },
        {
          "title": "3. SAU BUỔI HỌC (XEM & TUA LOA)",
          "bullets": [
            "Đọc 4 Tab & đối chiếu đoạn khó hiểu"
          ]
        },
        {
          "title": "4. HỌC NHÓM & ÔN THI CUỐI KỲ",
          "bullets": [
            "Chia sẻ nhóm lớp & luyện đề cả môn"
          ]
        },
        {
          "title": "1. Đăng Nhập & Tạo Môn Học [Task 01–03, 09]",
          "bullets": [
            "🎯 Mục đích: Chuẩn bị tài khoản & danh sách môn học 1 lần đầu kỳ.",
            "① Tài khoản: Đăng ký, đăng nhập nhận thẻ vào cửa (JWT) và lưu mã máy để sau nhận chuông báo (FCM).",
            "② Môn học: Tạo tên môn học + nhập sẵn từ chuyên ngành khó (subject_keywords) để AI nghe chuẩn.",
            "🔧 Nền tảng: Docker 3 kho · 19 bảng SQL · Argon2/JWT · FCM · Bảng users, user_devices, subjects, subject_keywords → Sang Ô 2"
          ]
        },
        {
          "title": "2. [RỦI RO SỐ 1] Thu Âm 90p & Chống Mất File [Task 10]",
          "bullets": [
            "🎯 Mục đích: Ngồi trong giảng đường thu âm 90 phút an toàn tuyệt đối.",
            "① Không bị ngắt: Khóa màn hình bỏ túi vẫn thu bền (Foreground Service), có nút Bookmark đánh dấu chỗ khó.",
            "② Rớt 4G không mất: Nén nhẹ còn ~15MB (.m4a); mất mạng tự giữ trong điện thoại (SQLite), có sóng tự gửi bù.",
            "🔧 Công cụ: Expo (TypeScript) · Android Foreground Service · Nén .m4a (~15MB) · SQLite pending_uploads · Test thật trên máy Android → Sang Ô 3"
          ]
        },
        {
          "title": "3. AI Sinh 4 Tab, Chạm Chữ Tua Loa & Cứu Lỗi [Task 04–08, 11]",
          "bullets": [
            "🎯 Mục đích: Biến buổi giảng 90 phút thành tài liệu ôn bài siêu nhanh.",
            "① Ra đủ 4 Tab: Tóm tắt · Chi tiết · Mindmap · 10 câu hỏi ôn tập (nghe chuẩn cả tiếng Việt lẫn tiếng Anh).",
            "② Tiện & An toàn: Bấm vào chữ nào loa phát đúng giây đó; tô vàng đoạn ồn; có nút [Báo sai] và [Thử lại].",
            "🔧 Công cụ: HTTP 202 · Redis · 4 Trạm AI · Presigned URL 60p · HTTP Range · Cron 5p cứu kẹt · Cam kết xong ≤ 10 phút"
          ]
        },
        {
          "title": "(Chưa làm ở MVP — khoá cứng phạm vi để ra mắt nhanh trong 6–8 tuần)",
          "bullets": []
        },
        {
          "title": "━━ RELEASE CUT · KHOÁ CỨNG PHẠM VI RA MẮT MVP (100 SINH VIÊN ĐẦU TIÊN) ━━",
          "bullets": []
        },
        {
          "title": "Đính Kèm Slide PDF [Làm ở GĐ 2]",
          "bullets": [
            "🎯 Mục đích: Xem slide của thầy kèm đúng giọng thầy giảng trang đó.",
            "Cách hoạt động: Sinh viên tải file PDF lên → AI tự ghép từng trang slide khớp với câu giảng (bảng slides & slide_pages).",
            "📌 GĐ 2 (Sau MVP) · Kho MinIO lưu PDF · Bảng slides & slide_pages (khớp câu qua matched_segment_id)"
          ]
        },
        {
          "title": "Bản iPhone (iOS) & Nhắc Ôn 8h Sáng [GĐ 2–3]",
          "bullets": [
            "🎯 Mục đích: Mở rộng sang iPhone, nhắc ôn câu sai & nhắc trước buổi học kế tiếp.",
            "Cách hoạt động: 8:00 AM nhắc ôn câu sắp quên (Spaced Repetition) & nhắc trước giờ học (Smart Reminder theo recorded_at).",
            "📌 GĐ 2–3 (Sau MVP) · Build iOS từ Expo · Cron 8:00 AM (next_review_at) & Smart Reminder (recorded_at)"
          ]
        },
        {
          "title": "Chia Sẻ Link Web & Thi Thử 40–60 Câu [GĐ 2–3]",
          "bullets": [
            "🎯 Mục đích: Gửi tóm tắt cho bạn cùng lớp & luyện đề tổng hợp cuối kỳ.",
            "Cách hoạt động: Link Web chỉ hiện tóm tắt (ẩn 100% file ghi âm gốc & lời giảng thô); AI gom 10–15 buổi sinh đề 40–60 câu (Qdrant).",
            "📌 GĐ 2–3 (Sau MVP) · Web SPA Zero Raw Audio (share_token) · Kho Vector Qdrant :6333 · Bảng exams & exam_questions"
          ]
        },
        {
          "title": "Làn Ưu Tiên Cho Khách VIP Mùa Thi [GĐ 4]",
          "bullets": [
            "🎯 Mục đích: Giúp người trả tiền được AI chạy trước vào tuần cao điểm ôn thi.",
            "Cách hoạt động: Tách thêm 1 hàng đợi ưu tiên trên Redis (Priority Queue) chạy trước làn Free.",
            "📌 GĐ 4 (Sau MVP) · Redis 2 làn Priority Queue (VIP chạy trước Free) · Kiểm tra gói từ bảng subscriptions"
          ]
        },
        {
          "title": "Xuất Tài Liệu Ra File PDF / Word [GĐ 4]",
          "bullets": [
            "🎯 Mục đích: Tải trọn bộ ghi chú và câu hỏi cả môn ra file đẹp để in ôn thi.",
            "Cách hoạt động: Quyền lợi mở khóa riêng cho sinh viên mua gói Học kỳ.",
            "📌 GĐ 4 (Sau MVP) · Xuất từ bảng ai_outputs & recording_questions · Khóa quyền theo gói Học kỳ VIP"
          ]
        },
        {
          "title": "4 Gói VIP (49k · 149k · 279k · Nhóm 399k) [GĐ 4–5]",
          "bullets": [
            "🎯 Mục đích: Thu tiền tự động khi Free vượt hạn mức (15 buổi/tháng · 5 câu/buổi từ GĐ 2+) & bán theo nhóm/trường.",
            "Cách hoạt động: Quét QR MoMo/VNPay → ngân hàng báo ngầm (Webhook HMAC) → tự bật VIP cá nhân hoặc nhóm 4 bạn.",
            "📌 GĐ 4–5 (Sau MVP) · Tháng 49k · Học kỳ 149k · Năm 279k · Nhóm 399k · Webhook HMAC-SHA256 · RESTRICT"
          ]
        }
      ]
    },
    "p01_userflow": {
      "id": "p01_userflow",
      "name": "02. User Flow (Màn Hình App Mobile)",
      "items": [
        {
          "title": "LUỒNG LÕI MVP — 5 MÀN HÌNH ANDROID (TASK 09 → TASK 11 · mobile/src/features/ KHÔNG IMPORT CHÉO)",
          "bullets": []
        },
        {
          "title": "MÀN 1 · Đăng Nhập / Đăng Ký📁 features/auth/ · Task 09",
          "bullets": [
            "• Mở App: Đọc JWT trong SecureStore → còn hạn nhảy thẳng Màn 2.",
            "• Chưa login: Form Email + Mật khẩu (báo lỗi chung 'Sai email hoặc mật khẩu').",
            "• Sau đăng nhập: Lưu Access/Refresh JWT & tự gọi ngầm POST /devices gửi FCM Token.",
            "API: POST /auth/register · /auth/login · /devices"
          ]
        },
        {
          "title": "MÀN 2 · Danh Sách Môn & Từ Điển AI📁 features/subjects/ · Task 09",
          "bullets": [
            "• Cây môn học: Xem danh sách môn theo học kỳ (VD: Giải tích 2), bấm [+ Tạo môn].",
            "• Từ điển thuật ngữ: Thêm từ chuyên ngành (VD: backpropagation, cash flow) nạp cho AI đỡ nghe nhầm.",
            "• Bắt buộc chọn môn trước khi thu để không tạo 20 file vô danh.",
            "API: GET/POST /subjects · /subjects/{id}/keywords"
          ]
        },
        {
          "title": "MÀN 3 · Thu Âm Nền 90p & Bookmark📁 features/recording/ · Task 10",
          "bullets": [
            "• Bấm [● Ghi âm]: Bật Foreground Service ghim đồng hồ đếm trên thanh thông báo → tắt màn hình vẫn thu 90p.",
            "• Trong giờ học: Bấm [⭐ Đánh dấu] lưu mốc giây đoạn khó hiểu; nén nhẹ .m4a (~15MB).",
            "• Hết giờ: Bấm [■ Dừng & Nộp] → xác nhận tên buổi → kiểm sóng 4G/Wi-Fi.",
            "Local: Foreground Service · .m4a · SQLite Offline"
          ]
        },
        {
          "title": "MÀN 4 · Danh Sách Buổi (5 Trạng Thái)📁 features/recording/ · Task 10–11",
          "bullets": [
            "• Hiện trạng thái live: uploading → queued → processing → done ✅ / failed ⚠️.",
            "• Nếu processing: Hiện 'AI đang xử lý 6–8p — bạn có thể tắt app'.",
            "• Nếu failed: Hiện nút [↻ Thử lại] gọi POST /retry không cần thu lại.",
            "API: GET /subjects/{id}/recordings · POST /retry"
          ]
        },
        {
          "title": "MÀN 5 · Chi Tiết 4 Tab AI & Tua Loa📁 features/lecture-detail/ · Task 11",
          "bullets": [
            "• 4 Tab học tập: 1. Tóm tắt · 2. Chi tiết (có mốc [12:34]) · 3. Mindmap · 4. Câu hỏi ôn.",
            "• Audio Sync: Chạm bất kỳ dòng chữ nào → loa tua thẳng đúng mili-giây qua Presigned URL + HTTP Range.",
            "• Sửa sai AI: Bấm [🚩 Báo chữ sai] gửi POST /reports góp từ cho từ điển.",
            "API: GET /recordings/{id} · POST /reports"
          ]
        },
        {
          "title": "Có mạng",
          "bullets": [
            "4G / Wi-Fi?"
          ]
        },
        {
          "title": "📥 HÀNG ĐỢI OFFLINE (SQLite trên máy · Task 10)",
          "bullets": [
            "• Ghi nháp file .m4a + client_uuid chống trùng vào SQLite.",
            "• Hiện badge 'Chờ có sóng sẽ tự gửi bù' — có mạng tự retry (10s → 30s → 2p) tới khi nhận HTTP 202 mới xóa nháp!"
          ]
        },
        {
          "title": "🔔 THÔNG BÁO ĐẨY PUSH FCM (Google Firebase · Task 11)",
          "bullets": [
            "• Sau 6–8 phút AI chạy xong (kể cả khi sinh viên đã khóa màn hình bỏ túi), điện thoại rung chuông:",
            "'Buổi 7 Giải tích 2 đã sẵn sàng!' → Chạm vào thông báo mở thẳng Màn 5 (4 Tab AI)!"
          ]
        },
        {
          "title": "⛔ KHÓA PHẠM VI MVP — 3 LUỒNG MÀN HÌNH MỞ RỘNG CHỜ GIAI ĐOẠN 2 → 4 (CẤM CODE TRƯỚC KHI XONG 12 TASK MVP)",
          "bullets": []
        },
        {
          "title": "GĐ 2 · Nút [Chia Sẻ] → Web SPA🌐 Flow 2 Notion · Không cần login",
          "bullets": [
            "• Từ Màn 5 bấm [Chia sẻ] → sinh share_token mở trên Zalo/Trình duyệt.",
            "• Chỉ hiện Tóm tắt, Mindmap, Câu hỏi — khóa 100% file ghi âm gốc (Zero Raw Audio).",
            "GĐ 2 · Chưa code ở MVP"
          ]
        },
        {
          "title": "GĐ 3 · Phòng Thi Thử Cuối Kỳ (RAG) & Nhắc Ôn📝 Flow 3 Notion · Qdrant Vector DB",
          "bullets": [
            "• Từ Màn 2 bấm [Tạo đề thi thử] gom 10–15 buổi học sinh 40–60 câu đếm ngược 60p.",
            "• Nộp bài → chấm điểm + chỉ rõ chương yếu (weak_chapters_json) + nhắc ôn câu sai sau 3 ngày.",
            "GĐ 3 · Chưa code ở MVP"
          ]
        },
        {
          "title": "GĐ 4 · Màn Paywall Gói VIP & Thanh Toán Ví💎 Flow 4 Notion · MoMo / VNPay",
          "bullets": [
            "• Chạm giới hạn Free (15 buổi/tháng hoặc đề thi thử) → mở bảng giá: 49k · 149k (Kỳ) · 279k · 399k (Nhóm 4).",
            "• Chuyển ví MoMo/VNPay QR → chỉ mở VIP sau khi Server nhận Webhook HMAC-SHA256.",
            "GĐ 4 · Chưa code ở MVP"
          ]
        }
      ]
    },
    "p07_flow": {
      "id": "p07_flow",
      "name": "03. Flowchart (Offline 4G & IDOR)",
      "items": [
        {
          "title": "LUỒNG A: ĐỒNG BỘ FILE ÂM THANH OFFLINE TRÊN ĐIỆN THOẠI (TASK 10)",
          "bullets": []
        },
        {
          "title": "LUỒNG B: PHÂN QUYỀN CHỦ SỞ HỮU (IDOR) & LỌC ZERO RAW AUDIO (TASK 03, 07 & GĐ 2)",
          "bullets": []
        },
        {
          "title": "Sinh viên bấm [Dừng ghi âm]",
          "bullets": []
        },
        {
          "title": "Bước 1: Nén Nhỏ File Ngay Trên Điện Thoại",
          "bullets": [
            "🎯 Mục đích: Nén buổi học 90p từ ~500MB xuống chỉ ~15MB (.m4a) và lưu giờ thu thật (recorded_at).",
            "🔧 Công cụ: Bộ nén âm thanh trên App (Expo) · Chuẩn .m4a (24–32kbps) ~15MB · Chốt giờ gốc recorded_at (UTC)"
          ]
        },
        {
          "title": "Có kết nối",
          "bullets": [
            "Wi-Fi / 4G?"
          ]
        },
        {
          "title": "Cất Tạm Vào Bộ Nhớ Máy (SQLite)",
          "bullets": [
            "🎯 Mục đích: Mất sóng 4G → giữ nguyên file, môn học & Bookmark (→ flagged_segments) trên máy; vừa có mạng lại tự đẩy bù!",
            "🔧 Công cụ: SQLite (pending_uploads: file_path, subject_id, recorded_at, client_uuid) · Có sóng đẩy ngay sang Bước 2"
          ]
        },
        {
          "title": "Bước 2: Gửi File Lên Server",
          "bullets": [
            "🎯 Mục đích: Gửi file nén .m4a + mã môn + thẻ JWT + mã chống trùng (client_uuid) tới POST /api/v1/recordings/upload.",
            "🔧 API: POST /api/v1/recordings/upload (multipart/form-data + Bearer JWT + client_uuid chống nộp đúp)"
          ]
        },
        {
          "title": "Server trả về",
          "bullets": [
            "HTTP 202?"
          ]
        },
        {
          "title": "Giữ Nguyên File & Chờ Gửi Lại Từ Từ",
          "bullets": [
            "🎯 Mục đích: Mạng yếu/Server bận → KHÔNG xóa file! Chờ giãn dần 10s → 30s → 2p (Backoff) rồi gửi lại.",
            "🔧 Chiến lược: Exponential Backoff (chờ 10s → 30s → 2p) · Chống tốn pin & chống spam sập Server (Retry Storm)"
          ]
        },
        {
          "title": "Bước 3: Nhận 'Đã Nhận 202' → Mới Xóa Bản Nháp",
          "bullets": [
            "🎯 Mục đích: Chắc chắn Server đã giữ file an toàn mới xóa file tạm / bản nháp SQLite (nếu có), rồi chờ chuông FCM!",
            "🔧 Luật an toàn: Chỉ xóa file tạm & DELETE SQLite (nếu có) SAU KHI nhận đúng HTTP 202 · Lưu recording_id chờ FCM"
          ]
        },
        {
          "title": "Hoàn tất gửi bài an toàn",
          "bullets": []
        },
        {
          "title": "Yêu cầu mở xem nội dung buổi học",
          "bullets": []
        },
        {
          "title": "Gọi qua cổng",
          "bullets": [
            "API nào?"
          ]
        },
        {
          "title": "JWT hợp lệ &",
          "bullets": [
            "đúng chủ môn?"
          ]
        },
        {
          "title": "Chặn Đứng Kẻ Lạ: Báo Lỗi 401 / 403",
          "bullets": [
            "🎯 Mục đích: Chưa đăng nhập hoặc thẻ JWT hết hạn → chặn 401. Cố đổi ID xem trộm bài bạn khác (IDOR) → chặn 403!",
            "🔧 Mã lỗi: 401 Unauthorized (thiếu/hết hạn JWT) · 403 Forbidden (sai chủ subjects.user_id — chặn IDOR 100%)"
          ]
        },
        {
          "title": "Đúng Chính Chủ Mở Trên App",
          "bullets": [
            "🎯 Mục đích: Trả đầy đủ 4 Tab học bài + từng dòng chữ tua loa + Link nghe tạm 60 phút từ MinIO.",
            "🔧 API: GET /api/v1/recordings/{id} · Trả 4 bảng AI + transcript_lines + Presigned URL 60p (HTTP Range tua loa)"
          ]
        },
        {
          "title": "Mã share_token",
          "bullets": [
            "có tồn tại?"
          ]
        },
        {
          "title": "Link Không Tồn Tại: Báo Lỗi 404",
          "bullets": [
            "🎯 Mục đích: Sai mã chia sẻ → trả 404 + Nginx giới hạn tốc độ bấm (Rate Limit) chặn tool tự động dò link!",
            "🔧 Mã lỗi: 404 Not Found · Kết hợp Nginx Rate Limit chặn tool tự động dò quét share_token (Brute-force)"
          ]
        },
        {
          "title": "Bộ Lọc Bảo Vệ Giọng Thầy (Zero Raw Audio) [GĐ 2]",
          "bullets": [
            "🎯 Mục đích: Chỉ lấy Tóm tắt & Câu hỏi — cắt bỏ 100% file ghi âm gốc & lời thô ngay tại Server!",
            "🔧 API: GET /api/v1/share/{share_token} (GĐ 2) · Chỉ SELECT ai_outputs & recording_questions · Cắt sạch audio tại Server"
          ]
        },
        {
          "title": "Trả JSON đúng phạm vi quyền hạn",
          "bullets": []
        }
      ]
    },
    "p05_dflow": {
      "id": "p05_dflow",
      "name": "04. AI Pipeline (4 Trạm · 8GB VRAM)",
      "items": [
        {
          "title": "BƯỚC 01",
          "bullets": [
            "LỌC IM LẶNG (VAD)"
          ]
        },
        {
          "title": "BƯỚC 02",
          "bullets": [
            "BÓC CHỮ VIỆT-ANH"
          ]
        },
        {
          "title": "BƯỚC 03",
          "bullets": [
            "DỌN TỪ ĐỆM"
          ]
        },
        {
          "title": "BƯỚC 04",
          "bullets": [
            "PROMPT V5 (4 ĐẦU RA)"
          ]
        },
        {
          "title": "BƯỚC 05",
          "bullets": [
            "PYDANTIC & LƯU DB"
          ]
        },
        {
          "title": "TẦNG 1",
          "bullets": [
            "ĐIỀU PHỐI",
            "& VRAM 8GB"
          ]
        },
        {
          "title": "TẦNG 2",
          "bullets": [
            "4 TRẠM AI",
            "XỬ LÝ CHÍNH"
          ]
        },
        {
          "title": "TẦNG 3",
          "bullets": [
            "DỮ LIỆU SẠCH",
            "GHI DATABASE"
          ]
        },
        {
          "title": "Chuẩn Bị Nguyên Liệu",
          "bullets": [
            "🎯 Mục đích: Lấy đủ file âm thanh & từ điển môn trước khi chạy AI.",
            "1. Tải file .m4a (~15MB) từ kho MinIO về ổ tạm /tmp.",
            "2. Đọc danh sách từ khó của môn (subject_keywords) từ Postgres.",
            "🔧 Công cụ: MinIO Client tải .m4a về /tmp + asyncpg SELECT subject_keywords từ PostgreSQL → Đưa vào Trạm 1"
          ]
        },
        {
          "title": "Bí Quyết Không Tràn 8GB VRAM",
          "bullets": [
            "🎯 Mục đích: Giúp card RTX 8GB chạy mượt cả 2 model mà không sập (OOM).",
            "Cách làm: Mở hẳn 1 chương trình con (subprocess) chạy Trạm 2 (~2GB) → bóc xong tắt hẳn chương trình là hệ điều hành trả sạch về 0GB cho Trạm 3 (~5.7GB)!",
            "🔧 Kỹ thuật: Python subprocess (process riêng) · Trạm 2 (~2GB) tắt trả sạch 0GB → Trạm 3 (~5.7GB) · Đỉnh ~5.7GB"
          ]
        },
        {
          "title": "Cắt Nhỏ Bài Dài & Dọn Ổ Tạm",
          "bullets": [
            "🎯 Mục đích: Giúp AI đọc kỹ không sót ý & không làm đầy ổ cứng PC.",
            "1. Cắt khúc: Chia bài 90p thành từng khúc ≤15p để Trạm 4 tóm tắt đủ chi tiết.",
            "2. Dọn rác: Khối finally luôn tự xóa file tạm trong /tmp dù chạy thành công hay lỗi.",
            "🔧 Kỹ thuật: Chunking ≤ 15p chống quên ý giữa bài (Lost in the Middle) · Khối finally luôn dọn sạch /tmp"
          ]
        },
        {
          "title": "Trạm 1: Cắt Đoạn Im Lặng (Silero VAD)",
          "bullets": [
            "🎯 Mục đích: Loại bỏ đoạn thầy viết bảng im lặng & tiếng quạt để AI chạy nhanh hơn.",
            "1. Lọc gọn: Cắt bỏ khoảng lặng >0.5s (giảm 20–30% độ dài), chia cụm nhỏ ≤20s.",
            "2. Giữ đúng giây: Ghi lại bảng quy đổi Offset Map để không bị lệch giây lúc tua loa.",
            "🔧 File: worker/step1_vad.py · Thư viện Silero VAD · Bỏ im lặng > 0.5s · Xuất cụm ≤ 20s + bảng Offset Map"
          ]
        },
        {
          "title": "Trạm 2: Nghe Giọng Ra Chữ (PhoWhisper)",
          "bullets": [
            "🎯 Mục đích: Chép lời bài giảng tiếng Việt xen tiếng Anh kèm mốc mili-giây.",
            "1. Nghe chuẩn: Dùng model VinAI chuyên giọng Việt, mớm từ điển môn vào initial_prompt.",
            "2. Trả mốc giây: Cộng ngược bảng Offset Map về đúng giây gốc của file 90 phút.",
            "🔧 File: worker/step2_asr.py · PhoWhisper (CT2 int8 · ~2.0GB VRAM) · Mớm subject_keywords → Cộng ngược Offset Map"
          ]
        },
        {
          "title": "Trạm 3: Dọn Từ Đệm & Sửa Thuật Ngữ (Qwen2.5-7B 4-bit)",
          "bullets": [
            "🎯 Mục đích: Biến lời nói thô thành văn bản sạch đúng thuật ngữ môn mà KHÔNG xê dịch giây.",
            "1. Làm đẹp & sửa chữ: Bỏ từ đệm ('ờ, à, thì, là'), thêm dấu câu & sửa chữ nghe nhầm theo subject_keywords (temp=0.1).",
            "2. Khóa thời gian: Sửa theo từng mã dòng nên mốc bắt đầu/kết thúc giữ nguyên 100%.",
            "🔧 File: worker/step3_llm_small.py · Qwen2.5-7B 4-bit (~5.7GB VRAM · temp=0.1) · Giữ 100% mốc giây"
          ]
        },
        {
          "title": "Trạm 4: Sinh 4 Tab Học Bài (Prompt V5)",
          "bullets": [
            "🎯 Mục đích: Phân loại content_type & sinh Tóm tắt, Chi tiết, Mindmap, Câu hỏi linh hoạt ([] nếu ít nội dung).",
            "1. An toàn: Chống Prompt Injection (coi Transcript luôn là dữ liệu thô), lọc tên riêng nhạy cảm.",
            "2. 3 mức lỗi ASR: Mức A tự sửa · Mức B viết phương án đoán + flag · Mức C cấm đoán bừa, chỉ đẩy flagged_segments.",
            "🔧 File: worker/step4_llm_main.py · Prompt V5 qua LLM API · content_type · Mức A vs B vs C"
          ]
        },
        {
          "title": "Bước 5: Kiểm Duyệt Khuôn (Pydantic)",
          "bullets": [
            "🎯 Mục đích: Nhân viên KCS kiểm tra kết quả AI trước khi cho lưu vào Database.",
            "1. Đúng khuôn: Bắt buộc đủ 4 phần JSON và đúng kiểu số mili-giây decimal(10,3).",
            "2. Chặn AI bịa: Từ chối ngay nếu AI bịa ra số giây lớn hơn tổng độ dài bài giảng!",
            "🔧 File: worker/schemas.py (Pydantic v2) · Ép kiểu JSON + decimal(10,3) + chặn giây vượt tổng thời lượng"
          ]
        },
        {
          "title": "Đầu Ra 1: Từng Câu Kèm Mốc Giây (Giữ RAM → Bước 5)",
          "bullets": [
            "🎯 Mục đích: Phục vụ chạm chữ nào loa tua đúng câu đó; CHƯA ghi DB sớm để tránh đụng UNIQUE khi [Thử lại].",
            "Ghi DB: Gom cùng Bước 5 ghi vào bảng transcript_lines trong ĐÚNG 1 lượt ACID 4 bảng.",
            "🔧 Đích lưu (chung Bước 5): transcript_lines (1-N · UNIQUE recording_id, order_index) → Tua loa & RAG GĐ 3"
          ]
        },
        {
          "title": "Đầu Ra 2: Ghi ACID Trọn Gói 4 Bảng AI",
          "bullets": [
            "🎯 Mục đích: Chốt sạch toàn bộ kết quả cùng 1 lượt 'được ăn cả ngã về không' rồi mới đổi status='done'.",
            "Lưu 4 bảng: transcript_lines, ai_outputs, recording_questions và flagged_segments trong ĐÚNG 1 ACID Tx.",
            "🔧 Đích lưu: 1 ACID Tx ghi đủ 4 bảng (transcript_lines, ai_outputs, recording_questions, flagged_segments) + status='done'"
          ]
        }
      ]
    },
    "p04_state": {
      "id": "p04_state",
      "name": "05. State Machine (5 Trạng Thái)",
      "items": [
        {
          "title": "GIAI ĐOẠN TRÊN ĐIỆN THOẠI (LOCAL APP & SQLITE — TASK 10)",
          "bullets": []
        },
        {
          "title": "CỘT recordings.status TRONG POSTGRESQL (SERVER — TASK 04–07)",
          "bullets": []
        },
        {
          "title": "VÒNG BẢO VỆ TỰ CỨU HỘ KHI SỰ CỐ & THỬ LẠI (RECOVERY — TASK 07 & TASK 08)",
          "bullets": []
        },
        {
          "title": "Bắt đầu",
          "bullets": []
        },
        {
          "title": "1. Đang Thu Âm Trong Giảng Đường (90p)",
          "bullets": [
            "🎯 Mục đích: Ghi trọn buổi học không bị Android tự tắt app.",
            "• Chạy chế độ ưu tiên (Foreground Service) giữ micro khi khóa màn hình.",
            "• Cho bấm Bookmark đánh dấu giây thầy giảng khó hiểu.",
            "🔧 Thiết bị: App Android (Expo) · Foreground Service + Bookmark · Bấm Dừng → Nén .m4a (~15MB)"
          ]
        },
        {
          "title": "2. Mất 4G → Cất Tạm Vào Máy (SQLite)",
          "bullets": [
            "🎯 Mục đích: Giảng đường tầng hầm rớt sóng cũng tuyệt đối không mất bài.",
            "• Nén gọn còn ~15MB (.m4a), lưu vào bảng pending_uploads trên máy.",
            "• Vừa bắt lại được Wi-Fi/4G là App tự động gửi bù lên Server!",
            "🔧 Thiết bị: SQLite pending_uploads · Lưu file_path, subject_id, recorded_at, client_uuid · Chỉ xóa SAU KHI nhận HTTP 202"
          ]
        },
        {
          "title": "TRẠNG THÁI 1: uploading (Đang Nhận File)",
          "bullets": [
            "🎯 Mục đích: FastAPI đang nhận file từ điện thoại đổ vào kho MinIO.",
            "• Vừa tạo dòng phiếu trong bảng recordings (đánh số buổi MAX+1).",
            "• Chưa thả vé vào Redis nên nếu rớt mạng lúc này cũng không gây lỗi AI.",
            "🔧 Quyền ghi: FastAPI (Task 04) · INSERT recordings (status='uploading', buổi MAX+1) · Đang stream vào MinIO"
          ]
        },
        {
          "title": "TRẠNG THÁI 2: queued (Đang Xếp Hàng Chờ)",
          "bullets": [
            "🎯 Mục đích: File đã cất an toàn trên MinIO, đang chờ máy GPU rảnh tới lượt.",
            "• FastAPI đã thả phiếu việc vào Redis và trả HTTP 202 cho điện thoại đi làm việc khác.",
            "• Màn hình App hiện trạng thái 'Đang chờ AI xử lý'.",
            "🔧 Quyền ghi: FastAPI (Task 04) · Đã PUT MinIO + LPUSH Redis + trả HTTP 202 → Chờ GPU Worker BRPOP"
          ]
        },
        {
          "title": "TRẠNG THÁI 3: processing (Máy GPU Đang Chạy)",
          "bullets": [
            "🎯 Mục đích: PC GPU ở nhà đã rút phiếu ra và đang chạy 4 Trạm AI.",
            "• Vừa nhận việc sẽ cập nhật giờ bắt đầu (updated_at) làm mốc tính giờ cứu hộ.",
            "• Chạy lần lượt: Cắt im lặng → Bóc chữ → Dọn chữ → Sinh 4 Tab.",
            "🔧 Quyền ghi: GPU Worker (Task 05–06) · Cập nhật updated_at = now() · Chạy 4 Trạm AI (~5–8p, giới hạn kẹt: 15p)"
          ]
        },
        {
          "title": "TRẠNG THÁI 4A: done (Đã Xong Hoàn Hảo!)",
          "bullets": [
            "🎯 Mục đích: 4 Tab kết quả đã nằm chắc trong Database, sẵn sàng học bài.",
            "• Ghi đủ 4 bảng AI trong 1 lượt trọn gói (ACID) xong mới đổi sang 'done'.",
            "• Bắn chuông thông báo FCM để sinh viên bấm vào xem & tua loa ngay.",
            "🔧 Quyền ghi: GPU Worker (Task 07) · 1 ACID Tx ghi 4 bảng AI + status='done' + bắn Push FCM → SV mở 4 Tab!"
          ]
        },
        {
          "title": "Nút [Thử Lại] Trên App (Không Cần Gửi Lại File 4G) [Task 07 & 11]",
          "bullets": [
            "🎯 Mục đích: Cho sinh viên bấm chạy lại AI chỉ bằng 1 chạm khi bài bị lỗi.",
            "1. Không tốn 4G: Vì file âm thanh gốc vẫn còn nguyên trên MinIO từ lần đầu.",
            "2. Chống bấm đúp: API chỉ chấp nhận bài đang ở trạng thái 'failed', đổi ngược thành 'queued' rồi thả lại vé vào Redis.",
            "🔧 API: POST /api/v1/recordings/{id}/retry (chỉ nhận status='failed') → Đổi về 'queued' + LPUSH lại Redis"
          ]
        },
        {
          "title": "Đồng Hồ Cứu Hộ Tự Động (Chạy 5 Phút/Lần Trên VPS) [Task 08]",
          "bullets": [
            "🎯 Mục đích: Tự cứu các bài bị kẹt treo nếu PC GPU ở nhà bị cúp điện đột ngột.",
            "1. Tại sao cần: Khi mất điện hoặc máy tắt ngang (kill -9), code Python chết đứng không kịp tự báo lỗi.",
            "2. Cách tự cứu: Mỗi 5 phút VPS quét bài nào đứng ở 'processing' quá 15 phút (theo updated_at) → tự ép về 'failed' để bấm [Thử lại].",
            "🔧 Dịch vụ: ghiam_scheduler (APScheduler 5p/lần) · Quét status='processing' & updated_at quá 15p → Kéo về 'failed'"
          ]
        },
        {
          "title": "TRẠNG THÁI 4B: failed (Dừng Lỗi An Toàn)",
          "bullets": [
            "🎯 Mục đích: Điểm dừng an toàn khi AI lỗi hoặc máy GPU mất điện — không để app xoay vòng mãi.",
            "• Hủy sạch dữ liệu ghi dở (ROLLBACK), giải phóng card GPU, lưu lý do vào error_message.",
            "• Bắn chuông báo lỗi để sinh viên mở App bấm nút [Thử lại] chạy lại từ đầu.",
            "🔧 Quyền ghi: Worker (try/except) hoặc Cron 5p · ROLLBACK DB + ghi error_message · File .m4a gốc vẫn an toàn trên MinIO!"
          ]
        }
      ]
    },
    "p02_db_5c": {
      "id": "p02_db_5c",
      "name": "06. ERD Schema (6 Cụm · 19 Bảng)",
      "items": [
        {
          "title": "CỤM 1 · ĐỊNH DANH KHÁCH HÀNG & THIẾT BỊ (2 BẢNG — MVP · auth/ · CASCADE)",
          "bullets": []
        },
        {
          "title": "CỤM 2 · MÔN HỌC & TỪ ĐIỂN CHUYÊN NGÀNH AI (2 BẢNG — MVP · subjects/ · CASCADE)",
          "bullets": []
        },
        {
          "title": "CỤM 3 · BÀI GIẢNG AI CORE — TRỌNG TÂM SINH NỘI DUNG (6 BẢNG — TRÁI TIM MVP · recordings/ · CASCADE)",
          "bullets": []
        },
        {
          "title": "CỤM 4 · TÀI LIỆU SLIDE BÀI GIẢNG PDF (2 BẢNG — GĐ 2 · SET NULL)",
          "bullets": []
        },
        {
          "title": "CỤM 5 · KẾ TOÁN VIP & DÒNG TIỀN (3 BẢNG — GĐ 4 · ON DELETE RESTRICT)",
          "bullets": []
        },
        {
          "title": "CỤM 6 · PHÒNG THI THỬ RAG & NHẮC ÔN NGẮT QUÃNG (4 BẢNG — GĐ 3 · SET NULL)",
          "bullets": []
        },
        {
          "title": "users",
          "bullets": [
            "Tài khoản sinh viên (bảng gốc)"
          ]
        },
        {
          "title": "user_devices",
          "bullets": [
            "Thiết bị FCM (UQ push_token)"
          ]
        },
        {
          "title": "subjects",
          "bullets": [
            "Môn học theo học kỳ"
          ]
        },
        {
          "title": "subject_keywords",
          "bullets": [
            "Từ điển thuật ngữ cho AI"
          ]
        },
        {
          "title": "recordings",
          "bullets": [
            "Trái tim MVP — file audio & trạng thái"
          ]
        },
        {
          "title": "transcript_lines",
          "bullets": [
            "Từng câu bóc chữ (mili-giây)"
          ]
        },
        {
          "title": "ai_outputs",
          "bullets": [
            "1–1: Tóm tắt, Chi tiết & Mindmap"
          ]
        },
        {
          "title": "recording_questions",
          "bullets": [
            "Câu hỏi ôn tập sau buổi học"
          ]
        },
        {
          "title": "flagged_segments",
          "bullets": [
            "Đoạn ồn (Mức B/C) & Bookmark"
          ]
        },
        {
          "title": "transcript_reports",
          "bullets": [
            "SV báo lỗi chữ bóc sai"
          ]
        },
        {
          "title": "slides",
          "bullets": [
            "File PDF slide đính kèm buổi ghi"
          ]
        },
        {
          "title": "slide_pages",
          "bullets": [
            "Từng trang slide khớp mốc giây"
          ]
        },
        {
          "title": "exams",
          "bullets": [
            "Đề thi thử tổng hợp cả môn (RAG)"
          ]
        },
        {
          "title": "exam_questions",
          "bullets": [
            "40–60 câu thi kèm nguồn buổi học"
          ]
        },
        {
          "title": "exam_results",
          "bullets": [
            "Điểm nộp bài & chương yếu"
          ]
        },
        {
          "title": "question_responses",
          "bullets": [
            "Lịch sử làm từng câu & nhắc ôn"
          ]
        },
        {
          "title": "orders",
          "bullets": [
            "Hóa đơn MoMo/VNPay (RESTRICT)"
          ]
        },
        {
          "title": "subscriptions",
          "bullets": [
            "Gói VIP 1–1 orders (RESTRICT)"
          ]
        },
        {
          "title": "subscription_members",
          "bullets": [
            "Tối đa 4 bạn Gói Nhóm"
          ]
        },
        {
          "title": "PHẦN 0 · 8 KIỂU ENUM CỐ ĐỊNH (001_schema.sql)",
          "bullets": [
            "Khóa cứng giá trị ở PostgreSQL — cấm gõ sai chính tả:",
            "1. recording_status: uploading | queued | processing | done | failed",
            "2. question_type: mcq | essay",
            "3. plan_type: month | semester | year | group",
            "4. subscription_status: active | canceled",
            "5. order_status: pending | paid | failed",
            "6. payment_gateway: momo | vnpay"
          ]
        }
      ]
    },
    "p03a_seq_up": {
      "id": "p03a_seq_up",
      "name": "07. Sequence: Upload 202 & AI",
      "items": [
        {
          "title": "ALT — KẾT QUẢ CHẠY 4 TRẠM AI TRÊN MÁY GPU",
          "bullets": []
        },
        {
          "title": "[else: Tràn VRAM 8GB / lỗi model / JSON sai chuẩn Pydantic]",
          "bullets": []
        },
        {
          "title": "1. App Mobile",
          "bullets": [
            "React Native / Expo"
          ]
        },
        {
          "title": "2. FastAPI Backend",
          "bullets": [
            "Uvicorn :8000"
          ]
        },
        {
          "title": "3. MinIO & Postgres",
          "bullets": [
            "S3 :9000 / SQL :5432"
          ]
        },
        {
          "title": "4. Redis Queue",
          "bullets": [
            "FIFO List :6379"
          ]
        },
        {
          "title": "5. GPU Worker & FCM",
          "bullets": [
            "4 Trạm AI + Push"
          ]
        }
      ]
    },
    "p03b_seq_auth": {
      "id": "p03b_seq_auth",
      "name": "08. Sequence: Auth JWT & Webhook",
      "items": [
        {
          "title": "PHẦN A — ĐĂNG NHẬP ARGON2 + JWT & ĐĂNG KÝ THIẾT BỊ FCM [TASK 02]",
          "bullets": []
        },
        {
          "title": "ALT — PHẦN B [GĐ 4]: KIỂM TRA KÉP CHỮ KÝ HMAC-SHA256 & SỐ TIỀN ĐƠN HÀNG",
          "bullets": []
        },
        {
          "title": "[else: Sai chữ ký HMAC HOẶC số tiền không khớp đơn gốc]",
          "bullets": []
        },
        {
          "title": "1. App Mobile",
          "bullets": [
            "Expo SecureStore"
          ]
        },
        {
          "title": "2. FastAPI Auth & Đơn",
          "bullets": [
            "API Chính :8000"
          ]
        },
        {
          "title": "3. PostgreSQL 16",
          "bullets": [
            "users / orders (ACID)"
          ]
        },
        {
          "title": "4. Ví MoMo / VNPay",
          "bullets": [
            "App Ví & Server Đối tác"
          ]
        },
        {
          "title": "5. Webhook Verifier",
          "bullets": [
            "POST /api/v1/payments/webhook"
          ]
        }
      ]
    },
    "p01_arch": {
      "id": "p01_arch",
      "name": "09. System Architecture & VPS/VPN",
      "items": [
        {
          "title": "VÙNG 1 (C4 EDGE): CLIENT & REVERSE PROXY NGINX",
          "bullets": []
        },
        {
          "title": "VÙNG 2 (C4 CORE): MODULAR MONOLITH · QUEUE · GPU WORKER",
          "bullets": []
        },
        {
          "title": "VÙNG 3 (C4 DATA & EXTERNAL): 3 KHO KÍN & ĐỐI TÁC NGOÀI",
          "bullets": []
        },
        {
          "title": "1. App Điện Thoại (React Native / Expo) [Task 09–11]",
          "bullets": [
            "🎯 Mục đích: Ứng dụng sinh viên cài trên máy để thu âm & học bài.",
            "1. Thu âm 90p: Tắt màn hình không bị Android ngắt (Foreground Service), có nút đánh dấu đoạn khó (Bookmark).",
            "2. Chống mất file: Nén nhẹ ~15MB (.m4a); giảng đường mất 4G tự lưu tạm trong máy (SQLite), có sóng tự gửi.",
            "3. Xem & Tua loa: Nhận chuông báo (FCM) → mở 4 Tab, chạm vào chữ nào loa phát đúng giây đó.",
            "🔧 Công cụ: React Native / Expo (TypeScript) · Foreground Service · Nén .m4a · SQLite Offline · SecureStore JWT · Push FCM"
          ]
        },
        {
          "title": "2. Trang Web Xem Link Chia Sẻ (SPA) [Làm ở GĐ 2]",
          "bullets": [
            "🎯 Mục đích: Bạn cùng lớp mở link xem nhanh trên trình duyệt không cần đăng nhập.",
            "1. Được xem: Tóm tắt, Sơ đồ tư duy (Mindmap) và Câu hỏi ôn tập.",
            "2. Bị khóa kín: Chặn 100% file ghi âm gốc & lời giảng thô ngay tại Server (Zero Raw Audio) để bảo vệ bản quyền thầy cô.",
            "🔧 Công cụ: Web SPA (Trình duyệt) · GET /api/v1/share/{share_token} · Không cần login · Chặn giọng gốc (Zero Raw Audio)"
          ]
        },
        {
          "title": "🧱 RANH GIỚI INTERNET ↔ TƯỜNG LỬA VPS (CHỈ MỞ HTTPS :443)",
          "bullets": []
        },
        {
          "title": "3. Cổng Bảo Vệ Nginx (Reverse Proxy) [Task 12]",
          "bullets": [
            "🎯 Mục đích: Cánh cửa DUY NHẤT mở ra Internet — mọi yêu cầu đều phải qua đây kiểm tra trước.",
            "1. Bật ổ khóa HTTPS (:443): Mã hóa toàn bộ dữ liệu đi trên Wi-Fi/4G, tự gia hạn chứng chỉ SSL miễn phí (Let's Encrypt).",
            "2. Chặn phá hoại: Giới hạn tốc độ bấm chống spam (Rate Limit) và chặn file tải lên nặng quá 100MB.",
            "3. Dẫn vào trong: Chuyển tiếp yêu cầu sạch vào bộ não FastAPI ở cổng nội bộ :8000.",
            "🔧 Công cụ: Nginx 1.27 · Mở duy nhất HTTPS :443 (SSL Let's Encrypt) · Rate Limit · Max Upload 100MB → Proxy :8000"
          ]
        },
        {
          "title": "4. Bộ Não Backend (FastAPI + Cron VPS) [Task 01–04, 07–08]",
          "bullets": [
            "🎯 Mục đích: Tiếp mọi yêu cầu từ App (dưới 1 giây) & tự kiểm tra cứu bài bị treo 24/7.",
            "1. Đăng nhập & Quyền: Kiểm mật khẩu (Argon2id), cấp thẻ vào cửa (JWT) và chỉ cho mở đúng bài của mình (chống xem trộm IDOR).",
            "2. Nhận file siêu nhanh: Cất .m4a vào MinIO, ghi phiếu Postgres, thả giấy hẹn vào Redis rồi trả ngay 'Đã nhận' (HTTP 202) để App không phải chờ.",
            "3. Mở 4 Tab & Sửa lỗi: Trả nội dung 4 Tab AI, cấp link nghe tạm 60 phút và xử lý nút [Thử lại] / [Báo sai].",
            "4. Tự cứu hộ mỗi 5 phút (Cron VPS): Gỡ bài bị kẹt quá 15p (khi PC GPU cúp điện) về 'Lỗi' để bấm chạy lại; tự xóa audio gói Free quá 30 ngày.",
            "🔧 Công cụ: FastAPI + Uvicorn (:8000) · GET /api/v1/health · Modular Monolith (4 module) · Argon2id/JWT · HTTP 202 · APScheduler 5p"
          ]
        },
        {
          "title": "5. Hàng Đợi Việc Redis 7 (Kệ Xếp Phiếu) [Task 01, 04]",
          "bullets": [
            "🎯 Mục đích: Đứng đệm giữa VPS và PC GPU để 20 sinh viên nộp bài cùng lúc cũng không bị treo.",
            "1. Xếp hàng gọn: FastAPI nhận file xong thả 1 tờ phiếu vào đây (LPUSH); máy GPU rảnh thì rút từng tờ (BRPOP) làm lần lượt.",
            "2. Chống mất phiếu: Bật ghi nhật ký ra ổ cứng (AOF: --appendonly yes) để VPS khởi động lại không mất bài đang chờ.",
            "3. Giữ phiên đăng nhập: Lưu Refresh Token có thời hạn (TTL) để bấm Đăng xuất là hủy phiên ngay (GĐ 4 thêm làn VIP).",
            "🔧 Công cụ: Redis 7 · Cổng kín :6379 · LPUSH/BRPOP · AOF (--appendonly yes) · Refresh Token TTL · Ổ đĩa redis_data"
          ]
        },
        {
          "title": "6. Máy GPU Chạy 4 Trạm AI (Đặt Ở Nhà) [Task 05–06]",
          "bullets": [
            "🎯 Mục đích: Làm toàn bộ việc AI nặng (mất 6–8 phút) trên card RTX 8GB sẵn có (~0đ tiền thuê GPU).",
            "1. Trạm 1 (Silero VAD): Cắt bỏ đoạn im lặng & tiếng quạt, ghi sổ quy đổi mốc giây gốc (Offset Map).",
            "2. Trạm 2 (PhoWhisper): Chép giọng Việt–Anh thành chữ (~2GB VRAM) trong tiến trình riêng (subprocess) → xong tắt hẳn trả sạch 2GB!",
            "3. Trạm 3 (Qwen 4-bit): Dọn từ đệm 'ờ, à' và thêm dấu câu (~5.7GB VRAM), giữ nguyên 100% mốc giây gốc.",
            "4. Trạm 4 (Prompt V5 + Pydantic): Sinh 4 Tab học bài, kiểm chặt khuôn JSON rồi ghi trọn 4 bảng DB (ACID) & xóa rác /tmp.",
            "🔧 Công cụ: PC RTX 8GB+ · Python 3.12 · WireGuard VPN · Silero → PhoWhisper (subprocess) → Qwen → V5 · 0đ tiền thuê GPU"
          ]
        },
        {
          "title": "7. Kho Chứa File MinIO (Như Google Drive Kín) [Task 01, 04, 07]",
          "bullets": [
            "🎯 Mục đích: Chuyên cất file âm thanh nặng (.m4a) và Slide PDF tách khỏi Database cho nhẹ.",
            "1. Lưu kín: Toàn bộ file cất trong bucket riêng 'ghiam-audio', người ngoài không tự mở link được.",
            "2. Tua loa tức thì: Khi chính chủ mở bài, Backend ký 1 link tạm sống 60p (Presigned URL) cho App tua thẳng tới đúng giây (HTTP Range).",
            "🔧 Công cụ: MinIO (chuẩn S3) · Cổng kín :9000 · Bucket 'ghiam-audio' · Presigned URL 60p · HTTP Range · Ổ đĩa minio_data"
          ]
        },
        {
          "title": "8. Kho Bảng PostgreSQL 16 (6 Cụm · 19 Bảng Chuẩn) [Task 01–07]",
          "bullets": [
            "🎯 Mục đích: Cuốn sổ cái lưu mọi dữ liệu chữ & số có quan hệ chặt chẽ với nhau.",
            "1. Lưu đủ 6 cụm: Định danh & Thiết bị · Môn học & Từ điển · Ghi âm & 4 Tab AI · Slide PDF · Kế toán VIP · Thi thử RAG & Nhắc ôn.",
            "2. Chống dữ liệu nửa vời: Ghi 4 bảng AI hoặc mở VIP theo gói 'được ăn cả ngã về không' (ACID Transaction).",
            "🔧 Công cụ: PostgreSQL 16 · Cổng kín :5432 · 6 Cụm · 19 Bảng & 8 ENUM · asyncpg · Alembic Migration · ACID · Ổ đĩa pg_data"
          ]
        },
        {
          "title": "9. Dịch Vụ Đối Tác Ngoài & Mở Rộng [MVP + GĐ 3–4]",
          "bullets": [
            "🎯 Mục đích: Kết nối dịch vụ chuyên dụng sẵn có (FCM, LLM API, Ví) & kho Vector mở rộng ở GĐ 3.",
            "1. Chuông báo & LLM Trạm 4 (MVP): Firebase FCM đánh thức điện thoại khi AI xong; LLM API chạy Prompt V5 sinh 4 Tab.",
            "2. Thi thử & Thu tiền (GĐ 3–4): Kho Vector Qdrant nội bộ (:6333) gom 20–30 đoạn sinh đề 40–60 câu; MoMo/VNPay Webhook HMAC-SHA256.",
            "🔧 Dịch vụ: Firebase FCM (MVP) · LLM API Trạm 4 (MVP) · Qdrant :6333 nội bộ (GĐ 3) · MoMo/VNPay HMAC (GĐ 4) · TLS 1.3"
          ]
        },
        {
          "title": "HẠ TẦNG TRIỂN KHAI 2 MÁY & MẠNG KÍN (GỘP TỪ DEPLOYMENT — TASK 01, TASK 08 & TASK 12 · 0 ĐỒNG THUÊ GPU)",
          "bullets": []
        },
        {
          "title": "1. Cloud VPS (Ubuntu 24.04 · Docker Compose Bridge Kín) [Task 01 & 12]",
          "bullets": [
            "• Chỉ mở duy nhất HTTPS :443 (Nginx + Let's Encrypt SSL) ra Internet.",
            "• Khóa kín nội bộ Docker: FastAPI :8000 (Multi-stage Dockerfile không chạy root), Postgres :5432, Redis :6379, MinIO :9000.",
            "• Bật healthcheck + depends_on: service_healthy để FastAPI chỉ khởi động khi 3 kho đã sẵn sàng."
          ]
        },
        {
          "title": "2. 3 Ổ Đĩa Bền (Named Volume) & Cron Vận Hành 24/7 [Task 01 & 08]",
          "bullets": [
            "• Gắn 3 ổ đĩa tách khỏi container: pg_data (19 bảng SQL) · redis_data (AOF chống mất phiếu) · minio_data (bucket ghiam-audio).",
            "• Xóa/cập nhật container không mất dữ liệu.",
            "• ghiam_scheduler trên VPS 24/7: cứu kẹt >15p mỗi 5p · dọn audio Free >30d · pg_dump backup 2:00 AM."
          ]
        },
        {
          "title": "3. Đường Hầm WireGuard VPN 1 Chiều — PC GPU Tại Nhà [Task 05, 06 & 12]",
          "bullets": [
            "• PC RTX 8GB+ ở nhà chủ động gọi 1 chiều tới VPS qua WireGuard UDP :51820 → xuyên CGNAT nhà mạng, 0 mở port modem nhà!",
            "• Qua đường hầm VPN mã hóa kín: kéo phiếu Redis :6379 (BRPOP), tải .m4a từ MinIO :9000, ghi 1 ACID vào Postgres :5432.",
            "• Khối finally: xóa sạch rác tạm /tmp sau mỗi bài."
          ]
        }
      ]
    }
  },
  "tables": {
    "users": "CREATE TABLE \"users\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"email\" varchar UNIQUE NOT NULL,\n  \"password_hash\" varchar NOT NULL,\n  \"full_name\" varchar NOT NULL,\n  \"created_at\" timestamptz DEFAULT (now()),\n  \"deactivated_at\" timestamptz\n);",
    "user_devices": "CREATE TABLE \"user_devices\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"user_id\" uuid NOT NULL,\n  \"push_token\" varchar UNIQUE NOT NULL,\n  \"platform\" varchar NOT NULL,\n  \"created_at\" timestamptz DEFAULT (now())\n);\nCREATE INDEX ON \"user_devices\" (\"user_id\");\nALTER TABLE \"user_devices\" ADD FOREIGN KEY (\"user_id\") REFERENCES \"users\" (\"id\") ON DELETE CASCADE;",
    "subjects": "CREATE TABLE \"subjects\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"user_id\" uuid NOT NULL,\n  \"name\" varchar NOT NULL,\n  \"semester\" varchar,\n  \"created_at\" timestamptz DEFAULT (now())\n);\nCREATE INDEX ON \"subjects\" (\"user_id\");\nALTER TABLE \"subjects\" ADD FOREIGN KEY (\"user_id\") REFERENCES \"users\" (\"id\") ON DELETE CASCADE;",
    "subject_keywords": "CREATE TABLE \"subject_keywords\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"subject_id\" uuid NOT NULL,\n  \"term\" varchar NOT NULL,\n  \"frequency\" int NOT NULL DEFAULT 1\n);\nCREATE UNIQUE INDEX ON \"subject_keywords\" (\"subject_id\", \"term\");\nALTER TABLE \"subject_keywords\" ADD FOREIGN KEY (\"subject_id\") REFERENCES \"subjects\" (\"id\") ON DELETE CASCADE;",
    "recordings": "CREATE TABLE \"recordings\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"subject_id\" uuid NOT NULL,\n  \"title\" varchar,\n  \"recording_number\" int,\n  \"recorded_at\" timestamptz,\n  \"audio_url\" varchar,\n  \"duration_seconds\" int,\n  \"status\" recording_status NOT NULL DEFAULT 'uploading',\n  \"client_uuid\" uuid UNIQUE,\n  \"error_message\" text,\n  \"share_token\" varchar UNIQUE,\n  \"created_at\" timestamptz DEFAULT (now()),\n  \"updated_at\" timestamptz NOT NULL DEFAULT (now())\n);\nCREATE UNIQUE INDEX ON \"recordings\" (\"subject_id\", \"recording_number\");\nCREATE INDEX ON \"recordings\" (\"status\", \"updated_at\");\nALTER TABLE \"recordings\" ADD FOREIGN KEY (\"subject_id\") REFERENCES \"subjects\" (\"id\") ON DELETE CASCADE;",
    "transcript_lines": "CREATE TABLE \"transcript_lines\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"recording_id\" uuid NOT NULL,\n  \"order_index\" int NOT NULL,\n  \"start_time_seconds\" decimal(10,3) NOT NULL,\n  \"end_time_seconds\" decimal(10,3) NOT NULL,\n  \"text\" text NOT NULL\n);\nCREATE UNIQUE INDEX ON \"transcript_lines\" (\"recording_id\", \"order_index\");\nALTER TABLE \"transcript_lines\" ADD FOREIGN KEY (\"recording_id\") REFERENCES \"recordings\" (\"id\") ON DELETE CASCADE;",
    "ai_outputs": "CREATE TABLE \"ai_outputs\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"recording_id\" uuid UNIQUE NOT NULL,\n  \"content_type\" content_type,\n  \"summary_text\" text,\n  \"detail_text\" text,\n  \"mindmap_json\" jsonb,\n  \"created_at\" timestamptz DEFAULT (now())\n);\nALTER TABLE \"ai_outputs\" ADD FOREIGN KEY (\"recording_id\") REFERENCES \"recordings\" (\"id\") ON DELETE CASCADE;",
    "recording_questions": "CREATE TABLE \"recording_questions\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"recording_id\" uuid NOT NULL,\n  \"question_text\" text NOT NULL,\n  \"question_type\" question_type NOT NULL,\n  \"options_json\" jsonb,\n  \"correct_answer\" text,\n  \"created_at\" timestamptz DEFAULT (now())\n);\nCREATE INDEX ON \"recording_questions\" (\"recording_id\");\nALTER TABLE \"recording_questions\" ADD FOREIGN KEY (\"recording_id\") REFERENCES \"recordings\" (\"id\") ON DELETE CASCADE;",
    "flagged_segments": "CREATE TABLE \"flagged_segments\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"recording_id\" uuid NOT NULL,\n  \"start_time_seconds\" decimal(10,3) NOT NULL,\n  \"end_time_seconds\" decimal(10,3) NOT NULL,\n  \"reason\" text,\n  \"is_resolved\" boolean NOT NULL DEFAULT false,\n  \"created_at\" timestamptz DEFAULT (now())\n);\nCREATE INDEX ON \"flagged_segments\" (\"recording_id\");\nALTER TABLE \"flagged_segments\" ADD FOREIGN KEY (\"recording_id\") REFERENCES \"recordings\" (\"id\") ON DELETE CASCADE;",
    "transcript_reports": "CREATE TABLE \"transcript_reports\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"transcript_line_id\" uuid NOT NULL,\n  \"reported_by_user_id\" uuid NOT NULL,\n  \"note\" text,\n  \"created_at\" timestamptz DEFAULT (now())\n);\nCREATE INDEX ON \"transcript_reports\" (\"transcript_line_id\");\nCREATE INDEX ON \"transcript_reports\" (\"reported_by_user_id\");\nALTER TABLE \"transcript_reports\" ADD FOREIGN KEY (\"transcript_line_id\") REFERENCES \"transcript_lines\" (\"id\") ON DELETE CASCADE;\nALTER TABLE \"transcript_reports\" ADD FOREIGN KEY (\"reported_by_user_id\") REFERENCES \"users\" (\"id\") ON DELETE CASCADE;",
    "slides": "CREATE TABLE \"slides\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"recording_id\" uuid NOT NULL,\n  \"file_url\" varchar NOT NULL,\n  \"uploaded_at\" timestamptz DEFAULT (now())\n);\nCREATE INDEX ON \"slides\" (\"recording_id\");\nALTER TABLE \"slides\" ADD FOREIGN KEY (\"recording_id\") REFERENCES \"recordings\" (\"id\") ON DELETE CASCADE;",
    "slide_pages": "CREATE TABLE \"slide_pages\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"slide_id\" uuid NOT NULL,\n  \"page_number\" int NOT NULL,\n  \"matched_segment_id\" uuid\n);\nCREATE UNIQUE INDEX ON \"slide_pages\" (\"slide_id\", \"page_number\");\nCREATE INDEX ON \"slide_pages\" (\"matched_segment_id\");\nALTER TABLE \"slide_pages\" ADD FOREIGN KEY (\"slide_id\") REFERENCES \"slides\" (\"id\") ON DELETE CASCADE;\nALTER TABLE \"slide_pages\" ADD FOREIGN KEY (\"matched_segment_id\") REFERENCES \"transcript_lines\" (\"id\") ON DELETE SET NULL;",
    "orders": "CREATE TABLE \"orders\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"user_id\" uuid NOT NULL,\n  \"plan_type\" plan_type NOT NULL,\n  \"amount\" decimal(12,0) NOT NULL,\n  \"gateway\" payment_gateway NOT NULL,\n  \"transaction_id\" varchar UNIQUE,\n  \"status\" order_status NOT NULL DEFAULT 'pending',\n  \"created_at\" timestamptz DEFAULT (now())\n);\nCREATE INDEX ON \"orders\" (\"user_id\");\nALTER TABLE \"orders\" ADD FOREIGN KEY (\"user_id\") REFERENCES \"users\" (\"id\") ON DELETE RESTRICT;",
    "subscriptions": "CREATE TABLE \"subscriptions\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"owner_user_id\" uuid NOT NULL,\n  \"order_id\" uuid UNIQUE NOT NULL,\n  \"plan_type\" plan_type NOT NULL,\n  \"start_date\" date,\n  \"end_date\" date,\n  \"status\" subscription_status NOT NULL DEFAULT 'active',\n  \"created_at\" timestamptz DEFAULT (now())\n);\nCREATE INDEX ON \"subscriptions\" (\"owner_user_id\");\nALTER TABLE \"subscriptions\" ADD FOREIGN KEY (\"owner_user_id\") REFERENCES \"users\" (\"id\") ON DELETE RESTRICT;\nALTER TABLE \"subscriptions\" ADD FOREIGN KEY (\"order_id\") REFERENCES \"orders\" (\"id\") ON DELETE RESTRICT;",
    "subscription_members": "CREATE TABLE \"subscription_members\" (\n  \"subscription_id\" uuid NOT NULL,\n  \"user_id\" uuid NOT NULL,\n  \"joined_at\" timestamptz DEFAULT (now()),\n  PRIMARY KEY (\"subscription_id\", \"user_id\")\n);\nCREATE INDEX ON \"subscription_members\" (\"user_id\");\nALTER TABLE \"subscription_members\" ADD FOREIGN KEY (\"subscription_id\") REFERENCES \"subscriptions\" (\"id\") ON DELETE CASCADE;\nALTER TABLE \"subscription_members\" ADD FOREIGN KEY (\"user_id\") REFERENCES \"users\" (\"id\") ON DELETE CASCADE;",
    "exams": "CREATE TABLE \"exams\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"subject_id\" uuid NOT NULL,\n  \"created_at\" timestamptz DEFAULT (now())\n);\nCREATE INDEX ON \"exams\" (\"subject_id\");\nALTER TABLE \"exams\" ADD FOREIGN KEY (\"subject_id\") REFERENCES \"subjects\" (\"id\") ON DELETE CASCADE;",
    "exam_questions": "CREATE TABLE \"exam_questions\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"exam_id\" uuid NOT NULL,\n  \"source_recording_id\" uuid,\n  \"question_text\" text NOT NULL,\n  \"question_type\" question_type NOT NULL,\n  \"options_json\" jsonb,\n  \"correct_answer\" text\n);\nCREATE INDEX ON \"exam_questions\" (\"exam_id\");\nCREATE INDEX ON \"exam_questions\" (\"source_recording_id\");\nALTER TABLE \"exam_questions\" ADD FOREIGN KEY (\"exam_id\") REFERENCES \"exams\" (\"id\") ON DELETE CASCADE;\nALTER TABLE \"exam_questions\" ADD FOREIGN KEY (\"source_recording_id\") REFERENCES \"recordings\" (\"id\") ON DELETE SET NULL;",
    "exam_results": "CREATE TABLE \"exam_results\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"exam_id\" uuid NOT NULL,\n  \"user_id\" uuid NOT NULL,\n  \"score\" decimal(5,2),\n  \"weak_chapters_json\" jsonb,\n  \"taken_at\" timestamptz DEFAULT (now())\n);\nCREATE INDEX ON \"exam_results\" (\"user_id\", \"exam_id\");\nCREATE INDEX ON \"exam_results\" (\"exam_id\");\nALTER TABLE \"exam_results\" ADD FOREIGN KEY (\"exam_id\") REFERENCES \"exams\" (\"id\") ON DELETE CASCADE;\nALTER TABLE \"exam_results\" ADD FOREIGN KEY (\"user_id\") REFERENCES \"users\" (\"id\") ON DELETE CASCADE;",
    "question_responses": "CREATE TABLE \"question_responses\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"user_id\" uuid NOT NULL,\n  \"source_type\" question_source NOT NULL,\n  \"recording_question_id\" uuid,\n  \"exam_question_id\" uuid,\n  \"exam_result_id\" uuid,\n  \"is_correct\" boolean,\n  \"answered_at\" timestamptz DEFAULT (now()),\n  \"next_review_at\" timestamptz\n);\nCREATE INDEX ON \"question_responses\" (\"user_id\", \"next_review_at\");\nCREATE INDEX ON \"question_responses\" (\"next_review_at\");\nCREATE INDEX ON \"question_responses\" (\"recording_question_id\");\nCREATE INDEX ON \"question_responses\" (\"exam_question_id\");\nCREATE INDEX ON \"question_responses\" (\"exam_result_id\");\nALTER TABLE \"question_responses\" ADD FOREIGN KEY (\"user_id\") REFERENCES \"users\" (\"id\") ON DELETE CASCADE;\nALTER TABLE \"question_responses\" ADD FOREIGN KEY (\"recording_question_id\") REFERENCES \"recording_questions\" (\"id\") ON DELETE CASCADE;\nALTER TABLE \"question_responses\" ADD FOREIGN KEY (\"exam_question_id\") REFERENCES \"exam_questions\" (\"id\") ON DELETE CASCADE;\nALTER TABLE \"question_responses\" ADD FOREIGN KEY (\"exam_result_id\") REFERENCES \"exam_results\" (\"id\") ON DELETE CASCADE;"
  },
  "enums": [
    {
      "name": "recording_status",
      "values": [
        "uploading",
        "queued",
        "processing",
        "done",
        "failed"
      ],
      "use": "Khóa 5 trạng thái vòng đời bài ghi âm trên bảng recordings (MVP)."
    },
    {
      "name": "content_type",
      "values": [
        "giang_bai",
        "hop_nhom",
        "hoi_dap",
        "hon_hop"
      ],
      "use": "Trạm 4 AI phân loại buổi ghi là giảng bài hay họp nhóm trên ai_outputs (MVP)."
    },
    {
      "name": "question_type",
      "values": [
        "mcq",
        "essay"
      ],
      "use": "Phân biệt câu trắc nghiệm (mcq — có options_json) vs câu tự luận (essay) (MVP + GĐ 3)."
    },
    {
      "name": "question_source",
      "values": [
        "recording_question",
        "exam_question"
      ],
      "use": "Biết lịch sử trả lời question_responses đến từ câu ôn 1 buổi hay đề thi thử (GĐ 3)."
    },
    {
      "name": "plan_type",
      "values": [
        "month",
        "semester",
        "year",
        "group"
      ],
      "use": "4 gói cước VIP trên orders & subscriptions (GĐ 4)."
    },
    {
      "name": "order_status",
      "values": [
        "pending",
        "paid",
        "failed"
      ],
      "use": "Trạng thái hóa đơn thanh toán; Webhook khóa WHERE status='pending' (GĐ 4)."
    },
    {
      "name": "payment_gateway",
      "values": [
        "momo",
        "vnpay"
      ],
      "use": "Cổng thanh toán tạo đơn trên bảng orders (GĐ 4)."
    },
    {
      "name": "subscription_status",
      "values": [
        "active",
        "canceled"
      ],
      "use": "Trạng thái gói quyền VIP đang bật hay đã hủy trên subscriptions (GĐ 4)."
    }
  ],
  "dbGroups": [
    {
      "name": "Cụm 1 · Định Danh Khách Hàng & Thiết Bị (2 bảng · MVP · auth/)",
      "desc": "Quản trị tài khoản sinh viên (Xóa mềm deactivated_at) và mã thiết bị nhận chuông Firebase FCM.",
      "tables": [
        "users",
        "user_devices"
      ]
    },
    {
      "name": "Cụm 2 · Môn Học & Từ Điển Chuyên Ngành AI (2 bảng · MVP · subjects/)",
      "desc": "Tổ chức danh mục môn học theo kỳ (chống IDOR) và lưu từ điển chuyên ngành mớm cho PhoWhisper.",
      "tables": [
        "subjects",
        "subject_keywords"
      ]
    },
    {
      "name": "Cụm 3 · Bài Giảng AI Core — Trọng Tâm Sinh Nội Dung (6 bảng · TRÁI TIM MVP · recordings/)",
      "desc": "Buổi ghi âm trung tâm (recordings) tỏa ra 4 bảng đầu ra AI (transcript_lines, ai_outputs, recording_questions, flagged_segments) + bảng báo lỗi.",
      "tables": [
        "recordings",
        "transcript_lines",
        "ai_outputs",
        "recording_questions",
        "flagged_segments",
        "transcript_reports"
      ]
    },
    {
      "name": "Cụm 4 · Tài Liệu Slide Bài Giảng PDF (2 bảng · GĐ 2 · SET NULL)",
      "desc": "Lưu file Slide PDF thầy phát và khớp từng trang với câu thầy giảng (SET NULL khi chạy lại AI).",
      "tables": [
        "slides",
        "slide_pages"
      ]
    },
    {
      "name": "Cụm 5 · Kế Toán VIP & Dòng Tiền (3 bảng · GĐ 4 · ON DELETE RESTRICT)",
      "desc": "Sổ cái hóa đơn MoMo/VNPay, hợp đồng gói VIP 1-1 và bảng trung gian N-N cho Gói Nhóm tối đa 4 sinh viên.",
      "tables": [
        "orders",
        "subscriptions",
        "subscription_members"
      ]
    },
    {
      "name": "Cụm 6 · Phòng Thi Thử RAG & Nhắc Ôn Ngắt Quãng (4 bảng · GĐ 3 · SET NULL)",
      "desc": "Tổng hợp 10–15 buổi học sinh đề thi thử RAG, chấm chương yếu và lưu mốc nhắc ôn 8:00 AM (Spaced Repetition).",
      "tables": [
        "exams",
        "exam_questions",
        "exam_results",
        "question_responses"
      ]
    }
  ]
};
