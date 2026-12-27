// TỪ ĐIỂN THUẬT NGỮ & TÊN CÔNG NGHỆ IT CHO NGƯỜI MỚI TỪ CON SỐ 0
// Mỗi mục giải thích bằng ngôn ngữ đời thường (không dùng thuật ngữ khó chồng thuật ngữ khó)
// và chỉ rõ bài học cụ thể trong lộ trình sẽ dạy sâu về nó.

window.IT_DICTIONARY = [
  // ===== 1. TÊN PHẦN MỀM, CÔNG CỤ & CÔNG NGHỆ TRONG DỰ ÁN =====
  {
    key: "nginx",
    term: "Nginx",
    aliases: ["Nginx"],
    cat: "Phần mềm gác cổng",
    essence: "Phần mềm đứng ngay cổng ngoài cùng của máy chủ — đóng vai 'anh bảo vệ + lễ tân': nhận mọi yêu cầu từ Internet, bật ổ khóa bảo mật HTTPS, chặn kẻ spam rồi mới dẫn vào đúng chương trình xử lý bên trong.",
    learnAt: { id: "c1_2", label: "Bài 1.2: Cổng Bảo Vệ Nginx & HTTPS" }
  },
  {
    key: "fastapi",
    term: "FastAPI",
    aliases: ["FastAPI"],
    cat: "Khung viết code Backend (Python)",
    essence: "Bộ khung lập trình bằng ngôn ngữ Python giúp viết nhanh phần 'bộ não xử lý ngầm' trên máy chủ: nhận yêu cầu từ App điện thoại, kiểm tra xem người dùng có quyền không, lưu dữ liệu vào kho rồi trả kết quả về.",
    learnAt: { id: "c1_3", label: "Bài 1.3: REST API & Giao Tiếp Backend" }
  },
  {
    key: "minio",
    term: "MinIO",
    aliases: ["MinIO"],
    cat: "Kho chứa file nặng (Object Storage)",
    essence: "Phần mềm tự dựng 'nhà kho khổng lồ' trên máy chủ (hoạt động y hệt Google Drive / Amazon S3), chuyên để cất các file nặng như file ghi âm bài giảng (.m4a, vài chục MB) để không làm nặng bảng dữ liệu chính.",
    learnAt: { id: "c1_5", label: "Bài 1.5: Tách 3 Kho Dữ Liệu (Postgres · MinIO · Redis)" }
  },
  {
    key: "postgresql",
    term: "PostgreSQL (Postgres)",
    aliases: ["PostgreSQL", "Postgres"],
    cat: "Kho dữ liệu dạng bảng (SQL)",
    essence: "Phần mềm quản lý kho dữ liệu dạng bảng có hàng và cột (giống cuốn sổ kế toán Excel siêu mạnh, nhiều người ghi cùng lúc không bị loạn), dùng để lưu tài khoản, môn học, bài ghi âm, gói VIP và lịch sử thanh toán.",
    learnAt: { id: "c2_1", label: "Bài 2.1: Thiết Kế Bảng & Quan Hệ Database" }
  },
  {
    key: "redis_queue",
    term: "Redis Queue",
    aliases: ["Redis Queue"],
    cat: "Hàng đợi việc trên RAM",
    essence: "Dùng phần mềm Redis làm 'kệ kẹp phiếu order' chạy cực nhanh: khi có bài ghi âm cần AI xử lý 6 phút, máy chủ chỉ thả 1 tờ phiếu vào hàng đợi này rồi báo điện thoại xong ngay, để máy AI từ từ gắp phiếu làm sau.",
    learnAt: { id: "c3_1", label: "Bài 3.1: Hàng Đợi Việc (Queue) & Worker Nền" }
  },
  {
    key: "redis",
    term: "Redis",
    aliases: ["Redis"],
    cat: "Kho nhớ siêu tốc trên RAM",
    essence: "Kho dữ liệu chạy thẳng trên bộ nhớ RAM nên đọc/ghi nhanh chưa tới 1 mili-giây (nhanh gấp hàng chục lần ổ cứng). Thường dùng làm bộ nhớ đệm (Cache), đếm chống spam (Rate Limit) và hàng đợi việc (Queue).",
    learnAt: { id: "c2_4", label: "Bài 2.4: Tốc Độ Đọc (Index & Redis Cache)" }
  },
  {
    key: "react_native",
    term: "React Native",
    aliases: ["React Native"],
    cat: "Công cụ làm App điện thoại",
    essence: "Bộ khung lập trình giúp bạn viết 1 bộ code giao diện duy nhất mà xuất ra chạy được trên cả điện thoại iPhone (iOS) lẫn Android (Samsung, Xiaomi...), thay vì phải viết riêng 2 lần.",
    learnAt: { id: "c0_1", label: "Bài 0.1: Tổng Quan Client & Frontend" }
  },
  {
    key: "docker_compose",
    term: "Docker Compose",
    aliases: ["Docker Compose"],
    cat: "Công cụ chạy nhiều phần mềm cùng lúc",
    essence: "Tập tin 'bản nhạc trưởng' liệt kê sẵn toàn bộ các hộp Docker cần bật (Nginx, FastAPI, PostgreSQL, MinIO, Redis...) để chỉ cần gõ ĐÚNG 1 LỆNH là cả hệ thống tự khởi động và nối mạng với nhau.",
    learnAt: { id: "c6_2", label: "Bài 6.2: Docker, Volume & Tự Khởi Động Lại" }
  },
  {
    key: "docker_volume",
    term: "Docker Volume (Ổ lưu trữ gắn ngoài)",
    aliases: ["Docker Volume", "Volume"],
    cat: "Ổ đĩa lưu trữ bền vững cho Docker",
    essence: "Thư mục ổ cứng thật của máy chủ được gắn xuyên vào bên trong hộp Docker, giúp dữ liệu Database và file ghi âm KHÔNG BỊ MẤT SẠCH khi hộp Docker bị tắt, cập nhật code hoặc khởi động lại.",
    learnAt: { id: "c6_2", label: "Bài 6.2: Docker, Volume & Tự Khởi Động Lại" }
  },
  {
    key: "docker",
    term: "Docker",
    aliases: ["Docker"],
    cat: "Công nghệ đóng gói phần mềm",
    essence: "Giống chiếc 'thùng container vận tải': đóng gói sẵn code cùng mọi thư viện cần thiết vào 1 hộp khép kín, giúp phần mềm chạy ở máy tính cá nhân thế nào thì bê lên máy chủ thật chạy y chang vậy, không bị lỗi thiếu môi trường.",
    learnAt: { id: "c6_2", label: "Bài 6.2: Docker, Volume & Tự Khởi Động Lại" }
  },
  {
    key: "wireguard",
    term: "WireGuard VPN",
    aliases: ["WireGuard VPN", "WireGuard"],
    cat: "Đường hầm mạng mã hóa riêng",
    essence: "Phần mềm tạo 'đường hầm bí mật có mã hóa' nối trực tiếp Máy chủ thuê ngoài (VPS) với Máy tính có card AI đặt ở nhà, giúp 2 máy nói chuyện riêng tư mà người ngoài Internet không nhìn thấy hay xâm nhập được.",
    learnAt: { id: "c6_1", label: "Bài 6.1: Nối 2 Máy VPS + GPU Qua WireGuard VPN" }
  },
  {
    key: "sqlite",
    term: "SQLite",
    aliases: ["SQLite"],
    cat: "Kho dữ liệu mini lưu ngay trong điện thoại",
    essence: "Phiên bản Database siêu gọn nằm gói gọn trong 1 file ngay trên bộ nhớ điện thoại (không cần mạng Internet). App ghi âm dùng nó để lưu tạm bài ghi khi giảng đường mất sóng 4G/Wi-Fi, có mạng lại sẽ tự đẩy lên sau.",
    learnAt: { id: "c4_3", label: "Bài 4.3: Lưu Tạm Offline (SQLite) & Đồng Bộ Khi Có Mạng" }
  },
  {
    key: "fcm",
    term: "Push FCM (Firebase Cloud Messaging)",
    aliases: ["Push FCM", "FCM"],
    cat: "Dịch vụ gửi thông báo đẩy của Google",
    essence: "Dịch vụ miễn phí của Google giúp máy chủ gửi 'tiếng ting-ting thông báo' đánh thức màn hình điện thoại người dùng (kể cả khi đã khóa màn hình), ví dụ báo: 'Bài giảng Giải tích 1 đã tóm tắt xong!'",
    learnAt: { id: "c1_3", label: "Bài 1.3: 5 Kiểu Cập Nhật Kết Quả Về App" }
  },
  {
    key: "ffmpeg",
    term: "FFmpeg",
    aliases: ["FFmpeg"],
    cat: "Công cụ xử lý âm thanh & video",
    essence: "Phần mềm dòng lệnh cực mạnh chuyên cắt ghép, đổi định dạng và nén file âm thanh/video. App dùng nó để chuẩn hóa mọi file ghi âm về dạng gọn nhẹ, dễ nghe nhất cho AI đọc chữ.",
    learnAt: { id: "c5_1", label: "Bài 5.1: Dây Chuyền AI 4 Trạm & Quản Lý 8GB VRAM" }
  },
  {
    key: "phowhisper",
    term: "PhoWhisper / Whisper",
    aliases: ["PhoWhisper", "Whisper"],
    cat: "Mô hình AI nghe giọng nói thành chữ",
    essence: "Mô hình AI chuyên nghe file âm thanh và gõ lại thành văn bản tiếng Việt kèm mốc thời gian từng câu (Speech-to-Text). PhoWhisper là bản đã được huấn luyện chuyên sâu cho giọng tiếng Việt.",
    learnAt: { id: "c5_1", label: "Bài 5.1: Dây Chuyền AI 4 Trạm & Quản Lý 8GB VRAM" }
  },
  {
    key: "qwen",
    term: "Qwen-7B (LLM)",
    aliases: ["Qwen-7B", "Qwen"],
    cat: "Mô hình ngôn ngữ lớn (AI tóm tắt)",
    essence: "Mô hình AI dạng 'ChatGPT thu nhỏ' (7 tỷ tham số) có thể chạy ngay trên card đồ họa 8GB ở nhà mà không tốn tiền thuê API theo tháng, chuyên đọc văn bản bài giảng để viết Tóm tắt, Flashcard và Sơ đồ tư duy.",
    learnAt: { id: "c5_1", label: "Bài 5.1: Dây Chuyền AI 4 Trạm & Quản Lý 8GB VRAM" }
  },
  {
    key: "pydantic",
    term: "Pydantic",
    aliases: ["Pydantic"],
    cat: "Bộ kiểm tra khuôn mẫu dữ liệu (Python)",
    essence: "Công cụ 'kiểm duyệt đầu vào/đầu ra' dùng chung với FastAPI và AI: nếu dữ liệu gửi lên sai kiểu (VD: tiền là chữ thay vì số) hoặc AI trả thiếu mục JSON, Pydantic lập tức bắt lỗi ngay.",
    learnAt: { id: "c5_2", label: "Bài 5.2: Ép AI Trả Đúng Khuôn JSON & Chống Lừa Prompt" }
  },
  {
    key: "qdrant",
    term: "Qdrant (Vector DB)",
    aliases: ["Qdrant"],
    cat: "Kho tìm kiếm theo ý nghĩa cho AI",
    essence: "Kho dữ liệu chuyên biệt lưu các đoạn văn bản dưới dạng dãy số tọa độ (vector) để AI tìm nhanh những đoạn bài giảng có nội dung gần nghĩa nhất với câu hỏi của sinh viên (dùng cho tính năng Hỏi-Đáp AI sau MVP).",
    learnAt: { id: "c5_2", label: "Bài 5.2: RAG & Tìm Kiếm Theo Ngữ Nghĩa" }
  },
  {
    key: "momo",
    term: "MoMo / Cổng thanh toán",
    aliases: ["MoMo"],
    cat: "Cổng thanh toán điện tử",
    essence: "Đơn vị trung gian thu tiền hộ App (quét mã QR chuyển khoản). Khi khách trả tiền thành công, MoMo sẽ chủ động gọi một thông báo mật (Webhook) báo cho máy chủ mở khóa gói VIP.",
    learnAt: { id: "c4_2", label: "Bài 4.2: Thanh Toán MoMo Webhook, HMAC & Chống Cộng Đúp" }
  },
  {
    key: "drawio",
    term: "Draw.io",
    aliases: ["Draw.io", "draw.io"],
    cat: "Công cụ vẽ sơ đồ kỹ thuật",
    essence: "Phần mềm vẽ sơ đồ kiến trúc hệ thống, luồng chạy và sơ đồ Database miễn phí (dùng được trên web hoặc ngay trong VS Code), lưu thành file `.drawio` gồm nhiều Tab như một cuốn bản vẽ hoàn chỉnh."
  },
  {
    key: "dbdiagram",
    term: "dbdiagram.io",
    aliases: ["dbdiagram.io", "dbdiagram"],
    cat: "Công cụ vẽ sơ đồ Database bằng chữ",
    essence: "Trang web miễn phí cho phép bạn gõ vài dòng mô tả bảng bằng cú pháp DBML, rồi nó tự vẽ ra sơ đồ Database đẹp mắt kèm đầy đủ đường dây nối giữa các bảng."
  },
  {
    key: "vscode",
    term: "VS Code",
    aliases: ["VS Code"],
    cat: "Phần mềm viết code",
    essence: "Trình soạn thảo mã nguồn phổ biến nhất thế giới của Microsoft — giống 'Microsoft Word dành riêng cho lập trình viên', hỗ trợ viết code, chạy lệnh và mở luôn file sơ đồ `.drawio`."
  },
  {
    key: "chrome",
    term: "Trình duyệt Web (Chrome)",
    aliases: ["Chrome"],
    cat: "Phần mềm lướt Web (Client)",
    essence: "Phần mềm mở trang web trên máy tính hoặc điện thoại (như Google Chrome, Safari). Khi người dùng bấm link chia sẻ bài giảng, Chrome đóng vai Client gửi yêu cầu lên máy chủ để tải nội dung về hiển thị."
  },

  // ===== 2. PHẦN CỨNG, HẠ TẦNG & MẠNG CƠ BẢN =====
  {
    key: "vps",
    term: "VPS (Virtual Private Server)",
    aliases: ["VPS"],
    cat: "Máy chủ thuê chạy 24/7",
    essence: "Một 'máy tính thuê đặt ở trung tâm dữ liệu' luôn bật điện và nối mạng cáp quang tốc độ cao 24/7 (có địa chỉ IP cố định trên Internet). App Ghi Âm đặt Nginx, FastAPI, PostgreSQL, MinIO và Redis trên máy này.",
    learnAt: { id: "c6_1", label: "Bài 6.1: Tách 2 Máy VPS 24/7 + PC GPU Ở Nhà" }
  },
  {
    key: "server",
    term: "Server (Máy chủ)",
    aliases: ["Server"],
    cat: "Hạ tầng cốt lõi",
    essence: "Máy tính bật 24/7 trên mạng để phục vụ hàng nghìn người dùng cùng lúc: nơi giữ luật thật (giá VIP, quyền xem bài), xử lý yêu cầu và quản lý các kho dữ liệu.",
    learnAt: { id: "c0_1", label: "Bài 0.1: Client vs Server" }
  },
  {
    key: "client",
    term: "Client (Phía người dùng)",
    aliases: ["Client"],
    cat: "Hạ tầng cốt lõi",
    essence: "Phần mềm chạy ngay trên thiết bị người dùng cầm trên tay (App điện thoại, trình duyệt Web). Vì nằm trên máy người khác nên kẻ xấu có thể chỉnh sửa được — máy chủ không bao giờ được tin mù quáng dữ liệu gửi lên.",
    learnAt: { id: "c0_1", label: "Bài 0.1: Client vs Server" }
  },
  {
    key: "frontend",
    term: "Frontend",
    aliases: ["Frontend"],
    cat: "Phân tầng phần mềm",
    essence: "Toàn bộ phần giao diện người dùng nhìn thấy và bấm được (nút Ghi âm, danh sách môn học, 4 Tab đọc tóm tắt trên điện thoại hoặc trang Web).",
    learnAt: { id: "c0_1", label: "Bài 0.1: Frontend vs Backend" }
  },
  {
    key: "backend",
    term: "Backend",
    aliases: ["Backend"],
    cat: "Phân tầng phần mềm",
    essence: "Phần 'hậu trường' chạy ngầm trên máy chủ (như FastAPI): kiểm tra tài khoản, tính tiền, đọc/ghi Database, cất file ghi âm và điều phối AI xử lý.",
    learnAt: { id: "c0_1", label: "Bài 0.1: Frontend vs Backend" }
  },
  {
    key: "cpu",
    term: "CPU (Bộ vi xử lý trung tâm)",
    aliases: ["CPU"],
    cat: "Phần cứng máy tính",
    essence: "Bộ não đa năng của máy tính — rất giỏi xử lý tuần tự các logic như kiểm tra mật khẩu, định tuyến yêu cầu web, truy vấn bảng dữ liệu (nhưng chạy AI nặng sẽ rất chậm so với GPU).",
    learnAt: { id: "c0_1", label: "Bài 0.1: Phân Biệt CPU · GPU · RAM · Ổ Cứng" }
  },
  {
    key: "gpu",
    term: "GPU (Card đồ họa chạy AI)",
    aliases: ["GPU"],
    cat: "Phần cứng chạy AI",
    essence: "Chip tính toán có hàng nghìn nhân làm việc song song (giống card chơi game NVIDIA). Nhờ làm hàng nghìn phép tính cùng lúc, GPU giúp chạy AI nghe giọng nói và tóm tắt nhanh gấp hàng chục lần CPU.",
    learnAt: { id: "c5_1", label: "Bài 5.1: Dây Chuyền AI & Quản Lý 8GB VRAM" }
  },
  {
    key: "vram",
    term: "VRAM (Bộ nhớ riêng của Card GPU)",
    aliases: ["VRAM"],
    cat: "Phần cứng chạy AI",
    essence: "Bộ nhớ tốc độ siêu cao gắn ngay trên Card đồ họa (VD: 8GB VRAM). Muốn chạy mô hình AI thì phải nạp cả mô hình vào đây; nếu nạp vượt quá 8GB sẽ lập tức bị tràn bộ nhớ và sập chương trình (lỗi OOM).",
    learnAt: { id: "c5_1", label: "Bài 5.1: Quản Lý 8GB VRAM Bằng Subprocess" }
  },
  {
    key: "ram",
    term: "RAM (Bộ nhớ tạm siêu tốc)",
    aliases: ["RAM"],
    cat: "Phần cứng máy tính",
    essence: "Chiếc 'bàn làm việc' cực nhanh (< 1 mili-giây) để máy tính đặt dữ liệu đang xử lý. Nhược điểm lớn nhất: **tắt máy hoặc cúp điện là sạch trơn mọi thứ trên RAM**.",
    learnAt: { id: "c0_1", label: "Bài 0.1: RAM vs Ổ Cứng" }
  },
  {
    key: "ssd",
    term: "SSD / Disk (Ổ cứng lưu lâu dài)",
    aliases: ["SSD", "Disk"],
    cat: "Phần cứng máy tính",
    essence: "Chiếc 'tủ hồ sơ' lưu trữ lâu dài của máy tính: đọc/ghi chậm hơn RAM một chút nhưng **tắt máy, cúp điện dữ liệu vẫn còn nguyên**. Database và file ghi âm bắt buộc phải cất trên ổ cứng.",
    learnAt: { id: "c0_1", label: "Bài 0.1: RAM vs Ổ Cứng" }
  },
  {
    key: "dns",
    term: "DNS (Danh bạ tên miền)",
    aliases: ["DNS"],
    cat: "Mạng Internet",
    essence: "Cuốn 'danh bạ điện thoại' của Internet: tự động dịch tên miền dễ nhớ bạn gõ (như `api.ghiam.vn`) thành địa chỉ số IP thật của máy chủ (như `103.15.22.8`) để điện thoại biết đường gửi tới.",
    learnAt: { id: "c1_1", label: "Bài 1.1: Hành Trình 1 Cú Bấm Nút (DNS · IP · Port)" }
  },
  {
    key: "ip",
    term: "Địa chỉ IP",
    aliases: ["Public IP", "Private IP", "IP"],
    cat: "Mạng Internet",
    essence: "'Số nhà' duy nhất của mỗi máy tính trên mạng. **Public IP** là số nhà ngoài mặt tiền Internet ai cũng gọi tới được; **Private IP** là số phòng nội bộ chỉ máy trong cùng mạng riêng mới gọi nhau được.",
    learnAt: { id: "c1_1", label: "Bài 1.1: DNS, IP Public/Private & Port" }
  },
  {
    key: "port",
    term: "Port (Cổng mạng)",
    aliases: ["Port"],
    cat: "Mạng Internet",
    essence: "Nếu IP là 'số nhà' của máy chủ thì Port là 'số phòng' bên trong máy đó để phân biệt nhiều phần mềm chạy chung 1 máy (VD: cổng `443` cho Web bảo mật HTTPS, `8000` cho FastAPI, `5432` cho PostgreSQL).",
    learnAt: { id: "c1_1", label: "Bài 1.1: DNS, IP & Port" }
  },
  {
    key: "localhost",
    term: "localhost (127.0.0.1)",
    aliases: ["localhost"],
    cat: "Mạng nội bộ máy",
    essence: "Địa chỉ đặc biệt luôn chỉ về **chính cái máy tính đang chạy lệnh đó** ('nhà của chính mình'). Lưu ý khi chạy Docker: mỗi hộp Container có một `localhost` riêng của nó!",
    learnAt: { id: "c1_1", label: "Bài 1.1: Hiểu Đúng localhost" }
  },
  {
    key: "vpn",
    term: "VPN (Mạng riêng ảo)",
    aliases: ["VPN"],
    cat: "Bảo mật mạng",
    essence: "Đường ống mã hóa đi xuyên qua Internet công cộng, giúp 2 máy ở xa nhau (như VPS ngoài trung tâm dữ liệu và PC GPU ở nhà) kết nối an toàn như đang cắm chung 1 dây mạng LAN trong cùng 1 phòng.",
    learnAt: { id: "c6_1", label: "Bài 6.1: Nối 2 Máy Qua WireGuard VPN" }
  },
  {
    key: "firewall",
    term: "Firewall (Tường lửa)",
    aliases: ["Firewall"],
    cat: "Bảo mật mạng",
    essence: "Hàng rào kiểm soát ra vào ở cấp mạng: khóa chặt toàn bộ các cổng nội bộ (Database, Redis, MinIO) để hacker ngoài Internet không thể gõ cửa, chỉ mở duy nhất cổng web `443` và cổng quản trị riêng.",
    learnAt: { id: "c1_2", label: "Bài 1.2: Cổng Bảo Vệ & Firewall" }
  },
  {
    key: "cdn",
    term: "CDN (Mạng phân phối nội dung)",
    aliases: ["CDN"],
    cat: "Tăng tốc mạng",
    essence: "Hệ thống các 'kho chi nhánh đặt gần nhà người dùng' (ở Hà Nội, TP.HCM, Singapore...) giữ sẵn bản sao ảnh/trang web tĩnh để tải cực nhanh mà không cần chạy tận máy chủ gốc.",
    learnAt: { id: "s04", label: "Bài S4 (Cấp 2): CDN & Tối Ưu Tốc Độ Toàn Cầu" }
  },

  // ===== 3. GIAO TIẾP API, WEB & GIAO THỨC =====
  {
    key: "api",
    term: "API (Cầu nối giao tiếp)",
    aliases: ["API"],
    cat: "Giao tiếp phần mềm",
    essence: "Đóng vai 'người bồi bàn' đứng giữa App (Frontend) và Máy chủ (Backend): nhận yêu cầu từ khách mang vào bếp xử lý, rồi bưng đúng món kết quả ra trả lại theo quy ước rõ ràng.",
    learnAt: { id: "c0_1", label: "Bài 0.1 & Bài 1.3: Bản Chất API & REST" }
  },
  {
    key: "api_contract",
    term: "API Contract (Hợp đồng giao tiếp)",
    aliases: ["API Contract"],
    cat: "Thiết kế giao tiếp",
    essence: "Bản 'thực đơn quy ước cứng' giữa đội làm App và đội làm Server: gọi đường dẫn nào, gửi những trường gì, thành công trả JSON nào, lỗi trả mã nào — để 2 bên code song song không bị lệch pha.",
    learnAt: { id: "c1_4", label: "Bài 1.4: Viết API Contract Chuẩn Đi Làm" }
  },
  {
    key: "rest",
    term: "REST API",
    aliases: ["REST API", "REST"],
    cat: "Kiến trúc gọi API",
    essence: "Bộ quy tắc thiết kế API phổ biến nhất: đặt tên đường dẫn theo danh từ tài nguyên (`/recordings`) và dùng 4 động từ HTTP (`GET` xem, `POST` tạo mới, `PATCH` sửa, `DELETE` xóa) cho gọn gàng, dễ đoán.",
    learnAt: { id: "c1_3", label: "Bài 1.3: REST API & Stateless" }
  },
  {
    key: "json",
    term: "JSON",
    aliases: ["JSON"],
    cat: "Định dạng dữ liệu",
    essence: "Cách đóng gói dữ liệu bằng chữ cực gọn theo từng cặp `\"tên\": giá trị` (VD: `{\"mon\": \"Giải tích\", \"phut\": 90}`). Mọi ngôn ngữ lập trình và App/Web đều đọc hiểu được định dạng này.",
    learnAt: { id: "c0_1", label: "Bài 0.1: API & JSON" }
  },
  {
    key: "jsonb",
    term: "JSONB",
    aliases: ["JSONB"],
    cat: "Kiểu cột dữ liệu linh hoạt trong PostgreSQL",
    essence: "Kiểu cột đặc biệt của PostgreSQL cho phép lưu cả một cục cấu trúc JSON (như bộ Flashcard hay cây Mindmap do AI sinh ra) đã được nén gọn dạng nhị phân để tìm kiếm nhanh.",
    learnAt: { id: "c2_1", label: "Bài 2.1: Kiểu Dữ Liệu Chuẩn & Cột JSONB" }
  },
  {
    key: "http_202",
    term: "HTTP 202 (Accepted)",
    aliases: ["HTTP 202"],
    cat: "Mã trạng thái Web",
    essence: "Mã phản hồi chuẩn của máy chủ mang nghĩa: **'Tôi đã nhận được phiếu việc rồi và đang xếp hàng xử lý ngầm, bạn cứ đi làm việc khác đi, xong tôi báo lại!'** — dùng cho mọi tác vụ nặng như chạy AI.",
    learnAt: { id: "c1_2", label: "Bài 1.2 & 3.1: Mã HTTP & Luồng Bất Đồng Bộ" }
  },
  {
    key: "http_https",
    term: "HTTP / HTTPS",
    aliases: ["HTTPS", "HTTP"],
    cat: "Ngôn ngữ giao tiếp Web",
    essence: "**HTTP** là quy tắc gửi thư hỏi–đáp giữa trình duyệt/App và máy chủ (nhưng viết chữ trần dễ bị đọc lén). **HTTPS** là phiên bản HTTP có thêm ổ khóa mã hóa bảo mật (SSL/TLS) chống nghe lén mật khẩu và dữ liệu.",
    learnAt: { id: "c1_2", label: "Bài 1.2: 4 Phần HTTP Request & Ổ Khóa HTTPS/TLS" }
  },
  {
    key: "tls_ssl",
    term: "SSL / TLS",
    aliases: ["SSL/TLS", "TLS", "SSL"],
    cat: "Công nghệ mã hóa đường truyền",
    essence: "Lớp 'phong bì khóa kín' bọc quanh đường truyền mạng để tạo ra HTTPS: giúp điện thoại xác minh đúng là đang nói chuyện với máy chủ thật (chống giả mạo) và mã hóa toàn bộ dữ liệu đi qua Wi-Fi công cộng.",
    learnAt: { id: "c1_2", label: "Bài 1.2: Bắt Tay SSL/TLS & Nginx :443" }
  },
  {
    key: "tcp_udp",
    term: "TCP / UDP",
    aliases: ["TCP", "UDP"],
    cat: "Tầng vận chuyển mạng",
    essence: "**TCP** là kiểu gửi hàng bảo đảm: kiểm đủ từng gói, rớt gói nào gửi lại gói đó (dùng cho Web, API, gửi file). **UDP** là kiểu gửi siêu nhanh không chờ xác nhận (dùng cho gọi video, WireGuard VPN).",
    learnAt: { id: "c1_1", label: "Bài 1.1: Tầng Vận Chuyển Mạng" }
  },
  {
    key: "url",
    term: "URL (Đường dẫn mạng)",
    aliases: ["URL"],
    cat: "Địa chỉ tài nguyên Web",
    essence: "Địa chỉ đầy đủ chỉ thẳng tới một trang web, API hoặc file trên mạng (VD: `https://api.ghiam.vn/api/v1/subjects`).",
    learnAt: { id: "c1_1", label: "Bài 1.1: Cấu Tạo Đường Dẫn & Tên Miền" }
  },
  {
    key: "presigned_url",
    term: "Presigned URL (Link tải tạm có chữ ký)",
    aliases: ["Presigned URL", "Presigned"],
    cat: "Kỹ thuật tải file trực tiếp an toàn",
    essence: "Chiếc 'vé vào kho có hạn sử dụng 15 phút' do máy chủ ký cấp cho App: giúp điện thoại tải lên hoặc nghe trực tiếp file ghi âm nặng từ kho MinIO mà KHÔNG đi vòng làm nghẽn cổ chai FastAPI.",
    learnAt: { id: "c1_5", label: "Bài 1.5: Presigned URL & Tách Luồng File Nặng" }
  },
  {
    key: "reverse_proxy",
    term: "Reverse Proxy (Cổng trung gian phía Server)",
    aliases: ["Reverse Proxy"],
    cat: "Kiến trúc cổng mạng",
    essence: "Lớp cổng đứng chắn trước toàn bộ các chương trình máy chủ (như Nginx): người dùng chỉ nhìn thấy 1 cánh cửa duy nhất, còn bên trong cánh cửa này tự điều phối yêu cầu tới đúng dịch vụ.",
    learnAt: { id: "c1_2", label: "Bài 1.2: Reverse Proxy & Nginx" }
  },
  {
    key: "stateless",
    term: "Stateless (Không nhớ trạng thái trên RAM)",
    aliases: ["Stateless"],
    cat: "Nguyên tắc thiết kế Server",
    essence: "Máy chủ xử lý từng yêu cầu một cách độc lập mà không lưu thông tin phiên đăng nhập vào RAM riêng của nó (thay vào đó khách luôn kẹp thẻ JWT theo mỗi lần gọi). Nhờ vậy sau này nhân đôi máy chủ cực dễ.",
    learnAt: { id: "c1_3", label: "Bài 1.3: Nguyên Tắc Stateless" }
  },
  {
    key: "webhook",
    term: "Webhook (Gọi báo ngược tự động)",
    aliases: ["Webhook"],
    cat: "Cơ chế thông báo giữa 2 hệ thống",
    essence: "Thay vì máy chủ của bạn cứ phải hỏi đi hỏi lại 'Khách trả tiền chưa?', bạn đưa cho MoMo 1 địa chỉ URL: khi nào khách chuyển tiền xong, MoMo sẽ **tự động gọi ngược** vào địa chỉ đó để báo tin.",
    learnAt: { id: "c4_2", label: "Bài 4.2: Thanh Toán Qua Webhook & Chữ Ký HMAC" }
  },
  {
    key: "polling",
    term: "Polling (Hỏi thăm định kỳ)",
    aliases: ["Polling"],
    cat: "Cơ chế cập nhật trạng thái",
    essence: "Cách App tự động hỏi máy chủ theo nhịp (VD: cứ 5 giây hỏi 1 lần 'Bài AI làm xong chưa?'). Đơn giản dễ làm, nhưng hỏi quá dày khi có đông người sẽ làm tốn sức máy chủ.",
    learnAt: { id: "c1_3", label: "Bài 1.3: So Sánh 5 Kiểu Cập Nhật Kết Quả" }
  },
  {
    key: "websocket",
    term: "WebSocket",
    aliases: ["WebSocket"],
    cat: "Kết nối 2 chiều liên tục",
    essence: "Giống 'cuộc gọi điện thoại giữ máy liên tục' giữa App và Server: cả 2 bên có thể bắn tin qua lại tức thì theo thời gian thực (hợp ứng dụng Chat, game online — nặng hơn HTTP thường).",
    learnAt: { id: "c1_3", label: "Bài 1.3: 5 Kiểu Cập Nhật (HTTP · Polling · SSE · WebSocket · Push)" }
  },
  {
    key: "sse",
    term: "SSE (Server-Sent Events)",
    aliases: ["SSE"],
    cat: "Đẩy chữ 1 chiều liên tục",
    essence: "Đường truyền 1 chiều nhẹ gọn từ Server xuống App, chuyên dùng để đổ chữ AI gõ ra từng chữ một theo thời gian thực (y hệt lúc ChatGPT đang gõ câu trả lời).",
    learnAt: { id: "c1_3", label: "Bài 1.3: 5 Kiểu Cập Nhật Kết Quả" }
  },
  {
    key: "cors",
    term: "CORS",
    aliases: ["CORS"],
    cat: "Quy tắc an toàn trình duyệt Web",
    essence: "Hàng rào bảo vệ của trình duyệt: chặn trang web lạ tự tiện gọi API đánh cắp dữ liệu từ máy chủ của bạn, trừ khi máy chủ của bạn chủ động ghi rõ cho phép tên miền nào được gọi.",
    learnAt: { id: "c1_2", label: "Bài 1.2: Cổng Nginx & An Ninh Web" }
  },

  // ===== 4. DATABASE, LƯU TRỮ & TỐC ĐỘ =====
  {
    key: "database",
    term: "Database (Cơ sở dữ liệu — DB)",
    aliases: ["Database", "DB"],
    cat: "Lưu trữ dữ liệu",
    essence: "Hệ thống lưu trữ dữ liệu có tổ chức trên ổ cứng (gồm các bảng, hàng, cột và mối liên kết) giúp tìm kiếm nhanh trong vài mili-giây và không bị mất khi tắt máy.",
    learnAt: { id: "c2_1", label: "Bài 2.1: Nền Tảng Thiết Kế Database" }
  },
  {
    key: "sql",
    term: "SQL",
    aliases: ["SQL"],
    cat: "Ngôn ngữ làm việc với Database",
    essence: "Ngôn ngữ chuẩn dùng để tạo bảng, thêm, sửa, xóa và tìm kiếm dữ liệu trong các kho dữ liệu dạng bảng như PostgreSQL, MySQL, SQLite.",
    learnAt: { id: "c2_1", label: "Bài 2.1: Nền Tảng Database Dạng Bảng" }
  },
  {
    key: "dbml",
    term: "DBML (Database Markup Language)",
    aliases: ["DBML"],
    cat: "Cú pháp viết bản vẽ Database",
    essence: "Ngôn ngữ viết cực kỳ gọn nhẹ (dễ đọc hơn SQL nhiều lần) để mô tả các bảng, cột, đường nối và nhóm bảng trên trang `dbdiagram.io`.",
    learnAt: { id: "c2_3", label: "Bài 2.3: Viết Bản Vẽ Database Chuẩn Bằng DBML" }
  },
  {
    key: "schema",
    term: "Schema (Lược đồ cấu trúc bảng)",
    aliases: ["Schema"],
    cat: "Thiết kế Database",
    essence: "Bản thiết kế quy định rõ hệ thống có bao nhiêu bảng, mỗi bảng có những cột nào, kiểu dữ liệu gì và nối với nhau ra sao — giống 'bản vẽ khung ngăn tủ' trước khi bỏ đồ vào.",
    learnAt: { id: "c2_1", label: "Bài 2.1: Thiết Kế Bảng & Schema 5 Cụm" }
  },
  {
    key: "pk_fk",
    term: "PK (Khóa chính) & FK (Khóa ngoại)",
    aliases: ["Primary Key", "Foreign Key", "FK", "PK"],
    cat: "Liên kết bảng Database",
    essence: "**Khóa chính (PK)** là 'số CCCD' định danh duy nhất 1 dòng trong bảng không bao giờ trùng. **Khóa ngoại (FK)** là cột giữ số CCCD của bảng khác để móc nối quan hệ giữa 2 bảng (VD: bài ghi âm thuộc về sinh viên nào).",
    learnAt: { id: "c2_1", label: "Bài 2.1: Khóa Chính (PK), Khóa Ngoại (FK) & Quan Hệ" }
  },
  {
    key: "uuid",
    term: "UUID",
    aliases: ["UUID"],
    cat: "Mã định danh ngẫu nhiên",
    essence: "Chuỗi mã định danh dài 36 ký tự ngẫu nhiên (VD: `9f8b2a1c-...`) thay cho số đếm `1, 2, 3` để kẻ xấu không thể đoán mò số tiếp theo mà xem trộm bài của người khác.",
    learnAt: { id: "c2_1", label: "Bài 2.1: Chọn Kiểu Khóa UUID vs Số Tăng Dần" }
  },
  {
    key: "index",
    term: "Index (Mục lục tra nhanh trong DB)",
    aliases: ["Index"],
    cat: "Tối ưu tốc độ Database",
    essence: "Giống 'trang mục lục ở cuối sách giáo khoa': thay vì phải lật từng trang từ 1 đến 1.000.000 để tìm 1 bài ghi âm (mất vài giây), Database nhìn mục lục nhảy thẳng tới đúng dòng trong vài mili-giây.",
    learnAt: { id: "c2_4", label: "Bài 2.4: Index & Tăng Tốc Truy Vấn" }
  },
  {
    key: "cache",
    term: "Cache (Bộ nhớ đệm tạm)",
    aliases: ["Cache"],
    cat: "Tối ưu tốc độ",
    essence: "Cất sẵn bản sao kết quả hay được hỏi lặp đi lặp lại ngay trên RAM (như Redis) để lần sau lấy ra trả ngay lập tức thay vì phải chạy vào tận ổ cứng Database tìm lại từ đầu.",
    learnAt: { id: "c2_4", label: "Bài 2.4: Chiến Lược Redis Cache" }
  },
  {
    key: "aof",
    term: "Redis AOF (Append-Only File)",
    aliases: ["AOF"],
    cat: "Chống mất dữ liệu trên Redis",
    essence: "Chế độ tự động chép nhật ký mọi lệnh ghi của Redis xuống ổ cứng thật (SSD). Nhờ bật AOF, lỡ máy chủ cúp điện làm bay sạch RAM thì lúc bật lại Redis vẫn đọc sổ nhật ký khôi phục nguyên hàng đợi việc.",
    learnAt: { id: "c3_1", label: "Bài 3.1: Redis Queue & Bật AOF Chống Cúp Điện" }
  },
  {
    key: "acid",
    term: "ACID",
    aliases: ["ACID"],
    cat: "4 Luật an toàn dữ liệu Database",
    essence: "4 cam kết vàng khi ghi dữ liệu quan trọng (như trừ tiền, mở khóa VIP): **A** (Làm trọn vẹn hoặc hủy hết, không làm nửa vời), **C** (Đúng luật bảng), **I** (Nhiều người bấm cùng lúc không giẫm chân nhau), **D** (Đã báo xong thì cúp điện cũng không mất).",
    learnAt: { id: "c2_4", label: "Bài 2.4: Transaction & 4 Tính Chất ACID" }
  },
  {
    key: "transaction",
    term: "Transaction (Giao dịch trọn gói)",
    aliases: ["Transaction", "COMMIT", "ROLLBACK"],
    cat: "An toàn dữ liệu",
    essence: "Gom nhiều lệnh ghi liên quan thành 1 gói 'được ăn cả, ngã về không': tất cả thành công thì chốt sổ (**COMMIT**), hễ gãy bất kỳ bước nào giữa chừng thì quay ngược lại như chưa từng xảy ra (**ROLLBACK**).",
    learnAt: { id: "c2_4", label: "Bài 2.4: Transaction, COMMIT & ROLLBACK" }
  },
  {
    key: "cascade_restrict",
    term: "ON DELETE CASCADE / RESTRICT",
    aliases: ["CASCADE", "RESTRICT"],
    cat: "Luật xóa dữ liệu liên kết",
    essence: "**CASCADE:** Xóa cha thì tự động xóa luôn toàn bộ con đi theo (VD: xóa bài ghi âm thì xóa luôn các dòng chép lời). **RESTRICT:** Cấm xóa nếu vẫn còn dữ liệu con quan trọng (VD: cấm xóa user khi còn hóa đơn thanh toán).",
    learnAt: { id: "c2_3", label: "Bài 2.3: Quy Tắc Xóa CASCADE vs RESTRICT" }
  },
  {
    key: "tablegroup",
    term: "TableGroup (Gom cụm bảng)",
    aliases: ["TableGroup"],
    cat: "Tổ chức sơ đồ Database",
    essence: "Từ khóa trong DBML giúp đóng khung các bảng có cùng nghiệp vụ vào chung 1 cụm màu sắc (như 5 Cụm: Tài khoản, Học tập, AI, Thanh toán, Hệ thống) để nhìn sơ đồ 19 bảng không bị rối như mạng nhện.",
    learnAt: { id: "c2_3", label: "Bài 2.3: Chia 5 Cụm Bảng Bằng TableGroup" }
  },
  {
    key: "object_storage",
    term: "Object Storage (Kho lưu file đối tượng)",
    aliases: ["Object Storage"],
    cat: "Lưu trữ file nặng",
    essence: "Loại kho dữ liệu chuyên cất các tệp nhị phân nặng (ảnh, ghi âm, video, PDF) và cấp cho mỗi file một đường dẫn riêng — đại diện tiêu biểu là Amazon S3 và MinIO.",
    learnAt: { id: "c1_5", label: "Bài 1.5: Vì Sao Phải Tách File Nặng Sang MinIO" }
  },
  {
    key: "soft_delete",
    term: "Soft Delete (Xóa mềm)",
    aliases: ["Soft Delete"],
    cat: "An toàn dữ liệu",
    essence: "Không xóa vĩnh viễn dòng dữ liệu khỏi ổ cứng, mà chỉ đánh dấu thời điểm xóa (`deleted_at`) giống cho vào 'Thùng rác' — giúp người dùng khôi phục lại nếu bấm nhầm và giữ lịch sử đối soát.",
    learnAt: { id: "c2_1", label: "Bài 2.1: Soft Delete vs Hard Delete" }
  },
  {
    key: "upsert",
    term: "Upsert (Update + Insert)",
    aliases: ["Upsert"],
    cat: "Thao tác ghi dữ liệu",
    essence: "Gộp 2 thao tác thành 1: nếu bản ghi chưa tồn tại thì thêm mới (Insert), còn nếu đã có sẵn rồi thì cập nhật đè lên (Update) — giúp tránh lỗi trùng lặp dữ liệu khi chạy lại.",
    learnAt: { id: "c2_2", label: "Bài 2.2: Ghi Kết Quả AI An Toàn Với Upsert" }
  },
  {
    key: "migration",
    term: "Database Migration",
    aliases: ["Migration"],
    cat: "Quản lý phiên bản Database",
    essence: "Các tập tin lịch sử ghi lại từng thay đổi cấu trúc bảng (thêm cột mới, tạo bảng mới) theo thứ tự thời gian, giúp cập nhật Database thật an toàn mà không làm mất dữ liệu đang chạy.",
    learnAt: { id: "c2_3", label: "Bài 2.3: Từ Bản Vẽ DBML Ra Database Thật" }
  },
  {
    key: "backup_rpo_rto",
    term: "Backup · RPO · RTO",
    aliases: ["RPO", "RTO", "Backup"],
    cat: "Sao lưu & Khôi phục thảm họa",
    essence: "**Backup** là chép bản dự phòng sang nơi khác đề phòng cháy ổ cứng. **RPO** là lượng dữ liệu tối đa chấp nhận mất (VD: mất tối đa 1 ngày), **RTO** là thời gian tối đa phải khôi phục xong hệ thống.",
    learnAt: { id: "c6_2", label: "Bài 6.2: Sao Lưu Backup & RPO/RTO" }
  },

  // ===== 5. XỬ LÝ NỀN, ĐỒNG BỘ & CHỊU LỖI =====
  {
    key: "queue",
    term: "Message Queue (Hàng đợi công việc)",
    aliases: ["Message Queue", "Queue"],
    cat: "Kiến trúc xử lý bất đồng bộ",
    essence: "Giống 'thanh kẹp phiếu order trước cửa bếp': phục vụ nhận đơn xong kẹp lên thanh rồi đi tiếp, còn đầu bếp (Worker) cứ theo thứ tự lấy từng tờ xuống nấu, không bao giờ làm khách đứng đơ ngoài quầy.",
    learnAt: { id: "c3_1", label: "Bài 3.1: Hàng Đợi Việc (Queue) & Worker" }
  },
  {
    key: "worker",
    term: "Worker (Máy/Tiến trình làm việc nền)",
    aliases: ["GPU Worker", "Worker"],
    cat: "Xử lý tác vụ nặng",
    essence: "Chương trình chạy âm thầm ở hậu trường chuyên nhặt các phiếu việc nặng từ Hàng đợi (Queue) ra xử lý (như chạy AI 4 Trạm mất 6 phút) mà không làm ảnh hưởng tới tốc độ bấm App của người dùng.",
    learnAt: { id: "c3_1", label: "Bài 3.1: Queue & GPU Worker Chạy Nền" }
  },
  {
    key: "cron",
    term: "Cron / Scheduler (Đồng hồ hẹn giờ tự động)",
    aliases: ["Cron Rescue", "Cron Job", "Cron", "Scheduler"],
    cat: "Tự động hóa định kỳ",
    essence: "Bộ đồng hồ báo thức chạy ngầm trên máy chủ (VD: cứ đúng 5 phút tự thức dậy 1 lần) để quét xem có bài AI nào bị treo do cúp điện hay mất mạng không rồi tự động cứu hộ chạy lại.",
    learnAt: { id: "c3_3", label: "Bài 3.3: Tự Cứu Hộ Bằng Cron Rescue Trên VPS" }
  },
  {
    key: "state_machine",
    term: "State Machine (Máy trạng thái)",
    aliases: ["State Machine"],
    cat: "Kiểm soát vòng đời nghiệp vụ",
    essence: "Bản luật quy định rõ một đối tượng có những trạng thái nào (`Đang tải → Chờ AI → Đang xử lý → Hoàn thành / Lỗi`) và chỉ cho phép chuyển bước theo đúng mũi tên hợp lệ — ngăn lỗi nhảy cóc hay xử lý trùng.",
    learnAt: { id: "c3_3", label: "Bài 3.3: State Machine & Chống Kẹt Trạng Thái" }
  },
  {
    key: "idempotency",
    term: "Idempotency (Tính lũy đẳng — Bấm 10 lần như 1)",
    aliases: ["Idempotency-Key", "Idempotency"],
    cat: "Chống trùng lặp giao dịch",
    essence: "Thiết kế sao cho dù khách bấm nút Thanh toán hoặc gửi lại yêu cầu 3 lần do lag mạng, hệ thống vẫn nhận ra cùng 1 mã phiếu và **chỉ trừ tiền / cộng VIP đúng 1 lần duy nhất**.",
    learnAt: { id: "c3_2", label: "Bài 3.2 & 4.2: Idempotency Chống Bấm Đúp" }
  },
  {
    key: "locking_race",
    term: "Race Condition & Locking",
    aliases: ["Race Condition", "Locking", "Deadlock"],
    cat: "Xử lý tranh chấp đồng thời",
    essence: "**Race Condition** là lỗi '2 người cùng lao vào sửa 1 số dư cùng 1 mili-giây' làm sai tiền. **Locking** là chốt khóa cửa cho từng người vào sửa lần lượt; **Deadlock** là cảnh 2 bên cầm chìa khóa của nhau rồi đứng chờ nhau mãi mãi.",
    learnAt: { id: "c3_2", label: "Bài 3.2: Chống Tranh Chấp Đồng Thời (Race Condition & Lock)" }
  },
  {
    key: "subprocess",
    term: "Process · Thread · Subprocess",
    aliases: ["Subprocess", "Process", "Thread"],
    cat: "Hệ điều hành & Quản lý bộ nhớ",
    essence: "**Process** là 1 chương trình độc lập có vùng nhớ riêng; **Thread** là luồng việc chạy chung bộ nhớ bên trong nó. **Subprocess** là gọi mở 1 chương trình con chạy xong rồi tắt hẳn — dùng để ép GPU xả sạch 100% 8GB VRAM sau mỗi trạm AI!",
    learnAt: { id: "c5_1", label: "Bài 5.1: Vì Sao Phải Chạy AI Bằng Subprocess" }
  },
  {
    key: "oom",
    term: "OOM (Out Of Memory — Tràn bộ nhớ)",
    aliases: ["OOM"],
    cat: "Lỗi sập phần cứng",
    essence: "Lỗi xảy ra khi chương trình ngốn vượt quá dung lượng RAM hoặc 8GB VRAM có sẵn, khiến hệ điều hành lập tức 'giết chết' chương trình đó để tự bảo vệ máy.",
    learnAt: { id: "c5_1", label: "Bài 5.1: Chống Tràn 8GB VRAM (OOM)" }
  },
  {
    key: "container",
    term: "Container (Hộp chạy phần mềm)",
    aliases: ["Container"],
    cat: "Triển khai hệ thống",
    essence: "Một phần mềm đang chạy thực tế bên trong chiếc hộp khép kín do Docker tạo ra (VD: hộp chạy FastAPI riêng, hộp chạy PostgreSQL riêng — hộp này lỗi không làm hỏng cài đặt của hộp kia).",
    learnAt: { id: "c6_2", label: "Bài 6.2: Docker Container & Volume" }
  },

  // ===== 6. BẢO MẬT & KIỂM SOÁT TRUY CẬP =====
  {
    key: "jwt",
    term: "JWT (JSON Web Token — Thẻ ra vào có chữ ký)",
    aliases: ["JWT"],
    cat: "Bảo mật đăng nhập",
    essence: "Chiếc 'thẻ nhân viên có dấu mộc chống giả' mà Server cấp sau khi bạn đăng nhập thành công. Những lần bấm sau, App chỉ cần chìa thẻ này ra là Server biết ngay bạn là ai mà không cần nhập lại mật khẩu.",
    learnAt: { id: "c4_1", label: "Bài 4.1: Đăng Nhập JWT, Access/Refresh Token" }
  },
  {
    key: "token",
    term: "Token (Thẻ xác thực)",
    aliases: ["Access Token", "Refresh Token", "Token"],
    cat: "Bảo mật & AI",
    essence: "Trong bảo mật: chuỗi mã đại diện cho quyền đăng nhập (**Access Token** hết hạn nhanh 15 phút để an toàn, **Refresh Token** dùng để xin cấp lại thẻ mới). Trong AI: đơn vị cắt nhỏ văn bản (~1 từ/âm tiết) để tính giới hạn đọc của mô hình.",
    learnAt: { id: "c4_1", label: "Bài 4.1 (Thẻ JWT) & Bài 5.2 (Token AI)" }
  },
  {
    key: "idor",
    term: "IDOR (Lỗ hổng đổi mã xem trộm)",
    aliases: ["IDOR"],
    cat: "Lỗ hổng bảo mật kinh điển",
    essence: "Lỗi cực nguy hiểm khi người dùng A đổi mã bài trên đường dẫn (từ `bai_10` thành `bai_11`) mà máy chủ quên kiểm tra 'bài này có đúng của A không?', dẫn đến đọc trộm sạch dữ liệu người khác.",
    learnAt: { id: "c4_1", label: "Bài 4.1: Chống Xem Trộm IDOR Bằng Kiểm Tra Chủ Sở Hữu" }
  },
  {
    key: "hmac",
    term: "HMAC (Chữ ký xác thực tin nhắn)",
    aliases: ["HMAC"],
    cat: "Mật mã bảo mật",
    essence: "'Con dấu mật mã' tạo từ nội dung tin nhắn trộn với một mật khẩu bí mật chỉ 2 bên biết (VD: App và MoMo). Nhờ kiểm tra chữ ký HMAC, máy chủ phát hiện ngay nếu kẻ xấu giả mạo tin báo đã chuyển khoản.",
    learnAt: { id: "c4_2", label: "Bài 4.2: Xác Thực Webhook Thanh Toán Bằng HMAC" }
  },
  {
    key: "argon2",
    term: "Argon2 / Bcrypt (Băm mật khẩu một chiều)",
    aliases: ["Argon2", "Bcrypt"],
    cat: "Bảo mật mật khẩu",
    essence: "Thuật toán 'xay nhuyễn' mật khẩu thành chuỗi mã lộn xộn một chiều (không thể dịch ngược lại mật khẩu gốc), trộn thêm muối ngẫu nhiên (Salt) — để lỡ bị lộ Database thì hacker cũng không đọc được mật khẩu của khách.",
    learnAt: { id: "c4_1", label: "Bài 4.1: Hash Mật Khẩu An Toàn Với Argon2 + Salt" }
  },
  {
    key: "rate_limit",
    term: "Rate Limit (Giới hạn tốc độ bấm)",
    aliases: ["Rate Limit", "Rate Limiting"],
    cat: "Chống spam & quá tải",
    essence: "Luật 'mỗi người chỉ được gửi tối đa X yêu cầu trong 1 phút' (đặt ngay tại cổng Nginx/Redis) để chặn kẻ xấu dùng bot bấm hàng nghìn lần làm treo máy chủ hoặc dò mật khẩu.",
    learnAt: { id: "c1_2", label: "Bài 1.2: Cổng Nginx & Rate Limiting" }
  },
  {
    key: "ddos",
    term: "DDoS (Tấn công làm ngập cổng)",
    aliases: ["DDoS"],
    cat: "Tấn công mạng",
    essence: "Kẻ xấu huy động hàng chục nghìn máy tính ảo cùng lao vào gửi yêu cầu dồn dập khiến đường mạng và máy chủ tắc nghẽn hoàn toàn, người dùng thật không vào được.",
    learnAt: { id: "c1_2", label: "Bài 1.2: Bảo Vệ Cổng Mạng" }
  },
  {
    key: "quota",
    term: "Quota (Hạn mức sử dụng)",
    aliases: ["Quota"],
    cat: "Kiểm soát tài nguyên & Gói cước",
    essence: "Định mức giới hạn tài nguyên cho từng gói người dùng (VD: gói Free chỉ được AI tóm tắt tối đa 30 phút/tháng, gói VIP được 1.000 phút/tháng) để tránh bị lạm dụng đốt cháy máy GPU.",
    learnAt: { id: "c4_2", label: "Bài 4.2: Quản Lý Gói VIP & Trừ Hạn Mức Quota" }
  },

  // ===== 7. THUẬT NGỮ AI, SẢN PHẨM & ĐO LƯỜNG =====
  {
    key: "llm",
    term: "LLM (Large Language Model)",
    aliases: ["LLM"],
    cat: "Trí tuệ nhân tạo",
    essence: "Mô hình ngôn ngữ lớn (như ChatGPT, Gemini, Qwen) có khả năng đọc hiểu văn bản dài, tóm tắt ý chính, tạo câu hỏi ôn tập và trả lời câu hỏi giống con người.",
    learnAt: { id: "c5_1", label: "Bài 5.1 & 5.2: Dây Chuyền LLM & Ép Khuôn JSON" }
  },
  {
    key: "vad",
    term: "VAD (Voice Activity Detection)",
    aliases: ["VAD"],
    cat: "Xử lý âm thanh AI",
    essence: "Bộ lọc thông minh tự phát hiện và cắt bỏ các khoảng im lặng, tiếng quạt/tiếng sột soạt trong file ghi âm trước khi đưa cho AI đọc chữ — vừa giúp AI nhanh hơn, vừa tránh AI bị 'ảo giác' tự bịa lời.",
    learnAt: { id: "c5_1", label: "Bài 5.1: Trạm 1 — Chuẩn Hóa Âm Thanh & VAD" }
  },
  {
    key: "prompt",
    term: "Prompt (Câu lệnh giao việc cho AI)",
    aliases: ["Prompt Injection", "Prompt"],
    cat: "Kỹ thuật điều khiển AI",
    essence: "Bản hướng dẫn chi tiết bằng chữ gửi cho AI để nó biết phải làm gì và trả kết quả theo định dạng nào. **Prompt Injection** là chiêu trò kẻ xấu giấu lệnh độc vào văn bản để lừa AI làm sai chỉ thị gốc.",
    learnAt: { id: "c5_2", label: "Bài 5.2: Ép Khuôn Đầu Ra & Chống Prompt Injection" }
  },
  {
    key: "rag",
    term: "RAG (Tra tài liệu trước khi AI trả lời)",
    aliases: ["RAG"],
    cat: "Kiến trúc AI Hỏi-Đáp",
    essence: "Kỹ thuật tìm đúng các đoạn bài giảng thật trong kho (như Qdrant) rồi nhét kèm vào câu hỏi cho AI đọc trước khi trả lời — giúp AI trả lời bám sát lời thầy giảng, không tự bịa kiến thức sai.",
    learnAt: { id: "c5_2", label: "Bài 5.2: Tư Duy RAG Cho Tính Năng Hỏi-Đáp" }
  },
  {
    key: "quantization",
    term: "Quantization (Nén nhẹ mô hình AI 4-bit)",
    aliases: ["Quantization"],
    cat: "Tối ưu phần cứng AI",
    essence: "Kỹ thuật làm tròn các con số bên trong mô hình AI từ 16-bit xuống 4-bit để giảm kích thước xuống gần 4 lần — giúp mô hình AI lớn có thể nhét vừa card đồ họa 8GB VRAM ở nhà mà chất lượng gần như giữ nguyên.",
    learnAt: { id: "c5_1", label: "Bài 5.1: Chạy Mô Hình 7B Trên 8GB VRAM" }
  },
  {
    key: "mvp",
    term: "MVP (Sản phẩm khả dụng tối thiểu)",
    aliases: ["MVP"],
    cat: "Quản lý phạm vi dự án",
    essence: "Phiên bản đầu tiên gọn nhất nhưng chạy ngon lành trọn vẹn luồng giá trị cốt lõi để ra mắt sớm và kiểm chứng người dùng thật — cắt bỏ các tính năng 'râu ria' làm chậm tiến độ sang Giai đoạn 2.",
    learnAt: { id: "c0_4", label: "Bài 0.5: Cắt Phạm Vi MVP (Story Map)" }
  },
  {
    key: "qps",
    term: "QPS (Queries Per Second)",
    aliases: ["Peak QPS", "QPS"],
    cat: "Chỉ số đo tải hệ thống",
    essence: "Số lượng yêu cầu đổ về máy chủ trong **1 giây**. **Peak QPS** là con số vào giờ cao điểm đông nhất (như lúc cả lớp vừa tan học bấm nộp bài cùng lúc) — kỹ sư luôn thiết kế theo giờ cao điểm.",
    learnAt: { id: "c0_2", label: "Bài 0.2: Con Số Vàng Latency & Peak QPS" }
  },
  {
    key: "latency",
    term: "Latency (Độ trễ)",
    aliases: ["Latency"],
    cat: "Chỉ số hiệu năng",
    essence: "Khoảng thời gian người dùng phải chờ từ lúc bấm nút đến khi nhận được phản hồi (tính bằng mili-giây `ms` hoặc giây `s`). Độ trễ càng nhỏ, App càng mượt.",
    learnAt: { id: "c0_2", label: "Bài 0.2: Bảng Con Số Vàng Độ Trễ" }
  },
  {
    key: "throughput",
    term: "Throughput & Bandwidth",
    aliases: ["Throughput", "Bandwidth"],
    cat: "Chỉ số hiệu năng",
    essence: "**Throughput** là tổng số lượt việc hệ thống gánh được mỗi giây (sức chứa). **Bandwidth (Băng thông)** là độ rộng đường ống mạng truyền được tối đa bao nhiêu MB mỗi giây.",
    learnAt: { id: "c0_2", label: "Bài 0.2: Phân Biệt Latency, Throughput & Bandwidth" }
  },
  {
    key: "spof",
    term: "SPOF (Điểm chết đơn lẻ)",
    aliases: ["SPOF"],
    cat: "Độ ổn định hệ thống",
    essence: "Một bộ phận mà chỉ cần mình nó hỏng là kéo sập toàn bộ hệ thống (không có phương án dự phòng hay tự cứu). Kỹ sư System Design luôn đi soi SPOF để chặn trước.",
    learnAt: { id: "c0_3", label: "Bài 0.3: Tư Duy Phản Biện & Soi Điểm Chết SPOF" }
  },
  {
    key: "sequence",
    term: "Sequence Diagram (Sơ đồ trình tự thời gian)",
    aliases: ["Sequence Diagram", "Sequence"],
    cat: "Loại sơ đồ kỹ thuật",
    essence: "Sơ đồ vẽ theo chiều thời gian từ trên xuống dưới, chỉ rõ từng bước `Bước 1 → Bước 2 → Bước 3` ai gọi ai và trả lại gì (rất dễ đọc cho luồng thanh toán và luồng chạy AI).",
    learnAt: { id: "c0_4", label: "Bài 0.5: 6 Loại Sơ Đồ Chuẩn Trong System Design" }
  },
  {
    key: "flowchart",
    term: "Flowchart (Lưu đồ rẽ nhánh)",
    aliases: ["Flowchart"],
    cat: "Loại sơ đồ kỹ thuật",
    essence: "Sơ đồ biểu diễn luồng đi kèm các câu hỏi rẽ nhánh Có/Không (hình thoi), giúp thấy rõ mọi tình huống bình thường lẫn tình huống lỗi.",
    learnAt: { id: "c0_4", label: "Bài 0.5: 6 Loại Sơ Đồ Chuẩn Trong System Design" }
  },
  {
    key: "architecture",
    term: "Architecture (Kiến trúc hệ thống)",
    aliases: ["Architecture"],
    cat: "Bản vẽ tổng thể",
    essence: "Sơ đồ 'tổng mặt bằng' chỉ rõ hệ thống có bao nhiêu khối chính (App, Nginx, FastAPI, 3 Kho dữ liệu, Máy GPU), đặt ở đâu và kết nối với nhau bằng đường mạng nào.",
    learnAt: { id: "c1_lab", label: "Bài Thực Hành Ch.1: Tự Vẽ Tab 01 Architecture" }
  },
  {
    key: "deployment",
    term: "Deployment (Triển khai chạy thật)",
    aliases: ["Deployment"],
    cat: "Vận hành hệ thống",
    essence: "Đưa toàn bộ code và Database từ máy tính cá nhân lên chạy ổn định 24/7 trên máy chủ thật (VPS + GPU), kèm theo đóng gói Docker, sao lưu và theo dõi lỗi.",
    learnAt: { id: "c6_1", label: "Chương 6: Triển Khai 2 Máy VPS + GPU Thật" }
  },
  {
    key: "offline",
    term: "Offline-first (Chạy được khi mất mạng)",
    aliases: ["Offline"],
    cat: "Trải nghiệm App di động",
    essence: "Thiết kế App lưu dữ liệu tạm ngay vào máy điện thoại trước, không phụ thuộc 100% vào sóng Internet — giúp sinh viên ghi âm ở giảng đường tầng hầm mất 4G không bị mất bài.",
    learnAt: { id: "c4_3", label: "Bài 4.3: Lưu Tạm Offline SQLite & Tự Đồng Bộ" }
  },
  {
    key: "load_balancer",
    term: "Load Balancer (Bộ cân bằng tải)",
    aliases: ["Load Balancer"],
    cat: "Mở rộng quy mô (Cấp 2)",
    essence: "'Anh điều phối giao thông' đứng trước nhiều máy chủ giống nhau: chia đều khách vào các máy đang rảnh, hễ 1 máy bị hỏng thì tự động chuyển khách sang các máy còn sống.",
    learnAt: { id: "s01", label: "Bài S1 (Cấp 2): Scale Out & Load Balancer" }
  },
  {
    key: "replication",
    term: "Replication (Nhân bản Database)",
    aliases: ["Replication"],
    cat: "Mở rộng quy mô (Cấp 2)",
    essence: "Tạo thêm các bản sao Database tự động chép theo máy chính: máy chính chuyên Ghi, các máy phụ chuyên Đọc — giúp gánh lượng người xem đông gấp nhiều lần và có bản dự phòng ngay lập tức.",
    learnAt: { id: "s02", label: "Bài S2 (Cấp 2): Database Replication" }
  },
  {
    key: "sharding",
    term: "Sharding (Chia nhỏ dữ liệu sang nhiều máy)",
    aliases: ["Sharding"],
    cat: "Mở rộng quy mô (Cấp 2)",
    essence: "Khi 1 máy Database đã phình tới hàng tỷ dòng không chứa nổi nữa, tách dữ liệu ra nhiều máy độc lập (VD: user A–M ở máy 1, N–Z ở máy 2) để chia tải cả dung lượng lẫn tốc độ ghi.",
    learnAt: { id: "s03", label: "Bài S3 (Cấp 2): Database Sharding" }
  },
  {
    key: "circuit_breaker",
    term: "Circuit Breaker (Cầu dao tự ngắt)",
    aliases: ["Circuit Breaker"],
    cat: "Chịu lỗi quy mô lớn (Cấp 2)",
    essence: "Giống cầu dao điện trong nhà: khi thấy 1 dịch vụ bên thứ ba bị sập liên tục, cầu dao tự ngắt ngay để trả lỗi nhanh gọn thay vì cố gọi chờ làm cháy dây chuyền cả hệ thống.",
    learnAt: { id: "s06", label: "Bài S6 (Cấp 2): Circuit Breaker & Chống Sập Dây Chuyền" }
  },
  {
    key: "kafka",
    term: "Kafka",
    aliases: ["Kafka"],
    cat: "Hàng đợi siêu tải (Cấp 2)",
    essence: "Hệ thống truyền tải hàng triệu sự kiện mỗi giây dành cho công ty lớn (lưu lại toàn bộ dòng sự kiện trên đĩa để nhiều hệ thống khác nhau đọc lại song song) — vượt mức cần thiết với quy mô MVP nhưng rất quan trọng ở Cấp 2.",
    learnAt: { id: "s07", label: "Bài S7 (Cấp 2): Event Streaming & Kafka" }
  },
  {
    key: "microservices",
    term: "Monolith vs Microservices",
    aliases: ["Microservices", "Monolith"],
    cat: "Kiến trúc tổ chức code",
    essence: "**Monolith** gom toàn bộ tính năng vào 1 ứng dụng Backend gọn gàng (tối ưu cho đội nhỏ & MVP). **Microservices** xé nhỏ thành hàng chục dịch vụ chạy riêng biệt cho đội ngũ hàng trăm lập trình viên.",
    learnAt: { id: "c0_arch", label: "Bài 0.4: Bản Đồ 6 Kiến Trúc Backend (4 Trục)" }
  },
  {
    key: "sync_async",
    term: "Sync (Đồng bộ) vs Async (Bất đồng bộ)",
    aliases: ["Async", "Sync"],
    cat: "Kiểu xử lý yêu cầu",
    essence: "**Sync (Đồng bộ):** Gửi yêu cầu xong phải đứng chờ làm xong mới đi tiếp (hợp việc nhanh dưới 0.5 giây). **Async (Bất đồng bộ):** Gửi phiếu xong đi làm việc khác ngay, lát làm xong hệ thống tự báo ngược lại (bắt buộc cho việc AI chạy vài phút).",
    learnAt: { id: "c0_1", label: "Bài 0.1 & Chương 3: Xử Lý Bất Đồng Bộ" }
  },
  {
    key: "enum",
    term: "Enum (Danh sách giá trị cố định)",
    aliases: ["Enum", "ENUM"],
    cat: "Kiểu dữ liệu Database",
    essence: "Kiểu cột khóa cứng chỉ cho phép chọn 1 trong vài nhãn quy định sẵn (VD: trạng thái chỉ được là `PENDING`, `PROCESSING`, `COMPLETED`, `FAILED`) để lập trình viên không bao giờ gõ sai chính tả làm gãy hệ thống.",
    learnAt: { id: "c2_1", label: "Bài 2.1: Thiết Kế Cột & Kiểu Dữ Liệu Enum" }
  },
  {
    key: "pagination",
    term: "Pagination (Phân trang dữ liệu)",
    aliases: ["Cursor Pagination", "Pagination"],
    cat: "Tối ưu tải danh sách",
    essence: "Chia danh sách dài thành từng trang nhỏ (VD: mỗi lần chỉ tải 20 bài ghi âm thay vì kéo cả 10.000 bài một lúc) để App mở nhanh và không làm tràn RAM điện thoại.",
    learnAt: { id: "c1_4", label: "Bài 1.4: API Contract & Phân Trang" }
  },
  {
    key: "healthcheck",
    term: "Healthcheck (Kiểm tra nhịp tim)",
    aliases: ["Healthcheck"],
    cat: "Giám sát vận hành",
    essence: "Đường dẫn kiểm tra sức khỏe tự động (như `/api/v1/health`) để hệ thống cứ vài giây lại hỏi 'Server, Database, Redis còn sống khỏe không?' — nếu thấy treo sẽ tự động khởi động lại.",
    learnAt: { id: "c6_2", label: "Bài 6.2: Docker Healthcheck & Tự Khởi Động Lại" }
  },
  {
    key: "cookie",
    term: "Cookie (Mẫu giấy nhớ trên trình duyệt)",
    aliases: ["Cookie", "Cookies"],
    cat: "Lưu phiên trên Web",
    essence: "Mẩu dữ liệu nhỏ mà trình duyệt Web tự động lưu và tự đính kèm vào mỗi lần gửi yêu cầu lên máy chủ (hay dùng để giữ trạng thái đăng nhập trên Web, cần bật cờ `HttpOnly` để chống đánh cắp).",
    learnAt: { id: "c4_1", label: "Bài 4.1: So Sánh Cookie vs Bearer Token JWT" }
  },
  {
    key: "hash_encrypt",
    term: "Encoding · Encryption · Hashing",
    aliases: ["Encryption", "Hashing", "Encoding", "Hash"],
    cat: "3 Khái niệm mật mã dễ nhầm",
    essence: "**Encoding** chỉ đổi định dạng cho dễ truyền (ai cũng dịch ngược được). **Encryption** là khóa bằng chìa khóa (có chìa thì mở ngược lại được — như HTTPS). **Hashing** là xay nhuyễn một chiều không thể dịch ngược (dùng lưu mật khẩu).",
    learnAt: { id: "c4_1", label: "Bài 4.1: Phân Biệt Encoding · Encryption · Hashing" }
  },
  {
    key: "salt",
    term: "Salt (Muối ngẫu nhiên cho mật khẩu)",
    aliases: ["Salt"],
    cat: "Bảo mật mật khẩu",
    essence: "Một chuỗi ký tự ngẫu nhiên trộn thêm vào từng mật khẩu trước khi băm (Hash), giúp 2 người đặt cùng mật khẩu `123456` vẫn cho ra 2 mã băm hoàn toàn khác nhau — chống hacker tra bảng dò mật khẩu.",
    learnAt: { id: "c4_1", label: "Bài 4.1: Hash Mật Khẩu + Salt" }
  },
  {
    key: "sla",
    term: "Availability & SLA (Độ sẵn sàng 99.9%)",
    aliases: ["Availability", "SLA"],
    cat: "Chỉ số vận hành hệ thống",
    essence: "Cam kết tỷ lệ thời gian hệ thống chạy ổn định không bị sập trong năm. VD: **99.9%** nghĩa là cả năm hệ thống chỉ được phép ngừng hoạt động tối đa khoảng **8.7 giờ**.",
    learnAt: { id: "c0_3", label: "Bài 0.3: Tư Duy Thiết Kế Chịu Lỗi & Availability" }
  },
  {
    key: "structured_log",
    term: "Structured Log (Nhật ký hệ thống dạng JSON)",
    aliases: ["Structured Log", "Log"],
    cat: "Theo dõi & Truy tìm lỗi",
    essence: "Ghi lại toàn bộ sự kiện và lỗi xảy ra trên máy chủ theo cấu trúc rõ ràng (thời gian, mức độ `INFO/WARN/ERROR`, mã yêu cầu) để khi App bị lỗi lúc 2h sáng vẫn truy ra nguyên nhân trong vài giây.",
    learnAt: { id: "c6_2", label: "Bài 6.2: Ghi Log Chuẩn & Giám Sát Hệ Thống" }
  },
  {
    key: "domain_subdomain",
    term: "Domain & Subdomain (Tên miền chính & phụ)",
    aliases: ["Subdomain", "Domain"],
    cat: "Địa chỉ Web",
    essence: "**Domain** là tên địa chỉ chính của dự án (VD: `ghiam.vn`). **Subdomain** là các nhánh con gắn phía trước để tách khu vực chức năng (VD: `api.ghiam.vn` cho Backend, `share.ghiam.vn` cho trang xem bài chia sẻ).",
    learnAt: { id: "c1_1", label: "Bài 1.1: Tên Miền, Subdomain & DNS" }
  },
  {
    key: "multipart",
    term: "multipart/form-data",
    aliases: ["multipart/form-data"],
    cat: "Cách gửi file qua HTTP",
    essence: "Định dạng đóng gói đặc biệt của HTTP cho phép gửi kèm **file nhị phân nặng** (như file ghi âm `.m4a`, ảnh chụp) song song với các trường chữ thông thường.",
    learnAt: { id: "c1_2", label: "Bài 1.2: 4 Phần HTTP Request & Gửi File" }
  },
  {
    key: "context_window",
    term: "Context Window & TTFT (Giới hạn đọc & tốc độ phản hồi AI)",
    aliases: ["Context Window", "TTFT"],
    cat: "Thông số chạy AI LLM",
    essence: "**Context Window** là độ dài văn bản tối đa mà mô hình AI đọc hiểu được trong 1 lần (vượt quá phải cắt nhỏ). **TTFT (Time To First Token)** là thời gian từ lúc hỏi đến khi AI nhả ra chữ đầu tiên.",
    learnAt: { id: "c5_2", label: "Bài 5.2: Giới Hạn Ngữ Cảnh & Tối Ưu Tốc Độ AI" }
  },
  {
    key: "rbac",
    term: "RBAC (Phân quyền theo vai trò)",
    aliases: ["RBAC"],
    cat: "Kiểm soát quyền hạn",
    essence: "Chia người dùng theo vai trò (`Sinh viên Free`, `Sinh viên VIP`, `Admin`) và gắn quyền rõ ràng cho từng vai trò — ai không có quyền thì bị máy chủ chặn ngay từ cửa.",
    learnAt: { id: "c4_1", label: "Bài 4.1: Xác Thực Danh Tính & Phân Quyền" }
  },
  {
    key: "story_map",
    term: "Story Map (Bản đồ hành trình & cắt phạm vi tính năng)",
    aliases: ["Story Map"],
    cat: "Lập kế hoạch sản phẩm",
    essence: "Bản đồ xếp các bước người dùng đi từ trái sang phải (Đăng nhập → Ghi âm → Xem AI → Chia sẻ), rồi kẻ 1 đường ngang tách rõ: phía trên là **làm ngay cho MVP**, phía dưới là **để Sau MVP**.",
    learnAt: { id: "c0_4", label: "Bài 0.5 & Thực Hành Ch.0: Vẽ Tab 06 Story Map" }
  },
  {
    key: "top_down",
    term: "Top-Down (Học từ toàn cảnh xuống chi tiết)",
    aliases: ["Top-Down"],
    cat: "Phương pháp học hệ thống",
    essence: "Đứng nhìn tổng thể cả tòa nhà trước để biết từng phần nằm ở đâu và để làm gì, rồi mới mổ xẻ dần từng tầng — giúp nhớ bản chất lâu hơn hẳn so với học vẹt từng định nghĩa rời rạc.",
    learnAt: { id: "c0_1", label: "Bài 0.1: Bức Tranh Toàn Cảnh 6 Mảnh Ghép" }
  },
  {
    key: "ssh_nat",
    term: "SSH & NAT",
    aliases: ["SSH", "NAT"],
    cat: "Kết nối & Mạng máy chủ",
    essence: "**SSH** là đường điều khiển từ xa có mã hóa giúp bạn mở cửa sổ dòng lệnh để quản trị máy chủ VPS. **NAT** là cơ chế cục phát Wi-Fi ở nhà giấu máy tính cá nhân sau 1 IP chung khiến ngoài Internet không gọi thẳng vào được (lý do cần WireGuard VPN).",
    learnAt: { id: "c6_1", label: "Bài 6.1: Vượt NAT Nhà Bằng WireGuard VPN" }
  },
  {
    key: "modular_monolith",
    term: "Modular Monolith",
    aliases: ["Modular Monolith", "Monolithic"],
    cat: "Kiến trúc Backend (Trục 1)",
    essence: "Vẫn chạy gọn trong 1 ứng dụng Backend + 1 Database chung (dễ code, rẻ server), nhưng bên trong ngăn vách rõ theo từng module nghiệp vụ — mỗi bảng chỉ 1 module làm chủ. Đây chính là kiến trúc App Ghi Âm đang dùng!",
    learnAt: { id: "c0_arch", label: "Bài 0.4: Bản Đồ 6 Kiến Trúc Backend (4 Trục)" }
  },
  {
    key: "event_driven",
    term: "Event-Driven (Hướng sự kiện)",
    aliases: ["Event-Driven"],
    cat: "Kiến trúc giao tiếp (Trục 2)",
    essence: "Thay vì gọi trực tiếp rồi đứng đợi nhau, bên A phát 1 sự kiện/phiếu việc vào hàng đợi (Redis Queue / Kafka) để các bên khác tự nghe và xử lý ngầm (App Ghi Âm dùng cho luồng chạy AI 6 phút).",
    learnAt: { id: "c0_arch", label: "Bài 0.4 & Chương 3: Hàng Đợi & Event-Driven" }
  },
  {
    key: "serverless",
    term: "Serverless (AWS Lambda / Cloud Functions)",
    aliases: ["Serverless", "Cold Start"],
    cat: "Kiến trúc hạ tầng (Trục 3)",
    essence: "Không thuê máy VPS chạy 24/7, chỉ đẩy từng hàm nhỏ lên Cloud — có người gọi thì Cloud mới bật máy chạy rồi tắt. Dễ bị khựng lần đầu (**Cold Start**) và không hợp chạy AI nặng 8GB VRAM dài 6 phút.",
    learnAt: { id: "c0_arch", label: "Bài 0.4: Bản Đồ 6 Kiến Trúc Backend (4 Trục)" }
  },
  {
    key: "layered_arch",
    term: "Layered Architecture (Kiến trúc 3 tầng)",
    aliases: ["Layered Architecture", "Layered"],
    cat: "Tổ chức code bên trong (Trục 4)",
    essence: "Chia code bên trong mỗi module thẳng 3 tầng từ trên xuống: **Giao diện API (router) → Logic nghiệp vụ (service) → Truy cập dữ liệu (repository)**. Gọn gàng, cực kỳ hợp MVP!",
    learnAt: { id: "c0_arch", label: "Bài 0.4: Bản Đồ 6 Kiến Trúc Backend (4 Trục)" }
  },
  {
    key: "hexagonal_arch",
    term: "Hexagonal Architecture (Kiến trúc Lục giác)",
    aliases: ["Hexagonal Architecture", "Hexagonal"],
    cat: "Tổ chức code bên trong (Trục 4)",
    essence: "Nhốt Lõi nghiệp vụ ở giữa, mọi thứ ngoài (Web, DB, Email, API) gắn qua các lớp Cổng & Bộ chuyển đổi (Port/Adapter) để dễ thay thế sau này. Mạnh cho hệ thống cực lớn sống lâu, nhưng đẻ nhiều file với MVP.",
    learnAt: { id: "c0_arch", label: "Bài 0.4: Bản Đồ 6 Kiến Trúc Backend (4 Trục)" }
  }
];
