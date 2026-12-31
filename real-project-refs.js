// ============================================================================
// REAL PROJECT REFERENCES (v39 — Đúng 7 Tab Chuẩn Bố Cục & Cách Vẽ + 19 Bảng SQL + 8 ENUM)
// Auto-synced 1-to-1 from AppGhiAmBaiGiang_SystemDesign_v3.0.drawio
// ============================================================================
window.REAL_PROJECT_REFS = {
  "tabs": {
    "p06_story": {
      "id": "p06_story",
      "name": "01. Use Case (Ai Làm Gì & Khóa MVP)",
      "items": [
        {
          "title": "KHUNG HỆ THỐNG: APP GHI ÂM BÀI GIẢNG AI (SYSTEM BOUNDARY)",
          "bullets": []
        },
        {
          "title": "Sinh viên Minh",
          "bullets": [
            "(Actor chính · MVP)"
          ]
        },
        {
          "title": "Bạn cùng lớp",
          "bullets": [
            "(Xem link Web · GĐ 2)"
          ]
        },
        {
          "title": "🔔 Firebase FCM",
          "bullets": [
            "Hệ thống phụ bắn chuông Push",
            "khi AI xong / lỗi [MVP]"
          ]
        },
        {
          "title": "⏰ Cron Scheduler VPS",
          "bullets": [
            "Quét 5p cứu kẹt >15p [Task 08]",
            "& Nhắc ôn mỗi sáng [GĐ 3]"
          ]
        },
        {
          "title": "💳 Cổng MoMo / VNPay",
          "bullets": [
            "Đối tác thanh toán QR &",
            "gọi IPN Webhook HMAC [GĐ 4]"
          ]
        },
        {
          "title": "Đăng ký & Đăng nhập tài khoản",
          "bullets": [
            "Argon2id · JWT · Lưu thiết bị FCM [Task 02, 09]"
          ]
        },
        {
          "title": "Quản lý môn học & Từ điển thuật ngữ",
          "bullets": [
            "Tạo cây môn · Thêm từ khó cho AI [Task 03, 09]"
          ]
        },
        {
          "title": "Thu âm bài giảng 90 phút",
          "bullets": [
            "Foreground Service · Nén .m4a · SQLite Offline [Task 10]"
          ]
        },
        {
          "title": "Nộp file âm thanh & Xếp hàng chờ",
          "bullets": [
            "MinIO ≤100MB · Redis Queue · HTTP 202 [Task 04, 10]"
          ]
        },
        {
          "title": "Xem 4 Tab học tập & Chạm chữ tua loa",
          "bullets": [
            "Presigned URL 60p · HTTP Range 206 [Task 07, 11]"
          ]
        },
        {
          "title": "Xác thực thẻ JWT & Quyền chủ môn",
          "bullets": [
            "Chặn xem trộm IDOR (401 / 403) [Task 02–04]"
          ]
        },
        {
          "title": "Bóc chữ Việt–Anh & Sinh 4 Tab AI",
          "bullets": [
            "4 Trạm GPU 8GB · 1 ACID Commit [Task 05–07]"
          ]
        },
        {
          "title": "Báo chữ sai / Thử lại khi AI lỗi",
          "bullets": [
            "Góp từ điển · POST /retry từ Checkpoint [Task 07, 11]"
          ]
        },
        {
          "title": "Tự cứu bài kẹt >15p & Dọn rác >30 ngày",
          "bullets": [
            "Đưa về failed · Xóa audio Free cũ [Task 08]"
          ]
        },
        {
          "title": "━━ RELEASE CUT · KHÓA MVP (TRÊN = 12 TASK · DƯỚI = GĐ 2–4) ━━",
          "bullets": []
        },
        {
          "title": "Chia sẻ link Web công khai",
          "bullets": [
            "Zero Raw Audio (ẩn 100% giọng gốc) [GĐ 2]"
          ]
        },
        {
          "title": "Tạo đề thi thử RAG & Nhắc ôn mỗi sáng",
          "bullets": [
            "Qdrant 40–60 câu · Spaced Repetition [GĐ 3]"
          ]
        },
        {
          "title": "Mua gói VIP & Mở làn ưu tiên mùa thi",
          "bullets": [
            "49k · 149k · 279k · Nhóm 399k [GĐ 4]"
          ]
        },
        {
          "title": "Đính kèm & Khớp trang Slide PDF",
          "bullets": [
            "Ghép trang slide vào mốc câu giảng [GĐ 2]"
          ]
        },
        {
          "title": "Xuất bộ ghi chú ra PDF / Word",
          "bullets": [
            "Quyền lợi in đề cương gói Học kỳ VIP [GĐ 4]"
          ]
        }
      ]
    },
    "p01_userflow": {
      "id": "p01_userflow",
      "name": "02. Wireframe & User Flow (5 Màn MVP)",
      "items": [
        {
          "title": "01. Đăng nhập / Đăng ký",
          "bullets": [
            "features/auth/ · Task 09"
          ]
        },
        {
          "title": "Ô nhập: Email sinh viên",
          "bullets": []
        },
        {
          "title": "Ô nhập: Mật khẩu (••••••)",
          "bullets": []
        },
        {
          "title": "Mở app: Có sẵn JWT hợp lệ trong SecureStore → tự vào thẳng 02",
          "bullets": []
        },
        {
          "title": "[ Đăng nhập ]",
          "bullets": []
        },
        {
          "title": "[ Tạo tài khoản mới ]",
          "bullets": []
        },
        {
          "title": "02. Danh sách Môn & Từ điển AI",
          "bullets": [
            "features/subjects/ · Task 09"
          ]
        },
        {
          "title": "[+ Tạo môn mới] | Học kỳ HK2",
          "bullets": []
        },
        {
          "title": "Ô từ khóa AI: backpropagation, cash flow",
          "bullets": []
        },
        {
          "title": "▣ Môn: Giải tích 2 (12 buổi đã thu)",
          "bullets": []
        },
        {
          "title": "[ ● Ghi âm môn này ]",
          "bullets": []
        },
        {
          "title": "[ Xem danh sách buổi ]",
          "bullets": []
        },
        {
          "title": "03. Đang ghi âm nền (90 phút)",
          "bullets": [
            "features/recording/ · Task 10"
          ]
        },
        {
          "title": "[ ← Quay lại 02 ]",
          "bullets": []
        },
        {
          "title": "⏱ 00:45:12 · Sóng âm (.m4a ~15MB)",
          "bullets": [
            "Foreground Service ghim thanh thông báo"
          ]
        },
        {
          "title": "[ ⭐ Đánh dấu đoạn khó ]",
          "bullets": []
        },
        {
          "title": "[ ■ Dừng & Lưu nộp bài ]",
          "bullets": []
        },
        {
          "title": "Flush bộ đệm 30s/lần chống mất file",
          "bullets": []
        },
        {
          "title": "04. Danh sách Buổi (5 Trạng thái)",
          "bullets": [
            "features/recording/ · Task 10–11"
          ]
        },
        {
          "title": "[ ← Quay lại 02 ]",
          "bullets": []
        },
        {
          "title": "⏳ Buổi 8: processing (AI 6–8p)",
          "bullets": [
            "Đang mở màn: tự hỏi trạng thái 10–15s"
          ]
        },
        {
          "title": "[ ✅ Mở Buổi 7 (Đã xong) ]",
          "bullets": []
        },
        {
          "title": "[ ↻ Thử lại ] (khi bài failed)",
          "bullets": []
        },
        {
          "title": "[ ● Thu buổi mới ]",
          "bullets": []
        },
        {
          "title": "05. Chi tiết 4 Tab & Tua loa",
          "bullets": [
            "features/lecture-detail/ · Task 11"
          ]
        },
        {
          "title": "[ ← Quay lại 04 ]",
          "bullets": []
        },
        {
          "title": "[1.Tóm tắt] [2.Chi tiết] [3.Mindmap] [4.Câu hỏi]",
          "bullets": []
        },
        {
          "title": "[12:34] Chạm dòng chữ → Tua loa đúng giây",
          "bullets": [
            "Presigned URL (60p) + HTTP Range 206"
          ]
        },
        {
          "title": "▶ Thanh phát âm thanh 12:34 / 90:00 [1.0x]",
          "bullets": []
        },
        {
          "title": "[ 🚩 Báo chữ sai ]",
          "bullets": []
        },
        {
          "title": "Trạng thái phụ Màn 01",
          "bullets": [
            "• Đang tải: Khóa nút [Đăng nhập] chống bấm đúp.",
            "• Lỗi 401: Báo chung \"Sai email hoặc mật khẩu\".",
            "• Lỗi mạng: Báo kiểm tra kết nối Wi-Fi/4G."
          ]
        },
        {
          "title": "Trạng thái phụ Màn 02",
          "bullets": [
            "• Trống (Empty): Hiện khung hướng dẫn + nút lớn [+ Tạo môn đầu tiên].",
            "• Đang tải: Khung xám Skeleton.",
            "• Lỗi tải: Hiện nút [Thử lại]."
          ]
        },
        {
          "title": "Từ chối quyền & Gián đoạn (Màn 03)",
          "bullets": [
            "• Từ chối quyền Micro: Hiện hộp thoại dẫn mở Cài đặt Android.",
            "• Bị gián đoạn (Cuộc gọi đến / Tắt màn hình / Pin yếu): Foreground Service giữ tiến trình + tự chốt buffer 30s không mất file; đầy bộ nhớ báo dọn trước khi thu."
          ]
        },
        {
          "title": "Có sóng",
          "bullets": [
            "4G / Wi-Fi?"
          ]
        },
        {
          "title": "Gián đoạn mạng → Hàng đợi SQLite Offline",
          "bullets": [
            "• Cất tạm .m4a + client_uuid vào SQLite trên máy.",
            "• Hiện nhãn \"Chờ có sóng tự gửi bù\" (10s → 30s → 2p).",
            "• Chỉ xóa nháp sau khi nhận HTTP 202!"
          ]
        },
        {
          "title": "Trạng thái phụ & Thông báo FCM (Màn 04)",
          "bullets": [
            "• Trống (Empty): Hiện nút [● Thu buổi đầu tiên].",
            "• Lỗi AI (failed): Bấm [↻ Thử lại] gọi POST /retry (không gửi lại file).",
            "• Chuông Push FCM: Rung chuông khi AI xong → chạm thông báo mở thẳng Màn 05!"
          ]
        },
        {
          "title": "Trạng thái phụ Màn 05",
          "bullets": [
            "• Đang tải: Skeleton tải nội dung 4 Tab.",
            "• Hết hạn link nghe (>60p): Tự xin Presigned URL mới.",
            "• Bấm [🚩 Báo chữ sai]: Mở ô nhập góp từ sửa lỗi AI."
          ]
        },
        {
          "title": "KHÓA PHẠM VI MVP — 3 MÀN HÌNH MỞ RỘNG GIAI ĐOẠN 2 → 4 (VẼ NÉT ĐỨT ĐỂ GIỮ CHỖ, CẤM CODE Ở 12 TASK MVP)",
          "bullets": []
        },
        {
          "title": "[GĐ 2] Từ Màn 05 bấm [Chia sẻ] → Web SPA",
          "bullets": [
            "• Mở trên trình duyệt không cần đăng nhập.",
            "• Hiện Tóm tắt, Mindmap, Câu hỏi — ẩn 100% file ghi âm gốc (Zero Raw Audio)."
          ]
        },
        {
          "title": "[GĐ 3] Từ Màn 02 bấm [Thi thử] → Phòng Thi RAG",
          "bullets": [
            "• Qdrant gom 10–15 buổi sinh đề 40–60 câu (60p).",
            "• Nộp bài chấm điểm + báo chương yếu + nhắc ôn câu sai."
          ]
        },
        {
          "title": "[GĐ 4] Chạm giới hạn Free → Màn Paywall Gói VIP",
          "bullets": [
            "• Bảng giá: 49k · 149k (Học kỳ) · 279k · 399k (Nhóm 4).",
            "• Mở Deeplink MoMo / VNPay QR → đợi Webhook HMAC mở khóa."
          ]
        }
      ]
    },
    "p07_flow": {
      "id": "p07_flow",
      "name": "03. Flowchart (4 Luồng >3 IF/ELSE)",
      "items": [
        {
          "title": "LUỒNG 1 [MVP · TASK 04 & 10] — THU ÂM, ĐỆM SQLITE & ĐẨY BÙ OFFLINE (CÓ CHỐT THOÁT VÒNG LẶP)",
          "bullets": []
        },
        {
          "title": "Bắt đầu: Bấm [■ Dừng & Lưu nộp bài]",
          "bullets": []
        },
        {
          "title": "Xử lý nén & Sinh khóa chống trùng",
          "bullets": [
            "Nén .m4a (~15MB) · Chốt recorded_at & client_uuid"
          ]
        },
        {
          "title": "Có sóng",
          "bullets": [
            "4G / Wi-Fi?"
          ]
        },
        {
          "title": "I/O: Ghi vào SQLite pending_uploads",
          "bullets": [
            "Lưu file + subject_id + client_uuid trên máy"
          ]
        },
        {
          "title": "I/O: POST /api/v1/recordings/upload",
          "bullets": [
            "Gửi JWT + .m4a + subject_id + client_uuid"
          ]
        },
        {
          "title": "Server trả",
          "bullets": [
            "HTTP 202?"
          ]
        },
        {
          "title": "Lỗi 4xx hoặc",
          "bullets": [
            "thử lại > 5 lần?"
          ]
        },
        {
          "title": "Chờ Exponential Backoff (10s → 30s → 2p)",
          "bullets": [
            "Giữ nguyên file · Tăng biến đếm retry_count + 1"
          ]
        },
        {
          "title": "I/O: Xóa bản nháp tạm SQLite",
          "bullets": [
            "Chỉ xóa sau khi Server đã xác nhận 202!"
          ]
        },
        {
          "title": "Kết thúc: Bài đã vào Redis Queue an toàn",
          "bullets": []
        },
        {
          "title": "Kết thúc lỗi: Giữ file trong SQLite",
          "bullets": [
            "& báo sinh viên đăng nhập / bấm gửi lại"
          ]
        },
        {
          "title": "LUỒNG 2 [MVP + GĐ 2] — KIỂM QUYỀN CHỐNG IDOR (401 vs 403) & BỘ LỌC ZERO RAW AUDIO",
          "bullets": []
        },
        {
          "title": "Bắt đầu: Yêu cầu đọc nội dung buổi học",
          "bullets": []
        },
        {
          "title": "Gọi qua cổng",
          "bullets": [
            "API nào?"
          ]
        },
        {
          "title": "Thẻ JWT",
          "bullets": [
            "hợp lệ?"
          ]
        },
        {
          "title": "Kết thúc lỗi: HTTP 401",
          "bullets": [
            "Chưa login / JWT hết hạn"
          ]
        },
        {
          "title": "Đúng chủ môn?",
          "bullets": [
            "(user_id == JWT)"
          ]
        },
        {
          "title": "Kết thúc lỗi: HTTP 403",
          "bullets": [
            "Chặn xem trộm IDOR!"
          ]
        },
        {
          "title": "I/O: Trả đủ 4 Tab + transcript_lines",
          "bullets": [
            "Ký Presigned URL (60p) nghe tua loa [Task 07]"
          ]
        },
        {
          "title": "share_token",
          "bullets": [
            "tồn tại?"
          ]
        },
        {
          "title": "Kết thúc lỗi: HTTP 404",
          "bullets": [
            "Sai mã + Nginx Rate Limit"
          ]
        },
        {
          "title": "I/O: Bộ lọc Zero Raw Audio [GĐ 2]",
          "bullets": [
            "Chỉ SELECT 4 Tab · Cắt 100% audio_url & lời thô"
          ]
        },
        {
          "title": "Kết thúc: Trả JSON đúng phạm vi quyền hạn",
          "bullets": []
        },
        {
          "title": "LUỒNG 3 [MVP · TASK 05–07] — DÂY CHUYỀN 4 TRẠM AI TRÊN 8GB VRAM (CÓ CHECKPOINT TRẠM 3 & FINALLY)",
          "bullets": []
        },
        {
          "title": "Bắt đầu: GPU Worker BRPOP phiếu việc → Tải .m4a về /tmp",
          "bullets": []
        },
        {
          "title": "Có sẵn Checkpoint",
          "bullets": [
            "Trạm 3 (Redis 24h)?"
          ]
        },
        {
          "title": "Trạm 1 · Silero VAD (CPU ~5MB)",
          "bullets": [
            "Cắt lặng >500ms · Cụm ≤20s · Lập Offset Map giây gốc"
          ]
        },
        {
          "title": "Trạm 2 · PhoWhisper int8 (~2GB VRAM · Subprocess riêng)",
          "bullets": [
            "Bóc chữ Việt–Anh + ms → Thoát tiến trình trả sạch 2GB về 0GB!"
          ]
        },
        {
          "title": "Trạm 3 · Qwen2.5-7B 4-bit (~5.7GB VRAM · temp=0.1)",
          "bullets": [
            "Dọn từ đệm, sửa thuật ngữ theo subject_keywords + gắn cờ Mức B/C"
          ]
        },
        {
          "title": "I/O: Lưu Checkpoint Transcript sạch (Redis TTL 24h)",
          "bullets": [
            "Để nếu Trạm 4 lỗi mạng, bấm [Thử lại] không cần chạy lại GPU 5 phút!"
          ]
        },
        {
          "title": "Trạm 4 · LLM Main (Prompt V5 · Chia khúc ≤15p chống tràn token)",
          "bullets": [
            "Sinh JSON 4 Tab (Tóm tắt · Chi tiết · Mindmap · 10 Câu hỏi)"
          ]
        },
        {
          "title": "KCS Pydantic",
          "bullets": [
            "JSON hợp lệ?"
          ]
        },
        {
          "title": "I/O: 1 ACID Commit 4 bảng SQL + status='done'",
          "bullets": [
            "Bắn Push FCM hoàn tất!"
          ]
        },
        {
          "title": "I/O: ROLLBACK + Xả CUDA + status='failed'",
          "bullets": [
            "Ghi [TRẠM_X] vào error_message + Bắn FCM báo Thử lại"
          ]
        },
        {
          "title": "Khối finally (Chạy ở cả 2 nhánh): Xóa sạch file tạm trong /tmp chống đầy ổ SSD!",
          "bullets": []
        },
        {
          "title": "Kết thúc thành công (done ✅)",
          "bullets": []
        },
        {
          "title": "Kết thúc lỗi an toàn (failed ⚠️)",
          "bullets": []
        },
        {
          "title": "LUỒNG 4 [GĐ 3 · NÉT ĐỨT] — THI THỬ CUỐI KỲ RAG & NHẮC ÔN NGẮT QUÃNG",
          "bullets": []
        },
        {
          "title": "Bắt đầu: Bấm [Tạo đề thi thử] [GĐ 3]",
          "bullets": []
        },
        {
          "title": "Tài khoản VIP",
          "bullets": [
            "đang active?"
          ]
        },
        {
          "title": "Kết thúc (Chặn Free):",
          "bullets": [
            "Mở màn Paywall gói VIP [GĐ 4]"
          ]
        },
        {
          "title": "I/O: Truy vấn Cosine trên Qdrant (:6333)",
          "bullets": [
            "Gom 10–15 buổi → LLM sinh đề 40–60 câu"
          ]
        },
        {
          "title": "I/O: Nộp bài & Ghi bảng exam_results",
          "bullets": [
            "Tính điểm + chỉ rõ chương yếu (weak_chapters_json)"
          ]
        },
        {
          "title": "Từng câu trả lời",
          "bullets": [
            "Đúng hay Sai?"
          ]
        },
        {
          "title": "Câu Đúng → Giãn lịch ôn",
          "bullets": [
            "next_review_at: +24h → +3d → +7d"
          ]
        },
        {
          "title": "Câu Sai → Kéo lịch về gần",
          "bullets": [
            "next_review_at: +12h (question_responses)"
          ]
        },
        {
          "title": "I/O: Cron quét lịch mỗi sáng (Index kép ~1ms)",
          "bullets": [
            "Bắn Push FCM nhắc ôn đúng câu đến hạn"
          ]
        },
        {
          "title": "Kết thúc: Đã chấm điểm & đặt lịch nhắc ôn!",
          "bullets": []
        }
      ]
    },
    "p04_state": {
      "id": "p04_state",
      "name": "04. State Diagram (recordings.status)",
      "items": [
        {
          "title": "ĐỐI TƯỢNG: CỘT recordings.status TRONG POSTGRESQL (ENUM: uploading · queued · processing · done · failed)",
          "bullets": []
        },
        {
          "title": "uploading",
          "bullets": [
            "• Đang truyền file .m4a vào kho MinIO.",
            "• Chống tạo trùng bằng khóa client_uuid.",
            "• Người ghi: FastAPI (Task 04)."
          ]
        },
        {
          "title": "queued",
          "bullets": [
            "• File đã an toàn trên MinIO.",
            "• Đang nằm trong Redis Queue (AOF) chờ tới lượt GPU.",
            "• Người ghi: FastAPI (Task 04, 07)."
          ]
        },
        {
          "title": "processing",
          "bullets": [
            "• PC GPU đang chạy 4 Trạm AI.",
            "• Đóng dấu updated_at = now() để tính giờ chống treo.",
            "• Người ghi: GPU Worker (Task 05–06)."
          ]
        },
        {
          "title": "done",
          "bullets": [
            "• Đã ghi trọn 4 bảng AI (1 ACID Tx).",
            "• Sẵn sàng mở 4 Tab & nghe tua loa.",
            "• Người ghi: GPU Worker (Task 07)."
          ]
        },
        {
          "title": "failed (Trạng thái dừng lỗi an toàn)",
          "bullets": [
            "• File âm thanh gốc VẪN CÒN trên MinIO (+ Checkpoint Trạm 3 trên Redis 24h nếu đã qua ASR).",
            "• Cột error_message ghi rõ trạm lỗi để sinh viên bấm [↻ Thử lại] không mất công thu lại."
          ]
        },
        {
          "title": "📌 LƯU Ý RANH GIỚI ĐỐI TƯỢNG: Trạng thái thu âm & đợi sóng trên điện thoại (SQLite pending_uploads) nằm ở Local App trước dấu ● (xem Page 02 & 03) — chỉ khi gói tin chạm FastAPI thì bản ghi recordings trong PostgreSQL mới sinh ra ở uploading. Mọi tên trạng thái ở đây khớp 100% từng chữ với ENUM recording_status ở Page 05!",
          "bullets": []
        }
      ]
    },
    "p02_db_5c": {
      "id": "p02_db_5c",
      "name": "05. ERD Schema (19 Bảng · Crow's Foot)",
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
            "6. payment_gateway: momo | vnpay",
            "7. question_source: recording_question | exam_question",
            "8. content_type: giang_bai | hop_nhom | hoi_dap | hon_hop",
            "💡 Đã gộp 1 bản ERD duy nhất: Cụm 1–3 (10 bảng MVP) & Cụm 4–6 (9 bảng GĐ 2–4) đầy đủ cột ngay trên Tab 05 này!"
          ]
        }
      ]
    },
    "p03a_seq_up": {
      "id": "p03a_seq_up",
      "name": "06. Sequence (Upload 202 · Auth & Webhook)",
      "items": [
        {
          "title": "PHẦN A [MVP · TASK 04–07 & 10–11] — NỘP GHI ÂM TRẢ NGAY HTTP 202 (",
          "bullets": []
        },
        {
          "title": "App Mobile",
          "bullets": [
            "[Expo TS]"
          ]
        },
        {
          "title": "FastAPI Backend",
          "bullets": [
            "[Modular Monolith]"
          ]
        },
        {
          "title": "PostgreSQL & MinIO",
          "bullets": [
            "[19 Bảng & S3 Kín]"
          ]
        },
        {
          "title": "Redis Queue",
          "bullets": [
            "[AOF :6379]"
          ]
        },
        {
          "title": "PC GPU Worker",
          "bullets": [
            "[4 Trạm AI · VPN]"
          ]
        },
        {
          "title": "Firebase FCM",
          "bullets": [
            "[Push Cloud]"
          ]
        },
        {
          "title": "opt [Sinh viên đang mở trực tiếp Màn 04 chờ — dự phòng khi máy chặn chuông FCM]",
          "bullets": []
        },
        {
          "title": "alt [4 Trạm AI thành công & JSON đạt chuẩn Pydantic]",
          "bullets": []
        },
        {
          "title": "[else: Tràn VRAM / Lỗi model hoặc mạng LLM → Khối finally vẫn xóa sạch /tmp]",
          "bullets": []
        },
        {
          "title": "PHẦN B — ĐĂNG NHẬP ARGON2ID + JWT [MVP · TASK 02] & THANH TOÁN GÓI VIP QUA WEBHOOK MOMO/VNPAY HMAC [GĐ 4 · NÉT ĐỨT]",
          "bullets": []
        },
        {
          "title": "App Mobile",
          "bullets": [
            "[SecureStore]"
          ]
        },
        {
          "title": "FastAPI Backend",
          "bullets": [
            "[Auth & Billing]"
          ]
        },
        {
          "title": "PostgreSQL 16",
          "bullets": [
            "[users · orders]"
          ]
        },
        {
          "title": "Redis Cache",
          "bullets": [
            "[Refresh TTL]"
          ]
        },
        {
          "title": "Cổng MoMo / VNPay",
          "bullets": [
            "[GĐ 4 · QR & IPN]"
          ]
        },
        {
          "title": "Firebase FCM",
          "bullets": [
            "[Push Cloud]"
          ]
        },
        {
          "title": "alt [Mật khẩu khớp Argon2id & tài khoản đang hoạt động]",
          "bullets": []
        },
        {
          "title": "[else: Sai email hoặc sai mật khẩu — chống dò tài khoản]",
          "bullets": []
        },
        {
          "title": "alt [GĐ 4: Khớp chữ ký HMAC-SHA256 & khớp đúng 149.000đ]",
          "bullets": []
        },
        {
          "title": "[else: Sai chữ ký HMAC hoặc sai số tiền — nghi vấn giả mạo]",
          "bullets": []
        }
      ]
    },
    "p01_arch": {
      "id": "p01_arch",
      "name": "07. System Architecture & AI Pipeline",
      "items": [
        {
          "title": "7A · VÙNG 1: PUBLIC INTERNET & CỔNG BIÊN (:443)",
          "bullets": []
        },
        {
          "title": "7A · VÙNG 2: MẠNG KÍN VPS DOCKER & PC GPU (WIREGUARD VPN)",
          "bullets": []
        },
        {
          "title": "7A · VÙNG 3: KHO DỮ LIỆU KÍN (CYLINDER) & ĐỐI TÁC NGOÀI",
          "bullets": []
        },
        {
          "title": "App Mobile [React Native / Expo TS]",
          "bullets": [
            "• Thu âm nền 90p (Foreground Service, .m4a ~15MB).",
            "• Đệm SQLite Offline khi rớt 4G; chạm chữ tua loa."
          ]
        },
        {
          "title": "Web SPA Xem Link Share [GĐ 2]",
          "bullets": [
            "• Bạn cùng lớp mở trên trình duyệt không cần login.",
            "• Chỉ nhận JSON 4 Tab (Zero Raw Audio)."
          ]
        },
        {
          "title": "🧱 TƯỜNG LỬA VPS (MỞ :443)",
          "bullets": []
        },
        {
          "title": "Nginx Reverse Proxy [Nginx 1.27 · :443]",
          "bullets": [
            "• Giải mã TLS/SSL (Let's Encrypt) tại cửa biên.",
            "• Rate Limit chống spam & chặn upload >100MB (413).",
            "• Chuyển tiếp vào FastAPI nội bộ (:8000)."
          ]
        },
        {
          "title": "FastAPI Backend + Cron VPS [Python · :8000]",
          "bullets": [
            "• Modular Monolith 4 module: auth · subjects · recordings · system.",
            "• Xác thực Argon2id/JWT, nhận upload trả HTTP 202 (<1s), ký Presigned URL.",
            "• ghiam_scheduler (24/7 trên VPS): quét 5p cứu kẹt >15p, dọn rác >30d."
          ]
        },
        {
          "title": "Redis Queue & Cache [Redis 7 AOF · :6379]",
          "bullets": [
            "• Hàng đợi phiếu việc AI (LPUSH / BRPOP) + Lưu Refresh Token TTL & Checkpoint 24h."
          ]
        },
        {
          "title": "PC GPU Worker [Python 3.12 · RTX 8GB · Đặt tại nhà]",
          "bullets": [
            "• Nối 1 chiều lên VPS qua hầm WireGuard VPN (xuyên CGNAT, 0 mở port nhà).",
            "• Chủ động kéo việc BRPOP → chạy dây chuyền 4 Trạm AI (xem mục 7B bên dưới)."
          ]
        },
        {
          "title": "MinIO Storage [S3 · :9000]",
          "bullets": [
            "• Bucket kín ghiam-audio (.m4a, PDF).",
            "• Cấp Presigned GET URL 60p (Range 206)."
          ]
        },
        {
          "title": "PostgreSQL 16 [:5432]",
          "bullets": [
            "• 6 Cụm · 19 Bảng · 8 ENUM.",
            "• Khóa ACID Transaction toàn vẹn."
          ]
        },
        {
          "title": "Qdrant Vector [:6333 · GĐ 3]",
          "bullets": [
            "• Kho tọa độ Cosine thi thử RAG."
          ]
        },
        {
          "title": "Dịch Vụ Đối Tác Ngoài (HTTPS TLS 1.3)",
          "bullets": [
            "• Firebase FCM [MVP]: Đánh thức điện thoại khi AI xong.",
            "• LLM Main API [MVP]: Chạy Prompt V5 sinh JSON 4 Tab.",
            "• MoMo / VNPay [GĐ 4]: Thanh toán QR & IPN Webhook HMAC."
          ]
        },
        {
          "title": "7B · AI PIPELINE (ZOOM-IN MÁY GPU 8GB VRAM): BIẾN ĐỔI DỮ LIỆU QUA 4 TRẠM (INPUT → MODEL [GIỚI HẠN] → OUTPUT → CHECKPOINT)",
          "bullets": []
        },
        {
          "title": "Đầu vào (Input)",
          "bullets": [
            "• File .m4a (12–16MB).",
            "• Giới hạn: ≤ 100MB.",
            "• Tải về /tmp (xóa ở finally)."
          ]
        },
        {
          "title": "Trạm 1: Silero VAD",
          "bullets": [
            "• Chạy CPU (~5MB RAM).",
            "• Cắt lặng >500ms, cụm ≤20s.",
            "• Ra: Audio sạch + Offset Map."
          ]
        },
        {
          "title": "Trạm 2: PhoWhisper int8",
          "bullets": [
            "• Subprocess riêng (~2GB VRAM) → xong thoát trả 0GB!",
            "• Ra: Raw Transcript Việt–Anh + mili-giây."
          ]
        },
        {
          "title": "Trạm 3: Qwen2.5-7B 4-bit",
          "bullets": [
            "• ~5.7GB VRAM · temp=0.1 + từ điển môn.",
            "• Ra: Clean Transcript + Cờ Mức B/C.",
            "• Lưu Checkpoint Redis 24h!"
          ]
        },
        {
          "title": "Trạm 4: LLM Main (Prompt V5)",
          "bullets": [
            "• Giới hạn: Chia khúc ≤15p chống tràn token.",
            "• Ép khuôn Pydantic JSON.",
            "• Ra: Tóm tắt · Chi tiết · Mindmap · Quiz."
          ]
        },
        {
          "title": "Đầu ra (Output)",
          "bullets": [
            "• 1 ACID Tx ghi 4 bảng SQL.",
            "• [GĐ 3] Embedding → Qdrant."
          ]
        },
        {
          "title": "🛡️ CƠ CHẾ CHỊU LỖI PIPELINE: Lỗi bất kỳ trạm nào → ROLLBACK + ghi mã [TRẠM_X] vào recordings.error_message + xóa sạch /tmp trong finally. Nhờ Checkpoint Redis 24h sau Trạm 3, nếu Trạm 4 lỗi mạng/JSON thì bấm [↻ Thử lại] chỉ chạy lại Trạm 4 (~15 giây, không cày lại GPU 5 phút)!",
          "bullets": []
        },
        {
          "title": "HẠ TẦNG TRIỂN KHAI THỰC TẾ 2 MÁY (TASK 01, TASK 08 & TASK 12 — 0 ĐỒNG THUÊ CLOUD GPU)",
          "bullets": []
        },
        {
          "title": "1. Cloud VPS 24/7 (Ubuntu · Docker Bridge Kín) [Task 01, 12]",
          "bullets": [
            "• Mở duy nhất cổng HTTPS :443 (Nginx); khóa kín nội bộ :8000, :5432, :6379, :9000.",
            "• Multi-stage Dockerfile (user thường, không chạy root) + healthcheck."
          ]
        },
        {
          "title": "2. 3 Ổ Đĩa Bền (Named Volume) & Cron Cứu Hộ [Task 01, 08]",
          "bullets": [
            "• Tách 3 ổ đĩa khỏi vòng đời container: pg_data · redis_data (AOF) · minio_data.",
            "• ghiam_scheduler trên VPS: quét 5p cứu kẹt >15p · xóa audio Free >30d · backup pg_dump 2h sáng."
          ]
        },
        {
          "title": "3. Đường Hầm WireGuard VPN 1 Chiều — PC GPU Nhà [Task 05–06, 12]",
          "bullets": [
            "• PC RTX 8GB ở nhà chủ động nối UDP :51820 lên VPS → xuyên CGNAT, 0 mở port modem nhà.",
            "• Qua VPN kéo việc Redis, tải audio MinIO và ghi ACID vào Postgres an toàn."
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
