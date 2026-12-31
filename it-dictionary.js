// ============================================================================
// TỪ ĐIỂN THUẬT NGỮ IT THỰC CHIẾN (254 TỪ · v35)
// Cấu trúc 3 tầng không lặp ý: 🧠 Bản chất (plain) → ⚡ Luồng chạy (flow) → 🎯 Trong App (inApp)
// ============================================================================
window.IT_DICTIONARY = [
  {
    "key": "nginx",
    "term": "Nginx",
    "aliases": [
      "Nginx",
      "nginx:1.27-alpine"
    ],
    "cat": "Phần mềm gác cổng",
    "plain": "Phần mềm web server & Reverse Proxy mã nguồn mở viết bằng C (~10MB RAM), chạy độc lập trong 1 container riêng ngồi nghe cổng `:443`. Ruột `nginx.conf` có 3 phần: cửa nghe SSL, luật lọc (`limit_req_zone` + `100M`), bảng chuyển tiếp `proxy_pass`.",
    "inApp": "• **1. Cửa duy nhất mở ra Internet:** Nhận lưu lượng ở cổng `HTTPS :443` và tự gia hạn chứng chỉ bảo mật SSL miễn phí.\n• **2. Chặn phá hoại:** Giới hạn tốc độ bấm chống spam (`Rate Limit`) và chặn file tải lên nặng quá `100MB`.\n• **3. Dẫn vào trong:** Chuyển tiếp yêu cầu sạch tới `FastAPI` ở cổng nội bộ `:8000`.",
    "learnAt": {
      "id": "c1_2",
      "label": "Bài 1.2: Cổng Bảo Vệ Nginx & HTTPS"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 3 · Nginx)"
    },
    "flow": "Client gửi HTTPS :443 → Nginx mở khóa TLS → lọc spam (429) & cỡ file >100MB (413) → bơm HTTP nội bộ vào `FastAPI :8000` → nhận kết quả mã hóa lại HTTPS trả Client."
  },
  {
    "key": "fastapi",
    "term": "FastAPI",
    "aliases": [
      "FastAPI"
    ],
    "cat": "Khung viết code Backend (Python)",
    "plain": "Framework Backend Python bất đồng bộ (`async/await`) chạy trên `Uvicorn`, tự kiểm dữ liệu đầu vào/ra bằng `Pydantic` và tự sinh trang test API (`/docs`).",
    "inApp": "• **1. Đăng nhập & Quyền:** Kiểm mật khẩu (`Argon2`), cấp thẻ `JWT` và chặn xem trộm bài người khác (`IDOR`).\n• **2. Nhận file siêu nhanh:** Cất file vào MinIO, thả phiếu Redis rồi trả ngay `HTTP 202`.\n• **3. Trả kết quả:** Mở 4 Tab AI, cấp link nghe tạm 60p và xử lý nút `[Thử lại]` / `[Báo sai]`.",
    "learnAt": {
      "id": "c1_3",
      "label": "Bài 1.3: REST API & Giao Tiếp Backend"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 4 · Backend)"
    },
    "flow": "Nginx chuyển HTTP vào `:8000` → `router.py` kiểm định dạng Pydantic → `service.py` kiểm JWT/IDOR & chạy nghiệp vụ → `repository.py` gọi SQL/MinIO/Redis → trả JSON/HTTP 202 về Nginx."
  },
  {
    "key": "minio",
    "term": "MinIO",
    "aliases": [
      "MinIO",
      "chainguard/minio",
      "ghiam-audio"
    ],
    "cat": "Kho chứa file nặng (Object Storage)",
    "plain": "Phần mềm kho lưu file chuẩn giao thức S3 tự host trên VPS (cổng nội bộ `:9000`), chuyên chứa file nhị phân nặng (`.m4a`, PDF) tách khỏi Database.",
    "inApp": "• **1. Cất kín file ghi âm:** Lưu toàn bộ file `.m4a` (~15MB) trong thư mục kín (bucket) `'ghiam-audio'` ở cổng nội bộ `:9000`.\n• **2. Cấp link nghe tạm:** Khi đúng chính chủ mở bài, Backend ký link sống 60 phút (`Presigned URL`) để App tua loa trực tiếp.",
    "learnAt": {
      "id": "c1_5",
      "label": "Bài 1.5: Tách 3 Kho Dữ Liệu (Postgres · MinIO · Redis)"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 7 · MinIO)"
    },
    "flow": "Ghi: FastAPI đẩy `.m4a` vào bucket kín `ghiam-audio`. Đọc/Tua loa: FastAPI ký `Presigned URL` 60p → App gọi thẳng MinIO với header `Range` → MinIO trả đúng đoạn byte (`HTTP 206`)."
  },
  {
    "key": "postgresql",
    "term": "PostgreSQL (Postgres)",
    "aliases": [
      "PostgreSQL",
      "Postgres",
      "PostgreSQL 16",
      "postgres:16",
      "postgres:16-alpine"
    ],
    "cat": "Kho dữ liệu dạng bảng (SQL)",
    "plain": "Hệ quản trị CSDL quan hệ (SQL) lưu bền trên đĩa (`pg_data`), quản lý 19 bảng chia 6 cụm với khóa ngoại `FK`, `ENUM`, `B-Tree Index` và giao dịch `ACID`.",
    "inApp": "• **1. 10 bảng MVP:** Tài khoản, thiết bị nhận chuông, môn học, buổi ghi âm và 4 bảng kết quả AI.\n• **2. 9 bảng mở rộng (GĐ 2–4):** Slide PDF, đề thi thử và hóa đơn thanh toán VIP.\n• Chạy kín trong Docker ở cổng nội bộ `:5432` (gắn ổ đĩa `pg_data`).",
    "learnAt": {
      "id": "c2_1",
      "label": "Bài 2.1: Thiết Kế Bảng & Quan Hệ Database"
    },
    "tabTarget": {
      "pageId": "p02_db_5c",
      "label": "Tab 03 · DB Toàn Cảnh (6 Cụm · 19 Bảng)"
    },
    "flow": "FastAPI/GPU Worker gửi lệnh SQL tới `postgres:5432` → DB tra cây `B-Tree Index` (hoặc khóa dòng `Row Lock` khi ghi) → chốt `COMMIT` trọn gói (hoặc `ROLLBACK` sạch nếu lỗi)."
  },
  {
    "key": "redis_queue",
    "term": "Redis Queue",
    "aliases": [
      "Redis Queue"
    ],
    "cat": "Hàng đợi việc trên RAM",
    "plain": "Cơ chế dùng cấu trúc danh sách (`List`) của Redis làm hàng đợi việc trung gian giữa FastAPI trên VPS và PC GPU tại nhà.",
    "inApp": "• Nằm ở **Khối 5** trên VPS (cổng nội bộ `:6379`).\n• Tách hẳn phần nhận file (< 1 giây) khỏi phần chạy AI (6–8 phút) để sinh viên không bao giờ phải đứng chờ.",
    "learnAt": {
      "id": "c3_1",
      "label": "Bài 3.1: Hàng Đợi Việc (Queue) & Worker Nền"
    },
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence Upload 202 & AI"
    },
    "flow": "FastAPI lưu file xong gọi `LPUSH` thả phiếu JSON `{recording_id}` vào Redis → trả ngay `HTTP 202` (<1s) → PC GPU rảnh gọi `BRPOP` rút từng phiếu xử lý AI 6–8 phút."
  },
  {
    "key": "redis",
    "term": "Redis",
    "aliases": [
      "Redis",
      "Redis 7",
      "redis:7",
      "redis:7-alpine"
    ],
    "cat": "Kho nhớ siêu tốc trên RAM",
    "plain": "Kho dữ liệu `Key → Value` chạy trực tiếp trên RAM (~1ms) tại cổng nội bộ `:6379`, có bật ghi nhật ký đĩa `AOF` chống mất dữ liệu khi VPS khởi động lại.",
    "inApp": "• **1. Hàng đợi bài AI:** FastAPI nhận file xong thả phiếu vào đây (`LPUSH`); máy GPU rảnh thì rút từng phiếu (`BRPOP`) làm lần lượt.\n• **2. Giữ phiên đăng nhập:** Lưu vé đăng nhập (`Refresh Token`) có hạn giờ để bấm Đăng xuất là hủy ngay.\n• **3. Chống mất phiếu:** Bật ghi sổ dự phòng ra ổ cứng (`AOF`) trên cổng nội bộ `:6379`.",
    "learnAt": {
      "id": "c2_4",
      "label": "Bài 2.4: Tốc Độ Đọc (Index & Redis Cache)"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 5 · Redis 7)"
    },
    "flow": "Đọc/Ghi khóa: App gọi `GET/SET key + TTL` trên RAM (~1ms) hoặc `DEL` khi đăng xuất/đổi VIP. Làm Queue: FastAPI `LPUSH` phiếu → GPU Worker `BRPOP` kéo việc."
  },
  {
    "key": "react_native",
    "term": "React Native",
    "aliases": [
      "React Native",
      "React Native / Expo"
    ],
    "cat": "Công cụ làm App điện thoại",
    "plain": "Framework viết ứng dụng di động bằng JavaScript/TypeScript biên dịch ra thành phần giao diện thật của Android/iOS từ 1 bộ mã nguồn duy nhất.",
    "inApp": "• **MVP (Task 09–11):** Tập trung làm App Android chạy thu âm nền 90p, lưu tạm SQLite và mở 4 Tab tua loa.\n• **GĐ 2:** Dùng lại gần như toàn bộ code đó để xuất thêm bản iPhone (iOS).",
    "learnAt": {
      "id": "c0_1",
      "label": "Bài 0.1: Tổng Quan Client & Frontend"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 1 · App Mobile)"
    },
    "flow": "Code màn hình React/TS (`mobile/src/features/`) → gọi API gốc của điện thoại (Mic `Foreground Service`, `SQLite`, `SecureStore`, `FCM`) → gửi `HTTPS :443` lên Nginx."
  },
  {
    "key": "docker_compose",
    "term": "Docker Compose",
    "aliases": [
      "Docker Compose"
    ],
    "cat": "Công cụ chạy nhiều phần mềm cùng lúc",
    "plain": "Công cụ dùng 1 file `docker-compose.yml` để khai báo, nối mạng kín và bật/tắt đồng loạt toàn bộ các container của dự án chỉ bằng 1 câu lệnh.",
    "inApp": "• **Task 01 (trên máy bạn):** 1 lệnh bật ngay 3 kho `Postgres` + `Redis` + `MinIO`.\n• **Task 12 (lên VPS thật):** 1 lệnh bật trọn 6 hộp chạy 24/7 trong mạng nội bộ kín.",
    "learnAt": {
      "id": "c6_2",
      "label": "Bài 6.2: Docker, Volume & Tự Khởi Động Lại"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (VPS Docker Kín)"
    },
    "flow": "Chạy `docker compose up -d` → tự tạo mạng Bridge kín + 3 Volume → khởi chạy theo thứ tự `Postgres`, `Redis`, `MinIO` rồi mới tới `FastAPI`, `Scheduler`, `Nginx`."
  },
  {
    "key": "docker_volume",
    "term": "Docker Volume (Ổ lưu trữ gắn ngoài)",
    "aliases": [
      "Docker Volume",
      "Volume",
      "Named Volume",
      "pg_data",
      "redis_data",
      "minio_data"
    ],
    "cat": "Ổ đĩa lưu trữ bền vững cho Docker",
    "plain": "Thư mục ánh xạ dữ liệu từ trong Container ra ổ cứng thật của máy chủ VPS để khi xóa/nâng cấp Container dữ liệu vẫn còn nguyên.",
    "inApp": "• Gắn 3 ổ cứng rời bền vững trên VPS: `pg_data` (19 bảng DB), `redis_data` (hàng đợi AOF) và `minio_data` (toàn bộ file `.m4a`).",
    "learnAt": {
      "id": "c6_2",
      "label": "Bài 6.2: Docker, Volume & Tự Khởi Động Lại"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (VPS Docker Kín)"
    },
    "flow": "Container Postgres/Redis/MinIO ghi file → Docker chuyển thẳng xuống ổ SSD thật (`pg_data`, `redis_data`, `minio_data`) → nâng cấp container mới gắn lại Volume cũ là chạy tiếp."
  },
  {
    "key": "docker",
    "term": "Docker",
    "aliases": [
      "Docker"
    ],
    "cat": "Công nghệ đóng gói phần mềm",
    "plain": "Công nghệ đóng gói từng phần mềm kèm toàn bộ thư viện phụ thuộc vào một hộp chạy cô lập (`Container`), đảm bảo chạy giống hệt nhau trên máy Dev và Cloud VPS.",
    "inApp": "• Đóng gói gọn **6 hộp phần mềm** chạy trên cùng 1 mạng nội bộ kín của VPS.\n• Chỉ cần chạy 1 lệnh `docker compose up -d` là bật sạch cả hệ thống ở Task 01 & Task 12.",
    "learnAt": {
      "id": "c6_2",
      "label": "Bài 6.2: Docker, Volume & Tự Khởi Động Lại"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (VPS Docker Kín)"
    },
    "flow": "Viết `Dockerfile` → build thành `Image` → chạy thành `Container` tách biệt, gắn `Volume` lưu dữ liệu ra đĩa thật và nối nhau qua mạng nội bộ Docker Bridge."
  },
  {
    "key": "wireguard",
    "term": "WireGuard VPN",
    "aliases": [
      "WireGuard VPN",
      "WireGuard"
    ],
    "cat": "Đường hầm mạng mã hóa riêng",
    "plain": "Phần mềm tạo đường hầm mạng riêng ảo (VPN) mã hóa chạy ở mức nhân hệ điều hành qua cổng `UDP :51820`, biến 2 máy cách xa nhau thành như đang nối chung 1 mạng LAN nội bộ.",
    "inApp": "• PC GPU ở nhà chủ động gọi lên VPS qua cổng `UDP :51820` (vượt chặn nhà mạng CGNAT).\n• Qua đường hầm kín này, PC nhà rút việc từ Redis, tải audio từ MinIO và ghi kết quả vào Postgres an toàn tuyệt đối (Tab 11).",
    "learnAt": {
      "id": "c6_1",
      "label": "Bài 6.1: Nối 2 Máy VPS + GPU Qua WireGuard VPN"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (VPS & PC GPU VPN)"
    },
    "flow": "PC GPU ở nhà (sau CGNAT) chủ động gửi gói bắt tay `UDP :51820` lên IP tĩnh VPS → tạo đường hầm mã hóa 2 chiều → PC gọi thẳng IP nội bộ của `Redis/MinIO/Postgres` mà không cần mở port modem nhà."
  },
  {
    "key": "sqlite",
    "term": "SQLite",
    "aliases": [
      "SQLite"
    ],
    "cat": "Kho dữ liệu mini lưu ngay trong điện thoại",
    "plain": "Hệ quản trị CSDL SQL siêu nhẹ gói gọn thành đúng 1 file lưu ngay trên bộ nhớ trong của điện thoại Android, chạy không cần mạng Internet.",
    "inApp": "• Lưu bảng `pending_uploads` (đường dẫn file `.m4a`, mã môn, giờ thu gốc, các dấu Bookmark).\n• Hễ điện thoại có Wi-Fi/4G lại là tự động gửi bù lên Server (Tab 07 & Tab 09).",
    "learnAt": {
      "id": "c4_3",
      "label": "Bài 4.3: Lưu Tạm Offline (SQLite) & Đồng Bộ Khi Có Mạng"
    },
    "tabTarget": {
      "pageId": "p07_flow",
      "label": "Tab 09 · Flowchart Offline 4G & IDOR"
    },
    "flow": "Bấm Dừng ghi âm → App lưu ngay bản ghi (đường dẫn `.m4a`, `client_uuid`, mốc Bookmark) vào bảng `pending_uploads` trên SQLite → có 4G gửi lên nhận `HTTP 202` mới xóa."
  },
  {
    "key": "fcm",
    "term": "Push FCM (Firebase Cloud Messaging)",
    "aliases": [
      "Push FCM",
      "FCM",
      "Firebase FCM",
      "Firebase"
    ],
    "cat": "Dịch vụ gửi thông báo đẩy của Google",
    "plain": "Dịch vụ đẩy thông báo của Google (Firebase Cloud Messaging) giữ sẵn kênh kết nối hệ thống tới mọi điện thoại Android — kể cả khi người dùng đã tắt app khóa màn hình.",
    "inApp": "• **Khi xong bài:** GPU Worker bắn thông báo *'Buổi học đã tóm tắt xong, bấm mở 4 Tab!'*.\n• **Khi gặp lỗi:** Báo ngay để sinh viên bấm `[Thử lại]` (gửi qua mã máy lưu ở bảng `user_devices`).",
    "learnAt": {
      "id": "c1_3",
      "label": "Bài 1.3: 5 Kiểu Cập Nhật Kết Quả Về App"
    },
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence Upload 202 & AI"
    },
    "flow": "App đăng nhập gửi `push_token` lưu vào `user_devices` → AI xong trên PC GPU → Worker gọi Google FCM API kèm `push_token` → Google đánh thức điện thoại rung chuông ngay (không đi qua Nginx)."
  },
  {
    "key": "ffmpeg",
    "term": "FFmpeg",
    "aliases": [
      "FFmpeg"
    ],
    "cat": "Công cụ xử lý âm thanh & video",
    "plain": "Bộ công cụ dòng lệnh mã nguồn mở mạnh nhất thế giới chuyên giải mã, cắt ghép, chuyển đổi định dạng và nén âm thanh/video.",
    "inApp": "Nén file ghi âm 90p từ ~500MB thô xuống `.m4a` (AAC 24–32kbps) hoặc `.opus` (~15MB) và chuyển chuẩn âm thanh 16kHz cho Trạm 1–2 AI xử lý (Tab 09, Tab 10).",
    "learnAt": {
      "id": "c5_1",
      "label": "Bài 5.1: Dây Chuyền AI 4 Trạm & Quản Lý 8GB VRAM"
    },
    "flow": "Công cụ dòng lệnh xử lý âm thanh đa năng dùng để chuyển định dạng/cắt ghép audio khi cần trước khi đưa vào đường ống AI."
  },
  {
    "key": "phowhisper",
    "term": "PhoWhisper / Whisper",
    "aliases": [
      "PhoWhisper",
      "Whisper",
      "PhoWhisper CT2 int8",
      "PhoWhisper int8"
    ],
    "cat": "Mô hình AI nghe giọng nói thành chữ",
    "plain": "Mô hình AI nhận dạng giọng nói chuyên tiếng Việt (chạy qua engine `faster-whisper` nén `INT8`, chiếm ~2GB VRAM) chuyển âm thanh thành từng câu chữ kèm mốc thời gian.",
    "inApp": "• Chạy ở **Trạm 2 (`step2_asr.py`)** bản nén nhẹ `CT2 int8` (~2.0GB VRAM), được mớm sẵn danh sách từ khó của môn (`subject_keywords`) để không nghe nhầm thuật ngữ (Tab 10).",
    "learnAt": {
      "id": "c5_1",
      "label": "Bài 5.1: Dây Chuyền AI 4 Trạm & Quản Lý 8GB VRAM"
    },
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow 4 Trạm AI"
    },
    "flow": "Trạm 2 gọi `subprocess` riêng → nạp PhoWhisper (~2GB VRAM) + mớm `subject_keywords` → bóc chữ từng cụm ≤20s → cộng bù `Offset Map` → tắt hẳn subprocess xả sạch VRAM về `0GB`."
  },
  {
    "key": "qwen",
    "term": "Qwen-7B (LLM)",
    "aliases": [
      "Qwen-7B",
      "Qwen",
      "Qwen2.5-7B",
      "Qwen2.5-7B 4-bit",
      "Qwen-7B 4-bit"
    ],
    "cat": "Mô hình ngôn ngữ lớn (AI tóm tắt)",
    "plain": "Mô hình ngôn ngữ lớn `Qwen2.5-7B` nén `4-bit` (~5.7GB VRAM, vừa khít card 8GB) chạy cục bộ ở Trạm 3 để dọn từ đệm, thêm dấu câu và sửa thuật ngữ chuyên ngành.",
    "inApp": "• Chạy ở **Trạm 3 (`step3_llm_small.py`, ~5.7GB VRAM)** với `temp=0.1` (cấm tự bịa thêm ý), sửa từng dòng theo mã ID để giữ nguyên 100% giây bắt đầu/kết thúc (Tab 10).",
    "learnAt": {
      "id": "c5_1",
      "label": "Bài 5.1: Dây Chuyền AI 4 Trạm & Quản Lý 8GB VRAM"
    },
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow 4 Trạm AI"
    },
    "flow": "Sau khi Trạm 2 xả VRAM về 0GB → Trạm 3 nạp Qwen 4-bit (5.7GB, `temp=0.1`) → dọn từ đệm & sửa từ nghe nhầm theo đúng ID dòng (giữ nguyên 100% mốc giây)."
  },
  {
    "key": "pydantic",
    "term": "Pydantic",
    "aliases": [
      "Pydantic"
    ],
    "cat": "Bộ kiểm tra khuôn mẫu dữ liệu (Python)",
    "plain": "Thư viện kiểm tra cấu trúc & kiểu dữ liệu (Schema Validation) của Python, dùng cho cả đầu vào/ra API FastAPI lẫn kiểm duyệt JSON do AI trả về.",
    "inApp": "• **Ở FastAPI:** Kiểm chặt dữ liệu App gửi lên (email, tên môn...).\n• **Ở Bước 05 Trạm AI (Tab 10):** Kiểm đủ 4 phần JSON, đúng số mili-giây `decimal(10,3)` và chặn AI bịa số giây vượt quá độ dài bài giảng!",
    "learnAt": {
      "id": "c5_2",
      "label": "Bài 5.2: Ép AI Trả Đúng Khuôn JSON & Chống Lừa Prompt"
    },
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow 4 Trạm AI"
    },
    "flow": "Dữ liệu JSON vào (từ Client hoặc từ LLM Trạm 4) → Pydantic kiểm từng trường & kiểu → đúng khuôn thì đi tiếp lưu DB; sai khuôn thì báo lỗi `422` (API) hoặc ép AI chạy lại (Worker)."
  },
  {
    "key": "qdrant",
    "term": "Qdrant (Vector DB)",
    "aliases": [
      "Qdrant",
      "Qdrant Vector DB",
      "Vector DB",
      "ghiam_qdrant"
    ],
    "cat": "Kho tìm kiếm theo ý nghĩa cho AI",
    "plain": "Cơ sở dữ liệu Vector (`:6333`, dùng ở GĐ 3) lưu các đoạn bài giảng đã số hóa thành vector để tìm kiếm nhanh theo **ý nghĩa** thay vì khớp từng từ.",
    "inApp": "• Chưa bật ở MVP để tiết kiệm RAM cho VPS; mở từ **GĐ 3** ở cổng nội bộ `:6333` phục vụ tính năng **Thi thử 40–60 câu cả môn** (Tab 02 & Tab 11).",
    "learnAt": {
      "id": "c5_2",
      "label": "Bài 5.2: RAG & Tìm Kiếm Theo Ngữ Nghĩa"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (Hộp 7 · Qdrant GĐ 3)"
    },
    "flow": "GĐ 3: Cắt 10–15 buổi học thành đoạn → đổi thành Vector lưu Qdrant → khi sinh viên bấm tạo đề thi, Qdrant tìm Top 20–30 đoạn trọng tâm nhất đưa cho LLM ra đề."
  },
  {
    "key": "momo",
    "term": "MoMo / Cổng thanh toán",
    "aliases": [
      "MoMo",
      "VNPay",
      "MoMo/VNPay",
      "VietQR"
    ],
    "cat": "Cổng thanh toán điện tử",
    "plain": "Cổng thanh toán trung gian (MoMo / VNPay — GĐ 4) xử lý chuyển tiền thật của khách rồi bắn thông báo xác nhận (`Webhook`) có chữ ký `HMAC-SHA256` về Server.",
    "inApp": "• Triển khai ở **GĐ 4 (Tab 08 Phần B)** với khóa chống sửa giá trên Server và kiểm tra chữ ký `HMAC-SHA256`.",
    "learnAt": {
      "id": "c4_2",
      "label": "Bài 4.2: Thanh Toán MoMo Webhook, HMAC & Chống Cộng Đúp"
    },
    "tabTarget": {
      "pageId": "p03b_seq_auth",
      "label": "Tab 08 · Sequence Auth JWT & HMAC"
    },
    "flow": "App bấm mua gói 149k → FastAPI tạo `orders(pending)` trả link MoMo → khách trả tiền trên app MoMo → MoMo gọi `POST /webhooks/payment` vào Nginx → FastAPI kiểm chữ ký HMAC & chốt VIP ACID."
  },
  {
    "key": "drawio",
    "term": "Draw.io",
    "aliases": [
      "Draw.io",
      "draw.io"
    ],
    "cat": "Công cụ vẽ sơ đồ kỹ thuật",
    "plain": "Công cụ vẽ sơ đồ kỹ thuật miễn phí lưu dưới dạng file XML `.drawio` chứa nhiều Tab, mở được trực tiếp trên Web, Google Drive và VS Code.",
    "inApp": "Chính là file gốc 12 Tab `AppGhiAmBaiGiang_SystemDesign_v3.0.drawio` (Tab 01 → Tab 12) mà trang Web này đang mổ xẻ 1-đối-1 cho bạn!",
    "flow": "Công cụ vẽ sơ đồ kỹ thuật mở file `.drawio` chứa trọn 12 Tab kiến trúc của dự án, hỗ trợ bấm ô chuyển tab qua lại và nhúng xem trực tiếp trên Web."
  },
  {
    "key": "dbdiagram",
    "term": "dbdiagram.io",
    "aliases": [
      "dbdiagram.io",
      "dbdiagram"
    ],
    "cat": "Công cụ vẽ sơ đồ Database bằng chữ",
    "plain": "Công cụ Web chuyên dụng chuyển code mô tả bảng ngắn gọn (DBML) thành sơ đồ quan hệ ERD trực quan và xuất ra mã SQL chuẩn PostgreSQL.",
    "inApp": "Dùng để gõ DBML chia 6 Cụm 19 Bảng, kéo gọn trực quan rồi xuất thẳng ra file `database/001_schema.sql` (Tab 03).",
    "flow": "Công cụ online nhận code `DBML` vẽ tự động sơ đồ ERD 6 Cụm · 19 Bảng chuẩn 0 cảnh báo và xuất file SQL PostgreSQL."
  },
  {
    "key": "vscode",
    "term": "VS Code",
    "aliases": [
      "VS Code"
    ],
    "cat": "Phần mềm viết code",
    "plain": "Trình soạn thảo mã nguồn (Code Editor) miễn phí phổ biến nhất của Microsoft, hỗ trợ hàng nghìn tiện ích lập trình, Terminal và Git.",
    "inApp": "Nơi bạn viết code toàn bộ 12 Task MVP (`/home/khang/APP-GHI-AM`), chạy Docker/pytest và mở đối chiếu bản vẽ `.drawio` song song.",
    "flow": "Trình soạn thảo mã nguồn chính dùng để code Backend FastAPI, AI Worker, App Expo và kiểm thử trực tiếp với Docker trong `/home/khang/APP-GHI-AM`."
  },
  {
    "key": "chrome",
    "term": "Trình duyệt Web (Chrome)",
    "aliases": [
      "Chrome"
    ],
    "cat": "Phần mềm lướt Web (Client)",
    "plain": "Trình duyệt Web đóng vai trò Client gửi request HTTP/HTTPS, tải HTML/CSS/JS về hiển thị và tích hợp DevTools (F12) để soi mạng/lỗi.",
    "inApp": "Là Client mở **Web Xem Link Chia Sẻ SPA** (`GET /api/v1/share/{token}`, GĐ 2) — lý do ta phải lọc `Zero Raw Audio` ở Server chứ không giấu bằng CSS kẻo bấm F12 lộ link! (Tab 02, Tab 09).",
    "flow": "Trình duyệt mở Web học System Design, xem 12 Tab Draw.io và ở GĐ 2 là nơi bạn cùng lớp mở link Web Share xem bài giảng không cần cài app."
  },
  {
    "key": "vps",
    "term": "VPS (Virtual Private Server)",
    "aliases": [
      "VPS"
    ],
    "cat": "Máy chủ thuê chạy 24/7",
    "plain": "Virtual Private Server — máy chủ ảo chạy Linux 24/7 đặt tại trung tâm dữ liệu với địa chỉ IP tĩnh công khai, thuê với chi phí thấp.",
    "inApp": "Zone 2 (`Ubuntu 24.04`, ~150k/tháng) chạy 6 container MVP (`nginx`, `backend`, `scheduler`, `postgres`, `redis`, `minio`) giúp App sống 24/7 dù máy GPU nhà cúp điện (Tab 11).",
    "learnAt": {
      "id": "c6_1",
      "label": "Bài 6.1: Tách 2 Máy VPS 24/7 + PC GPU Ở Nhà"
    },
    "flow": "Thuê 1 máy chủ Linux IP tĩnh chạy 24/7 → dựng `Docker Compose` chạy Nginx, FastAPI, Postgres, Redis, MinIO và làm điểm đầu cho PC GPU nối VPN lên."
  },
  {
    "key": "server",
    "term": "Server (Máy chủ)",
    "aliases": [
      "Server"
    ],
    "cat": "Hạ tầng cốt lõi",
    "plain": "Máy tính trung tâm hoạt động liên tục trên mạng để tiếp nhận yêu cầu từ Client, thực thi luật nghiệp vụ, bảo mật và quản lý kho dữ liệu.",
    "inApp": "Gồm Cloud VPS (xử lý HTTP API, giữ 3 kho dữ liệu, chạy Cron cứu hộ) và PC GPU Worker ở nhà (chạy 4 Trạm AI nặng) (Tab 02, Tab 11).",
    "learnAt": {
      "id": "c0_1",
      "label": "Bài 0.1: Client vs Server"
    },
    "flow": "Chạy 24/7 lắng nghe yêu cầu từ mạng → xác thực & chạy nghiệp vụ → đọc/ghi DB & kho file → trả kết quả JSON/HTTP về cho Client."
  },
  {
    "key": "client",
    "term": "Client (Phía người dùng)",
    "aliases": [
      "Client"
    ],
    "cat": "Hạ tầng cốt lõi",
    "plain": "Ứng dụng chạy trực tiếp trên thiết bị người dùng (App điện thoại, trình duyệt Web) chịu trách nhiệm hiển thị giao diện và gửi request lên Server.",
    "inApp": "App Mobile (Expo TS) và Web Share SPA (GĐ 2). Mọi dữ liệu gửi lên đều phải kiểm JWT, chống IDOR và tra giá VIP trên Server (Tab 02, Tab 08, Tab 09).",
    "learnAt": {
      "id": "c0_1",
      "label": "Bài 0.1: Client vs Server"
    },
    "flow": "Người dùng bấm thao tác trên App/Trình duyệt → Client đóng gói HTTP Request gửi lên cổng `:443` → nhận Response hiển thị ra màn hình."
  },
  {
    "key": "frontend",
    "term": "Frontend",
    "aliases": [
      "Frontend"
    ],
    "cat": "Phân tầng phần mềm",
    "plain": "Phần giao diện người dùng nhìn thấy và tương tác trực tiếp (màn hình, nút bấm, hiệu ứng, lưu tạm cục bộ) chạy trên thiết bị Client.",
    "inApp": "Thư mục `mobile/` (Task 09–11): màn hình thu âm 90p, SQLite Offline, 4 Tab học tập và chạm chữ tua loa (Tab 01, Tab 12).",
    "learnAt": {
      "id": "c0_1",
      "label": "Bài 0.1: Frontend vs Backend"
    },
    "flow": "Chạy trên máy người dùng (App React Native / Web SPA) → gửi yêu cầu API tới Backend → nhận dữ liệu JSON vẽ thành giao diện 4 Tab & trình phát loa."
  },
  {
    "key": "backend",
    "term": "Backend",
    "aliases": [
      "Backend"
    ],
    "cat": "Phân tầng phần mềm",
    "plain": "Phần chương trình chạy ngầm trên máy chủ (Server) xử lý xác thực, phân quyền, nghiệp vụ, kết nối Database và điều phối dịch vụ nền.",
    "inApp": "Thư mục `backend/app/` viết bằng FastAPI (Task 01–04, 07–08) theo chuẩn Modular Monolith + Layered 3 tầng (Tab 02, Tab 12).",
    "learnAt": {
      "id": "c0_1",
      "label": "Bài 0.1: Frontend vs Backend"
    },
    "flow": "Nhận request sạch từ Nginx (:8000) → kiểm JWT & quyền IDOR → thao tác Postgres/MinIO/Redis → trả JSON/HTTP 202 về cho Frontend."
  },
  {
    "key": "cpu",
    "term": "CPU (Bộ vi xử lý trung tâm)",
    "aliases": [
      "CPU"
    ],
    "cat": "Phần cứng máy tính",
    "plain": "Bộ vi xử lý trung tâm có ít nhân nhưng mỗi nhân rất thông minh, chuyên xử lý nhanh các tác vụ logic rẽ nhánh, HTTP API và truy vấn DB.",
    "inApp": "Chạy toàn bộ 6 container trên Cloud VPS (Nginx, FastAPI, Postgres, Redis, MinIO, Scheduler) và Trạm 1 Silero VAD (Tab 10, Tab 11).",
    "learnAt": {
      "id": "c0_1",
      "label": "Bài 0.1: Phân Biệt CPU · GPU · RAM · Ổ Cứng"
    },
    "flow": "Điều phối hệ điều hành, chạy FastAPI, Nginx, SQL và Trạm 1 Silero VAD (~5MB) — tối ưu cho xử lý tuần tự & tác vụ nhẹ nhanh."
  },
  {
    "key": "gpu",
    "term": "GPU (Card đồ họa chạy AI)",
    "aliases": [
      "GPU"
    ],
    "cat": "Phần cứng chạy AI",
    "plain": "Bộ xử lý đồ họa sở hữu hàng nghìn nhân tính toán nhỏ chạy song song, tăng tốc gấp hàng chục lần các phép nhân ma trận của mô hình AI.",
    "inApp": "Card RTX 8GB+ VRAM đặt trên PC nhà (Zone 3) chạy Trạm 2 PhoWhisper và Trạm 3 Qwen2.5-7B với chi phí AI gần như 0đ (Tab 10, Tab 11).",
    "learnAt": {
      "id": "c5_1",
      "label": "Bài 5.1: Dây Chuyền AI & Quản Lý 8GB VRAM"
    },
    "flow": "Chuyên tính toán ma trận song song tốc độ cao → PC GPU nhà kéo việc từ Redis chạy Trạm 2 PhoWhisper (2GB) & Trạm 3 Qwen 4-bit (5.7GB)."
  },
  {
    "key": "vram",
    "term": "VRAM (Bộ nhớ riêng của Card GPU)",
    "aliases": [
      "VRAM"
    ],
    "cat": "Phần cứng chạy AI",
    "plain": "Khác với RAM thường của máy tính, **VRAM** nằm trực tiếp trên card màn hình (ví dụ RTX 8GB VRAM). Muốn chạy AI nhanh, toàn bộ não AI phải nạp vừa vặn lên mặt bàn 8GB này; vượt quá là sập ngay (`OOM`).",
    "inApp": "• Vì giới hạn **8GB VRAM**, ta chạy Trạm 2 `PhoWhisper` (~2GB) trong 1 tiến trình con (`subprocess`), xong tắt hẳn xả sạch về 0GB rồi mới nạp Trạm 3 `Qwen` (~5.7GB) (Tab 10).",
    "learnAt": {
      "id": "c5_1",
      "label": "Bài 5.1: Quản Lý 8GB VRAM Bằng Subprocess"
    },
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow 4 Trạm AI & 8GB VRAM"
    },
    "flow": "Bộ nhớ tốc độ cao gắn trên card GPU (8GB) → nạp Trạm 2 (2GB) → tắt subprocess xả về 0GB → nạp Trạm 3 (5.7GB) để không bao giờ vượt trần văng `CUDA OOM`."
  },
  {
    "key": "ram",
    "term": "RAM (Bộ nhớ tạm siêu tốc)",
    "aliases": [
      "RAM"
    ],
    "cat": "Phần cứng máy tính",
    "plain": "Bộ nhớ truy cập ngẫu nhiên siêu tốc (<1ms) lưu dữ liệu chương trình đang chạy; nhược điểm là mất sạch dữ liệu ngay khi tắt nguồn/cúp điện.",
    "inApp": "Redis chạy trên RAM để đẩy/kéo hàng đợi AI siêu nhanh — chính vì RAM mất khi cúp điện nên ta PHẢI bật `--appendonly yes` (AOF) ghi nhật ký ra ổ cứng (Tab 02, Tab 11).",
    "learnAt": {
      "id": "c0_1",
      "label": "Bài 0.1: RAM vs Ổ Cứng"
    },
    "flow": "Bộ nhớ tạm tốc độ cao (~1ms) lưu biến đang chạy & Redis Cache/Queue — mất điện sẽ trống nên dữ liệu quan trọng phải ghi xuống SSD/AOF."
  },
  {
    "key": "ssd",
    "term": "SSD / Disk (Ổ cứng lưu lâu dài)",
    "aliases": [
      "SSD",
      "Disk"
    ],
    "cat": "Phần cứng máy tính",
    "plain": "Ổ cứng thể rắn lưu trữ dữ liệu lâu dài (bền vững khi mất điện), tốc độ đọc/ghi chậm hơn RAM nhưng dung lượng lớn và an toàn.",
    "inApp": "Chứa 3 Docker Volume (`pg_data`, `redis_data`, `minio_data`) trên VPS và thư mục tạm `/tmp` trên PC GPU (luôn xóa sạch bằng khối `finally` sau mỗi bài) (Tab 10, Tab 11).",
    "learnAt": {
      "id": "c0_1",
      "label": "Bài 0.1: RAM vs Ổ Cứng"
    },
    "flow": "Ổ lưu trữ bền vững giữ dữ liệu khi tắt máy → chứa 3 Docker Volume (`pg_data`, `redis_data`, `minio_data`) và file ghi âm tạm `/tmp` trên máy Worker."
  },
  {
    "key": "dns",
    "term": "DNS (Danh bạ tên miền)",
    "aliases": [
      "DNS"
    ],
    "cat": "Mạng Internet",
    "plain": "Hệ thống phân giải tên miền giúp đổi tên miền dạng chữ dễ nhớ (`api.ghiam.vn`) sang địa chỉ số IP thật của máy chủ để định tuyến mạng.",
    "inApp": "Trỏ tên miền dự án (`api.ghiam.vn`) về IP công khai của Cloud VPS để App Mobile và chứng chỉ SSL Let's Encrypt hoạt động qua HTTPS `:443` (Tab 11).",
    "learnAt": {
      "id": "c1_1",
      "label": "Bài 1.1: Hành Trình 1 Cú Bấm Nút (DNS · IP · Port)"
    },
    "flow": "App gọi tên miền `api.app.vn` → hỏi máy chủ DNS → nhận lại địa chỉ IP tĩnh của VPS → bắt đầu kết nối tới cổng `:443`."
  },
  {
    "key": "ip",
    "term": "Địa chỉ IP",
    "aliases": [
      "Public IP",
      "Private IP",
      "IP"
    ],
    "cat": "Mạng Internet",
    "plain": "Địa chỉ số định danh duy nhất cho mỗi thiết bị trên mạng; chia thành Public IP (ra Internet) và Private IP (chỉ nội bộ LAN/Docker/VPN).",
    "inApp": "VPS có 1 Public IP mở duy nhất cổng Nginx `:443`; còn Postgres/Redis/MinIO chỉ dùng Private IP trong mạng Docker nội bộ và dải IP nội bộ WireGuard VPN (Tab 11).",
    "learnAt": {
      "id": "c1_1",
      "label": "Bài 1.1: DNS, IP Public/Private & Port"
    },
    "flow": "Mọi máy trên mạng đều có 1 địa chỉ IP định danh → gói tin đi qua Internet tìm đúng IP VPS (công khai) rồi đi theo IP nội bộ Docker/WireGuard vào đúng container."
  },
  {
    "key": "port",
    "term": "Port (Cổng mạng)",
    "aliases": [
      "Port"
    ],
    "cat": "Mạng Internet",
    "plain": "Số cổng logic (từ 1–65535) phân biệt nhiều dịch vụ phần mềm khác nhau chạy đồng thời trên cùng một máy chủ có chung 1 địa chỉ IP.",
    "inApp": "6 số cổng phải thuộc lòng trên Tab 11: Nginx `:80/:443`, FastAPI `:8000`, Postgres `:5432`, Redis `:6379`, MinIO `:9000`, WireGuard `UDP :51820`.",
    "learnAt": {
      "id": "c1_1",
      "label": "Bài 1.1: DNS, IP & Port"
    },
    "flow": "Gói tin Internet tới đúng IP máy chủ + số Port (`:443`) → hệ điều hành chuyển thẳng gói tin vào đúng phần mềm đang ngồi nghe cổng đó (`Nginx`)."
  },
  {
    "key": "localhost",
    "term": "localhost (127.0.0.1)",
    "aliases": [
      "localhost"
    ],
    "cat": "Mạng nội bộ máy",
    "plain": "Địa chỉ vòng lặp `127.0.0.1` luôn trỏ ngược về chính máy tính (hoặc chính Container Docker) đang chạy dòng code đó.",
    "inApp": "Khi code FastAPI trong Docker gọi Postgres, KHÔNG được gõ `localhost:5432` mà phải gọi bằng tên container `ghiam_postgres:5432` (Tab 11).",
    "learnAt": {
      "id": "c1_1",
      "label": "Bài 1.1: Hiểu Đúng localhost"
    },
    "flow": "Địa chỉ `127.0.0.1` chỉ gọi nội bộ trong chính máy đang đứng — dùng khi chạy test dev trên laptop, không truy cập được từ điện thoại 4G bên ngoài."
  },
  {
    "key": "vpn",
    "term": "VPN (Mạng riêng ảo)",
    "aliases": [
      "VPN"
    ],
    "cat": "Bảo mật mạng",
    "plain": "Virtual Private Network — tạo đường hầm mạng mã hóa đi xuyên qua Internet công cộng để nối các máy ở xa vào chung 1 mạng nội bộ riêng.",
    "inApp": "Dùng **WireGuard VPN (`UDP :51820`)** nối PC GPU ở nhà lên Cloud VPS giúp vượt CGNAT nhà mạng và bảo mật tuyệt đối 3 kho dữ liệu (Tab 11).",
    "learnAt": {
      "id": "c6_1",
      "label": "Bài 6.1: Nối 2 Máy Qua WireGuard VPN"
    },
    "flow": "Mã hóa gói tin tại máy gửi → truyền xuyên đường hầm qua Internet tới máy đích → giải mã đi vào mạng nội bộ như đang cắm dây LAN trực tiếp."
  },
  {
    "key": "firewall",
    "term": "Firewall (Tường lửa)",
    "aliases": [
      "Firewall"
    ],
    "cat": "Bảo mật mạng",
    "plain": "Tường lửa kiểm soát lưu lượng mạng ra/vào máy chủ theo luật cổng (Port) và địa chỉ IP, mặc định chặn mọi cổng không được phép.",
    "inApp": "Khóa chặt cổng `:5432`, `:6379`, `:9000`, `:8000` khỏi Internet; trên VPS chỉ mở đúng `80/443` (Nginx), `UDP 51820` (WireGuard) và SSH quản trị (Tab 11).",
    "learnAt": {
      "id": "c1_2",
      "label": "Bài 1.2: Cổng Bảo Vệ & Firewall"
    },
    "flow": "Mọi gói tin chạm vào VPS đều qua bảng luật Firewall (`UFW`) → chỉ cho qua `:443` (HTTPS), `:51820` (VPN), `:22` (SSH quản trị) → chặn thả toàn bộ cổng khác."
  },
  {
    "key": "cdn",
    "term": "CDN (Mạng phân phối nội dung)",
    "aliases": [
      "CDN"
    ],
    "cat": "Tăng tốc mạng",
    "plain": "Content Delivery Network — mạng lưới máy chủ biên đặt khắp nơi để lưu sẵn bản sao file tĩnh (ảnh, JS/CSS) gần người dùng nhất.",
    "inApp": "MVP chưa cần dựng CDN riêng; từ GĐ 2 trở đi có thể đặt Cloudflare trước Web Share SPA để trang chia sẻ tải siêu nhanh và chống DDoS.",
    "learnAt": {
      "id": "s04",
      "label": "Bài S4 (Cấp 2): CDN & Tối Ưu Tốc Độ Toàn Cầu"
    },
    "flow": "Mốc mở rộng 10k+ user: khách tải file tĩnh Web Share → CDN trả ngay từ máy chủ gần vị trí khách (~10ms) mà không cần gọi về VPS gốc."
  },
  {
    "key": "api",
    "term": "API (Cầu nối giao tiếp)",
    "aliases": [
      "API"
    ],
    "cat": "Giao tiếp phần mềm",
    "plain": "Application Programming Interface — tập hợp các điểm đầu cuối (Endpoint) và quy tắc để 2 phần mềm (App và Server) trao đổi dữ liệu với nhau.",
    "inApp": "Hệ thống các đường dẫn `/api/v1/auth/login`, `/api/v1/subjects`, `/api/v1/recordings/upload`, `/api/v1/health` do FastAPI cung cấp (Tab 02, Tab 06, Tab 08).",
    "learnAt": {
      "id": "c0_1",
      "label": "Bài 0.1 & Bài 1.3: Bản Chất API & REST"
    },
    "flow": "App gửi yêu cầu đúng địa chỉ & định dạng (VD: `POST /api/v1/subjects` + JWT) → FastAPI xử lý → trả về JSON + mã HTTP chuẩn (`200/201/202/401/403`)."
  },
  {
    "key": "api_contract",
    "term": "API Contract (Hợp đồng giao tiếp)",
    "aliases": [
      "API Contract"
    ],
    "cat": "Thiết kế giao tiếp",
    "plain": "Bản thỏa thuận cứng quy định chính xác URL, phương thức HTTP, dữ liệu đầu vào (Request), định dạng JSON trả về (Response) và mã lỗi.",
    "inApp": "Bắt buộc chốt ở Giai đoạn 1 trước khi code mọi Task trong quy trình AI Coding (`AGENTS.md`) để Backend FastAPI và App Mobile khớp nhau 100%.",
    "learnAt": {
      "id": "c1_4",
      "label": "Bài 1.4: Viết API Contract Chuẩn Đi Làm"
    },
    "flow": "Chốt trước tên URL, trường JSON gửi lên & JSON trả về → Frontend và Backend code song song không bị lệch tên trường hay sai kiểu dữ liệu."
  },
  {
    "key": "rest",
    "term": "REST API",
    "aliases": [
      "REST API",
      "REST"
    ],
    "cat": "Kiến trúc gọi API",
    "plain": "Chuẩn thiết kế API đặt tên đường dẫn theo danh từ tài nguyên (`/subjects`, `/recordings/{id}`) kết hợp 4 động từ HTTP (`GET`, `POST`, `PATCH`, `DELETE`).",
    "inApp": "Toàn bộ API của App Ghi Âm tuân thủ REST: `POST /recordings/upload`, `GET /recordings/{id}`, `POST /recordings/{id}/retry` (Tab 06, Tab 08, Tab 09).",
    "learnAt": {
      "id": "c1_3",
      "label": "Bài 1.3: REST API & Stateless"
    },
    "flow": "Quy ước dùng URL là danh từ (`/subjects`, `/recordings`) kết hợp động từ HTTP (`GET` đọc, `POST` tạo, `PATCH` sửa, `DELETE` xóa) + trả mã HTTP chuẩn."
  },
  {
    "key": "json",
    "term": "JSON",
    "aliases": [
      "JSON"
    ],
    "cat": "Định dạng dữ liệu",
    "plain": "JavaScript Object Notation — định dạng văn bản chuẩn siêu nhẹ biểu diễn dữ liệu theo từng cặp `\"khóa\": giá_trị` và mảng `[...]`.",
    "inApp": "Mọi request/response của FastAPI, phiếu việc ném vào Redis Queue và đầu ra 4 Tab từ Trạm 4 AI đều đóng gói bằng JSON (Tab 06, Tab 10).",
    "learnAt": {
      "id": "c0_1",
      "label": "Bài 0.1: API & JSON"
    },
    "flow": "Đóng gói dữ liệu dạng cặp `{\"khóa\": \"giá trị\"}` gửi qua API giữa App, FastAPI, Redis Queue và kết quả từ LLM Trạm 4."
  },
  {
    "key": "jsonb",
    "term": "JSONB",
    "aliases": [
      "JSONB"
    ],
    "cat": "Kiểu cột dữ liệu linh hoạt trong PostgreSQL",
    "plain": "Kiểu cột JSON nhị phân độc quyền của PostgreSQL: lưu cấu trúc cây/mảng linh hoạt mà vẫn nén gọn và đánh Index tìm kiếm nhanh được.",
    "inApp": "Dùng cho `ai_outputs.mindmap_json` (cây sơ đồ tư duy), `recording_questions.options_json` (4 đáp án A/B/C/D) và `exam_results.weak_chapters_json` (Tab 04, Tab 05).",
    "learnAt": {
      "id": "c2_1",
      "label": "Bài 2.1: Kiểu Dữ Liệu Chuẩn & Cột JSONB"
    },
    "flow": "PostgreSQL lưu khối JSON dạng nhị phân nén (`mindmap_json`, `options_json`, `weak_chapters_json`) → đọc ghi nhanh và truy vấn thẳng vào nhánh con được."
  },
  {
    "key": "http_202",
    "term": "HTTP 202 (Accepted)",
    "aliases": [
      "HTTP 202",
      "202 Accepted",
      "202 OK"
    ],
    "cat": "Mã trạng thái Web",
    "plain": "Mã trạng thái HTTP chuẩn quốc tế nghĩa là *'Server đã nhận đủ yêu cầu hợp lệ và xếp vào hàng chờ xử lý ngầm, chưa xong ngay lúc này'*.",
    "inApp": "• Trả về ở **Bước 5 (Tab 06)** ngay sau khi FastAPI cất xong `.m4a` vào MinIO và thả phiếu vào Redis.\n• Điện thoại chỉ được xóa bản nháp trong SQLite SAU KHI nhận đúng mã `HTTP 202` này (Tab 09).",
    "learnAt": {
      "id": "c1_2",
      "label": "Bài 1.2 & 3.1: Mã HTTP & Luồng Bất Đồng Bộ"
    },
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence Upload 202 & AI"
    },
    "flow": "App gửi file `.m4a` → FastAPI lưu MinIO + ghi DB `uploading` + `LPUSH` Redis + đổi `queued` → trả ngay `HTTP 202` (<1s) → App giải phóng màn hình & xóa nháp SQLite."
  },
  {
    "key": "http_https",
    "term": "HTTP / HTTPS",
    "aliases": [
      "HTTPS",
      "HTTP"
    ],
    "cat": "Ngôn ngữ giao tiếp Web",
    "plain": "Giao thức truyền tin chuẩn giữa Client và Server (`HTTP` truyền chữ rõ, `HTTPS` bọc thêm lớp mã hóa `TLS` ở cổng `:443` chống đọc trộm và sửa gói tin trên đường truyền).",
    "inApp": "100% lưu lượng từ App Mobile, Web Share và Webhook MoMo đều bắt buộc đi qua **HTTPS `:443`** tại Nginx (Tab 02, Tab 11).",
    "learnAt": {
      "id": "c1_2",
      "label": "Bài 1.2: 4 Phần HTTP Request & Ổ Khóa HTTPS/TLS"
    },
    "flow": "App/Web tạo yêu cầu HTTP → bọc mã hóa TLS gửi qua Internet tới `:443` → Nginx giải mã đọc gói HTTP đẩy vào `:8000` → nhận kết quả mã hóa lại gửi về."
  },
  {
    "key": "tls_ssl",
    "term": "SSL / TLS",
    "aliases": [
      "SSL/TLS",
      "TLS",
      "SSL",
      "TLS 1.3",
      "Let's Encrypt"
    ],
    "cat": "Công nghệ mã hóa đường truyền",
    "plain": "Lớp giao thức mã hóa đường truyền (tên cũ SSL, tên chuẩn mới TLS) dùng chứng chỉ số để xác minh đúng máy chủ thật và mã hóa toàn bộ mật khẩu/file đi qua mạng.",
    "inApp": "Nginx tự động gia hạn chứng chỉ SSL miễn phí qua **Let's Encrypt** và gọi các đối tác Cloud (FCM, LLM API, MoMo) bằng **HTTPS TLS 1.3** (Tab 11).",
    "learnAt": {
      "id": "c1_2",
      "label": "Bài 1.2: Bắt Tay SSL/TLS & Nginx :443"
    },
    "flow": "Client chào cổng `:443` → Nginx gửi chứng chỉ SSL Let's Encrypt → 2 bên bắt tay tạo 1 khóa mã hóa phiên → toàn bộ dữ liệu đi trên Wi-Fi/4G được mã hóa kín."
  },
  {
    "key": "tcp_udp",
    "term": "TCP / UDP",
    "aliases": [
      "TCP",
      "UDP"
    ],
    "cat": "Tầng vận chuyển mạng",
    "plain": "Hai giao thức tầng vận chuyển mạng: **TCP** kiểm đủ gói, mất gói tự gửi lại (chắc chắn); **UDP** bắn gói siêu nhanh không chờ xác nhận (độ trễ cực thấp).",
    "inApp": "HTTPS API & upload audio chạy trên **TCP** (không được rớt 1 byte nào); đường hầm **WireGuard VPN** chạy trên **UDP `:51820`** để truyền siêu nhanh (Tab 11).",
    "learnAt": {
      "id": "c1_1",
      "label": "Bài 1.1: Tầng Vận Chuyển Mạng"
    },
    "flow": "Gọi API/Upload dùng `TCP` (kiểm đủ gói, mất tự gửi lại, không rớt byte); đường hầm `WireGuard VPN` dùng `UDP :51820` (truyền nhẹ & nhanh, tự xử lý bảo mật phía trên)."
  },
  {
    "key": "url",
    "term": "URL (Đường dẫn mạng)",
    "aliases": [
      "URL"
    ],
    "cat": "Địa chỉ tài nguyên Web",
    "plain": "Uniform Resource Locator — địa chỉ định vị duy nhất trên Internet chỉ rõ giao thức (`https`), tên miền, đường dẫn và tài nguyên cần truy cập.",
    "inApp": "Ví dụ `https://api.ghiam.vn/api/v1/recordings/{id}` (API chính chủ) hay `https://share.ghiam.vn/share/{share_token}` (Link chia sẻ GĐ 2) (Tab 02, Tab 09).",
    "learnAt": {
      "id": "c1_1",
      "label": "Bài 1.1: Cấu Tạo Đường Dẫn & Tên Miền"
    },
    "flow": "Đường dẫn đầy đủ gồm giao thức + tên miền + đường dẫn tài nguyên (`https://api.app.vn/api/v1/recordings/123`) giúp trình duyệt/App tìm đúng API trên Server."
  },
  {
    "key": "presigned_url",
    "term": "Presigned URL (Link tải tạm có chữ ký)",
    "aliases": [
      "Presigned URL",
      "Presigned"
    ],
    "cat": "Kỹ thuật tải file trực tiếp an toàn",
    "plain": "Đường link tải/nghe file tạm do Backend tự ký bằng khóa bí mật S3 có gắn giờ hết hạn (60 phút), cho phép chính chủ tải thẳng từ MinIO mà không cần mở Public bucket.",
    "inApp": "• Cấp ở **Bước 11 (Tab 06)** khi chính chủ mở bài học.\n• Giúp điện thoại tua loa trực tiếp từ MinIO (`HTTP Range`) cực mượt mà không làm nặng Backend!",
    "learnAt": {
      "id": "c1_5",
      "label": "Bài 1.5: Presigned URL & Tách Luồng File Nặng"
    },
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence Upload 202 & AI"
    },
    "flow": "App gọi API xem bài → FastAPI kiểm đúng chủ bài (chống IDOR) → tự tính chữ ký tạo URL sống 60p (~0.1ms) trả App → App gọi thẳng link đó tải audio từ MinIO."
  },
  {
    "key": "reverse_proxy",
    "term": "Reverse Proxy (Cổng trung gian phía Server)",
    "aliases": [
      "Reverse Proxy"
    ],
    "cat": "Kiến trúc cổng mạng",
    "plain": "Phần mềm chạy độc lập (`Nginx`) đứng đại diện cho phía Server ở cổng `:443` để giấu kín toàn bộ Backend & kho dữ liệu bên trong. Client chỉ thấy địa chỉ Proxy, không bao giờ biết cổng `:8000` phía sau.",
    "inApp": "Chính là **Khối 3 (`nginx:1.27-alpine`)** chắn trước `ghiam_backend:8000` giúp ẩn toàn bộ mạng Docker nội bộ kín khỏi hacker (Tab 02, Tab 11).",
    "learnAt": {
      "id": "c1_2",
      "label": "Bài 1.2: Reverse Proxy & Nginx"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 3 · Nginx)"
    },
    "flow": "App/Web gửi HTTPS :443 → Reverse Proxy giải mã TLS & kiểm luật lọc (sai tự trả 429/413, Backend không bị đụng tới) → mở kết nối nội bộ `proxy_pass` vào Backend → nhận response mã hóa HTTPS trả ngược ra."
  },
  {
    "key": "stateless",
    "term": "Stateless (Không nhớ trạng thái trên RAM)",
    "aliases": [
      "Stateless"
    ],
    "cat": "Nguyên tắc thiết kế Server",
    "plain": "Nguyên tắc thiết kế Backend không lưu phiên đăng nhập hay file tạm trên RAM/ổ cứng riêng của từng container mà đẩy hết ra kho dùng chung (`Redis`, `PostgreSQL`, `MinIO`).",
    "inApp": "FastAPI xác thực bằng thẻ **JWT** kẹp trong Header `Authorization` nên chạy được `2–4 Uvicorn workers` song song mà không bị lệch phiên đăng nhập (Tab 08, Tab 11).",
    "learnAt": {
      "id": "c1_3",
      "label": "Bài 1.3: Nguyên Tắc Stateless"
    },
    "flow": "Request 1 vào API container A, Request 2 vào API container B → cả 2 đều xác thực bằng chữ ký `JWT` & tra phiên trên `Redis` chung → nhân bản thêm container sau này không cần sửa code!"
  },
  {
    "key": "webhook",
    "term": "Webhook (Gọi báo ngược tự động)",
    "aliases": [
      "Webhook",
      "IPN Webhook",
      "IPN"
    ],
    "cat": "Cơ chế thông báo giữa 2 hệ thống",
    "plain": "Thay vì Server mình phải ngồi hỏi MoMo mỗi giây *'khách trả tiền chưa?'*, ta đưa trước cho MoMo 1 địa chỉ URL nhận báo cáo — hễ tiền vào là MoMo tự động gửi 1 tin nhắn báo ngược lại ngay.",
    "inApp": "• Cổng `POST /payments/webhook` ở **GĐ 4 (Tab 08 Phần B)**: nhận tin báo trả tiền, kiểm `HMAC-SHA256`, chốt đơn `orders` và mở gói `subscriptions`.",
    "learnAt": {
      "id": "c4_2",
      "label": "Bài 4.2: Thanh Toán Qua Webhook & Chữ Ký HMAC"
    },
    "tabTarget": {
      "pageId": "p03b_seq_auth",
      "label": "Tab 08 · Sequence Auth JWT & HMAC"
    },
    "flow": "Thay vì App hỏi liên tục, khi sự kiện xảy ra (khách chuyển tiền xong trên MoMo), Server đối tác chủ động bắn `POST` kèm chữ ký HMAC về đúng URL công khai của mình."
  },
  {
    "key": "polling",
    "term": "Polling (Hỏi thăm định kỳ)",
    "aliases": [
      "Polling"
    ],
    "cat": "Cơ chế cập nhật trạng thái",
    "plain": "Kỹ thuật Client tự lặp lại việc gửi request hỏi thăm Server theo chu kỳ (VD: 5 giây/lần) để kiểm tra xem công việc nền đã xong chưa.",
    "inApp": "Ta **KHÔNG dùng Polling liên tục** làm hao pin 4G & nặng VPS, mà dùng **Push FCM** báo ngay khi AI chạy xong (chỉ gọi `GET` khi mở màn hình) (Tab 06).",
    "learnAt": {
      "id": "c1_3",
      "label": "Bài 1.3: So Sánh 5 Kiểu Cập Nhật Kết Quả"
    },
    "flow": "Cách cũ: App cứ 2–3 giây lại gọi `GET /status` hỏi Server 'xong chưa?' → tốn pin & spam VPS → dự án bỏ Polling, dùng `Push FCM` cho AI chạy 6–8 phút."
  },
  {
    "key": "websocket",
    "term": "WebSocket",
    "aliases": [
      "WebSocket"
    ],
    "cat": "Kết nối 2 chiều liên tục",
    "plain": "Giao thức giữ kết nối 2 chiều mở liên tục (Full-duplex) trên 1 đường TCP giúp Server và Client bắn tin qua lại tức thì theo thời gian thực.",
    "inApp": "App Ghi Âm **không cần WebSocket** ở MVP (tránh tốn RAM giữ kết nối thừa) vì kết quả AI mất vài phút → dùng HTTP 202 + Push FCM nhẹ và ổn định hơn nhiều (Tab 06).",
    "learnAt": {
      "id": "c1_3",
      "label": "Bài 1.3: 5 Kiểu Cập Nhật (HTTP · Polling · SSE · WebSocket · Push)"
    },
    "flow": "Mở 1 ống kết nối TCP 2 chiều giữ liên tục giữa Client & Server (hợp Chat/Game đang nhìn màn hình) → dự án không dùng cho AI 6–8p vì sinh viên tắt màn hình bị đứt."
  },
  {
    "key": "cors",
    "term": "CORS",
    "aliases": [
      "CORS"
    ],
    "cat": "Quy tắc an toàn trình duyệt Web",
    "plain": "Cross-Origin Resource Sharing — cơ chế an toàn của trình duyệt Web chỉ cho phép trang Web ở tên miền A gọi API của tên miền B khi B cho phép rõ ràng.",
    "inApp": "Cấu hình danh sách tên miền cho phép (`CORS_ORIGINS`) trong FastAPI để **Web Share SPA** (GĐ 2) gọi được `/api/v1/share/{token}` nhưng chặn trang lạ gọi trộm.",
    "learnAt": {
      "id": "c1_2",
      "label": "Bài 1.2: Cổng Nginx & An Ninh Web"
    },
    "flow": "Cơ chế bảo vệ trên trình duyệt web: khi Web SPA (GĐ 2) gọi sang tên miền API khác, trình duyệt kiểm header `Access-Control-Allow-Origin` từ FastAPI xem có được phép đọc không."
  },
  {
    "key": "database",
    "term": "Database (Cơ sở dữ liệu — DB)",
    "aliases": [
      "Database",
      "DB",
      "CSDL"
    ],
    "cat": "Lưu trữ dữ liệu",
    "plain": "Hệ thống lưu trữ dữ liệu có cấu trúc lâu dài trên ổ cứng, hỗ trợ truy vấn nhanh, ràng buộc toàn vẹn và cho phép nhiều người đọc/ghi an toàn cùng lúc.",
    "inApp": "Dùng **PostgreSQL 16** trên VPS (19 bảng chính) và **SQLite** mini trên điện thoại (lưu hàng chờ Offline khi mất 4G) (Tab 03–05, Tab 09).",
    "learnAt": {
      "id": "c2_1",
      "label": "Bài 2.1: Nền Tảng Thiết Kế Database"
    },
    "flow": "Nơi lưu có tổ chức toàn bộ dữ liệu chữ & số của hệ thống — Backend gửi câu SQL đọc/ghi theo đúng bảng, khóa ngoại và ràng buộc để dữ liệu luôn nhất quán."
  },
  {
    "key": "sql",
    "term": "SQL",
    "aliases": [
      "SQL"
    ],
    "cat": "Ngôn ngữ làm việc với Database",
    "plain": "Structured Query Language — ngôn ngữ chuẩn để định nghĩa bảng (`CREATE TABLE`), ràng buộc, Index và truy vấn dữ liệu (`SELECT/INSERT/UPDATE/DELETE`).",
    "inApp": "File gốc `database/001_schema.sql` chứa trọn bộ 19 bảng + 8 ENUM + 26 Index + khóa ngoại của dự án (xem ngay trong modal **🗄️ 19 Bảng SQL**) (Tab 03–05).",
    "learnAt": {
      "id": "c2_1",
      "label": "Bài 2.1: Nền Tảng Database Dạng Bảng"
    },
    "flow": "Ngôn ngữ truy vấn chuẩn gửi từ `repository.py` sang PostgreSQL (`SELECT`, `INSERT`, `UPDATE`, `DELETE`, `JOIN`) để đọc/ghi dữ liệu trên 19 bảng."
  },
  {
    "key": "dbml",
    "term": "DBML (Database Markup Language)",
    "aliases": [
      "DBML"
    ],
    "cat": "Cú pháp viết bản vẽ Database",
    "plain": "Database Markup Language — ngôn ngữ văn bản siêu gọn để định nghĩa bảng, cột, ENUM, Index và đường nối `Ref` rồi render thành sơ đồ ERD.",
    "inApp": "Xem ngay khung **📐 Mẫu Cú Pháp DBML Chuẩn** có nút Copy ngay ở Bước 1 của **Tab 03** để tự vẽ & xuất `001_schema.sql`!",
    "learnAt": {
      "id": "c2_3",
      "label": "Bài 2.3: Viết Bản Vẽ Database Chuẩn Bằng DBML"
    },
    "flow": "Ngôn ngữ mô tả ngắn gọn 19 bảng & 8 ENUM → dán vào `dbdiagram.io` sinh sơ đồ ERD trực quan và xuất ra file SQL chuẩn `001_schema.sql`."
  },
  {
    "key": "schema",
    "term": "Schema (Lược đồ cấu trúc bảng)",
    "aliases": [
      "Schema"
    ],
    "cat": "Thiết kế Database",
    "plain": "Bản thiết kế cấu trúc chi tiết của Database: gồm danh sách bảng, từng tên cột, kiểu dữ liệu, ràng buộc (`PK/FK/UQ/NN`), ENUM và Index.",
    "inApp": "Được giải phẫu 1-đối-1 ở **Tab 04** (10 bảng MVP) và **Tab 05** (9 bảng Mở rộng & 8 ENUM), khớp từng chữ với `database/001_schema.sql`.",
    "learnAt": {
      "id": "c2_1",
      "label": "Bài 2.1: Thiết Kế Bảng & Schema 6 Cụm"
    },
    "flow": "Bản thiết kế chốt sẵn tên bảng, tên cột, kiểu dữ liệu, khóa ngoại & Index (`database/001_schema.sql`) → chạy 1 lần ở Task 01 dựng khung cho cả dự án."
  },
  {
    "key": "pk_fk",
    "term": "PK (Khóa chính) & FK (Khóa ngoại)",
    "aliases": [
      "Primary Key",
      "Foreign Key",
      "FK",
      "PK"
    ],
    "cat": "Liên kết bảng Database",
    "plain": "**PK (Primary Key)** định danh duy nhất 1 dòng trong bảng; **FK (Foreign Key)** là cột ở bảng con trỏ về PK bảng cha để nối quan hệ và cấm dữ liệu mồ côi.",
    "inApp": "Mọi đường nối giữa 19 bảng trên Tab 03–05 đều là cặp `FK → PK` (VD: `recordings.subject_id → subjects.id → users.id`) giúp khóa toàn vẹn dữ liệu.",
    "learnAt": {
      "id": "c2_1",
      "label": "Bài 2.1: Khóa Chính (PK), Khóa Ngoại (FK) & Quan Hệ"
    },
    "flow": "Mỗi dòng có `PK` (khóa chính duy nhất) → bảng con gắn cột `FK` trỏ tới `PK` bảng cha → Postgres tự chặn lưu dữ liệu mồ côi và áp dụng luật xóa `CASCADE/SET NULL/RESTRICT`."
  },
  {
    "key": "uuid",
    "term": "UUID",
    "aliases": [
      "UUID"
    ],
    "cat": "Mã định danh ngẫu nhiên",
    "plain": "Universally Unique Identifier — chuỗi mã ngẫu nhiên dài 36 ký tự (`gen_random_uuid()`) gần như không bao giờ trùng trên toàn cầu.",
    "inApp": "Toàn bộ 19 bảng dùng `uuid` làm PK chống dò URL `/recordings/1,2,3`, và App Mobile tự sinh `recordings.client_uuid` chống nộp đúp Offline (Tab 04, Tab 09).",
    "learnAt": {
      "id": "c2_1",
      "label": "Bài 2.1: Chọn Kiểu Khóa UUID vs Số Tăng Dần"
    },
    "flow": "Mã định danh ngẫu nhiên 128-bit (`gen_random_uuid()` hoặc `client_uuid` trên máy) → không đoán được số thứ tự (khó mò IDOR) và tạo trên điện thoại offline không sợ đụng trùng."
  },
  {
    "key": "index",
    "term": "Index (Mục lục tra nhanh trong DB)",
    "aliases": [
      "Index",
      "FK Index",
      "Composite Index",
      "UNIQUE INDEX",
      "Full Table Scan"
    ],
    "cat": "Tối ưu tốc độ Database",
    "plain": "Nếu không có Index, Database phải lật từng dòng từ dòng 1 đến dòng 1.000.000 để tìm bài của bạn. Có Index giống như tra mục lục ở đầu sách: nhảy thẳng tới đúng trang cần tìm ngay lập tức.",
    "inApp": "• Đặt ở các cột tra cứu liên tục: `recordings(status, updated_at)` cho Cron 5p quét bài kẹt, `subjects(user_id)` để lọc bài theo sinh viên, và `transcript_lines(recording_id, order_index)` để tua loa.",
    "learnAt": {
      "id": "c2_4",
      "label": "Bài 2.4: Index & Tăng Tốc Truy Vấn"
    },
    "tabTarget": {
      "pageId": "p02a_db_mvp",
      "label": "Tab 04 · DB Schema MVP (10 Bảng Lõi)"
    },
    "flow": "Khi tạo `INDEX` trên cột hay lọc (`FK`, `(status, updated_at)`), Postgres dựng cây mục lục `B-Tree` → câu `WHERE` nhảy thẳng tới dòng cần tìm (~1ms) thay vì quét toàn bảng."
  },
  {
    "key": "cache",
    "term": "Cache (Bộ nhớ đệm tạm)",
    "aliases": [
      "Cache"
    ],
    "cat": "Tối ưu tốc độ",
    "plain": "Lớp lưu bản sao dữ liệu hay đọc trên bộ nhớ tốc độ cao (RAM Redis `~1ms` hoặc SQLite máy `~0ms`) để đỡ phải chọc xuống ổ cứng Database (`~20–50ms`) lặp lại.",
    "inApp": "• `Redis` đóng vai trò kho nhớ tốc độ cao giữ phiên đăng nhập (`Refresh Token`) và hàng đợi bài AI (Tab 02 & Tab 11).",
    "learnAt": {
      "id": "c2_4",
      "label": "Bài 2.4: Chiến Lược Redis Cache"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 5 · Redis 7)"
    },
    "flow": "App hỏi Cache trước → có sẵn (`HIT`) trả ngay ~1ms; chưa có (`MISS`) xuống DB đọc → lưu bản sao vào Cache kèm `TTL`; khi DB đổi dữ liệu thì gọi `DEL` xóa bản cũ."
  },
  {
    "key": "aof",
    "term": "Redis AOF (Append-Only File)",
    "aliases": [
      "AOF",
      "--appendonly yes"
    ],
    "cat": "Chống mất dữ liệu trên Redis",
    "plain": "Chế độ lưu bền (`Append-Only File`, bật bằng `--appendonly yes`) của Redis: ghi lại mọi lệnh thay đổi dữ liệu ra file trên ổ đĩa Volume `redis_data`.",
    "inApp": "• Bật sẵn trong container `ghiam_redis` gắn với ổ đĩa `redis_data` (Tab 11).\n• Đảm bảo khởi động lại VPS không làm bay mất các bài sinh viên vừa nộp.",
    "learnAt": {
      "id": "c3_1",
      "label": "Bài 3.1: Redis Queue & Bật AOF Chống Cúp Điện"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (VPS Docker Kín)"
    },
    "flow": "FastAPI `LPUSH` phiếu việc → Redis vừa lưu RAM vừa nối 1 dòng lệnh vào file AOF trên SSD → nếu VPS mất điện khởi động lại, Redis đọc lại file AOF khôi phục nguyên hàng đợi."
  },
  {
    "key": "acid",
    "term": "ACID",
    "aliases": [
      "ACID"
    ],
    "cat": "4 Luật an toàn dữ liệu Database",
    "plain": "4 tính chất đảm bảo an toàn giao dịch SQL: **A** (Trọn gói — lỗi 1 lệnh hủy cả khối), **C** (Đúng khóa ngoại/ENUM), **I** (Nhiều luồng không giẫm chân nhau), **D** (Đã chốt lưu bền đĩa).",
    "inApp": "• **Lưu kết quả AI (Tab 06):** Ghi đủ 4 bảng kết quả AI + đổi trạng thái `'done'` trong đúng 1 gói ACID.\n• **Mở gói VIP (Tab 08):** Chốt hóa đơn `'paid'` + mở gói VIP cùng 1 gói ACID để không bao giờ thu tiền rồi quên mở gói.",
    "learnAt": {
      "id": "c2_4",
      "label": "Bài 2.4: Transaction & 4 Tính Chất ACID"
    },
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence Upload 202 & ACID"
    },
    "flow": "Mở `BEGIN` → chạy liên tiếp các lệnh `INSERT/UPDATE` (4 bảng AI hoặc chốt đơn + mở VIP) → tất cả OK thì `COMMIT` chốt bền đĩa; lỗi bất kỳ bước nào thì `ROLLBACK` sạch như chưa chạy."
  },
  {
    "key": "transaction",
    "term": "Transaction (Giao dịch trọn gói)",
    "aliases": [
      "Transaction",
      "COMMIT",
      "ROLLBACK",
      "ACID Transaction",
      "ACID Tx"
    ],
    "cat": "An toàn dữ liệu",
    "plain": "Một phiên làm việc gom nhiều câu lệnh SQL thành 1 khối duy nhất: hoặc tất cả cùng thành công (`COMMIT`), hoặc tất cả cùng hủy sạch (`ROLLBACK`).",
    "inApp": "• Dùng ở **GPU Worker** khi lưu 4 bảng kết quả AI (Tab 06) và ở **Webhook Thanh toán** khi chốt đơn + mở VIP (Tab 08).",
    "learnAt": {
      "id": "c2_4",
      "label": "Bài 2.4: Transaction, COMMIT & ROLLBACK"
    },
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence Upload 202 & ACID"
    },
    "flow": "`BEGIN` → `INSERT transcript_lines` + `ai_outputs` + `recording_questions` + `flagged_segments` + `UPDATE status='done'` → `COMMIT` (nếu văng lỗi ở bảng 3 → `ROLLBACK` sạch cả 2 bảng đầu!)."
  },
  {
    "key": "cascade_restrict",
    "term": "ON DELETE CASCADE / RESTRICT",
    "aliases": [
      "CASCADE",
      "RESTRICT",
      "ON DELETE CASCADE",
      "ON DELETE RESTRICT",
      "ON DELETE SET NULL",
      "SET NULL",
      "DEFERRABLE"
    ],
    "cat": "Luật xóa dữ liệu liên kết",
    "plain": "3 luật xử lý dữ liệu con của khóa ngoại SQL khi bản ghi cha bị xóa: `CASCADE` (xóa theo), `SET NULL` (giữ lại con, xóa liên kết), `RESTRICT` (cấm tuyệt đối không cho xóa cha).",
    "inApp": "Quy tắc sống còn ở **Tab 03**: Cụm Học tập dùng `CASCADE` · `slide_pages` & `exam_questions` dùng `SET NULL` · Cụm 5 Tiền bạc (`orders/subscriptions`) bắt buộc `RESTRICT`!",
    "learnAt": {
      "id": "c2_3",
      "label": "Bài 2.3: Quy Tắc Xóa CASCADE vs RESTRICT"
    },
    "flow": "Xóa bài học → `transcript_lines/ai_outputs` tự xóa theo (`CASCADE`); `slide_pages/exam_questions` giữ lại (`SET NULL`). Xóa user có hóa đơn → Postgres chặn lỗi (`RESTRICT`) bảo vệ sổ kế toán!"
  },
  {
    "key": "tablegroup",
    "term": "TableGroup (Gom cụm bảng)",
    "aliases": [
      "TableGroup"
    ],
    "cat": "Tổ chức sơ đồ Database",
    "plain": "Từ khóa trong DBML giúp gom các bảng cùng miền nghiệp vụ vào chung một khung màu trực quan trên sơ đồ ERD.",
    "inApp": "Chia 19 bảng của dự án thành đúng **6 Cụm không gian** trên **Tab 03** khớp với ranh giới sở hữu từng module trong Modular Monolith.",
    "learnAt": {
      "id": "c2_3",
      "label": "Bài 2.3: Chia 6 Cụm Bảng Bằng TableGroup"
    },
    "flow": "Gom các bảng chung nghiệp vụ thành 1 khung trên `dbdiagram.io` (6 Cụm DB) → nhìn phát biết bảng nào thuộc module nào và áp dụng luật xóa gì."
  },
  {
    "key": "object_storage",
    "term": "Object Storage (Kho lưu file đối tượng)",
    "aliases": [
      "Object Storage"
    ],
    "cat": "Lưu trữ file nặng",
    "plain": "Kiến trúc lưu trữ dữ liệu phi cấu trúc (file âm thanh, ảnh, video, PDF) dưới dạng các đối tượng (Object) nằm trong các xô (Bucket) thay vì bảng SQL.",
    "inApp": "Sử dụng **MinIO** (chuẩn S3) chứa bucket `ghiam-audio` lưu `.m4a/.opus` và Slide PDF để PostgreSQL luôn nhẹ nhàng và phát tua loa qua HTTP Range (Tab 02, Tab 11).",
    "learnAt": {
      "id": "c1_5",
      "label": "Bài 1.5: Vì Sao Phải Tách File Nặng Sang MinIO"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 7 · MinIO)"
    },
    "flow": "Kho lưu file theo cấu trúc phẳng `Bucket + Object Key` (MinIO chuẩn S3) → tách file nặng `.m4a`/PDF khỏi Postgres để DB gọn nhẹ và hỗ trợ tua loa `HTTP 206`."
  },
  {
    "key": "soft_delete",
    "term": "Soft Delete (Xóa mềm)",
    "aliases": [
      "Soft Delete",
      "Xóa mềm"
    ],
    "cat": "An toàn dữ liệu",
    "plain": "Cách xóa an toàn bằng cách đánh dấu thời điểm ngừng hoạt động (`deactivated_at = NOW()`) thay vì chạy `DELETE` xóa mất dòng khỏi Database.",
    "inApp": "Bảng `users` có cột `deactivated_at` (`NULL` = còn sống): khi sinh viên xóa nick chỉ cập nhật ngày khóa mềm để không vi phạm luật `RESTRICT` với bảng hóa đơn `orders` (Tab 03, Tab 08).",
    "learnAt": {
      "id": "c2_1",
      "label": "Bài 2.1: Soft Delete vs Hard Delete"
    },
    "flow": "User yêu cầu xóa tài khoản → cập nhật `users.deactivated_at = NOW()` → khóa đăng nhập nhưng vẫn giữ nguyên hóa đơn (`orders`) & chứng từ kế toán không vi phạm `ON DELETE RESTRICT`."
  },
  {
    "key": "upsert",
    "term": "Upsert (Update + Insert)",
    "aliases": [
      "Upsert",
      "ON CONFLICT",
      "ON CONFLICT DO UPDATE"
    ],
    "cat": "Thao tác ghi dữ liệu",
    "plain": "Thao tác gộp `INSERT` và `UPDATE` thành 1 lệnh SQL duy nhất (`INSERT ... ON CONFLICT DO UPDATE`): chưa có thì thêm mới, trùng khóa duy nhất thì cập nhật đè không báo lỗi.",
    "inApp": "Bước 5 trên **Tab 08** (`POST /api/v1/devices`): `INSERT user_devices ON CONFLICT (push_token) DO UPDATE` giúp đăng nhập lại hoặc đổi nick trên cùng điện thoại không bao giờ lỗi 500.",
    "learnAt": {
      "id": "c2_2",
      "label": "Bài 2.2: Ghi Kết Quả AI An Toàn Với Upsert"
    },
    "tabTarget": {
      "pageId": "p03b_seq_auth",
      "label": "Tab 08 · Sequence Đăng Ký Thiết Bị"
    },
    "flow": "App đăng nhập gửi `POST /devices` kèm `push_token` → Postgres kiểm trùng `UNIQUE(push_token)` → chưa có thì tạo dòng mới; đã có thì cập nhật `user_id` mới gọn trong 1 lệnh."
  },
  {
    "key": "migration",
    "term": "Database Migration",
    "aliases": [
      "Migration",
      "Alembic"
    ],
    "cat": "Quản lý phiên bản Database",
    "plain": "Hệ thống file lịch sử (như Alembic) ghi lại từng bước thay đổi cấu trúc bảng theo thứ tự phiên bản để nâng cấp/lùi lại DB an toàn trên production.",
    "inApp": "Dùng `database/001_schema.sql` dựng 19 bảng gốc ở Task 01 và quản lý các nâng cấp cột sau này bằng **Alembic** trong `ghiam_postgres` (Tab 11).",
    "learnAt": {
      "id": "c2_3",
      "label": "Bài 2.3: Từ Bản Vẽ DBML Ra Database Thật"
    },
    "flow": "Thay vì sửa tay DB trên VPS dễ quên/lỗi, ghi từng thay đổi cấu trúc bảng thành file script có thứ tự (`Alembic`) → chạy tiến (`upgrade`) hoặc lùi (`downgrade`) an toàn."
  },
  {
    "key": "backup_rpo_rto",
    "term": "Backup · RPO · RTO",
    "aliases": [
      "RPO",
      "RTO",
      "Backup",
      "pg_dump"
    ],
    "cat": "Sao lưu & Khôi phục thảm họa",
    "plain": "**Backup** là sao lưu dữ liệu ra nơi khác; **RPO** là lượng dữ liệu tối đa chấp nhận mất khi gặp sự cố; **RTO** là thời gian tối đa phải khôi phục xong hệ thống.",
    "inApp": "Container `ghiam_scheduler` chạy `pg_dump` tự động lúc **2AM mỗi đêm** nén trọn 19 bảng Postgres gửi ra kho lưu trữ ngoài VPS (Tab 11).",
    "learnAt": {
      "id": "c6_2",
      "label": "Bài 6.2: Sao Lưu Backup & RPO/RTO"
    },
    "flow": "Cron 2h sáng chạy `pg_dump` nén bản sao lưu đẩy ra ngoài VPS → lỡ hỏng ổ cứng VPS thì bung bản sao khôi phục trong giới hạn mất dữ liệu (`RPO`) & thời gian phục hồi (`RTO`)."
  },
  {
    "key": "queue",
    "term": "Message Queue (Hàng đợi công việc)",
    "aliases": [
      "Message Queue",
      "Queue",
      "FIFO",
      "Priority Queue"
    ],
    "cat": "Kiến trúc xử lý bất đồng bộ",
    "plain": "Hàng đợi trung gian lưu các thông điệp/phiếu việc theo thứ tự (FIFO hoặc Ưu tiên) giúp tách rời bên gửi việc nhanh và bên xử lý nặng.",
    "inApp": "**Khối 5 (`Redis 7 AOF`)**: hứng sóng sinh viên nộp bài đồng loạt sau giờ tan học để GPU Worker rút từng bài xử lý êm ái (Tab 02, Tab 06).",
    "learnAt": {
      "id": "c3_1",
      "label": "Bài 3.1: Hàng Đợi Việc (Queue) & Worker"
    },
    "flow": "Bên gửi đẩy tờ phiếu nhẹ vào hộp chờ (`LPUSH`) rồi trả `202` ngay → bên làm rảnh tự rút từng tờ (`BRPOP`) → đứng đệm chống sập khi nhiều người nộp cùng lúc."
  },
  {
    "key": "worker",
    "term": "Worker (Máy/Tiến trình làm việc nền)",
    "aliases": [
      "GPU Worker",
      "Worker"
    ],
    "cat": "Xử lý tác vụ nặng",
    "plain": "Tiến trình/máy chủ chạy ngầm độc lập ở hậu trường, liên tục lắng nghe Hàng đợi (Queue) để bốc các tác vụ nặng ra xử lý mà không chặn API người dùng.",
    "inApp": "**Khối 6 (`GPU Worker Host`)** đặt tại PC RTX 8GB ở nhà chạy dây chuyền 4 Trạm AI (`worker/` — Task 05–06) (Tab 02, Tab 10, Tab 11).",
    "learnAt": {
      "id": "c3_1",
      "label": "Bài 3.1: Queue & GPU Worker Chạy Nền"
    },
    "flow": "Tiến trình chạy nền liên tục (`PC GPU Worker`) không phục vụ HTTP trực tiếp → chỉ nghe Redis `BRPOP` kéo từng bài về chạy 4 Trạm AI rồi ghi kết quả vào DB."
  },
  {
    "key": "cron",
    "term": "Cron / Scheduler (Đồng hồ hẹn giờ tự động)",
    "aliases": [
      "Cron Rescue",
      "Cron Job",
      "Cron",
      "Scheduler",
      "Cronjob",
      "APScheduler"
    ],
    "cat": "Tự động hóa định kỳ",
    "plain": "Tiến trình đồng hồ hẹn giờ tự chạy định kỳ theo lịch trên Server (`ghiam_scheduler` dùng `APScheduler`), không cần người dùng bấm nút.",
    "inApp": "• Chạy riêng trong hộp `ghiam_scheduler` trên VPS:\n• **Mỗi 5 phút:** Cứu bài AI kẹt quá 15p (khi PC GPU nhà cúp điện) về `'failed'`.\n• **Hàng đêm:** Dọn audio Free `>30 ngày` (MinIO) · **2h sáng:** Sao lưu 19 bảng DB (`pg_dump`) · **8:00 AM:** Nhắc ôn tập (GĐ 3).",
    "learnAt": {
      "id": "c3_3",
      "label": "Bài 3.3: Tự Cứu Hộ Bằng Cron Rescue Trên VPS"
    },
    "tabTarget": {
      "pageId": "p04_state",
      "label": "Tab 07 · State Machine & Cron 5p"
    },
    "flow": "Mỗi `5 phút` thức dậy chạy SQL tìm bài `status='processing'` quá `15p` (`updated_at`) → kéo về `failed` cứu kẹt | 2h sáng chạy `pg_dump` | 8:00 AM (GĐ 3) bắn nhắc ôn."
  },
  {
    "key": "state_machine",
    "term": "State Machine (Máy trạng thái)",
    "aliases": [
      "State Machine"
    ],
    "cat": "Kiểm soát vòng đời nghiệp vụ",
    "plain": "Mô hình khóa cứng vòng đời của 1 đối tượng vào tập hữu hạn trạng thái (`ENUM`) cùng các đường chuyển hợp lệ và quy tắc ai được quyền ghi trạng thái nào.",
    "inApp": "• Khóa chặt 5 trạng thái bảng `recordings`: `uploading` → `queued` → `processing` → `done` (hoặc `failed` → bấm `[Thử lại]` quay về `queued`) ở **Tab 07**.",
    "learnAt": {
      "id": "c3_3",
      "label": "Bài 3.3: State Machine & Chống Kẹt Trạng Thái"
    },
    "tabTarget": {
      "pageId": "p04_state",
      "label": "Tab 07 · State Machine (5 Trạng Thái)"
    },
    "flow": "`uploading` (FastAPI) → `queued` (FastAPI) → `processing` (GPU Worker) → `done` (GPU Worker) hoặc `failed` (Worker/Cron 5p) → bấm `[Thử lại]` qua khóa `Guard` quay về `queued`."
  },
  {
    "key": "idempotency",
    "term": "Idempotency (Tính lũy đẳng — Bấm 10 lần như 1)",
    "aliases": [
      "Idempotency-Key",
      "Idempotency",
      "Idempotency Key"
    ],
    "cat": "Chống trùng lặp giao dịch",
    "plain": "Tính chất đảm bảo cùng 1 thao tác dù bị gửi lặp lại 2 hay 10 lần (do mạng chập chờn hoặc Webhook bắn đúp) vẫn chỉ tạo ra đúng 1 kết quả duy nhất, không đẻ dữ liệu trùng.",
    "inApp": "Áp dụng ở 3 chốt vàng: `recordings.client_uuid UQ` (chống nộp đúp Offline), `user_devices ON CONFLICT` (Tab 08) và `orders WHERE status='pending'` + `transaction_id UQ` (chống cộng đúp VIP).",
    "learnAt": {
      "id": "c3_2",
      "label": "Bài 3.2 & 4.2: Idempotency Chống Bấm Đúp"
    },
    "flow": "Upload: gửi kèm `client_uuid` (cột `UNIQUE`) — gửi lại lần 2 Server thấy trùng trả ngay `202` bài cũ. Thanh toán: kiểm `WHERE status='pending'` — Webhook bắn lại bỏ qua an toàn."
  },
  {
    "key": "locking_race",
    "term": "Race Condition & Locking",
    "aliases": [
      "Race Condition",
      "Locking",
      "Deadlock"
    ],
    "cat": "Xử lý tranh chấp đồng thời",
    "plain": "**Race Condition** là lỗi nhiều luồng chạy đua sai thứ tự/đè dữ liệu; **Locking** là khóa lượt truy cập; **Deadlock** là 2 bên khóa chéo chờ nhau mãi mãi.",
    "inApp": "Chống Race Condition trên Tab 06 bằng quy tắc **PUT MinIO & INSERT DB xong rồi mới `LPUSH` Redis**, và khóa `WHERE status='failed'` cho nút `/retry` chống đẻ job trùng!",
    "learnAt": {
      "id": "c3_2",
      "label": "Bài 3.2: Chống Tranh Chấp Đồng Thời (Race Condition & Lock)"
    },
    "flow": "2 yêu cầu đến cùng 1 mili-giây cùng sửa 1 bản ghi (`Race Condition`) → Postgres dùng khóa dòng (`Row Lock`) ép chạy tuần tự nên không bao giờ cộng VIP hay xử lý 2 lần."
  },
  {
    "key": "subprocess",
    "term": "Process · Thread · Subprocess",
    "aliases": [
      "Subprocess",
      "Process",
      "Thread"
    ],
    "cat": "Hệ điều hành & Quản lý bộ nhớ",
    "plain": "Tiến trình hệ điều hành con (`Process` độc lập) được tách riêng khỏi tiến trình chính, có vùng nhớ RAM/VRAM riêng — khi tiến trình con thoát, OS thu hồi sạch 100% bộ nhớ.",
    "inApp": "• Bí quyết sống còn ở **Tab 10**: Trạm 2 `PhoWhisper (~2.0GB)` chạy xong tắt `subprocess` → VRAM tụt sạch về 0GB → Trạm 3 `Qwen (~5.7GB)` chạy cực mượt!",
    "learnAt": {
      "id": "c5_1",
      "label": "Bài 5.1: Vì Sao Phải Chạy AI Bằng Subprocess"
    },
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow 4 Trạm AI & 8GB VRAM"
    },
    "flow": "Worker chạy Trạm 2 gọi `subprocess.run(phowhisper.py)` → nạp 2GB VRAM bóc chữ → tiến trình con thoát → OS xả sạch VRAM về `0GB` → Trạm 3 mới nạp Qwen 5.7GB an toàn trên card 8GB."
  },
  {
    "key": "oom",
    "term": "OOM (Out Of Memory — Tràn bộ nhớ)",
    "aliases": [
      "OOM",
      "CUDA OOM",
      "Out of Memory"
    ],
    "cat": "Lỗi sập phần cứng",
    "plain": "Out Of Memory — lỗi tràn bộ nhớ xảy ra khi chương trình đòi vượt quá dung lượng RAM hoặc VRAM phần cứng, khiến hệ điều hành/CUDA ép sập ngay lập tức.",
    "inApp": "Nỗi sợ lớn nhất của card RTX **8GB VRAM** (`CUDA OOM`) — được triệt tiêu hoàn toàn ở **Tab 10** nhờ nén `int8 / 4-bit` + tách `subprocess` xả VRAM giữa Trạm 2 và Trạm 3.",
    "learnAt": {
      "id": "c5_1",
      "label": "Bài 5.1: Chống Tràn 8GB VRAM (OOM)"
    },
    "flow": "Tiến trình xin thêm RAM/VRAM vượt giới hạn phần cứng (như nạp 2 model AI cùng lúc >8GB VRAM) → hệ điều hành/CUDA lập tức giết tiến trình (`Out Of Memory`)."
  },
  {
    "key": "container",
    "term": "Container (Hộp chạy phần mềm)",
    "aliases": [
      "Container"
    ],
    "cat": "Triển khai hệ thống",
    "plain": "Là 1 chiếc hộp phần mềm đang chạy thật được tạo ra từ Docker — nhẹ hơn rất nhiều so với máy ảo truyền thống, khởi động chỉ mất 1–2 giây.",
    "inApp": "• VPS chạy 6 Container cố định trong MVP: `nginx`, `ghiam_backend`, `ghiam_scheduler`, `ghiam_postgres`, `ghiam_redis`, `ghiam_minio` (Tab 11).",
    "learnAt": {
      "id": "c6_2",
      "label": "Bài 6.2: Docker Container & Volume"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (VPS Docker Kín)"
    },
    "flow": "Tiến trình chạy phần mềm bị cô lập trong hộp riêng (Docker) với thư viện & môi trường riêng → chết có thể tự bật lại mà không ảnh hưởng các dịch vụ khác trên VPS."
  },
  {
    "key": "jwt",
    "term": "JWT (JSON Web Token — Thẻ ra vào có chữ ký)",
    "aliases": [
      "JWT",
      "Bearer JWT",
      "Access JWT"
    ],
    "cat": "Bảo mật đăng nhập",
    "plain": "Chuỗi thẻ xác thực gồm 3 phần nối bằng dấu `.` (`Header.Payload.Signature`): phần đầu & giữa chỉ mã hóa Base64 đọc được, phần cuối ký bằng `SECRET` kín của Server để chống sửa giả.",
    "inApp": "• **Cấp thẻ:** FastAPI cấp khi đăng nhập thành công (Task 02 · Tab 08).\n• **Cất kín:** App lưu trong két mã hóa phần cứng `SecureStore` và gửi kèm mọi API riêng tư.",
    "learnAt": {
      "id": "c4_1",
      "label": "Bài 4.1: Đăng Nhập JWT, Access/Refresh Token"
    },
    "tabTarget": {
      "pageId": "p03b_seq_auth",
      "label": "Tab 08 · Sequence Auth JWT & HMAC"
    },
    "flow": "Đăng nhập đúng mật khẩu → FastAPI ký phát `Access JWT` (15–30p) → mọi API sau App kẹp `Authorization: Bearer <JWT>` → FastAPI kiểm chữ ký bằng `SECRET` (lệch → trả `401`)."
  },
  {
    "key": "token",
    "term": "Token (Thẻ xác thực)",
    "aliases": [
      "Access Token",
      "Refresh Token",
      "Token",
      "Bearer"
    ],
    "cat": "Bảo mật & AI",
    "plain": "Trong Bảo mật: thẻ đại diện phiên đăng nhập (**Access Token** sống ngắn + **Refresh Token** xin cấp lại thẻ). Trong AI: đơn vị cắt nhỏ chữ (~1 từ) để đo giới hạn đọc của LLM.",
    "inApp": "Dùng cặp `Access JWT` ngắn + `Refresh Token` lưu Redis TTL (để bấm Logout đá phiên ngay) ở Tab 08, và chia bài 90p thành khúc `≤ 15p` để vừa hạn mức token LLM ở Tab 10.",
    "learnAt": {
      "id": "c4_1",
      "label": "Bài 4.1 (Thẻ JWT) & Bài 5.2 (Token AI)"
    },
    "flow": "Chuỗi vé xác thực Server cấp sau đăng nhập (`Access JWT` ngắn hạn + `Refresh Token` dài hạn lưu Redis) → App gửi kèm mỗi API để chứng minh danh tính không cần gửi lại mật khẩu."
  },
  {
    "key": "idor",
    "term": "IDOR (Lỗ hổng đổi mã xem trộm)",
    "aliases": [
      "IDOR"
    ],
    "cat": "Lỗ hổng bảo mật kinh điển",
    "plain": "Lỗ hổng bảo mật khi người dùng A đổi mã ID bài học/môn học trên đường dẫn URL sang ID của người B để xem hoặc xóa trộm dữ liệu không phải của mình.",
    "inApp": "• Luật thép ở **Tab 09 Luồng B**: mọi API mở môn học hay mở bài ghi âm đều phải kiểm đúng chủ (`subjects.user_id == người đang đăng nhập`), sai chủ chặn ngay bằng lỗi `403 Forbidden`!",
    "learnAt": {
      "id": "c4_1",
      "label": "Bài 4.1: Chống Xem Trộm IDOR Bằng Kiểm Tra Chủ Sở Hữu"
    },
    "tabTarget": {
      "pageId": "p07_flow",
      "label": "Tab 09 · Flowchart Offline 4G & IDOR"
    },
    "flow": "Mọi request đọc/sửa/xóa → FastAPI lấy `user_id` từ chữ ký JWT (cấm tin ID client gửi) → kẹp `WHERE ... AND user_id = current_user.id` → không khớp trả `403/404` chặn đứng."
  },
  {
    "key": "hmac",
    "term": "HMAC (Chữ ký xác thực tin nhắn)",
    "aliases": [
      "HMAC",
      "HMAC-SHA256"
    ],
    "cat": "Mật mã bảo mật",
    "plain": "Chữ ký xác thực tính toàn vẹn gói tin tạo bằng cách băm `Payload + Secret Key` dùng chung giữa 2 hệ thống (`HMAC-SHA256`), bảo đảm dữ liệu không bị kẻ thứ 3 giả mạo hay sửa đổi.",
    "inApp": "• Khóa bảo mật bắt buộc ở **GĐ 4 (Tab 08 Phần B)**: sai chữ ký `HMAC-SHA256` lập tức chặn `400 Bad Request` và ghi log cảnh báo!",
    "learnAt": {
      "id": "c4_2",
      "label": "Bài 4.2: Xác Thực Webhook Thanh Toán Bằng HMAC"
    },
    "tabTarget": {
      "pageId": "p03b_seq_auth",
      "label": "Tab 08 · Sequence Auth JWT & HMAC"
    },
    "flow": "MoMo gọi Webhook kèm chữ ký `signature` → FastAPI dùng `MOMO_SECRET` tự băm lại payload gửi tới → so khớp hằng thời gian (`compare_digest`) → lệch 1 ký tự trả ngay `400` hủy bỏ."
  },
  {
    "key": "argon2",
    "term": "Argon2 / Bcrypt (Băm mật khẩu một chiều)",
    "aliases": [
      "Argon2",
      "Bcrypt",
      "Argon2id"
    ],
    "cat": "Bảo mật mật khẩu",
    "plain": "Thuật toán băm mật khẩu 1 chiều hiện đại (tốn cả CPU lẫn RAM khi tính + tự trộn muối `Salt` ngẫu nhiên) khiến hacker có trộm được DB cũng không thể dịch ngược hay dò vét cạn.",
    "inApp": "• Dùng băm mật khẩu trước khi lưu vào cột `users.password_hash` và đối chiếu lúc đăng nhập (Task 02 · Tab 04 & Tab 08).",
    "learnAt": {
      "id": "c4_1",
      "label": "Bài 4.1: Hash Mật Khẩu An Toàn Với Argon2 + Salt"
    },
    "tabTarget": {
      "pageId": "p03b_seq_auth",
      "label": "Tab 08 · Sequence Auth JWT & HMAC"
    },
    "flow": "Đăng ký: `password` + `Salt` → băm Argon2id lưu vào `users.password_hash`. Đăng nhập: lấy mật khẩu gõ vào băm lại so khớp với chuỗi hash trong DB."
  },
  {
    "key": "rate_limit",
    "term": "Rate Limit (Giới hạn tốc độ bấm)",
    "aliases": [
      "Rate Limit",
      "Rate Limiting"
    ],
    "cat": "Chống spam & quá tải",
    "plain": "Cơ chế giới hạn số lần gọi tối đa của mỗi IP trong một khung thời gian ngắn ngay tại cổng biên Nginx (`limit_req_zone`) để chống dò mật khẩu và chống spam sập server.",
    "inApp": "Đặt ngay tại **Nginx** (`Khối 3`) bảo vệ cổng đăng nhập `/auth/login`, API upload và link `/share/{token}` chống tool tự động quét trộm (Tab 02, Tab 09, Tab 11).",
    "learnAt": {
      "id": "c1_2",
      "label": "Bài 1.2: Cổng Nginx & Rate Limiting"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 3 · Nginx)"
    },
    "flow": "Request từ IP X vào `:443` → Nginx kiểm bộ đếm IP X trong RAM → trong ngưỡng cho đi tiếp vào `:8000`; vượt ngưỡng trả thẳng `HTTP 429` ngay tại cửa biên."
  },
  {
    "key": "ddos",
    "term": "DDoS (Tấn công làm ngập cổng)",
    "aliases": [
      "DDoS"
    ],
    "cat": "Tấn công mạng",
    "plain": "Distributed Denial of Service — tấn công từ chối dịch vụ phân tán dùng hàng chục nghìn máy tính ma đồng loạt dội rác làm nghẽn mạng và sập máy chủ.",
    "inApp": "MVP chặn bước đầu bằng Nginx Rate Limit & giới hạn kích thước body ≤ 100MB; khi tăng trưởng đặt thêm Cloudflare Proxy phía trước VPS.",
    "learnAt": {
      "id": "c1_2",
      "label": "Bài 1.2: Bảo Vệ Cổng Mạng"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 3 · Nginx)"
    },
    "flow": "Kẻ xấu huy động hàng loạt máy bắn lượng request khổng lồ làm nghẽn mạng/server → chặn vòng ngoài bằng Rate Limit Nginx (`HTTP 429`) và Firewall/Cloudflare."
  },
  {
    "key": "quota",
    "term": "Quota (Hạn mức sử dụng)",
    "aliases": [
      "Quota"
    ],
    "cat": "Kiểm soát tài nguyên & Gói cước",
    "plain": "Hạn mức sử dụng tài nguyên gắn với từng hạng gói tài khoản (VD: số phút AI/tháng hoặc thời hạn lưu trữ file) để kiểm soát chi phí vận hành.",
    "inApp": "Gói Free tự dọn file audio gốc sau 30 ngày (Cron VPS) & xếp làn FIFO; Gói VIP 149k/399k (GĐ 4) được làn ưu tiên Priority Queue + thi thử RAG (Tab 01, Tab 02).",
    "learnAt": {
      "id": "c4_2",
      "label": "Bài 4.2: Quản Lý Gói VIP & Trừ Hạn Mức Quota"
    },
    "flow": "Hạn mức sử dụng theo gói cước (Free 15 buổi/tháng ở GĐ 2+, VIP không giới hạn) → FastAPI đếm số buổi trong tháng trước khi cho upload, vượt ngưỡng trả thông báo nâng cấp."
  },
  {
    "key": "llm",
    "term": "LLM (Large Language Model)",
    "aliases": [
      "LLM"
    ],
    "cat": "Trí tuệ nhân tạo",
    "plain": "Large Language Model — mô hình ngôn ngữ lớn được huấn luyện trên kho văn bản khổng lồ để hiểu ngữ cảnh, tóm tắt, cấu trúc hóa kiến thức và trả lời câu hỏi.",
    "inApp": "Dùng ở **2 trạm trên Tab 10**: Trạm 3 (`Qwen2.5-7B 4-bit` local dọn từ đệm) và Trạm 4 (`LLM Chính Prompt V5` sinh 4 Tab kết quả chuẩn JSON).",
    "learnAt": {
      "id": "c5_1",
      "label": "Bài 5.1 & 5.2: Dây Chuyền LLM & Ép Khuôn JSON"
    },
    "flow": "Mô hình ngôn ngữ lớn đọc văn bản sạch để tóm tắt, lập sơ đồ tư duy và sinh câu hỏi — Trạm 3 dùng `Qwen2.5-7B 4-bit` tại nhà, Trạm 4 gọi LLM API theo `Prompt V5`."
  },
  {
    "key": "vad",
    "term": "VAD (Voice Activity Detection)",
    "aliases": [
      "VAD",
      "Silero VAD"
    ],
    "cat": "Xử lý âm thanh AI",
    "plain": "**Voice Activity Detection** là bộ lọc tự động phân biệt đâu là tiếng người nói thật, đâu là khoảng lặng hay tiếng ồn nền (như quạt trần, kéo ghế) để cắt bỏ phần thừa đi.",
    "inApp": "• Chạy ở **Trạm 1 (`Silero VAD` · `step1_vad.py`)**: cắt khoảng lặng `> 0.5 giây`, chia cụm nhỏ `≤ 20 giây` và ghi lại bảng quy đổi `Offset Map` để không bị lệch giây khi tua loa (Tab 10).",
    "learnAt": {
      "id": "c5_1",
      "label": "Bài 5.1: Trạm 1 — Chuẩn Hóa Âm Thanh & VAD"
    },
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow 4 Trạm AI"
    },
    "flow": "Bộ lọc nhận diện tiếng nói chạy đầu tiên ở Trạm 1 (`Silero VAD`): quét waveform âm thanh, cắt bỏ đoạn im lặng >500ms để rút ngắn thời gian & tránh AI nghe nhầm tiếng ồn."
  },
  {
    "key": "prompt",
    "term": "Prompt (Câu lệnh giao việc cho AI)",
    "aliases": [
      "Prompt Injection",
      "Prompt",
      "initial_prompt",
      "Prompt V5"
    ],
    "cat": "Kỹ thuật điều khiển AI",
    "plain": "Bản chỉ thị hướng dẫn chi tiết gửi kèm dữ liệu cho LLM biết vai trò, quy tắc xử lý và khuôn JSON đầu ra; **Prompt Injection** là chiêu chèn lệnh lừa AI làm sai chỉ thị.",
    "inApp": "Dùng `initial_prompt` mớm từ điển môn cho PhoWhisper ở Trạm 2 và `docs/prompt_v5.txt` chống Prompt Injection + chia 3 mức lỗi nghe A/B,C ở Trạm 4 (Tab 10).",
    "learnAt": {
      "id": "c5_2",
      "label": "Bài 5.2: Ép Khuôn Đầu Ra & Chống Prompt Injection"
    },
    "flow": "Bản hướng dẫn chi tiết (`prompt_v5.txt`) quy định vai trò, luật không bịa kiến thức, từ khóa chuyên ngành và khuôn JSON đầu ra bắt buộc cho LLM ở Trạm 3–4."
  },
  {
    "key": "rag",
    "term": "RAG (Tra tài liệu trước khi AI trả lời)",
    "aliases": [
      "RAG"
    ],
    "cat": "Kiến trúc AI Hỏi-Đáp",
    "plain": "Kiến trúc `Retrieval-Augmented Generation` (GĐ 3): cắt tài liệu thành đoạn, số hóa lưu Vector DB, khi hỏi chỉ rút đúng Top-K đoạn liên quan nhất mớm cho LLM để tránh bịa kiến thức.",
    "inApp": "Tính năng **GĐ 3 (sau MVP)**: dùng **Qdrant Vector DB** kéo 20–30 đoạn trọng tâm từ nhiều buổi giảng của 1 môn để AI tạo đề thi thử cuối kỳ 40–60 câu (Tab 01, Tab 05).",
    "learnAt": {
      "id": "c5_2",
      "label": "Bài 5.2: Tư Duy RAG Cho Tính Năng Hỏi-Đáp"
    },
    "flow": "Lưu 10–15 buổi học sạch vào DB → GĐ 3 cắt đoạn (`Chunk`) → đổi số (`Embedding`) lưu Qdrant → bấm tạo đề thi → rút Top 20–30 đoạn trọng tâm đưa LLM ra đề & chỉ điểm chương yếu."
  },
  {
    "key": "quantization",
    "term": "Quantization (Nén nhẹ mô hình AI 4-bit)",
    "aliases": [
      "Quantization",
      "int8",
      "4-bit",
      "FP16"
    ],
    "cat": "Tối ưu phần cứng AI",
    "plain": "Kỹ thuật nén trọng số của mô hình AI từ 16-bit xuống 8-bit (`INT8`) hoặc `4-bit`, thu nhỏ dung lượng VRAM 3–4 lần (~14GB → ~5.7GB) mà chất lượng giữ lại >97%.",
    "inApp": "Chìa khóa sống còn của **Tab 10**: nén `PhoWhisper` xuống `int8 (~2.0GB)` và `Qwen2.5-7B` xuống `4-bit (~5.7GB)` để chạy ngon trên card RTX 8GB nhà bạn!",
    "learnAt": {
      "id": "c5_1",
      "label": "Bài 5.1: Chạy Mô Hình 7B Trên 8GB VRAM"
    },
    "flow": "Thay vì nạp Qwen2.5-7B bản gốc 14GB (văng `CUDA OOM` trên card 8GB) → nạp bản nén 4-bit (~5.7GB) → chạy mượt Trạm 3 ngay trên PC nhà."
  },
  {
    "key": "mvp",
    "term": "MVP (Sản phẩm khả dụng tối thiểu)",
    "aliases": [
      "MVP"
    ],
    "cat": "Quản lý phạm vi dự án",
    "plain": "Minimum Viable Product — phiên bản sản phẩm tinh gọn nhất nhưng hoàn chỉnh luồng giá trị cốt lõi để ra mắt sớm và kiểm chứng với người dùng thật.",
    "inApp": "Đường cắt đỏ **RELEASE CUT** trên **Tab 01**: khóa chặt MVP trong **12 Task** (Android + 10 bảng lõi + 4 Trạm AI + 4 Tab tua loa), đẩy Slide/RAG/MoMo sang GĐ 2–4.",
    "learnAt": {
      "id": "c0_4",
      "label": "Bài 0.5: Cắt Phạm Vi MVP (Story Map)"
    },
    "tabTarget": {
      "pageId": "p06_story",
      "label": "Tab 01 · Story Map & Phạm Vi MVP"
    },
    "flow": "Phiên bản gọn nhất nhưng giải quyết trọn vẹn nỗi đau cốt lõi (12 Task · 10 bảng lõi: Thu âm 90p Offline → 4 Tab AI & Tua loa) để ra mắt test thật trước khi làm GĐ 2–5."
  },
  {
    "key": "qps",
    "term": "QPS (Queries Per Second)",
    "aliases": [
      "Peak QPS",
      "QPS"
    ],
    "cat": "Chỉ số đo tải hệ thống",
    "plain": "Queries Per Second — số lượng yêu cầu (request) đổ vào máy chủ trong 1 giây; **Peak QPS** là mức đỉnh vào khung giờ cao điểm đông nhất.",
    "inApp": "MVP phục vụ ~100 sinh viên nên tải `< 5 QPS` → đủ chứng cứ kỹ thuật chọn **Modular Monolith** gọn nhẹ trên 1 VPS thay vì đốt tiền làm Microservices (Tab 02).",
    "learnAt": {
      "id": "c0_2",
      "label": "Bài 0.2: Con Số Vàng Latency & Peak QPS"
    },
    "flow": "Số yêu cầu Server phải xử lý mỗi giây (`Queries Per Second`) → MVP chỉ `< 5 QPS` nên 1 container FastAPI + Modular Monolith dư sức gánh mượt, không cần Microservices."
  },
  {
    "key": "latency",
    "term": "Latency (Độ trễ)",
    "aliases": [
      "Latency"
    ],
    "cat": "Chỉ số hiệu năng",
    "plain": "Độ trễ — khoảng thời gian (tính bằng `ms` hoặc `s`) tính từ lúc người dùng gửi yêu cầu đến khi nhận được phản hồi từ hệ thống.",
    "inApp": "Giữ độ trễ API Upload `< 1 giây` nhờ trả `HTTP 202` qua Redis Queue, và giữ độ trễ toàn trình xử lý AI bài 90p đạt **SLA ≤ 10 phút** (Tab 01, Tab 06).",
    "learnAt": {
      "id": "c0_2",
      "label": "Bài 0.2: Bảng Con Số Vàng Độ Trễ"
    },
    "flow": "Thời gian chờ từ lúc người dùng bấm nút tới lúc nhận phản hồi → API nhanh giữ `<1s` (Upload trả `202 <1s`), còn AI nặng tách chạy nền `≤10p` để người dùng không bị đứng chờ."
  },
  {
    "key": "throughput",
    "term": "Throughput & Bandwidth",
    "aliases": [
      "Throughput",
      "Bandwidth"
    ],
    "cat": "Chỉ số hiệu năng",
    "plain": "**Throughput** là tổng số tác vụ/request hệ thống xử lý trọn vẹn mỗi giây (hoặc mỗi ngày); **Bandwidth** là độ rộng đường truyền tối đa (MB/s).",
    "inApp": "1 máy PC GPU RTX 8GB ở Zone 3 đạt năng lực ~800–1.500 buổi giảng 90p/ngày — quá dư cho giai đoạn MVP và cả giai đoạn tăng trưởng đầu (Tab 11).",
    "learnAt": {
      "id": "c0_2",
      "label": "Bài 0.2: Phân Biệt Latency, Throughput & Bandwidth"
    },
    "flow": "Lượng dữ liệu / số bài hệ thống xử lý xong trong 1 đơn vị thời gian (VD: 1 PC GPU xử lý ~6–8 bài/giờ; muốn tăng gấp đôi chỉ cần cắm thêm PC GPU thứ 2 cùng `BRPOP`)."
  },
  {
    "key": "spof",
    "term": "SPOF (Điểm chết đơn lẻ)",
    "aliases": [
      "SPOF"
    ],
    "cat": "Độ ổn định hệ thống",
    "plain": "Single Point of Failure — một mắt xích duy nhất mà chỉ cần nó trục trặc là kéo sập toàn bộ hệ thống do không có phương án tự cứu/dự phòng.",
    "inApp": "Ta giảm thiểu SPOF bằng tách VPS 24/7 khỏi PC GPU nhà (nhà cúp điện App không sập), bật Redis AOF, đặt Cron cứu hộ trên VPS và chạy `pg_dump` 2AM ra ngoài VPS (Tab 07, Tab 11).",
    "learnAt": {
      "id": "c0_3",
      "label": "Bài 0.3: Tư Duy Phản Biện & Soi Điểm Chết SPOF"
    },
    "flow": "Điểm yếu mà chỉ cần 1 thành phần đó sập là cả hệ thống dừng (VD: 1 VPS hay 1 PC GPU ở MVP) → kiểm soát bằng Cron cứu kẹt `>15p`, Backup 2h sáng & kiến trúc `Stateless` sẵn sàng nhân bản."
  },
  {
    "key": "sequence",
    "term": "Sequence Diagram (Sơ đồ trình tự thời gian)",
    "aliases": [
      "Sequence Diagram",
      "Sequence"
    ],
    "cat": "Loại sơ đồ kỹ thuật",
    "plain": "Là sơ đồ trình tự thời gian: mỗi thành phần là 1 cột dọc, các mũi tên đánh số `1, 2, 3...` từ trên xuống cho thấy chính xác ai gọi ai trước, ai trả lời ai sau và khi lỗi thì rẽ nhánh đi đâu.",
    "inApp": "• Dự án có 2 bản vẽ Sequence cốt lõi: **Tab 06** (Luồng Upload `HTTP 202` & AI) và **Tab 08** (Đăng nhập `JWT` & Thanh toán `HMAC`).",
    "learnAt": {
      "id": "c0_4",
      "label": "Bài 0.5: 6 Loại Sơ Đồ Chuẩn Trong System Design"
    },
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence Upload 202 & AI"
    },
    "flow": "Sơ đồ trục thời gian chạy từ trên xuống qua các cột nhân vật (`App → FastAPI → DB → Redis → GPU`) thể hiện chính xác thứ tự gọi đi, trả về và nhánh `ALT` thành công/lỗi."
  },
  {
    "key": "flowchart",
    "term": "Flowchart (Lưu đồ rẽ nhánh)",
    "aliases": [
      "Flowchart"
    ],
    "cat": "Loại sơ đồ kỹ thuật",
    "plain": "Là lưu đồ quyết định gồm các ô hành động và các hình thoi câu hỏi *'Có mạng không?'*, *'Đúng chủ bài không?'* giúp lập trình viên không bao giờ bỏ sót nhánh xử lý lỗi.",
    "inApp": "• Chính là **Tab 09** với 2 lưu đồ sống còn: Luồng A (Xử lý rớt 4G bằng SQLite) và Luồng B (Chặn xem trộm IDOR & Zero Raw Audio).",
    "learnAt": {
      "id": "c0_4",
      "label": "Bài 0.5: 6 Loại Sơ Đồ Chuẩn Trong System Design"
    },
    "tabTarget": {
      "pageId": "p07_flow",
      "label": "Tab 09 · Flowchart Offline 4G & IDOR"
    },
    "flow": "Lưu đồ thuật toán dùng hình thoi câu hỏi Đúng/Sai (`IF / ELSE`) khóa chặt mọi nhánh rẽ (mất 4G lưu SQLite vs có 4G gửi bù; đúng chủ bài vs chặn IDOR)."
  },
  {
    "key": "architecture",
    "term": "Architecture (Kiến trúc hệ thống)",
    "aliases": [
      "Architecture",
      "C4"
    ],
    "cat": "Bản vẽ tổng thể",
    "plain": "Bản vẽ kiến trúc cấp cao (C4 Container) thể hiện toàn bộ các khối phần mềm/kho dữ liệu tồn tại trong hệ thống, ranh giới vùng và đường nối giữa chúng.",
    "inApp": "Chính là **Tab 02 (Architecture — 9 Khối & 4 Trục)** giúp bạn thấy bức tranh tĩnh toàn dự án trước khi đi sâu vào DB và các luồng động.",
    "learnAt": {
      "id": "c1_lab",
      "label": "Bài Thực Hành Ch.1: Tự Vẽ Tab 01 Architecture"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (9 Khối)"
    },
    "flow": "Bản vẽ toàn cảnh (`C4 Container` — Tab 02) cho thấy hệ thống gồm mấy khối độc lập, đặt ở vùng nào và nối chuyện nhau qua giao thức/cổng nào."
  },
  {
    "key": "deployment",
    "term": "Deployment (Triển khai chạy thật)",
    "aliases": [
      "Deployment",
      "Deploy"
    ],
    "cat": "Vận hành hệ thống",
    "plain": "Quá trình và bản vẽ đưa phần mềm đã code lên chạy thực tế 24/7 trên các máy chủ vật lý/Cloud, kèm Container, mạng nội bộ, SSL và sao lưu.",
    "inApp": "Chính là **Tab 11**: mô hình Lai 2 Máy (**Cloud VPS 6 Container kín** + **PC GPU nhà qua WireGuard VPN UDP `:51820`**) giúp chi phí AI ~0đ.",
    "learnAt": {
      "id": "c6_1",
      "label": "Chương 6: Triển Khai 2 Máy VPS + GPU Thật"
    },
    "flow": "Bản vẽ hạ tầng vật lý (`Deployment Topology` — Tab 11) chỉ rõ container nào đặt trên máy nào (VPS vs PC nhà), cổng nào mở ra Internet và ổ đĩa Volume gắn ở đâu."
  },
  {
    "key": "offline",
    "term": "Offline-first (Chạy được khi mất mạng)",
    "aliases": [
      "Offline",
      "Offline-First"
    ],
    "cat": "Trải nghiệm App di động",
    "plain": "Kiến trúc ưu tiên lưu dữ liệu an toàn ngay trên thiết bị (`SQLite` + file cục bộ) TRƯỚC khi gửi mạng (`Write-Before-Send`), giúp app hoạt động bình thường cả khi rớt 4G/Wi-Fi.",
    "inApp": "Giải quyết **`[RỦI RO SỐ 1]`** ở giảng đường đại học yếu sóng 4G: nén `.m4a` lưu SQLite `pending_uploads`, chỉ xóa trên máy sau khi nhận `HTTP 202` (Tab 01, Tab 07, Tab 09).",
    "learnAt": {
      "id": "c4_3",
      "label": "Bài 4.3: Lưu Tạm Offline SQLite & Tự Đồng Bộ"
    },
    "flow": "Bấm Dừng ghi âm → App lưu chắc `.m4a` + ghi `pending_uploads` (SQLite) trước → thử gửi lên Server → mất mạng vẫn giữ nguyên nháp, có mạng tự gửi bù tới khi nhận `202` mới xóa."
  },
  {
    "key": "load_balancer",
    "term": "Load Balancer (Bộ cân bằng tải)",
    "aliases": [
      "Load Balancer"
    ],
    "cat": "Mở rộng quy mô (Cấp 2)",
    "plain": "Thành phần phân phối lưu lượng đứng trước nhiều bản sao Backend giống hệt nhau để chia đều request, tránh dồn tải vào 1 máy (áp dụng khi mở rộng từ 10.000+ user).",
    "inApp": "MVP chỉ cần 1 VPS (`Nginx + 2–4 Uvicorn workers`) là đủ dư; khi vượt hàng chục nghìn sinh viên mới cần thêm Load Balancer chia tải nhiều máy chủ (hậu MVP).",
    "learnAt": {
      "id": "s01",
      "label": "Bài S1 (Cấp 2): Scale Out & Load Balancer"
    },
    "flow": "Client gửi vào 1 địa chỉ chung → Load Balancer chọn container Backend rảnh nhất (Round-Robin / LeastConn) → chuyển request vào → nếu 1 container chết tự chuyển sang container sống."
  },
  {
    "key": "replication",
    "term": "Replication (Nhân bản Database)",
    "aliases": [
      "Replication"
    ],
    "cat": "Mở rộng quy mô (Cấp 2)",
    "plain": "Kỹ thuật nhân bản dữ liệu tự động từ 1 Database chính (Primary — chuyên Ghi) sang 1 hoặc nhiều Database phụ (Replica — chuyên Đọc & dự phòng nóng).",
    "inApp": "MVP chưa cần (1 PostgreSQL 16 + `pg_dump` 2AM là chuẩn gọn); dùng khi lên quy mô lớn cần gánh hàng nghìn lượt đọc song song (hậu MVP).",
    "learnAt": {
      "id": "s02",
      "label": "Bài S2 (Cấp 2): Database Replication"
    },
    "flow": "Tự động sao chép dữ liệu từ máy DB chính sang máy phụ theo thời gian thực để tăng tốc đọc (`Read Replica`) hoặc dự phòng khi máy chính gặp sự cố."
  },
  {
    "key": "sharding",
    "term": "Sharding (Chia nhỏ dữ liệu sang nhiều máy)",
    "aliases": [
      "Sharding"
    ],
    "cat": "Mở rộng quy mô (Cấp 2)",
    "plain": "Kỹ thuật cắt ngang 1 bảng khổng lồ thành nhiều mảnh dữ liệu đặt trên nhiều máy chủ Database độc lập khi 1 máy chủ không còn đủ ổ đĩa/CPU (quy mô hàng chục triệu dòng).",
    "inApp": "KHÔNG dùng cho MVP (over-engineering nặng!) — chỉ cần biết khái niệm cho kiến thức nền System Design khi hệ thống đạt cỡ hàng chục triệu người dùng.",
    "learnAt": {
      "id": "s03",
      "label": "Bài S3 (Cấp 2): Database Sharding"
    },
    "flow": "Dựa vào khóa chia (VD: `user_id`) → bộ định tuyến tính ra đúng mảnh Shard chứa dữ liệu của user đó → chỉ đọc/ghi trên đúng máy Shard đó."
  },
  {
    "key": "circuit_breaker",
    "term": "Circuit Breaker (Cầu dao tự ngắt)",
    "aliases": [
      "Circuit Breaker"
    ],
    "cat": "Chịu lỗi quy mô lớn (Cấp 2)",
    "plain": "Cơ chế bảo vệ giống cầu dao điện bọc quanh lời gọi API bên thứ 3 (LLM API / MoMo): nếu đối tác lỗi liên tiếp thì tự ngắt tạm 30s trả lỗi nhanh, không để treo nghẽn cả hệ thống.",
    "inApp": "Hữu ích khi mở rộng gọi API LLM Trạm 4 hoặc cổng MoMo ở quy mô lớn (tạm thời trả về fallback/failed sạch sẽ khi đối tác sập mạng).",
    "learnAt": {
      "id": "s06",
      "label": "Bài S6 (Cấp 2): Circuit Breaker & Chống Sập Dây Chuyền"
    },
    "flow": "Gọi API ngoài lỗi quá ngưỡng → Cầu dao nhảy sang trạng thái `OPEN` (ngắt 30s trả fallback ngay) → hết 30s thử thả 1 request dò (`HALF-OPEN`) → sống lại thì đóng mạch bình thường."
  },
  {
    "key": "kafka",
    "term": "Kafka",
    "aliases": [
      "Kafka"
    ],
    "cat": "Hàng đợi siêu tải (Cấp 2)",
    "plain": "Nền tảng truyền phát sự kiện phân tán (Distributed Event Streaming) chịu tải hàng triệu tin nhắn/giây và lưu trữ nhật ký cho nhiều hệ thống cùng đọc song song.",
    "inApp": "Ta **chủ động KHÔNG chọn Kafka** cho MVP vì quá nặng RAM & phức tạp — **Redis 7 AOF (`LPUSH/BRPOP`)** gọn gấp 10 lần và vừa khít nhu cầu (Tab 02).",
    "learnAt": {
      "id": "s07",
      "label": "Bài S7 (Cấp 2): Event Streaming & Kafka"
    },
    "flow": "Hệ thống truyền sự kiện phân tán chịu hàng trăm nghìn tin/giây (hợp tập đoàn lớn) → dự án MVP tải nhẹ nên bỏ Kafka, dùng ngay Redis `LPUSH/BRPOP` cho gọn RAM & dễ vận hành."
  },
  {
    "key": "microservices",
    "term": "Monolith vs Microservices",
    "aliases": [
      "Microservices",
      "Monolith"
    ],
    "cat": "Kiến trúc tổ chức code",
    "plain": "**Monolith** gộp toàn bộ tính năng vào 1 tiến trình Backend; **Microservices** tách thành nhiều dịch vụ độc lập có DB riêng giao tiếp qua mạng.",
    "inApp": "Ta chọn **Modular Monolith** (điểm cân bằng hoàn hảo cho MVP <5 QPS): gọn nhẹ như Monolith nhưng chia ranh giới module sạch như Microservices (Tab 02).",
    "learnAt": {
      "id": "c0_arch",
      "label": "Bài 0.4: Bản Đồ 6 Kiến Trúc Backend (4 Trục)"
    },
    "flow": "Tách mỗi nghiệp vụ thành 1 server & DB độc lập (hợp đội >20 người) vs `Modular Monolith` (1 app chia ngăn sạch, hợp solo/team nhỏ MVP, chi phí & debug gọn gấp nhiều lần)."
  },
  {
    "key": "sync_async",
    "term": "Sync (Đồng bộ) vs Async (Bất đồng bộ)",
    "aliases": [
      "Async",
      "Sync"
    ],
    "cat": "Kiểu xử lý yêu cầu",
    "plain": "**Đồng bộ (Sync)** = gọi xong đứng chờ kết quả mới chạy tiếp; **Bất đồng bộ (Async)** = gửi phiếu việc rồi trả về ngay, phần nặng chạy ngầm rồi báo sau.",
    "inApp": "Đăng nhập/xem bài dùng **Sync** (<200ms); Upload file chạy AI 6–8 phút bắt buộc dùng **Async** (`HTTP 202` + Redis Queue + Push FCM) (Tab 06).",
    "learnAt": {
      "id": "c0_1",
      "label": "Bài 0.1 & Chương 3: Xử Lý Bất Đồng Bộ"
    },
    "flow": "`Sync` (Đồng bộ): gửi xong đứng chờ kết quả ngay (<1s như Login/Xem bài). `Async` (Bất đồng bộ): gửi xong nhận `202` đi làm việc khác, Worker xử lý nền xong báo lại qua `Push FCM`."
  },
  {
    "key": "enum",
    "term": "Enum (Danh sách giá trị cố định)",
    "aliases": [
      "Enum",
      "ENUM",
      "PostgreSQL ENUM"
    ],
    "cat": "Kiểu dữ liệu Database",
    "plain": "Kiểu dữ liệu liệt kê đóng trong PostgreSQL chỉ chấp nhận đúng tập giá trị đã khai báo sẵn, từ chối mọi giá trị gõ sai chính tả ngay ở tầng DB.",
    "inApp": "Dự án khóa chặt **8 kiểu ENUM** trong `001_schema.sql` (như `recording_status`, `content_type`, `question_type`, `order_status`...) — giải phẫu đủ ở **Tab 05**!",
    "learnAt": {
      "id": "c2_1",
      "label": "Bài 2.1: Thiết Kế Cột & Kiểu Dữ Liệu Enum"
    },
    "flow": "Kiểu danh sách giá trị cố định khóa cứng ngay ở tầng PostgreSQL (8 ENUM như `recording_status`, `order_status`) → code gõ sai chính tả trạng thái bị DB chặn lỗi ngay lập tức."
  },
  {
    "key": "pagination",
    "term": "Pagination (Phân trang dữ liệu)",
    "aliases": [
      "Cursor Pagination",
      "Pagination"
    ],
    "cat": "Tối ưu tải danh sách",
    "plain": "Kỹ thuật chia danh sách dài thành từng trang nhỏ (VD: mỗi lần lấy 20 dòng với `limit/offset` hoặc `cursor`) thay vì tải toàn bộ bảng trong 1 lần gọi.",
    "inApp": "Dùng cho API lấy danh sách môn học, danh sách buổi ghi âm và hàng trăm dòng `transcript_lines` để App mượt mà, không ngốn RAM điện thoại.",
    "learnAt": {
      "id": "c1_4",
      "label": "Bài 1.4: API Contract & Phân Trang"
    },
    "flow": "Chia danh sách dài (như 100 buổi ghi âm) thành từng trang nhỏ (`limit=20, offset=0`) khi gọi API `GET` → tránh tải 1 lần quá nặng gây giật App và nghẽn DB."
  },
  {
    "key": "healthcheck",
    "term": "Healthcheck (Kiểm tra nhịp tim)",
    "aliases": [
      "Healthcheck",
      "/api/v1/health"
    ],
    "cat": "Giám sát vận hành",
    "plain": "Endpoint kiểm tra sức khỏe tự động (như `GET /api/v1/health`) thử kết nối nhanh tới các kho phụ thuộc để xác nhận toàn dịch vụ còn sống khỏe.",
    "inApp": "FastAPI mở sẵn `GET /api/v1/health` kiểm sống cùng lúc **PostgreSQL + Redis + MinIO** (Khối 4 Tab 02 & `ghiam_backend` Tab 11).",
    "learnAt": {
      "id": "c6_2",
      "label": "Bài 6.2: Docker Healthcheck & Tự Khởi Động Lại"
    },
    "flow": "Đường dẫn kiểm tra nhịp tim (`GET /api/v1/health`) kiểm xem FastAPI + Postgres + Redis còn sống không → Docker/giám sát gọi định kỳ để tự phát hiện lỗi & khởi động lại."
  },
  {
    "key": "cookie",
    "term": "Cookie (Mẫu giấy nhớ trên trình duyệt)",
    "aliases": [
      "Cookie",
      "Cookies"
    ],
    "cat": "Lưu phiên trên Web",
    "plain": "Mẩu dữ liệu nhỏ trình duyệt Web tự lưu và tự gửi kèm mỗi request lên cùng tên miền; hay dùng giữ phiên đăng nhập Web (cần bật `HttpOnly`, `Secure`, `SameSite`).",
    "inApp": "App Mobile của mình dùng **JWT trong `SecureStore`** thay vì Cookie trình duyệt; biết rõ Cookie để phân biệt khi mở rộng Web Admin/Web App sau này.",
    "learnAt": {
      "id": "c4_1",
      "label": "Bài 4.1: So Sánh Cookie vs Bearer Token JWT"
    },
    "flow": "Mẩu dữ liệu nhỏ trình duyệt tự đính kèm khi gọi web → trên Mobile App không dùng Cookie mà lưu `JWT` an toàn trong `Expo SecureStore` và gửi qua header `Authorization`."
  },
  {
    "key": "hash_encrypt",
    "term": "Encoding · Encryption · Hashing",
    "aliases": [
      "Encryption",
      "Hashing",
      "Encoding",
      "Hash",
      "Base64",
      "MD5",
      "SHA-256"
    ],
    "cat": "3 Khái niệm mật mã dễ nhầm",
    "plain": "**Encoding** (Base64) chỉ đổi định dạng, ai cũng dịch ngược được; **Encryption** (HTTPS/AES) khóa bằng chìa để mở ngược lại; **Hashing** (Argon2) xay 1 chiều không dịch ngược được.",
    "inApp": "Phân biệt sống còn ở **Tab 08**: payload JWT chỉ là Base64 (không giấu bí mật trong đó), đường truyền dùng Encryption (TLS), còn mật khẩu bắt buộc Hashing (Argon2id)!",
    "learnAt": {
      "id": "c4_1",
      "label": "Bài 4.1: Phân Biệt Encoding · Encryption · Hashing"
    },
    "flow": "`Encoding` (Base64): đổi dạng hiển thị, ai cũng dịch ngược được. `Encryption` (TLS): mã hóa có khóa để giải mã lại. `Hashing` (Argon2id): băm 1 chiều không dịch ngược để lưu mật khẩu."
  },
  {
    "key": "salt",
    "term": "Salt (Muối ngẫu nhiên cho mật khẩu)",
    "aliases": [
      "Salt"
    ],
    "cat": "Bảo mật mật khẩu",
    "plain": "Chuỗi ký tự ngẫu nhiên duy nhất trộn thêm vào từng mật khẩu trước khi băm (Hash), giúp 2 người cùng đặt mật khẩu giống hệt nhau vẫn ra 2 mã băm khác hẳn nhau.",
    "inApp": "Thư viện **Argon2id** tự động sinh Salt ngẫu nhiên cho từng dòng `users.password_hash`, chống triệt để tấn công tra bảng Rainbow Table (Tab 08).",
    "learnAt": {
      "id": "c4_1",
      "label": "Bài 4.1: Hash Mật Khẩu + Salt"
    },
    "flow": "Chuỗi ký tự ngẫu nhiên riêng cho từng tài khoản được trộn vào mật khẩu trước khi băm Argon2id → 2 người đặt trùng mật khẩu vẫn cho ra 2 chuỗi hash hoàn toàn khác nhau."
  },
  {
    "key": "sla",
    "term": "Availability & SLA (Độ sẵn sàng 99.9%)",
    "aliases": [
      "Availability",
      "SLA"
    ],
    "cat": "Chỉ số vận hành hệ thống",
    "plain": "Service Level Agreement — bản cam kết định lượng về độ sẵn sàng (VD: `99.9%` = tối đa ~8.7 giờ chết/năm) hoặc tốc độ hoàn thành dịch vụ.",
    "inApp": "Chốt ngay ở **Tab 01**: App Ghi Âm cam kết **SLA xử lý AI ≤ 10 phút** cho 1 buổi giảng 90 phút và VPS sống 24/7 kể cả khi máy GPU nhà tắt (Tab 01, Tab 11).",
    "learnAt": {
      "id": "c0_3",
      "label": "Bài 0.3: Tư Duy Thiết Kế Chịu Lỗi & Availability"
    },
    "flow": "Cam kết chất lượng vận hành (VD: tốc độ xử lý AI `≤10 phút` cho buổi học 90p, VPS chạy 24/7) giúp chốt chỉ tiêu kỹ thuật khi chọn cấu hình VPS & đường ống AI."
  },
  {
    "key": "structured_log",
    "term": "Structured Log (Nhật ký hệ thống dạng JSON)",
    "aliases": [
      "Structured Log",
      "Log"
    ],
    "cat": "Theo dõi & Truy tìm lỗi",
    "plain": "Nhật ký hệ thống ghi theo định dạng JSON có cấu trúc cố định (`timestamp`, `level`, `request_id`, `user_id`, `error`) thay vì in dòng chữ tự do lộn xộn.",
    "inApp": "Bắt buộc dùng ở `backend/app/platform/logger.py` và `worker/` để truy vết lỗi kẹt AI, Webhook sai chữ ký HMAC hay lỗi DB trong vài giây.",
    "learnAt": {
      "id": "c6_2",
      "label": "Bài 6.2: Ghi Log Chuẩn & Giám Sát Hệ Thống"
    },
    "flow": "Ghi log hệ thống dạng JSON có sẵn trường (`timestamp`, `level`, `recording_id`, `error`) thay vì chữ rời rạc → khi gặp lỗi trên VPS lọc đúng mã `recording_id` ra nguyên nhân trong 5 giây."
  },
  {
    "key": "domain_subdomain",
    "term": "Domain & Subdomain (Tên miền chính & phụ)",
    "aliases": [
      "Subdomain",
      "Domain"
    ],
    "cat": "Địa chỉ Web",
    "plain": "**Domain** là tên miền chính (`ghiam.vn`); **Subdomain** là các nhánh tiền tố phía trước (`api.ghiam.vn`, `share.ghiam.vn`) dùng tách rõ từng khu vực dịch vụ.",
    "inApp": "Nginx trên VPS nhận nhiều Subdomain qua chung 1 cổng `:443`: `api.ghiam.vn` dẫn vào FastAPI, còn `share.ghiam.vn` dẫn vào Web Xem Link Chia Sẻ (GĐ 2).",
    "learnAt": {
      "id": "c1_1",
      "label": "Bài 1.1: Tên Miền, Subdomain & DNS"
    },
    "flow": "Tên miền chính (`app.vn`) và tên miền phụ (`api.app.vn`) trỏ qua DNS về IP VPS → Nginx dựa vào tên miền nhận được để dẫn vào đúng dịch vụ Web Share hay FastAPI."
  },
  {
    "key": "multipart",
    "term": "multipart/form-data",
    "aliases": [
      "multipart/form-data",
      "Multipart"
    ],
    "cat": "Cách gửi file qua HTTP",
    "plain": "Chuẩn đóng gói HTTP `multipart/form-data` cho phép gửi file nhị phân dung lượng lớn song song với các trường chữ thông thường trong cùng 1 request `POST`.",
    "inApp": "Mũi tên 1 trên **Tab 06**: App gửi `POST /api/v1/recordings/upload` dạng `multipart/form-data` chứa file `.m4a` + `subject_id` + `recorded_at` + `client_uuid`.",
    "learnAt": {
      "id": "c1_2",
      "label": "Bài 1.2: 4 Phần HTTP Request & Gửi File"
    },
    "flow": "Định dạng đóng gói `multipart/form-data` cho phép 1 yêu cầu `POST /upload` gửi kèm đồng thời file nhị phân `.m4a` nặng 15MB và các trường chữ (`subject_id`, `client_uuid`, `recorded_at`)."
  },
  {
    "key": "context_window",
    "term": "Context Window & TTFT (Giới hạn đọc & tốc độ phản hồi AI)",
    "aliases": [
      "Context Window",
      "TTFT"
    ],
    "cat": "Thông số chạy AI LLM",
    "plain": "**Context Window** là lượng văn bản tối đa (tính theo token) LLM đọc được trong 1 lần; **TTFT** (Time To First Token) là độ trễ tới khi AI nhả chữ đầu tiên.",
    "inApp": "Lý do ở **Tab 10 Bước 04** ta cắt bản chép lời 90 phút thành từng **khúc ≤ 15 phút** trước khi đưa vào Trạm 4 LLM để tránh bệnh 'Lost in the Middle' bỏ sót kiến thức.",
    "learnAt": {
      "id": "c5_2",
      "label": "Bài 5.2: Giới Hạn Ngữ Cảnh & Tối Ưu Tốc Độ AI"
    },
    "flow": "Giới hạn số lượng chữ tối đa LLM đọc được trong 1 lần gọi → Trạm 4 chia bài theo khúc `≤15p` và GĐ 3 dùng RAG rút Top-K đoạn để không bao giờ vượt trần & tránh tốn tiền."
  },
  {
    "key": "rbac",
    "term": "RBAC (Phân quyền theo vai trò)",
    "aliases": [
      "RBAC"
    ],
    "cat": "Kiểm soát quyền hạn",
    "plain": "Role-Based Access Control — cơ chế kiểm soát quyền truy cập dựa trên vai trò người dùng (`Free`, `VIP`, `Admin`) thay vì viết if/else rời rạc từng người.",
    "inApp": "Kiểm tra quyền gói **Free vs VIP** (làn Queue ưu tiên, thi thử RAG 40–60 câu, hạn lưu audio 30 ngày) kết hợp kiểm quyền chủ sở hữu chống IDOR (Tab 01, Tab 09).",
    "learnAt": {
      "id": "c4_1",
      "label": "Bài 4.1: Xác Thực Danh Tính & Phân Quyền"
    },
    "flow": "Phân quyền theo vai trò tài khoản (VD: gói Free vs gói VIP vs Chủ gói Nhóm) → API kiểm vai trò từ DB/Cache trước khi mở tính năng nâng cao ở GĐ 2–4."
  },
  {
    "key": "story_map",
    "term": "Story Map (Bản đồ hành trình & cắt phạm vi tính năng)",
    "aliases": [
      "Story Map",
      "User Story Map"
    ],
    "cat": "Lập kế hoạch sản phẩm",
    "plain": "Là bản đồ lập kế hoạch sản phẩm: hàng trên cùng là các bước người dùng đi qua theo thời gian; các hàng dưới chia theo độ ưu tiên từ bản ra mắt đầu tiên (MVP) đến các giai đoạn mở rộng sau.",
    "inApp": "• Chính là **Tab 01** — chốt gọn 12 Task MVP (Đăng nhập & Môn → Thu âm 90p → 4 Tab AI & Tua loa) và đẩy Slide PDF, Thi thử, Thanh toán sang GĐ 2–5.",
    "learnAt": {
      "id": "c0_4",
      "label": "Bài 0.5 & Thực Hành Ch.0: Vẽ Tab 06 Story Map"
    },
    "tabTarget": {
      "pageId": "p06_story",
      "label": "Tab 01 · Story Map & Phạm Vi MVP"
    },
    "flow": "Bản đồ 2 chiều (Tab 01): trục ngang là hành trình người dùng từ đầu tới cuối kỳ, trục dọc là độ ưu tiên — vạch 1 đường đỏ `Release Cut` chốt rõ việc làm ngay ở MVP vs làm sau."
  },
  {
    "key": "top_down",
    "term": "Top-Down (Học từ toàn cảnh xuống chi tiết)",
    "aliases": [
      "Top-Down"
    ],
    "cat": "Phương pháp học hệ thống",
    "plain": "Phương pháp học và thiết kế đi từ bức tranh tổng thể (tòa nhà làm gì, gồm mấy khối) xuống dần chi tiết từng phòng, từng dòng code.",
    "inApp": "Chính là mạch bố trí **Tab 01 → Tab 12** của dự án: từ Story Map → Architecture 9 khối → DB 6 Cụm → từng cột 19 bảng → từng luồng động & AI → Deployment!",
    "learnAt": {
      "id": "c0_1",
      "label": "Bài 0.1: Bức Tranh Toàn Cảnh 6 Mảnh Ghép"
    },
    "flow": "Phương pháp học & thiết kế từ bức tranh tổng thể (Story Map → C4 Container → 6 Cụm DB) rồi mới soi sâu xuống từng luồng, từng cột SQL và từng dòng code."
  },
  {
    "key": "ssh_nat",
    "term": "SSH & NAT",
    "aliases": [
      "SSH",
      "NAT",
      "CGNAT"
    ],
    "cat": "Kết nối & Mạng máy chủ",
    "plain": "**SSH** là giao thức điều khiển dòng lệnh máy chủ từ xa có mã hóa; **NAT/CGNAT** là cơ chế router/nhà mạng chia sẻ 1 Public IP cho nhiều máy khiến ngoài Internet không gọi ngược vào được.",
    "inApp": "Dùng SSH quản trị Cloud VPS Ubuntu, và vì Wi-Fi nhà dính NAT/CGNAT nên PC GPU ở Zone 3 phải **chủ động gọi ra VPS** qua WireGuard VPN (Tab 11).",
    "learnAt": {
      "id": "c6_1",
      "label": "Bài 6.1: Vượt NAT Nhà Bằng WireGuard VPN"
    },
    "flow": "`SSH` là kênh dòng lệnh mã hóa để điều khiển Cloud VPS từ xa; `NAT` là cơ chế modem chia sẻ mạng nhà cho nhiều thiết bị bên trong."
  },
  {
    "key": "modular_monolith",
    "term": "Modular Monolith",
    "aliases": [
      "Modular Monolith",
      "Monolithic"
    ],
    "cat": "Kiến trúc Backend (Trục 1)",
    "plain": "Kiến trúc chạy chung 1 ứng dụng Backend duy nhất (`1 container FastAPI`) nhưng chia mã nguồn thành các ngăn nghiệp vụ độc lập (`auth/`, `subjects/`, `recordings/`, `system/`), mỗi ngăn làm chủ nhóm bảng DB riêng và cấm import chéo `repository.py`.",
    "inApp": "• Kiến trúc chuẩn cho toàn bộ `backend/app/` trong dự án `/home/khang/APP-GHI-AM` (Tab 02 & Tab 12): rất vừa sức 1 người làm nhanh mà vẫn đạt chuẩn kỹ sư chuyên nghiệp.",
    "learnAt": {
      "id": "c0_arch",
      "label": "Bài 0.4: Bản Đồ 6 Kiến Trúc Backend (4 Trục)"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (4 Trục Kiến Trúc)"
    },
    "flow": "Request vào đúng ngăn `router.py` → `service.py` (nếu cần dữ liệu ngăn khác, chỉ được gọi qua `service.py` của ngăn đó) → `repository.py` → PostgreSQL."
  },
  {
    "key": "event_driven",
    "term": "Event-Driven (Hướng sự kiện)",
    "aliases": [
      "Event-Driven"
    ],
    "cat": "Kiến trúc giao tiếp (Trục 2)",
    "plain": "Kiến trúc tách luồng xử lý bằng hàng đợi trung gian: bên tạo việc chỉ phát ra 1 sự kiện/phiếu việc rồi thoát ngay, bên xử lý nền tự lắng nghe kéo về làm độc lập.",
    "inApp": "• Thể hiện qua trục **FastAPI → Redis Queue → PC GPU Worker → Firebase FCM** (Tab 02 & Tab 06).",
    "learnAt": {
      "id": "c0_arch",
      "label": "Bài 0.4 & Chương 3: Hàng Đợi & Event-Driven"
    },
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence Upload 202 & AI"
    },
    "flow": "FastAPI phát phiếu việc vào Redis Queue (`LPUSH`) → trả ngay `HTTP 202` → GPU Worker nghe hàng đợi (`BRPOP`) kéo về chạy AI 6–8 phút rồi lưu DB & bắn FCM."
  },
  {
    "key": "layered_arch",
    "term": "Layered Architecture (Kiến trúc 3 tầng)",
    "aliases": [
      "Layered Architecture",
      "Layered",
      "Layered 3 tầng"
    ],
    "cat": "Tổ chức code bên trong (Trục 4)",
    "plain": "Cách chia code bên trong mỗi ngăn thành 3 tầng gọi đúng 1 chiều: `router.py` (tiếp HTTP/Pydantic) → `service.py` (luật nghiệp vụ + IDOR) → `repository.py` (truy vấn SQL).",
    "inApp": "• Áp dụng nhất quán trong cả 4 module MVP (`auth`, `subjects`, `recordings`, `system`) của `backend/app/` — AI hay người đọc vào đều biết chính xác logic nào nằm ở file nào (Tab 02).",
    "learnAt": {
      "id": "c0_arch",
      "label": "Bài 0.4: Bản Đồ 6 Kiến Trúc Backend (4 Trục)"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (4 Trục Kiến Trúc)"
    },
    "flow": "HTTP Request → `router.py` kiểm kiểu đầu vào → gọi `service.py` kiểm quyền & xử lý nghiệp vụ → gọi `repository.py` đọc/ghi Postgres → trả ngược kết quả lên `router.py`."
  },
  {
    "key": "bookmark",
    "term": "Bookmark (Đánh dấu mốc giây quan trọng)",
    "aliases": [
      "Bookmark",
      "bookmarks"
    ],
    "cat": "Tính năng App Mobile",
    "plain": "Giống như kẹp 1 tờ giấy đánh dấu trang vào cuốn sách — trong lúc đang thu âm, mỗi lần bấm Bookmark là App lưu lại đúng mốc giây hiện tại (ví dụ phút 34:12).",
    "inApp": "• Nằm trên màn hình thu âm 90 phút (`Task 10`) và gửi kèm khi upload để đánh dấu nổi bật trên màn hình 4 Tab (Tab 01 & Tab 07).",
    "learnAt": {
      "id": "c0_1",
      "label": "Tab 01"
    },
    "tabTarget": {
      "pageId": "p06_story",
      "label": "Tab 01 · Story Map (Ô 2 · Thu Âm 90p)"
    },
    "flow": "Nút đánh dấu 1 chạm ngay khi đang thu âm (hoặc lúc nghe lại) → gửi kèm mốc giây lưu vào bảng `flagged_segments` để khi ôn bài nhảy thẳng tới đoạn khó hiểu."
  },
  {
    "key": "foreground_service",
    "term": "Foreground Service (Dịch vụ chạy nền ưu tiên Android)",
    "aliases": [
      "Foreground Service",
      "Android Foreground Service"
    ],
    "cat": "Hệ điều hành Android",
    "plain": "Chế độ dịch vụ chạy nền ưu tiên cao của Android bắt buộc ghim 1 thông báo trên thanh trạng thái để hệ điều hành không dám giết app khi sinh viên tắt màn hình.",
    "inApp": "• Tính năng ưu tiên rủi ro số 1 ở **Task 10 (Tab 01 & Tab 07)** — bắt buộc kiểm thử thật trên máy Android!",
    "learnAt": {
      "id": "c0_1",
      "label": "Tab 01"
    },
    "tabTarget": {
      "pageId": "p06_story",
      "label": "Tab 01 · Story Map (Rủi Ro Số 1)"
    },
    "flow": "Sinh viên bấm Ghi âm → App bật `FOREGROUND_SERVICE_MICROPHONE` ghim thông báo `'Đang ghi âm...'` → khóa màn hình 90p Android vẫn giữ mic thu âm liên tục không ngắt."
  },
  {
    "key": "spaced_repetition",
    "term": "Spaced Repetition (Lặp lại ngắt quãng)",
    "aliases": [
      "Spaced Repetition"
    ],
    "cat": "Thuật toán học tập (GĐ 3)",
    "plain": "Thuật toán khoa học tự tính thời điểm tối ưu để nhắc ôn lại đúng câu bạn hay làm sai (VD: sau 1 ngày → 3 ngày → 7 ngày) ngay trước lúc não sắp quên.",
    "inApp": "Dùng ở **GĐ 3** (**Tab 01**, **Tab 05**): lưu ngày hẹn ôn ở cột `question_responses.next_review_at` để Cron **8:00 AM** tự bắn thông báo nhắc học.",
    "learnAt": {
      "id": "c2_4",
      "label": "Tab 05"
    },
    "tabTarget": {
      "pageId": "p02b_db_ext",
      "label": "Tab 05 · DB Mở Rộng (Cụm 6 · Nhắc Ôn)"
    },
    "flow": "Phương pháp nhắc ôn tập giãn dần khoảng cách ngày (GĐ 3) → sai câu nào hệ thống hẹn `next_review_at` ngắn, đúng thì giãn dài ra; Cron 8:00 AM bắn chuông nhắc ôn."
  },
  {
    "key": "mindmap",
    "term": "Mindmap (Sơ đồ tư duy dạng cây JSON)",
    "aliases": [
      "Mindmap",
      "mindmap_json"
    ],
    "cat": "Sản phẩm đầu ra AI",
    "plain": "Biểu diễn toàn bộ kiến thức buổi học thành 1 cây phân nhánh (Chủ đề gốc → Ý lớn → Ý nhỏ) lưu dưới cấu trúc JSON phân cấp.",
    "inApp": "Là 1 trong **4 Tab học tập** do Trạm 4 AI sinh ra, lưu gọn trong cột `ai_outputs.mindmap_json` kiểu `jsonb` (**Tab 01**, **Tab 04**).",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "Sơ đồ tư duy dạng cây phân nhánh lưu dưới dạng `mindmap_json` (JSONB) trong bảng `ai_outputs` → App đọc JSON vẽ thành cây kiến thức giúp sinh viên nhìn tổng quan 1 buổi học."
  },
  {
    "key": "release_cut",
    "term": "Release Cut & Scope Creep",
    "aliases": [
      "RELEASE CUT",
      "Release Cut",
      "Scope Creep"
    ],
    "cat": "Quản lý phạm vi dự án",
    "plain": "**Release Cut** là vạch đỏ khóa cứng phạm vi của phiên bản sắp ra mắt; **Scope Creep** là căn bệnh đang làm lại tự vẽ thêm tính năng ngoài kế hoạch khiến dự án trễ vô hạn.",
    "inApp": "Đường kẻ đỏ ngang giữa Slice 1 và Slice 2 trên **Tab 01 Story Map**, giúp bạn hoàn thành gọn **12 Task MVP** trước rồi mới mở GĐ 2–5.",
    "learnAt": {
      "id": "c0_1",
      "label": "Tab 01"
    },
    "tabTarget": {
      "pageId": "p06_story",
      "label": "Tab 01 · Story Map & Phạm Vi MVP"
    },
    "flow": "Đường vạch ranh giới trên Story Map (Tab 01): mọi thứ TRÊN vạch là phạm vi MVP làm ngay (12 Task), mọi thứ DƯỚI vạch để GĐ 2–5 — chặn bệnh `Scope Creep` phình tính năng làm mãi không xong."
  },
  {
    "key": "prd_brd",
    "term": "PRD / BRD (Tài liệu yêu cầu sản phẩm)",
    "aliases": [
      "PRD",
      "BRD",
      "BRD / PRD"
    ],
    "cat": "Tài liệu đầu vào",
    "plain": "**BRD** (Business Requirements) chốt bài toán kinh doanh & gói tiền; **PRD** (Product Requirements) chốt chi tiết tính năng, người dùng và cam kết SLA trước khi vẽ kiến trúc.",
    "inApp": "Là Ô số 1 trên **Tab 12 Master Map** (lưu trên Notion) — chốt bài toán sinh viên, SLA ≤ 10p và gói 149k/399k làm đầu vào cho **Tab 01**.",
    "learnAt": {
      "id": "c0_3",
      "label": "Tab 12"
    },
    "tabTarget": {
      "pageId": "p06_story",
      "label": "Tab 01 · Story Map & Phạm Vi MVP"
    },
    "flow": "Tài liệu đề bài gốc chốt bài toán sinh viên, các tính năng, chỉ tiêu tốc độ `≤10p` và bảng giá 4 gói — là căn cứ gốc để vẽ ra toàn bộ 12 Tab System Design."
  },
  {
    "key": "spa",
    "term": "SPA (Single Page Application)",
    "aliases": [
      "SPA",
      "Web Share"
    ],
    "cat": "Kiến trúc Web Frontend",
    "plain": "Ứng dụng Web tải giao diện 1 lần duy nhất rồi chỉ gọi API lấy JSON đổ dữ liệu vào trang mà không phải tải lại cả trang web (mượt như app).",
    "inApp": "Khối 2 trên **Tab 02** (GĐ 2): trang Web mở link chia sẻ `GET /api/v1/share/{token}` cho bạn cùng lớp xem tóm tắt mà không cần đăng nhập.",
    "learnAt": {
      "id": "c1_1",
      "label": "Tab 02"
    },
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 2 · Web Share)"
    },
    "flow": "Ứng dụng Web trang đơn (GĐ 2 — Web Share): tải khung trang 1 lần, gọi `GET /api/v1/share/{token}` lấy JSON vẽ nhanh 3 Tab bài học trên trình duyệt bạn bè mà không cần đăng nhập."
  },
  {
    "key": "android_ios",
    "term": "Android & iOS",
    "aliases": [
      "Android",
      "iOS"
    ],
    "cat": "Hệ điều hành di động",
    "plain": "Hai hệ điều hành điện thoại phổ biến nhất: Android (Samsung, Xiaomi, Oppo...) dễ cài file `.apk` test tự do; iOS (iPhone) yêu cầu máy Mac & tài khoản Apple Developer.",
    "inApp": "MVP ưu tiên **Android trước** (`Task 09–12`, build `.apk` test 4G thật) vì dễ cài thử cho 100 sinh viên nhanh nhất; mở rộng **iOS ở GĐ 2** (**Tab 01**).",
    "learnAt": {
      "id": "c0_1",
      "label": "Tab 01"
    },
    "flow": "2 hệ điều hành di động mục tiêu: MVP đóng gói chạy thật trên **Android** trước (dễ test `Foreground Service` 90p & cài trực tiếp), sang GĐ 2 xuất thêm **iOS** từ cùng bộ code Expo TS."
  },
  {
    "key": "securestore",
    "term": "SecureStore vs AsyncStorage",
    "aliases": [
      "SecureStore",
      "AsyncStorage"
    ],
    "cat": "Bảo mật lưu trữ trên điện thoại",
    "plain": "**SecureStore** lưu dữ liệu vào kho mã hóa cấp phần cứng của điện thoại (Android Keystore / iOS Keychain); còn **AsyncStorage** lưu chữ thường không mã hóa nên dễ bị đọc trộm.",
    "inApp": "Bắt buộc cất thẻ **JWT** vào `SecureStore` ngay sau khi đăng nhập (**Tab 02**, **Tab 08** `Task 09`), tuyệt đối cấm lưu JWT vào `AsyncStorage`!",
    "learnAt": {
      "id": "c4_1",
      "label": "Tab 08"
    },
    "flow": "`Expo SecureStore` lưu `JWT` trong két mã hóa phần cứng (Keystore/Keychain) thay vì `AsyncStorage` lưu chữ thường dễ bị đọc trộm khi máy bị root."
  },
  {
    "key": "deeplink",
    "term": "Deeplink (Liên kết mở thẳng App khác)",
    "aliases": [
      "Deeplink"
    ],
    "cat": "Tích hợp App Mobile",
    "plain": "Đường link đặc biệt (VD: `momo://...`) khi bấm vào trên điện thoại sẽ nhảy thẳng sang mở đúng màn hình thanh toán bên trong App ví đối tác.",
    "inApp": "Mũi tên 8–9 trên **Tab 08 Phần B (GĐ 4)**: App Ghi Âm nhận `pay_url` từ Server rồi mở Deeplink sang MoMo/VNPay — không bao giờ chạm thẻ/PIN của sinh viên!",
    "learnAt": {
      "id": "c4_2",
      "label": "Tab 08"
    },
    "flow": "Đường link đặc biệt mở thẳng vào 1 màn hình cụ thể trong App khác (VD: bấm thanh toán MoMo nhảy thẳng sang App MoMo, hoặc bấm thông báo FCM mở đúng buổi học vừa xong)."
  },
  {
    "key": "uvicorn",
    "term": "Uvicorn (ASGI Server chạy FastAPI)",
    "aliases": [
      "Uvicorn"
    ],
    "cat": "Máy chủ chạy Python",
    "plain": "Máy chủ web ASGI chạy trực tiếp ứng dụng Python `FastAPI` ở cổng nội bộ `:8000`, dùng vòng lặp sự kiện `Event Loop` để tiếp nhiều request đồng thời mà không bị nghẽn I/O.",
    "inApp": "Chạy bên trong container `ghiam_backend` trên cổng nội bộ `:8000` (`2–4 workers`) để xử lý đồng thời nhiều sinh viên nộp bài (**Tab 02**, **Tab 11**).",
    "learnAt": {
      "id": "c1_3",
      "label": "Tab 02"
    },
    "flow": "Nginx bơm HTTP tới cổng `:8000` → Uvicorn nhận socket mạng → đẩy vào hàm `async` của FastAPI → nhận kết quả trả lại Nginx."
  },
  {
    "key": "asyncpg",
    "term": "asyncpg (Driver Postgres bất đồng bộ)",
    "aliases": [
      "asyncpg"
    ],
    "cat": "Thư viện kết nối DB Python",
    "plain": "Thư viện driver kết nối PostgreSQL viết bằng C/Cython dành riêng cho Python `async/await` (nhanh gấp nhiều lần driver đồng bộ cũ).",
    "inApp": "Nằm trong `backend/app/platform/database.py` (`Task 01`, **Tab 02**) để nối FastAPI với PostgreSQL 16 nhanh gấp nhiều lần driver đồng bộ cũ.",
    "learnAt": {
      "id": "c1_3",
      "label": "Tab 02"
    },
    "flow": "`repository.py` gọi `await conn.fetch(...)` → asyncpg gửi câu SQL qua mạng Docker tới `postgres:5432` → trong lúc chờ đĩa DB, CPU tự phục vụ request khác → nhận dòng kết quả trả về."
  },
  {
    "key": "python",
    "term": "Python (Python 3.12)",
    "aliases": [
      "Python",
      "Python 3.12"
    ],
    "cat": "Ngôn ngữ lập trình Backend & AI",
    "plain": "Ngôn ngữ lập trình dễ đọc, hệ sinh thái số 1 thế giới về AI/Machine Learning và cực mạnh cho Backend Web nhờ FastAPI & Pydantic.",
    "inApp": "Dùng đồng bộ **Python 3.12** cho cả `backend/` (FastAPI + APScheduler) lẫn `worker/` (4 Trạm AI) giúp solo dev không phải nhảy qua lại nhiều ngôn ngữ (**Tab 11**).",
    "learnAt": {
      "id": "c1_3",
      "label": "Tab 02"
    },
    "flow": "Ngôn ngữ lập trình chính cho cả `FastAPI` Backend lẫn `PC GPU Worker` → dùng chung 1 ngôn ngữ & khuôn `Pydantic` giúp 1 người code xuyên suốt không phải đổi ngữ cảnh."
  },
  {
    "key": "http_range",
    "term": "HTTP Range (Tải một đoạn byte để tua âm thanh)",
    "aliases": [
      "HTTP Range"
    ],
    "cat": "Kỹ thuật phát Media Web",
    "plain": "Cơ chế chuẩn HTTP cho phép trình phát âm thanh yêu cầu tải đúng 1 khoảng byte cụ thể (VD: `Range: bytes=5000000-5500000`) thay vì tải lại cả file từ đầu.",
    "inApp": "• Kết hợp với `Presigned URL` của MinIO giúp tính năng **Chạm chữ nào loa tua đúng câu đó** phản hồi gần như tức thì (Tab 06).",
    "learnAt": {
      "id": "c3_1",
      "label": "Tab 06"
    },
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence Upload 202 & AI"
    },
    "flow": "Sinh viên bấm vào câu ở phút 45 → App gửi `GET Presigned URL` kèm header `Range` → MinIO cắt đúng đoạn byte phút 45 trả về mã `HTTP 206 Partial Content` → loa phát tức thì (<1s)."
  },
  {
    "key": "lpush_brpop",
    "term": "LPUSH & BRPOP (Lệnh Hàng Đợi Redis)",
    "aliases": [
      "LPUSH",
      "BRPOP",
      "LPUSH/BRPOP"
    ],
    "cat": "Lệnh Redis Queue",
    "plain": "Cặp lệnh hàng đợi chuẩn của Redis: `LPUSH` đẩy phần tử vào đầu danh sách, `BRPOP` đứng chờ thụ động (không tốn CPU) và rút từng phần tử ở cuối danh sách (đúng thứ tự đến trước làm trước FIFO).",
    "inApp": "• **FastAPI** gọi `LPUSH` ngay sau khi cất xong file `.m4a` vào MinIO (Tab 06 bước 3).\n• **PC GPU Worker** gọi `BRPOP` để rút đúng 1 bài mỗi lượt khi card đồ họa rảnh (Tab 06 bước 6).",
    "learnAt": {
      "id": "c3_1",
      "label": "Tab 06"
    },
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence Upload 202 & AI"
    },
    "flow": "FastAPI gọi `LPUSH queue:ai job_json` → phiếu nằm trong Redis → PC GPU rảnh gọi `BRPOP queue:ai 0` → rút đúng 1 phiếu ra chạy AI."
  },
  {
    "key": "exponential_backoff",
    "term": "Exponential Backoff & Retry Storm",
    "aliases": [
      "Exponential Backoff",
      "Backoff",
      "Retry Storm"
    ],
    "cat": "Kỹ thuật chống quá tải khi thử lại",
    "plain": "Thuật toán tự thử lại khi rớt mạng bằng cách tăng dần thời gian nghỉ sau mỗi lần thất bại (`10s → 30s → 2p`) để đỡ hao pin máy khách và tránh spam server.",
    "inApp": "• Chạy trong vòng lặp tự đẩy bù file âm thanh từ `SQLite` khi giảng đường chập chờn sóng 4G (**Tab 09 Luồng A**).",
    "learnAt": {
      "id": "c4_3",
      "label": "Tab 09"
    },
    "tabTarget": {
      "pageId": "p07_flow",
      "label": "Tab 09 · Flowchart Offline 4G & IDOR"
    },
    "flow": "App gửi file gặp lỗi mạng → đợi `10s` thử lại → vẫn lỗi đợi `30s` → vẫn lỗi đợi `2p` → khi có sóng gửi nhận `HTTP 202` thì dừng vòng lặp & xóa nháp SQLite."
  },
  {
    "key": "zero_raw_audio",
    "term": "Zero Raw Audio (Chặn tuyệt đối âm thanh gốc)",
    "aliases": [
      "Zero Raw Audio"
    ],
    "cat": "Luật bảo vệ bản quyền (GĐ 2)",
    "plain": "Chính sách bảo mật ở GĐ 2 (Web Share công khai): máy chủ cắt bỏ 100% file ghi âm gốc (`audio_url`) lẫn lời giảng thô (`transcript_lines`), chỉ trả nội dung AI đã tổng hợp.",
    "inApp": "• Áp dụng ở **Khối 2 (Web Share SPA · GĐ 2)** và **Tab 09 Luồng B**: chỉ trả Tóm tắt, Mindmap & Câu hỏi ôn tập.",
    "learnAt": {
      "id": "c4_3",
      "label": "Tab 09"
    },
    "tabTarget": {
      "pageId": "p07_flow",
      "label": "Tab 09 · Flowchart Offline 4G & IDOR"
    },
    "flow": "Bạn cùng lớp mở `GET /api/v1/share/{token}` → FastAPI chỉ `SELECT ai_outputs` & `recording_questions` → tuyệt đối không tạo Presigned URL và không trả `transcript_lines`."
  },
  {
    "key": "http_codes",
    "term": "Mã lỗi HTTP 401 · 403 · 404 · 500 · 5xx",
    "aliases": [
      "401",
      "403",
      "404",
      "500",
      "5xx",
      "HTTP 401",
      "HTTP 403",
      "HTTP 404",
      "HTTP 500",
      "400 Bad Request",
      "200 OK",
      "504",
      "Timeout 504",
      "HTTP 504",
      "400",
      "200"
    ],
    "cat": "Mã trạng thái HTTP chuẩn",
    "plain": "`200 OK` = thành công · `202` = đã nhận vào hàng đợi · `400` = dữ liệu sai/giả mạo · `401` = chưa đăng nhập / JWT sai · `403` = sai quyền (chặn IDOR) · `404` = không tìm thấy · `500/5xx` = lỗi server · `504` = Gateway Timeout (chờ quá 60s bị cắt).",
    "inApp": "Dùng khắp **Tab 06, 08, 09**: chặn IDOR trả `403`, sai chữ ký HMAC trả `400`, link share rác trả `404`, còn gặp `5xx` thì App Offline kích hoạt Backoff thử lại!",
    "learnAt": {
      "id": "c4_3",
      "label": "Tab 09"
    },
    "flow": "Mã phản hồi chuẩn giúp App biết ngay chuyện gì xảy ra: `200/201/202` (OK/Đã nhận) · `401` (Chưa/hết hạn JWT) · `403` (Cấm xem bài người khác IDOR) · `404` (Không thấy) · `500` (Lỗi Server)."
  },
  {
    "key": "ttl",
    "term": "TTL (Time To Live — Thời gian tự hết hạn)",
    "aliases": [
      "TTL",
      "Redis TTL"
    ],
    "cat": "Quản lý vòng đời dữ liệu tạm",
    "plain": "Tham số hạn giờ tự hủy (Time To Live — tính bằng giây) gắn lên mỗi khóa trong Redis để tự động xóa khi hết hạn, chống tràn RAM và hết hạn phiên đăng nhập.",
    "inApp": "Dùng lưu **Refresh Token** trong Redis kèm TTL ở **Tab 08** (`Task 02`): khi sinh viên bấm Đăng xuất, xóa khóa đó trong Redis là thu hồi phiên đăng nhập tức thì!",
    "learnAt": {
      "id": "c4_1",
      "label": "Tab 08"
    },
    "flow": "Backend gọi `SET refresh:{jti} user_id EX 604800` → Redis tự đếm ngược 7 ngày → hết giờ Redis tự xóa khóa, thẻ Refresh tự mất hiệu lực."
  },
  {
    "key": "crud",
    "term": "CRUD (Create · Read · Update · Delete)",
    "aliases": [
      "CRUD"
    ],
    "cat": "4 Thao tác dữ liệu cơ bản",
    "plain": "Viết tắt 4 thao tác nền tảng trên mọi tài nguyên: **Create** (`POST` tạo mới), **Read** (`GET` xem), **Update** (`PATCH/PUT` sửa), **Delete** (`DELETE` xóa).",
    "inApp": "Task 03 xây trọn bộ **CRUD Môn học & Từ điển thuật ngữ** (`POST/GET/PATCH/DELETE /api/v1/subjects`) kèm khóa kiểm chủ sở hữu chống IDOR.",
    "learnAt": {
      "id": "c1_3",
      "label": "Tab 02"
    },
    "flow": "4 thao tác dữ liệu nền tảng (`Create` tạo mới · `Read` đọc · `Update` sửa · `Delete` xóa) ánh xạ trực tiếp thành `POST / GET / PATCH / DELETE` trên các module `subjects/` và `recordings/`."
  },
  {
    "key": "audio_formats",
    "term": "Định dạng âm thanh .m4a (AAC) · .opus · .wav",
    "aliases": [
      ".m4a",
      ".opus",
      ".wav",
      "AAC",
      "m4a",
      "opus"
    ],
    "cat": "Chuẩn nén âm thanh",
    "plain": "`.wav` là âm thanh thô không nén (90p nặng ~500MB); `.m4a` (mã hóa **AAC 24–32kbps**) và `.opus` là chuẩn nén chuyên giọng nói giảm dung lượng ~30 lần xuống chỉ **~15MB** mà AI vẫn nghe rõ.",
    "inApp": "Bước 1 Luồng A trên **Tab 09** & Khối 1 **Tab 02**: nén ngay trên điện thoại trước khi cất SQLite hoặc upload qua Nginx (≤100MB).",
    "learnAt": {
      "id": "c4_3",
      "label": "Tab 09"
    },
    "flow": "Thu âm xong nén ngay thành `.m4a` (AAC `24–32kbps`, chỉ ~15MB cho 90 phút thay vì `.wav` ~900MB) để gửi qua 4G nhanh dưới 10 giây và tiết kiệm ổ MinIO."
  },
  {
    "key": "happy_path",
    "term": "Happy Path (Luồng suôn sẻ lý tưởng)",
    "aliases": [
      "Happy Path"
    ],
    "cat": "Thuật ngữ kiểm thử & thiết kế",
    "plain": "Kịch bản mọi thứ diễn ra trơn tru không có lỗi mạng, không sai dữ liệu, không sập điện; kỹ sư luôn thiết kế Happy Path trước rồi bọc nhánh lỗi (`ALT` / Break-It Test) sau.",
    "inApp": "Nhánh `8a–9a` trên **Tab 06** và đường `uploading → queued → processing → done` trên **Tab 07** là Happy Path (99% bài giảng đi qua).",
    "learnAt": {
      "id": "c3_2",
      "label": "Tab 07"
    },
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence Upload 202 & AI"
    },
    "flow": "Kịch bản chạy suôn sẻ từ đầu tới cuối không gặp lỗi nào (có 4G → upload 202 → AI chạy 6p xong → bắn FCM) — khi thiết kế phải vẽ thêm nhánh lỗi (`ALT` / mất mạng / cúp điện)."
  },
  {
    "key": "try_except_kill9",
    "term": "try/except · finally · kill -9",
    "aliases": [
      "try/except",
      "try / except",
      "finally",
      "kill -9"
    ],
    "cat": "Xử lý lỗi & Hệ điều hành",
    "plain": "`try/except` bắt lỗi phần mềm để hạ cánh an toàn; khối `finally` luôn chạy cuối cùng (dù thành công hay lỗi) để dọn rác; còn `kill -9` (hoặc cúp điện) là lệnh giết nóng tiến trình ngay lập tức khiến `except` & `finally` KHÔNG KỊP chạy!",
    "inApp": "Chính vì `kill -9` / cúp điện PC GPU không chạy kịp `except` nên **Tab 07** PHẢI có **Cron 5p trên VPS** cứu kẹt `>15p`, còn **Tab 10** dùng `finally` xóa sạch `/tmp` sau mỗi bài!",
    "learnAt": {
      "id": "c3_2",
      "label": "Tab 07"
    },
    "tabTarget": {
      "pageId": "p04_state",
      "label": "Tab 07 · State Machine & Tự Cứu Hộ"
    },
    "flow": "Khối `try/except/finally` trong Worker bắt lỗi chuyển `status='failed'` và luôn xóa rác `/tmp`; còn nếu PC cúp điện/bị `kill -9` không kịp chạy `except`, Cron VPS 5p sẽ cứu bài kẹt `>15p`."
  },
  {
    "key": "tmp_dir",
    "term": "Thư mục /tmp (Kho tạm trên ổ SSD)",
    "aliases": [
      "/tmp"
    ],
    "cat": "Hệ điều hành Linux",
    "plain": "Thư mục lưu file tạm thời trên ổ cứng máy tính để chương trình giải nén/xử lý cục bộ tốc độ cao, bắt buộc phải tự dọn sau khi dùng xong tránh đầy ổ.",
    "inApp": "PC GPU ở **Tab 10** & **Tab 11** tải file `.m4a` từ MinIO về `/tmp` để VAD/PhoWhisper đọc, xong việc khối `finally` lập tức xóa sạch!",
    "learnAt": {
      "id": "c5_1",
      "label": "Tab 10"
    },
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow 4 Trạm AI"
    },
    "flow": "Thư mục tạm `/tmp` trên SSD PC GPU chứa file `.m4a` tải về để chạy 4 Trạm AI → bắt buộc đặt lệnh xóa trong khối `finally` để không đầy ổ đĩa sau vài chục buổi học."
  },
  {
    "key": "zero_trust",
    "term": "Zero Trust & Mạng Nội Bộ Kín",
    "aliases": [
      "Zero Trust",
      "Internal Network"
    ],
    "cat": "An ninh hạ tầng",
    "plain": "Triết lý bảo mật 'không mặc định tin bất kỳ kết nối nào từ bên ngoài': đóng kín toàn bộ các kho dữ liệu bên trong mạng riêng, thu hẹp cửa tiếp xúc Internet xuống mức tối thiểu.",
    "inApp": "Vòng chấm đứt **MẠNG DOCKER NỘI BỘ KÍN** trên **Tab 11**: chỉ `nginx :443` mở ra Internet, còn Postgres/Redis/MinIO/FastAPI ẩn kín 100%!",
    "learnAt": {
      "id": "c6_1",
      "label": "Tab 11"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (Mạng Kín VPS)"
    },
    "flow": "Nguyên tắc không tin bất kỳ kết nối nào mặc định: khóa kín mọi cổng nội bộ trong Docker, xác thực JWT ở mọi API riêng, kiểm IDOR ở mọi câu SQL và kiểm chữ ký HMAC ở Webhook."
  },
  {
    "key": "erd",
    "term": "ERD (Entity Relationship Diagram)",
    "aliases": [
      "ERD",
      "Physical ERD",
      "Conceptual ERD"
    ],
    "cat": "Loại sơ đồ Database",
    "plain": "Sơ đồ thực thể – liên kết thể hiện toàn bộ các bảng, cột, khóa chính/khóa ngoại và đường nối quan hệ (`1-1`, `1-N`, `N-N`) của cơ sở dữ liệu.",
    "inApp": "**Tab 03** là Conceptual ERD (toàn cảnh 6 Cụm), còn **Tab 04** & **Tab 05** là Physical ERD chi tiết từng cột & Index của cả 19 bảng.",
    "learnAt": {
      "id": "c2_1",
      "label": "Tab 03"
    },
    "flow": "Sơ đồ Thực thể – Quan hệ (`Conceptual ERD` Tab 03 · `Physical ERD` Tab 04–05) biểu diễn các bảng dữ liệu, cột, khóa chính/ngoại và quan hệ `1-1 / 1-N / N-N` trước khi chạy SQL."
  },
  {
    "key": "norm_123nf",
    "term": "Chuẩn hóa 1NF · 2NF · 3NF",
    "aliases": [
      "1NF",
      "2NF",
      "3NF",
      "1NF–3NF"
    ],
    "cat": "Nguyên lý thiết kế Database",
    "plain": "3 cấp quy tắc tách bảng sạch: **1NF** cấm nhét nhiều giá trị vào 1 ô; **2NF** mọi cột phụ thuộc trọn khóa chính; **3NF** cấm lưu lặp thông tin suy ra gián tiếp từ bảng khác.",
    "inApp": "Dạy kỹ ở **Tab 03**: lý do tách `subject_keywords` & `transcript_lines` thành bảng riêng (1NF) và KHÔNG lưu lặp `user_id` trong `recordings` (3NF)!",
    "learnAt": {
      "id": "c2_1",
      "label": "Tab 03"
    },
    "flow": "3 mức chuẩn hóa bảng SQL giúp không lặp dữ liệu trùng thừa và tránh lỗi sửa 1 chỗ quên chỗ khác — toàn bộ 19 bảng của dự án được thiết kế đạt chuẩn `3NF`."
  },
  {
    "key": "sql_verbs",
    "term": "Câu lệnh SQL: SELECT · INSERT · UPDATE · DELETE · JOIN · WHERE",
    "aliases": [
      "SELECT",
      "INSERT",
      "UPDATE",
      "DELETE",
      "JOIN",
      "WHERE",
      "CREATE TABLE",
      "CREATE INDEX"
    ],
    "cat": "Ngôn ngữ truy vấn SQL",
    "plain": "`SELECT` = đọc dữ liệu · `INSERT` = thêm dòng mới · `UPDATE` = sửa dòng · `DELETE` = xóa dòng · `JOIN` = ghép 2 bảng qua FK để tra cứu · `WHERE` = lọc đúng dòng thỏa điều kiện.",
    "inApp": "Xuất hiện liên tục ở **Tab 06–09**: `WHERE status='failed'` chống bấm đúp `/retry`, `WHERE status='pending'` chống cộng đúp VIP, `JOIN subjects` chống IDOR!",
    "learnAt": {
      "id": "c2_1",
      "label": "Tab 03"
    },
    "flow": "6 động từ cốt lõi trong `repository.py`: `SELECT` đọc · `INSERT` thêm · `UPDATE` sửa · `DELETE` xóa · `JOIN` nối bảng (VD `recordings JOIN subjects` kiểm IDOR) · `WHERE` lọc điều kiện."
  },
  {
    "key": "sql_constraints",
    "term": "Ràng buộc DB: UNIQUE · NOT NULL · NULL · DEFAULT",
    "aliases": [
      "UNIQUE",
      "NOT NULL",
      "NULL",
      "DEFAULT",
      "UQ",
      "NN"
    ],
    "cat": "Ràng buộc toàn vẹn Database",
    "plain": "`UNIQUE` (`[UQ]`) cấm 2 dòng trùng giá trị · `NOT NULL` (`[NN]`) cấm bỏ trống · `NULL` nghĩa là chưa có dữ liệu (khác `0` hay `\"\"`) · `DEFAULT` tự điền giá trị mặc định nếu không truyền.",
    "inApp": "Đóng khóa toàn vẹn ngay tầng Postgres trên **Tab 04–05**: `email [UQ,NN]`, `client_uuid [UQ]`, `ai_outputs.recording_id [UQ]` (ép quan hệ 1-1), `deactivated_at` cho phép `NULL`!",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "4 ràng buộc khóa cứng ở tầng DB: `UNIQUE` (chống trùng email/`client_uuid`), `NOT NULL` (cấm bỏ trống), `NULL` (cho phép rỗng), `DEFAULT` (tự điền giá trị mặc định như `'uploading'`)."
  },
  {
    "key": "sql_types",
    "term": "Kiểu dữ liệu Postgres: varchar · text · int · decimal · boolean · timestamptz · date",
    "aliases": [
      "varchar",
      "text",
      "decimal(10,3)",
      "decimal(12,0)",
      "decimal(5,2)",
      "decimal",
      "boolean",
      "timestamptz",
      "timestamp",
      "float",
      "SERIAL",
      "BYTEA"
    ],
    "cat": "Kiểu dữ liệu PostgreSQL",
    "plain": "`varchar`/`text` lưu chuỗi chữ ngắn/dài · `int` số nguyên · `decimal(p,s)` số thập phân chính xác tuyệt đối (khác `float` bị lẻ) · `boolean` đúng/sai · `timestamptz` ngày giờ chuẩn múi giờ UTC · `date` chỉ ngày.",
    "inApp": "Giải phẫu chi tiết ở **Tab 04** & **Tab 05**: `decimal(10,3)` cho tua loa mili-giây, `decimal(12,0)` cho tiền VND 149k, `timestamptz` tránh lệch 7 tiếng giữa VPS và VN!",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "Các kiểu cột Postgres chọn đúng kích thước: `varchar/text` (chữ), `int` (số nguyên), `decimal(10,3)` (mốc mili-giây / tiền chính xác tuyệt đối), `boolean`, `timestamptz` (giờ có múi giờ UTC)."
  },
  {
    "key": "rel_card",
    "term": "Quan hệ bảng: 1-1 · 1-N · N-N",
    "aliases": [
      "1-1",
      "1-N",
      "N-N"
    ],
    "cat": "Quan hệ dữ liệu ERD",
    "plain": "`1-1`: 1 dòng A nối đúng 1 dòng B (`UNIQUE` trên FK) · `1-N`: 1 dòng cha nối nhiều dòng con · `N-N`: nhiều A nối nhiều B → bắt buộc tách bảng trung gian ở giữa.",
    "inApp": "Cốt lõi tư duy chia 19 bảng ở **Tab 03** — hiểu 3 quan hệ này là bạn tự thiết kế được DB cho mọi dự án khác sau này!",
    "learnAt": {
      "id": "c2_1",
      "label": "Tab 03"
    },
    "flow": "3 kiểu liên kết bảng trên ERD: `1-1` (`recordings` ↔ `ai_outputs`), `1-N` (1 `subject` có nhiều `recordings`), `N-N` (Gói Nhóm `subscriptions` ↔ `users` qua bảng trung gian `subscription_members`)."
  },
  {
    "key": "cuda",
    "term": "CUDA (Nền tảng chạy AI trên Card NVIDIA)",
    "aliases": [
      "CUDA",
      "RTX"
    ],
    "cat": "Phần cứng & Thư viện GPU",
    "plain": "Nền tảng tính toán song song của NVIDIA cho phép Python/PyTorch đẩy hàng nghìn phép tính mạng nơ-ron lên chạy trực tiếp trên card đồ họa RTX thay vì CPU.",
    "inApp": "Máy GPU nhà (Zone 3, RTX 8GB VRAM) chạy PhoWhisper & Qwen qua CUDA; khi lỗi nhánh `8b` (**Tab 06**) phải xả cache CUDA để không găm rác VRAM!",
    "learnAt": {
      "id": "c5_1",
      "label": "Tab 10"
    },
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow 4 Trạm AI & 8GB VRAM"
    },
    "flow": "Nền tảng của NVIDIA cho phép PyTorch/PhoWhisper/Qwen chạy trực tiếp trên nhân card đồ họa GPU thay vì CPU, rút thời gian xử lý 90p âm thanh từ hàng giờ xuống còn 6–8 phút."
  },
  {
    "key": "offset_map",
    "term": "Offset Map (Bảng quy đổi mốc giây gốc)",
    "aliases": [
      "Offset Map"
    ],
    "cat": "Kỹ thuật đồng bộ thời gian AI",
    "plain": "Bảng ánh xạ thời gian ghi lại quan hệ giữa mốc giây của file âm thanh *đã cắt im lặng* với mốc giây thật của *file ghi âm gốc*.",
    "inApp": "Trạm 1 Silero VAD lập `Offset Map`, Trạm 2 PhoWhisper cộng ngược lại để `transcript_lines` chạm chữ tua loa khớp từng mili-giây (**Tab 10**).",
    "learnAt": {
      "id": "c5_1",
      "label": "Tab 10"
    },
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow 4 Trạm AI"
    },
    "flow": "Trạm 1 cắt đoạn im lặng & lưu `Offset Map` → Trạm 2 bóc chữ ra mốc giây đã cắt → cộng bù theo `Offset Map` → ra đúng mốc mili-giây gốc để chạm chữ tua loa chuẩn 100%."
  },
  {
    "key": "ct2",
    "term": "CT2 (CTranslate2 Engine)",
    "aliases": [
      "CT2",
      "CTranslate2"
    ],
    "cat": "Tối ưu tốc độ AI",
    "plain": "Động cơ suy luận (inference engine) viết bằng C++ siêu tối ưu đứng sau `faster-whisper`, giúp chạy các mô hình Whisper nén `int8` nhanh gấp 4 lần và ăn ít VRAM hơn nhiều bản gốc.",
    "inApp": "Giúp Trạm 2 **PhoWhisper CT2 int8** bóc băng 90 phút chỉ tốn **~2.0GB VRAM** và hoàn thành cực nhanh trong giới hạn SLA ≤ 10p (**Tab 10**, **Tab 11**).",
    "learnAt": {
      "id": "c5_1",
      "label": "Tab 10"
    },
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow 4 Trạm AI"
    },
    "flow": "Engine tối ưu suy luận C++ (`CTranslate2`) nằm dưới `faster-whisper` giúp chạy PhoWhisper bản nén `INT8` nhanh gấp 4 lần và chỉ tốn ~2GB VRAM."
  },
  {
    "key": "temp_llm",
    "term": "Temperature (`temp=0.1` — Nhiệt độ sáng tạo của AI)",
    "aliases": [
      "temp=0.1",
      "temp=0.7"
    ],
    "cat": "Tham số điều khiển LLM",
    "plain": "Tham số từ `0.0 → 1.0` điều chỉnh độ 'bay bổng' của LLM: `temp` thấp (`0.0–0.1`) ép AI trả lời nghiêm túc, nhất quán, bám sát văn bản gốc; `temp` cao (`0.7+`) cho phép sáng tạo tự do.",
    "inApp": "Trạm 3 `Qwen2.5-7B` khóa chặt **`temp=0.1`** (**Tab 10**) để chỉ dọn từ đệm ('ờ, à') và thêm dấu câu, tuyệt đối không tự bịa kiến thức thầy không giảng!",
    "learnAt": {
      "id": "c5_1",
      "label": "Tab 10"
    },
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow 4 Trạm AI"
    },
    "flow": "Tham số độ ngẫu nhiên của LLM: đặt rất thấp (`temperature = 0.1`) ở Trạm 3 & 4 để AI bám sát 100% lời thầy cô giảng, không tự ý sáng tạo hay bịa thêm kiến thức."
  },
  {
    "key": "lost_in_middle",
    "term": "Lost in the Middle (Quên ý ở giữa bài dài)",
    "aliases": [
      "Lost in the Middle",
      "hallucination loop",
      "Type-safe"
    ],
    "cat": "Hiện tượng của mô hình AI",
    "plain": "Khi ném văn bản quá dài (VD: 15.000 chữ bài giảng 90p) vào LLM trong 1 lần, AI có xu hướng chỉ nhớ đầu và cuối còn bỏ sót chi tiết ở đoạn giữa.",
    "inApp": "Lý do ở **Tab 10 Bước 04** ta chia bài 90p thành từng **khúc ≤ 15 phút** đưa qua Trạm 4 Prompt V5 để giữ trọn độ chi tiết từ đầu tới cuối buổi!",
    "learnAt": {
      "id": "c5_2",
      "label": "Tab 10"
    },
    "flow": "Hiện tượng LLM đọc văn bản quá dài (90 phút giảng) hay quên chi tiết ở đoạn giữa → khắc phục ở Trạm 4 bằng cách cắt theo từng khúc `≤15 phút` rồi mới tổng hợp."
  },
  {
    "key": "backpropagation",
    "term": "Backpropagation (Ví dụ thuật ngữ chuyên ngành)",
    "aliases": [
      "Backpropagation"
    ],
    "cat": "Ví dụ từ điển môn học",
    "plain": "Thuật toán lan truyền ngược kinh điển trong môn Trí tuệ nhân tạo / Học sâu (Deep Learning) — thường rất khó để AI nghe tiếng Việt nhận ra nếu không mớm trước.",
    "inApp": "Ví dụ minh họa trên **Tab 01** cho tác dụng của bảng `subject_keywords`: thêm `'Backpropagation'`, `'Docker'` vào từ điển môn để PhoWhisper chép chuẩn 100%!",
    "learnAt": {
      "id": "c0_1",
      "label": "Tab 01"
    },
    "flow": "Ví dụ kinh điển của thuật ngữ chuyên ngành tiếng Anh lẫn trong bài giảng tiếng Việt → lưu sẵn vào `subject_keywords` để mớm cho PhoWhisper & Qwen viết đúng chính tả."
  },
  {
    "key": "containers_ghiam",
    "term": "6 Container VPS (ghiam_backend · ghiam_scheduler · ghiam_postgres · ghiam_redis · ghiam_minio)",
    "aliases": [
      "ghiam_backend",
      "ghiam_scheduler",
      "ghiam_postgres",
      "ghiam_redis",
      "ghiam_minio"
    ],
    "cat": "Hạ tầng Docker trên VPS",
    "plain": "Tên định danh nội bộ của 5 container lõi nằm kín sau Nginx trong mạng Docker Compose — các container gọi nhau trực tiếp bằng đúng tên này (VD: `ghiam_postgres:5432`).",
    "inApp": "Sơ đồ lắp đặt thực tế trên **Tab 11 Zone 2** (`Task 01` dựng 3 kho + `Task 12` bật đủ 6 container chạy 24/7 trên Cloud VPS).",
    "learnAt": {
      "id": "c6_1",
      "label": "Tab 11"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (6 Container VPS)"
    },
    "flow": "6 hộp Docker chạy chung trên Cloud VPS: `nginx` (mở `:443`), `ghiam_backend` (`:8000`), `ghiam_scheduler` (Cron 5p), `ghiam_postgres` (`:5432`), `ghiam_redis` (`:6379`), `ghiam_minio` (`:9000`)."
  },
  {
    "key": "pending_uploads",
    "term": "pending_uploads (Bảng hàng chờ SQLite trên điện thoại)",
    "aliases": [
      "pending_uploads"
    ],
    "cat": "Cơ chế Offline Mobile",
    "plain": "Bảng nhỏ nằm trong SQLite ngay trên bộ nhớ điện thoại chứa đường dẫn file `.m4a`, `subject_id`, `recorded_at`, `client_uuid` của các bài chưa gửi được lên Server.",
    "inApp": "Ô số 2 trên **Tab 07** & Luồng A **Tab 09** (`Task 10`): bảo hiểm chống mất bài giảng khi giảng đường tầng hầm mất sóng 4G!",
    "learnAt": {
      "id": "c4_3",
      "label": "Tab 09"
    },
    "tabTarget": {
      "pageId": "p07_flow",
      "label": "Tab 09 · Flowchart Offline 4G & IDOR"
    },
    "flow": "Bảng hàng chờ trong SQLite trên điện thoại lưu tạm file `.m4a` + `client_uuid` + `recorded_at` + Bookmark khi mất 4G → có sóng tự đồng bộ, nhận `HTTP 202` mới xóa."
  },
  {
    "key": "key_columns_special",
    "term": "Cột đặc biệt: client_uuid · updated_at · recorded_at · deactivated_at · share_token · push_token · error_message",
    "aliases": [
      "client_uuid",
      "updated_at",
      "recorded_at",
      "deactivated_at",
      "share_token",
      "push_token",
      "error_message",
      "next_review_at",
      "recording_number",
      "audio_url"
    ],
    "cat": "Cột trọng yếu trong 19 Bảng",
    "plain": "`client_uuid` chống nộp đúp Offline · `updated_at` cho Cron đo mốc kẹt `>15p` · `recorded_at` lưu giờ thu gốc · `deactivated_at` khóa mềm user · `share_token` link chia sẻ Web · `push_token` mã nhận FCM · `error_message` ghi lý do lỗi · `next_review_at` hẹn ôn 8:00 AM.",
    "inApp": "Được giải thích chi tiết từng cột ngay trên **Tab 04** (10 bảng MVP) & **Tab 05** (9 bảng Mở rộng).",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "Các cột vận hành sống còn: `client_uuid` (chống gửi trùng), `updated_at` (Cron cứu kẹt >15p), `recorded_at` (giờ thu thật), `deactivated_at` (xóa mềm), `share_token` (link Web Share), `push_token` (FCM), `error_message` (ghi lý do lỗi)."
  },
  {
    "key": "tbl_users",
    "term": "Bảng users (Cụm 1 · Định danh · MVP · auth/)",
    "aliases": [
      "users",
      "users"
    ],
    "cat": "Bảng DB (1/19 · Cụm 1)",
    "plain": "Bảng gốc lưu thông tin tài khoản người dùng (`id`, `email UQ`, `password_hash Argon2id`, `full_name`, `created_at`, `deactivated_at`).",
    "inApp": "Module `auth/` làm chủ (`Task 02`, **Tab 04**). Khi xóa nick chỉ điền `deactivated_at` (Xóa mềm) để giữ nguyên hóa đơn Cụm 5 (`RESTRICT`).",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "Đăng ký (`POST /auth/register`) tạo dòng mới + băm Argon2id → Đăng nhập so khớp mật khẩu cấp JWT → Khóa tài khoản cập nhật `deactivated_at` (xóa mềm)."
  },
  {
    "key": "tbl_user_devices",
    "term": "Bảng user_devices (Cụm 1 · Thiết bị FCM · MVP · auth/)",
    "aliases": [
      "user_devices",
      "user_devices"
    ],
    "cat": "Bảng DB (2/19 · Cụm 1)",
    "plain": "Bảng lưu mã nhận thông báo đẩy Firebase FCM (`push_token UQ`, `platform`) gắn với từng thiết bị điện thoại của người dùng.",
    "inApp": "Module `auth/` làm chủ (`Task 02`, **Tab 04** & **Tab 08**). Ghi bằng `ON CONFLICT (push_token) DO UPDATE` để đổi tài khoản trên cùng máy không lỗi trùng.",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "Đăng nhập xong App gửi `POST /devices` kèm `push_token` → Postgres `UPSERT` (chống trùng) → AI xong GPU Worker đọc `push_token` từ bảng này bắn FCM."
  },
  {
    "key": "tbl_subjects",
    "term": "Bảng subjects (Cụm 2 · Môn học · MVP · subjects/)",
    "aliases": [
      "subjects",
      "subjects"
    ],
    "cat": "Bảng DB (3/19 · Cụm 2)",
    "plain": "Bảng lưu danh sách môn học theo kỳ (`id`, `user_id FK+IDX`, `name`, `semester`) thuộc sở hữu của từng sinh viên.",
    "inApp": "Module `subjects/` làm chủ (`Task 03`, **Tab 04**). Là chốt kiểm quyền chủ sở hữu (`subjects.user_id == current_user.id`) chặn lỗ hổng IDOR!",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "Sinh viên tạo môn (`POST /subjects`) gắn `user_id` → Mọi thao tác đọc/sửa/xóa kiểm `AND user_id = current_user.id` chống IDOR → Xóa môn kéo xóa bài học (`CASCADE`)."
  },
  {
    "key": "tbl_subject_keywords",
    "term": "Bảng subject_keywords (Cụm 2 · Từ điển AI · MVP · subjects/)",
    "aliases": [
      "subject_keywords",
      "subject_keywords"
    ],
    "cat": "Bảng DB (4/19 · Cụm 2)",
    "plain": "Bảng lưu từ điển thuật ngữ chuyên ngành của từng môn (`subject_id`, `term`, `frequency`) kèm `UNIQUE(subject_id, term)` cấm trùng trong cùng 1 môn.",
    "inApp": "Module `subjects/` làm chủ (`Task 03`, **Tab 04**). GPU Worker kéo nạp vào `initial_prompt` của Trạm 2 PhoWhisper để chép đúng từ khó (**Tab 10**).",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "Sinh viên/hệ thống nạp từ chuyên ngành của môn → Khi PC GPU chạy Trạm 2 & Trạm 3 AI, Worker đọc danh sách `term` từ bảng này mớm vào prompt sửa chữ chuẩn."
  },
  {
    "key": "tbl_recordings",
    "term": "Bảng recordings (Cụm 3 · TRÁI TIM MVP · recordings/)",
    "aliases": [
      "recordings",
      "recordings"
    ],
    "cat": "Bảng DB (5/19 · Cụm 3)",
    "plain": "Bảng trung tâm lưu mỗi buổi ghi âm: link MinIO (`audio_url`), độ dài giây, trạng thái `status` (5 ENUM), `client_uuid UQ`, `updated_at`, `error_message`, `share_token UQ`.",
    "inApp": "Module `recordings/` làm chủ (`Task 04–08`, **Tab 04**, **Tab 06**, **Tab 07**). Có `INDEX(status, updated_at)` cho Cron 5p quét cứu kẹt `>15p`!",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "Upload tạo dòng `status='uploading'` (+ `client_uuid`) → đẩy Redis đổi `'queued'` → GPU Worker đổi `'processing'` → xong đổi `'done'` (hoặc Cron 5p cứu kẹt về `'failed'`)."
  },
  {
    "key": "tbl_transcript_lines",
    "term": "Bảng transcript_lines (Cụm 3 · AI Core · MVP)",
    "aliases": [
      "transcript_lines",
      "transcript_lines"
    ],
    "cat": "Bảng DB (6/19 · Cụm 3)",
    "plain": "Bảng lưu từng dòng câu nói đã bóc băng và dọn sạch từ đệm theo thứ tự `order_index`, gắn chính xác mốc `start_time_seconds` và `end_time_seconds` kiểu `decimal(10,3)`.",
    "inApp": "Module `recordings/` làm chủ (**Tab 04**, **Tab 10**). Bị cắt sạch ở Server trong bộ lọc `Zero Raw Audio` khi chia sẻ link Web GĐ 2 (**Tab 09**).",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "GPU Worker chạy xong Trạm 1–3 → ghi toàn bộ các dòng câu + mốc mili-giây vào bảng này trong 1 ACID Tx → App mở bài chạm dòng nào lấy `start_time_seconds` tua loa ngay."
  },
  {
    "key": "tbl_ai_outputs",
    "term": "Bảng ai_outputs (Cụm 3 · AI Core · Quan hệ 1-1)",
    "aliases": [
      "ai_outputs",
      "ai_outputs"
    ],
    "cat": "Bảng DB (7/19 · Cụm 3)",
    "plain": "Bảng lưu gọn 3 trong 4 Tab kết quả AI (`summary_text`, `detail_text`, `mindmap_json jsonb`, `content_type`), ép quan hệ 1-1 bằng `recording_id [UQ]`.",
    "inApp": "GPU Worker ghi cùng 3 bảng AI khác trong **1 ACID Transaction** (**Tab 04**, **Tab 06** `Task 07`).",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "GPU Worker chạy xong Trạm 4 + KCS Pydantic → ghi đúng 1 dòng quan hệ 1-1 (`summary`, `detail`, `mindmap_json`) cùng ACID Tx → App đọc hiển thị 3 Tab học tập."
  },
  {
    "key": "tbl_recording_questions",
    "term": "Bảng recording_questions (Cụm 3 · AI Core · MVP)",
    "aliases": [
      "recording_questions",
      "recording_questions"
    ],
    "cat": "Bảng DB (8/19 · Cụm 3)",
    "plain": "Bảng lưu Tab thứ 4 gồm 5–10 câu hỏi ôn tập sau buổi học (`question_text`, `question_type` `mcq`/`essay`, `options_json jsonb`, `correct_answer`).",
    "inApp": "Sinh ra ở Trạm 4 AI (`Task 06–07`, **Tab 04**), hiển thị trên Tab 4 của App Mobile (`Task 11`) và được giữ lại trong link Web Share GĐ 2.",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "GPU Worker sinh bộ câu hỏi ôn tập ở Trạm 4 → ghi vào bảng này trong cùng ACID Tx → Sinh viên mở Tab Câu hỏi làm bài, đáp án lưu sang `question_responses`."
  },
  {
    "key": "tbl_flagged_segments",
    "term": "Bảng flagged_segments (Cụm 3 · AI Core · MVP)",
    "aliases": [
      "flagged_segments",
      "flagged_segments"
    ],
    "cat": "Bảng DB (9/19 · Cụm 3)",
    "plain": "Bảng đánh dấu các đoạn âm thanh bị ồn/mất tiếng (`start_time_seconds`, `end_time_seconds`, `reason`, `is_resolved boolean`) để AI không đoán mò.",
    "inApp": "Sinh ra từ Lỗi Mức B, C ở Trạm 4 AI (**Tab 04**, **Tab 10**); sinh viên nghe lại xong tick đổi `is_resolved = true`.",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "Sinh viên bấm Bookmark lúc thu âm (hoặc Trạm 4 AI gắn cờ đoạn nhiễu) → lưu mốc giây vào bảng này → Mở bài hiện dấu chấm nổi bật trên thanh phát để nghe lại."
  },
  {
    "key": "tbl_transcript_reports",
    "term": "Bảng transcript_reports (Cụm 3 · Báo lỗi · MVP)",
    "aliases": [
      "transcript_reports",
      "transcript_reports"
    ],
    "cat": "Bảng DB (10/19 · Cụm 3)",
    "plain": "Bảng lưu báo lỗi của sinh viên gắn thẳng vào đúng dòng `transcript_line_id` bị AI nghe nhầm kèm ghi chú sửa `note`.",
    "inApp": "Phục vụ nút **`[Báo sai]`** trên màn 4 Tab (`Task 07 & 11`, **Tab 04**) với 2 Index trên `transcript_line_id` và `reported_by_user_id`.",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "Sinh viên thấy câu bóc băng sai bấm `[Báo sai]` → ghi `transcript_line_id` + ghi chú vào bảng này → dùng làm dữ liệu cải thiện từ điển `subject_keywords`."
  },
  {
    "key": "tbl_slides",
    "term": "Bảng slides (Cụm 4 · Slide PDF · GĐ 2)",
    "aliases": [
      "slides",
      "slides"
    ],
    "cat": "Bảng DB (11/19 · Cụm 4)",
    "plain": "Bảng lưu thông tin file Slide PDF (`file_url` trên MinIO) đính kèm vào một buổi ghi âm (`recording_id FK`, `ON DELETE CASCADE`).",
    "inApp": "Tạo sẵn khung trong `001_schema.sql`, bắt đầu code tính năng ở **GĐ 2** (**Tab 05**).",
    "learnAt": {
      "id": "c2_4",
      "label": "Tab 05"
    },
    "flow": "GĐ 2: Sinh viên tải giáo trình PDF đính kèm buổi học → FastAPI cất file vào MinIO & ghi `file_url` vào bảng này → kích hoạt tách trang sang `slide_pages`."
  },
  {
    "key": "tbl_slide_pages",
    "term": "Bảng slide_pages (Cụm 4 · Slide PDF · GĐ 2)",
    "aliases": [
      "slide_pages",
      "slide_pages"
    ],
    "cat": "Bảng DB (12/19 · Cụm 4)",
    "plain": "Bảng tách từng trang Slide PDF (`page_number`) và nối `matched_segment_id → transcript_lines` bằng **`ON DELETE SET NULL`**.",
    "inApp": "Dùng ở **GĐ 2** (**Tab 03**, **Tab 05**) giúp sinh viên bấm xem trang slide nào loa tua đúng đoạn giảng trang đó!",
    "learnAt": {
      "id": "c2_4",
      "label": "Tab 05"
    },
    "flow": "GĐ 2: Tách file PDF thành từng trang (`page_number`) → khớp vào `matched_segment_id` của `transcript_lines` (nếu xóa câu giảng chỉ `SET NULL`, không mất trang slide)."
  },
  {
    "key": "tbl_exams",
    "term": "Bảng exams (Cụm 6 · Phòng Thi Thử RAG · GĐ 3)",
    "aliases": [
      "exams",
      "exams"
    ],
    "cat": "Bảng DB (16/19 · Cụm 6)",
    "plain": "Bảng đại diện cho mỗi bộ đề thi thử cuối kỳ được AI tổng hợp từ nhiều buổi học của cùng 1 môn (`subject_id FK`).",
    "inApp": "Dùng ở **GĐ 3** kết hợp Qdrant Vector DB sinh đề thi thử 40–60 câu (**Tab 05**).",
    "learnAt": {
      "id": "c2_4",
      "label": "Tab 05"
    },
    "flow": "GĐ 3: Sinh viên bấm tạo đề thi thử của 1 môn → tạo đợt thi mới trong bảng này → kéo câu hỏi tổng hợp từ nhiều buổi học vào `exam_questions`."
  },
  {
    "key": "tbl_exam_questions",
    "term": "Bảng exam_questions (Cụm 6 · Phòng Thi Thử RAG · GĐ 3)",
    "aliases": [
      "exam_questions",
      "exam_questions"
    ],
    "cat": "Bảng DB (17/19 · Cụm 6)",
    "plain": "Bảng chứa từng câu hỏi trong đề thi thử, kèm `source_recording_id` (`ON DELETE SET NULL`) nhớ câu đó lấy từ buổi giảng nào.",
    "inApp": "Dùng ở **GĐ 3** (**Tab 05**): nhờ `SET NULL`, xóa buổi học cũ vẫn không làm hỏng đề thi đã tạo.",
    "learnAt": {
      "id": "c2_4",
      "label": "Tab 05"
    },
    "flow": "GĐ 3: RAG rút ý trọng tâm từ 10–15 buổi học sinh 40–60 câu hỏi lưu vào bảng này (nếu xóa buổi học gốc chỉ `SET NULL` cột `source_recording_id`, giữ nguyên đề thi)."
  },
  {
    "key": "tbl_exam_results",
    "term": "Bảng exam_results (Cụm 6 · Kết quả & Chương yếu · GĐ 3)",
    "aliases": [
      "exam_results",
      "exam_results"
    ],
    "cat": "Bảng DB (18/19 · Cụm 6)",
    "plain": "Bảng lưu điểm số mỗi lần làm bài thi thử (`score decimal(5,2)`) và danh sách chương hay sai (`weak_chapters_json jsonb`).",
    "inApp": "Dùng ở **GĐ 3** (**Tab 05**) có Composite Index `(user_id, exam_id)` tra lịch sử thi cực nhanh.",
    "learnAt": {
      "id": "c2_4",
      "label": "Tab 05"
    },
    "flow": "GĐ 3: Sinh viên nộp bài thi thử → Server chấm điểm lưu `score` & khối JSON phân tích chương yếu (`weak_chapters_json`) để gợi ý ôn tập trúng chỗ hổng."
  },
  {
    "key": "tbl_question_responses",
    "term": "Bảng question_responses (Cụm 6 · Nhắc ôn 8:00 AM · GĐ 3)",
    "aliases": [
      "question_responses",
      "question_responses"
    ],
    "cat": "Bảng DB (19/19 · Cụm 6)",
    "plain": "Bảng nhật ký từng câu sinh viên trả lời đúng/sai (từ cả câu ôn 1 buổi lẫn đề thi thử) kèm mốc hẹn ôn `next_review_at` và Index kép `(user_id, next_review_at)`.",
    "inApp": "Nuôi thuật toán **Spaced Repetition** & Cron **8:00 AM** nhắc ôn mỗi sáng ở **GĐ 3** (**Tab 05**).",
    "learnAt": {
      "id": "c2_4",
      "label": "Tab 05"
    },
    "flow": "Mỗi câu sinh viên trả lời lưu đúng/sai & hẹn ngày `next_review_at` → Cron 8:00 AM tra Index `(user_id, next_review_at)` bắn thông báo nhắc ôn lại câu hay sai."
  },
  {
    "key": "tbl_orders",
    "term": "Bảng orders (Cụm 5 · Kế toán VIP · GĐ 4 · RESTRICT)",
    "aliases": [
      "orders",
      "orders"
    ],
    "cat": "Bảng DB (13/19 · Cụm 5)",
    "plain": "Bảng chứng từ hóa đơn thanh toán (`plan_type`, `amount decimal(12,0)`, `gateway`, `transaction_id UQ`, `status`), khóa `ON DELETE RESTRICT` với `users`.",
    "inApp": "Dùng ở **GĐ 4** (**Tab 05**, **Tab 08**): Webhook MoMo/VNPay chỉ cập nhật khi `WHERE status='pending'` để chống cộng tiền 2 lần.",
    "learnAt": {
      "id": "c2_4",
      "label": "Tab 05"
    },
    "flow": "GĐ 4: Bấm mua gói VIP tạo hóa đơn `pending` → Webhook MoMo kiểm HMAC + `Row Lock` đổi sang `paid` → cấm xóa user có đơn bằng `ON DELETE RESTRICT`."
  },
  {
    "key": "tbl_subscriptions",
    "term": "Bảng subscriptions (Cụm 5 · Gói VIP 1-1 · GĐ 4 · RESTRICT)",
    "aliases": [
      "subscriptions",
      "subscriptions"
    ],
    "cat": "Bảng DB (14/19 · Cụm 5)",
    "plain": "Bảng quản lý gói quyền VIP đang hiệu lực (`owner_user_id`, `order_id UQ` ép 1-1, `start_date`, `end_date`, `status`), tách riêng khỏi hóa đơn `orders`.",
    "inApp": "Tạo ra trong cùng ACID Transaction với `orders` ở **Tab 08 Phần B** — nhờ `order_id [UQ]`, 1 hóa đơn không bao giờ mở nhầm 2 gói!",
    "learnAt": {
      "id": "c2_4",
      "label": "Tab 05"
    },
    "flow": "GĐ 4: Trong cùng ACID Tx khi `orders` thành `paid` → tạo đúng 1 hợp đồng VIP (1-1 với `order_id`) kích hoạt ngày `start_date → end_date` (`ON DELETE RESTRICT`)."
  },
  {
    "key": "tbl_subscription_members",
    "term": "Bảng subscription_members (Cụm 5 · Gói Nhóm N-N · GĐ 4)",
    "aliases": [
      "subscription_members",
      "subscription_members"
    ],
    "cat": "Bảng DB (15/19 · Cụm 5)",
    "plain": "Bảng trung gian tách quan hệ N-N cho Gói Nhóm 399k (tối đa 4 sinh viên), dùng Khóa chính kép `PRIMARY KEY (subscription_id, user_id)`.",
    "inApp": "Dùng ở **GĐ 4** (**Tab 03**, **Tab 05**) có `INDEX(user_id)` kiểm nhanh sinh viên có đang hưởng VIP nhóm không.",
    "learnAt": {
      "id": "c2_4",
      "label": "Tab 05"
    },
    "flow": "GĐ 4 (Gói Nhóm): Chủ gói mua xong mời bạn vào nhóm → thêm cặp `(subscription_id, user_id)` vào bảng trung gian N-N này để cả nhóm dùng chung quyền VIP."
  },
  {
    "key": "https_443",
    "term": "HTTPS :443 (Cổng Web Mã Hóa Chuẩn Quốc Tế)",
    "aliases": [
      "HTTPS :443",
      "HTTPS (:443)",
      ":443",
      "0.0.0.0:80/443",
      "0.0.0.0:443",
      "80/443",
      ":80/443",
      ":80"
    ],
    "cat": "Cổng mạng chuẩn (Port)",
    "plain": "• **HTTPS** là chuẩn truyền dữ liệu Web có mã hóa ổ khóa (người ngồi chung Wi-Fi quán cà phê không đọc lén được).\n• **`:443`** là số cổng mặc định toàn cầu dành riêng cho HTTPS (như số nhà chuẩn để trình duyệt tự tìm tới).",
    "inApp": "• Là **cổng DUY NHẤT** mà Nginx mở ra Internet trên VPS (Tab 02 & Tab 11).\n• Mọi cổng bên trong (`:8000`, `:5432`, `:6379`, `:9000`) đều đóng kín hoàn toàn khỏi bên ngoài!",
    "learnAt": {
      "id": "c1_2",
      "label": "Tab 02"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (VPS Docker Kín)"
    },
    "flow": "App/Web/MoMo gửi gói HTTPS tới `:443` (cổng TCP duy nhất mở ra Internet) → Nginx mở khóa TLS, lọc 429/413 rồi chuyển vào mạng nội bộ Docker."
  },
  {
    "key": "port_8000",
    "term": "Cổng :8000 (Cổng nội bộ FastAPI / Uvicorn)",
    "aliases": [
      ":8000",
      "Uvicorn :8000",
      "FastAPI :8000",
      "fastapi:8000"
    ],
    "cat": "Cổng nội bộ Backend",
    "plain": "Số cổng nội bộ tiêu chuẩn nơi máy chủ Python **Uvicorn** lắng nghe để chạy code **FastAPI** — chỉ nhận yêu cầu do Nginx chuyển tiếp vào bên trong mạng Docker kín.",
    "inApp": "Nginx (`:443`) lọc spam & SSL xong sẽ chuyển tiếp (Proxy) request vào `ghiam_backend:8000` (**Tab 02**, **Tab 11**).",
    "learnAt": {
      "id": "c1_3",
      "label": "Tab 02"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (Cổng Nội Bộ VPS)"
    },
    "flow": "Nginx nhận gói sạch từ `:443` → gọi nội bộ `http://ghiam_backend:8000` bên trong mạng Docker kín (Internet ngoài tuyệt đối không chạm được cổng này)."
  },
  {
    "key": "port_5432",
    "term": "Cổng :5432 (Cổng mặc định PostgreSQL)",
    "aliases": [
      ":5432",
      "ghiam_postgres:5432"
    ],
    "cat": "Cổng nội bộ Database",
    "plain": "**`5432`** là số cổng mặc định chuẩn quốc tế của hệ quản trị cơ sở dữ liệu **PostgreSQL**. Luôn phải khóa kín trong mạng nội bộ Docker/VPN, cấm mở ra Internet!",
    "inApp": "Container `ghiam_postgres` chạy trên cổng nội bộ `:5432` (**Tab 02 Khối 8**, **Tab 11 Zone 2**).",
    "learnAt": {
      "id": "c6_1",
      "label": "Tab 11"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (Cổng Nội Bộ VPS)"
    },
    "flow": "FastAPI, Cron VPS và PC GPU (qua WireGuard VPN) gọi nội bộ tới `ghiam_postgres:5432` để đọc/ghi 19 bảng SQL — cổng khóa kín hoàn toàn khỏi Internet."
  },
  {
    "key": "port_6379",
    "term": "Cổng :6379 (Cổng mặc định Redis)",
    "aliases": [
      ":6379",
      "ghiam_redis:6379"
    ],
    "cat": "Cổng nội bộ Hàng đợi",
    "plain": "**`6379`** là số cổng mặc định chuẩn toàn cầu của **Redis** (đặt theo phím điện thoại đánh vần tên nữ diễn viên MERZ). Cực kỳ nguy hiểm nếu mở ra `0.0.0.0` vì bot quét Internet sẽ chiếm quyền trong vài giờ!",
    "inApp": "Container `ghiam_redis` chạy trên cổng nội bộ `:6379` để FastAPI `LPUSH` và PC GPU xuyên hầm VPN vào `BRPOP` (**Tab 02 Khối 5**, **Tab 11**).",
    "learnAt": {
      "id": "c6_1",
      "label": "Tab 11"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (Cổng Nội Bộ VPS)"
    },
    "flow": "FastAPI đẩy phiếu (`LPUSH`) & lưu Refresh Token, còn PC GPU (qua VPN) rút phiếu (`BRPOP`) tại `ghiam_redis:6379` — khóa kín hoàn toàn khỏi Internet."
  },
  {
    "key": "port_9000",
    "term": "Cổng :9000 (Cổng API Kho File MinIO)",
    "aliases": [
      ":9000",
      "ghiam_minio:9000"
    ],
    "cat": "Cổng nội bộ Kho File",
    "plain": "**`9000`** là số cổng chuẩn của **MinIO S3 API** dùng để tải lên (`PUT`) và phát lại (`GET` + HTTP Range) các file ghi âm `.m4a` và Slide PDF.",
    "inApp": "Container `ghiam_minio` (`chainguard/minio`) lắng nghe cổng nội bộ `:9000` giữ bucket `ghiam-audio` (**Tab 02 Khối 7**, **Tab 11**).",
    "learnAt": {
      "id": "c6_1",
      "label": "Tab 11"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (Cổng Nội Bộ VPS)"
    },
    "flow": "FastAPI tải `.m4a` lên & PC GPU tải `.m4a` về từ `ghiam_minio:9000`; còn App nghe tua loa qua Presigned URL được Nginx điều hướng an toàn."
  },
  {
    "key": "port_6333",
    "term": "Cổng :6333 (Cổng Qdrant Vector DB — GĐ 3)",
    "aliases": [
      ":6333"
    ],
    "cat": "Cổng nội bộ Vector DB",
    "plain": "**`6333`** là số cổng REST API mặc định của kho tìm kiếm ngữ nghĩa **Qdrant Vector DB**.",
    "inApp": "Container `ghiam_qdrant` (`:6333`) chưa bật ở MVP — chỉ bật từ **GĐ 3** để sinh đề thi thử 40–60 câu (**Tab 02**, **Tab 11**).",
    "learnAt": {
      "id": "c6_1",
      "label": "Tab 11"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (Cổng Nội Bộ VPS)"
    },
    "flow": "GĐ 3: Worker AI nhúng Vector bài giảng và truy vấn tìm Top-K đoạn trọng tâm tại `ghiam_qdrant:6333` bên trong mạng nội bộ kín."
  },
  {
    "key": "udp_51820",
    "term": "UDP :51820 (Cổng Đường Hầm WireGuard VPN)",
    "aliases": [
      "UDP :51820",
      ":51820"
    ],
    "cat": "Cổng mạng VPN",
    "plain": "**`51820`** là số cổng mặc định chuẩn của giao thức **WireGuard VPN** chạy trên giao thức **UDP** siêu tốc và mã hóa kín — không phản hồi bất kỳ gói tin nào không có đúng khóa bí mật (tàng hình trước hacker quét cổng!).",
    "inApp": "VPS mở đúng cổng `UDP :51820` để PC GPU ở nhà (Zone 3) chủ động gọi lên nối mạng LAN ảo xuyên qua CGNAT nhà mạng (**Tab 11**).",
    "learnAt": {
      "id": "c6_1",
      "label": "Tab 11"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (WireGuard VPN)"
    },
    "flow": "PC GPU nhà chủ động mở kết nối mã hóa 1 chiều tới cổng `UDP :51820` trên VPS → dựng đường hầm WireGuard xuyên qua rào CGNAT nhà mạng."
  },
  {
    "key": "ip_0000",
    "term": "0.0.0.0 (Mở lắng nghe toàn bộ card mạng / Internet)",
    "aliases": [
      "0.0.0.0"
    ],
    "cat": "Địa chỉ mạng Linux / Docker",
    "plain": "Địa chỉ đặc biệt mang nghĩa 'nhận kết nối đến từ TẤT CẢ các địa chỉ mạng của máy chủ, bao gồm cả Internet công cộng' (trái ngược với `127.0.0.1` chỉ nội bộ máy).",
    "inApp": "Luật thép trên **Tab 11**: CHỈ `nginx` được lắng nghe `0.0.0.0:80/443`; CẤM mở `0.0.0.0` cho Postgres `:5432`, Redis `:6379`, MinIO `:9000`!",
    "learnAt": {
      "id": "c6_1",
      "label": "Tab 11"
    },
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (Nginx 0.0.0.0:443)"
    },
    "flow": "Gắn `0.0.0.0:port` là mở lắng nghe mọi card mạng kể cả Internet → chỉ cho phép ở `Nginx :443` & `WireGuard :51820`; mọi dịch vụ lõi cấm bind `0.0.0.0` ra ngoài!"
  },
  {
    "key": "http_verbs",
    "term": "Động từ HTTP: GET · POST · PUT · PATCH",
    "aliases": [
      "GET",
      "POST",
      "PUT",
      "PATCH"
    ],
    "cat": "Giao tiếp REST API",
    "plain": "Các hành động chuẩn của giao thức HTTP: **`GET`** = đọc/xem dữ liệu (không sửa DB) · **`POST`** = gửi/tạo mới tài nguyên · **`PUT`** = ghi đè/đẩy trọn file lên kho · **`PATCH`** = sửa 1 vài trường.",
    "inApp": "Dùng khắp **Tab 06–09**: `POST /auth/login`, `POST /recordings/upload`, `PUT` đẩy `.m4a` vào MinIO, `GET /recordings/{id}` mở 4 Tab!",
    "learnAt": {
      "id": "c1_3",
      "label": "Tab 02"
    },
    "flow": "Gửi yêu cầu HTTP chọn đúng động từ: `GET` lấy danh sách/chi tiết · `POST` tạo mới/upload · `PATCH` cập nhật 1 phần (đổi tên, thử lại) · `DELETE` xóa."
  },
  {
    "key": "asgi",
    "term": "ASGI (Asynchronous Server Gateway Interface)",
    "aliases": [
      "ASGI"
    ],
    "cat": "Chuẩn Backend Python",
    "plain": "Chuẩn giao tiếp hiện đại cho Python Web cho phép xử lý hàng trăm kết nối đồng thời kiểu bất đồng bộ (`async/await`) thay vì chuẩn WSGI cũ chỉ xử lý từng cái một.",
    "inApp": "Chính nhờ chuẩn ASGI mà `Uvicorn + FastAPI + asyncpg` chạy cực mượt trên 1 VPS CPU nhỏ (**Tab 02**, **Tab 11**).",
    "learnAt": {
      "id": "c1_3",
      "label": "Tab 02"
    },
    "flow": "Chuẩn giao tiếp bất đồng bộ cho Python web hiện đại giúp `Uvicorn + FastAPI` xử lý song song hàng trăm kết nối đang chờ mạng/DB mà không bị khóa luồng."
  },
  {
    "key": "utc_tz",
    "term": "UTC (Giờ Chuẩn Quốc Tế · Việt Nam = UTC+7)",
    "aliases": [
      "UTC"
    ],
    "cat": "Thời gian hệ thống",
    "plain": "Múi giờ gốc tiêu chuẩn toàn cầu (`UTC+0`) mà mọi máy chủ Linux/VPS mặc định sử dụng; giờ Việt Nam nhanh hơn 7 tiếng (`UTC+7`).",
    "inApp": "Lý do 100% cột ngày giờ trong `001_schema.sql` dùng **`timestamptz`** (lưu chuẩn UTC) để Cron tính mốc kẹt `> 15 phút` không bị lệch 7 tiếng (**Tab 04**).",
    "learnAt": {
      "id": "c2_2",
      "label": "Tab 04"
    },
    "flow": "Mọi cột giờ trong Postgres dùng `timestamptz` lưu chuẩn giờ quốc tế `UTC` → tránh lệch giờ giữa VPS và điện thoại; khi hiển thị trên App mới tự đổi sang giờ Việt Nam (`UTC+7`)."
  },
  {
    "key": "alt_frame",
    "term": "Khung ALT (Alternative — Rẽ nhánh trên Sequence Diagram)",
    "aliases": [
      "ALT",
      "Khung ALT"
    ],
    "cat": "Ký hiệu Sơ đồ Sequence",
    "plain": "Khung hình chữ nhật chia đôi bằng nét đứt trên Sequence Diagram để biểu diễn 2 kịch bản thay thế nhau: nửa trên là **Nhánh Thành công (`8a`)**, nửa dưới là **Nhánh Gặp lỗi (`8b`)**.",
    "inApp": "Xuất hiện ở **Tab 06** (AI thành công `8a/9a` vs lỗi `ROLLBACK 8b/9b`) và **Tab 08** (Webhook khớp HMAC `11a` vs giả mạo chặn `400` `11b`).",
    "learnAt": {
      "id": "c3_1",
      "label": "Tab 06"
    },
    "flow": "Khung hình chữ nhật chia 2 ngăn trên Sequence Diagram (Tab 06, Tab 08) biểu diễn rẽ nhánh điều kiện: ngăn trên chạy khi hợp lệ/thành công, ngăn dưới chạy khi lỗi (`ROLLBACK` / trả `400`)."
  },
  {
    "key": "max_plus_1",
    "term": "buổi MAX+1 (Đánh số thứ tự buổi học tự tăng theo môn)",
    "aliases": [
      "MAX+1",
      "buổi MAX+1"
    ],
    "cat": "Logic nghiệp vụ Database",
    "plain": "Lấy số buổi lớn nhất hiện có trong cùng 1 môn rồi cộng thêm 1 (`MAX(recording_number) + 1`), kết hợp `UNIQUE(subject_id, recording_number)` để 2 lần nộp sát nhau không bao giờ trùng số buổi.",
    "inApp": "Bước 2 trên **Tab 06** & STATE 1 `uploading` trên **Tab 07** (`recordings.recording_number`).",
    "learnAt": {
      "id": "c3_1",
      "label": "Tab 06"
    },
    "flow": "Cách tự đánh số thứ tự buổi học trong từng môn (`Buổi 1, Buổi 2...`) bằng lấy số lớn nhất hiện có cộng 1, kẹp `UNIQUE(subject_id, recording_number)` chống trùng."
  },
  {
    "key": "http_header_payload",
    "term": "Header & Payload (Phong bì & Ruột gói tin HTTP/JWT)",
    "aliases": [
      "Header",
      "Authorization",
      "Payload",
      "payload"
    ],
    "cat": "Cấu trúc gói tin Web",
    "plain": "**Header** là phần thông tin đính kèm ngoài phong bì của HTTP request (như `Authorization: Bearer <JWT>` để xác thực, `Range: bytes=...` để tua loa); **Payload** là phần ruột dữ liệu chính gửi bên trong.",
    "inApp": "App kẹp thẻ JWT vào **Header `Authorization`** ở mọi API riêng tư (**Tab 06**, **Tab 08**), còn payload của JWT chỉ là Base64 nên tuyệt đối KHÔNG nhét mật khẩu vào!",
    "learnAt": {
      "id": "c4_1",
      "label": "Tab 08"
    },
    "flow": "Mọi gói HTTP/JWT gồm 2 phần: `Header` (nhãn phong bì: thẻ `Authorization`, `Content-Type`, `Range`) và `Payload/Body` (nội dung chính: JSON hoặc file `.m4a`)."
  },
  {
    "key": "timeout_concept",
    "term": "Timeout (Quá thời gian chờ cho phép)",
    "aliases": [
      "Timeout",
      "timeout"
    ],
    "cat": "Độ ổn định hệ thống",
    "plain": "Ngưỡng thời gian tối đa một bên chịu đứng chờ phản hồi trước khi chủ động cắt kết nối để tránh treo cứng tài nguyên mãi mãi.",
    "inApp": "Nginx/4G cắt HTTP sau ~60s (nên Upload phải trả `HTTP 202 <1s` chứ không chờ AI 8p — **Tab 06**); và Cron cứu hộ đặt mốc timeout **`> 15 phút`** cho bài kẹt trên PC GPU (**Tab 07**)!",
    "learnAt": {
      "id": "c3_2",
      "label": "Tab 07"
    },
    "flow": "Giới hạn thời gian chờ tối đa của kết nối mạng (thường 30–60s trên Nginx/4G) → quá hạn tự cắt trả `504` nên tác vụ AI 6–8p bắt buộc tách chạy nền qua `HTTP 202`."
  },
  {
    "key": "bruteforce",
    "term": "Brute-force (Tấn công thử dò vét cạn)",
    "aliases": [
      "brute-force",
      "Brute-force"
    ],
    "cat": "Tấn công bảo mật",
    "plain": "Kẻ xấu dùng chương trình tự động thử liên tục hàng nghìn mật khẩu hoặc hàng triệu đường link ngẫu nhiên mỗi giây cho tới khi đoán trúng.",
    "inApp": "Ta chặn triệt để brute-force bằng **Nginx Rate Limit** (cấm bấm nhanh) + **Argon2id** (làm chậm cực mạnh việc dò mật khẩu) + **UUID / `share_token` ngẫu nhiên dài** (**Tab 08**, **Tab 09**).",
    "learnAt": {
      "id": "c4_3",
      "label": "Tab 09"
    },
    "flow": "Kẻ xấu dùng tool thử hàng nghìn mật khẩu/mã liên tiếp vào API đăng nhập → chặn 2 lớp bằng `Rate Limit` trên Nginx (`HTTP 429`) và băm chậm `Argon2id` trong DB."
  },
  {
    "key": "kv_cache",
    "term": "KV Cache & CUDA Overhead (Bộ nhớ đệm phát sinh khi chạy AI)",
    "aliases": [
      "KV Cache",
      "overhead"
    ],
    "cat": "Quản lý VRAM GPU",
    "plain": "Ngoài dung lượng file trọng số của model AI (VD: 5.7GB), khi model thực sự đọc văn bản và sinh chữ nó cần thêm ~1–1.5GB VRAM cho bộ nhớ đệm ngữ cảnh (**KV Cache**) và bộ cấp phát PyTorch CUDA.",
    "inApp": "Chính là câu trả lời ăn điểm ở **Tab 10**: vì có KV Cache + overhead nên `2.0GB + 5.7GB = 7.7GB` vẫn NỔ `CUDA OOM` trên card 8GB nếu không tách `subprocess` xả Trạm 2!",
    "learnAt": {
      "id": "c5_1",
      "label": "Tab 10"
    },
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow 4 Trạm AI & 8GB VRAM"
    },
    "flow": "Bộ nhớ đệm tạm sinh thêm trong lúc LLM sinh chữ (cộng thêm ~1–1.5GB trên VRAM) → vì vậy Qwen 5.7GB cần xả sạch 2GB của PhoWhisper trước mới chạy lọt card 8GB."
  },
  {
    "key": "cve_sec",
    "term": "CVE (Mã lỗ hổng bảo mật công khai)",
    "aliases": [
      "CVE"
    ],
    "cat": "An ninh phần mềm",
    "plain": "Common Vulnerabilities and Exposures — danh mục chuẩn quốc tế đánh số các lỗ hổng bảo mật đã bị phát hiện trong phần mềm và Docker image.",
    "inApp": "Lý do **Tab 11** chọn image **`chainguard/minio`** tối giản (cắt hết công cụ thừa bên trong container) để giảm gần như về 0 số lượng lỗ hổng CVE!",
    "learnAt": {
      "id": "c6_1",
      "label": "Tab 11"
    },
    "flow": "Mã định danh các lỗ hổng bảo mật đã công bố trên phần mềm/thư viện → dùng ảnh Docker gọn (`Alpine/Slim`) và cập nhật phiên bản vá giúp giảm tối đa bề mặt bị khai thác."
  },
  {
    "key": "pdf_format",
    "term": "Slide PDF (Tài liệu trình chiếu bài giảng — GĐ 2)",
    "aliases": [
      "PDF",
      "Slide PDF"
    ],
    "cat": "Định dạng tài liệu",
    "plain": "Portable Document Format — định dạng tài liệu chuẩn giữ nguyên bố cục trang slide của giảng viên trên mọi thiết bị.",
    "inApp": "Ở **GĐ 2** (**Tab 03**, **Tab 05**): lưu file PDF trên MinIO và tách từng trang vào bảng `slides` / `slide_pages` để bấm trang slide nào loa tua đúng đoạn thầy giảng trang đó!",
    "learnAt": {
      "id": "c2_4",
      "label": "Tab 05"
    },
    "flow": "Tài liệu slide bài giảng (GĐ 2) tải lên cất vào MinIO → Server tách thành từng trang trong `slide_pages` và khớp với câu giảng của thầy cô."
  },
  {
    "key": "bitrate_24_32",
    "term": "24–32kbps (Tốc độ bit nén giọng nói siêu nhẹ)",
    "aliases": [
      "24–32kbps",
      "16kHz"
    ],
    "cat": "Thông số âm thanh",
    "plain": "Số kilobit dữ liệu cho mỗi giây âm thanh: nhạc lossless cần `320kbps+`, còn **giọng nói giảng bài** chỉ cần `24–32kbps` (tần số lấy mẫu `16kHz`) là AI nghe rõ từng chữ mà file nhẹ gấp 10–30 lần!",
    "inApp": "Giúp 90 phút giảng đường chỉ còn **~15MB** (`.m4a`/`.opus`) — gửi qua mạng 4G giảng đường cực nhanh và tiết kiệm ổ cứng MinIO (**Tab 02**, **Tab 09**).",
    "learnAt": {
      "id": "c4_3",
      "label": "Tab 09"
    },
    "flow": "Tốc độ bit nén tối ưu cho giọng nói (`24–32kbps` AAC `.m4a`): giọng vẫn rõ nét cho AI nghe nhưng cả buổi học 90p chỉ nặng ~15MB, gửi qua 4G mất vài giây."
  },
  {
    "key": "expo",
    "term": "Expo (Bộ công cụ dựng App React Native)",
    "aliases": [
      "Expo",
      "Expo Audio"
    ],
    "cat": "Công cụ làm App điện thoại",
    "plain": "Bộ công cụ và thư viện sẵn trên nền React Native cung cấp module mic thu âm, `expo-sqlite`, `expo-secure-store`, thông báo đẩy và công cụ build file cài đặt Android (`.apk/.aab`).",
    "inApp": "• Dùng để xây toàn bộ App Mobile trong thư mục `mobile/` (`Task 09–11`).\n• Hỗ trợ thu âm nền 90p (`Foreground Service`), nén `.m4a`, lưu tạm `SQLite` và nhận chuông `FCM` (Tab 01 & Tab 02).",
    "tabTarget": {
      "pageId": "p06_story",
      "label": "Tab 01 · Story Map (Rủi Ro Số 1)"
    },
    "flow": "Dev viết code TypeScript → dùng thư viện Expo gọi mic/SQLite/SecureStore → chạy `EAS Build` xuất app Android thật test khóa màn hình 90p."
  },
  {
    "key": "typescript",
    "term": "TypeScript (TS — JavaScript có kiểm tra kiểu dữ liệu)",
    "aliases": [
      "TypeScript",
      "TS",
      "Expo TS"
    ],
    "cat": "Ngôn ngữ lập trình App Mobile",
    "plain": "Với JavaScript thường, bạn gõ nhầm `recording.title` thành `recording.titl` thì tới lúc sinh viên mở App bấm vào mới bị sập màn hình. **TypeScript (`TS`)** bắt buộc khai báo rõ mỗi biến là chữ, số hay ngày giờ — gõ sai là VS Code gạch đỏ báo ngay lập tức!",
    "inApp": "• Toàn bộ giao diện & gọi API trong thư mục `mobile/` được viết bằng **Expo (TypeScript)** (`Task 09–11`) để khớp chặt 100% với JSON mà FastAPI trả về (Tab 01 & Tab 02).",
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 1 · App Mobile)"
    },
    "flow": "Phiên bản JavaScript có ép kiểu dữ liệu tĩnh dùng cho toàn bộ App Mobile Expo → bắt lỗi gõ sai tên trường JSON từ API ngay lúc đang viết code trước khi chạy máy."
  },
  {
    "key": "alembic",
    "term": "Alembic (Quản lý phiên bản bảng Database cho Python)",
    "aliases": [
      "Alembic",
      "Alembic Migration"
    ],
    "cat": "Quản lý phiên bản Database",
    "plain": "Công cụ quản lý phiên bản cấu trúc bảng Database (`Migration`) cho Python/PostgreSQL, ghi lại lịch sử từng thay đổi cột/bảng để đồng bộ an toàn giữa máy Dev và VPS.",
    "inApp": "• Dùng để áp dụng file `database/001_schema.sql` (19 bảng & 8 ENUM) ở **Task 01** và nâng cấp DB an toàn lên VPS ở **Task 12** (Tab 04 & Tab 11).",
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (Hộp 4 · PostgreSQL)"
    },
    "flow": "Đổi schema SQL → tạo file migration mới → chạy `alembic upgrade head` trên VPS → Postgres cập nhật đúng phần thay đổi mà giữ nguyên toàn bộ dữ liệu cũ."
  },
  {
    "key": "apscheduler",
    "term": "APScheduler (Thư viện đồng hồ hẹn giờ bằng Python)",
    "aliases": [
      "APScheduler"
    ],
    "cat": "Tự động hóa định kỳ",
    "plain": "**Advanced Python Scheduler** là thư viện Python gọn nhẹ giúp hẹn giờ chạy hàm code theo chu kỳ cố định (mỗi 5 phút, mỗi ngày lúc 2h sáng...) giống như Cron của Linux nhưng viết chung trong dự án Backend.",
    "inApp": "• Chạy độc lập trong hộp `ghiam_scheduler` trên VPS 24/7 (`Task 08` & `Task 12` · Tab 07 & Tab 11).",
    "tabTarget": {
      "pageId": "p04_state",
      "label": "Tab 07 · State Machine & Cron 5p"
    },
    "flow": "Thư viện hẹn giờ chạy ngay trong tiến trình Python (`ghiam_scheduler` trên VPS) để chạy định kỳ các tác vụ nền: cứu bài kẹt mỗi 5p, dọn file Free >30 ngày, nhắc ôn 8:00 AM."
  },
  {
    "key": "pg_dump",
    "term": "pg_dump (Lệnh sao lưu toàn bộ Database PostgreSQL)",
    "aliases": [
      "pg_dump"
    ],
    "cat": "Sao lưu & Khôi phục",
    "plain": "Là công cụ dòng lệnh chính chủ đi kèm PostgreSQL. Khi chạy `pg_dump`, nó xuất sạch cấu trúc bảng lẫn toàn bộ dữ liệu sinh viên ra 1 file dự phòng mà không cần dừng ứng dụng đang chạy.",
    "inApp": "• Hộp `ghiam_scheduler` tự chạy `pg_dump` nén file backup lúc **2h sáng** mỗi ngày trên VPS (Tab 11).",
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (Hộp 3 · Scheduler)"
    },
    "flow": "Tiện ích dòng lệnh chính chủ của PostgreSQL xuất toàn bộ 19 bảng & dữ liệu thành file sao lưu nén → chạy tự động lúc 2h sáng (Task 08) đề phòng hỏng ổ VPS."
  },
  {
    "key": "named_volume",
    "term": "Named Volume (Ổ đĩa đặt tên bền vững của Docker)",
    "aliases": [
      "Named Volume",
      "pg_data",
      "redis_data",
      "minio_data"
    ],
    "cat": "Ổ đĩa lưu trữ Docker",
    "plain": "Khi bạn chạy lại hoặc cập nhật code cho Container Docker, ruột bên trong Container sẽ bị làm mới lại từ đầu. Gắn **Named Volume** giống như chỉ định rõ 1 thư mục ổ cứng thật do Docker bảo vệ riêng.",
    "inApp": "• Khai báo 3 ổ đĩa trong `docker-compose.yml`: `pg_data` (19 bảng DB), `redis_data` (hàng đợi AOF) và `minio_data` (file ghi âm `.m4a` · Tab 11).",
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (3 Kho Dữ Liệu)"
    },
    "flow": "Ổ đĩa có đặt tên rõ ràng trong `docker-compose.yml` (`pg_data`, `redis_data`, `minio_data`) giúp tách dữ liệu khỏi container và dễ tìm sao lưu/khôi phục."
  },
  {
    "key": "cgnat",
    "term": "CGNAT (Rào cản IP dùng chung của nhà mạng Internet)",
    "aliases": [
      "CGNAT"
    ],
    "cat": "Mạng máy chủ & VPN",
    "plain": "Kỹ thuật nhà mạng chia sẻ chung 1 địa chỉ IP công khai cho nhiều hộ gia đình, khiến máy chủ VPS ngoài Internet không thể tự gọi thẳng về modem nhà bạn.",
    "inApp": "• Nhờ dùng **WireGuard VPN**, PC GPU ở nhà chủ động gọi lên VPS (1 chiều từ trong ra ngoài) nên vượt qua CGNAT êm ru mà không phải mở cổng modem nhà (Tab 11).",
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (WireGuard VPN)"
    },
    "flow": "Vì PC nhà nằm sau CGNAT (VPS gọi vào bị chặn) → PC GPU nhà chủ động gọi 1 chiều ra IP tĩnh của VPS qua `WireGuard UDP :51820` để mở thông đường hầm 2 chiều."
  },
  {
    "key": "prompt_injection",
    "term": "Prompt Injection (Đòn đánh lừa AI bằng lời nói)",
    "aliases": [
      "Prompt Injection"
    ],
    "cat": "An ninh AI (LLM Security)",
    "plain": "Vì AI đọc toàn bộ bản chép lời bài giảng như văn bản, kẻ xấu có thể chèn câu lệnh đánh lừa ngay trong lời nói. Chống **Prompt Injection** là bọc chặt dữ liệu người nói trong khung riêng và dặn AI chỉ được tóm tắt, cấm nghe theo mệnh lệnh bên trong bài giảng.",
    "inApp": "• Khóa chặt ngay trong **Trạm 4 (`Prompt V5` · `step4_llm_main.py`)** kết hợp kiểm duyệt khuôn đầu ra bằng `Pydantic` (Tab 10).",
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow (Trạm 4 Prompt V5)"
    },
    "flow": "Đòn tấn công nhét câu lệnh giả vào văn bản/lời nói để lừa LLM làm sai hướng dẫn gốc → giảm thiểu bằng cách tách rành mạch system prompt, ép `temp=0.1` và kiểm khuôn `Pydantic`."
  },
  {
    "key": "chunking",
    "term": "Chunking (Cắt nhỏ bài dài thành từng khúc)",
    "aliases": [
      "Chunking"
    ],
    "cat": "Kỹ thuật xử lý văn bản AI",
    "plain": "Nếu ném nguyên văn bản 90 phút (hàng chục nghìn chữ) vào AI trong 1 lần, AI sẽ bị bệnh **quên ý ở giữa** (`Lost in the Middle`). **Chunking** cắt bài theo chủ đề thành từng đoạn ngắn vừa sức đọc rồi mới tổng hợp lại.",
    "inApp": "• Áp dụng ngay trước **Trạm 4 (`Prompt V5`)** trên máy GPU: chia bài 90p thành từng khúc `≤ 15 phút` để 4 Tab đầu ra đầy đủ ý (Tab 10).",
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow (Cắt Khúc ≤ 15p)"
    },
    "flow": "Cắt bài giảng dài 90 phút thành các khúc ngắn (`≤15 phút` ở Trạm 4 để tránh quên ý giữa, hoặc các đoạn nhỏ ở GĐ 3 để nhúng vào Vector DB)."
  },
  {
    "key": "priority_queue",
    "term": "Priority Queue vs FIFO (Hàng đợi ưu tiên vs Đến trước làm trước)",
    "aliases": [
      "Priority Queue",
      "FIFO"
    ],
    "cat": "Hàng đợi công việc",
    "plain": "• **FIFO (First-In, First-Out):** Ai nộp bài trước thì máy GPU làm trước, công bằng theo thứ tự.\n• **Priority Queue:** Tách 2 làn xếp hàng (làn VIP & làn Free) — máy GPU luôn ưu tiên rút hết làn VIP trước rồi mới sang làn Free.",
    "inApp": "• **MVP:** Dùng 1 hàng đợi FIFO gọn nhẹ trên Redis.\n• **GĐ 4:** Nâng cấp thêm làn ưu tiên trên Redis cho sinh viên mua gói VIP 149k/399k (Tab 01 & Tab 02).",
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 5 · Redis 7)"
    },
    "flow": "Hàng đợi có làn ưu tiên: MVP dùng 1 hàng `FIFO` (đến trước làm trước); sang GĐ 4 thêm hàng `queue:vip` để PC GPU luôn `BRPOP` bài của khách VIP trước khách Free."
  },
  {
    "key": "s3_bucket",
    "term": "S3 & Bucket (Chuẩn kho chứa file & Thư mục gốc kín)",
    "aliases": [
      "S3",
      "Bucket",
      "bucket",
      "ghiam-audio"
    ],
    "cat": "Kho chứa file nặng",
    "plain": "• **S3 (Amazon S3 API):** Là chuẩn chung toàn cầu để phần mềm tải lên/tải xuống file nặng. Vì **MinIO** nói cùng ngôn ngữ chuẩn S3 nên sau này muốn đổi từ MinIO sang Amazon S3 hay Cloudflare R2 hầu như không phải sửa code!\n• **Bucket:** Là chiếc thùng/thư mục gốc chứa file bên trong MinIO.",
    "inApp": "• Toàn bộ file `.m4a` được cất trong bucket riêng `'ghiam-audio'` trên **MinIO (:9000)**, khóa kín không cho người ngoài tự tải (Tab 02 & Tab 11).",
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 7 · MinIO)"
    },
    "flow": "Chuẩn giao tiếp lưu trữ đối tượng (`S3 API`) tổ chức file theo từng thùng chứa gốc (`Bucket` như `ghiam-audio`) khóa kín private, dễ chuyển từ MinIO sang Cloudflare R2/AWS S3 không sửa code."
  },
  {
    "key": "router_service_repo",
    "term": "3 Tầng Code: router → service → repo (& platform/)",
    "aliases": [
      "router",
      "service",
      "repo",
      "platform/"
    ],
    "cat": "Tổ chức code Backend",
    "plain": "• **`router` (Lễ tân):** Nhận yêu cầu HTTP, kiểm khuôn dữ liệu đầu vào rồi trả JSON.\n• **`service` (Bộ não):** Xử lý luật nghiệp vụ (kiểm chủ bài, gọi MinIO, thả phiếu Redis).\n• **`repo` (Thủ kho):** Chỉ chạy câu lệnh đọc/ghi PostgreSQL.\n• **`platform/` (Đồ dùng chung):** Nơi đặt chung kết nối DB, Redis, MinIO, cấu hình & bảo mật JWT.",
    "inApp": "• Cấu trúc bắt buộc cho cả 4 ngăn MVP (`auth`, `subjects`, `recordings`, `system`) trong `backend/app/` (Tab 02 & Tab 12).",
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (4 Trục Kiến Trúc)"
    },
    "flow": "Luồng chạy 1 chiều trong từng ngăn Backend: `router.py` nhận HTTP/kiểm Pydantic → `service.py` chạy nghiệp vụ & kiểm IDOR → `repository.py` chạy SQL, dùng chung hạ tầng tại `platform/`."
  },
  {
    "key": "vietqr",
    "term": "VietQR (Mã QR chuyển khoản chuẩn ngân hàng Việt Nam)",
    "aliases": [
      "VietQR"
    ],
    "cat": "Thanh toán điện tử (GĐ 4)",
    "plain": "Là tiêu chuẩn mã QR liên ngân hàng của Việt Nam (NAPAS). Cổng thanh toán tự sinh mã QR chứa sẵn số tài khoản, số tiền chuẩn và nội dung đối soát tự động.",
    "inApp": "• Dùng ở **GĐ 4 (Tab 08 Phần B)** khi sinh viên nâng cấp gói Học kỳ 149k hoặc Gói Nhóm 399k qua MoMo / VNPay.",
    "tabTarget": {
      "pageId": "p03b_seq_auth",
      "label": "Tab 08 · Sequence Thanh Toán (GĐ 4)"
    },
    "flow": "GĐ 4: Mã QR chuyển khoản ngân hàng tự điền sẵn số tiền & nội dung mã đơn hàng → sinh viên quét xong ngân hàng/cổng trung gian bắn Webhook về chốt VIP tự động."
  },
  {
    "key": "initial_prompt",
    "term": "initial_prompt (Mớm trước từ vựng khó cho AI nghe giọng)",
    "aliases": [
      "initial_prompt"
    ],
    "cat": "Tối ưu độ chính xác AI",
    "plain": "Là tham số đặc biệt của mô hình nhận dạng giọng nói Whisper / PhoWhisper cho phép truyền vào một đoạn từ khóa gợi ý (như `Docker, Backpropagation, PostgreSQL`) trước khi bóc băng.",
    "inApp": "• Trạm 2 (`PhoWhisper` · `step2_asr.py`) lấy danh sách từ từ bảng `subject_keywords` nhét vào `initial_prompt` (Tab 04 & Tab 10).",
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow (Trạm 2 PhoWhisper)"
    },
    "flow": "Tham số mớm trước danh sách thuật ngữ chuyên ngành (`subject_keywords`) cho Trạm 2 PhoWhisper ngay lúc bắt đầu nghe audio → giảm hẳn lỗi phiên âm sai từ tiếng Anh kỹ thuật."
  },
  {
    "key": "silero_vad",
    "term": "Silero VAD (Bộ lọc cắt đoạn im lặng ở Trạm 1 AI)",
    "aliases": [
      "Silero VAD",
      "Silero"
    ],
    "cat": "Xử lý âm thanh AI",
    "plain": "Mô hình AI siêu nhẹ (~5MB, chạy trên CPU) phát hiện chính xác đoạn nào có tiếng giảng viên và đoạn nào là im lặng (`>500ms`) để cắt bỏ trước khi bóc băng.",
    "inApp": "• Chạy đầu tiên ở **Trạm 1 (`worker/step1_vad.py`)**: cắt khoảng lặng `> 0.5s`, gom cụm `≤ 20s` và lập bảng quy đổi `Offset Map` (Tab 10).",
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow (Trạm 1 Silero VAD)"
    },
    "flow": "File `.m4a` 90p vào Trạm 1 → Silero VAD cắt sạch khoảng im lặng, gom thành các cụm nói `≤20s` + lập bảng quy đổi `Offset Map` để trả lại đúng mốc mili-giây gốc."
  },
  {
    "key": "chainguard_alpine",
    "term": "Ảnh Docker Tối Giản (Alpine & Chainguard)",
    "aliases": [
      "Chainguard",
      "chainguard/minio",
      "Alpine",
      "alpine"
    ],
    "cat": "An ninh & Tối ưu Docker",
    "plain": "• **Alpine (`-alpine`):** Bản Linux siêu gọn chỉ vài chục MB (như `nginx:1.27-alpine`, `postgres:16-alpine`, `redis:7-alpine`).\n• **Chainguard (`chainguard/minio`):** Bản đóng gói tối giản chuyên bảo mật, loại bỏ cả trình gõ lệnh thừa để hacker có đột nhập cũng không có công cụ phá.",
    "inApp": "• Dùng cho các container trên VPS trong `docker-compose.yml` ở **Task 01 & Task 12** (Tab 11).",
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (VPS Docker Kín)"
    },
    "flow": "Các bản ảnh Docker nền tối giản (chỉ vài chục MB thay vì hàng trăm MB) bỏ hết công cụ thừa giúp build nhanh, nhẹ ổ VPS và ít lỗ hổng bảo mật."
  },
  {
    "key": "vector_db",
    "term": "Vector & Vector DB (Tìm kiếm theo ý nghĩa)",
    "aliases": [
      "Vector",
      "Vector DB"
    ],
    "cat": "Kho tìm kiếm cho AI (GĐ 3)",
    "plain": "Tìm kiếm thường chỉ tìm chữ giống hệt (gõ *'bộ nhớ tạm'* sẽ không ra đoạn có chữ *'RAM'*). **Vector DB** (như `Qdrant`) chuyển câu nói thành tọa độ ý nghĩa — câu nào cùng ý thì đứng gần nhau, tìm cực chuẩn!",
    "inApp": "• Dành riêng cho **GĐ 3 (Thi thử 40–60 câu cả môn)** với hộp `ghiam_qdrant (:6333)` — chưa bật ở MVP để tiết kiệm RAM VPS (Tab 02 & Tab 11).",
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (Hộp 7 · Qdrant GĐ 3)"
    },
    "flow": "Kho lưu trữ chuyên biệt cho các dãy số Vector (`Qdrant` ở GĐ 3) cho phép tìm nhanh các đoạn bài giảng gần nghĩa nhất với câu hỏi/chương cần ra đề thi."
  },
  {
    "key": "auth_term",
    "term": "Auth (Xác thực & Phân quyền người dùng)",
    "aliases": [
      "Auth",
      "Authentication",
      "Authorization"
    ],
    "cat": "Bảo mật tài khoản",
    "plain": "• **Authentication (Xác thực):** Kiểm tra email + mật khẩu để xác nhận *'Bạn đúng là sinh viên Khang'* → cấp thẻ `JWT`.\n• **Authorization (Phân quyền):** Kiểm tra xem sinh viên Khang có quyền mở bài học X hay không (chống xem trộm `IDOR`).",
    "inApp": "• Toàn bộ nằm trong ngăn `backend/app/auth/` (**Task 02** · Tab 08 Phần A) và hình thoi kiểm chủ môn ở **Tab 09 Luồng B**.",
    "tabTarget": {
      "pageId": "p03b_seq_auth",
      "label": "Tab 08 · Sequence Auth JWT"
    },
    "flow": "Gồm 2 bước nối tiếp: **Xác thực (`Authentication`)** kiểm bạn là ai (Argon2id → cấp JWT, sai trả `401`) và **Phân quyền (`Authorization`)** kiểm bạn có quyền chạm vào bài này không (chống IDOR, sai trả `403`)."
  },
  {
    "key": "request_response",
    "term": "Request & Response (Cặp Hỏi – Đáp qua mạng)",
    "aliases": [
      "Request",
      "Response",
      "request",
      "response"
    ],
    "cat": "Giao tiếp Client – Server",
    "plain": "• **Request (Yêu cầu):** Tin nhắn App gửi lên Server (gồm địa chỉ URL, thẻ `JWT`, dữ liệu hoặc file `.m4a`).\n• **Response (Phản hồi):** Tin nhắn Server trả về kèm mã kết quả (`200 OK`, `202 Accepted`, `403 Forbidden`...) và nội dung JSON.",
    "inApp": "• Mọi mũi tên giữa App Mobile → Nginx → FastAPI trên **Tab 02, Tab 06, Tab 08** đều là các cặp Request / Response này!",
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Client – Server)"
    },
    "flow": "Cặp giao tiếp cơ bản trên mạng: Client gửi `Request` (URL + Header + Body) → Server xử lý → trả về `Response` (Mã HTTP `200/202/401/403` + JSON kết quả)."
  },
  {
    "key": "be_fe_deploy",
    "term": "Lộ trình 5 Nhóm · 12 Task MVP (INFRA NỀN → BE → AI → FE → INFRA PROD)",
    "aliases": [
      "BE",
      "FE",
      "DEPLOY"
    ],
    "cat": "Quy trình làm dự án MVP",
    "plain": "Quy trình triển khai chuẩn **5 Nhóm · 12 Task MVP** trong `AGENTS.md`: dựng hạ tầng nền trước, làm Backend → AI Worker → Mobile App → rồi mới đóng gói Infra Production (Nginx/SSL).",
    "inApp": "• Khóa chuẩn trong `AGENTS.md` và **Tab 12 · Master Map**.\n• Dựng Docker 3 kho + 19 bảng ngay Task 01 để Backend, AI và Mobile bám cùng 1 hợp đồng dữ liệu!",
    "tabTarget": {
      "pageId": "p00_master",
      "label": "Tab 12 · Master Map (12 Task Code Thật)"
    },
    "flow": "`INFRA NỀN (Task 01)` → `BE lõi (Task 02–04)` → `AI Worker & lưu 4 bảng (Task 05–07)` → `Cron & Backup (Task 08)` → `FE Android (Task 09–11)` → `INFRA PROD VPS + VPN (Task 12)`."
  },
  {
    "key": "cache_aside",
    "term": "Cache-Aside (Chiến lược đọc Cache phổ biến nhất)",
    "aliases": [
      "Cache-Aside",
      "cache-aside",
      "Lazy Loading Cache"
    ],
    "cat": "Cấu trúc Cache",
    "plain": "Chiến lược đọc Cache phổ biến nhất: code ứng dụng tự hỏi Redis trước, trượt thì tự xuống PostgreSQL đọc rồi nạp ngược bản sao lên Redis kèm hạn giờ `TTL`.",
    "inApp": "Sẵn sàng áp dụng trên **Redis 7 (Khối 5 · Tab 02)** cho trang **Web Share (GĐ 2)** và trạng thái **gói VIP (GĐ 4)**.",
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture (Khối 5 Redis)"
    },
    "flow": "`GET key` ở Redis → `HIT` trả luôn (~1ms) | `MISS` → `SELECT` Postgres (~20ms) → `SET key value EX ttl` lên Redis → trả kết quả cho Client."
  },
  {
    "key": "stale_data",
    "term": "Stale Data (Dữ liệu cũ lệch với Database)",
    "aliases": [
      "Stale Data",
      "stale data"
    ],
    "cat": "Cấu trúc Cache",
    "plain": "Tình trạng bản sao trên RAM Cache giữ dữ liệu cũ lệch với dữ liệu mới vừa cập nhật trong PostgreSQL.",
    "inApp": "Cực quan trọng ở **GĐ 4 Thanh toán VIP**: hễ Webhook MoMo mở VIP là phải xóa ngay khóa cache trạng thái gói của user đó!",
    "tabTarget": {
      "pageId": "p02b_db_ext",
      "label": "Tab 05 · DB Mở Rộng (VIP)"
    },
    "flow": "Postgres vừa đổi `Free → VIP` nhưng chưa xóa key cũ trên Redis → App đọc trúng bản cũ trên Redis nên vẫn thấy `Free` → sửa bằng cách gọi `DEL` ngay sau `COMMIT`."
  },
  {
    "key": "cache_invalidation",
    "term": "Cache Invalidation (Xóa / Vô hiệu hóa Cache cũ)",
    "aliases": [
      "Cache Invalidation"
    ],
    "cat": "Cấu trúc Cache",
    "plain": "Thao tác chủ động xóa (`DEL`) bản sao cũ trên Redis ngay khi dữ liệu gốc trong PostgreSQL vừa thay đổi để tránh hiển thị thông tin cũ (`Stale Data`).",
    "inApp": "Dùng khi sinh viên Đăng xuất (`DEL refresh_token`) hoặc vừa mua gói VIP (`DEL vip_cache`).",
    "tabTarget": {
      "pageId": "p03b_seq_auth",
      "label": "Tab 08 · Sequence Auth"
    },
    "flow": "Webhook MoMo chốt gói VIP trong Postgres (`COMMIT`) → Backend lập tức gọi `DEL user_vip:{id}` trên Redis → lượt đọc tiếp theo tự nạp lại trạng thái VIP mới chuẩn 100%."
  },
  {
    "key": "tls_handshake",
    "term": "TLS Handshake & TLS Termination (Bắt tay tạo ổ khóa HTTPS)",
    "aliases": [
      "TLS Handshake",
      "TLS Termination"
    ],
    "cat": "Mạng & Bảo mật",
    "plain": "Quy trình bắt tay 3 bước thiết lập kết nối HTTPS, và `TLS Termination` là kỹ thuật giải mã ngay tại Nginx để Backend bên trong chạy HTTP nội bộ nhẹ CPU.",
    "inApp": "Chạy trực tiếp tại **Nginx `:443` (Let's Encrypt)** ở **Tab 02 & Tab 11**.",
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment (HTTPS)"
    },
    "flow": "Client kết nối `:443` → Nginx gửi chứng chỉ SSL → 2 bên thống nhất khóa phiên → Nginx giải mã gói HTTPS thành HTTP (`TLS Termination`) rồi đẩy vào `FastAPI :8000`."
  },
  {
    "key": "http_429",
    "term": "HTTP 429 (Too Many Requests — Chặn Spam)",
    "aliases": [
      "HTTP 429",
      "429"
    ],
    "cat": "Mã trạng thái HTTP",
    "plain": "Mã lỗi HTTP (`Too Many Requests`) do cổng Reverse Proxy trả về khi 1 địa chỉ IP gửi vượt quá số request cho phép trong 1 giây/phút.",
    "inApp": "Nginx trả `429` nếu có người cố dò mật khẩu ở `/auth/login` hoặc spam nộp bài liên tục (**Tab 02 & Tab 11**).",
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment"
    },
    "flow": "Tool spam bắn liên tục vào `:443` → bộ đếm `limit_req_zone` của Nginx vượt ngưỡng → Nginx tự ngắt & trả `429` ngay tại cửa biên, Backend không tốn 1% CPU."
  },
  {
    "key": "http_413",
    "term": "HTTP 413 (Payload Too Large — File Quá Lớn)",
    "aliases": [
      "HTTP 413",
      "413"
    ],
    "cat": "Mã trạng thái HTTP",
    "plain": "Mã lỗi HTTP (`Payload Too Large`) trả về khi kích thước file/request gửi lên vượt quá giới hạn cho phép (`client_max_body_size` trên Nginx).",
    "inApp": "Chốt cứng trần `≤ 100MB` cho file ghi âm tại Nginx & **Task 04** (`recordings/`).",
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence Upload"
    },
    "flow": "Client gửi file `>100MB` tới `:443` → Nginx kiểm `Content-Length` thấy vượt `client_max_body_size 100M` → tự đuổi thẳng `413` trước khi chạm tới FastAPI."
  },
  {
    "key": "http_206",
    "term": "HTTP 206 (Partial Content — Tải Từng Mảnh Byte)",
    "aliases": [
      "HTTP 206",
      "206 Partial Content"
    ],
    "cat": "Mã trạng thái HTTP",
    "plain": "Mã HTTP trả về khi máy chủ kho tệp (MinIO/S3) gửi thành công **1 mảnh byte** theo yêu cầu `Range` của trình phát thay vì cả file 15MB.",
    "inApp": "Bí mật giúp tính năng **Chạm chữ phút 70 → Loa tua phát tức thì** ở **Tab 06 & Task 11**!",
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence (Tua Loa)"
    },
    "flow": "App gửi yêu cầu `Range: bytes=...` tới MinIO → MinIO đọc đúng lát cắt trên ổ đĩa → trả `HTTP 206 Partial Content` → trình phát phát ngay đúng giây đó."
  },
  {
    "key": "b_tree_index",
    "term": "B-Tree Index (Cây cân bằng tăng tốc tìm kiếm DB)",
    "aliases": [
      "B-Tree",
      "B-Tree Index"
    ],
    "cat": "Ruột Database",
    "plain": "Cấu trúc cây tìm kiếm cân bằng sắp xếp sẵn giá trị của cột trên ổ đĩa, giúp PostgreSQL tìm 1 dòng trong 1 triệu dòng chỉ qua ~3 bước nhảy thay vì quét từ dòng đầu (`Seq Scan`).",
    "inApp": "Nền tảng phía sau toàn bộ các `INDEX` khóa ngoại & Index kép trên **19 bảng PostgreSQL (Tab 04 & Tab 05)**.",
    "tabTarget": {
      "pageId": "p02a_db_mvp",
      "label": "Tab 04 · DB Schema MVP"
    },
    "flow": "Câu SQL `WHERE status='processing' AND updated_at < ...` → Postgres đi từ Nút Gốc → Nhánh → Lá của cây `B-Tree` → nhảy thẳng tới đúng địa chỉ dòng trên đĩa trong ~1ms."
  },
  {
    "key": "leftmost_prefix",
    "term": "Leftmost Prefix (Quy tắc Trái-Qua-Phải của Index Kép)",
    "aliases": [
      "Leftmost Prefix"
    ],
    "cat": "Ruột Database",
    "plain": "Quy tắc tra cứu từ Trái-Qua-Phải của Index kép `(A, B)`: cây B-Tree sắp theo cột `A` trước rồi mới tới cột `B`, nên truy vấn phải lọc cột `A` thì mới dùng được Index.",
    "inApp": "Áp dụng cho 2 Index kép sống còn: `(status, updated_at)` cứu bài kẹt 5p và `(user_id, next_review_at)` nhắc ôn 8:00 AM (**Tab 04 & Tab 05**).",
    "tabTarget": {
      "pageId": "p02a_db_mvp",
      "label": "Tab 04 · DB Schema MVP"
    },
    "flow": "Index `(status, updated_at)`: `WHERE status='processing' AND updated_at < X` → dùng trúng Index (~1ms); còn `WHERE updated_at < X` (bỏ `status`) → Index vô tác dụng, phải quét toàn bảng!"
  },
  {
    "key": "row_lock",
    "term": "Row Lock / Row-Level Locking (Khóa dòng chống tranh chấp)",
    "aliases": [
      "Row Lock",
      "Row-Level Locking"
    ],
    "cat": "Ruột Database",
    "plain": "Cơ chế PostgreSQL tự khóa đúng 1 dòng đang bị `UPDATE` trong giao dịch để 2 yêu cầu đến cùng 1 mili-giây phải xếp hàng lần lượt, không bao giờ ghi đè nhau.",
    "inApp": "Bảo vệ nút `[Thử lại]` (**Tab 07**) và chống bắn đúp Webhook thanh toán MoMo/VNPay (**Tab 08**).",
    "tabTarget": {
      "pageId": "p03b_seq_auth",
      "label": "Tab 08 · Sequence Thanh Toán"
    },
    "flow": "2 Webhook MoMo đến cùng lúc chạy `UPDATE orders SET status='paid' WHERE id=$1 AND status='pending'` → luồng 1 khóa dòng & sửa 1 dòng → luồng 2 chờ mở khóa, thấy `status!='pending'` (0 dòng) nên dừng an toàn!"
  },
  {
    "key": "seq_scan",
    "term": "Seq Scan (Sequential Scan — Quét toàn bộ bảng)",
    "aliases": [
      "Seq Scan",
      "Full Table Scan"
    ],
    "cat": "Ruột Database",
    "plain": "Nếu bảng có 100 dòng thì `Seq Scan` mất 0.2ms, nhưng khi lên 1 triệu dòng sẽ tốn vài giây và làm CPU tăng 100%. Gõ `EXPLAIN ANALYZE` trong Postgres để kiểm tra xem câu query có bị `Seq Scan` không!",
    "inApp": "Lý do ở **Task 01** ta đánh đầy đủ Index cho mọi cột Khóa ngoại (`user_id`, `subject_id`, `recording_id`).",
    "tabTarget": {
      "pageId": "p02a_db_mvp",
      "label": "Tab 04 · DB Schema MVP"
    },
    "flow": "Khi câu `WHERE` lọc cột không có Index (hoặc sai thứ tự `Leftmost Prefix`) → PostgreSQL buộc phải đọc lần lượt từng dòng từ đầu tới cuối bảng gây chậm khi bảng lớn."
  },
  {
    "key": "backpressure",
    "term": "Backpressure (Áp suất ngược chống tràn Worker)",
    "aliases": [
      "Backpressure"
    ],
    "cat": "Hàng đợi & Bất đồng bộ",
    "plain": "Cơ chế chống quá tải bằng cách để máy xử lý (`Consumer`) tự chủ động kéo việc theo đúng sức mình thay vì bị máy gửi ép đẩy ồ ạt làm sập.",
    "inApp": "Cơ chế bảo vệ trần 8GB VRAM của PC GPU ở **Tab 06 & Tab 10**.",
    "tabTarget": {
      "pageId": "p03a_seq_up",
      "label": "Tab 06 · Sequence Upload"
    },
    "flow": "20 sinh viên nộp bài cùng lúc → cả 20 phiếu nằm yên trong Redis Queue → PC GPU 8GB VRAM chỉ `BRPOP` đúng 1 bài làm xong mới rút bài kế, tuyệt đối không bao giờ quá tải."
  },
  {
    "key": "event_loop",
    "term": "Event Loop (Vòng lặp sự kiện bất đồng bộ)",
    "aliases": [
      "Event Loop"
    ],
    "cat": "Backend & Hiệu năng",
    "plain": "Khi 1 request đang chờ Database hoặc MinIO trả kết quả (`await`), `Event Loop` không ngồi chơi mà quay ngay sang xử lý request khác — nên 1 VPS nhỏ vẫn phục vụ mượt hàng trăm người!",
    "inApp": "Động cơ chạy ngầm bên dưới **FastAPI + Uvicorn + asyncpg** (**Tab 02 · Task 01–04**).",
    "tabTarget": {
      "pageId": "p01_arch",
      "label": "Tab 02 · Architecture"
    },
    "flow": "Vòng lặp điều phối của Python `asyncio`/Uvicorn: khi 1 request đang chờ đĩa DB hay mạng MinIO (`await`), vòng lặp lập tức xoay sang phục vụ request khác thay vì đứng đợi lãng phí CPU."
  },
  {
    "key": "read_replica",
    "term": "Read Replica (Bản sao Database chuyên ĐỌC)",
    "aliases": [
      "Read Replica"
    ],
    "cat": "Mở rộng quy mô (Scale)",
    "plain": "Bản sao Database phụ chỉ nhận truy vấn **ĐỌC (`SELECT`)**, tự đồng bộ dữ liệu từ Database chính chuyên **GHI (`INSERT/UPDATE`)** (mốc mở rộng 100.000+ user).",
    "inApp": "Bước nâng cấp DB đầu tiên khi App Ghi Âm vượt mốc **100.000 sinh viên** (**Cấu Trúc 10 · Tab 11**).",
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment & Scale"
    },
    "flow": "Lệnh ghi vào Primary DB → nhân bản sang Read Replica → 90% lượt đọc xem 4 Tab AI được đẩy sang Replica giúp Primary không nghẽn."
  },
  {
    "key": "consistent_hashing",
    "term": "Consistent Hashing & Hash Ring (Vòng băm phân tán)",
    "aliases": [
      "Consistent Hashing",
      "Hash Ring"
    ],
    "cat": "Mở rộng quy mô (Scale)",
    "plain": "Kỹ thuật xếp các máy chủ lên 1 vòng tròn băm (`Hash Ring`) để khi thêm hoặc bớt 1 máy trong cụm phân tán chỉ phải di chuyển 1 phần nhỏ dữ liệu thay vì đảo lộn toàn bộ.",
    "inApp": "Kiến thức cốt lõi khi mở rộng Database/Cache lên quy mô hàng triệu người dùng (**Cấu Trúc 10 · Scale**).",
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment & Scale"
    },
    "flow": "Băm khóa dữ liệu thành điểm trên vòng tròn → đi theo chiều kim đồng hồ gặp máy chủ đầu tiên thì lưu vào đó → thêm/bớt máy chỉ ảnh hưởng máy liền kề."
  },
  {
    "key": "redis_sentinel",
    "term": "Redis Sentinel (Lính gác tự chuyển dự phòng Redis)",
    "aliases": [
      "Redis Sentinel",
      "Sentinel"
    ],
    "cat": "Mở rộng quy mô (Scale)",
    "plain": "Tiến trình giám sát cụm Redis: theo dõi máy chính liên tục và tự động bầu 1 máy phụ lên làm chính mới trong vài giây nếu máy chính sập (mốc mở rộng High Availability).",
    "inApp": "Viên gạch High Availability bật lên ở mốc Scale lớn để Redis không trở thành điểm chết đơn lẻ (`SPOF`) (**Cấu Trúc 10**).",
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment & Scale"
    },
    "flow": "Sentinel ping Redis chính liên tục → phát hiện chính chết → bầu Redis phụ lên làm chính mới → tự báo cho Backend chuyển kết nối sang máy mới."
  },
  {
    "key": "vertical_horizontal_scaling",
    "term": "Vertical Scaling vs Horizontal Scaling (Mở rộng Dọc vs Ngang)",
    "aliases": [
      "Vertical Scaling",
      "Horizontal Scaling"
    ],
    "cat": "Mở rộng quy mô (Scale)",
    "plain": "2 hướng nâng cấp năng lực máy chủ: **Dọc (`Vertical`)** là nâng RAM/CPU cho 1 máy hiện tại (dễ nhưng chạm trần); **Ngang (`Horizontal`)** là nhân bản thêm nhiều máy chạy song song sau Load Balancer.",
    "inApp": "App Ghi Âm thiết kế sẵn **`Stateless`** từ MVP nên mở rộng Ngang cực dễ khi lên 10.000+ sinh viên (**Tab 11**).",
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment & Scale"
    },
    "flow": "Tải tăng nhẹ → nâng gói VPS (Dọc). Tải tăng gấp 10–100 lần → nhân bản thêm nhiều container `FastAPI Stateless` & PC GPU cùng `BRPOP` từ Redis (Ngang)."
  },
  {
    "key": "doze_mode",
    "term": "Doze Mode (Chế độ ngủ sâu tiết kiệm pin Android)",
    "aliases": [
      "Doze Mode"
    ],
    "cat": "Mobile Android",
    "plain": "Cơ chế tiết kiệm pin của Android tự đóng băng CPU/mạng/mic của các app chạy ngầm vài phút sau khi người dùng tắt màn hình.",
    "inApp": "Nguyên nhân gốc của **Ô Rủi Ro Số 1 (Tab 01)** và giải pháp ở **Task 10 (`mobile/`)**.",
    "tabTarget": {
      "pageId": "p07_flow",
      "label": "Tab 09 · Flowchart Mobile Offline"
    },
    "flow": "Tắt màn hình bỏ túi → Android kích hoạt Doze Mode định tắt app chạy nền → nhờ App bật `Foreground Service` nên Android bỏ qua không giết tiến trình thu âm."
  },
  {
    "key": "embedding_vector",
    "term": "Embedding (Số hóa văn bản thành Vector ngữ nghĩa)",
    "aliases": [
      "Embedding"
    ],
    "cat": "AI & RAG",
    "plain": "Mô hình Embedding chuyển câu *'cơ chế khóa bảng chống ghi đè'* và câu *'Row Lock tránh Race Condition'* thành 2 vector rất gần nhau để Vector DB tìm trúng ngay dù không trùng chữ nào!",
    "inApp": "Bước 2 trong dây chuyền **RAG (Qdrant)** tạo đề thi thử tổng hợp 15 buổi học ở **GĐ 3 (Tab 10)**.",
    "tabTarget": {
      "pageId": "p05_dflow",
      "label": "Tab 10 · Data Flow AI"
    },
    "flow": "GĐ 3: Đưa đoạn chữ bài giảng qua model Embedding đổi thành dãy số (Vector) đại diện cho ý nghĩa → 2 đoạn cùng chủ đề có 2 vector nằm sát nhau trong Qdrant để RAG rút ra."
  },
  {
    "key": "trust_zones",
    "term": "Trust Zones (Phân vùng mạng theo độ tin cậy)",
    "aliases": [
      "Trust Zones"
    ],
    "cat": "Hạ tầng & Bảo mật",
    "plain": "Cách phân chia hạ tầng thành các vùng mạng theo mức độ tin cậy (Internet không tin cậy → DMZ cổng biên → Mạng nội bộ kín → Mạng VPN riêng) để thu hẹp tối đa lỗ hổng.",
    "inApp": "Bố cục bảo mật chính của **Tab 11 · Deployment Topology**.",
    "tabTarget": {
      "pageId": "p08_deploy",
      "label": "Tab 11 · Deployment"
    },
    "flow": "Internet (Untrusted) chỉ chạm đúng 1 cửa `Nginx :443` → bên trong Docker Bridge kín khóa sạch `:8000/:5432/:6379/:9000` → PC GPU nối vào qua hầm mã hóa WireGuard VPN."
  },
  {
    "key": "bounded_context",
    "term": "Bounded Context (Ranh giới Cụm Nghiệp Vụ)",
    "aliases": [
      "Bounded Context",
      "Bounded Contexts"
    ],
    "cat": "Thiết kế hệ thống & DB",
    "plain": "Thay vì nhìn 19 bảng SQL như 1 mớ dây điện, chia chúng thành **6 Cụm nghiệp vụ** (`Định danh`, `Môn học`, `Lõi AI`, `Slide`, `Kế toán VIP`, `Thi thử RAG`) — mỗi cụm tương ứng thẳng với 1 module trong Backend!",
    "inApp": "Chính là cách ta chia **6 Cụm DB (Tab 03)** và **4 Module MVP (`auth/`, `subjects/`, `recordings/`, `system/`)**!",
    "tabTarget": {
      "pageId": "p02_db_5c",
      "label": "Tab 03 · DB 6 Cụm"
    },
    "flow": "Phân chia ranh giới nghiệp vụ rõ ràng thành 6 Cụm DB & 4 ngăn code MVP → mỗi ngăn chịu trách nhiệm trọn vẹn phần dữ liệu của mình, sửa 1 chỗ không vỡ dây chuyền."
  },
  {
    "key": "single_writer",
    "term": "Single Writer (Nguyên tắc Đúng 1 Người Ghi)",
    "aliases": [
      "Single Writer"
    ],
    "cat": "Thiết kế trạng thái",
    "plain": "Nguyên tắc thiết kế trạng thái: tại mỗi bước chuyển, chỉ duy nhất **1 thành phần** được phép ghi giá trị trạng thái đó vào Database để tránh xung đột ghi đè.",
    "inApp": "Quy tắc viết rõ trên từng mũi tên của **Tab 07 · State Machine**.",
    "tabTarget": {
      "pageId": "p04_state",
      "label": "Tab 07 · State Machine"
    },
    "flow": "FastAPI ghi `uploading → queued` (và `[Thử lại]`) · GPU Worker ghi `queued → processing → done/failed` · Cron VPS chỉ được ghi cứu hộ `processing (>15p) → failed`."
  },
  {
    "key": "state_guard",
    "term": "Guard (Điều kiện khóa chuyển trạng thái)",
    "aliases": [
      "Guard"
    ],
    "cat": "Thiết kế trạng thái",
    "plain": "Điều kiện `WHERE` khóa cứng trạng thái cũ ngay trong câu lệnh `UPDATE` để chặn chuyển trạng thái sai hoặc chạy đúp cùng lúc.",
    "inApp": "Chống sinh job AI trùng lặp ở **Tab 07 & Task 07**.",
    "tabTarget": {
      "pageId": "p04_state",
      "label": "Tab 07 · State Machine"
    },
    "flow": "Bấm `[Thử lại]` 2 lần liền → FastAPI chạy `UPDATE recordings SET status='queued' WHERE id=$1 AND status='failed'` → lần 1 khớp (1 dòng) đẩy Redis; lần 2 thấy `0 dòng` tự dừng."
  }
];
