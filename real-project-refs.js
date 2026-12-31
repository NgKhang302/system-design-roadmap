// Auto-synced from AppGhiAmBaiGiang_SystemDesign_v3.0.drawio & database/001_schema.sql (v31 · 6 Cụm · 19 Bảng · 8 ENUM)
window.REAL_PROJECT_REFS = {
  "tabs": {
    "p00_master": {
      "id": "p00_master",
      "name": "12. Master Map (Architecture Index)",
      "items": [
        {
          "title": "Tài Liệu Đề Bài: BRD / PRD (Notion)",
          "bullets": [
            "🎯 Mục đích: Chốt bài toán sinh viên, tốc độ ≤10p & 4 nhu cầu chính.",
            "4 bước: Ghi âm → Xem 4 Tab → Chia sẻ/Thi thử → Nâng gói VIP 149k.",
            "📌 Đề bài gốc (Notion) · Chốt bài toán sinh viên, SLA ≤ 10p, gói Free & VIP 149k/kỳ → Sang Tab 01"
          ]
        },
        {
          "title": "Tab 01 · User Story Map (Chốt Phạm Vi MVP)",
          "bullets": [
            "🎯 Mục đích: Cắt rõ ranh giới đỏ: MVP làm 12 Task trước, tính năng mở rộng để sau.",
            "MVP làm: Đăng nhập/Môn → Thu âm 90p Offline → 4 Tab AI & Tua loa.",
            "🔗 Bấm mở Tab 01 · Chốt phạm vi 12 Task MVP vs GĐ 2–5 · Rủi ro số 1: Thu âm nền 90p"
          ]
        },
        {
          "title": "Tab 09 · Flowchart ISO 5807 (Offline 4G & Bảo Mật)",
          "bullets": [
            "🎯 Mục đích: 2 sơ đồ rẽ nhánh Có/Không xử lý mất mạng & chặn xem trộm.",
            "Gồm: Lưu SQLite đẩy bù (Backoff) · Chặn xem trộm IDOR · Ẩn audio Web Share.",
            "🔗 Bấm mở Tab 09 · Khóa 2 luật rẽ nhánh: Offline SQLite (Task 10) & Chống IDOR / Zero Raw Audio (Task 03, 04, 07)"
          ]
        },
        {
          "title": "Tab 02 · C4 Container (Tổng Thể 9 Khối)",
          "bullets": [
            "🎯 Mục đích: Nhìn 1 lượt thấy hết 9 khối phần mềm & đường nối của dự án.",
            "Mạch: App → Nginx → FastAPI + Redis + GPU → MinIO + Postgres + FCM.",
            "🔗 Bấm mở Tab 02 · Trung tâm 9 Khối & 4 Trục (Modular Monolith · Event-Driven · Layered 3 tầng)"
          ]
        },
        {
          "title": "Tab 06 · UML Sequence (Upload 202 & AI)",
          "bullets": [
            "🎯 Mục đích: Theo dõi từng bước từ lúc bấm Nộp bài tới khi chạm chữ nghe loa.",
            "Điểm hay: Upload 🔧 Đối chiếu khi code Task 04–07, 11 · Upload HTTP 202 ("
          ]
        },
        {
          "title": "Tab 08 · UML Sequence (Auth JWT & Webhook)",
          "bullets": [
            "🎯 Mục đích: Bảo vệ mật khẩu/tài khoản (MVP) & chống hack tiền VIP (GĐ 4).",
            "Chốt chặn: Mật khẩu Argon2 + thẻ JWT · Webhook MoMo khóa chữ ký HMAC.",
            "🔧 Đối chiếu khi code Task 02 + GĐ 4 · Login Argon2/JWT · Upsert /devices · Thanh toán Webhook HMAC"
          ]
        },
        {
          "title": "Tab 07 · Finite State Machine (5 Trạng Thái)",
          "bullets": [
            "🎯 Mục đích: Khóa đường đi của bài ghi âm & tự cứu hộ khi PC GPU cúp điện.",
            "Vòng đời: uploading → queued → processing → done / failed · Cron 5p & [Thử lại].",
            "🔧 Đối chiếu khi code Task 04–08 · 5 trạng thái recordings · Quyền ghi FastAPI vs Worker · Cron 5p cứu kẹt"
          ]
        },
        {
          "title": "Tab 10 · Data Flow Pipeline (4 Trạm AI · 8GB)",
          "bullets": [
            "🎯 Mục đích: Giải thích cách chạy AI mượt trên card 8GB ở nhà không tràn bộ nhớ.",
            "4 Trạm: Cắt im lặng → Chép lời (xả 2GB) → Dọn chữ → Sinh 4 Tab + Kiểm Pydantic.",
            "🔧 Đối chiếu khi code Task 05–06 · 4 Trạm AI + Pydantic · Mẹo subprocess xả 2GB VRAM chạy mượt trên card 8GB"
          ]
        },
        {
          "title": "Tab 03 · Conceptual ERD (Toàn Cảnh 6 Cụm · 19 Bảng)",
          "bullets": [
            "🎯 Mục đích: Bản đồ quy hoạch 6 cụm bảng & 3 luật xóa dữ liệu.",
            "Luật xóa: Bài học xóa theo (CASCADE) · Slide giữ lại (SET NULL) · Tiền cấm xóa (RESTRICT).",
            "🔗 Bấm mở Tab 03 · Toàn cảnh 6 Cụm (19 Bảng) · Luật xóa CASCADE vs RESTRICT → Phóng to Tab 04 & 05"
          ]
        },
        {
          "title": "Tab 04 · Physical ERD (10 Bảng Lõi MVP · 3NF)",
          "bullets": [
            "🎯 Mục đích: Soi chi tiết từng cột, kiểu dữ liệu & Index của 10 bảng code ngay.",
            "Gồm: Tài khoản, Thiết bị, Môn học, Từ khóa, Bài ghi âm & 5 bảng AI/Báo lỗi.",
            "🔧 Đối chiếu khi code Task 01–07 · Chi tiết cột, khóa ngoại, Index của 10 Bảng lõi MVP (khớp 001_schema.sql)"
          ]
        },
        {
          "title": "Tab 05 · Physical ERD (9 Bảng GĐ 2–4 & 8 ENUM)",
          "bullets": [
            "🎯 Mục đích: Khóa sẵn cấu trúc cho Slide, Thi thử, Tiền bạc VIP & 8 bộ nhãn ENUM.",
            "Gồm: slides, exams, orders, subscriptions, subscription_members.",
            "🔧 Khóa sẵn cho GĐ 2–4 · 9 Bảng mở rộng (Slide PDF, Thi thử RAG, Thanh toán) & trọn bộ 8 kiểu ENUM"
          ]
        },
        {
          "title": "Tab 11 · Deployment Topology (VPS Docker & VPN)",
          "bullets": [
            "🎯 Mục đích: Cách lắp đặt 6 hộp Docker kín lên VPS & nối VPN về máy GPU nhà.",
            "Ưu điểm: VPS chạy 24/7 (~150k/tháng) · Chạy AI máy nhà ~0đ!",
            "🔧 Đối chiếu khi code Task 01 & Task 12 · 6 hộp Docker kín trên VPS + Đường hầm WireGuard VPN về PC GPU"
          ]
        },
        {
          "title": "CODE 1 · Hạ Tầng Nền & Database [Task 01]",
          "bullets": [
            "🎯 Mục đích: Dựng nền Docker 3 kho & tạo sẵn 19 bảng SQL.",
            "Làm gì: Viết docker-compose (Postgres, Redis, MinIO) + bơm 001_schema.sql + khung platform/.",
            "🚀 Nhóm INFRA NỀN · Thư mục: database/ + docker-compose.yml · 3 kho + 19 bảng SQL (Tab 03–05, 11)"
          ]
        },
        {
          "title": "CODE 2 · Backend FastAPI [Task 02–04, 07–08]",
          "bullets": [
            "🎯 Mục đích: Viết bộ não API chia 3 tầng sạch (router → service → repo).",
            "BE (02–04): Đăng nhập JWT, Môn học (chống IDOR), Upload file → MinIO + Redis (202).",
            "AI/Ops (07–08): API mở 4 Tab + Link nghe 60p + Nút Thử lại + Cron cứu kẹt VPS.",
            "🚀 Nhóm BE + AI/Ops · Thư mục: backend/app/ (platform + 4 module: auth, subjects, recordings, system) · Tab 02, 06–09"
          ]
        },
        {
          "title": "CODE 3 · Máy Chạy 4 Trạm AI [Task 05–07]",
          "bullets": [
            "🎯 Mục đích: Viết dây chuyền AI chạy trên PC GPU 8GB ở nhà.",
            "Làm gì: Cắt im lặng → Chép lời (xả 2GB VRAM) → Dọn chữ Qwen → Sinh 4 Tab + Pydantic → Ghi 1 ACID 4 bảng.",
            "🚀 Nhóm AI · Thư mục: worker/ · 4 file step1_vad → step4_llm_main + schemas.py Pydantic (Tab 10)"
          ]
        },
        {
          "title": "CODE 4 · App Android & Đưa Lên Mạng [Task 09–12]",
          "bullets": [
            "🎯 Mục đích: Làm giao diện điện thoại & deploy chạy thật bằng 4G.",
            "FE (09–11): Login, Môn học, Thu âm nền 90p + SQLite, Màn 4 Tab chạm chữ tua loa.",
            "INFRA PROD (12): Dựng cổng Nginx HTTPS :443 + 6 hộp VPS + Đường hầm WireGuard VPN.",
            "🚀 Nhóm FE + INFRA PROD · Thư mục: mobile/ + infra/ · App Android Expo + VPS Nginx/VPN (Tab 01, 09, 11)"
          ]
        }
      ]
    },
    "p01_arch": {
      "id": "p01_arch",
      "name": "02. Architecture · C4 Container",
      "items": [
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
        }
      ]
    },
    "p02_db_5c": {
      "id": "p02_db_5c",
      "name": "03. Conceptual ERD (6 Cụm · 19 Bảng)",
      "items": [
        {
          "title": "users",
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
          "title": "user_devices",
          "bullets": [
            "id [PK] uuid",
            "user_id [FK,NN] uuid",
            "push_token [UQ,NN] varchar",
            "platform [NN] varchar",
            "created_at timestamptz"
          ]
        },
        {
          "title": "subjects",
          "bullets": [
            "id [PK] uuid",
            "user_id [FK,NN] uuid",
            "name [NN] varchar",
            "semester varchar",
            "created_at timestamptz"
          ]
        },
        {
          "title": "subject_keywords",
          "bullets": [
            "id [PK] uuid",
            "subject_id [FK,NN] uuid",
            "term [NN] varchar",
            "frequency [NN] int"
          ]
        },
        {
          "title": "recordings",
          "bullets": [
            "id [PK] uuid",
            "subject_id [FK,NN] uuid",
            "title varchar",
            "recording_number int",
            "recorded_at timestamptz",
            "audio_url varchar",
            "duration_seconds int",
            "status [NN] recording_status",
            "client_uuid [UQ] uuid",
            "error_message text",
            "share_token [UQ] varchar",
            "created_at timestamptz",
            "updated_at [NN] timestamptz"
          ]
        },
        {
          "title": "transcript_lines",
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
          "title": "ai_outputs",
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
          "title": "recording_questions",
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
          "title": "flagged_segments",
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
          "title": "transcript_reports",
          "bullets": [
            "id [PK] uuid",
            "transcript_line_id [FK,NN] uuid",
            "reported_by_user_id [FK,NN] uuid → users (CASCADE)",
            "note text",
            "created_at timestamptz"
          ]
        },
        {
          "title": "slides",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK,NN] uuid",
            "file_url [NN] varchar",
            "uploaded_at timestamptz"
          ]
        },
        {
          "title": "slide_pages",
          "bullets": [
            "id [PK] uuid",
            "slide_id [FK,NN] uuid",
            "page_number [NN] int",
            "matched_segment_id [FK] uuid"
          ]
        },
        {
          "title": "exams",
          "bullets": [
            "id [PK] uuid",
            "subject_id [FK,NN] uuid",
            "created_at timestamptz"
          ]
        },
        {
          "title": "exam_questions",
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
          "title": "exam_results",
          "bullets": [
            "id [PK] uuid",
            "exam_id [FK,NN] uuid",
            "user_id [FK,NN] uuid → users (CASCADE)",
            "score decimal(5,2)",
            "weak_chapters_json jsonb",
            "taken_at timestamptz"
          ]
        },
        {
          "title": "question_responses",
          "bullets": [
            "id [PK] uuid",
            "user_id [FK,NN] uuid → users (CASCADE)",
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
          "title": "orders",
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
          "title": "subscriptions",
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
          "title": "subscription_members",
          "bullets": [
            "subscription_id [PK,FK,NN] uuid",
            "user_id [PK,FK,NN] uuid",
            "joined_at timestamptz"
          ]
        }
      ]
    },
    "p02a_db_mvp": {
      "id": "p02a_db_mvp",
      "name": "04. Physical ERD MVP (10 Bảng)",
      "items": [
        {
          "title": "users",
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
          "title": "user_devices",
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
          "title": "subjects",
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
          "title": "subject_keywords",
          "bullets": [
            "id [PK] uuid",
            "subject_id [FK, NN] uuid → subjects.id",
            "term [NN] varchar",
            "frequency [NN] int (default 1)",
            "INDEX: uq_subject_keywords (subject_id, term)"
          ]
        },
        {
          "title": "recordings",
          "bullets": [
            "id [PK] uuid",
            "subject_id [FK,NN] uuid → subjects",
            "title varchar",
            "recording_number int (buổi MAX+1)",
            "recorded_at timestamptz (giờ thu gốc)",
            "audio_url varchar (object key MinIO)",
            "duration_seconds int",
            "status [NN] recording_status ('uploading')",
            "client_uuid [UQ] uuid (chống nộp đúp Offline)",
            "error_message text (lý do failed)",
            "share_token [UQ] varchar (UUIDv4 share)",
            "created_at timestamptz",
            "updated_at [NN] timestamptz (Cron >15p)",
            "INDEX: UNIQUE (subject_id, recording_number) · INDEX (status, updated_at)"
          ]
        },
        {
          "title": "transcript_lines",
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
          "title": "transcript_reports",
          "bullets": [
            "id [PK] uuid",
            "transcript_line_id [FK,NN] uuid → lines",
            "reported_by_user_id [FK,NN] uuid → users",
            "note text",
            "created_at timestamptz",
            "INDEX: (transcript_line_id) · (reported_by_user_id)"
          ]
        },
        {
          "title": "ai_outputs",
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
          "title": "recording_questions",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK, NN] uuid → recordings.id",
            "question_text [NN] text",
            "question_type [NN] question_type (mcq / essay)",
            "options_json jsonb (4 đáp án A/B/C/D)",
            "correct_answer text",
            "created_at timestamptz",
            "INDEX: (recording_id)"
          ]
        },
        {
          "title": "flagged_segments",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK, NN] uuid → recordings.id",
            "start_time_seconds [NN] decimal(10,3)",
            "end_time_seconds [NN] decimal(10,3)",
            "reason text (lý do cần nghe đối chiếu)",
            "is_resolved [NN] boolean (default false)",
            "created_at timestamptz",
            "INDEX: (recording_id)"
          ]
        }
      ]
    },
    "p02b_db_ext": {
      "id": "p02b_db_ext",
      "name": "05. Physical ERD Mở Rộng (9 Bảng)",
      "items": [
        {
          "title": "slides",
          "bullets": [
            "id [PK] uuid",
            "recording_id [FK, NN] uuid → recordings.id",
            "file_url [NN] varchar (MinIO/S3)",
            "uploaded_at timestamptz",
            "INDEX: (recording_id)"
          ]
        },
        {
          "title": "slide_pages",
          "bullets": [
            "id [PK] uuid",
            "slide_id [FK, NN] uuid → slides.id",
            "page_number [NN] int",
            "matched_segment_id [FK] uuid → transcript_lines (SET NULL)",
            "INDEX: UNIQUE (slide_id, page_number) · INDEX (matched_segment_id)"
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
          "title": "exams",
          "bullets": [
            "id [PK] uuid",
            "subject_id [FK, NN] uuid → subjects.id (CASCADE)",
            "created_at timestamptz",
            "INDEX: (subject_id)"
          ]
        },
        {
          "title": "exam_questions",
          "bullets": [
            "id [PK] uuid",
            "exam_id [FK, NN] uuid → exams.id",
            "source_recording_id [FK] uuid → recordings.id (SET NULL)",
            "question_text [NN] text",
            "question_type [NN] question_type",
            "options_json jsonb",
            "correct_answer text",
            "INDEX: (exam_id) · (source_recording_id)"
          ]
        },
        {
          "title": "exam_results",
          "bullets": [
            "id [PK] uuid",
            "exam_id [FK, NN] uuid → exams.id",
            "user_id [FK, NN] uuid → users.id",
            "score decimal(5,2)",
            "weak_chapters_json jsonb (chương yếu cần ôn)",
            "taken_at timestamptz",
            "INDEX: (user_id, exam_id) · (exam_id)"
          ]
        },
        {
          "title": "question_responses",
          "bullets": [
            "id [PK] uuid",
            "user_id [FK, NN] uuid → users.id",
            "source_type [NN] question_source",
            "recording_question_id [FK] uuid (nullable)",
            "exam_question_id [FK] uuid (nullable)",
            "exam_result_id [FK] uuid (nullable)",
            "is_correct boolean",
            "answered_at timestamptz",
            "next_review_at timestamptz (Cron 8:00 AM quét)",
            "INDEX (5): (user_id, next_review_at) · (next_review_at) · (recording_question_id) · (exam_question_id) · (exam_result_id)"
          ]
        },
        {
          "title": "orders",
          "bullets": [
            "id [PK] uuid",
            "user_id [FK, NN] uuid → users.id (RESTRICT)",
            "plan_type [NN] plan_type",
            "amount [NN] decimal(12,0) (VND)",
            "gateway [NN] payment_gateway",
            "transaction_id [UQ] varchar (mã đối soát)",
            "status [NN] order_status (default 'pending')",
            "created_at timestamptz",
            "INDEX: (user_id)"
          ]
        },
        {
          "title": "subscriptions",
          "bullets": [
            "id [PK] uuid",
            "owner_user_id [FK, NN] uuid → users.id (RESTRICT)",
            "order_id [FK, UQ, NN] uuid → orders.id (1-1)",
            "plan_type [NN] plan_type",
            "start_date date",
            "end_date date (kiểm tra >= hôm nay)",
            "status [NN] subscription_status",
            "created_at timestamptz",
            "INDEX: (owner_user_id)"
          ]
        },
        {
          "title": "subscription_members",
          "bullets": [
            "subscription_id [PK, FK] uuid → subscriptions.id",
            "user_id [PK, FK] uuid → users.id",
            "joined_at timestamptz",
            "INDEX: PK kép (subscription_id, user_id) · INDEX (user_id)"
          ]
        }
      ]
    },
    "p03a_seq_up": {
      "id": "p03a_seq_up",
      "name": "06. UML Sequence: Upload 202 & AI",
      "items": [
        {
          "title": "PHẦN 1 · Pha Đồng Bộ < 1s (HTTP 202)",
          "bullets": [
            "1. POST /api/v1/recordings/upload (Bearer JWT + .m4a + subject_id + client_uuid + recorded_at)",
            "2. Check đúng chủ môn → PUT file MinIO + INSERT recordings (status='uploading', buổi MAX+1)",
            "3. LPUSH phiếu việc JSON (recording_id, audio_url, subject_id)",
            "4. UPDATE recordings SET status='queued'",
            "5. HTTP 202 Accepted {recording_id} (< 1 giây — giải phóng điện thoại)"
          ]
        },
        {
          "title": "PHẦN 2 · Pha Bất Đồng Bộ AI Nền (GPU Worker)",
          "bullets": [
            "6. BRPOP bốc phiếu việc khi GPU rảnh",
            "7. UPDATE status='processing', updated_at=now() + Tải audio về /tmp + lấy subject_keywords → chạy 4 trạm AI",
            "8a. [Thành công] 1 ACID Transaction: ghi đủ 4 bảng kết quả AI + UPDATE status='done'",
            "9a. Bắn FCM Push: 'Buổi học đã tóm tắt xong, bấm mở 4 Tab!'",
            "8b. [Gặp lỗi] ROLLBACK sạch + xả cache CUDA + UPDATE status='failed', error_message=...",
            "9b. Bắn FCM báo lỗi để sinh viên bấm [Thử lại] (POST /api/v1/recordings/{id}/retry)"
          ]
        },
        {
          "title": "PHẦN 3 · Mở Xem 4 Tab & Tua Loa Tức Thì",
          "bullets": [
            "10. Mở bài: GET /api/v1/recordings/{id} (Bearer JWT chính chủ)",
            "11. Đọc 4 bảng + ký Presigned URL MinIO (hạn 60 phút)",
            "12. Trả JSON 4 Tab + transcript_lines + Presigned URL (hỗ trợ HTTP Range chạm chữ tua giây)"
          ]
        }
      ]
    },
    "p03b_seq_auth": {
      "id": "p03b_seq_auth",
      "name": "08. UML Sequence: Auth JWT & Webhook",
      "items": [
        {
          "title": "PHẦN A [TASK 02 · MVP]: Đăng Nhập Argon2id + JWT & Đăng Ký Thiết Bị FCM",
          "bullets": [
            "1. POST /api/v1/auth/login (email, password)",
            "2. Chuẩn hoá email.lower().strip() → SELECT users & đối chiếu Argon2id (kiểm deactivated_at IS NULL)",
            "3. Trả Access JWT (15–30p) + Refresh Token (lưu Redis TTL để Logout thu hồi ngay; App cất SecureStore)",
            "4. POST /api/v1/devices (push_token, platform='android') kèm Bearer JWT",
            "5. INSERT user_devices ON CONFLICT (push_token) DO UPDATE (không tạo dòng trùng)"
          ]
        },
        {
          "title": "PHẦN B [GIAI ĐOẠN 4]: Tạo Đơn Hàng & Đối Soát Webhook HMAC-SHA256",
          "bullets": [
            "6. POST /api/v1/payments/create-order (plan_type='semester', gateway='momo')",
            "7. Lấy giá chuẩn 149.000đ trên Server → INSERT orders (status='pending')",
            "8. Tạo phiên thanh toán → nhận pay_url / mã VietQR",
            "9. Trả pay_url → Mở Deeplink sang App Ví (App mình tuyệt đối không chạm thẻ/PIN)",
            "10. Khách trừ tiền xong → MoMo/VNPay gọi ngầm POST /api/v1/payments/webhook",
            "11a. [Khớp HMAC & đúng 149k] 1 ACID Tx: UPDATE orders (status='paid', transaction_id) WHERE status='pending' + tạo subscriptions & subscription_members",
            "12a. Trả HTTP 200 OK để đối tác ngừng bắn lặp (nếu lỡ bắn lặp, WHERE status='pending' tự chặn)",
            "13a. Bắn FCM mở khoá ngay Thi thử cuối kỳ & Làn ưu tiên VIP",
            "11b. [Giả mạo / Sai tiền] Từ chối ngay HTTP 400 Bad Request + ghi log cảnh báo bảo mật"
          ]
        }
      ]
    },
    "p04_state": {
      "id": "p04_state",
      "name": "07. State Machine (FSM · 5 Trạng Thái)",
      "items": [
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
          "title": "TRẠNG THÁI 4B: failed (Dừng Lỗi An Toàn)",
          "bullets": [
            "🎯 Mục đích: Điểm dừng an toàn khi AI lỗi hoặc máy GPU mất điện — không để app xoay vòng mãi.",
            "• Hủy sạch dữ liệu ghi dở (ROLLBACK), giải phóng card GPU, lưu lý do vào error_message.",
            "• Bắn chuông báo lỗi để sinh viên mở App bấm nút [Thử lại] chạy lại từ đầu.",
            "🔧 Quyền ghi: Worker (try/except) hoặc Cron 5p · ROLLBACK DB + ghi error_message · File .m4a gốc vẫn an toàn trên MinIO!"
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
          "title": "Nút [Thử Lại] Trên App (Không Cần Gửi Lại File 4G) [Task 07 & 11]",
          "bullets": [
            "🎯 Mục đích: Cho sinh viên bấm chạy lại AI chỉ bằng 1 chạm khi bài bị lỗi.",
            "1. Không tốn 4G: Vì file âm thanh gốc vẫn còn nguyên trên MinIO từ lần đầu.",
            "2. Chống bấm đúp: API chỉ chấp nhận bài đang ở trạng thái 'failed', đổi ngược thành 'queued' rồi thả lại vé vào Redis.",
            "🔧 API: POST /api/v1/recordings/{id}/retry (chỉ nhận status='failed') → Đổi về 'queued' + LPUSH lại Redis"
          ]
        }
      ]
    },
    "p05_dflow": {
      "id": "p05_dflow",
      "name": "10. Data Flow Pipeline (4 Trạm AI)",
      "items": [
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
    "p06_story": {
      "id": "p06_story",
      "name": "01. Story Map (Phạm Vi MVP)",
      "items": [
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
    "p07_flow": {
      "id": "p07_flow",
      "name": "09. Flowchart: Offline 4G & IDOR",
      "items": [
        {
          "title": "Bước 1: Nén Nhỏ File Ngay Trên Điện Thoại",
          "bullets": [
            "🎯 Mục đích: Nén buổi học 90p từ ~500MB xuống chỉ ~15MB (.m4a) và lưu giờ thu thật (recorded_at).",
            "🔧 Công cụ: Bộ nén âm thanh trên App (Expo) · Chuẩn .m4a (24–32kbps) ~15MB · Chốt giờ gốc recorded_at (UTC)"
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
        }
      ]
    },
    "p08_deploy": {
      "id": "p08_deploy",
      "name": "11. Deployment Topology (VPS & VPN)",
      "items": [
        {
          "title": "Thiết Bị Người Dùng",
          "bullets": [
            "🎯 Mục đích: Nơi sinh viên và bạn cùng lớp sử dụng hàng ngày.",
            "1. App điện thoại Android (MVP) & iOS (GĐ 2) — Expo.",
            "2. Trình duyệt mở link chia sẻ Web SPA (GĐ 2).",
            "🔧 Kênh kết nối: App Mobile (Expo) & Web Share SPA · Chỉ được gọi duy nhất cổng HTTPS :443 (TLS 1.3)"
          ]
        },
        {
          "title": "Dịch Vụ Cloud Đối Tác",
          "bullets": [
            "🎯 Mục đích: Các dịch vụ bên ngoài giúp báo chuông, thu tiền & chạy Trạm 4.",
            "1. Firebase FCM bắn chuông thông báo.",
            "2. MoMo/VNPay (GĐ 4) & LLM API (Trạm 4).",
            "🔧 Dịch vụ ngoài: Firebase FCM (MVP) · LLM API Trạm 4 (MVP) · MoMo/VNPay IPN Webhook (GĐ 4) · HTTPS TLS 1.3"
          ]
        },
        {
          "title": "Hộp 1 · Nginx: Cánh Cửa Duy Nhất Mở Ra Internet (0.0.0.0:80/443)",
          "bullets": [
            "🎯 Mục đích: Đứng gác ngoài cùng VPS: bật ổ khóa HTTPS miễn phí (Let's Encrypt), chặn spam (Rate Limit), chặn file nặng quá 100MB rồi chuyển tiếp vào FastAPI (:8000).",
            "🔧 Image: nginx:1.27-alpine · Mở duy nhất 0.0.0.0:80/443 · SSL Let's Encrypt · Rate Limit · Max 100MB → :8000"
          ]
        },
        {
          "title": "Hộp 2 · ghiam_backend (Bộ Não FastAPI)",
          "bullets": [
            "🎯 Mục đích: Chạy code Backend xử lý mọi yêu cầu API & kiểm tra sức khỏe 3 kho (/health).",
            "Cách chạy: Modular Monolith 3 tầng chạy trên Uvicorn cổng nội bộ :8000 (2–4 workers).",
            "🔧 Image: ghiam_backend (Python 3.12 · FastAPI + Uvicorn :8000) · Mạng Docker kín · Healthcheck GET /api/v1/health"
          ]
        },
        {
          "title": "Hộp 3 · ghiam_scheduler (Đồng Hồ Hẹn Giờ · Task 08)",
          "bullets": [
            "🎯 Mục đích: Tự chạy các việc định kỳ 24/7 trên VPS.",
            "• 5p/lần & Hàng đêm: Cứu bài kẹt >15p · Dọn audio Free >30 ngày (MinIO) · Backup pg_dump 2AM.",
            "• GĐ 3 (8:00 AM): Nhắc ôn Spaced Repetition & Smart Reminder (recorded_at).",
            "🔧 Image: ghiam_scheduler (APScheduler) · 5p cứu kẹt · Dọn MinIO >30d · 2AM pg_dump · 8:00 AM nhắc ôn (GĐ 3)"
          ]
        },
        {
          "title": "Hộp 4 · ghiam_postgres (Kho 19 Bảng)",
          "bullets": [
            "🎯 Mục đích: Lưu trọn 19 bảng dữ liệu & 8 kiểu ENUM an toàn ACID.",
            "Chống mất dữ liệu: Gắn ổ đĩa ngoài pg_data — cập nhật code/khởi động lại hộp vẫn còn nguyên DB!",
            "🔧 Image: postgres:16-alpine · Cổng kín :5432 · 19 Bảng & 8 ENUM · Alembic · Named Volume: pg_data"
          ]
        },
        {
          "title": "Hộp 5 · ghiam_redis (Hàng Đợi Việc)",
          "bullets": [
            "🎯 Mục đích: Giữ phiếu chờ AI & phiên đăng nhập (Refresh Token) siêu nhanh trên RAM.",
            "Chống mất đơn: Bật ghi nhật ký đĩa (--appendonly yes) để khởi động lại VPS không mất hàng đợi.",
            "🔧 Image: redis:7-alpine · Cổng kín :6379 · Bật AOF (--appendonly yes) · Ổ đĩa bền vững Named Volume: redis_data"
          ]
        },
        {
          "title": "Hộp 6 · ghiam_minio (Kho File Ghi Âm)",
          "bullets": [
            "🎯 Mục đích: Lưu toàn bộ file .m4a trong bucket 'ghiam-audio' & cấp link nghe tạm 60p.",
            "Bảo mật: Dùng bản tối giản chainguard/minio ít lỗ hổng bảo mật + gắn ổ đĩa minio_data.",
            "🔧 Image: chainguard/minio (ít lỗ hổng CVE) · Cổng kín :9000 · Bucket 'ghiam-audio' · Ổ đĩa: minio_data"
          ]
        },
        {
          "title": "Hộp 7 · ghiam_qdrant [Bật Từ GĐ 3]",
          "bullets": [
            "🎯 Mục đích: Kho Vector giúp tìm 20–30 đoạn giảng trọng tâm để tạo đề thi thử cuối kỳ.",
            "Lưu ý MVP: Chưa bật hộp này ở bản MVP để tiết kiệm RAM cho VPS.",
            "🔧 Image: qdrant/qdrant · Cổng kín :6333 · Tắt ở MVP để tiết kiệm RAM VPS · Bật từ GĐ 3 cho Thi thử RAG"
          ]
        },
        {
          "title": "Đường Hầm Mã Hóa WireGuard VPN",
          "bullets": [
            "🎯 Mục đích: Nối máy tính GPU đặt ở nhà lên Cloud VPS như cắm chung 1 dây mạng trong phòng.",
            "Lợi ích lớn: PC nhà tự chủ động gọi lên VPS — KHÔNG phải mở cổng modem Wi-Fi nhà (vượt CGNAT, cực an toàn!).",
            "🔧 Công cụ: WireGuard VPN · Cổng UDP :51820 · PC nhà tự gọi ra ngoài (vượt CGNAT, 0 mở port modem nhà)"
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
            "🔧 Phần cứng: PC GPU RTX 8GB+ tại nhà · Python 3.12 + CUDA · Sức chứa ~800–1.500 buổi 90p/ngày (~0đ tiền GPU)"
          ]
        },
        {
          "title": "Ổ SSD Tạm (/tmp) & Tự Dọn Rác",
          "bullets": [
            "🎯 Mục đích: Chứa tạm file âm thanh trong 5–8 phút lúc máy GPU đang bóc băng.",
            "Tự động dọn: Xong bài (kể cả khi gặp lỗi), khối finally lập tức xóa sạch không để đầy ổ!",
            "🔧 Đường dẫn: Thư mục /tmp trên SSD máy GPU · Chứa tạm .m4a 5–8p · Khối finally xóa sạch 100% dù thành công hay lỗi"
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
