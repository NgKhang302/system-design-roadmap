// ============================================================================
// ĐÁP ÁN MẪU TRỌNG TÂM CHO 60 TIÊU CHÍ "KIẾN THỨC CẦN ĐẠT" (12 TAB × 5 CÂU · v31)
// Văn phong: Ngắn gọn, đi thẳng trọng tâm, đủ ý chính, dễ hiểu để tự dò khi ôn & thuyết trình!
// ============================================================================

window.MASTERY_ANSWERS = {
  // ===== TAB 01 · USER STORY MAP =====
  p06_story: [
    "• **Trục ngang (Trái → Phải):** Hành trình sinh viên theo thời gian qua 4 cột (*Đầu kỳ → Trong lớp → Sau lớp → Cuối kỳ*).\n• **Trục dọc (Trên → Dưới):** Độ ưu tiên giảm dần, cắt bằng **đường đỏ `Release Cut`** — mọi thứ TRÊN vạch đỏ là MVP sống còn, DƯỚI vạch đỏ đẩy sang GĐ 2–5 để chống phình phạm vi (`Scope Creep`).",
    "• **3 mảnh MVP trên vạch đỏ:** ① Đăng nhập JWT & tạo Môn học + Từ điển · ② Thu âm nền 90p + lưu nháp SQLite khi mất 4G · ③ AI sinh 4 Tab học tập + chạm chữ tua loa.\n• **Sao đẩy GĐ 2–5 xuống dưới?** Vì chưa chứng minh được lõi *'thu âm → ra 4 Tab chuẩn'* chạy ngon mà đã làm Slide/RAG/MoMo/iOS thì 1 người code không kịp và dễ gãy giữa chừng.",
    "• **Rủi ro số 1:** Android tự tắt app chạy nền (`Doze Mode`) và giảng đường hay mất sóng 4G.\n• **Tại sao nguy hiểm nhất?** AI lỗi hay server chậm vẫn bấm **Thử lại** được vì file còn nguyên; nhưng nếu app thu âm bị tắt ngầm hoặc rớt mạng mất file thì **mất trắng cả buổi giảng 90 phút vĩnh viễn**!",
    "• **`MVP`:** Bản tối giản nhất đi trọn 1 vòng chạy thật.\n• **`SLA ≤ 10p`:** Cam kết 90p bài giảng xử lý xong dưới 10 phút.\n• **`Bookmark`:** Đánh dấu mốc giây quan trọng lúc đang nghe giảng.\n• **`Expo (TypeScript)`:** Bộ khung làm app di động bằng TS có kiểm lỗi chặt.\n• **`RAG/Qdrant`:** Tìm đoạn học sát ý nhất trong 15 buổi để ra đề thi (GĐ 3).\n• **`Spaced Repetition`:** Nhắc ôn lại câu hay làm sai đúng lúc sắp quên.",
    "• **Tab 01 là đầu vào bắt buộc cho Tab 02:** Chốt rõ MVP chỉ làm gì & mức tải bao nhiêu → sang Tab 02 mới chọn đúng **9 khối hạ tầng vừa khít** (không thừa rác, không thiếu kho lưu trữ)."
  ],

  // ===== TAB 02 · ARCHITECTURE (9 KHỐI & 4 TRỤC) =====
  p01_arch: [
    "• **Vùng 1 (Biên · 3 khối):** ① App Mobile (Expo + SQLite) · ② Web Share (GĐ 2) · ③ Nginx (`HTTPS :443` + Rate Limit + Max Upload 100MB).\n• **Vùng 2 (Xử lý · 3 khối):** ④ FastAPI Backend + Cron 5p · ⑤ Redis Queue (`AOF`) · ⑥ PC GPU Worker 8GB VRAM (qua WireGuard VPN).\n• **Vùng 3 (Kho & Ngoài · 3 khối):** ⑦ MinIO (chứa file `.m4a`/PDF) · ⑧ PostgreSQL 16 (6 Cụm · 19 bảng) · ⑨ Đối tác & Mở rộng (FCM, LLM API Trạm 4, Qdrant GĐ 3, MoMo/VNPay GĐ 4).",
    "• **Mạch `A1 → A10`:** App gửi file qua `HTTPS :443` tới Nginx (`A1`; còn `A2` là Web Share) → Nginx đẩy vào FastAPI (`A3`) → FastAPI cất file vào MinIO (`A4`) + ghi phiếu vào Postgres (`A5`) + `LPUSH` vào Redis & trả ngay **`HTTP 202 < 1s`** (`A6`) → GPU kéo `BRPOP` (`A7`), tải file từ MinIO (`A8`), chạy 4 Trạm AI → ghi 1 ACID Transaction 4 bảng vào Postgres (`A9`) → gọi LLM API / bắn chuông FCM (`A10`).\n• **Sao trả `202 < 1s`?** Vì AI chạy 6–8 phút; nếu bắt App đứng chờ sẽ dính lỗi treo mạng `504 Timeout`.",
    "• **4 Trục:** ① `Modular Monolith` (1 Backend chia 4 ngăn) · ② `Layered 3 tầng` (`router → service → repo`) · ③ `Event-Driven nhẹ` (Redis Queue) · ④ `Lai 2 máy` (VPS 24/7 + PC GPU nhà).\n• **Sao không tách Microservices?** 1 người làm Microservices sẽ tốn công quản lý nhiều server/mạng/giao dịch phân tán (`Saga`), chậm ra MVP; chỉ tách riêng `GPU Worker` vì khác phần cứng GPU.",
    "• **Tách 3 kho đúng việc:** `Postgres` giữ chữ/số có quan hệ `ACID`; `MinIO` giữ file `.m4a` nặng hàng chục MB; `Redis` chạy RAM ~1ms cho hàng đợi & Refresh Token.\n• **Sao Cron cứu hộ đặt trên VPS?** Vì nếu PC GPU bị cúp điện thì Cron đặt trên PC GPU cũng chết theo — đặt trên VPS 24/7 mới cứu được PC GPU!",
    "• **`Uvicorn :8000`:** Máy chủ chạy FastAPI bất đồng bộ.\n• **`asyncpg`:** Driver nối Postgres siêu nhanh không chặn luồng.\n• **`GET /api/v1/health`:** Cổng kiểm tra DB/Redis/MinIO còn sống.\n• **`AOF`:** Ghi nhật ký Redis ra đĩa chống mất hàng đợi khi restart.\n• **`Presigned URL + HTTP Range`:** Vé tải tạm đi thẳng MinIO + tải đúng đoạn byte muốn tua.\n• **`FIFO vs Priority`:** GĐ 1 ai nộp trước làm trước; GĐ 4 thêm hàng ưu tiên VIP rút trước."
  ],

  // ===== TAB 03 · DB TOÀN CẢNH 6 CỤM =====
  p02_db_5c: [
    "• **PK / FK:** Khóa chính định danh 1 dòng (`uuid`), Khóa ngoại trỏ về bảng Cha khóa toàn vẹn.\n• **Quan hệ:** `1-1` (FK + `UNIQUE`), `1-N` (Bảng N giữ FK), `N-N` (tách bảng trung gian).\n• **1NF–3NF:** Mỗi ô 1 giá trị, không lặp dữ liệu thừa, không phụ thuộc bắc cầu.\n• **Luật xóa:** `CASCADE` (xóa theo), `SET NULL` (giữ dòng, xóa liên kết), `RESTRICT` (cấm xóa) + **Xóa mềm** (`deactivated_at`).\n• **Tư duy 3 bước:** Tìm thực thể → Vẽ quan hệ → Chuẩn hóa 3NF & chốt luật xóa.",
    "• **6 Cụm nghiệp vụ (19 bảng):** ① **Định danh** (`users`, `user_devices`) · ② **Môn học & Từ điển** (`subjects`, `subject_keywords`) · ③ **Lõi AI** (`recordings`, `transcript_lines`, `ai_outputs`, `recording_questions`, `flagged_segments`, `transcript_reports`) · ④ **Slide PDF** (`slides`, `slide_pages`) · ⑤ **VIP & Tiền** (`orders`, `subscriptions`, `subscription_members`) · ⑥ **Thi thử RAG & Ôn tập** (`exams`, `exam_questions`, `exam_results`, `question_responses`).",
    "• **Tách `ai_outputs` (`1-1`) khỏi `recordings`:** Khi mở danh sách 50 buổi học, chỉ cần đọc bảng `recordings` gọn nhẹ — không phải kéo theo hàng chục KB `detail_text` & `mindmap_json` gây chậm!\n• **Tách `subscription_members` (`N-N`):** Vì 1 Gói Nhóm 399k có nhiều sinh viên dùng chung, cần bảng trung gian có khóa chính kép `(subscription_id, user_id)`.",
    "• **`CASCADE` (Cụm 1–3):** Dữ liệu cá nhân của bài học — xóa môn/bài thì dọn sạch các câu chữ con đi kèm cho đỡ rác.\n• **`SET NULL` (`slide_pages`, `exam_questions`):** ① `slide_pages.matched_segment_id` dùng `SET NULL` khi xóa/chạy lại `transcript_lines` để giữ nguyên trang slide (còn xóa `recordings` vẫn `CASCADE` qua `slides` → `slide_pages`) · ② `exam_questions.source_recording_id` dùng `SET NULL` khi xóa `recordings` để đề thi thử đã tạo vẫn giữ nguyên câu hỏi.\n• **`RESTRICT` + Xóa mềm (Cụm 5):** Khóa cứng hóa đơn `orders` & `subscriptions` để không bao giờ xóa mất chứng từ kế toán!",
    "• **3 ký hiệu DBML:** `>` là quan hệ **Nhiều–1** (`con.fk > cha.id`), `-` là **1–1** (`con.fk - cha.id`), `>?` là **Nhiều–1 cho phép `NULL`** (bảng con có thể không gắn cha). Dán vào `dbdiagram.io` chạy 0 Warning!"
  ],

  // ===== TAB 04 · 10 BẢNG MVP & INDEX =====
  p02a_db_mvp: [
    "• **8 kiểu dữ liệu:** `uuid` (ID ngẫu nhiên chống đoán) · `varchar` (chuỗi ngắn) vs `text` (văn bản dài) · `int` (số nguyên) · `decimal(10,3)` (chính xác từng mili-giây, không sai số như `float`) · `boolean` (đúng/sai) · `jsonb` (JSON nhị phân lưu Mindmap/đáp án) · `timestamptz` (giờ có múi giờ) · `ENUM` (khóa tập giá trị cứng).\n• **5 ký hiệu:** `PK` khóa chính · `FK` khóa ngoại · `UQ` duy nhất · `NN` cấm rỗng · `DEFAULT` giá trị mặc định.",
    "• **Cụm 1 (`auth/`):** `users` (tài khoản) `1-N` `user_devices` (mã FCM).\n• **Cụm 2 (`subjects/`):** `subjects` (môn học) `1-N` `subject_keywords` (từ chuyên ngành).\n• **Cụm 3 (`recordings/`):** `recordings` `1-1` `ai_outputs`, và `1-N` sang `transcript_lines`, `recording_questions`, `flagged_segments`; thêm `transcript_reports` nối `transcript_lines` + `users`.",
    "• `recording_number`: số thứ tự Buổi 1, 2, 3 trong môn · `recorded_at`: giờ thu thực tế ≠ `created_at`: giờ tạo phiếu ≠ `updated_at`: mốc đổi trạng thái cho Cron cứu kẹt `>15p` · `audio_url`: đường dẫn file trên MinIO · `status`: 1 trong 5 trạng thái ENUM · `client_uuid`: mã chống nộp đúp Offline · `error_message`: lý do lỗi nếu `failed` · `share_token`: mã chia sẻ Web Share (GĐ 2).",
    "• **FK Index:** PostgreSQL chỉ tự đánh Index cho `PK`/`UQ`, **KHÔNG tự đánh cho `FK`** — thiếu Index trên FK sẽ gây quét toàn bảng (`Seq Scan`).\n• **3 UNIQUE kép:** `(subject_id, term)` chống trùng từ khóa môn · `(subject_id, recording_number)` chống trùng số buổi · `(recording_id, order_index)` chống trùng thứ tự dòng chữ khi chạy lại AI.",
    "• Đọc câu lệnh `CREATE TABLE` theo đúng 4 lớp: ① Tên cột & kiểu dữ liệu → ② Ràng buộc (`NOT NULL`, `UNIQUE`, `DEFAULT`) → ③ Khóa ngoại (`REFERENCES ... ON DELETE ...`) → ④ Các dòng `CREATE INDEX` ở cuối."
  ],

  // ===== TAB 05 · 9 BẢNG MỞ RỘNG & 8 ENUM =====
  p02b_db_ext: [
    "• **Cụm 4 (`slides` `1-N` `slide_pages`):** `slides` lưu file PDF đính kèm buổi học; `slide_pages` tách từng trang PDF rồi gắn cột `matched_segment_id` trỏ tới câu thầy đang giảng trang đó.\n• **Sao dùng `SET NULL`?** Để nếu dòng transcript gốc bị xóa hoặc bóc băng lại thì trang slide vẫn còn nguyên, không bị xóa lây!",
    "• **Mạch Cụm 6:** `exams` (đợt thi môn) → `exam_questions` (ngân hàng câu hỏi RAG) → `exam_results` (điểm & `weak_chapters_json` chỉ chương yếu) → `question_responses` (lịch sử trả lời & hẹn ngày `next_review_at`).\n• **Index kép `(user_id, next_review_at)`:** Giúp Cron 8:00 AM tìm đúng câu tới hạn ôn của từng sinh viên trong ~1ms!",
    "• **Sao tách 3 bảng Cụm 5 thay vì 1 cột `is_vip`?** Vì cần lưu lịch sử hóa đơn (`orders`), theo dõi hạn gói & gia hạn (`subscriptions`) và hỗ trợ Gói Nhóm nhiều thành viên (`subscription_members`).\n• **Khóa an toàn tiền:** `decimal(12,0)` không sai số đồng VNĐ · `transaction_id UQ` chống xử lý đúp mã giao dịch · `order_id UQ` (1 hóa đơn = đúng 1 gói) · khóa chính kép `(subscription_id, user_id)` chống mời trùng 1 người vào nhóm 2 lần.",
    "• **3 ENUM chạy ngay MVP:** `recording_status` (5 trạng thái bài) · `question_type` (`mcq/essay`) · `content_type` (`giang_bai/hop_nhom/hoi_dap/hon_hop`).\n• **5 ENUM dùng GĐ 3–4:** `question_source` (nguồn câu hỏi bài lẻ/đề thi) · `plan_type` (tháng/kỳ/năm/nhóm) · `subscription_status` (`active/canceled`) · `order_status` (`pending/paid/failed`) · `payment_gateway` (`momo/vnpay`).",
    "• Tổng kết: Toàn bộ hệ thống gói gọn trong **6 Cụm · 19 Bảng · 8 ENUM** — trong đó **10 bảng Cụm 1–3 chạy ngay MVP**, còn **9 bảng Cụm 4–6** đã khóa sẵn thiết kế cho GĐ 2–4 để sau mở ra không phải đập DB cũ."
  ],

  // ===== TAB 06 · SEQUENCE UPLOAD 202 & TUA LOA =====
  p03a_seq_up: [
    "• **Bước 1–5 (Nhận bài):** App gửi `POST /api/v1/recordings/upload` → FastAPI kiểm JWT + chủ môn → cất MinIO + lưu Postgres (`uploading`) → `LPUSH` Redis → đổi `status='queued'` → trả `HTTP 202 < 1s`.\n• **Bước 6–9 (AI chạy nền):** GPU kéo `BRPOP` → đổi `processing` → chạy 4 Trạm AI → `COMMIT` 4 bảng (`done`) → bắn Push FCM.\n• **Bước 10–12 (Xem & Tua):** App xin mở bài → FastAPI ký Presigned URL 60p → App tải thẳng MinIO bằng `HTTP Range 206`.",
    "• **Pha Đồng Bộ (`Bước 1–5`, `< 1s`):** Chạy ngay lúc sinh viên bấm gửi, trả liền `HTTP 202 Accepted` để App không bị đơ.\n• **Pha Bất Đồng Bộ (`Bước 6–9`, 6–8 phút):** Chạy ngầm tách rời hoàn toàn trên PC GPU qua hàng đợi Redis — sinh viên khóa máy đi làm việc khác thoải mái.",
    "• **PUT MinIO & INSERT DB trước → LPUSH sau:** Nếu đẩy Redis trước, Worker kéo chạy ngay khi file chưa kịp lên MinIO hoặc chưa có dòng DB sẽ báo lỗi 'Không tìm thấy' (`Race Condition`)!\n• **COMMIT DB trước → Push FCM sau:** Đảm bảo lúc điện thoại rung chuông sinh viên bấm vào là đã có đủ 4 Tab trong DB rồi!",
    "• **Nhánh `8a/9a` (Thành công):** Lưu sạch 4 bảng trong 1 `ACID Transaction` (`COMMIT`) → đổi `done` → bắn chuông FCM.\n• **Nhánh `8b/9b` (Lỗi):** `ROLLBACK` sạch dữ liệu dở dang → xả VRAM GPU & xóa `/tmp` → đổi trạng thái `failed` + lưu `error_message` (`8b`) → **bắn Push FCM báo lỗi** (`9b`) để sinh viên bấm nút `[Thử lại]`.",
    "• FastAPI ký 1 vé tải tạm **`Presigned URL` hạn 60 phút** (~0.1ms) trả cho App → App chạm chữ phút 70 gửi `Range: bytes=X-Y` **đi thẳng tới MinIO** (bỏ qua FastAPI) → MinIO cắt đúng ~300KB trả mã **`HTTP 206`** nên loa phát tức thì!"
  ],

  // ===== TAB 07 · STATE MACHINE & TỰ CỨU HỘ =====
  p04_state: [
    "• **5 trạng thái & luật `Single Writer`:** `uploading` (FastAPI) → `queued` (FastAPI) → `processing` (GPU Worker) → `done` (GPU Worker) hoặc `failed` (GPU Worker khi lỗi mềm / **Cron VPS** khi quá 15p). Nút `[Thử lại]` do **FastAPI** đẩy `failed → queued`.",
    "• **2 ô Local trên điện thoại:** ① **Thu âm nền 90p** dùng `Foreground Service` (hiện thông báo ghim chống Android tắt app) · ② **SQLite `pending_uploads`** khi giảng đường mất sóng 4G thì cất ngay file `.m4a` + `subject_id` + `recorded_at` + `client_uuid` vào bộ nhớ máy chờ có sóng tự đẩy bù — chỉ xóa file tạm / bản nháp SQLite (nếu có) SAU KHI nhận `HTTP 202`.",
    "• **Lỗi mềm:** Exception trong Python (`try/except` bắt được → Worker tự ghi `failed`).\n• **Lỗi cứng:** PC GPU cúp điện, treo driver, `kill -9` (code chết ngay lập tức không chạy nổi `except`!).\n• **Sao Cron đặt trên VPS 24/7?** Vì máy GPU chết thì Cron trên VPS vẫn sống để quét cứu bài kẹt!",
    "• **Sao tính `> 15 phút` theo `updated_at` (không phải `created_at`)?** Vì 1 bài có thể nằm chờ trong hàng đợi (`queued`) mất 20 phút rồi mới bắt đầu chạy (`processing`) — mốc `updated_at` đo đúng lúc bắt đầu `processing`! Kết hợp **Index kép `(status, updated_at)`** giúp quét ~1ms.",
    "• **Không cần upload lại audio:** File `.m4a` đã nằm an toàn trong MinIO từ đầu — nút `[Thử lại]` chỉ đẩy lại phiếu ID vào Redis.\n• **Khóa `WHERE status = 'failed'`:** Chống người dùng bấm liên tục 5 lần sinh ra 5 job AI chạy đúp!"
  ],

  // ===== TAB 08 · AUTH JWT & THANH TOÁN HMAC =====
  p03b_seq_auth: [
    "• **`Encoding (Base64)`:** Đổi định dạng dễ truyền — **ai cũng giải đọc được** (Payload JWT).\n• **`Encryption (HTTPS/TLS)`:** Mã hóa 2 chiều có chìa khóa để bảo vệ đường truyền.\n• **`Hashing (Argon2id)`:** Băm 1 chiều **không dịch ngược được**; chọn `Argon2id` thay MD5/SHA-256 vì tốn RAM/CPU cao chống hacker dò brute-force bằng GPU.",
    "• **Phần A (Đăng nhập MVP):** Chuẩn hóa `email.lower().strip()` → kiểm `deactivated_at IS NULL` & mật khẩu `Argon2id` → cấp `Access JWT (15–30p)` + `Refresh Token` lưu Redis (TTL, xóa là đăng xuất ngay) → App cất vào **`SecureStore`** → đăng ký FCM token bằng **`ON CONFLICT (push_token) DO UPDATE`** để không lỗi trùng máy.",
    "• **Phần B (Tạo đơn GĐ 4):** Giá **149.000đ** bắt buộc tra từ bảng giá trên **Server** (tuyệt đối không tin giá App gửi lên kẻo bị sửa thành 1.000đ!), tạo hóa đơn `pending` rồi trả **Deeplink** nhảy sang app MoMo/VNPay thanh toán.",
    "• **Bộ đôi bảo vệ Webhook:** ① Kiểm chữ ký **`HMAC-SHA256`** bằng khóa bí mật (sai chữ ký chặn **`400 Bad Request`**, chống giả mạo chuyển khoản) · ② Chạy `UPDATE orders SET status='paid', transaction_id=... WHERE id=$1 AND status='pending'` + tạo `subscriptions` & `subscription_members` trong **`ACID Transaction`** (`Row Lock`) để lỡ MoMo bắn Webhook 2 lần vẫn chỉ mở đúng 1 gói VIP!",
    "• **Ranh giới triển khai:** **Phần A (Auth JWT + `/devices`)** code ngay ở **Task 02 MVP**; **Phần B (MoMo/VNPay + Webhook HMAC)** giữ nguyên bản thiết kế khóa sẵn để mở ở **GĐ 4**."
  ],

  // ===== TAB 09 · FLOWCHART OFFLINE 4G & CHỐNG IDOR =====
  p07_flow: [
    "• **Luồng A (Offline 4G):** Dừng ghi âm → nén `.m4a` (~15MB) + chốt `recorded_at` & `client_uuid` → Hình thoi 1 `[Có Wi-Fi/4G?]` (**Không:** cất ngay vào SQLite `pending_uploads` chờ có sóng tự đẩy · **Có:** gửi ngay `POST /api/v1/recordings/upload`) → Hình thoi 2 `[Nhận HTTP 202?]` → **CHỈ KHI ĐÚNG `202` mới xóa file tạm / bản nháp SQLite (nếu có)**, còn lỗi mạng/5xx giữ nguyên chờ gửi bù!",
    "• **`Exponential Backoff (10s → 30s → 2p)`:** Giãn thời gian thử lại tăng dần thay vì spam mỗi 1 giây để chống hao pin và tránh hàng trăm điện thoại đập vào VPS cùng lúc (`Retry Storm`).\n• **`client_uuid` (`Idempotency Key`):** Nếu rớt mạng đúng lúc Server vừa nhận xong, gửi lại lần 2 Server thấy trùng `client_uuid` sẽ không tạo 2 bài giống nhau!",
    "• **`IDOR`:** Lỗi kẻ xấu đã đăng nhập hợp lệ nhưng đổi ID trên URL (`/recordings/99`) để xem trộm bài người khác.\n• **Cách chặn:** Mọi truy vấn ở Backend bắt buộc kẹp **`AND subjects.user_id = current_user.id`** lấy từ thẻ JWT (tuyệt đối không tin `user_id` client gửi lên!).",
    "• **`401 Unauthorized`:** Chưa đăng nhập / thẻ JWT sai hoặc hết hạn.\n• **`403 Forbidden`:** Đã đăng nhập nhưng **không phải chủ sở hữu** (bị chặn IDOR!).\n• **`404 Not Found`:** ID bài học hoặc `share_token` không tồn tại.",
    "• **Zero Raw Audio:** Khi mở link công khai `Web Share` (`/share/{token}` · GĐ 2, không cần JWT), câu SQL trên Server **chỉ `SELECT ai_outputs` & `recording_questions`** — **cắt sạch 100% cả `audio_url` (không ký Presigned URL) lẫn `transcript_lines` (lời giảng thô)** ngay tại Server để dù bật F12 soi mạng cũng không lấy trộm được giọng thầy; kết hợp Nginx Rate Limit chống dò `share_token`!"
  ],

  // ===== TAB 10 · DATA FLOW 4 TRẠM AI & 8GB VRAM =====
  p05_dflow: [
    "• **5 Bước dây chuyền:** File `.m4a` (~15MB) → **Trạm 1** `Silero VAD` (cắt im lặng + Offset Map) → **Trạm 2** `PhoWhisper CT2 int8` (bóc chữ kèm mili-giây) → **Trạm 3** `Qwen2.5-7B 4-bit` (dọn từ đệm, thêm dấu câu & sửa thuật ngữ theo từ điển môn) → **Trạm 4** LLM Chính (`Prompt V5` sinh 4 Tab) → **Bước 5** KCS `Pydantic` + `ACID COMMIT` 4 bảng DB.",
    "• **Sao phải tách Trạm 2 sang `subprocess` dù `2.0 + 5.7 = 7.7 < 8GB`?** Vì PyTorch/CUDA hay giữ lại bộ nhớ cache trên GPU dù gọi `del`/`gc.collect()`, cộng thêm bộ nhớ hệ điều hành ~0.8GB sẽ vượt 8GB gây **`CUDA OOM` crash**! Chạy Trạm 2 bằng `subprocess` tắt xong OS thu hồi sạch về **`0GB`**, đảm bảo Trạm 3 (`5.7GB`) chạy êm ru.",
    "• **`VAD > 500ms`:** Cắt khoảng lặng dài hơn nửa giây · **cụm ≤ 20s:** tránh Whisper bị ảo giác lặp chữ · **`Offset Map`:** cộng bù giây đã cắt để tua loa không bị lệch · **`initial_prompt`:** mớm từ vựng chuyên ngành môn · **`temp=0.1` & sửa theo ID dòng:** ép Qwen chỉ sửa lỗi nghe nhầm, cấm bịa ý · **khúc ≤ 15p:** chia nhỏ gửi Trạm 4 để không bị mờ chi tiết bài dài.",
    "• **3 mức lỗi nghe (`prompt_v5.txt`):** **Mức A** (rõ 1 nghĩa) → AI tự sửa thẳng không flag · **Mức B** (không chắc nhưng đoán được 1 phương án hợp lý nhất) → vẫn viết vào tóm tắt NHƯNG bắt buộc gắn cờ `flagged_segments` · **Mức C** (vô nghĩa hoàn toàn) → **cấm đoán bừa đưa vào tóm tắt**, chỉ ghi vào `flagged_segments` để sinh viên tự nghe lại.\n• **Chống `Prompt Injection`:** Khóa chặt Quy tắc An toàn #1 trong System Prompt coi phần `Transcript` luôn là dữ liệu thô, tuyệt đối không làm theo mọi câu ra lệnh ẩn trong lời nói.",
    "• **`Pydantic Schema Validator` (Bước 5):** Chốt kiểm khuôn JSON đầu ra của LLM (đủ 4 Tab, đúng kiểu số/mốc giờ) trước khi cho chạm vào DB.\n• **Khối `finally`:** Đảm bảo dù AI chạy thành công hay văng lỗi giữa chừng thì file âm thanh tạm trong `/tmp` luôn bị xóa sạch, không bao giờ làm đầy ổ SSD!"
  ],

  // ===== TAB 11 · DEPLOYMENT 2 MÁY & WIREGUARD VPN =====
  p08_deploy: [
    "• **3 Vùng vật lý:** **Zone 1** Internet (`:443`) · **Zone 2** Cloud VPS 24/7 chạy Docker kín (`Nginx`, `FastAPI`, `Scheduler`, `Postgres`, `Redis`, `MinIO`) · **Zone 3** PC GPU ở nhà.\n• **Nhà cúp điện App vẫn sống 24/7:** Vì toàn bộ Web/API/DB/Đăng nhập/Xem bài cũ nằm trên VPS 24/7 — bài mới nộp cứ nằm yên trong Redis Queue, có điện lại PC GPU tự kéo xử lý tiếp!",
    "• **6 container MVP trên VPS:** `nginx (:80/443)`, `ghiam_backend (:8000)`, `ghiam_scheduler`, `ghiam_postgres (:5432)`, `ghiam_redis (:6379)`, `ghiam_minio (:9000)`.\n• **Sao 5 container sau CẤM mở Internet?** Để thu hẹp mặt tấn công về đúng **1 cửa gác `Nginx :443`** có HTTPS + Rate Limit — hacker không thể quét trực tiếp DB hay Redis!",
    "• **Named Volume (`pg_data`, `redis_data`, `minio_data`):** Tách dữ liệu ra ổ cứng thật của VPS để xóa/nâng cấp Container không mất dữ liệu.\n• **Redis AOF (`--appendonly yes`):** Chống bay mất hàng đợi AI khi khởi động lại.\n• **`pg_dump` 2AM:** Tự động sao lưu toàn bộ Database mỗi đêm lúc 2h sáng.",
    "• **WireGuard VPN (`UDP :51820`):** Mạng gia đình bị nhà mạng chặn `CGNAT` nên VPS không gọi thẳng về nhà được — thay vào đó **PC GPU ở nhà chủ động mở đường hầm mã hóa gọi 1 chiều lên VPS**, vừa vượt CGNAT vừa KHÔNG cần mở port modem nhà!",
    "• **`TLS 1.3` + `Let's Encrypt`:** Mã hóa HTTPS chuẩn mới nhất, chứng chỉ miễn phí tự gia hạn · **`Uvicorn 2–4 workers`:** Chạy nhiều tiến trình FastAPI tận dụng đa nhân CPU · **`Alembic`:** Quản lý nâng cấp cấu trúc bảng DB an toàn · **`chainguard/minio`:** Bản container MinIO siêu nhẹ ít lỗ hổng · **`qdrant :6333` [GĐ 3]:** Kho Vector DB cho tính năng Thi thử RAG."
  ],

  // ===== TAB 12 · MASTER MAP 12 TASK =====
  p00_master: [
    "• **Thuyết trình gọn 4 Tầng từ trên xuống (khớp đúng Tab 12):** **Tầng 1 (Nghiệp vụ & Luật bảo vệ):** BRD/PRD + Story Map khóa MVP (Tab 01) + Flowchart Offline & IDOR (Tab 09) → **Tầng 2 (Kiến trúc & Luồng động):** 9 Khối 4 Trục (Tab 02) + Upload `202` (Tab 06) + Auth/Webhook (Tab 08) + State 5 bước (Tab 07) + 4 Trạm AI 8GB (Tab 10) → **Tầng 3 (Dữ liệu & Hạ tầng):** 6 Cụm 19 Bảng (Tab 03–05) + VPS/VPN (Tab 11) → **Tầng 4 (Thực thi):** Nối thẳng sang 12 Task MVP!",
    "• **Bản đồ tra cứu tức thì:** Sửa phạm vi → `Tab 01` · Sửa khối/stack → `Tab 02` · Sửa bảng/cột/ENUM → `Tab 03–05` · Sửa luồng Upload/Tua loa → `Tab 06` · Sửa kẹt trạng thái/Cron → `Tab 07` · Sửa JWT/Tiền → `Tab 08` · Sửa Offline/IDOR → `Tab 09` · Sửa AI 8GB VRAM → `Tab 10` · Sửa Docker/Nginx/VPN → `Tab 11`.",
    "• **Quy tắc Sơ đồ sống (`Living Architecture`):** Ô **viền nét đứt** = đang ở bước thiết kế / làm sau · Ô **viền liền đậm** = đã code xong và chạy test xanh. Nhờ vậy bản vẽ luôn phản ánh đúng 100% thực tế code!",
    "• **Ánh xạ 5 Nhóm (12 Task MVP) sang thư mục thật:** `INFRA NỀN` (Task 01) → `docker-compose.yml` + `database/` + `backend/app/platform/` · `BE` (Task 02–04) → `backend/app/modules/` · `AI` (Task 05–08) → `worker/` + `system/scheduler.py` · `FE` (Task 09–11) → `mobile/src/` · `INFRA PROD` (Task 12) → `infra/` + `Dockerfile`.",
    "• Đã nắm trọn cả **17 Kiến trúc gốc** lẫn **12 Tab ứng dụng** → sẵn sàng mở `/home/khang/APP-GHI-AM` bắt tay thực hiện **Task 01** đúng chuẩn 3 Chặng trong `AGENTS.md`!"
  ]
};
