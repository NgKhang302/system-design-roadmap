// Auto-synced from AppGhiAmBaiGiang_SystemDesign_v3.0.drawio (v18)
window.REAL_PROJECT_REFS = {
  "tabs": {
    "p00_master": {
      "id": "p00_master",
      "name": "12. Master Map (Tổng Hợp 12 Tab → 12 Task)",
      "items": [
        {
          "title": "Tài Liệu Đề Bài: BRD / PRD (Notion)",
          "bullets": [
            "🎯 Mục đích: Chốt bài toán sinh viên, tốc độ ≤10p & 4 nhu cầu chính.",
            "4 bước: Ghi âm → Xem 4 Tab → Chia sẻ/Thi thử → Nâng gói VIP 149k.",
            "📌 Bắt đầu từ đây"
          ]
        },
        {
          "title": "Tab 01 · Story Map (Chốt Phạm Vi MVP)",
          "bullets": [
            "🎯 Mục đích: Cắt rõ ranh giới đỏ: MVP làm 12 Task trước, tính năng mở rộng để sau.",
            "MVP làm: Đăng nhập/Môn → Thu âm 90p Offline → 4 Tab AI & Tua loa.",
            "🔗 Bấm để mở Tab 01"
          ]
        },
        {
          "title": "Tab 09 · Flowchart (Offline 4G & Bảo Mật)",
          "bullets": [
            "🎯 Mục đích: 2 sơ đồ rẽ nhánh Có/Không xử lý mất mạng & chặn xem trộm.",
            "Gồm: Lưu SQLite đẩy bù (Backoff) · Chặn xem trộm IDOR · Ẩn audio Web Share.",
            "🔗 Bấm để mở Tab 09"
          ]
        },
        {
          "title": "Tab 02 · Architecture (Tổng Thể 9 Khối)",
          "bullets": [
            "🎯 Mục đích: Nhìn 1 lượt thấy hết 9 khối phần mềm & đường nối của dự án.",
            "Mạch: App → Nginx → FastAPI + Redis + GPU → MinIO + Postgres + FCM.",
            "🔗 Bấm để mở Tab 02"
          ]
        },
        {
          "title": "Tab 06 · Sequence Upload 202 & AI",
          "bullets": [
            "🎯 Mục đích: Theo dõi từng bước từ lúc bấm Nộp bài tới khi chạm chữ nghe loa.",
            "Điểm hay: Upload <1s trả 202 · AI ghi trọn 4 bảng (ACID) · Tua loa ngay lập tức.",
            "🔧 Code ở Task 04–07, 11"
          ]
        },
        {
          "title": "Tab 07 · State Machine (5 Trạng Thái)",
          "bullets": [
            "🎯 Mục đích: Khóa đường đi của bài ghi âm & tự cứu hộ khi PC GPU cúp điện.",
            "Vòng đời: uploading → queued → processing → done / failed · Cron 5p & [Thử lại].",
            "🔧 Code ở Task 04–08"
          ]
        },
        {
          "title": "Tab 08 · Sequence Đăng Nhập & Thanh Toán",
          "bullets": [
            "🎯 Mục đích: Bảo vệ mật khẩu/tài khoản (MVP) & chống hack tiền VIP (GĐ 4).",
            "Chốt chặn: Mật khẩu Argon2 + thẻ JWT · Webhook MoMo khóa chữ ký HMAC.",
            "🔧 Code ở Task 02 + GĐ 4"
          ]
        },
        {
          "title": "Tab 10 · Data Flow (4 Trạm AI · 8GB VRAM)",
          "bullets": [
            "🎯 Mục đích: Giải thích cách chạy AI mượt trên card 8GB ở nhà không tràn bộ nhớ.",
            "4 Trạm: Cắt im lặng → Chép lời (xả 2GB) → Dọn chữ → Sinh 4 Tab + Kiểm Pydantic.",
            "🔧 Code ở Task 05–06"
          ]
        },
        {
          "title": "Tab 03 · DB Toàn Cảnh (5 Cụm · 19 Bảng)",
          "bullets": [
            "🎯 Mục đích: Bản đồ quy hoạch 5 cụm bảng & 3 luật xóa dữ liệu.",
            "Luật xóa: Bài học xóa theo (CASCADE) · Slide giữ lại (SET NULL) · Tiền cấm xóa (RESTRICT).",
            "🔗 Phóng to sang Tab 04 & 05"
          ]
        },
        {
          "title": "Tab 04 · DB Schema (10 Bảng Lõi MVP)",
          "bullets": [
            "🎯 Mục đích: Soi chi tiết từng cột, kiểu dữ liệu & Index của 10 bảng code ngay.",
            "Gồm: Tài khoản, Thiết bị, Môn học, Từ khóa, Bài ghi âm & 5 bảng AI/Báo lỗi.",
            "🔧 Khớp 100% file 001_schema.sql"
          ]
        },
        {
          "title": "Tab 05 · DB Schema (9 Bảng Sau MVP & 8 ENUM)",
          "bullets": [
            "🎯 Mục đích: Khóa sẵn cấu trúc cho Slide, Thi thử, Tiền bạc VIP & 8 bộ nhãn ENUM.",
            "Gồm: slides, exams, orders, subscriptions, subscription_members.",
            "🔧 Mở rộng ở GĐ 2–4"
          ]
        },
        {
          "title": "Tab 11 · Deployment (2 Máy VPS & PC GPU)",
          "bullets": [
            "🎯 Mục đích: Cách lắp đặt 6 hộp Docker kín lên VPS & nối VPN về máy GPU nhà.",
            "Ưu điểm: VPS chạy 24/7 (~150k/tháng) · Chạy AI máy nhà ~0đ!",
            "🔧 Code ở Task 01 & Task 12"
          ]
        },
        {
          "title": "CODE 1 · Hạ Tầng & Database [Task 01]",
          "bullets": [
            "🎯 Mục đích: Dựng nền Docker 3 kho & tạo sẵn 19 bảng SQL.",
            "Làm gì: Viết docker-compose (Postgres, Redis, MinIO) + bơm 001_schema.sql + khung platform/.",
            "🚀 Bước khởi đầu (Ngày 1)"
          ]
        },
        {
          "title": "CODE 2 · Backend FastAPI [Task 02–04, 07–08]",
          "bullets": [
            "🎯 Mục đích: Viết bộ não API chia 3 tầng sạch (router → service → repo).",
            "Ngày 1: Đăng nhập JWT, Môn học (chống IDOR), Upload file → MinIO + Redis (202).",
            "Ngày 2: API mở 4 Tab + Link nghe 60p + Nút Thử lại + Cron cứu kẹt VPS.",
            "🔗 Đối chiếu Tab 02, 04, 06, 07, 08"
          ]
        },
        {
          "title": "CODE 3 · Máy Chạy 4 Trạm AI [Task 05–06]",
          "bullets": [
            "🎯 Mục đích: Viết dây chuyền AI chạy trên PC GPU 8GB ở nhà.",
            "Làm gì: Cắt im lặng → Chép lời (xả 2GB VRAM) → Dọn chữ Qwen → Sinh 4 Tab + Pydantic.",
            "🔗 Đối chiếu Tab 10"
          ]
        },
        {
          "title": "CODE 4 · App Android & Đưa Lên Mạng [Task 09–12]",
          "bullets": [
            "🎯 Mục đích: Làm giao diện điện thoại & deploy chạy thật bằng 4G.",
            "App (09–11): Login, Môn học, Thu âm nền 90p + SQLite, Màn 4 Tab chạm chữ tua loa.",
            "Deploy (12): Dựng cổng Nginx HTTPS :443 + 6 hộp VPS + Đường hầm WireGuard VPN.",
            "🔗 Đối chiếu Tab 01, 09, 11"
          ]
        }
      ]
    },
    "p01_arch": {
      "id": "p01_arch",
      "name": "02. Architecture (9 Khối & 4 Trục)",
      "items": [
        {
          "title": "1. App Điện Thoại (React Native / Expo) [Task 09–11]",
          "bullets": [
            "🎯 Mục đích: Ứng dụng sinh viên cài trên máy để thu âm & học bài.",
            "1. Thu âm 90p: Tắt màn hình không bị Android ngắt (Foreground Service), có nút đánh dấu đoạn khó (Bookmark).",
            "2. Chống mất file: Nén nhẹ ~15MB (.m4a); giảng đường mất 4G tự lưu tạm trong máy (SQLite), có sóng tự gửi.",
            "3. Xem & Tua loa: Nhận chuông báo (FCM) → mở 4 Tab, chạm vào chữ nào loa phát đúng giây đó.",
            "🔐 Thẻ đăng nhập JWT cất trong kho mã hóa SecureStore của điện thoại"
          ]
        },
        {
          "title": "2. Trang Web Xem Link Chia Sẻ (SPA) [Làm ở GĐ 2]",
          "bullets": [
            "🎯 Mục đích: Bạn cùng lớp mở link xem nhanh trên trình duyệt không cần đăng nhập.",
            "1. Được xem: Tóm tắt, Sơ đồ tư duy (Mindmap) và Câu hỏi ôn tập.",
            "2. Bị khóa kín: Chặn 100% file ghi âm gốc & lời giảng thô ngay tại Server (Zero Raw Audio) để bảo vệ bản quyền thầy cô.",
            "🌐 Đường dẫn: GET /api/v1/share/{share_token}"
          ]
        },
        {
          "title": "3. Cổng Bảo Vệ Nginx (Reverse Proxy) [Task 12]",
          "bullets": [
            "🎯 Mục đích: Cánh cửa DUY NHẤT mở ra Internet — mọi yêu cầu đều phải qua đây kiểm tra trước.",
            "1. Bật ổ khóa HTTPS (:443): Mã hóa toàn bộ dữ liệu đi trên Wi-Fi/4G, tự gia hạn chứng chỉ SSL miễn phí (Let's Encrypt).",
            "2. Chặn phá hoại: Giới hạn tốc độ bấm chống spam (Rate Limit) và chặn file tải lên nặng quá 100MB.",
            "3. Dẫn vào trong: Chuyển tiếp yêu cầu sạch vào bộ não FastAPI ở cổng nội bộ :8000.",
            "➡️ Đường đi: Internet (HTTPS :443) → Lọc sạch → FastAPI (:8000)"
          ]
        },
        {
          "title": "4. Bộ Não Backend (FastAPI + Cron VPS) [Task 01–04, 07–08]",
          "bullets": [
            "🎯 Mục đích: Tiếp mọi yêu cầu từ App (dưới 1 giây) & tự kiểm tra cứu bài bị treo 24/7.",
            "1. Đăng nhập & Quyền: Kiểm mật khẩu (Argon2), cấp thẻ vào cửa (JWT) và chỉ cho mở đúng bài của mình (chống xem trộm IDOR).",
            "2. Nhận file siêu nhanh: Cất .m4a vào MinIO, ghi phiếu Postgres, thả giấy hẹn vào Redis rồi trả ngay 'Đã nhận' (HTTP 202) để App không phải chờ.",
            "3. Mở 4 Tab & Sửa lỗi: Trả nội dung 4 Tab AI, cấp link nghe tạm 60 phút và xử lý nút [Thử lại] / [Báo sai].",
            "4. Tự cứu hộ mỗi 5 phút (Cron VPS): Gỡ bài bị kẹt quá 15p (khi PC GPU cúp điện) về 'Lỗi' để bấm chạy lại; tự xóa audio gói Free quá 30 ngày.",
            "🧱 1 app chia 5 ngăn nghiệp vụ (Modular Monolith: router → service → repo) · Uvicorn (:8000)"
          ]
        },
        {
          "title": "5. Hàng Đợi Việc Redis 7 (Kệ Xếp Phiếu) [Task 01, 04]",
          "bullets": [
            "🎯 Mục đích: Đứng đệm giữa VPS và PC GPU để 20 sinh viên nộp bài cùng lúc cũng không bị treo.",
            "1. Xếp hàng gọn: FastAPI nhận file xong thả 1 tờ phiếu vào đây (LPUSH); máy GPU rảnh thì rút từng tờ (BRPOP) làm lần lượt.",
            "2. Chống mất phiếu: Bật ghi nhật ký ra ổ cứng (AOF: --appendonly yes) để VPS khởi động lại không mất bài đang chờ.",
            "3. Giữ phiên đăng nhập: Lưu Refresh Token có thời hạn (TTL) để bấm Đăng xuất là hủy phiên ngay (GĐ 4 thêm làn VIP).",
            "🔒 Chỉ chạy nội bộ cổng :6379 — cấm mở ra Internet"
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
            "⚡ Nối lên VPS qua WireGuard VPN · Nếu nhà cúp điện VPS vẫn sống 24/7!"
          ]
        },
        {
          "title": "7. Kho Chứa File MinIO (Như Google Drive Kín) [Task 01, 04, 07]",
          "bullets": [
            "🎯 Mục đích: Chuyên cất file âm thanh nặng (.m4a) và Slide PDF tách khỏi Database cho nhẹ.",
            "1. Lưu kín: Toàn bộ file cất trong bucket riêng 'ghiam-audio', người ngoài không tự mở link được.",
            "2. Tua loa tức thì: Khi chính chủ mở bài, Backend ký 1 link tạm sống 60p (Presigned URL) cho App tua thẳng tới đúng giây (HTTP Range).",
            "🔒 Chỉ chạy nội bộ cổng :9000"
          ]
        },
        {
          "title": "8. Kho Bảng PostgreSQL 16 (19 Bảng Chuẩn) [Task 01–07]",
          "bullets": [
            "🎯 Mục đích: Cuốn sổ cái lưu mọi dữ liệu chữ & số có quan hệ chặt chẽ với nhau.",
            "1. Lưu đủ 5 nhóm: Tài khoản & Môn · Ghi âm & 4 Tab AI · Slide PDF · Thi thử · Hóa đơn & Gói VIP.",
            "2. Chống dữ liệu nửa vời: Ghi 4 bảng AI hoặc mở VIP theo gói 'được ăn cả ngã về không' (ACID Transaction).",
            "🔒 Chỉ chạy nội bộ cổng :5432 · 19 Bảng & 8 ENUM"
          ]
        },
        {
          "title": "9. Dịch Vụ Đối Tác Bên Ngoài [MVP + GĐ 3–4]",
          "bullets": [
            "🎯 Mục đích: Dùng dịch vụ chuyên dụng sẵn có thay vì tự viết lại từ đầu.",
            "1. Chuông báo (MVP · Task 07, 11): Firebase FCM của Google bắn thông báo đánh thức điện thoại ngay khi AI làm xong.",
            "2. Tìm bài thi thử (GĐ 3): Kho Vector Qdrant (:6333) gom 20–30 đoạn giảng trọng tâm sinh đề 50 câu.",
            "3. Thu tiền VIP (GĐ 4): MoMo / VNPay thu gói 149k rồi gọi ngầm Webhook có chữ ký HMAC-SHA256 mở gói.",
            "🌐 Mọi kết nối ra ngoài đều mã hóa HTTPS TLS 1.3"
          ]
        }
      ]
    },
    "p02_db_5c": {
      "id": "p02_db_5c",
      "name": "03. DB Toàn Cảnh (5 Cụm · 19 Bảng)",
      "items": [
        {
          "title": "public.users",
          "bullets": [
            "id [PK] uuid",
            "email [UQ,NN] varchar",
            "password_hash [NN] varchar",
            "full_name [NN] varchar",
            "created_at timestamptz",
            "deactivated_at timestamptz"
          ]
        },
        {
          "title": "public.user_devices",
          "bullets": [
            "id [PK] uuid",
            "user_id [FK,NN] uuid",
            "push_token [UQ,NN] varchar",
            "platform [NN] varchar",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.subjects",
          "bullets": [
            "id [PK] uuid",
            "user_id [FK,NN] uuid",
            "name [NN] varchar",
            "semester varchar",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.subject_keywords",
          "bullets": [
            "id [PK] uuid",
            "subject_id [FK,NN] uuid",
            "term [NN] varchar",
            "frequency [NN] int"
          ]
        },
        {
          "title": "public.recordings",
          "bullets": [
            "id [PK] uuid",
            "subject_id [FK,NN] uuid",
            "recording_number int",
            "recorded_at timestamptz",
            "audio_url varchar",
            "duration_seconds int",
            "status [NN] recording_status",
            "share_token [UQ] varchar",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.transcript_lines",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK,NN] uuid",
            "order_index [NN] int",
            "start_time_seconds [NN] decimal(10,3)",
            "end_time_seconds [NN] decimal(10,3)",
            "text [NN] text"
          ]
        },
        {
          "title": "public.ai_outputs",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK,UQ,NN] uuid",
            "content_type content_type",
            "summary_text text",
            "detail_text text",
            "mindmap_json jsonb",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.recording_questions",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK,NN] uuid",
            "question_text [NN] text",
            "question_type [NN] question_type",
            "options_json jsonb",
            "correct_answer text",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.flagged_segments",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK,NN] uuid",
            "start_time_seconds [NN] decimal(10,3)",
            "end_time_seconds [NN] decimal(10,3)",
            "reason text",
            "is_resolved [NN] boolean",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.transcript_reports",
          "bullets": [
            "id [PK] uuid",
            "transcript_line_id [FK,NN] uuid",
            "reported_by_user_id [FK,NN] uuid",
            "note text",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.slides",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK,NN] uuid",
            "file_url [NN] varchar",
            "uploaded_at timestamptz"
          ]
        },
        {
          "title": "public.slide_pages",
          "bullets": [
            "id [PK] uuid",
            "slide_id [FK,NN] uuid",
            "page_number [NN] int",
            "matched_segment_id [FK] uuid"
          ]
        },
        {
          "title": "public.exams",
          "bullets": [
            "id [PK] uuid",
            "subject_id [FK,NN] uuid",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.exam_questions",
          "bullets": [
            "id [PK] uuid",
            "exam_id [FK,NN] uuid",
            "source_recording_id [FK] uuid",
            "question_text [NN] text",
            "question_type [NN] question_type",
            "options_json jsonb",
            "correct_answer text"
          ]
        },
        {
          "title": "public.exam_results",
          "bullets": [
            "id [PK] uuid",
            "exam_id [FK,NN] uuid",
            "user_id [FK,NN] uuid",
            "score decimal(5,2)",
            "weak_chapters_json jsonb",
            "taken_at timestamptz"
          ]
        },
        {
          "title": "public.question_responses",
          "bullets": [
            "id [PK] uuid",
            "user_id [FK,NN] uuid",
            "source_type [NN] question_source",
            "recording_question_id [FK] uuid",
            "exam_question_id [FK] uuid",
            "exam_result_id [FK] uuid",
            "is_correct boolean",
            "answered_at timestamptz",
            "next_review_at timestamptz"
          ]
        },
        {
          "title": "public.orders",
          "bullets": [
            "id [PK] uuid",
            "user_id [FK,NN] uuid",
            "plan_type [NN] plan_type",
            "amount [NN] decimal(12,0)",
            "gateway [NN] payment_gateway",
            "transaction_id [UQ] varchar",
            "status [NN] order_status",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.subscriptions",
          "bullets": [
            "id [PK] uuid",
            "owner_user_id [FK,NN] uuid",
            "order_id [FK,UQ,NN] uuid",
            "plan_type [NN] plan_type",
            "start_date date",
            "end_date date",
            "status [NN] subscription_status",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.subscription_members",
          "bullets": [
            "subscription_id [FK,NN] uuid",
            "user_id [FK,NN] uuid",
            "joined_at timestamptz"
          ]
        }
      ]
    },
    "p02a_db_mvp": {
      "id": "p02a_db_mvp",
      "name": "04. DB Schema MVP (10 Bảng Lõi)",
      "items": [
        {
          "title": "public.users",
          "bullets": [
            "id [PK] uuid",
            "email [UQ, NN] varchar",
            "password_hash [NN] varchar (argon2)",
            "full_name [NN] varchar",
            "created_at timestamptz",
            "deactivated_at timestamptz"
          ]
        },
        {
          "title": "public.user_devices",
          "bullets": [
            "id [PK] uuid",
            "user_id [FK, NN] uuid → users.id",
            "push_token [UQ, NN] varchar",
            "platform [NN] varchar (android/ios)",
            "created_at timestamptz",
            "INDEX: idx_user_devices_user_id"
          ]
        },
        {
          "title": "public.subjects",
          "bullets": [
            "id [PK] uuid",
            "user_id [FK, NN] uuid → users.id",
            "name [NN] varchar",
            "semester varchar",
            "created_at timestamptz",
            "INDEX: idx_subjects_user_id"
          ]
        },
        {
          "title": "public.subject_keywords",
          "bullets": [
            "id [PK] uuid",
            "subject_id [FK, NN] uuid → subjects.id",
            "term [NN] varchar",
            "frequency [NN] int (default 1)",
            "INDEX: uq_subject_keywords (subject_id, term)"
          ]
        },
        {
          "title": "public.recordings",
          "bullets": [
            "id [PK] uuid",
            "subject_id [FK, NN] uuid → subjects.id",
            "recording_number int (số buổi MAX+1)",
            "recorded_at timestamptz (giờ thu gốc)",
            "audio_url varchar (khoá MinIO)",
            "duration_seconds int",
            "status [NN] recording_status",
            "share_token [UQ] varchar (UUIDv4 share)",
            "created_at timestamptz",
            "INDEX: uq_recordings (subject_id, recording_number)"
          ]
        },
        {
          "title": "public.transcript_lines",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK, NN] uuid → recordings.id",
            "order_index [NN] int",
            "start_time_seconds [NN] decimal(10,3)",
            "end_time_seconds [NN] decimal(10,3)",
            "text [NN] text",
            "INDEX: uq_transcript_lines (recording_id, order_index)"
          ]
        },
        {
          "title": "public.transcript_reports",
          "bullets": [
            "id [PK] uuid",
            "transcript_line_id [FK] uuid",
            "reported_by_user_id [FK] uuid",
            "note text",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.ai_outputs",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK, UQ, NN] uuid → recordings.id (1-1)",
            "content_type content_type (giang_bai / hop_nhom...)",
            "summary_text text (gạch đầu dòng tóm tắt)",
            "detail_text text (diễn giải chi tiết theo chủ đề)",
            "mindmap_json jsonb (cây sơ đồ tư duy)",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.recording_questions",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK, NN] uuid → recordings.id",
            "question_text [NN] text",
            "question_type [NN] question_type (mcq / essay)",
            "options_json jsonb (4 đáp án A/B/C/D)",
            "correct_answer text",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.flagged_segments",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK, NN] uuid → recordings.id",
            "start_time_seconds [NN] decimal(10,3)",
            "end_time_seconds [NN] decimal(10,3)",
            "reason text (lý do cần nghe đối chiếu)"
          ]
        }
      ]
    },
    "p02b_db_ext": {
      "id": "p02b_db_ext",
      "name": "05. DB Schema Mở Rộng (9 Bảng GĐ 2–4)",
      "items": [
        {
          "title": "public.slides",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK, NN] uuid → recordings.id",
            "file_url [NN] varchar (MinIO/S3)",
            "uploaded_at timestamptz"
          ]
        },
        {
          "title": "public.slide_pages",
          "bullets": [
            "id [PK] uuid",
            "slide_id [FK, NN] uuid → slides.id",
            "page_number [NN] int",
            "matched_segment_id [FK] uuid → transcript_lines (SET NULL)",
            "INDEX: uq_slide_pages (slide_id, page_number)"
          ]
        },
        {
          "title": "8 KIỂU ENUM CỐ ĐỊNH TRONG 001_schema.sql",
          "bullets": [
            "• recording_status: uploading | queued | processing | done | failed",
            "• content_type: giang_bai | hop_nhom | hoi_dap | hon_hop",
            "• question_type: mcq | essay",
            "• question_source: recording_question | exam_question",
            "• plan_type: month | semester | year | group",
            "• order_status: pending | paid | failed",
            "• subscription_status: active | canceled (hết hạn xét qua end_date)",
            "• payment_gateway: momo | vnpay",
            "Ràng buộc cứng ngay tại tầng Database Postgres"
          ]
        },
        {
          "title": "public.exams",
          "bullets": [
            "id [PK] uuid",
            "subject_id [FK, NN] uuid → subjects.id (CASCADE)",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.exam_questions",
          "bullets": [
            "id [PK] uuid",
            "exam_id [FK, NN] uuid → exams.id",
            "source_recording_id [FK] uuid → recordings.id (SET NULL)",
            "question_text [NN] text",
            "question_type [NN] question_type",
            "options_json jsonb",
            "correct_answer text"
          ]
        },
        {
          "title": "public.exam_results",
          "bullets": [
            "id [PK] uuid",
            "exam_id [FK, NN] uuid → exams.id",
            "user_id [FK, NN] uuid → users.id",
            "score decimal(5,2)",
            "weak_chapters_json jsonb (chương yếu cần ôn)",
            "taken_at timestamptz"
          ]
        },
        {
          "title": "public.question_responses",
          "bullets": [
            "id [PK] uuid",
            "user_id [FK, NN] uuid → users.id",
            "source_type [NN] question_source",
            "recording_question_id [FK] uuid (nullable)",
            "exam_question_id [FK] uuid (nullable)",
            "exam_result_id [FK] uuid (nullable)",
            "is_correct boolean",
            "next_review_at timestamptz (Cron 6AM quét)",
            "INDEX: idx_responses_review (user_id, next_review_at)"
          ]
        },
        {
          "title": "public.orders",
          "bullets": [
            "id [PK] uuid",
            "user_id [FK, NN] uuid → users.id (RESTRICT)",
            "plan_type [NN] plan_type",
            "amount [NN] decimal(12,0) (VND)",
            "gateway [NN] payment_gateway",
            "transaction_id [UQ] varchar (mã đối soát)",
            "status [NN] order_status (default 'pending')",
            "created_at timestamptz"
          ]
        },
        {
          "title": "public.subscriptions",
          "bullets": [
            "id [PK] uuid",
            "owner_user_id [FK, NN] uuid → users.id (RESTRICT)",
            "order_id [FK, UQ, NN] uuid → orders.id (1-1)",
            "plan_type [NN] plan_type",
            "start_date date",
            "end_date date (kiểm tra >= hôm nay)",
            "status [NN] subscription_status"
          ]
        },
        {
          "title": "public.subscription_members",
          "bullets": [
            "subscription_id [PK, FK] uuid → subscriptions.id",
            "user_id [PK, FK] uuid → users.id",
            "joined_at timestamptz",
            "INDEX: PK kép (subscription_id, user_id)"
          ]
        }
      ]
    },
    "p03a_seq_up": {
      "id": "p03a_seq_up",
      "name": "06. Sequence: Upload 202 & AI",
      "items": [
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
        },
        {
          "title": "📋 Các Bước Tuần Tự (Sequence Steps)",
          "bullets": [
            "1. POST /api/v1/recordings/upload (Bearer JWT + file .m4a/.opus + subject_id)",
            "2. Check đúng chủ môn → PUT file MinIO + INSERT recordings (status='uploading', buổi MAX+1)",
            "3. LPUSH phiếu việc JSON (recording_id, audio_url, subject_id)",
            "4. UPDATE recordings SET status='queued'",
            "5. HTTP 202 Accepted {recording_id} (< 1 giây — giải phóng điện thoại)",
            "6. BRPOP bốc phiếu việc khi GPU rảnh",
            "7. UPDATE status='processing' + Tải audio về /tmp + lấy subject_keywords → chạy 4 trạm AI",
            "8a. [Thành công] 1 ACID Transaction: ghi đủ 4 bảng kết quả AI + UPDATE status='done'",
            "9a. Bắn FCM Push: 'Buổi học đã tóm tắt xong, bấm mở 4 Tab!'",
            "8b. [Gặp lỗi] ROLLBACK sạch + xả cache CUDA + UPDATE status='failed'",
            "9b. Bắn FCM báo lỗi để sinh viên bấm [Thử lại] (POST /recordings/{id}/retry)",
            "10. Mở bài: GET /api/v1/recordings/{id} (Bearer JWT chính chủ)",
            "11. Đọc 4 bảng + ký Presigned URL MinIO (hạn 60 phút)",
            "12. Trả JSON 4 Tab + transcript_lines + Presigned URL (hỗ trợ HTTP Range chạm chữ tua giây)"
          ]
        }
      ]
    },
    "p03b_seq_auth": {
      "id": "p03b_seq_auth",
      "name": "08. Sequence: Auth JWT & Webhook",
      "items": [
        {
          "title": "PHẦN A — ĐĂNG NHẬP ARGON2 + JWT & ĐĂNG KÝ THIẾT BỊ FCM [TASK 2]",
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
            "POST /payments/webhook"
          ]
        },
        {
          "title": "📋 Các Bước Tuần Tự (Sequence Steps)",
          "bullets": [
            "1. POST /api/v1/auth/login (email, password)",
            "2. SELECT users & đối chiếu Argon2 (kiểm tra deactivated_at IS NULL)",
            "3. Trả thẻ JWT (App cất vào SecureStore, gắn vào mọi request sau)",
            "4. POST /api/v1/devices (push_token, platform='android') kèm Bearer JWT",
            "5. INSERT user_devices ON CONFLICT (push_token) DO UPDATE (không tạo dòng trùng)",
            "6. POST /api/v1/payments/create-order (plan_type='semester', gateway='momo')",
            "7. Lấy giá chuẩn 149.000đ trên Server → INSERT orders (status='pending')",
            "8. Tạo phiên thanh toán → nhận pay_url / mã VietQR",
            "9. Trả pay_url → Mở Deeplink sang App Ví (App mình tuyệt đối không chạm thẻ/PIN)",
            "10. Khách trừ tiền xong → MoMo/VNPay gọi ngầm POST /payments/webhook",
            "11a. [Khớp HMAC & đúng 149k] 1 ACID Tx: UPDATE orders SET status='paid' WHERE status='pending' + tạo subscriptions",
            "12a. Trả HTTP 200 OK để đối tác ngừng bắn lặp (nếu lỡ bắn lặp, WHERE status='pending' tự chặn)",
            "13a. Bắn FCM mở khoá ngay Thi thử cuối kỳ & Làn ưu tiên VIP",
            "11b. [Giả mạo / Sai tiền] Từ chối ngay HTTP 400 Bad Request + ghi log cảnh báo bảo mật"
          ]
        }
      ]
    },
    "p04_state": {
      "id": "p04_state",
      "name": "07. State Machine (5 Trạng Thái & Tự Cứu Hộ)",
      "items": [
        {
          "title": "1. Đang Thu Âm Trong Giảng Đường (90p)",
          "bullets": [
            "🎯 Mục đích: Ghi trọn buổi học không bị Android tự tắt app.",
            "• Chạy chế độ ưu tiên (Foreground Service) giữ micro khi khóa màn hình.",
            "• Cho bấm Bookmark đánh dấu giây thầy giảng khó hiểu.",
            "📱 Đang nằm trên điện thoại sinh viên"
          ]
        },
        {
          "title": "2. Mất 4G → Cất Tạm Vào Máy (SQLite)",
          "bullets": [
            "🎯 Mục đích: Giảng đường tầng hầm rớt sóng cũng tuyệt đối không mất bài.",
            "• Nén gọn còn ~15MB (.m4a), lưu vào bảng pending_uploads trên máy.",
            "• Vừa bắt lại được Wi-Fi/4G là App tự động gửi bù lên Server!",
            "🛡️ Chỉ xóa bản nháp SAU KHI Server báo nhận 202 OK"
          ]
        },
        {
          "title": "TRẠNG THÁI 1: uploading (Đang Nhận File)",
          "bullets": [
            "🎯 Mục đích: FastAPI đang nhận file từ điện thoại đổ vào kho MinIO.",
            "• Vừa tạo dòng phiếu trong bảng recordings (đánh số buổi MAX+1).",
            "• Chưa thả vé vào Redis nên nếu rớt mạng lúc này cũng không gây lỗi AI.",
            "✍️ Quyền ghi: FastAPI"
          ]
        },
        {
          "title": "TRẠNG THÁI 2: queued (Đang Xếp Hàng Chờ)",
          "bullets": [
            "🎯 Mục đích: File đã cất an toàn trên MinIO, đang chờ máy GPU rảnh tới lượt.",
            "• FastAPI đã thả phiếu việc vào Redis và trả HTTP 202 cho điện thoại đi làm việc khác.",
            "• Màn hình App hiện trạng thái 'Đang chờ AI xử lý'.",
            "➡️ Đang nằm gọn trong hàng đợi Redis"
          ]
        },
        {
          "title": "TRẠNG THÁI 3: processing (Máy GPU Đang Chạy)",
          "bullets": [
            "🎯 Mục đích: PC GPU ở nhà đã rút phiếu ra và đang chạy 4 Trạm AI.",
            "• Vừa nhận việc sẽ cập nhật giờ bắt đầu (updated_at) làm mốc tính giờ cứu hộ.",
            "• Chạy lần lượt: Cắt im lặng → Bóc chữ → Dọn chữ → Sinh 4 Tab.",
            "⏱️ Bình thường mất 5–8 phút (giới hạn cứu hộ: 15 phút)"
          ]
        },
        {
          "title": "TRẠNG THÁI 4A: done (Đã Xong Hoàn Hảo!)",
          "bullets": [
            "🎯 Mục đích: 4 Tab kết quả đã nằm chắc trong Database, sẵn sàng học bài.",
            "• Ghi đủ 4 bảng AI trong 1 lượt trọn gói (ACID) xong mới đổi sang 'done'.",
            "• Bắn chuông thông báo FCM để sinh viên bấm vào xem & tua loa ngay.",
            "✅ Đích cuối thành công"
          ]
        },
        {
          "title": "TRẠNG THÁI 4B: failed (Dừng Lỗi An Toàn)",
          "bullets": [
            "🎯 Mục đích: Điểm dừng an toàn khi AI lỗi hoặc máy GPU mất điện — không để app xoay vòng mãi.",
            "• Hủy sạch dữ liệu ghi dở (ROLLBACK), giải phóng card GPU, lưu lý do vào error_message.",
            "• Bắn chuông báo lỗi để sinh viên mở App bấm nút [Thử lại] chạy lại từ đầu.",
            "🛡️ File ghi âm gốc vẫn nằm nguyên trên MinIO, không mất gì!"
          ]
        },
        {
          "title": "Nút [Thử Lại] Trên App (Không Cần Gửi Lại File 4G) [Task 07 & 11]",
          "bullets": [
            "🎯 Mục đích: Cho sinh viên bấm chạy lại AI chỉ bằng 1 chạm khi bài bị lỗi.",
            "1. Không tốn 4G: Vì file âm thanh gốc vẫn còn nguyên trên MinIO từ lần đầu.",
            "2. Chống bấm đúp: API chỉ chấp nhận bài đang ở trạng thái 'failed', đổi ngược thành 'queued' rồi thả lại vé vào Redis.",
            "➡️ Đường hồi sinh: failed → queued"
          ]
        },
        {
          "title": "Đồng Hồ Cứu Hộ Tự Động (Chạy 5 Phút/Lần Trên VPS) [Task 08]",
          "bullets": [
            "🎯 Mục đích: Tự cứu các bài bị kẹt treo nếu PC GPU ở nhà bị cúp điện đột ngột.",
            "1. Tại sao cần: Khi mất điện hoặc máy tắt ngang (kill -9), code Python chết đứng không kịp tự báo lỗi.",
            "2. Cách tự cứu: Mỗi 5 phút VPS quét bài nào đứng ở 'processing' quá 15 phút (theo updated_at) → tự ép về 'failed' để bấm [Thử lại].",
            "⏰ Chạy 24/7 trên VPS (APScheduler) — nhà cúp điện vẫn cứu được!"
          ]
        }
      ]
    },
    "p05_dflow": {
      "id": "p05_dflow",
      "name": "10. Data Flow (4 Trạm AI & 8GB VRAM)",
      "items": [
        {
          "title": "Chuẩn Bị Nguyên Liệu",
          "bullets": [
            "🎯 Mục đích: Lấy đủ file âm thanh & từ điển môn trước khi chạy AI.",
            "1. Tải file .m4a (~15MB) từ kho MinIO về ổ tạm /tmp.",
            "2. Đọc danh sách từ khó của môn (subject_keywords) từ Postgres.",
            "➡️ Đưa vào Trạm 1"
          ]
        },
        {
          "title": "Trạm 1: Cắt Đoạn Im Lặng (Silero VAD)",
          "bullets": [
            "🎯 Mục đích: Loại bỏ đoạn thầy viết bảng im lặng & tiếng quạt để AI chạy nhanh hơn.",
            "1. Lọc gọn: Cắt bỏ khoảng lặng >0.5s (giảm 20–30% độ dài), chia cụm nhỏ ≤20s.",
            "2. Giữ đúng giây: Ghi lại bảng quy đổi Offset Map để không bị lệch giây lúc tua loa.",
            "🔧 File: step1_vad.py"
          ]
        },
        {
          "title": "Bí Quyết Không Tràn 8GB VRAM",
          "bullets": [
            "🎯 Mục đích: Giúp card RTX 8GB chạy mượt cả 2 model mà không sập (OOM).",
            "Cách làm: Mở hẳn 1 chương trình con (subprocess) chạy Trạm 2 (~2GB) → bóc xong tắt hẳn chương trình là hệ điều hành trả sạch về 0GB cho Trạm 3 (~5.7GB)!",
            "🛡️ Đỉnh VRAM chỉ ~5.7GB < 8GB"
          ]
        },
        {
          "title": "Trạm 2: Nghe Giọng Ra Chữ (PhoWhisper)",
          "bullets": [
            "🎯 Mục đích: Chép lời bài giảng tiếng Việt xen tiếng Anh kèm mốc mili-giây.",
            "1. Nghe chuẩn: Dùng model VinAI chuyên giọng Việt, mớm từ điển môn vào initial_prompt.",
            "2. Trả mốc giây: Cộng ngược bảng Offset Map về đúng giây gốc của file 90 phút.",
            "🔧 step2_asr.py · ~2.0GB VRAM (CT2 int8)"
          ]
        },
        {
          "title": "Trạm 3: Dọn Từ Đệm (Qwen2.5-7B 4-bit)",
          "bullets": [
            "🎯 Mục đích: Biến lời nói thô thành văn bản sạch đẹp mà KHÔNG xê dịch giây.",
            "1. Làm đẹp chữ: Bỏ từ đệm ('ờ, à, thì, là') & thêm dấu câu (khóa temp=0.1 cấm tự bịa).",
            "2. Khóa thời gian: Sửa theo từng mã dòng nên mốc bắt đầu/kết thúc giữ nguyên 100%.",
            "🔧 step3_llm_small.py · ~5.7GB VRAM"
          ]
        },
        {
          "title": "Cắt Nhỏ Bài Dài & Dọn Ổ Tạm",
          "bullets": [
            "🎯 Mục đích: Giúp AI đọc kỹ không sót ý & không làm đầy ổ cứng PC.",
            "1. Cắt khúc: Chia bài 90p thành từng khúc ≤15p để Trạm 4 tóm tắt đủ chi tiết.",
            "2. Dọn rác: Khối finally luôn tự xóa file tạm trong /tmp dù chạy thành công hay lỗi.",
            "🧹 Luôn sạch ổ SSD sau mỗi bài"
          ]
        },
        {
          "title": "Trạm 4: Sinh 4 Tab Học Bài (Prompt V5)",
          "bullets": [
            "🎯 Mục đích: Đọc văn bản sạch để tạo Tóm tắt, Chi tiết, Mindmap & 10 câu hỏi.",
            "1. An toàn: Chống bẫy Prompt Injection từ lời nói trong lớp, ẩn tên riêng nhạy cảm.",
            "2. Không đoán mò: Lỗi nhẹ tự sửa (Mức A); đoạn ồn mờ đẩy ra cờ vàng (Mức B, C) cho SV tự nghe lại.",
            "🔧 step4_llm_main.py · Gọi LLM API"
          ]
        },
        {
          "title": "Trạm 5: Kiểm Duyệt Khuôn (Pydantic)",
          "bullets": [
            "🎯 Mục đích: Nhân viên KCS kiểm tra kết quả AI trước khi cho lưu vào Database.",
            "1. Đúng khuôn: Bắt buộc đủ 4 phần JSON và đúng kiểu số mili-giây decimal(10,3).",
            "2. Chặn AI bịa: Từ chối ngay nếu AI bịa ra số giây lớn hơn tổng độ dài bài giảng!",
            "✅ Đảm bảo 100% không làm sập App Mobile"
          ]
        },
        {
          "title": "Đầu Ra 1: Từng Câu Kèm Mốc Giây",
          "bullets": [
            "🎯 Mục đích: Dùng cho tính năng bấm vào chữ nào loa tua đúng câu đó.",
            "Lưu vào: Bảng transcript_lines (sau này GĐ 3 dùng thêm cho tìm kiếm thi thử RAG).",
            "➡️ Ghi vào PostgreSQL"
          ]
        },
        {
          "title": "Đầu Ra 2: 4 Tab Học & Đoạn Tô Vàng",
          "bullets": [
            "🎯 Mục đích: Dùng để hiện ngay 4 màn hình ôn bài & cảnh báo đoạn nghe mờ.",
            "Lưu vào: 3 bảng ai_outputs, recording_questions và flagged_segments cùng 1 lượt ACID.",
            "➡️ Ghi trọn gói 4 bảng DB"
          ]
        }
      ]
    },
    "p06_story": {
      "id": "p06_story",
      "name": "01. Story Map (Hành Trình SV & Cắt MVP)",
      "items": [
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
            "📌 Cần bật xong Docker 3 kho (Postgres 19 bảng + Redis + MinIO) → Sang Ô 2"
          ]
        },
        {
          "title": "2. [RỦI RO SỐ 1] Thu Âm 90p & Chống Mất File [Task 10]",
          "bullets": [
            "🎯 Mục đích: Ngồi trong giảng đường thu âm 90 phút an toàn tuyệt đối.",
            "① Không bị ngắt: Khóa màn hình bỏ túi vẫn thu bền (Foreground Service), có nút Bookmark đánh dấu chỗ khó.",
            "② Rớt 4G không mất: Nén nhẹ còn ~15MB (.m4a); mất mạng tự giữ trong điện thoại (SQLite), có sóng tự gửi bù.",
            "⚠️ Bắt buộc test thật trên máy Android → Gửi file sang Ô 3"
          ]
        },
        {
          "title": "3. AI Sinh 4 Tab, Chạm Chữ Tua Loa & Cứu Lỗi [Task 04–08, 11]",
          "bullets": [
            "🎯 Mục đích: Biến buổi giảng 90 phút thành tài liệu ôn bài siêu nhanh.",
            "① Ra đủ 4 Tab: Tóm tắt · Chi tiết · Mindmap · 10 câu hỏi ôn tập (nghe chuẩn cả tiếng Việt lẫn tiếng Anh).",
            "② Tiện & An toàn: Bấm vào chữ nào loa phát đúng giây đó; tô vàng đoạn ồn; có nút [Báo sai] và [Thử lại].",
            "⏱️ Xong 1 buổi 90 phút trong tối đa 10 phút (SLA ≤ 10p)"
          ]
        },
        {
          "title": "(Chưa làm ở MVP — khoá cứng phạm vi",
          "bullets": [
            "để ra mắt nhanh trong 6–8 tuần)"
          ]
        },
        {
          "title": "Đính Kèm Slide PDF [Làm ở GĐ 2]",
          "bullets": [
            "🎯 Mục đích: Xem slide của thầy kèm đúng giọng thầy giảng trang đó.",
            "Cách hoạt động: Sinh viên tải file PDF lên → AI tự ghép từng trang slide khớp với câu giảng (bảng slides & slide_pages).",
            "🔒 Tạm gác qua sau MVP"
          ]
        },
        {
          "title": "Bản iPhone (iOS) & Nhắc Ôn 6h Sáng [GĐ 2–3]",
          "bullets": [
            "🎯 Mục đích: Mở rộng sang iPhone và tự nhắc ôn lại câu hay làm sai.",
            "Cách hoạt động: Mỗi 6h sáng hệ thống tự nhắc ôn 5 ý chính & câu sắp quên (Spaced Repetition).",
            "🔒 Tạm gác qua sau MVP"
          ]
        },
        {
          "title": "Chia Sẻ Link Web & Thi Thử 50 Câu [GĐ 2–3]",
          "bullets": [
            "🎯 Mục đích: Gửi tóm tắt cho bạn cùng lớp & luyện đề tổng hợp cuối kỳ.",
            "Cách hoạt động: Link Web chỉ hiện tóm tắt (ẩn 100% file ghi âm gốc); AI gom 15 buổi sinh đề thi thử (Qdrant).",
            "🔒 Tạm gác qua sau MVP"
          ]
        },
        {
          "title": "Làn Ưu Tiên Cho Khách VIP Mùa Thi [GĐ 4]",
          "bullets": [
            "🎯 Mục đích: Giúp người trả tiền được AI chạy trước vào tuần cao điểm ôn thi.",
            "Cách hoạt động: Tách thêm 1 hàng đợi ưu tiên trên Redis (Priority Queue) chạy trước làn Free.",
            "🔒 Tạm gác qua sau MVP"
          ]
        },
        {
          "title": "Xuất Tài Liệu Ra File PDF / Word [GĐ 4]",
          "bullets": [
            "🎯 Mục đích: Tải trọn bộ ghi chú và câu hỏi cả môn ra file đẹp để in ôn thi.",
            "Cách hoạt động: Quyền lợi mở khóa riêng cho sinh viên mua gói Học kỳ.",
            "🔒 Tạm gác qua sau MVP"
          ]
        },
        {
          "title": "Gói Học Kỳ 149k & Gói Nhóm 399k [GĐ 4–5]",
          "bullets": [
            "🎯 Mục đích: Thu tiền tự động để nuôi hệ thống và bán cho nhóm lớp / trường.",
            "Cách hoạt động: Quét QR MoMo/VNPay → ngân hàng báo ngầm (Webhook HMAC) → tự động bật VIP cho cá nhân hoặc nhóm 4 bạn.",
            "🔒 Tạm gác qua sau MVP"
          ]
        }
      ]
    },
    "p07_flow": {
      "id": "p07_flow",
      "name": "09. Flowchart (Offline 4G & Chống Xem Trộm)",
      "items": [
        {
          "title": "Bước 1: Nén Nhỏ File Ngay Trên Điện Thoại",
          "bullets": [
            "🎯 Mục đích: Nén buổi học 90p từ ~500MB xuống chỉ ~15MB (.m4a) và lưu giờ thu thật (recorded_at)."
          ]
        },
        {
          "title": "Cất Tạm Vào Bộ Nhớ Máy (SQLite)",
          "bullets": [
            "🎯 Mục đích: Mất sóng 4G → giữ nguyên file, môn học & Bookmark trên máy; vừa có mạng lại tự đẩy bù!"
          ]
        },
        {
          "title": "Bước 2: Gửi File Lên Server",
          "bullets": [
            "🎯 Mục đích: Gửi file nén .m4a + mã môn + thẻ JWT + mã chống trùng (client_uuid) tới POST /recordings/upload."
          ]
        },
        {
          "title": "Giữ Nguyên File & Chờ Gửi Lại Từ Từ",
          "bullets": [
            "🎯 Mục đích: Mạng yếu/Server bận → KHÔNG xóa file! Chờ giãn dần 10s → 30s → 2p (Backoff) rồi gửi lại."
          ]
        },
        {
          "title": "Bước 3: Nhận 'Đã Nhận 202' → Mới Xóa Bản Nháp",
          "bullets": [
            "🎯 Mục đích: Chắc chắn Server đã giữ file an toàn mới xóa file tạm trên máy, rồi chờ chuông FCM!"
          ]
        },
        {
          "title": "Chặn Đứng Kẻ Lạ: Báo Lỗi 401 / 403",
          "bullets": [
            "🎯 Mục đích: Chưa đăng nhập hoặc thẻ JWT hết hạn → chặn 401. Cố đổi ID xem trộm bài bạn khác (IDOR) → chặn 403!"
          ]
        },
        {
          "title": "Đúng Chính Chủ Mở Trên App",
          "bullets": [
            "🎯 Mục đích: Trả đầy đủ 4 Tab học bài + từng dòng chữ tua loa + Link nghe tạm 60 phút từ MinIO."
          ]
        },
        {
          "title": "Link Không Tồn Tại: Báo Lỗi 404",
          "bullets": [
            "🎯 Mục đích: Sai mã chia sẻ → trả 404 + Nginx giới hạn tốc độ bấm (Rate Limit) chặn tool tự động dò link!"
          ]
        },
        {
          "title": "Bộ Lọc Bảo Vệ Giọng Thầy (Zero Raw Audio) [GĐ 2]",
          "bullets": [
            "🎯 Mục đích: Chỉ lấy Tóm tắt & Câu hỏi — cắt bỏ 100% file ghi âm gốc & lời thô ngay tại Server!"
          ]
        }
      ]
    },
    "p08_deploy": {
      "id": "p08_deploy",
      "name": "11. Deployment (VPS Docker Kín & PC GPU VPN)",
      "items": [
        {
          "title": "Thiết Bị Người Dùng",
          "bullets": [
            "🎯 Mục đích: Nơi sinh viên và bạn cùng lớp sử dụng hàng ngày.",
            "1. App điện thoại Android/iOS (Expo).",
            "2. Trình duyệt mở link chia sẻ (GĐ 2).",
            "🔒 Chỉ được phép gọi vào đúng cổng HTTPS :443"
          ]
        },
        {
          "title": "Dịch Vụ Cloud Đối Tác",
          "bullets": [
            "🎯 Mục đích: Các dịch vụ bên ngoài giúp báo chuông, thu tiền & chạy Trạm 4.",
            "1. Firebase FCM bắn chuông thông báo.",
            "2. MoMo/VNPay (GĐ 4) & LLM API (Trạm 4).",
            "🔒 Truyền dữ liệu mã hóa HTTPS TLS 1.3"
          ]
        },
        {
          "title": "Hộp 1 · Nginx: Cánh Cửa Duy Nhất Mở Ra Internet (0.0.0.0:80/443)",
          "bullets": [
            "🎯 Mục đích: Đứng gác ngoài cùng VPS: bật ổ khóa HTTPS miễn phí (Let's Encrypt), chặn spam (Rate Limit), chặn file nặng quá 100MB rồi chuyển tiếp vào FastAPI (:8000).",
            "➡️ 0.0.0.0:443 → ghiam_backend:8000"
          ]
        },
        {
          "title": "Hộp 2 · ghiam_backend (Bộ Não FastAPI)",
          "bullets": [
            "🎯 Mục đích: Chạy code Backend xử lý mọi yêu cầu API & kiểm tra sức khỏe 3 kho (/health).",
            "Cách chạy: Modular Monolith 3 tầng chạy trên Uvicorn cổng nội bộ :8000 (2–4 workers).",
            "🔒 Nằm kín trong mạng Docker nội bộ"
          ]
        },
        {
          "title": "Hộp 3 · ghiam_scheduler (Đồng Hồ Hẹn Giờ)",
          "bullets": [
            "🎯 Mục đích: Tự chạy các việc định kỳ 24/7 trên VPS.",
            "• 5 phút/lần: Cứu bài AI kẹt quá 15p.",
            "• 2h sáng & 6h sáng: Sao lưu DB (pg_dump) & nhắc ôn.",
            "🔧 APScheduler chạy độc lập với API"
          ]
        },
        {
          "title": "Hộp 4 · ghiam_postgres (Kho 19 Bảng)",
          "bullets": [
            "🎯 Mục đích: Lưu trọn 19 bảng dữ liệu & 8 kiểu ENUM an toàn ACID.",
            "Chống mất dữ liệu: Gắn ổ đĩa ngoài pg_data — cập nhật code/khởi động lại hộp vẫn còn nguyên DB!",
            "🔒 Cổng nội bộ :5432 · Ổ đĩa: pg_data"
          ]
        },
        {
          "title": "Hộp 5 · ghiam_redis (Hàng Đợi Việc)",
          "bullets": [
            "🎯 Mục đích: Giữ phiếu chờ AI & phiên đăng nhập (Refresh Token) siêu nhanh trên RAM.",
            "Chống mất đơn: Bật ghi nhật ký đĩa (--appendonly yes) để khởi động lại VPS không mất hàng đợi.",
            "🔒 Cổng nội bộ :6379 · Ổ đĩa: redis_data"
          ]
        },
        {
          "title": "Hộp 6 · ghiam_minio (Kho File Ghi Âm)",
          "bullets": [
            "🎯 Mục đích: Lưu toàn bộ file .m4a trong bucket 'ghiam-audio' & cấp link nghe tạm 60p.",
            "Bảo mật: Dùng bản tối giản chainguard/minio ít lỗ hổng bảo mật + gắn ổ đĩa minio_data.",
            "🔒 Cổng nội bộ :9000 · Ổ đĩa: minio_data"
          ]
        },
        {
          "title": "Hộp 7 · ghiam_qdrant [Bật Từ GĐ 3]",
          "bullets": [
            "🎯 Mục đích: Kho Vector giúp tìm 20–30 đoạn giảng trọng tâm để tạo đề thi thử cuối kỳ.",
            "Lưu ý MVP: Chưa bật hộp này ở bản MVP để tiết kiệm RAM cho VPS.",
            "🔒 Cổng nội bộ :6333 · Mở sau MVP"
          ]
        },
        {
          "title": "Đường Hầm Mã Hóa WireGuard VPN",
          "bullets": [
            "🎯 Mục đích: Nối máy tính GPU đặt ở nhà lên Cloud VPS như cắm chung 1 dây mạng trong phòng.",
            "Lợi ích lớn: PC nhà tự chủ động gọi lên VPS — KHÔNG phải mở cổng modem Wi-Fi nhà (vượt CGNAT, cực an toàn!).",
            "🔒 Cổng VPN: WireGuard UDP :51820"
          ]
        },
        {
          "title": "Máy Tính GPU Tại Nhà (RTX 8GB+ VRAM)",
          "bullets": [
            "🎯 Mục đích: Chạy trọn 4 Trạm AI với chi phí AI gần như 0đ (nhà cúp điện VPS vẫn sống 24/7!).",
            "1. Trạm 1: Silero VAD cắt đoạn im lặng.",
            "2. Trạm 2: PhoWhisper int8 (~2GB, tắt tiến trình xả sạch VRAM).",
            "3. Trạm 3: Qwen2.5-7B 4-bit (~5.7GB dọn từ đệm).",
            "4. Trạm 4: Gọi LLM API (Prompt V5) sinh 4 Tab.",
            "⚡ Sức chứa: ~800–1.500 buổi 90p mỗi ngày"
          ]
        },
        {
          "title": "Ổ SSD Tạm (/tmp) & Tự Dọn Rác",
          "bullets": [
            "🎯 Mục đích: Chứa tạm file âm thanh trong 5–8 phút lúc máy GPU đang bóc băng.",
            "Tự động dọn: Xong bài (kể cả khi gặp lỗi), khối finally lập tức xóa sạch không để đầy ổ!",
            "🧹 Sạch sẽ 100% sau mỗi bài giảng"
          ]
        }
      ]
    }
  },
  "tables": {
    "users": "CREATE TABLE \"users\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"email\" varchar UNIQUE NOT NULL,\n  \"password_hash\" varchar NOT NULL,\n  \"full_name\" varchar NOT NULL,\n  \"created_at\" timestamptz DEFAULT (now()),\n  \"deactivated_at\" timestamptz\n);",
    "user_devices": "CREATE TABLE \"user_devices\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"user_id\" uuid NOT NULL,\n  \"push_token\" varchar UNIQUE NOT NULL,\n  \"platform\" varchar NOT NULL,\n  \"created_at\" timestamptz DEFAULT (now())\n);",
    "subjects": "CREATE TABLE \"subjects\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"user_id\" uuid NOT NULL,\n  \"name\" varchar NOT NULL,\n  \"semester\" varchar,\n  \"created_at\" timestamptz DEFAULT (now())\n);",
    "subject_keywords": "CREATE TABLE \"subject_keywords\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"subject_id\" uuid NOT NULL,\n  \"term\" varchar NOT NULL,\n  \"frequency\" int NOT NULL DEFAULT 1\n);",
    "recordings": "CREATE TABLE \"recordings\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"subject_id\" uuid NOT NULL,\n  \"title\" varchar,\n  \"recording_number\" int,\n  \"recorded_at\" timestamptz,\n  \"audio_url\" varchar,\n  \"duration_seconds\" int,\n  \"status\" recording_status NOT NULL DEFAULT 'uploading',\n  \"client_uuid\" uuid UNIQUE,\n  \"error_message\" text,\n  \"share_token\" varchar UNIQUE,\n  \"created_at\" timestamptz DEFAULT (now()),\n  \"updated_at\" timestamptz NOT NULL DEFAULT (now())\n);\n-- UNIQUE INDEX (subject_id, recording_number)\n-- INDEX (status, updated_at)  [Cron 5p cứu kẹt >15p]",
    "transcript_lines": "CREATE TABLE \"transcript_lines\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"recording_id\" uuid NOT NULL,\n  \"order_index\" int NOT NULL,\n  \"start_time_seconds\" decimal(10,3) NOT NULL,\n  \"end_time_seconds\" decimal(10,3) NOT NULL,\n  \"text\" text NOT NULL\n);",
    "ai_outputs": "CREATE TABLE \"ai_outputs\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"recording_id\" uuid UNIQUE NOT NULL,\n  \"content_type\" content_type,\n  \"summary_text\" text,\n  \"detail_text\" text,\n  \"mindmap_json\" jsonb,\n  \"created_at\" timestamptz DEFAULT (now())\n);",
    "recording_questions": "CREATE TABLE \"recording_questions\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"recording_id\" uuid NOT NULL,\n  \"question_text\" text NOT NULL,\n  \"question_type\" question_type NOT NULL,\n  \"options_json\" jsonb,\n  \"correct_answer\" text,\n  \"created_at\" timestamptz DEFAULT (now())\n);",
    "flagged_segments": "CREATE TABLE \"flagged_segments\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"recording_id\" uuid NOT NULL,\n  \"start_time_seconds\" decimal(10,3) NOT NULL,\n  \"end_time_seconds\" decimal(10,3) NOT NULL,\n  \"reason\" text,\n  \"is_resolved\" boolean NOT NULL DEFAULT false,\n  \"created_at\" timestamptz DEFAULT (now())\n);",
    "transcript_reports": "CREATE TABLE \"transcript_reports\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"transcript_line_id\" uuid NOT NULL,\n  \"reported_by_user_id\" uuid NOT NULL,\n  \"note\" text,\n  \"created_at\" timestamptz DEFAULT (now())\n);",
    "slides": "CREATE TABLE \"slides\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"recording_id\" uuid NOT NULL,\n  \"file_url\" varchar NOT NULL,\n  \"uploaded_at\" timestamptz DEFAULT (now())\n);",
    "slide_pages": "CREATE TABLE \"slide_pages\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"slide_id\" uuid NOT NULL,\n  \"page_number\" int NOT NULL,\n  \"matched_segment_id\" uuid\n);",
    "orders": "CREATE TABLE \"orders\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"user_id\" uuid NOT NULL,\n  \"plan_type\" plan_type NOT NULL,\n  \"amount\" decimal(12,0) NOT NULL,\n  \"gateway\" payment_gateway NOT NULL,\n  \"transaction_id\" varchar UNIQUE,\n  \"status\" order_status NOT NULL DEFAULT 'pending',\n  \"created_at\" timestamptz DEFAULT (now())\n);",
    "subscriptions": "CREATE TABLE \"subscriptions\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"owner_user_id\" uuid NOT NULL,\n  \"order_id\" uuid UNIQUE NOT NULL,\n  \"plan_type\" plan_type NOT NULL,\n  \"start_date\" date,\n  \"end_date\" date,\n  \"status\" subscription_status NOT NULL DEFAULT 'active',\n  \"created_at\" timestamptz DEFAULT (now())\n);",
    "subscription_members": "CREATE TABLE \"subscription_members\" (\n  \"subscription_id\" uuid NOT NULL,\n  \"user_id\" uuid NOT NULL,\n  \"joined_at\" timestamptz DEFAULT (now()),\n  PRIMARY KEY (\"subscription_id\", \"user_id\")\n);",
    "exams": "CREATE TABLE \"exams\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"subject_id\" uuid NOT NULL,\n  \"created_at\" timestamptz DEFAULT (now())\n);",
    "exam_questions": "CREATE TABLE \"exam_questions\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"exam_id\" uuid NOT NULL,\n  \"source_recording_id\" uuid,\n  \"question_text\" text NOT NULL,\n  \"question_type\" question_type NOT NULL,\n  \"options_json\" jsonb,\n  \"correct_answer\" text\n);",
    "exam_results": "CREATE TABLE \"exam_results\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"exam_id\" uuid NOT NULL,\n  \"user_id\" uuid NOT NULL,\n  \"score\" decimal(5,2),\n  \"weak_chapters_json\" jsonb,\n  \"taken_at\" timestamptz DEFAULT (now())\n);",
    "question_responses": "CREATE TABLE \"question_responses\" (\n  \"id\" uuid PRIMARY KEY DEFAULT (gen_random_uuid()),\n  \"user_id\" uuid NOT NULL,\n  \"source_type\" question_source NOT NULL,\n  \"recording_question_id\" uuid,\n  \"exam_question_id\" uuid,\n  \"exam_result_id\" uuid,\n  \"is_correct\" boolean,\n  \"answered_at\" timestamptz DEFAULT (now()),\n  \"next_review_at\" timestamptz\n);"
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
      "name": "Cụm 1 (Trên-Giữa): Tài Khoản, Thiết Bị & Môn Học (4 bảng)",
      "desc": "users, user_devices, subjects, subject_keywords — Gốc tài khoản & cây môn học.",
      "tables": [
        "users",
        "user_devices",
        "subjects",
        "subject_keywords"
      ]
    },
    {
      "name": "Cụm 2 (Giữa): Trái Tim Ghi Âm & 4 Tab Kết Quả AI (6 bảng)",
      "desc": "recordings, transcript_lines, transcript_reports, ai_outputs, recording_questions, flagged_segments.",
      "tables": [
        "recordings",
        "transcript_lines",
        "transcript_reports",
        "ai_outputs",
        "recording_questions",
        "flagged_segments"
      ]
    },
    {
      "name": "Cụm 3 (Trái-Dưới): Slide PDF Bài Giảng (2 bảng — GĐ 2)",
      "desc": "slides, slide_pages — Ghép trang slide thầy giảng theo mốc giây.",
      "tables": [
        "slides",
        "slide_pages"
      ]
    },
    {
      "name": "Cụm 4 (Dưới-Giữa): Ôn Thi Thử RAG & Nhắc Ôn Tập (4 bảng — GĐ 3)",
      "desc": "exams, exam_questions, exam_results, question_responses.",
      "tables": [
        "exams",
        "exam_questions",
        "exam_results",
        "question_responses"
      ]
    },
    {
      "name": "Cụm 5 (Phải): Thanh Toán & Gói VIP — ON DELETE RESTRICT (3 bảng — GĐ 4)",
      "desc": "orders, subscriptions, subscription_members (tối đa 4 bạn Gói Nhóm).",
      "tables": [
        "orders",
        "subscriptions",
        "subscription_members"
      ]
    }
  ]
};
