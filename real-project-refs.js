window.REAL_PROJECT_REFS = {
  "tabs": {
    "p00_master": {
      "id": "p00_master",
      "name": "12. Master Map (Tổng Hợp 12 Tab)",
      "items": [
        {
          "title": "1. Tài Liệu Gốc: BRD / PRD & Userflow [Notion]",
          "bullets": [
            "• Chốt bài toán SV, SLA xử lý ≤ 10 phút, gói Free & VIP 149k/kỳ.",
            "• 4 luồng hành động gốc: Ghi âm → Xem 4 Tab → Chia sẻ/Thi thử → Nâng VIP.",
            "Notion: Pha 1 — Bước 1 & 2"
          ]
        },
        {
          "title": "2. Tab 06. Story Map (Phạm Vi MVP) [Click để mở]",
          "bullets": [
            "• Cắt ranh giới rõ: GĐ 1 (MVP) chỉ làm Ghi âm + 4 Trạm AI + 4 Tab + FCM.",
            "• Đẩy Chia sẻ Web (GĐ 2), Thi thử RAG (GĐ 3), VietQR VIP (GĐ 4) sang sau.",
            "Link nội bộ → Tab 06. Story Map"
          ]
        },
        {
          "title": "3. Tab 07. Flowchart (Offline & Quyền) [Click để mở]",
          "bullets": [
            "• Luật rẽ nhánh khi giảng đường rớt Wi-Fi: lưu SQLite máy, có mạng tự đẩy bù.",
            "• Luật kiểm tra giới hạn Free (xóa audio >30 ngày) vs VIP (ưu tiên + thi thử).",
            "Link nội bộ → Tab 07. Flowchart"
          ]
        },
        {
          "title": "4. Tab 01. Architecture (Trung Tâm) [Click]",
          "bullets": [
            "• Bức tranh 9 khối lõi (C4 Overview).",
            "• App/Web → Nginx → FastAPI + Redis + GPU → MinIO + Postgres + FCM.",
            "Bản đồ gốc → Zoom ra 4 Tab bên phải"
          ]
        },
        {
          "title": "5a. Tab 03a. Sequence Upload & AI [Click]",
          "bullets": [
            "• Luồng cốt lõi: Upload .m4a → MinIO → Redis LPUSH → trả HTTP 202 (<1s).",
            "• Worker BRPOP chạy AI → ACID 4 bảng → Bắn FCM → App mở 4 Tab + Presigned URL.",
            "Task 3, 4, 5 · Đường chạy chính"
          ]
        },
        {
          "title": "5b. Tab 03b. Sequence Auth & VIP [Click]",
          "bullets": [
            "• Đăng nhập Argon2 + JWT (SecureStore), đăng ký FCM Device (ON CONFLICT).",
            "• Thanh toán MoMo/VNPay + Webhook HMAC-SHA256 chống giả mạo & chống đúp.",
            "Task 2 (MVP) + GĐ 4 (Thanh toán)"
          ]
        },
        {
          "title": "6. Tab 04. State Machine (Vòng Đời) [Click]",
          "bullets": [
            "• Khóa chặt 5 trạng thái DB: uploading → queued → processing → done / failed.",
            "• Cơ chế tự cứu hộ: Cronjob 5 phút gỡ kẹt >15p & nút [Thử lại] không cần upload lại.",
            "Task 3, 5, 6 · Chống treo hệ thống"
          ]
        },
        {
          "title": "7. Tab 05. Data Flow (4 Trạm AI) [Click]",
          "bullets": [
            "• Chống tràn 8GB VRAM: Silero VAD → PhoWhisper int8 (2GB, xả subprocess).",
            "• → Qwen2.5-7B 4-bit (5.7GB) → LLM Prompt V5 (Pydantic JSON 4 đầu ra).",
            "Task 4 · Trái tim AI của dự án"
          ]
        },
        {
          "title": "8. Tab 02. DB Toàn Cảnh (5 Cụm) [Click]",
          "bullets": [
            "• Bản đồ tổng 19 Bảng chia 5 Cụm không gian (Cụm 1–5).",
            "• Phân rõ CASCADE (bài học) vs RESTRICT (tiền bạc).",
            "Xem toàn cảnh DB trước khi phóng to 02a / 02b"
          ]
        },
        {
          "title": "8a. Tab 02a. DB Schema — 10 Bảng MVP [Click]",
          "bullets": [
            "• users, user_devices, subjects, subject_keywords, recordings, transcript_lines, ai_outputs, recording_questions, flagged_segments, transcript_reports.",
            "Khớp 100% database/001_schema.sql"
          ]
        },
        {
          "title": "8b. Tab 02b. DB Schema — 9 Bảng Mở Rộng [Click]",
          "bullets": [
            "• slides, slide_pages, exams, exam_questions, exam_results, question_responses, orders, subscriptions, subscription_members.",
            "GĐ 2–4 + 8 kiểu ENUM"
          ]
        },
        {
          "title": "9. Tab 08. Deployment — VPS & GPU [Click]",
          "bullets": [
            "• VPS (CPU): 6 container MVP (Nginx, FastAPI, Scheduler, PG, Redis, MinIO).",
            "• Máy GPU 8GB nhà kéo việc qua WireGuard VPN → chi phí AI ~0đ.",
            "Task 1 (Docker) + Task 8 (Deploy VPS)"
          ]
        },
        {
          "title": "CODE 1: database/ & Docker [Task 1]",
          "bullets": [
            "• docker-compose.yml (Postgres, Redis, MinIO).",
            "• database/001_schema.sql (19 bảng + 8 enum).",
            "• backend/app/core/ (config, database, redis, storage).",
            "ĐANG LÀM: Nhánh feat/task-1-infra"
          ]
        },
        {
          "title": "CODE 2: backend/app/ (FastAPI) [Task 2, 3, 5]",
          "bullets": [
            "• Task 2: Auth JWT, FCM Device, CRUD Môn học.",
            "• Task 3: POST /recordings/upload → MinIO + Redis 202.",
            "• Task 5: GET /recordings/{id} (4 Tab + Presigned URL).",
            "Khớp Tab 01, 02a, 03a, 03b"
          ]
        },
        {
          "title": "CODE 3: worker/ (GPU Python) [Task 4, 6]",
          "bullets": [
            "• Task 4: step1_vad → step2_asr → step3_llm → step4_main.",
            "• Dùng docs/prompt_v5.txt + lưu ACID 4 bảng.",
            "• Task 6: rescue_cron.py (5p gỡ kẹt >15p + dọn /tmp).",
            "Khớp Tab 04, 05, 08"
          ]
        },
        {
          "title": "CODE 4: mobile/ & Nginx [Task 7, 8]",
          "bullets": [
            "• Task 7: Expo TS thu âm nền 90p, nén .m4a, SQLite Offline.",
            "• Task 8: Push FCM, Màn 4 Tab chạm chữ tua loa, Báo sai.",
            "• Nginx :443 (100MB) + Deploy VPS chạy thật.",
            "Khớp Tab 06, 07, 08"
          ]
        }
      ]
    },
    "p01_arch": {
      "id": "p01_arch",
      "name": "02. Architecture (9 Khối & 4 Trục)",
      "items": [
        {
          "title": "1. App Mobile (React Native / Expo) [MVP Task 7-8]",
          "bullets": [
            "• Thu âm nền 90–180 phút tắt màn hình không đứt (Android Foreground Service), bấm Bookmark đoạn khó hiểu.",
            "• Nén ngay trên máy sang .m4a (AAC 24–32kbps) hoặc .opus (~15MB); mất mạng tự lưu tạm vào SQLite chờ đẩy bù.",
            "• Nhận thông báo FCM, mở 4 Tab học bài và chạm từng dòng chữ để tua đúng giây âm thanh.",
            "Expo TS · SecureStore JWT · SQLite Offline"
          ]
        },
        {
          "title": "2. Web Xem Link Chia Sẻ (SPA) [Giai đoạn 2]",
          "bullets": [
            "• Bạn cùng lớp mở link xem Tóm tắt, Mindmap & Câu hỏi ôn tập ngay trên trình duyệt, không cần tài khoản.",
            "• Chặn 100% file ghi âm gốc và lời giảng thô (Zero Raw Audio) để bảo vệ bản quyền giảng viên.",
            "GET /api/v1/share/{share_token}"
          ]
        },
        {
          "title": "3. Nginx Reverse Proxy [Task 8 Deploy]",
          "bullets": [
            "• Cửa ngõ duy nhất mở ra Internet (HTTPS :443), tự gia hạn chứng chỉ SSL Let's Encrypt.",
            "• Chống spam bằng Rate Limit theo IP, cho phép file upload tối đa 100MB, chuyển tiếp nội bộ vào FastAPI :8000.",
            "HTTPS :443 → Proxy :8000 · Max Upload 100MB"
          ]
        },
        {
          "title": "4. FastAPI Backend (Modular Monolith · Layered 3 Tầng) & Cron VPS [Task 1-5]",
          "bullets": [
            "• Đăng ký/Đăng nhập băm mật khẩu Argon2, kiểm tra thẻ JWT & quyền chủ môn học (chống đọc trộm IDOR).",
            "• Nhận file upload, cất vào MinIO, đẩy phiếu việc JSON vào Redis rồi trả ngay HTTP 202 (< 1 giây).",
            "• Phục vụ 4 Tab kết quả, cấp link nghe lại tạm thời (Presigned URL 60 phút) cho đúng chủ bài, xử lý /retry & /reports.",
            "FastAPI + asyncpg · Uvicorn :8000 · GET /api/v1/health"
          ]
        },
        {
          "title": "5. Hàng Đợi Redis 7 (Bật lưu đĩa AOF) [Task 1, 3]",
          "bullets": [
            "• Giữ hàng đợi việc chờ xử lý AI để Server không bị treo khi nhiều sinh viên nộp bài cùng lúc sau giờ tan học.",
            "• Bản MVP dùng 1 làn FIFO; Giai đoạn 4 tách thêm làn ưu tiên VIP xử lý trước mùa thi.",
            "LPUSH / BRPOP :6379 · --appendonly yes"
          ]
        },
        {
          "title": "6. Cụm GPU Worker (4 Trạm AI Nền — Event-Driven) [Task 4, 6]",
          "bullets": [
            "• Kéo việc bằng BRPOP, tải audio về /tmp rồi chạy tuần tự: Silero VAD (lọc im lặng) → PhoWhisper int8 (xong tự xả sạch 2GB VRAM) → Qwen2.5-7B 4-bit (dọn từ đệm) → LLM Prompt V5 (sinh JSON 4 đầu ra).",
            "• Cronjob chạy mỗi 5 phút: tự gỡ đơn kẹt processing > 15 phút (khi cúp điện/tắt ngang) về failed để sinh viên bấm thử lại, đồng thời xoá file âm thanh Free quá 30 ngày.",
            "Event-Driven Worker · CUDA 8GB VRAM · Pydantic Schema"
          ]
        },
        {
          "title": "7. MinIO / S3 (Kho File Âm Thanh) [Task 1, 3, 5]",
          "bullets": [
            "• Lưu file .m4a/.opus và Slide PDF (tách riêng khỏi DB để DB luôn nhẹ).",
            "• Chỉ phát lại qua Presigned URL sống 60 phút hỗ trợ HTTP Range tua giây.",
            "Bucket: ghiam-audio · Port :9000"
          ]
        },
        {
          "title": "8. PostgreSQL 16 (19 Bảng ACID) [Task 1-5]",
          "bullets": [
            "• Lưu tài khoản, môn học, từ điển môn, từng dòng bóc băng mili-giây, 4 sản phẩm AI, đề thi & đơn hàng.",
            "• Ghi kết quả 4 bảng AI & kích hoạt VIP bằng giao dịch ACID trọn gói.",
            "Port :5432 · 19 Bảng & 8 Enum"
          ]
        },
        {
          "title": "9. Dịch Vụ Ngoài & Mở Rộng [FCM / GĐ 3-4]",
          "bullets": [
            "• Firebase FCM (Task 8): Bắn thông báo đẩy về điện thoại ngay khi AI làm xong.",
            "• Qdrant Vector DB (GĐ 3): Tìm 20–30 đoạn bài giảng trọng tâm sinh đề thi thử cuối kỳ.",
            "• MoMo & VNPay (GĐ 4): Thu tiền gói 149k và gọi Webhook HMAC-SHA256 mở VIP.",
            "FCM Push · Qdrant :6333 · Webhook HMAC"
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
      "name": "07. State Machine (5 Trạng Thái & Cron)",
      "items": [
        {
          "title": "Bắt đầu",
          "bullets": []
        },
        {
          "title": "1. Đang thu âm nền (90p)",
          "bullets": [
            "• Foreground Service giữ micro chạy bền bỉ khi khoá màn hình.",
            "• Cho bấm Bookmark đánh dấu các đoạn thầy giảng nhanh.",
            "Local Recording (Task 7)"
          ]
        },
        {
          "title": "2. Đã nén & Lưu tạm SQLite máy",
          "bullets": [
            "• Giảng đường mất Wi-Fi/4G: cất file .m4a/.opus (~15MB) kèm giờ thu gốc recorded_at.",
            "• Tự động chạy vòng lặp đẩy bù ngay khi có mạng.",
            "SQLite: pending_uploads"
          ]
        },
        {
          "title": "STATE 1: uploading",
          "bullets": [
            "• Mặc định lúc FastAPI tạo dòng DB mới (số buổi MAX+1).",
            "• Đang truyền luồng file âm thanh vào bucket MinIO/S3.",
            "Quyền ghi: FastAPI"
          ]
        },
        {
          "title": "STATE 2: queued",
          "bullets": [
            "• File đã nằm an toàn trên MinIO; phiếu việc JSON đã vào Redis.",
            "• FastAPI đã trả HTTP 202 giải phóng điện thoại.",
            "Đang xếp hàng chờ GPU"
          ]
        },
        {
          "title": "STATE 3: processing",
          "bullets": [
            "• GPU Worker đã BRPOP phiếu việc khỏi Redis.",
            "• Đang chạy tuần tự qua 4 trạm AI (VAD → PhoWhisper → Qwen → Prompt V5).",
            "Quyền ghi: GPU Worker (≤ 15p)"
          ]
        },
        {
          "title": "STATE 4A: done (Đích)",
          "bullets": [
            "• 1 ACID Transaction ghi đủ 4 bảng kết quả AI vào Postgres.",
            "• Đã bắn FCM Push về máy; sẵn sàng mở 4 Tab & tua chữ.",
            "Hoàn tất bền vững"
          ]
        },
        {
          "title": "Sinh Viên Bấm [Thử Lại] (Không cần upload lại) [Task 5]",
          "bullets": [
            "• Gọi POST /api/v1/recordings/{id}/retry: FastAPI lấy lại file âm thanh đã nằm sẵn trên MinIO.",
            "• Đẩy lại phiếu việc vào Redis và chuyển trạng thái từ 'failed' quay lại 'queued' (không tốn 4G tải lại).",
            "POST /api/v1/recordings/{id}/retry"
          ]
        },
        {
          "title": "Cronjob Tự Cứu Đơn Treo (Chạy định kỳ 5 phút/lần) [Task 6]",
          "bullets": [
            "• Khi máy GPU cúp điện hoặc bị OS tắt ngang (kill -9), lệnh try/except Python không kịp chạy.",
            "• Cronjob quét các bản ghi kẹt ở 'processing' quá 15 phút → tự ép về 'failed' và dọn file rác trong /tmp.",
            "APScheduler / Crontab · Ngưỡng cắt: > 15 phút"
          ]
        },
        {
          "title": "STATE 4B: failed (Hạ Cánh Lỗi An Toàn)",
          "bullets": [
            "• Mọi sự cố đều dừng tại đây (ROLLBACK sạch DB, xả cache CUDA, không bao giờ để app xoay vòng mãi).",
            "• Bắn FCM báo sinh viên mở app bấm nút [Thử lại].",
            "File âm thanh gốc vẫn còn nguyên trên MinIO"
          ]
        }
      ]
    },
    "p05_dflow": {
      "id": "p05_dflow",
      "name": "10. Data Flow: 4 Trạm AI & 8GB VRAM",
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
          "title": "Tải Audio & Từ Điển Môn",
          "bullets": [
            "• Tải file .m4a/.opus từ MinIO về /tmp.",
            "• SELECT subject_keywords nạp thuật ngữ riêng của môn.",
            "Input: file ~15MB + từ khoá"
          ]
        },
        {
          "title": "Tách Subprocess Xả 2GB VRAM",
          "bullets": [
            "• Chạy Trạm 2 trong tiến trình riêng.",
            "• Bóc xong thoát tiến trình để trả sạch 2.0GB VRAM cho Trạm 3.",
            "Chống lỗi CUDA OOM 8GB"
          ]
        },
        {
          "title": "Chia Khúc ≤ 15p & Dọn /tmp",
          "bullets": [
            "• Cắt bài 90p thành từng khúc ≤ 15p theo chủ đề để AI không bỏ sót ý.",
            "• Khối finally luôn xoá sạch file tạm trong /tmp.",
            "Giữ độ chi tiết cho bài dài"
          ]
        },
        {
          "title": "Trạm 1: Silero VAD",
          "bullets": [
            "• Bỏ đoạn im lặng > 500ms và tiếng quạt giảng đường (giảm 20–30% độ dài).",
            "• Cắt cụm ≤ 20s và lập bảng ánh xạ lại mốc giây gốc.",
            "step1_vad.py · Offset Map"
          ]
        },
        {
          "title": "Trạm 2: PhoWhisper int8",
          "bullets": [
            "• Model VinAI chuyên giọng vùng miền VN & tiếng Việt xen tiếng Anh.",
            "• Mớm subject_keywords vào initial_prompt để viết chuẩn thuật ngữ.",
            "step2_asr.py · ~2.0GB VRAM"
          ]
        },
        {
          "title": "Trạm 3: Qwen2.5-7B (4-bit)",
          "bullets": [
            "• Bỏ từ đệm ('ờ, à, thì, là'), thêm dấu câu chuẩn (temp=0.1).",
            "• Sửa theo từng ID dòng Python để giữ nguyên 100% mốc giây gốc.",
            "step3_llm_small.py · ~5.7GB"
          ]
        },
        {
          "title": "Trạm 4: LLM Chính (Prompt V5)",
          "bullets": [
            "• Chống Prompt Injection từ lời nói trong lớp, ẩn danh tên riêng nhạy cảm.",
            "• Phân loại buổi ghi & chia 3 mức lỗi nghe A (sửa) / B,C (gắn cờ nghe lại).",
            "step4_llm_main.py · GPT-4o"
          ]
        },
        {
          "title": "Pydantic Schema Validator",
          "bullets": [
            "• Kiểm tra chặt chẽ mọi trường JSON, kiểu mốc giây decimal(10,3) & mảng câu hỏi.",
            "• Chặn tuyệt đối trường hợp AI bịa số giây ngoài bài.",
            "100% Type-safe trước khi ghi DB"
          ]
        },
        {
          "title": "Dữ Liệu 1: Câu Chữ Mili-Giây",
          "bullets": [
            "• Từng câu gắn chặt [start_time_seconds, end_time_seconds] chuẩn 1/1000s.",
            "• Dùng cho tính năng chạm chữ tua loa và tìm kiếm Vector RAG (GĐ 3).",
            "→ Bảng transcript_lines"
          ]
        },
        {
          "title": "Dữ Liệu 2: 4 Sản Phẩm & Cờ Ôn",
          "bullets": [
            "• Tóm tắt, Chi tiết, Mindmap JSON, 10 câu hỏi ôn tập.",
            "• Đoạn ồn mức B/C vào bảng flagged_segments để tô vàng trên App.",
            "→ ai_outputs, questions, flags"
          ]
        }
      ]
    },
    "p06_story": {
      "id": "p06_story",
      "name": "01. Story Map (Phạm Vi MVP)",
      "items": [
        {
          "title": "SLICE 1: MVP",
          "bullets": [
            "GIAI ĐOẠN 1",
            "(8 TASK LÀM NGAY)"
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
          "title": "Đăng nhập & Cây Môn Học [Task 1, 2]",
          "bullets": [
            "• Đăng ký/Login JWT, đăng ký thiết bị nhận thông báo FCM.",
            "• Tạo môn học theo kỳ và nhập từ điển thuật ngữ môn (subject_keywords).",
            "Nền Docker 3 kho + 19 bảng SQL"
          ]
        },
        {
          "title": "[RỦI RO SỐ 1] Thu Âm Nền 90p & Offline [Task 7]",
          "bullets": [
            "• Khoá màn hình bỏ túi 90 phút vẫn thu bền bỉ, có nút Bookmark chỗ khó.",
            "• Nén nhẹ ~15MB; giảng đường rớt mạng tự giữ SQLite, có mạng tự đẩy bù.",
            "Ưu tiên test thực tế trên máy Android"
          ]
        },
        {
          "title": "4 Tab AI, Chạm Chữ Tua Loa & Cứu Lỗi [Task 3-6, 8]",
          "bullets": [
            "• Bóc băng Việt-Anh, trả 4 Tab (Tóm tắt, Chi tiết, Mindmap, 10 câu hỏi).",
            "• Tô vàng đoạn ồn (flagged_segments), bấm chữ tua loa, nút Báo sai & Thử lại.",
            "Cam kết trả kết quả ≤ 10 phút"
          ]
        },
        {
          "title": "(Chưa làm ở MVP — khoá cứng phạm vi",
          "bullets": [
            "để ra mắt nhanh trong 6–8 tuần)"
          ]
        },
        {
          "title": "━━ RELEASE CUT · KHOÁ CỨNG PHẠM VI RA MẮT MVP (100 SINH VIÊN ĐẦU TIÊN) ━━",
          "bullets": []
        },
        {
          "title": "Đính Kèm Slide PDF [GĐ 3]",
          "bullets": [
            "• Tải slide bài giảng của thầy để AI ghép từng trang slide khớp với câu giảng.",
            "Bảng slides & slide_pages"
          ]
        },
        {
          "title": "Bản iOS & Nhắc Ôn Sáng Sớm [GĐ 2-3]",
          "bullets": [
            "• Mở rộng App sang iPhone; 6AM mỗi sáng nhắc xem 5 ý chính trước giờ học & nhắc câu làm sai.",
            "Cronjob Spaced Repetition"
          ]
        },
        {
          "title": "Chia Sẻ Link Web & Thi Thử 50 Câu [GĐ 2-3]",
          "bullets": [
            "• Gửi link bài học vào nhóm Zalo lớp (ẩn audio gốc); gom 15 buổi sinh đề thi thử & chỉ chương yếu.",
            "Web SPA + Qdrant Vector DB"
          ]
        },
        {
          "title": "Hai Làn Hàng Đợi VIP Mùa Thi [GĐ 4]",
          "bullets": [
            "• Tách làn redis_queue_vip xử lý trước để người trả tiền không phải chờ lâu tuần ôn thi.",
            "Priority Queue Redis"
          ]
        },
        {
          "title": "Xuất Tài Liệu Ra PDF / Word [GĐ 4]",
          "bullets": [
            "• Tải trọn bộ ghi chú và câu hỏi cả môn ra file in ấn đẹp để ôn thi.",
            "Quyền lợi gói Học kỳ"
          ]
        },
        {
          "title": "Gói Học Kỳ 149k, Gói Nhóm 399k & Trường [GĐ 4-5]",
          "bullets": [
            "• Thanh toán tự động MoMo/VNPay (cá nhân hoặc nhóm 4 bạn); mở rộng bán cho Khoa/Trường.",
            "orders, subscriptions, members"
          ]
        }
      ]
    },
    "p07_flow": {
      "id": "p07_flow",
      "name": "09. Flowchart: Offline 4G & IDOR",
      "items": [
        {
          "title": "Sinh viên bấm [Dừng ghi âm]",
          "bullets": []
        },
        {
          "title": "Bước 1: Nén âm thanh ngay trên máy",
          "bullets": [
            "• Đóng gói .m4a (AAC 24–32kbps) hoặc .opus (~15MB), chốt giờ thu gốc recorded_at."
          ]
        },
        {
          "title": "Có kết nối",
          "bullets": [
            "Wi-Fi / 4G?"
          ]
        },
        {
          "title": "Cất vào SQLite Offline Queue",
          "bullets": [
            "• Lưu file_path, subject_id, bookmarks vào máy; lắng nghe sự kiện có mạng để tự đẩy bù."
          ]
        },
        {
          "title": "Bước 2: Gửi POST /recordings/upload",
          "bullets": [
            "• Gửi Multipart file nén + subject_id + Bearer JWT lên Server."
          ]
        },
        {
          "title": "Server trả về",
          "bullets": [
            "HTTP 202?"
          ]
        },
        {
          "title": "Giữ nguyên file & Chờ thử lại",
          "bullets": [
            "• Mạng yếu hoặc Server bận: tăng dần thời gian chờ (10s, 30s, 2p) rồi đẩy lại, không mất file."
          ]
        },
        {
          "title": "Bước 3: Xoá hàng chờ tạm trên máy",
          "bullets": [
            "• Lưu recording_id từ Server, chuyển màn hình sang 'Đang xử lý AI' chờ nhận FCM."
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
          "title": "Chặn bảo mật: 401 / 403",
          "bullets": [
            "• Sai hoặc hết hạn JWT trả 401; truyền ID bài của sinh viên khác (IDOR) chặn đứng 403 Forbidden."
          ]
        },
        {
          "title": "Chính chủ trên App Mobile",
          "bullets": [
            "• Trả đầy đủ 4 Tab (Tóm tắt, Chi tiết, Mindmap, Câu hỏi), từng dòng transcript_lines và Presigned URL 60p nghe lại."
          ]
        },
        {
          "title": "Mã share_token",
          "bullets": [
            "có tồn tại?"
          ]
        },
        {
          "title": "Không tìm thấy: 404",
          "bullets": [
            "• Trả 404 Not Found. Nginx áp Rate Limit theo IP chống tool tự động dò quét link."
          ]
        },
        {
          "title": "Bộ Lọc Zero Raw Audio [GĐ 2]",
          "bullets": [
            "• Chỉ SELECT ai_outputs & recording_questions; CẮT SẠCH 100% audio_url & transcript_lines ngay tại Server."
          ]
        },
        {
          "title": "Trả JSON đúng phạm vi quyền hạn",
          "bullets": []
        }
      ]
    },
    "p08_deploy": {
      "id": "p08_deploy",
      "name": "11. Deployment: VPS Docker & VPN",
      "items": [
        {
          "title": "Điện Thoại & Trình Duyệt",
          "bullets": [
            "• App Android/iOS (Expo v1.0).",
            "• Trình duyệt xem Link Share (GĐ 2).",
            "Chỉ đi qua HTTPS :443"
          ]
        },
        {
          "title": "Dịch Vụ Cloud Đối Tác",
          "bullets": [
            "• Google Firebase FCM đẩy thông báo.",
            "• MoMo / VNPay gọi IPN Webhook.",
            "• API GPT-4o / Qwen-72B (Trạm 4).",
            "HTTPS TLS 1.3"
          ]
        },
        {
          "title": "Container: nginx:1.27-alpine",
          "bullets": [
            "• Mở cổng 80/443 nhận traffic Internet, tự gia hạn SSL Let's Encrypt.",
            "• Áp Rate Limit chống spam & cho phép upload file âm thanh tối đa 100MB.",
            "0.0.0.0:443 → fastapi:8000"
          ]
        },
        {
          "title": "Container: ghiam_backend (FastAPI)",
          "bullets": [
            "• Chạy Uvicorn :8000 xử lý toàn bộ API nghiệp vụ.",
            "• Có cổng GET /api/v1/health kiểm tra sống cả 3 kho.",
            "Python 3.12 · 2–4 workers"
          ]
        },
        {
          "title": "Container: ghiam_scheduler",
          "bullets": [
            "• 5p/lần cứu đơn kẹt >15p; 6AM nhắc ôn.",
            "• 2AM mỗi đêm nén pg_dump sao lưu 19 bảng.",
            "APScheduler + pg_dump"
          ]
        },
        {
          "title": "ghiam_postgres (postgres:16-alpine)",
          "bullets": [
            "• Chứa ghiam_db (19 bảng & 8 enum ACID).",
            "• Gắn volume pg_data bền vững + Alembic.",
            "Internal :5432 · Volume: pg_data"
          ]
        },
        {
          "title": "ghiam_redis (redis:7-alpine)",
          "bullets": [
            "• Hàng đợi việc AI, bật --appendonly yes chống mất đơn khi cúp điện.",
            "Internal :6379 · Volume: redis_data"
          ]
        },
        {
          "title": "ghiam_minio (chainguard/minio)",
          "bullets": [
            "• Lưu file âm thanh trong bucket ghiam-audio.",
            "• Cấp Presigned URL 60 phút hỗ trợ HTTP Range.",
            "Internal :9000 · Volume: minio_data"
          ]
        },
        {
          "title": "ghiam_qdrant (qdrant:v1.12) [GĐ 3]",
          "bullets": [
            "• Kho Vector 1536 chiều phục vụ tìm đoạn bài giảng sinh đề thi thử.",
            "Internal :6333 · Bật từ GĐ 3"
          ]
        },
        {
          "title": "Đường Hầm WireGuard VPN",
          "bullets": [
            "• Máy GPU ở nhà chủ động nối VPN lên VPS để kéo việc & tải file.",
            "• Không cần mở port modem mạng nhà ra Internet — cực kỳ an toàn.",
            "WireGuard UDP :51820"
          ]
        },
        {
          "title": "GPU Worker Host (RTX 8GB+ VRAM)",
          "bullets": [
            "• Trạm 1: Silero VAD (lọc im lặng)",
            "• Trạm 2: PhoWhisper CT2 int8 (~2GB, subprocess tự xả)",
            "• Trạm 3: Qwen2.5-7B 4-bit (~5.7GB)",
            "• Trạm 4: Gọi HTTPS LLM API (Prompt V5)",
            "Năng lực: ~800–1.500 buổi 90p / ngày"
          ]
        },
        {
          "title": "Ổ SSD Tạm (/tmp) & Tự Dọn Rác",
          "bullets": [
            "• Chứa tạm file audio khi bóc băng; xong việc khối finally tự xoá ngay.",
            "Tự giải phóng sau mỗi bài"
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
    { "name": "recording_status", "values": ["uploading", "queued", "processing", "done", "failed"], "use": "Khóa 5 trạng thái vòng đời bài ghi âm trên bảng recordings (MVP)." },
    { "name": "content_type", "values": ["giang_bai", "hop_nhom", "hoi_dap", "hon_hop"], "use": "Trạm 4 AI phân loại buổi ghi là giảng bài hay họp nhóm trên ai_outputs (MVP)." },
    { "name": "question_type", "values": ["mcq", "essay"], "use": "Phân biệt câu trắc nghiệm (mcq — có options_json) vs câu tự luận (essay) (MVP + GĐ 3)." },
    { "name": "question_source", "values": ["recording_question", "exam_question"], "use": "Biết lịch sử trả lời question_responses đến từ câu ôn 1 buổi hay đề thi thử (GĐ 3)." },
    { "name": "plan_type", "values": ["month", "semester", "year", "group"], "use": "4 gói cước VIP trên orders & subscriptions (GĐ 4)." },
    { "name": "order_status", "values": ["pending", "paid", "failed"], "use": "Trạng thái hóa đơn thanh toán; Webhook khóa WHERE status='pending' (GĐ 4)." },
    { "name": "payment_gateway", "values": ["momo", "vnpay"], "use": "Cổng thanh toán tạo đơn trên bảng orders (GĐ 4)." },
    { "name": "subscription_status", "values": ["active", "canceled"], "use": "Trạng thái gói quyền VIP đang bật hay đã hủy trên subscriptions (GĐ 4)." }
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
