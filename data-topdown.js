// GIÁO TRÌNH SYSTEM DESIGN & DATABASE — 7 CHƯƠNG LOGIC CHẶT CHẼ · ĐỒNG BỘ 1-1 VỚI 8 TAB BẢN GIẢNG & 12 TAB BẢN CHỐT
window.TOPDOWN_ROADMAP = [
  {
    "id": "ch0",
    "level": "core",
    "badge": "🏢 CHƯƠNG 0 · TỔNG QUAN, 6 KIẾN TRÚC & CÁCH BUILD SYSTEM DESIGN (5 BÀI + VẼ TAB 06)",
    "title": "Nhìn Tòa Chung Cư, Chọn Đúng Kiến Trúc (4 Trục) & Cắt Phạm Vi MVP",
    "desc": "Nắm nền tảng, vẽ tiến hóa 4 vòng, bản đồ 6 kiến trúc Backend theo 4 trục (Modular Monolith · Layered · Event-Driven · Serverless · Hexagonal · Microservices), khung 7 bước và tự tay vẽ Tab 06 (Story Map).",
    "accent": "var(--cyan)",
    "nodes": [
      {
        "id": "c0_1",
        "code": "0.1",
        "tag": "Toàn cảnh",
        "title": "Nhìn Tòa Chung Cư: Hệ Thống Gồm Đúng 6 Mảnh Gì?",
        "sub": "Đứng từ xa nhìn toàn cảnh 1 phần mềm chạy thật gồm những bộ phận gì và 6 mảnh ghép của App Ghi Âm AI — giải thích bằng tiếng Việt đời thường, không dùng từ khó.",
        "glossary": [
          {
            "term": "System Design (Thiết kế hệ thống)",
            "mean": "Bản vẽ kiến trúc sư trưởng mô tả phần mềm gồm những bộ phận nào, đặt ở máy nào, nối với nhau ra sao và chịu lỗi thế nào TRƯỚC khi viết dòng code đầu tiên.",
            "example": "Trước khi code App Ghi Âm, bạn vẽ sẵn: điện thoại gửi file ghi âm qua cổng bảo vệ → vào máy chủ xử lý → cất file vào kho chứa file → chuyển cho máy chạy AI tóm tắt rồi báo kết quả về điện thoại.",
            "link": "Là bức tranh khung tổng dẫn dắt toàn bộ 7 Chương bạn sắp học."
          },
          {
            "term": "Client (Phía người dùng)",
            "mean": "Phần mềm chạy trực tiếp trên thiết bị người dùng cầm trên tay (ứng dụng điện thoại, trình duyệt web). Vì nằm trên máy người khác nên kẻ xấu có thể chỉnh sửa được — máy chủ KHÔNG BAO GIỜ được tin mù quáng dữ liệu gửi lên.",
            "example": "App Ghi Âm cài trên điện thoại sinh viên (để bấm ghi âm, đọc bài tóm tắt) và trang Web xem bài chia sẻ mở trên trình duyệt.",
            "link": "Mọi yêu cầu từ Client đi tới Máy chủ đều sẽ được học cách bảo vệ ở Chương 1 (Cổng mạng) và Chương 4 (Đăng nhập & Phân quyền)."
          },
          {
            "term": "Server (Máy chủ)",
            "mean": "Máy tính bật 24/7 trên mạng Internet, là nơi duy nhất giữ luật chơi thật (giá gói VIP, quyền chủ sở hữu bài giảng), xử lý nghiệp vụ và quản lý các kho dữ liệu.",
            "example": "Trong dự án có 2 máy chủ: Máy 1 bật 24/7 lo nhận yêu cầu và giữ dữ liệu; Máy 2 có card đồ họa mạnh chuyên chạy AI tóm tắt bài giảng.",
            "link": "Client gọi tới Server qua đường mạng (Chương 1) và Server cất dữ liệu lâu dài vào Database (Chương 2)."
          },
          {
            "term": "Frontend vs Backend",
            "mean": "**Frontend** là toàn bộ phần giao diện người dùng nhìn thấy và bấm được trên màn hình (nút Ghi âm, danh sách môn học, màn hình đọc bài). **Backend** là phần code chạy ngầm trên máy chủ để kiểm tra quyền, tính tiền, lưu dữ liệu và giao việc cho AI.",
            "example": "Khi sinh viên bấm nút Lưu bài trên màn hình (**Frontend**), yêu cầu được gửi lên phần xử lý ngầm trên máy chủ (**Backend**) để kiểm tra tài khoản rồi cất vào kho.",
            "link": "Hai đầu này giao tiếp với nhau qua cầu nối API ở mục số 6 ngay bên dưới."
          },
          {
            "term": "CPU · GPU · RAM vs Ổ cứng (SSD)",
            "mean": "**CPU** là bộ não đa năng xử lý logic thông thường; **GPU** là chip có hàng nghìn nhân tính song song chuyên chạy AI cực nhanh; **RAM** là bàn làm việc siêu tốc (`< 1 mili-giây`) nhưng **tắt điện là mất sạch**; **Ổ cứng (SSD)** chậm hơn RAM một chút nhưng **tắt điện dữ liệu vẫn còn nguyên**.",
            "example": "Những việc cần cực nhanh như hàng đợi tạm sẽ đặt trên **RAM** (kèm cơ chế chép dự phòng ra ổ cứng); còn tài khoản, bài ghi âm, lịch sử thanh toán bắt buộc cất trên **Ổ cứng**; còn AI chạy trên **GPU**.",
            "link": "Hiểu 4 linh kiện này là nền móng cho tốc độ hệ thống (Bài 0.2), kho dữ liệu (Chương 2–3) và chạy AI (Chương 5)."
          },
          {
            "term": "API & JSON",
            "mean": "**API** là người bồi bàn đứng giữa để Frontend gửi yêu cầu và Backend trả kết quả theo đúng quy ước. **JSON** là hộp đựng dữ liệu dạng chữ cực gọn theo cặp `\"tên\": giá trị` (VD: `{\"mon\": \"Giải tích 1\", \"so_phut\": 90}`) mà mọi App và Server đều đọc hiểu được.",
            "example": "App điện thoại muốn lấy danh sách môn học → gọi **API** lên máy chủ → máy chủ trả về một hộp chữ **JSON** chứa tên các môn để App hiện lên màn hình.",
            "link": "Sẽ học cách thiết kế đường dẫn API và bản hợp đồng dữ liệu cực kỹ ở Chương 1 (Bài 1.3 & 1.4)."
          },
          {
            "term": "Đồng bộ (Sync) vs Bất đồng bộ (Async)",
            "mean": "**Đồng bộ (Sync):** Gửi yêu cầu xong phải đứng yên chờ làm xong mới đi tiếp (chỉ hợp việc nhanh dưới 0.5 giây). **Bất đồng bộ (Async):** Gửi phiếu yêu cầu xong nhận giấy hẹn đi làm việc khác ngay, lát làm xong hệ thống tự báo ngược lại (bắt buộc cho việc lâu vài phút).",
            "example": "Đăng nhập mất `0.1 giây` → chạy **Đồng bộ** (chờ xong luôn). Chạy AI tóm tắt bài giảng 90 phút mất `6 phút` → bắt buộc chạy **Bất đồng bộ** (máy chủ nhận phiếu xong báo đã nhận trong 1 giây, làm ngầm xong sẽ gửi chuông thông báo về máy!).",
            "link": "Đây là tư duy xương sống giúp bạn hiểu toàn bộ Chương 3 (Hàng đợi việc & Xử lý nặng)."
          }
        ],
        "essence": [
          "Mọi hệ thống phần mềm chạy thật đều chỉ ghép từ đúng **6 mảnh rõ ràng**:\n• **Mảnh 1 (Phạm vi):** Chọn tính năng nào làm trước cho bản đầu tiên (MVP), tính năng nào để sau.\n• **Mảnh 2 (Mạng & Kiến trúc tổng):** Điện thoại nói chuyện với máy chủ qua cổng nào, chia mấy kho dữ liệu.\n• **Mảnh 3 (Database):** Thiết kế các bảng lưu tài khoản, bài học, tiền bạc sao cho không rối và không mất.\n• **Mảnh 4 (Xử lý nặng & Tự cứu):** Cách xử lý việc lâu (AI 6 phút) và tự cứu khi cúp điện/rớt mạng.\n• **Mảnh 5 (An ninh & Thanh toán):** Đăng nhập, chống xem trộm, xác thực chuyển khoản và ghi âm khi mất sóng.\n• **Mảnh 6 (Phòng máy AI & Triển khai):** Tối ưu chạy AI trên máy thật và đưa cả hệ thống lên chạy 24/7.",
          "Khóa học này đi đúng thứ tự **7 Chương (Chương 0 → Chương 6)** tương ứng 1-1 với 12 tờ bản vẽ trên Draw.io: học xong Chương nào, bạn tự tay vẽ xong đúng phần bản vẽ của Chương đó — hết Chương 6 là bạn đủ sức tự thiết kế lại toàn bộ hệ thống từ giấy trắng!"
        ],
        "diagram": {
          "chain": [
            {
              "title": "Ch.0: Phạm vi",
              "sub": "Tab 06 Story Map",
              "color": "cyan"
            },
            {
              "title": "Ch.1: Mạng & Arch",
              "sub": "Tab 01 Architecture",
              "color": "blue"
            },
            {
              "title": "Ch.2: DB 5 Cụm",
              "sub": "Tab 02 (19 Bảng)",
              "color": "green"
            },
            {
              "title": "Ch.3-4: Luồng & Khóa",
              "sub": "Tab 03a/b · 04 · 07",
              "color": "amber"
            },
            {
              "title": "Ch.5-6: AI & Deploy",
              "sub": "Tab 05 · 08 · 00",
              "color": "purple"
            }
          ],
          "arrows": [
            "→",
            "→",
            "→",
            "→"
          ],
          "caption": "Học tới Chương nào → Vẽ đúng Tab đó trên Draw.io → Hết 7 Chương = Đủ 12/12 Tab!"
        },
        "mechanics": [
          "Dùng duy nhất 1 công cụ `draw.io` cho cả System Design lẫn Database 5 Cụm — không phân mảnh nhiều tool.",
          "Sau khi nhìn sơ đồ ở Bước 3.2, mở nút `🎨 Bản Giảng (CHƯƠNG 0)` ngay dưới sơ đồ (hoặc tải file `AppGhiAm_Study_Guide.drawio` ở cuối trang): bấm vào bất kỳ khối nào là nhảy thẳng về đúng bài học!"
        ],
        "quiz": "Tại sao học ngược từ bức tranh toàn cảnh (Top-Down) lại giúp tự vẽ sơ đồ nhanh hơn học thuộc từng định nghĩa rời rạc?",
        "checklist": [
          "Hiểu bản chất **System Design** là bản vẽ kiến trúc sư trưởng (hệ thống gồm bộ phận nào, đặt ở đâu, nối với nhau ra sao) TRƯỚC khi viết code để tránh đập đi xây lại.",
          "Phân biệt rạch ròi vai trò của **Client** (App Mobile / Trình duyệt Web trên tay người dùng — không đáng tin 100%) và **Server** (máy chủ bật 24/7 chạy luật nghiệp vụ & giữ dữ liệu thật).",
          "Gọi tên đúng **6 mảnh ghép toàn hệ thống** tương ứng 7 Chương: (1) Phạm vi MVP → (2) Kiến trúc tổng & Mạng → (3) Database 19 bảng (5 Cụm) → (4) Xử lý nặng & Tự cứu hộ → (5) An ninh & Thanh toán → (6) Phòng máy AI & Triển khai 2 máy VPS + GPU.",
          "Hiểu vì sao học ngược **Top-Down** (nhìn toàn cảnh sản phẩm thật trước → mổ xẻ từng tầng) giúp tự vẽ sơ đồ nhanh và nhớ bản chất hơn học thuộc định nghĩa rời rạc.",
          "Biết cách dùng **Bản Giảng Draw.io (8 Tab)** song song với Web Lộ Trình: học Chương nào mở đúng Tab giảng của Chương đó để đối chiếu trực quan.",
          "Phân biệt rạch ròi **Frontend** (giao diện bấm) vs **Backend** (xử lý ngầm & giữ luật) và hiểu **API + JSON** là cầu nối & định dạng dữ liệu giữa hai bên.",
          "Phân biệt bản chất phần cứng: **CPU** (xử lý logic) · **GPU + VRAM** (chạy AI) · **RAM** (siêu nhanh `<1ms`, mất điện là bay) · **Ổ cứng SSD** (bền vững khi tắt máy).",
          "Phân biệt **Đồng bộ (Sync — đứng chờ xong mới đi tiếp)** vs **Bất đồng bộ (Async — gửi phiếu xong đi làm việc khác, lát xong báo lại)**."
        ],
        "refTab": "p00_master",
        "refTables": [],
        "lookAt": "Bấm `📋 Bản Chốt: 00. Master Map` ngay bên dưới để thấy 4 tầng dự án nối nhau, hoặc `🎨 Bản Giảng` để xem bảng giải thích dễ hiểu.",
        "bridge": {
          "from": "Điểm xuất phát từ con số 0 — đứng từ trên cao nhìn trọn 6 mảnh ghép của tòa chung cư trước khi đi vào chi tiết.",
          "next": "Bài 0.2 sẽ cho bạn thấy 6 mảnh này KHÔNG tự rơi từ trời xuống mà mọc dần lên từ 2 ô trắng qua 4 Vòng tiến hóa!"
        },
        "choices": [
          {
            "pick": "Học ngược từ tổng thể (Top-Down) gắn sản phẩm thật",
            "skip": "Học thuộc 40 định nghĩa rời rạc (Bottom-Up)",
            "why": "Thấy trước mục đích từng mảnh ghép giúp nhớ lâu gấp 3 lần và biết chính xác mình đang học để vẽ khối nào."
          }
        ],
        "story": {
          "problem": "Vội mở máy viết code ngay khi chưa có bản vẽ tổng thể → làm tới tuần thứ 3 mới phát hiện lưu file ghi âm sai chỗ làm sập ổ cứng, sửa 1 chỗ kéo hỏng 5 chỗ khác, phải đập đi viết lại từ đầu!",
          "analogy": "Giống xây tòa chung cư: kiến trúc sư PHẢI vẽ bản vẽ cổng bảo vệ, thang máy, đường ống nước, kho chứa trước khi thợ xây đặt viên gạch đầu tiên. Bài 0.1 giúp bạn nhìn rõ mô hình tổng thể tòa nhà đó trước khi soi từng tầng."
        },
        "quizAnswer": "Vì khi thấy trước toàn cảnh tòa nhà (6 mảnh ghép và cách chúng nối nhau), mỗi khái niệm mới bạn học sau này đều có ngay 'cái móc' để treo đúng vị trí (biết nó nằm ở tầng nào, cứu lỗi gì). Ngược lại, học rời rạc từng định nghĩa sẽ không biết lúc đụng dự án thật phải ghép mảnh nào với mảnh nào.",
        "focus": "Nắm 6 khái niệm vỡ lòng của mọi phần mềm (System Design · Client–Server · Frontend–Backend · Phần cứng CPU/GPU/RAM/Ổ cứng · API/JSON · Đồng bộ/Bất đồng bộ) và bức tranh 6 mảnh của App Ghi Âm."
      },
      {
        "id": "c0_2",
        "code": "0.2",
        "tag": "Vẽ Tiến Hóa 4 Vòng",
        "title": "Vẽ Tiến Hóa 4 Vòng (Từ 2 Ô Trắng → Hoàn Chỉnh), Con Số Vàng Latency/QPS & Bản Đồ Phản Xạ",
        "sub": "Nhìn tận mắt 1 kiến trúc mọc lên từng bước từ 2 ô trắng — biết chính xác thấy nỗi đau nào thì tự động bật ra khối nào!",
        "glossary": [
          {
            "term": "Vẽ Tiến Hóa (Evolutionary Design)",
            "mean": "Kỹ thuật vẽ System Design từ tờ giấy trắng theo từng vòng: bắt đầu từ 2 ô đơn giản nhất, chỉ khi chỉ ra được 1 điểm gãy/nghẽn cụ thể mới vẽ thêm đúng 1 khối để chữa.",
            "example": "Vòng 1: App → Server (đau: mất file & lộ cổng) → Vòng 2 thêm Nginx + 3 Kho (đau: AI chạy 6 phút làm treo App) → Vòng 3 thêm Redis Queue + GPU Worker!",
            "link": "Chính là bản đồ tổng dẫn dắt xuyên suốt khóa: **Chương 1 (Vòng 2: Cổng Nginx + 3 Kho)** → **Chương 3 (Vòng 3: Hàng đợi Queue + Chịu lỗi)** → **Chương 4–6 (Vòng 4: Bảo mật + AI + Triển khai thật)**."
          },
          {
            "term": "Latency (Độ trễ)",
            "mean": "Thời gian 1 người dùng phải chờ từ lúc bấm nút tới khi nhận được kết quả đầu tiên (đo bằng ms hoặc giây). Độ trễ càng nhỏ, App càng mượt.",
            "example": "Đọc Redis RAM mất `< 1ms` (chớp mắt); đọc Postgres có Index mất `~10ms`; còn chạy AI 4 Trạm mất `5–6 phút` → không thể bắt người dùng đứng chờ màn hình xoay!",
            "link": "Biết Con số vàng Độ trễ (Latency) giúp bạn quyết định ngay khi nào cần tách Hàng đợi Queue (**Chương 3: Xử lý bất đồng bộ**) hay dùng Bộ nhớ đệm Cache (**Chương 2: Database & Tốc độ đọc**)."
          },
          {
            "term": "Throughput (Lưu lượng)",
            "mean": "Tổng số yêu cầu (hoặc MB dữ liệu) mà hệ thống gánh nổi trong 1 giây. Latency là 'chạy nhanh cỡ nào', còn Throughput là 'chở được bao nhiêu người cùng lúc'. Đi cùng là **Bandwidth (Băng thông — đo bằng MB/s hoặc Mbps)**: độ rộng của đường ống mạng cho phép truyền tối đa bao nhiêu dữ liệu mỗi giây.",
            "example": "1 làn thu phí nhanh 2 giây/xe (Latency thấp), nhưng giờ tan tầm 1.000 xe đổ về vẫn kẹt vì Throughput của 1 làn chỉ gánh được 30 xe/phút.",
            "link": "Đi đôi với QPS bên dưới để ước lượng cần 1 máy hay nhiều máy."
          },
          {
            "term": "QPS & Peak QPS",
            "mean": "QPS = số yêu cầu/giây trung bình (`lượt/ngày ÷ 86.400`). Peak QPS = giờ cao điểm (nhân `5x–10x`). Luôn thiết kế theo Peak QPS chứ không thiết kế theo trung bình.",
            "example": "100 sinh viên nộp bài lúc 11h30 hết tiết = Peak cao đột biến trong 2 phút, trong khi 3h sáng = 0 QPS. Tính ra `< 5 Peak QPS` → 1 VPS FastAPI gánh dư sức!",
            "link": "Là công thức cốt lõi ở Bước 2 của Khung 7 Bước (Bài 0.5)."
          }
        ],
        "essence": [
          "💡 **Mẹo học Top-Down (đừng ngợp!):** Ở Bài 0.2 này bạn chỉ cần nhìn bức tranh lớn để hiểu *khi gặp nỗi đau nào thì thêm khối nào* — chưa cần thuộc chi tiết Nginx, Redis, JWT hay ACID ngay lập tức, vì từ Chương 1 đến Chương 6 ta sẽ mổ kỹ từng khối một!",
          "**CÁCH DÂN SENIOR VẼ SYSTEM DESIGN TỪ GIẤY TRẮNG (TIẾN HÓA 4 VÒNG):**\n• **Vòng 1 (Khởi điểm 2 ô):** `App Điện Thoại → 1 Máy Server`. *(Hỏi ngay: tắt máy mất sạch dữ liệu? Mở cổng trần ra đường bị hack?)*\n• **Vòng 2 (+Bảo vệ & 3 Kho):** Đặt `Nginx :443` chắn cửa; tách `PostgreSQL` (chữ/tiền), `MinIO` (file 15MB), `Redis` (RAM). *(Hỏi ngay: AI chạy 6 phút → điện thoại treo chờ sập luôn?)*\n• **Vòng 3 (+Bất đồng bộ & Tách bếp):** Bơm phiếu việc vào `Redis Queue` trả `HTTP 202 (<1s)` → `GPU Worker` lấy làm nền → xong rung chuông báo ngược!\n• **Vòng 4 (+An ninh & Tự cứu):** Bọc `JWT + IDOR + HMAC`, thêm `Offline SQLite` khi rớt 4G, `Cron Rescue` trên VPS cứu cúp điện, và đường hầm `WireGuard VPN` nối Máy GPU nhà!",
          "**BẢNG CON SỐ VÀNG ĐỘ TRỄ (LATENCY — NHỚ ĐỂ ĐOÁN CHỖ CHẬM TRONG 3 GIÂY):**\n• Đọc trên **RAM / Redis**: `< 1 ms` (nhanh nhất!) · Đọc **PostgreSQL có Index**: `2 – 10 ms` · Đọc **PostgreSQL quét cả bảng không Index**: `500 ms – 5 giây` · Vòng **mạng Internet Việt Nam**: `30 – 150 ms` · Chạy **AI 4 Trạm**: `5 – 6 phút` (bắt buộc tách Queue!).",
          "**BẢN ĐỒ PHẢN XẠ CHỌN KHỐI (GẶP NỖI ĐAU NÀO → VẼ NGAY KHỐI ĐÓ):**\n• File ảnh/âm thanh/video nặng? → **Object Storage (MinIO/S3) + Presigned URL**\n• Việc chạy lâu `> 2–3 giây`? → **Message Queue + Worker nền (HTTP 202)**\n• Đọc lặp lại cực nhiều? → **Index DB + Redis Cache + CDN**\n• Sợ mất tiền/bấm đúp/xem trộm? → **ACID + Locking + Idempotency + JWT/IDOR/HMAC**\n• Sợ cúp điện/rớt mạng? → **State Machine + Cron Rescue (trên VPS) + Offline SQLite**"
        ],
        "diagram": {
          "w": 780,
          "h": 200,
          "boxes": [
            {
              "x": 14,
              "y": 18,
              "w": 175,
              "h": 74,
              "title": "Vòng 1: 2 Ô Gốc",
              "sub": "App → 1 Server",
              "color": "slate"
            },
            {
              "x": 205,
              "y": 18,
              "w": 175,
              "h": 74,
              "title": "Vòng 2: +Cửa & 3 Kho",
              "sub": "Nginx · MinIO · PG · Redis",
              "color": "blue"
            },
            {
              "x": 396,
              "y": 18,
              "w": 175,
              "h": 74,
              "title": "Vòng 3: +Queue & Bếp",
              "sub": "HTTP 202 · GPU · Chuông",
              "color": "purple"
            },
            {
              "x": 587,
              "y": 18,
              "w": 179,
              "h": 74,
              "title": "Vòng 4: +Khiên & Cứu",
              "sub": "IDOR · SQLite · Cron · VPN",
              "color": "green"
            },
            {
              "x": 14,
              "y": 118,
              "w": 752,
              "h": 62,
              "title": "Con Số Vàng Độ Trễ:  RAM/Redis (<1ms)  «  DB Index (2–10ms)  «  Mạng (100ms)  «  AI (6 phút → Bắt buộc Queue!)",
              "sub": "Bấm nút `🎨 Bản Giảng` ở trên để xem trọn Tab `Ch.0B — Vẽ Tiến Hóa 4 Vòng` siêu trực quan trên Draw.io!",
              "color": "amber"
            }
          ],
          "lines": [
            {
              "x1": 189,
              "y1": 55,
              "x2": 205,
              "y2": 55,
              "color": "blue"
            },
            {
              "x1": 380,
              "y1": 55,
              "x2": 396,
              "y2": 55,
              "color": "purple"
            },
            {
              "x1": 571,
              "y1": 55,
              "x2": 587,
              "y2": 55,
              "color": "green"
            }
          ]
        },
        "mechanics": [
          "**Công thức tính nhanh QPS & Băng thông:** `10.000 lượt/ngày / 86.400s ≈ 0.12 QPS` (nhân 10x giờ cao điểm = `~1.2 Peak QPS`) → 1 máy FastAPI gánh dư sức `200+ QPS`! Luôn tính QPS trước khi vẽ Load Balancer hay Sharding.",
          "**Mẹo khi học từng chương sau:** Mỗi khi sang Ch.1 → Ch.6, hãy quay lại nhìn xem chương đó chính là đang phóng to **Vòng mấy** trong sơ đồ 4 Vòng này!"
        ],
        "quiz": "Một tính năng xuất báo cáo PDF tốn 25 giây để máy chủ tạo ra. Dựa vào Bản đồ Phản xạ & Con số vàng độ trễ, bạn phải thêm khối kiến trúc gì và trả mã HTTP nào cho người dùng?",
        "checklist": [
          "Tự vẽ lại được **4 Vòng Tiến Hóa** từ tờ giấy trắng: Vòng 1 (2 ô Client ↔ Server) → Vòng 2 (Tách Nginx + 3 Kho) → Vòng 3 (Thêm Redis Queue + GPU Worker + Push FCM) → Vòng 4 (Bọc Bảo mật, DB 5 Cụm & Deploy 2 Máy).",
          "Nắm nguyên tắc vàng **Vẽ Tiến Hóa**: chỉ vẽ thêm 1 khối mới khi chỉ ra được đúng nỗi đau/điểm nghẽn ở vòng trước (cấm nhồi 15 khối ngay từ nét vẽ đầu tiên).",
          "Phân biệt rạch ròi **Latency** (độ trễ — 1 người chờ bao lâu) vs **Throughput** (lưu lượng — hệ thống gánh bao nhiêu yêu cầu/giây).",
          "Biết tính nhanh **QPS & Peak QPS** (`lượt/ngày ÷ 86.400`, giờ cao điểm nhân `5x–10x`) và ước lượng dung lượng đĩa/tháng từ số người dùng.",
          "Thuộc bảng **Con số vàng độ trễ**: đọc RAM (`<1ms`) · đọc DB có Index (`~10ms`) · gọi mạng Internet (`50–200ms`) · chạy AI (`5–10 phút` → bắt buộc bất đồng bộ).",
          "Thuộc **Bản đồ Phản xạ Thiết kế**: thấy tác vụ nặng `>5s` → bật Queue + `HTTP 202`; thấy file nặng MB/GB → tách Object Storage (MinIO); thấy đọc lặp nhiều → thêm Cache Redis."
        ],
        "refTab": "p01_arch",
        "refTables": [],
        "lookAt": "Bấm `🎨 Bản Giảng (Vẽ Tiến Hóa 4 Vòng)` ngay bên dưới để xem Tab `Ch.0B` (kiến trúc lớn lên từ 2 ô trắng → 9 khối của `Tab 01`)!",
        "bridge": {
          "from": "Từ 6 mảnh ghép ở Bài 0.1, giờ bạn nhìn tận mắt quy trình kiến trúc mọc dần từ 2 ô gốc (`App → Server`) lên hoàn chỉnh.",
          "next": "Bài 0.3 dạy Luật Đánh Đổi (Trade-off) & 7 Câu Soi Điểm Chết để bạn tự bảo vệ từng quyết định chọn khối ở 4 Vòng này."
        },
        "choices": [
          {
            "pick": "Vẽ tiến hóa từng vòng (gặp đau đâu mới thêm khối đó)",
            "skip": "Nhồi sẵn 9–15 khối ngay nét vẽ đầu tiên",
            "why": "Vẽ tiến hóa giúp bạn chứng minh được lý do tồn tại của từng ô, không bao giờ bị dư khối thừa (Over-engineering)."
          },
          {
            "pick": "Dựa vào Con số vàng Latency & QPS để quyết định",
            "skip": "Đoán mò theo cảm tính / bắt chước Big Tech",
            "why": "Biết AI mất 6 phút vs Redis <1ms giúp bạn bật phản xạ tách Hàng đợi ngay lập tức mà không cần thuộc lòng."
          }
        ],
        "story": {
          "problem": "Người mới cầm tờ giấy trắng Draw.io thường đứng hình: hoặc không biết đặt ô nào đầu tiên, hoặc bắt chước vẽ bừa 15 ô phức tạp (Kafka, Load Balancer, Microservices) mà chính mình không giải thích nổi vì sao cần nó!",
          "analogy": "Giống mở quán ăn: ngày đầu chỉ cần 1 quầy + 1 bếp (Vòng 1). Khi khách đông mới thuê thêm bảo vệ + tủ lạnh riêng (Vòng 2), rồi mới làm phiếu order dán bếp (Vòng 3), cuối cùng lắp camera an ninh & sổ kế toán (Vòng 4). Đau tới đâu, thêm đúng bộ phận chữa chỗ đau đó!"
        },
        "quizAnswer": "Xuất PDF mất 25 giây (> 2–3 giây — vượt xa ngưỡng chờ mạng 50–200ms). Theo Bản đồ Phản xạ, bạn bắt buộc tách sang **Message Queue (Redis) + Worker chạy nền**, API trả ngay mã **`HTTP 202 Accepted`** trong `< 1 giây`, rồi khi Worker xuất xong PDF thì báo ngược (Push / SSE / Polling nhẹ) kèm link tải từ Object Storage (MinIO/S3).",
        "focus": "Hiểu cách vẽ một hệ thống lớn dần qua 4 vòng từ 2 ô trắng (thấy điểm gãy nào mới thêm đúng 1 khối để chữa) và thuộc bảng con số tốc độ Latency/QPS."
      },
      {
        "id": "c0_3",
        "code": "0.3",
        "tag": "Luật chơi",
        "title": "Luật Chơi: Tư Duy Đánh Đổi (Trade-off) & 7 Câu Soi Điểm Chết",
        "sub": "Bí quyết bảo vệ mọi quyết định thiết kế và tự tìm lỗi bản vẽ trước khi code.",
        "glossary": [
          {
            "term": "Trade-off (Tư duy đánh đổi)",
            "mean": "Mọi quyết định kiến trúc đều có giá phải trả: được tốc độ thì tốn RAM/tiền, được rẻ thì phải chấp nhận chờ lâu hơn một chút. Kỹ sư giỏi là người chọn đúng cái đáng đánh đổi.",
            "example": "Dùng PC GPU ở nhà giúp giảm tiền thuê server từ 5 triệu xuống 150k/tháng (được tiền), nhưng phải đánh đổi là xử lý bất đồng bộ 5–6 phút và cần Cron Rescue phòng nhà cúp điện.",
            "link": "Mỗi bài từ Ch.1 đến Ch.6 đều có bảng 'Chọn A vs Bỏ B' rèn chính tư duy này."
          },
          {
            "term": "Over-engineering (Thiết kế quá đà)",
            "mean": "Đem công nghệ quá phức tạp (sinh ra cho hệ thống hàng chục triệu người) áp vào dự án vài trăm người → tốn tiền, khó cài, dễ bug mà không mang lại giá trị thực.",
            "example": "App ghi âm 500 sinh viên mà cài Kafka + Kubernetes + 6 Microservices thay vì 1 VPS Docker Compose + Redis Queue.",
            "link": "Tránh Over-engineering bằng phép nhân QPS (Bài 0.2) và cắt phạm vi MVP (Bài 0.4)."
          },
          {
            "term": "Failure Mode (Kịch bản gãy)",
            "mean": "Tư duy chủ động giả định 'mọi thứ đều sẽ có lúc hỏng': rớt mạng, cúp điện, gửi lặp, tràn RAM, bị hack — rồi vẽ sẵn chốt chặn trước khi sự cố xảy ra.",
            "example": "Giả định: 'Máy GPU nhà cúp điện khi AI đang chạy ở phút thứ 3 thì sao?' → Đẻ ra ngay Cron Rescue 5 phút/lần trên VPS ở Ch.3!",
            "link": "7 Câu soi điểm chết ở bài này sẽ được giải mã lần lượt từ Ch.1 đến Ch.6."
          }
        ],
        "essence": [
          "Trong System Design không có giải pháp hoàn hảo tuyệt đối — chỉ có giải pháp hợp nhất với túi tiền & số user hiện tại. Luôn trả lời theo công thức: 'Ở quy mô hiện tại, chọn A thay vì B để được [X], chấp nhận [Y].'",
          "Trước khi đóng sổ bất kỳ bản vẽ nào, luôn tra tấn nó bằng 7 CÂU SOI ĐIỂM CHẾT: Mạng đứt? Cúp điện? Bấm đúp? Đông đột ngột? Xem trộm? Đầy đĩa / tràn bộ nhớ AI? Sập 2h sáng?"
        ],
        "diagram": {
          "w": 760,
          "h": 180,
          "boxes": [
            {
              "x": 20,
              "y": 14,
              "w": 170,
              "h": 64,
              "title": "1. Rớt mạng?",
              "sub": "Lưu tạm trên máy",
              "color": "blue"
            },
            {
              "x": 205,
              "y": 14,
              "w": 170,
              "h": 64,
              "title": "2. Cúp điện?",
              "sub": "Tự cứu không mất bài",
              "color": "amber"
            },
            {
              "x": 390,
              "y": 14,
              "w": 170,
              "h": 64,
              "title": "3. Bấm đúp?",
              "sub": "Chặn tạo trùng đơn",
              "color": "cyan"
            },
            {
              "x": 575,
              "y": 14,
              "w": 165,
              "h": 64,
              "title": "4. Đông đột ngột?",
              "sub": "Xếp hàng + Chặn spam",
              "color": "purple"
            },
            {
              "x": 110,
              "y": 98,
              "w": 175,
              "h": 64,
              "title": "5. Xem trộm?",
              "sub": "Khóa tài khoản & quyền",
              "color": "rose"
            },
            {
              "x": 300,
              "y": 98,
              "w": 175,
              "h": 64,
              "title": "6. Đầy đĩa / bộ nhớ?",
              "sub": "Giới hạn 100MB + Xả RAM",
              "color": "green"
            },
            {
              "x": 490,
              "y": 98,
              "w": 175,
              "h": 64,
              "title": "7. Sập 2h sáng?",
              "sub": "Tự báo lỗi + Sao lưu",
              "color": "slate"
            }
          ]
        },
        "mechanics": [
          "7 câu hỏi này sẽ lần lượt được giải mã và vẽ lên sơ đồ từ Chương 1 đến Chương 6!"
        ],
        "quiz": "Vì sao 1 app mới ra mắt cho 500 sinh viên không nên copy y nguyên kiến trúc trăm server của Netflix?",
        "checklist": [
          "Hiểu bản chất **Trade-off (Đánh đổi)**: không có kiến trúc nào hoàn hảo 100%, mọi lựa chọn đều đổi thứ này lấy thứ kia (tốc độ ↔ chi phí ↔ độ phức tạp).",
          "Hiểu khái niệm **Over-engineering** và giải thích được vì sao dự án 500 sinh viên KHÔNG được copy kiến trúc trăm server của Netflix/Shopee.",
          "Hiểu khái niệm **Failure Mode** (kịch bản hệ thống gãy) — kỹ sư System Design luôn hỏi *'Nếu khối này sập/treo/gửi lặp thì sao?'* trước khi chốt bản vẽ.",
          "Thuộc và tự đặt được **7 Câu Hỏi Soi Điểm Chết** lên bất kỳ bản vẽ nào: Mất mạng? Quá tải đồng thời? Sập máy giữa chừng? Lộ dữ liệu? Gửi lặp tiền? Tràn RAM/VRAM? Tốn quá tiền?",
          "Biết đối chiếu 7 câu soi điểm chết vào đúng **Ch.1 → Ch.6** để biết mỗi chương sắp tới sẽ giải quyết nỗi đau nào của App Ghi Âm."
        ],
        "refTab": "p00_master",
        "refTables": [],
        "lookAt": "7 lớp phòng thủ này được vẽ rải đều ở Tab 01, 03b, 04, 05, 07 và 08.",
        "bridge": {
          "from": "Đã hiểu vì sao từng khối mọc ra ở Bài 0.2 — giờ nắm quy tắc chọn khối đúng túi tiền và cách tra tấn bản vẽ tìm lỗi.",
          "next": "Bài 0.4 áp dụng ngay tư duy Đánh đổi để gọi đúng tên 6 Kiến trúc Backend theo 4 Trục (Modular Monolith, Microservices, Event-Driven, Serverless, Layered, Hexagonal)!"
        },
        "choices": [
          {
            "pick": "Kiến trúc gọn đúng quy mô MVP (1 VPS + 1 Máy GPU nhà)",
            "skip": "Sao chép kiến trúc trăm server của Netflix/Shopee",
            "why": "App 500 sinh viên mà cài Kafka + Kubernetes sẽ đốt sạch tiền thuê server và 6 tháng vẫn chưa có sản phẩm chạy."
          }
        ],
        "story": {
          "problem": "Thấy công nghệ nào 'xịn' như Big Tech là bê hết vào đồ án cá nhân (500 sinh viên mà cài 6 Microservices + Kafka + Kubernetes) → tốn 10 triệu/tháng tiền server, cài mãi không chạy nổi, 1 lỗi nhỏ debug cả tuần!",
          "analogy": "Đi chợ đầu ngõ mua bó rau mà lấy xe container 18 bánh chạy vừa tốn xăng vừa không có chỗ đậu. Kỹ sư giỏi không chọn thứ 'xịn nhất', mà chọn thứ **vừa vặn nhất với quy mô hiện tại** và biết rõ mình đang đánh đổi điều gì (Trade-off)."
        },
        "quizAnswer": "Vì đó là **Over-engineering (thiết kế quá đà)**: kiến trúc trăm server của Netflix sinh ra để giải quyết bài toán hàng trăm triệu người xem video đồng thời, đổi lại chi phí vận hành và độ phức tạp cực khủng. Với 500 sinh viên, 1 VPS + 1 Máy GPU nhà vừa rẻ (~150k/tháng), dễ code, ít lỗi vặt mà vẫn dư sức gánh tải.",
        "focus": "Rèn tư duy đánh đổi (Trade-off — chọn giải pháp vừa sức, không vẽ thừa) và thuộc 7 câu hỏi tự soi điểm chết của bất kỳ hệ thống nào."
      },
      {
        "id": "c0_arch",
        "code": "0.4",
        "tag": "Bản đồ 6 Kiến trúc",
        "title": "Bản Đồ 6 Kiến Trúc Backend (4 Trục) — Gọi Đúng Tên Kiến Trúc Bạn Đang Xây!",
        "sub": "Phân biệt 6 kiểu kiến trúc hay nghe nhất (Monolithic · Modular Monolith · Microservices · Event-Driven · Serverless · Layered · Hexagonal) để biết chính xác App Ghi Âm đang dùng gì và TẠI SAO.",
        "focus": "Gọi đúng tên 6 kiểu kiến trúc Backend chia theo 4 trục, hiểu bản chất từng kiểu và biết chính xác vì sao App Ghi Âm chọn Modular Monolith + Layered 3 tầng + Event-Driven nhẹ (Queue) trên VPS — không học mù quáng, không chạy theo trend.",
        "story": {
          "problem": "Học vẽ sơ đồ xong nhưng không biết hệ thống mình xây thuộc tên kiến trúc gì → đi làm hoặc phỏng vấn bị hỏi \"Hệ thống em theo kiến trúc gì? Sao không làm Microservices hay Hexagonal?\" thì cứng họng; hoặc chạy theo trend nhét Microservices/Serverless vào MVP khiến 3 tháng chưa chạy nổi màn hình đầu tiên!",
          "analogy": "6 tên kiến trúc này KHÔNG phải chọn 1 bỏ 5 — mà giống xây 1 công ty cần chốt 4 câu hỏi độc lập: (1) Xây 1 tòa nhà chung hay 5 tòa riêng? (2) Giao việc trực tiếp hay bỏ vào khay phiếu? (3) Thuê mặt bằng cố định 24/7 hay thuê phòng theo giờ? (4) Bên trong mỗi phòng chia 3 bàn đơn giản hay qua nhiều lớp cửa trung gian?"
        },
        "glossary": [
          {
            "term": "Trục 1 · Monolithic & Modular Monolith (1 Khối — Hợp MVP ✅)",
            "mean": "**Monolithic** là gom toàn bộ Backend vào 1 ứng dụng duy nhất + 1 Database chung (dễ code, dễ debug, tốn ít tiền máy). **Modular Monolith** là bản nâng cấp chuẩn mực: vẫn chạy 1 cục nhưng bên trong **ngăn vách rõ theo từng module nghiệp vụ**, mỗi bảng chỉ 1 module làm chủ — muốn tách sau này cực dễ!",
            "example": "App Ghi Âm chạy 1 Backend `FastAPI` + 1 `PostgreSQL`, chia ranh giới 5 Cụm (`auth`, `subjects`, `recordings`, `ai`, `payments`). Module khác cần dữ liệu phải gọi qua hàm `service`, cấm chọc thẳng vào bảng của nhau.",
            "link": "Đây chính là tên kiến trúc cốt lõi bạn đang học & xây từ Chương 1 đến Chương 6!"
          },
          {
            "term": "Trục 1 · Microservices (Nhiều Khối & Nhiều DB Riêng)",
            "mean": "Xé hệ thống thành hàng chục dịch vụ nhỏ chạy độc lập, mỗi dịch vụ có Database riêng và giao tiếp qua mạng. Giúp công ty có **hàng trăm lập trình viên** chia nhiều team code song song và mở rộng riêng từng phần.",
            "example": "Shopee, Grab, Netflix dùng Microservices vì có cả trăm team. Nếu 1–5 người làm MVP mà tách 10 Microservices sẽ tự làm chậm tiến độ gấp 3 lần và debug lỗi mạng rất cực.",
            "link": "Sẽ học sâu cách mở rộng và khi nào đủ điều kiện tách Microservices ở Cấp 2 (Bài S8)."
          },
          {
            "term": "Trục 2 · Event-Driven (Hướng Sự Kiện / Hàng Đợi)",
            "mean": "Thay vì bộ phận A gọi trực tiếp rồi đứng đợi bộ phận B làm xong, A chỉ phát ra 1 sự kiện/phiếu việc vào hàng đợi (như `Redis Queue` hay `Kafka`), rồi các bộ phận cần thiết tự lắng nghe và xử lý ngầm.",
            "example": "App Ghi Âm dùng **Event-Driven nhẹ** ở luồng AI: khi sinh viên tải xong file ghi âm, `FastAPI` thả 1 phiếu việc vào `Redis Queue` rồi báo xong ngay, còn `GPU Worker` tự nhặt phiếu chạy AI 6 phút ở hậu trường.",
            "link": "Học kỹ cơ chế Hàng đợi, Worker nền và Tự cứu lỗi ở trọn bộ Chương 3."
          },
          {
            "term": "Trục 3 · Serverless vs Máy chủ VPS / Docker",
            "mean": "**Serverless** (AWS Lambda, Cloud Functions...) là chỉ đẩy từng hàm nhỏ lên Cloud — có người gọi thì Cloud mới bật máy chạy rồi tắt, trả tiền theo lượt (nhưng dễ bị khựng lần đầu *Cold Start* và giới hạn thời gian/GPU). **VPS + Docker** là thuê máy bật sẵn 24/7, kiểm soát toàn bộ phần cứng.",
            "example": "Serverless hợp xử lý Webhook nhỏ lẻ hoặc chạy hẹn giờ nhẹ; còn App Ghi Âm chạy AI 4 Trạm mất 6 phút trên 8GB VRAM nên bắt buộc chọn **VPS 24/7 + PC GPU chạy Docker**.",
            "link": "Sẽ thiết kế chi tiết hạ tầng 2 máy VPS + GPU nối qua VPN ở Chương 6."
          },
          {
            "term": "Trục 4 · Layered Architecture (Phân 3 Tầng — Hợp MVP ✅)",
            "mean": "Cách xếp code bên trong từng module theo đúng 3 tầng thẳng từ trên xuống: **Tầng 1: Giao diện API (`router`)** nhận yêu cầu → **Tầng 2: Logic nghiệp vụ (`service`)** xử lý & kiểm quyền → **Tầng 3: Truy cập dữ liệu (`repository`)** đọc/ghi Database.",
            "example": "Trong module `recordings` của App Ghi Âm: `router.py` nhận file ghi âm → `service.py` kiểm tra chủ sở hữu & đẩy việc AI → `repository.py` lưu vào bảng `recordings`. Gọn, mới học nhìn phát hiểu ngay!",
            "link": "Áp dụng thẳng cấu trúc 3 tầng này bên trong từng module của Modular Monolith khi bắt đầu code Task 1."
          },
          {
            "term": "Trục 4 · Hexagonal Architecture (Kiến Trúc Lục Giác)",
            "mean": "Nhốt phần **Lõi nghiệp vụ** ở chính giữa, còn mọi thứ bên ngoài (Web API, Database, Email, API thanh toán) đều gắn qua các lớp Cổng (`Port`) và Bộ chuyển đổi (`Adapter`) để sau này thay Database hay Framework không phải sửa lõi.",
            "example": "Rất tốt cho hệ thống ngân hàng/lõi tài chính sống 5–10 năm với logic cực phức tạp. Nhưng với MVP hay app nhỏ, Hexagonal đẻ quá nhiều file interface trung gian làm code nặng nề, chậm tiến độ.",
            "link": "Nhớ tư duy đánh đổi ở Bài 0.3: chọn Layered cho gọn ở MVP, chỉ nâng lên Hexagonal khi lõi nghiệp vụ phình quá lớn."
          }
        ],
        "essence": [
          "**ĐỪNG BAO GIỜ NHẦM 6 KIẾN TRÚC NÀY LÀ ĐỐI THỦ CỦA NHAU — CHÚNG NẰM TRÊN 4 TRỤC ĐỘC LẬP:**\n• **Trục 1 (Chia mấy khối chạy?):** `Monolithic / Modular Monolith` vs `Microservices`.\n• **Trục 2 (Giao tiếp việc nối tiếp kiểu gì?):** Gọi trực tiếp (Sync) vs `Event-Driven` (Hàng đợi / Sự kiện).\n• **Trục 3 (Đặt code chạy ở đâu?):** `VPS / Docker 24/7` vs `Serverless`.\n• **Trục 4 (Xếp code bên trong mỗi module?):** `Layered (3 tầng)` vs `Hexagonal (Lục giác)`.",
          "**CHỨNG CỨ SỐ LIỆU & THỰC TẾ NGÀNH: VÌ SAO APP GHI ÂM CHỌN ĐÚNG COMBO 4 TRỤC NÀY?**\n• **Trục 1 → Chọn `Modular Monolith` (bỏ `Microservices`):** Tải MVP của bạn chỉ **`< 5 Peak QPS`**, **1 lập trình viên**, chỉ **19 bảng** cần chốt **1 ACID Transaction** chung (ghi 4 bảng AI hoặc trừ Quota + mở VIP). Tách Microservices sẽ mất ACID đơn giản, tăng chi phí server **3–5 lần**, chậm tiến độ **2–3 lần**. *Bằng chứng thực tế:* **Amazon Prime Video (2023)** gộp từ Microservices/Serverless về lại **Monolith giảm tới 90% chi phí hạ tầng**; **Shopify** xử lý hàng trăm nghìn đơn/phút vẫn dùng **Modular Monolith**!\n• **Trục 2 → Chọn `Event-Driven nhẹ (Redis Queue)` (bỏ gọi đồng bộ & bỏ Kafka):** 1 bài giảng **90 phút** chạy 4 Trạm AI mất **5–6 phút (~360 giây)**, trong khi kết nối HTTP qua Nginx/App mặc định timeout sau **30–60 giây** → gọi đồng bộ **chắc chắn 100% chết**. Không dùng **Kafka** vì Kafka ngốn tối thiểu **2–4 GB RAM** chỉ để chạy không tải (dành cho trăm nghìn sự kiện/giây), còn `Redis Queue + AOF` chỉ tốn **~50 MB RAM** cho vài trăm job/ngày!\n• **Trục 3 → Chọn `VPS 24/7 + PC GPU (Docker)` (bỏ `Serverless`):** Chạy `PhoWhisper (2.0 GB)` + `Qwen-7B 4-bit (5.7 GB)` bắt buộc có **8GB VRAM** liên tục 5–6 phút. **AWS Lambda / Cloud Functions** không có GPU; thuê **Serverless GPU** lại dính **Cold Start 15–40 giây** mỗi lần nạp lại 5.7 GB model + tính tiền theo giây. Dùng **1 VPS (~150–300k/tháng) + PC GPU sẵn ở nhà qua WireGuard VPN** = **0 đồng phí API AI, 0 giây Cold Start**!\n• **Trục 4 → Chọn `Layered 3 tầng` (bỏ `Hexagonal`):** MVP chỉ dùng **duy nhất 1 Database (`PostgreSQL`)**, luồng CRUD rõ ràng → chia **`router.py → service.py → repository.py`** (3 file/module) là dễ đọc, AI code ít lỗi nhất. Dùng **Hexagonal** sẽ đẻ gấp đôi số file (`Port`, `Adapter`, `Mapper`, `DI`) chỉ để đổi Database — việc gần như **0% xảy ra** ở giai đoạn MVP!",
          "**3 LUẬT VÀNG ĐỂ GIỮ CHUẨN MODULAR MONOLITH KHI CODE CÙNG AI (KHÔNG BỊ RỐI NHƯ MẠNG NHỆN):**\n• **Luật 1 (Sở hữu bảng):** Mỗi bảng Database chỉ **đúng 1 module làm chủ** (module khác muốn đọc/sửa phải gọi qua `service`, cấm chọc thẳng xuống bảng).\n• **Luật 2 (Đồ chung gom 1 chỗ):** Kết nối DB, Redis, MinIO, cấu hình, ghi Log đặt chung ở 1 thư mục nền (`platform/` hoặc `core/`), không copy rải rác.\n• **Luật 3 (Frontend không import chéo):** Mỗi tính năng màn hình nằm 1 thư mục `features/<tên>/` riêng; tính năng A không import thẳng tính năng B."
        ],
        "diagram": {
          "w": 780,
          "h": 215,
          "columns": [
            {
              "badge": "TRỤC 1 · CHIA KHỐI",
              "title": "Modular Monolith ✅",
              "sub": "1 Backend + 1 DB 5 Cụm",
              "sub2": "vs Microservices (nhiều team)",
              "color": "blue"
            },
            {
              "badge": "TRỤC 2 · GIAO TIẾP",
              "title": "Event-Driven Nhẹ ✅",
              "sub": "Redis Queue → GPU Worker",
              "sub2": "Chạy AI 6p ngầm, không đơ App",
              "color": "amber"
            },
            {
              "badge": "TRỤC 3 · NƠI CHẠY",
              "title": "VPS + PC GPU ✅",
              "sub": "Docker 24/7 · 8GB VRAM",
              "sub2": "vs Serverless (hàm nhỏ lẻ)",
              "color": "purple"
            },
            {
              "badge": "TRỤC 4 · CODE TRONG",
              "title": "Layered 3 Tầng ✅",
              "sub": "Router → Service → Repo",
              "sub2": "vs Hexagonal (hệ thống lớn)",
              "color": "green"
            }
          ],
          "caption": "4 Trục Kiến Trúc ghép lại thành công thức chuẩn thực chiến của App Ghi Âm (chọn đúng bài toán, không chọn theo trend)!"
        },
        "mechanics": [
          "Khi thiết kế bất kỳ dự án nào từ đầu, hãy tự trả lời đủ **4 Trục** trên ngay trước khi vẽ chi tiết: chia mấy khối → việc nặng có cần Event/Queue không → chạy VPS hay Serverless → code bên trong Layered hay Hexagonal.",
          "Đừng ngại dùng **Modular Monolith + Layered** cho sản phẩm mới: ngay cả các hãng lớn (Shopify, Amazon Prime Video) vẫn ưu tiên Modular Monolith vì tốc độ ra sản phẩm nhanh, dễ debug và khi cần tách 1 module thành Microservice sau này cũng đã có sẵn ranh giới sạch!"
        ],
        "choices": [
          {
            "pick": "Trục 1: Modular Monolith (+ 1 Worker AI)",
            "skip": "Microservices ngay từ MVP (10 service + 10 DB)",
            "why": "Chứng cứ: tải MVP < 5 Peak QPS, 1 dev, 19 bảng cần 1 ACID Transaction chung. Microservices đội chi phí 3–5x & chậm 2–3x (Amazon Prime Video từng giảm 90% chi phí khi gom về Monolith; Shopify dùng Modular Monolith cho trăm nghìn đơn/phút)."
          },
          {
            "pick": "Trục 2: Event-Driven nhẹ (Redis Queue ~50MB RAM)",
            "skip": "Gọi AI đồng bộ hoặc dựng cụm Kafka (2–4GB RAM)",
            "why": "Chứng cứ: AI chạy 5–6 phút (~360s) vượt xa ngưỡng HTTP timeout (30–60s) nên bắt buộc tách Queue; nhưng tải chỉ vài trăm job/ngày nên Redis Queue ~50MB RAM dư sức gấp 10.000 lần thay vì nuôi Kafka tốn 2–4GB RAM."
          },
          {
            "pick": "Trục 3: VPS 24/7 + PC GPU nhà (Docker + VPN)",
            "skip": "Serverless (AWS Lambda / Serverless GPU)",
            "why": "Chứng cứ: Qwen-7B 4-bit cần 5.7GB / 8GB VRAM chạy liên tục 5–6 phút. Lambda không có GPU; Serverless GPU bị Cold Start 15–40s mỗi lần nạp model + tính tiền theo giây. VPS + PC nhà = 0đ phí AI theo lượt & 0s Cold Start."
          },
          {
            "pick": "Trục 4: Layered 3 tầng (Router → Service → Repo)",
            "skip": "Hexagonal Architecture (nhiều lớp Port/Adapter)",
            "why": "Chứng cứ: MVP chỉ dùng duy nhất PostgreSQL (xác suất đổi DB ~0%). Layered chỉ cần 3 file/module cực gọn cho bạn & AI code; Hexagonal đẻ gấp đôi số file trung gian làm chậm MVP mà không mang lại lợi ích ngay."
          }
        ],
        "cmd": "=== 5 CÂU TỰ KIỂM TRA KIẾN TRÚC TRƯỚC & SAU KHI CODE ===\n1. [Trục 1] Đã chốt đúng Modular Monolith (hay cần tách Worker riêng) chưa?\n2. [Sở hữu DB] Mỗi bảng PostgreSQL đã có ĐÚNG 1 module làm chủ chưa?\n3. [Ranh giới] Module gọi nhau qua mặt tiền service.py hay đang chọc thẳng vào bảng nhau?\n4. [Frontend] Các thư mục feature/ có đang import chéo nhau không? Đồ chung đã gom về shared/ chưa?\n5. [Đồng bộ] Sơ đồ kiến trúc Draw.io có khớp đúng 100% với code đang chạy không?",
        "quiz": "Trong buổi review dự án hoặc phỏng vấn, nếu Tech Lead hỏi: \"App Ghi Âm của bạn đang dùng kiến trúc gì? Tại sao không dùng Microservices, Serverless hay Hexagonal cho hiện đại?\" — bạn trả lời ngắn gọn trong 30 giây thế nào?",
        "quizAnswer": "Trả lời thẳng theo đúng 4 Trục: \"Hệ thống dùng **Modular Monolith** (1 Backend FastAPI + 1 PostgreSQL chia ranh giới 5 Cụm) kết hợp **Event-Driven nhẹ** qua Redis Queue tách riêng **GPU Worker**, chạy bằng **Docker trên VPS + PC GPU** và chia code **Layered 3 tầng** (`router → service → repository`). Mình không chọn Microservices hay Hexagonal ở MVP vì team nhỏ cần tốc độ, tránh phình file và phức tạp mạng/transaction; không chọn Serverless vì AI cần 8GB VRAM chạy liên tục 5–6 phút. Quan trọng là ranh giới 5 module đã tách sạch từ đầu nên sau này scale lớn có thể tách riêng bất kỳ module nào mà không phải đập đi xây lại!\"",
        "checklist": [
          "Hiểu rõ 6 kiểu kiến trúc Backend nằm trên **4 Trục độc lập** (Chia khối · Giao tiếp · Nơi chạy · Code bên trong), KHÔNG phải chọn 1 bỏ 5.",
          "Phân biệt rạch ròi **Monolithic / Modular Monolith** (1 cục chia phòng rõ — hợp MVP) vs **Microservices** (nhiều service + nhiều DB cho công ty nhiều team).",
          "Hiểu bản chất **Event-Driven** (phát phiếu việc/sự kiện vào hàng đợi để chạy ngầm) và biết App Ghi Âm áp dụng nó cho luồng AI 6 phút.",
          "Hiểu bản chất **Serverless** (chạy theo lượt, có Cold Start) và giải thích được vì sao App Ghi Âm chọn **VPS + PC GPU 24/7**.",
          "Phân biệt **Layered 3 tầng** (`Router → Service → Repository` — gọn cho MVP) vs **Hexagonal** (nhiều lớp Port/Adapter cho hệ thống lớn sống lâu).",
          "Gọi đúng tên công thức kiến trúc của App Ghi Âm (**Modular Monolith + Layered + Redis Queue/Worker trên VPS/GPU**) và nhớ 3 luật vàng chống rối code."
        ],
        "refTab": "p01_arch",
        "refTables": [],
        "lookAt": "Mở `📋 Bản Chốt: 01. Architecture` ngay bên dưới để thấy tận mắt công thức 4 Trục của App Ghi Âm hiện hình thành 1 khối FastAPI (Modular Monolith) + Redis Queue (Event-Driven nhẹ) + GPU Worker + 2 máy VPS/GPU!",
        "bridge": {
          "from": "Vừa học tư duy Đánh đổi (Trade-off) ở Bài 0.3 — giờ áp dụng ngay tư duy đó để gọi đúng tên và chọn đúng kiến trúc trên 4 Trục!",
          "next": "Biết rõ mình đang xây kiến trúc tên gì rồi → Bài 0.5 sẽ trao bộ Khung 7 Bước + Luật vẽ Draw.io để bạn bắt đầu cầm bút vẽ bản đầu tiên!"
        }
      },
      {
        "id": "c0_4",
        "code": "0.5",
        "tag": "Cầm tay Build SD",
        "title": "Cầm Tay Build System Design Từ Giấy Trắng (Khung 7 Phần · Ước Lượng Số · Luật Vẽ Draw.io)",
        "sub": "Mở trang trắng ra cho 1 dự án bất kỳ thì viết mục nào trước, nhân chia con số ra sao và vẽ từng nét Draw.io thế nào?",
        "glossary": [
          {
            "term": "Functional Requirements (Yêu cầu chức năng)",
            "mean": "Danh sách những tính năng người dùng NHÌN THẤY và BẤM ĐƯỢC trên App ('App làm được việc gì?').",
            "example": "Tạo môn học, bấm ghi âm 90 phút, upload file, xem 4 Tab kết quả AI (Tóm tắt, Chi tiết, Câu hỏi, Transcript tua loa).",
            "link": "Giúp bạn kẻ bảng Story Map (Tab 06) và chốt API Contract (Bài 1.4)."
          },
          {
            "term": "Non-Functional Requirements / SLA",
            "mean": "Các ràng buộc chất lượng ẩn phía sau ('Nhanh bao lâu? Chịu mấy người? Chi phí tối đa bao nhiêu? Có được mất dữ liệu không?'). Chính phần này mới quyết định Kiến trúc!",
            "example": "Nộp bài trả lời `< 1 giây`, AI chạy xong `≤ 10 phút`, chạy lọt trong `8GB VRAM`, chi phí VPS `~150k/tháng`, mất 4G không mất ghi âm.",
            "link": "Trực tiếp quyết định việc tách 3 Kho dữ liệu (**Chương 1: Kiến trúc tổng**), dùng Hàng đợi Redis Queue (**Chương 3: Xử lý nặng**) và xả 8GB VRAM bằng Subprocess (**Chương 5: Dây chuyền AI 4 Trạm**)."
          },
          {
            "term": "Out-of-Scope (Cắt ngoài phạm vi MVP)",
            "mean": "Cố tình ghi rõ những tính năng CHƯA LÀM ở phiên bản đầu để không bị phình dự án (Scope Creep) và ra mắt đúng hạn.",
            "example": "Đẩy Slide PDF (GĐ 2), Đề thi thử RAG (GĐ 3), Thanh toán VIP 149k (GĐ 4) xuống dưới đường cắt ngang trên Story Map.",
            "link": "Là bài thực hành vẽ ngay ở Lab Ch.0 (Tab 06)."
          },
          {
            "term": "Back-of-the-Envelope (Ước lượng nhẩm)",
            "mean": "Dùng vài phép nhân đơn giản (số user × kích thước file × 30 ngày) để ước lượng dung lượng đĩa, băng thông và QPS trước khi chọn máy chủ.",
            "example": "`100 SV × 15MB/ngày × 30 ngày = 45GB/tháng` → biết ngay phải tách MinIO Object Storage chứ không nhét vào Database!",
            "link": "Nối trực tiếp từ công thức QPS (Bài 0.2) sang chọn kiến trúc mạng ở **Chương 1 (Kiến trúc tổng)** và cấu hình 2 máy VPS + GPU ở **Chương 6 (Triển khai thực tế)**."
          },
          {
            "term": "Khung 7 Bước Build System Design",
            "mean": "Quy trình chuẩn Big Tech để xây bản thiết kế từ tờ giấy trắng: (1) Scope → (2) Ước lượng số → (3) API Contract → (4) DB Schema → (5) Architecture → (6) Điểm nghẽn/AI → (7) Bảo mật & Deploy.",
            "example": "Gặp bất kỳ bài toán mới nào (App đặt lịch khám, App bán hàng...), chỉ cần đi đúng 7 bước này là tự vẽ đủ bộ tài liệu chuẩn.",
            "link": "7 Chương của khóa học này đi đúng theo nhịp của Khung 7 Bước này."
          },
          {
            "term": "Luật Hình Khối Draw.io (6 Loại Sơ Đồ)",
            "mean": "Quy ước chuẩn quốc tế để mọi kỹ sư nhìn vào hiểu ngay không cần giải thích: Hình chữ nhật = Dịch vụ · Hình trụ = Kho DB/MinIO · Hình thoi = Rẽ nhánh CÓ/KHÔNG · Khung đứt nét = Cụm/Vùng tin cậy.",
            "example": "Mỗi Tab chỉ trả lời ĐÚNG 1 câu hỏi (Tab 01: Có mấy khối? · Tab 02: Có mấy bảng? · Tab 03: Ai gọi ai theo giây?), mũi tên luôn vuông góc có nhãn cổng/giao thức.",
            "link": "Áp dụng xuyên suốt cả 7 bài Thực hành tự vẽ Draw.io."
          }
        ],
        "essence": [
          "Đọc lý thuyết mãi vẫn không tự vẽ được vì thiếu **BỘ KHUNG TỰ BUILD**. Bất kỳ dự án nào (App Ghi Âm, App Bán Hàng, App Đặt Xe...), khi mở trang trắng bạn luôn đi đúng **7 BƯỚC CẦM TAY**:\n(1) **Chốt Phạm vi MVP** (Story Map: làm gì trước, bỏ gì sau) → (2) **Nhân chia Con số** (Back-of-the-envelope: tải/giây, dung lượng tháng, thời gian chờ tối đa) → (3) **Vẽ Kiến trúc Tổng** (Architecture: đặt 3 cột Trái→Phải: Khách → Xử lý → Kho) → (4) **Chốt Đầu Cắm API** (API Contract) → (5) **Chia Bảng & Chia Cụm DB** (DB Schema) → (6) **Phóng to Luồng Khó** (Sequence 1→12, State Machine, Flowchart hình thoi) → (7) **Soi 7 Điểm Chết & Vẽ Deployment** (đặt lên mấy máy thật).",
          "**Cầm tay cách vẽ từng nét trên Draw.io cho 6 loại sơ đồ (không bao giờ vẽ sai chuẩn):**\n• **Architecture**: Chia 3 vùng dọc (Ngoài Internet → Lõi xử lý → Kho lưu trữ). Mọi kho/DB dùng **hình trụ**, dịch vụ dùng **hình chữ nhật**, mũi tên **vuông góc** luôn ghi giao thức/cổng.\n• **Sequence**: Kẻ 4–5 cột diễn viên ở trên cùng, thả đường nét đứt thẳng xuống (Lifeline). Mũi tên **nét liền** = gọi đi (đánh số `1, 2, 3...`), mũi tên **nét đứt** = trả kết quả, khung `alt` = tách nhánh Thành công / Lỗi.\n• **State Machine**: Bắt đầu từ **chấm tròn đen** → các ô trạng thái → kết thúc ở **chấm tròn kép**. Kiểm tra mọi ô: KHÔNG ĐƯỢC CÓ ô ngõ cụt không lối thoát!\n• **Flowchart**: Bầu dục (Đầu/Cuối) → Chữ nhật (Bước làm) → **Hình thoi** (Câu hỏi Có/Không — BẮT BUỘC có đủ cả 2 mũi tên **CÓ** và **KHÔNG**!)."
        ],
        "diagram": {
          "w": 780,
          "h": 205,
          "boxes": [
            {
              "x": 14,
              "y": 14,
              "w": 175,
              "h": 64,
              "title": "B1. Phạm vi MVP",
              "sub": "Gạch chức năng + Bỏ gì",
              "color": "cyan"
            },
            {
              "x": 205,
              "y": 14,
              "w": 175,
              "h": 64,
              "title": "B2. Ước lượng số",
              "sub": "100 SV × 15MB = 45GB/th",
              "color": "blue"
            },
            {
              "x": 396,
              "y": 14,
              "w": 175,
              "h": 64,
              "title": "B3. Kiến trúc tổng",
              "sub": "3 cột Trái→Phải (9 khối)",
              "color": "green"
            },
            {
              "x": 587,
              "y": 14,
              "w": 179,
              "h": 64,
              "title": "B4-5. API & DB",
              "sub": "Endpoint + 5 Cụm DB",
              "color": "amber"
            },
            {
              "x": 105,
              "y": 106,
              "w": 265,
              "h": 64,
              "title": "B6. Luồng động khó nhất",
              "sub": "Sequence (1→12) · State · Flowchart",
              "color": "purple"
            },
            {
              "x": 405,
              "y": 106,
              "w": 270,
              "h": 64,
              "title": "B7. Soi 7 Điểm chết & Deploy",
              "sub": "Bảo mật · Cứu hộ · 2 Máy VPS+GPU",
              "color": "rose"
            }
          ],
          "lines": [
            {
              "x1": 189,
              "y1": 46,
              "x2": 205,
              "y2": 46,
              "color": "blue"
            },
            {
              "x1": 380,
              "y1": 46,
              "x2": 396,
              "y2": 46,
              "color": "green"
            },
            {
              "x1": 571,
              "y1": 46,
              "x2": 587,
              "y2": 46,
              "color": "amber"
            },
            {
              "x1": 370,
              "y1": 138,
              "x2": 405,
              "y2": 138,
              "color": "purple"
            }
          ],
          "caption": "Thuộc đúng 7 bước này + luật hình khối Draw.io = Bạn tự build được System Design cho MỌI dự án!"
        },
        "mechanics": [
          "**Mẹo chọn công nghệ từ phép nhân Bước 2:** Đừng chọn theo trend! Tính ra chỉ `~1.5GB/ngày` & `< 5 request/giây` → 1 VPS + PostgreSQL + Redis + MinIO là quá dư sức (không over-engineering!).",
          "**Quy tắc 1 tờ 1 việc trên Draw.io:** Mỗi Tab chỉ giữ 5–12 khối lớn, mũi tên luôn bẻ vuông góc (`Orthogonal`) và KHÔNG BAO GIỜ để mũi tên chạy cắt xuyên qua chữ của hộp khác!",
          "Mỗi loại sơ đồ chỉ trả lời ĐÚNG 1 CÂU HỎI (C4 Model): Architecture = Có mấy khối? · DB = Mấy bảng & Cụm? · Sequence = Ai gọi ai theo bước 1→12? · State = Đổi trạng thái & cứu lỗi? · Flowchart = Rẽ nhánh Có/Không? · Deployment = Đặt lên mấy máy thật?"
        ],
        "cmd": "# BỘ KHUNG MẪU TỰ BUILD SYSTEM DESIGN (COPY DÙNG CHO MỌI DỰ ÁN)\n1. PHẠM VI (Scope): MVP làm 3 việc lõi gì? Cố tình KHÔNG làm gì?\n2. ƯỚC LƯỢNG SỐ (App Ghi Âm MVP):\n   - 100 SV hoạt động/ngày × 1 buổi 90p (15MB .m4a) = 1.5 GB/ngày\n   - 1 tháng = 45 GB file âm thanh → Cần Kho File (MinIO) ổ 100GB+\n   - 1 buổi ≈ 400 câu chữ (~80KB) → 1 năm chỉ ~3 GB chữ → 1 Postgres dư sức!\n   - AI chạy 5–6 phút/buổi → Bắt buộc tách Hàng đợi trả lời <1s!\n3. KIẾN TRÚC TỔNG (Tab 01): Khách → Cổng bảo vệ → Xử lý → 3 Kho\n4. API CONTRACT: Chốt danh sách URL + Request/Response JSON\n5. DATABASE (Tab 02): Danh từ → Bảng → PK/FK → Gom Cụm (DBML / Draw.io)\n6. LUỒNG ĐỘNG (Tab 03/04/05/07): Sequence · State · Data Flow · Flowchart\n7. BẢO MẬT & DEPLOY (Tab 08): 7 Điểm chết + Sơ đồ đặt lên Máy thật",
        "quiz": "Nếu ước lượng dự án mới có 10.000 người dùng tải ảnh mỗi ngày (mỗi ảnh 2MB = 20GB/ngày), phép nhân này ngay lập tức buộc bạn phải vẽ thêm thành phần gì trong Kiến trúc?",
        "checklist": [
          "Phân biệt rạch ròi **Functional Requirements** (App làm được tính năng gì) vs **Non-Functional Requirements / SLA** (nhanh bao nhiêu, chịu tải mấy người, chi phí bao nhiêu, không mất dữ liệu).",
          "Thuộc lòng **Khung 7 Bước Build System Design từ giấy trắng**: (1) Chốt phạm vi & cắt Out-of-Scope → (2) Ước lượng số (Back-of-the-Envelope) → (3) API Contract → (4) Chia DB → (5) Vẽ kiến trúc cốt lõi → (6) Mổ sâu điểm nghẽn → (7) Soi 7 lỗi & Deploy.",
          "Biết dùng phép nhân **Back-of-the-Envelope** (dung lượng/ngày, Peak QPS, VRAM) để tự suy ra cấu hình máy chủ & công nghệ thay vì đoán mò theo trend.",
          "Phân biệt rõ **6 loại sơ đồ chuẩn công nghiệp** (mỗi loại trả lời đúng 1 câu hỏi): Story Map · Architecture (C4 L2) · DB Schema · Sequence · State Machine · Flowchart/Data Flow · Deployment.",
          "Thuộc **Luật Hình Khối & Thẩm Mỹ Draw.io**: Hình chữ nhật (Dịch vụ) · Hình trụ (Kho dữ liệu) · Hình thoi (Rẽ nhánh CÓ/KHÔNG) · Khung đứt nét (Cụm/Vùng tin cậy) · Mũi tên vuông góc (`Orthogonal`) có nhãn giao thức/cổng, giữ gọn 5–12 khối/Tab.",
          "Hiểu bản chất **Out-of-Scope** (cố tình gạch bỏ tính năng chưa cần ở MVP) để hoàn thiện sản phẩm đúng hạn thay vì vẽ vời vô tận."
        ],
        "refTab": "p00_master",
        "refTables": [],
        "lookAt": "Bấm `📋 Bản Chốt: 00. Master Map` để thấy chính xác 7 bước này đã biến thành 4 tầng · 12 Tab của dự án App Ghi Âm!",
        "bridge": {
          "from": "Nắm tư duy Tiến hóa (0.2) + Đánh đổi (0.3) + Bản đồ 6 Kiến trúc Backend (0.4) → giờ đóng gói thành Khung 7 Bước cầm tay & Luật hình khối Draw.io dùng cho mọi dự án.",
          "next": "Áp dụng ngay Bước 1 của Khung 7 Bước để tự tay vẽ tờ bản vẽ đầu tiên: `Tab 06 (Story Map)`!"
        },
        "choices": [
          {
            "pick": "Tách riêng 6 loại sơ đồ — mỗi Tab trả lời đúng 1 câu hỏi",
            "skip": "Nhồi cả kiến trúc, bảng DB và bước gọi API chung 1 tờ",
            "why": "Nhồi chung 1 tờ thành mạng nhện không ai đọc nổi; tách theo chuẩn C4 giúp mỗi góc đều rõ ràng và dễ sửa."
          }
        ],
        "story": {
          "problem": "Học thuộc 30 khái niệm nhưng khi sếp giao 'Thiết kế hệ thống đặt lịch khám bệnh' hoặc mở tờ Draw.io trắng ra thì vẫn mù tịt: không biết làm bước nào trước, vẽ mấy tờ sơ đồ, hình vuông hay hình tròn!",
          "analogy": "Giống bác sĩ khám bệnh có quy trình 7 bước chuẩn (Hỏi triệu chứng → Đo chỉ số → Chẩn đoán → Kê đơn). Có sẵn **Khung 7 Bước + 6 Loại Sơ Đồ Chuẩn**, gặp bất kỳ dự án nào bạn chỉ cần đi đúng tuần tự 1→7 là tự vẽ ra được bản thiết kế chuyên nghiệp."
        },
        "quizAnswer": "`20GB/ngày × 30 ngày = 600GB/tháng` ảnh nặng! Phép nhân này ép ngay 3 khối bắt buộc trong Kiến trúc: (1) **Object Storage (S3/R2/MinIO)** để chứa file ảnh (cấm nhét vào DB), (2) **Presigned URL** để client tải thẳng không nghẽn Backend, và (3) **CDN (Cloudflare)** đứng ngoài cùng cache ảnh để đỡ tốn băng thông & tải siêu nhanh.",
        "focus": "Nắm trọn Khung 7 Bước làm 1 bản System Design từ giấy trắng, cách ước lượng nhanh dung lượng/lượt truy cập và luật dùng hình khối chuẩn trên Draw.io."
      },
      {
        "id": "c0_lab",
        "code": "🎨 VẼ TAB 06",
        "tag": "Chốt Ch.0",
        "isLab": true,
        "title": "THỰC HÀNH CH.0: Cầm Tay Tự Vẽ Tab 06 (Story Map — Cắt Phạm Vi MVP)",
        "sub": "Mở Draw.io trắng và làm đúng từng bước 1→4 để vẽ xong tờ bản vẽ đầu tiên của đời mình!",
        "glossary": [
          {
            "term": "User Story Map (Tab 06)",
            "mean": "Sơ đồ 2 chiều: trục ngang là hành trình người dùng từ đầu tới cuối theo thời gian; trục dọc cắt ngang thành tầng MVP (làm ngay) và tầng Sau MVP (làm sau).",
            "example": "App Ghi Âm chia 4 cột: (1) Đầu kỳ tạo môn → (2) Ngồi giảng đường ghi âm → (3) Sau buổi xem 4 Tab → (4) Học nhóm & Thi thử (cố tình ĐỂ TRỐNG ở MVP!).",
            "link": "Là viên gạch đầu tiên (Tab 06) mở đường cho Ch.1 thiết kế kiến trúc phục vụ đúng các tính năng phía trên đường cắt."
          }
        ],
        "essence": [
          "**CẦM TAY TỪNG NÉT VẼ TRÊN DRAW.IO (10 PHÚT):**\n• **Bước 1 (Đặt 4 cột hành trình ở hàng trên cùng):** Kéo 4 hình chữ nhật ngang hàng từ trái sang phải: `Cột 1: Đầu kỳ & Trước buổi học` → `Cột 2: Ngồi trong giảng đường` → `Cột 3: Sau buổi học (Xem & Tua loa)` → `Cột 4: Học nhóm & Ôn thi cuối kỳ`.\n• **Bước 2 (Kẻ đường cắt ngang MVP):** Kéo 1 đường **nét đứt ngang màu vàng** chia đôi trang — ghi rõ phía trên là `✅ GĐ 1: MVP (LÀM NGAY)`, phía dưới là `⏸️ GĐ 2–4 (ĐẨY SANG SAU)`.\n• **Bước 3 (Thả thẻ tính năng vào đúng cột):** Trên đường cắt đặt các việc lõi (Cột 1: Đăng nhập, Tạo môn, Từ điển · Cột 2: Ghi âm 90p, Bookmark, Lưu Offline · Cột 3: Gửi chờ AI, Báo chuông, 4 Tab tua loa · **Cột 4: Cố tình ĐỂ TRỐNG!**). Dưới đường cắt mới đặt Slide PDF, Chia sẻ Web, Thi thử AI, Thanh toán VIP 149k.\n• **Bước 4 (Tự chấm):** Sau khi tự vẽ nháp xong, kéo xuống cuối trang mở khung `🔍 Đối chiếu Đáp Án Bản Chốt` → bấm `📋 Bản Chốt: 06. Story Map` để soi đối chiếu 1-1!"
        ],
        "diagram": {
          "chain": [
            {
              "title": "Bước 1: 4 Cột ngang",
              "sub": "Trước · Trong · Sau · Ôn thi",
              "color": "blue"
            },
            {
              "title": "Bước 2: Đường nét đứt",
              "sub": "Cắt MVP vs GĐ 2–4",
              "color": "amber"
            },
            {
              "title": "Bước 3: Thả thẻ vào cột",
              "sub": "Cột 4 để trống ở MVP!",
              "color": "cyan"
            },
            {
              "title": "Bước 4: So Tab 06",
              "sub": "Xong 1/12 Tab!",
              "color": "green"
            }
          ],
          "arrows": [
            "Kéo khung",
            "Kẻ cắt",
            "Đối chiếu"
          ]
        },
        "mechanics": [
          "Đạt chuẩn khi: (1) Đủ 4 cột đúng thứ tự thời gian của sinh viên; (2) Có đường cắt ngang rõ ràng; (3) Không nhét nhầm Thanh toán VIP hay Thi thử AI lên trên đường cắt MVP!"
        ],
        "quiz": "Nếu không kẻ đường cắt Story Map ngay từ Ch.0, điều gì thường xảy ra với người tự làm dự án?",
        "checklist": [
          "Tự vẽ được **Tab 06 (Story Map)** trên Draw.io từ giấy trắng với đúng **4 cột hành trình sinh viên** theo trình tự thời gian.",
          "Đặt đúng đường cắt ngang **MVP vs Out-of-Scope**: giữ lại Ghi âm/Upload/AI 4 Tab ở MVP; cắt Slide PDF, Web Share, Thi thử AI, Thanh toán VIP 149k xuống GĐ 2–4 (Cột 4 cố tình ĐỂ TRỐNG ở MVP).",
          "Tự tính lại được phép nhân ước lượng tải của dự án (`100 SV × 15MB/ngày × 30 ngày ≈ 45GB/tháng`) và giải thích vì sao 1 VPS + 1 GPU nhà là đủ.",
          "Bấm **`📋 Bản Chốt`** chấm chéo với Tab `06. Story Map` và bấm **`📋 Copy Mẫu Nộp Bài`** gửi AI Tech Lead chấm trước khi sang Chương 1."
        ],
        "refTab": "p06_story",
        "refTables": [],
        "lookAt": "Sau khi tự vẽ nháp xong, bấm nút `📋 Bản Chốt` ngay bên dưới → Tab `06. Story Map (Phạm Vi MVP)` để tự chấm!",
        "bridge": {
          "from": "Vận dụng Bước 1 trong Khung 7 Bước (Bài 0.4) để tự tay kẻ ranh giới MVP vs GĐ 2–4 trên Draw.io.",
          "next": "Khóa xong phạm vi MVP (Tab 06) → Sang **Chương 1** mổ xẻ đường đi mạng, API Contract & vẽ `Tab 01 (Architecture)`!"
        },
        "assignment": {
          "prompt": "Đóng bản chốt lại! Mở trang Draw.io trắng và tự vẽ trong 10 phút: 4 cột hành trình sinh viên (Đầu kỳ → Trong giảng đường → Sau buổi học → Học nhóm & Ôn thi), kẻ 1 đường nét đứt cắt ngang MVP vs GĐ 2–4, và tự viết ước lượng dung lượng ổ cứng cho 1 tháng (100 SV/ngày). Chụp ảnh gửi AI chấm!",
          "rubric": [
            "Đủ đúng 4 cột theo trình tự thời gian và Cột 4 cố tình ĐỂ TRỐNG ở bản MVP.",
            "Có đường cắt ngang tách rạch ròi tính năng MVP vs Out-of-Scope (Slide PDF, Chia sẻ Web, Thi thử AI, Thanh toán VIP 149k).",
            "Trả lời được phép nhân ước lượng tải: 100 SV × 15MB/ngày × 30 ngày = ~45 GB/tháng."
          ]
        },
        "story": {
          "problem": "Ai tự làm dự án cũng mắc bệnh 'thêm tý nữa cho xịn': đang làm app ghi âm lại tiện tay làm luôn mạng xã hội, thanh toán, thi thử, chat realtime... kết quả là 6 tháng trôi qua không có lấy 1 bản hoàn chỉnh chạy được!",
          "analogy": "Story Map giống bản thực đơn khai trương quán: kẻ 1 đường gạch ngang dứt khoát — phần TRÊN là 3 món đinh bán ngay tuần này (MVP), phần DƯỚI là món mở rộng để tháng sau mới làm (Out-of-Scope)."
        },
        "quizAnswer": "Sẽ rơi vào bẫy **Scope Creep (phình phạm vi vô tận)**: cứ đẻ thêm tính năng mới liên tục, hệ thống phình to quá sức gánh, dự án bị treo dở dang mãi không bao giờ ra mắt được bản chạy thật đầu tiên.",
        "focus": "Tự tay vẽ Tab 06 (Story Map) trên Draw.io để kẻ đường cắt rõ tính năng nào làm ngay cho MVP và tính năng nào đẩy sang giai đoạn sau."
      }
    ],
    "summary": {
      "keywords": [
        "System Design",
        "Client vs Server",
        "Sync vs Async",
        "API & JSON",
        "CPU · GPU · RAM vs Ổ cứng",
        "Frontend vs Backend",
        "Top-Down",
        "Vẽ Tiến Hóa 4 Vòng",
        "Latency vs Throughput",
        "QPS & Peak QPS",
        "Trade-off",
        "Over-engineering",
        "Failure Mode",
        "Functional vs Non-Functional (SLA)",
        "Out-of-Scope (MVP)",
        "Back-of-the-Envelope",
        "Khung 7 Bước SD",
        "6 Loại Sơ Đồ Draw.io",
        "User Story Map",
        "Modular Monolith",
        "Microservices",
        "Event-Driven",
        "Serverless",
        "Layered Architecture",
        "Hexagonal Architecture"
      ],
      "takeaways": [
        "Biết nhìn toàn cảnh 1 hệ thống gồm đúng 6 mảnh ghép và cách **vẽ tiến hóa từ 2 ô giấy trắng → hoàn chỉnh** (đau đâu vẽ đúng khối chữa chỗ đó).",
        "Thuộc bảng Con số vàng độ trễ (RAM `<1ms` · DB Index `~10ms` · AI `5–6p`) & công thức tính QPS/dung lượng để chọn công nghệ bằng con số thay vì đoán mò.",
        "Gọi đúng tên **6 Kiến trúc Backend theo 4 Trục** và giải thích rõ vì sao App Ghi Âm chọn **Modular Monolith + Layered 3 tầng + Event-Driven nhẹ (Queue) trên VPS/GPU** thay vì chạy theo trend Microservices/Serverless/Hexagonal.",
        "Nắm chắc **Khung 7 Bước build System Design** + tư duy **Trade-off** + 7 câu soi điểm chết + luật vẽ 6 loại sơ đồ chuẩn công nghiệp trên Draw.io."
      ],
      "deliverables": "Tự cắt phạm vi MVP vs Out-of-Scope (4 cột hành trình sinh viên) & ước lượng tải ~45GB/tháng.",
      "officialTabs": "Tab 06. Story Map (Phạm Vi MVP)"
    }
  },
  {
    "id": "ch1",
    "level": "core",
    "badge": "🌐 CHƯƠNG 1 · MẠNG, API CONTRACT & KIẾN TRÚC TỔNG (5 BÀI + VẼ TAB 01)",
    "title": "Đường Đi Mạng, Tự Chốt API Contract & Tách 3 Kho Lưu Trữ",
    "desc": "Hiểu trọn đường mạng, cổng bảo vệ Nginx, tự viết bản hợp đồng API Contract và lý do tách 3 kho → Cầm tay vẽ xong Tab 01 (Architecture)!",
    "accent": "var(--blue)",
    "nodes": [
      {
        "id": "c1_1",
        "code": "1.1",
        "tag": "Địa chỉ Mạng",
        "title": "IP, Port & DNS (Tìm Đúng Máy Chủ, Gõ Đúng Cửa)",
        "sub": "Làm sao 1 cú bấm trên điện thoại tìm đúng VPS giữa hàng tỷ máy và vào đúng phần mềm bên trong.",
        "glossary": [
          {
            "term": "Public IP vs Private IP",
            "mean": "Public IP là địa chỉ công khai ngoài Internet (ai cũng gọi tới được). Private IP (`10.x.x.x`, `172.16.x.x`, `192.168.x.x`) là địa chỉ nội bộ chỉ các máy trong cùng mạng Docker/VPN mới thấy nhau.",
            "example": "Trên VPS: chỉ có cổng mặt tiền Nginx gắn Public IP; còn PostgreSQL, Redis, MinIO, FastAPI giấu kín hoàn toàn trong Private IP để hacker ngoài Internet không thể chạm tới.",
            "link": "Nền tảng để hiểu tường lửa Nginx Reverse Proxy (Bài 1.5) và mạng nội bộ WireGuard VPN (Bài 6.1)."
          },
          {
            "term": "Port (Cổng dịch vụ)",
            "mean": "Con số định danh từng phần mềm đang chạy trên cùng 1 máy chủ. Nếu IP là số nhà thì Port là số phòng bên trong tòa nhà đó.",
            "example": "Cùng 1 máy VPS nhưng Nginx đón khách ở phòng `:443`, FastAPI làm việc ở `:8000`, PostgreSQL ở `:5432`, Redis ở `:6379`, MinIO ở `:9000`.",
            "link": "Mọi mũi tên trên Tab 01 Architecture & Tab 08 Deployment đều bắt buộc ghi rõ số Port này."
          },
          {
            "term": "DNS (Domain Name System)",
            "mean": "Cuốn danh bạ khổng lồ của Internet, tự động dịch tên miền dễ nhớ thành dãy số Public IP máy tính hiểu được, kèm bộ nhớ tạm DNS TTL để lần sau mở nhanh hơn. Từ 1 **Domain gốc** (`ghiam.vn`), bạn tách được nhiều **Subdomain** trỏ vào từng khu riêng (`api.ghiam.vn` cho Backend, `app.ghiam.vn` cho Web).",
            "example": "Sinh viên mở App gọi `api.ghiam.vn` → DNS dịch ra `103.82.xx.xx` → đổi sang VPS mới chỉ cần sửa 1 dòng trong DNS mà không cần bắt sinh viên cài lại App!",
            "link": "Là bước đầu tiên mỗi khi Client gửi gói tin HTTP/HTTPS (Bài 1.2)."
          },
          {
            "term": "Localhost (127.0.0.1)",
            "mean": "Địa chỉ vòng lặp đặc biệt có nghĩa là 'gọi chính cái máy tính đang chạy lệnh này' — gói tin không hề đi ra khỏi máy.",
            "example": "Lúc code trên laptop, bạn mở `http://localhost:8088` để xem web roadmap này. Nhưng lên VPS, container FastAPI muốn gọi Postgres phải gọi tên dịch vụ nội bộ chứ không gọi `localhost`!",
            "link": "Hiểu rõ `localhost` giúp tránh lỗi kinh điển khi nối các hộp phần mềm trong Docker Compose ở **Chương 6 (Bài 6.2: Docker & Triển khai)**."
          }
        ],
        "essence": [
          "Internet như thành phố hàng tỷ tòa nhà. Tên miền (`ghiam.vn`) là tên dễ nhớ, DNS là danh bạ dịch ra số nhà (Public IP). Vì 1 máy chủ chạy cùng lúc nhiều phần mềm, cần thêm số phòng (Port) để gói tin đi đúng cửa.",
          "Nguyên tắc an toàn gốc: Chỉ mở DUY NHẤT cổng mặt tiền `:443` ra Public IP. Toàn bộ phần mềm lõi và kho dữ liệu phải nằm kín trong Private IP!"
        ],
        "diagram": {
          "chain": [
            {
              "title": "Điện thoại",
              "sub": "Gõ ghiam.vn",
              "color": "blue"
            },
            {
              "title": "Danh bạ DNS",
              "sub": "Dịch → Public IP",
              "color": "cyan"
            },
            {
              "title": "Mặt tiền :443",
              "sub": "Public IP duy nhất",
              "color": "amber"
            },
            {
              "title": "Vùng nội bộ kín",
              "sub": "Private IP (:8000/:5432)",
              "color": "green"
            }
          ],
          "arrows": [
            "Hỏi IP",
            "Tới máy",
            "Vào phòng"
          ]
        },
        "mechanics": [
          "Nhớ tạm DNS (TTL): điện thoại lưu tạm số IP trong vài phút để lần sau mở nhanh hơn.",
          "5 cổng hay gặp (sẽ học kỹ vai trò từng dịch vụ ở Bài 1.5): Web bảo mật HTTPS (:443), Máy chủ API (:8000), Kho bảng dữ liệu (:5432), Kho nhớ RAM (:6379), Kho file âm thanh (:9000)."
        ],
        "cmd": "nslookup google.com   # Tự tay xem DNS dịch tên miền ra IP thật",
        "quiz": "Nếu mở nhầm cổng :5432 của Kho Dữ Liệu (Database) thẳng ra mạng công khai (Public IP) thay vì giữ kín trong mạng nội bộ (Private IP), chuyện gì nguy hiểm xảy ra?",
        "checklist": [
          "Phân biệt rạch ròi **Public IP** (địa chỉ công khai ngoài Internet) vs **Private IP** (địa chỉ nội bộ chỉ các máy trong cùng mạng/Docker thấy nhau).",
          "Hiểu vai trò của **Port (Cổng)** — 1 máy chủ có thể chạy nhiều dịch vụ cùng lúc nhờ phân biệt số cổng.",
          "Hiểu cơ chế **DNS** (danh bạ đổi tên miền sang IP) và **DNS TTL** (nhớ tạm IP trong vài phút để mở app nhanh hơn).",
          "Hiểu **`localhost` (`127.0.0.1`)** là địa chỉ tự gọi chính máy đang chạy — dùng lúc dev trên máy cá nhân, KHÔNG dùng để 2 máy khác nhau gọi nhau.",
          "Thuộc **5 số cổng thực chiến** trong dự án: `:443` (HTTPS/Nginx) · `:8000` (FastAPI) · `:5432` (PostgreSQL) · `:6379` (Redis) · `:9000` (MinIO).",
          "Giải thích được hậu quả an ninh nếu mở nhầm cổng `:5432` (Database) hay `:6379` (Redis) ra Public IP thay vì giấu sau Private IP."
        ],
        "refTab": "p01_arch",
        "refTables": [],
        "lookAt": "Tab `01. Architecture`: Mọi truy cập từ Vùng 1 chỉ đi qua 1 cửa `:443`.",
        "bridge": {
          "from": "Đã khóa phạm vi MVP ở Chương 0 → Bắt đầu phóng to **Vòng 1–2**: 1 cú bấm trên điện thoại tìm đúng máy chủ thế nào?",
          "next": "Tìm thấy đúng số nhà IP & cổng Port rồi → Bài 1.2 học cách đóng gói & bọc ổ khóa HTTPS gửi dữ liệu đi an toàn!"
        },
        "choices": [
          {
            "pick": "Dùng Tên miền (DNS) + Giấu DB/Backend sau Private IP",
            "skip": "Gõ IP trần & Mở thẳng cổng DB :5432 ra Internet",
            "why": "DNS giúp đổi máy chủ dễ dàng không cần sửa App; Private IP chặn 99% bot dò quét DB ngoài Internet."
          }
        ],
        "story": {
          "problem": "Vừa thuê xong VPS, bật PostgreSQL lên và để cổng `:5432` mở toang ra Public IP cho tiện kết nối từ máy nhà → chỉ 15 phút sau bot hacker tự động quét ra, dò mật khẩu và xóa sạch toàn bộ dữ liệu!",
          "analogy": "Public IP giống **địa chỉ mặt tiền tòa nhà**, DNS là **danh bạ Google Maps** đổi tên tòa nhà ra số nhà, còn Port là **số từng căn phòng** bên trong. Kho bạc (Database `:5432`) phải khóa kín trong tầng hầm (Private IP), chỉ mở DUY NHẤT sảnh lễ tân mặt tiền (`:443`) cho khách vào!"
        },
        "quizAnswer": "Bot tự động ngoài Internet liên tục quét cổng `:5432` khắp toàn cầu. Nếu mở công khai, hacker có thể tấn công dò mật khẩu (Brute-force), khai thác lỗ hổng phiên bản DB, đánh cắp toàn bộ thông tin sinh viên/hóa đơn hoặc cài mã độc tống tiền (Ransomware) xóa sạch Database.",
        "focus": "Hiểu cách điện thoại tìm đúng máy chủ trên mạng Internet qua 4 mắt xích: Tên miền (DNS), Địa chỉ IP (Public vs Private), Cổng (Port) và localhost."
      },
      {
        "id": "c1_2",
        "code": "1.2",
        "tag": "Truyền tin",
        "title": "TCP vs UDP & HTTP/HTTPS (Hỏi–Đáp & Mã Trạng Thái)",
        "sub": "Gửi file 15MB không rớt 1 byte (TCP), 4 động từ HTTP và ý nghĩa các mã 200, 202, 401, 403, 429, 500.",
        "glossary": [
          {
            "term": "TCP (Transmission Control Protocol)",
            "mean": "Giao thức truyền dữ liệu CHẮC CHẮN: bắt tay 3 bước trước khi gửi, đánh số từng gói nhỏ, mất gói nào gửi lại gói đó cho tới khi đủ 100% đúng thứ tự.",
            "example": "Upload file ghi âm 90 phút `.opus` (15MB), gọi REST API đăng nhập, hay gửi Webhook thanh toán (sẽ học kỹ ở Bài 3.2 & 4.3) 149k — sai 1 byte là hỏng file hoặc sai tiền nên BẮT BUỘC dùng TCP.",
            "link": "Là nền tảng chạy bên dưới HTTP/HTTPS và kết nối Database."
          },
          {
            "term": "UDP (User Datagram Protocol)",
            "mean": "Giao thức truyền SIÊU NHANH: bắn gói tin đi liên tục không chờ xác nhận, chấp nhận rớt vài gói lẻ miễn là không bị khựng độ trễ.",
            "example": "Gọi video Zoom/Meet, chơi game online (rớt 1 khung hình thì bỏ qua hiện khung tiếp theo), và đường hầm mã hóa **WireGuard VPN** nối VPS với Máy GPU ở Ch.6.",
            "link": "So sánh đối lập với TCP để hiểu tại sao không dùng UDP cho upload file."
          },
          {
            "term": "HTTP & HTTPS (TLS)",
            "mean": "**HTTP** là quy tắc hỏi–đáp gồm **4 phần**: (1) **Method** (`GET/POST/PATCH/DELETE`), (2) **URL** gồm **Path Param** (`/subjects/{id}`) + **Query Param** (`?limit=20`), (3) **Headers** (thông tin phụ như `Authorization: Bearer <jwt>`, `Content-Type: application/json` cho chữ hay `multipart/form-data` khi gửi file), và (4) **Body** (ruột dữ liệu gửi đi). **HTTPS/TLS (`:443`)** (tên cũ là SSL) bọc mã hóa qua **TLS Handshake**: máy chủ trình **Chứng chỉ SSL/TLS** (do tổ chức CA như Let's Encrypt cấp để chứng minh không phải web giả), dùng khóa bất đối xứng trao đổi 1 khóa phiên đối xứng siêu nhanh để mã hóa toàn bộ nội dung trên Wi-Fi công cộng!",
            "example": "Sinh viên ngồi Wi-Fi giảng đường bấm đăng nhập: nhờ Nginx bật HTTPS `:443`, mật khẩu & thẻ JWT đi qua mạng được mã hóa kín bưng.",
            "link": "Lớp giao tiếp chuẩn để xây REST API ở Bài 1.3 và API Contract ở Bài 1.4."
          },
          {
            "term": "HTTP Status Code (Mã trạng thái)",
            "mean": "Con số 3 chữ số Server trả về để báo kết quả cho App biết phải hiển thị gì: `2xx` thành công · `4xx` lỗi phía khách · `5xx` lỗi phía Server.",
            "example": "`200 OK` (lấy danh sách xong) · **`202 Accepted`** (đã nhận file ghi âm đưa vào hàng đợi AI) · **`401`** (chưa đăng nhập/hết hạn JWT) · **`403`** (đã đăng nhập nhưng không phải chủ bài) · `429` (spam quá nhanh).",
            "link": "Cực kỳ quan trọng khi viết hợp đồng API Contract (Bài 1.4), tách Hàng đợi việc (**Chương 3: Xử lý bất đồng bộ**) và chặn xem trộm dữ liệu IDOR (**Chương 4: Bảo mật & Thanh toán**)."
          }
        ],
        "essence": [
          "File ghi âm 15MB gửi qua 4G bị cắt thành hàng chục ngàn gói tin nhỏ — bắt buộc chạy trên nền TCP để thiếu gói nào tự gửi lại gói đó, bảo toàn 100% âm thanh.",
          "Trả đúng Status Code giúp App Mobile tự xử lý mượt: `200` (xong ngay), `202` (đã nhận việc làm nền), `401` (bắt đăng nhập lại), `403` (chặn xem trộm), `429` (spam quá nhanh), `500` (server lỗi)."
        ],
        "diagram": {
          "chain": [
            {
              "title": "App Request",
              "sub": "POST /recordings/upload",
              "sub2": "TCP + HTTPS",
              "color": "blue"
            },
            {
              "title": "Server xử lý",
              "sub": "Đọc Header + Body",
              "color": "green"
            },
            {
              "title": "Response",
              "sub": "HTTP 202 Accepted",
              "sub2": "{recording_id}",
              "color": "cyan"
            }
          ],
          "arrows": [
            "Đủ 100% byte",
            "Trả Status Code"
          ]
        },
        "mechanics": [
          "4 động từ chuẩn: `GET` (đọc), `POST` (tạo/upload), `PUT/PATCH` (sửa), `DELETE` (xóa).",
          "Phân biệt rõ `401` (chưa đăng nhập / sai thẻ) vs `403` (đã đăng nhập nhưng không phải chủ bài)."
        ],
        "quiz": "Vì sao upload file ghi âm 90 phút phải dùng TCP + trả về 202 Accepted thay vì UDP + 200 OK?",
        "checklist": [
          "Phân biệt bản chất **TCP** (bắt tay 3 bước, truyền đủ không sót gói, dùng cho upload file/API/tiền bạc) vs **UDP** (bắn nhanh không cần xác nhận, chấp nhận rơi gói, dùng cho gọi video/game/WireGuard VPN).",
          "Giải thích được vì sao upload file ghi âm 90 phút bắt buộc chạy trên **TCP** chứ không phải UDP.",
          "Hiểu cấu trúc gói tin **HTTP/HTTPS** (Method + URL + Header + Body) và vì sao bắt buộc mã hóa **HTTPS/TLS (:443)** thay vì HTTP trần (:80) khi dùng Wi-Fi công cộng.",
          "Thuộc **4 động từ HTTP chuẩn**: `GET` (đọc), `POST` (tạo mới/upload), `PUT/PATCH` (cập nhật), `DELETE` (xóa).",
          "Thuộc lòng các nhóm **HTTP Status Code cốt lõi**: `200 OK`, **`202 Accepted`** (đã nhận đơn chạy nền), `400 Bad Request`, **`401 Unauthorized`** (chưa đăng nhập/sai thẻ), **`403 Forbidden`** (đã đăng nhập nhưng không phải chủ bài), `404 Not Found`, `429 Too Many Requests`, `500/502/503` (lỗi Server).",
          "Nắm đủ 4 phần gói tin HTTP (**Method · URL [Path/Query] · Headers [`Content-Type`: JSON vs `multipart/form-data`] · Body**) và cơ chế **Chứng chỉ SSL/TLS (Let's Encrypt) + TLS Handshake**."
        ],
        "refTab": "p01_arch",
        "refTables": [],
        "lookAt": "Tab `01. Architecture`: Đường HTTPS :443 từ Điện thoại qua Nginx vào FastAPI (mọi giao tiếp ngoài mạng đều bọc ổ khóa HTTPS).",
        "bridge": {
          "from": "Đã tìm ra đúng IP & Port từ Bài 1.1 → Giờ chọn đường ống truyền tin (TCP vs UDP) và khóa bảo mật (HTTPS).",
          "next": "Đã có ống HTTPS an toàn → Bài 1.3 học ngôn ngữ nói chuyện chuẩn (REST API) & 5 kiểu cập nhật dữ liệu!"
        },
        "choices": [
          {
            "pick": "TCP + HTTPS (:443)",
            "skip": "UDP hoặc HTTP trần (:80)",
            "why": "File ghi âm 15MB cần TCP để mất gói tự gửi lại (0 mất chữ); HTTPS chống nghe lén mật khẩu trên Wi-Fi giảng đường."
          }
        ],
        "story": {
          "problem": "Gửi file ghi âm 90 phút qua mạng Wi-Fi quán cà phê chập chờn mà dùng giao thức bắn đại không kiểm tra (UDP), hoặc truyền HTTP trần không mã hóa → file tới nơi bị rách tiếng, còn mật khẩu đăng nhập bị kẻ ngồi chung Wi-Fi đọc trộm rõ mồn một!",
          "analogy": "**TCP** giống gửi hàng chuyển phát nhanh có ký nhận từng kiện (thiếu kiện nào gửi bù kiện đó); **UDP** giống nói chuyện qua bộ đàm (nhanh nhưng lỡ rè câu nào là mất luôn). Còn **HTTPS** là bỏ hàng vào két sắt khóa mã hóa trước khi giao shipper."
        },
        "quizAnswer": "Phải dùng **TCP** vì file ghi âm 90 phút cần toàn vẹn 100% từng byte (rớt gói như UDP sẽ hỏng file `.opus` không giải mã được). Phải trả **`202 Accepted`** thay vì `200 OK` vì AI cần 5–10 phút mới xử lý xong — `202` báo cho điện thoại biết *'đã nhận đơn an toàn, cứ đóng app đi, xong Server báo lại'*.",
        "focus": "Hiểu cách dữ liệu được đóng gói và gửi đi qua mạng (TCP vs UDP), 4 phần của 1 yêu cầu HTTP/HTTPS và ý nghĩa các mã trạng thái (200 · 202 · 401 · 403 · 500)."
      },
      {
        "id": "c1_3",
        "code": "1.3",
        "tag": "Thiết kế API",
        "title": "REST API (Stateless) & 5 Kiểu Cập Nhật (Polling · SSE · WebSocket · Push)",
        "sub": "Đặt tên API `/api/v1/...` sạch đẹp, không giữ trí nhớ trong RAM Server và phân biệt SSE vs WebSocket.",
        "glossary": [
          {
            "term": "REST API",
            "mean": "Quy ước thiết kế API coi mọi dữ liệu là 'tài nguyên danh từ' (`/subjects`, `/recordings/42`), kết hợp với 4 động từ HTTP (`GET` đọc, `POST` tạo, `PATCH` sửa, `DELETE` xóa) và trao đổi bằng JSON gọn nhẹ.",
            "example": "Lấy danh sách bài của môn 5: `GET /api/v1/subjects/5/recordings`. Nộp bài mới: `POST /api/v1/recordings/upload`. Đánh `/v1/` để sau này nâng `/v2/` không làm sập App cũ.",
            "link": "Dùng quy ước REST này để tự tay viết hợp đồng API Contract ở Bài 1.4 ngay sau đây."
          },
          {
            "term": "Stateless (Không giữ trí nhớ phiên trên Server)",
            "mean": "Server xử lý xong mỗi yêu cầu là quên luôn, KHÔNG lưu 'user A đang đăng nhập' trong RAM máy chủ. Thay vào đó, MỌI yêu cầu từ App đều tự kẹp sẵn thẻ JWT trong Header.",
            "example": "Giống vào siêu thị quẹt thẻ thành viên: ra quầy 1 hay quầy 2 thu ngân đều quét thẻ biết bạn là ai. Nhờ Stateless, sau này nhân bản 5 máy FastAPI chạy song song, request rơi vào máy nào cũng chạy chuẩn!",
            "link": "Bổ trợ trực tiếp cho thẻ đăng nhập JWT ở **Chương 4 (Bài 4.1: Bảo mật & Đăng nhập)** và nhân đôi nhiều máy chủ ở **Cấp 2 (Bài S1: Scale Out & Load Balancer)**."
          },
          {
            "term": "Short Polling (Hỏi lặp định kỳ)",
            "mean": "App tự đặt đồng hồ cứ mỗi 3–5 giây lại gửi 1 request REST hỏi Server *'Bài xử lý xong chưa?'*. Siêu dễ code nhưng lãng phí băng thông, hao pin và dội hàng nghìn request rỗng lên Server.",
            "example": "Giống đặt đồ ăn mà cứ 2 phút lại gọi điện hỏi shipper 'tới chưa anh?'. Chỉ hợp dùng tạm khi sinh viên đang mở màn hình chờ trong vài chục giây.",
            "link": "Là kiểu cập nhật đơn giản nhất — khi thấy nó tốn pin mới đẻ ra 4 kiểu tối ưu bên dưới."
          },
          {
            "term": "Long Polling (Giữ máy chờ có tin mới trả)",
            "mean": "App gọi hỏi Server, nhưng thay vì trả lời ngay 'chưa xong', Server giữ kết nối mở chờ tới khi thật sự có kết quả (hoặc hết 30s) mới trả lời, rồi App lại mở cuộc gọi mới.",
            "example": "Đỡ gọi dồn dập hơn Short Polling, nhưng nếu 1.000 người cùng chờ thì Server vẫn phải giữ 1.000 kết nối treo lơ lửng.",
            "link": "Bước đệm lịch sử trước khi có SSE và WebSocket."
          },
          {
            "term": "SSE (Server-Sent Events)",
            "mean": "Mở 1 ống nước **1 chiều** từ Server chảy liên tục về Client ngay trên HTTP chuẩn — Client không cần hỏi lại, cứ có chữ mới là Server tự đẩy xuống từng dòng.",
            "example": "Khi sinh viên chat hỏi AI về bài giảng và muốn chữ hiện ra từng từ giống ChatGPT — dùng SSE là chuẩn bài nhất (nhẹ hơn WebSocket, tự nối lại khi rớt mạng).",
            "link": "Đối chiếu với WebSocket bên dưới: chỉ cần 1 chiều chảy về → chọn SSE, đừng dùng dao mổ trâu!"
          },
          {
            "term": "WebSocket",
            "mean": "Mở 1 đường ống **2 chiều liên tục (Full-Duplex)** để cả Client lẫn Server đều có thể bắn tin qua lại bất cứ lúc nào trong mili-giây mà không cần mở lại HTTP.",
            "example": "Phòng chat nhóm realtime, game nhiều người chơi, bảng giá chứng khoán nhảy từng mili-giây. Với App Ghi Âm, sinh viên nộp bài xong tắt màn hình thì WebSocket bị đứt ngay → KHÔNG dùng!",
            "link": "Hiểu rõ nhược điểm đứt khi tắt màn hình để thấy vì sao chọn Push FCM bên dưới."
          },
          {
            "term": "Push Notification (FCM / APNs)",
            "mean": "Kênh thông báo đẩy cấp hệ điều hành (qua máy chủ Google FCM cho Android / Apple APNs cho iOS): Server gửi 1 tín hiệu ngắn để đánh thức điện thoại rung chuông **ngay cả khi App đã tắt hoàn toàn**.",
            "example": "Sinh viên nộp bài ghi âm lúc 11h30, khóa màn hình cất túi đi ăn trưa. 6 phút sau GPU Worker xong → bắn Push FCM báo 'Bài Giải tích 1 đã tóm tắt xong!' → bấm vào mở thẳng 4 Tab!",
            "link": "Chính là mảnh ghép khép kín vòng bất đồng bộ 6 phút ở Chương 3 (Bài 3.2)."
          }
        ],
        "essence": [
          "**MỐI LIÊN HỆ CỦA 2 NỬA BÀI HỌC:**\n• **Nửa 1 — REST API + Stateless** là *ngôn ngữ giao tiếp mặc định* cho 95% thao tác hỏi–đáp ngắn (< 200ms) như đăng nhập, tạo môn, lấy danh sách bài.\n• **Nửa 2 — 5 Kiểu Cập Nhật** trả lời câu hỏi: *Khi Server có dữ liệu mới hoặc mất nhiều phút xử lý (như AI chạy 6 phút, chat AI gõ chữ, chat nhóm), làm sao báo ngược về cho Client mà không làm treo App?*",
          "**CHỌN ĐÚNG KIỂU CHO TỪNG TÍNH NĂNG CỦA APP GHI ÂM:**\n• Tạo môn, xem danh sách, xóa bài → **REST + JSON (Stateless)** đánh phiên bản `/api/v1/`.\n• Nộp bài ghi âm chờ AI chạy nền 6 phút (sinh viên tắt màn hình bỏ túi) → Trả `HTTP 202` + báo xong bằng **Push Notification (FCM)**.\n• Chat hỏi đáp AI muốn chữ chảy từng từ (tính năng mở rộng) → **SSE (1 chiều)**.\n• Chat nhóm nhiều người nhắn qua lại từng mili-giây → **WebSocket (2 chiều)**."
        ],
        "diagram": {
          "w": 780,
          "h": 205,
          "columns": [
            {
              "badge": "95% API",
              "title": "REST Stateless",
              "sub": "Hỏi 1 đáp 1 (JSON)",
              "sub2": "Tạo môn · Xem bài",
              "color": "green"
            },
            {
              "badge": "ĐƠN GIẢN",
              "title": "Short/Long Poll",
              "sub": "App tự hỏi lặp lại",
              "sub2": "Màn hình chờ ngắn",
              "color": "slate"
            },
            {
              "badge": "1 CHIỀU",
              "title": "SSE Stream",
              "sub": "Server đẩy chữ về",
              "sub2": "AI gõ chữ từng từ",
              "color": "cyan"
            },
            {
              "badge": "2 CHIỀU",
              "title": "WebSocket",
              "sub": "Ống mở liên tục",
              "sub2": "Chat nhóm / Game",
              "color": "purple"
            },
            {
              "badge": "APP GHI ÂM",
              "title": "Push (FCM)",
              "sub": "Tắt máy vẫn rung",
              "sub2": "AI chạy nền 6 phút",
              "color": "amber"
            }
          ],
          "caption": "KHÔNG phải chạy nối tiếp nhau — đây là 5 công cụ SONG SONG để chọn đúng 1 kiểu cho từng bài toán!"
        },
        "mechanics": [
          "Stateless cho phép sau này nhân bản 5 máy FastAPI chạy song song mà request rơi vào máy nào cũng chạy chuẩn như nhau.",
          "**So sánh 5 kiểu cập nhật:** Đọc/ghi thường → **REST** · Hỏi lại đơn giản lúc mở màn hình chờ → **Short/Long Polling** · AI gõ từng chữ → **SSE** · Chat 2 chiều → **WebSocket** · Tắt màn hình chờ 6 phút → **Push (FCM)**!"
        ],
        "quiz": "Nếu làm tính năng sinh viên chat hỏi AI về bài giảng và muốn chữ chảy ra từng từ, bạn chọn REST, SSE hay WebSocket?",
        "checklist": [
          "Hiểu bản chất **REST API** (giao tiếp qua tài nguyên danh từ + HTTP Method + JSON) và vì sao chọn REST cho 95% API thay vì GraphQL/gRPC ở bản MVP.",
          "Hiểu sâu nguyên lý **Stateless (Không lưu trạng thái phiên trên RAM Server)** — mọi request tự mang theo thẻ JWT để sau này nhân bản 5 máy FastAPI chạy song song không bị đá văng user.",
          "Phân biệt chính xác **5 kiểu giao tiếp/cập nhật** và biết khi nào chọn kiểu nào: **REST Request–Response** · **Short Polling** · **Long Polling** · **SSE (Server-Sent Events)** · **WebSocket** · **Push Notification (FCM)**.",
          "Giải thích được vì sao App Ghi Âm chọn **Push FCM** cho tác vụ AI chạy nền 6 phút (thay vì giữ WebSocket tốn pin/mạng hoặc Short Polling dội request liên tục).",
          "Biết chọn đúng **SSE** khi cần streaming chữ AI chảy từng từ 1 chiều (chat hỏi đáp bài giảng), và **WebSocket** chỉ khi cần chat 2 chiều thời gian thực."
        ],
        "refTab": "p01_arch",
        "refTables": [],
        "lookAt": "Tab `01. Architecture` (Ô 4 FastAPI): Phục vụ toàn bộ REST API `/api/v1/...`.",
        "bridge": {
          "from": "Đã có đường truyền HTTPS ở Bài 1.2 → Giờ quy ước cách App và Server nói chuyện với nhau (REST + 5 kiểu cập nhật).",
          "next": "Hiểu bản chất REST Stateless rồi → Bài 1.4 cầm tay viết ngay bản Hợp đồng API Contract (`/api/v1/...`)!"
        },
        "choices": [
          {
            "pick": "REST + JSON (Stateless) cho 95% API",
            "skip": "GraphQL / gRPC hoặc lưu Session trong RAM Server",
            "why": "REST đơn giản, chuẩn mực, debug dễ; Stateless giúp sau này nhân bản nhiều máy FastAPI mà không đứt phiên đăng nhập."
          },
          {
            "pick": "Push Notification (FCM) cho AI chạy nền 6 phút",
            "skip": "Giữ WebSocket hoặc Short Polling liên tục 6 phút",
            "why": "Sinh viên nộp bài xong sẽ tắt màn hình cất điện thoại — WebSocket sẽ đứt, Polling tốn pin, chỉ Push mới đánh thức máy được."
          }
        ],
        "story": {
          "problem": "Hai tai nạn rất hay gặp ở Backend mới: (1) Lưu 'ai đang đăng nhập' trong RAM Máy 1 → lúc mở rộng thêm Máy 2 chạy song song thì khách bị đá văng đăng nhập liên tục! (2) Sinh viên bấm nộp bài ghi âm chờ AI 6 phút mà App dùng vòng lặp hỏi liên tục mỗi 2s (Polling) hoặc giữ WebSocket mở suốt 6 phút → hao pin, tắt màn hình là đứt kết nối, Server nghẽn hàng nghìn kết nối rỗng!",
          "analogy": "1) **REST Stateless** giống vào siêu thị dùng thẻ thành viên: ra quầy thu ngân nào quét thẻ cũng nhận ra bạn ngay mà thu ngân không cần nhớ mặt. 2) **5 Kiểu Cập Nhật** giống đặt đồ ăn: **REST** = hỏi 1 câu đáp 1 câu · **Polling** = 2 phút gọi hỏi 'tới chưa?' 1 lần · **SSE** = loa phát thanh 1 chiều báo từng công đoạn · **WebSocket** = gọi điện giữ máy 2 chiều suốt 30 phút · **Push FCM** = tắt máy đi chơi, shipper tới cửa tự bấm chuông!"
        },
        "quizAnswer": "Chọn **SSE (Server-Sent Events)**! Vì khi chat hỏi AI, chữ chỉ cần chảy **1 chiều từ Server về trình duyệt/App**, SSE chạy ngay trên HTTP chuẩn, siêu nhẹ, tự nối lại khi rớt mạng — không cần dựng WebSocket 2 chiều phức tạp.",
        "focus": "Biết thiết kế đường dẫn REST API gọn gàng (Stateless) và phân biệt 5 cách Server báo kết quả ngược về App (Polling · SSE · WebSocket · Push)."
      },
      {
        "id": "c1_4",
        "code": "1.4",
        "tag": "Cầm tay API",
        "title": "Cầm Tay Tự Thiết Kế API Contract (Chốt Đầu Cắm Frontend ↔ Backend)",
        "sub": "Từ các màn hình trên điện thoại, làm sao tự viết ra bản hợp đồng URL, JSON Request/Response, phân trang và mã lỗi chuẩn đi làm?",
        "glossary": [
          {
            "term": "API Contract (Hợp đồng đầu cắm)",
            "mean": "Tài liệu chốt cứng trước khi code: đường dẫn URL gì, gửi lên trường JSON tên gì (kiểu gì), trả về JSON gì, và mã lỗi ra sao — để Frontend & Backend làm song song không lệch nhau.",
            "example": "Chốt cứng `POST /api/v1/recordings/upload` nhận `subject_id (uuid)` + `file (.opus)` và trả về `202` kèm `{recording_id, status: \"queued\"}`.",
            "link": "Biến lý thuyết REST ở Bài 1.3 thành đầu cắm cụ thể để code Task 2–3."
          },
          {
            "term": "Resource (Tài nguyên danh từ số nhiều)",
            "mean": "Cách đặt tên URL theo đối tượng dữ liệu (danh từ số nhiều) thay vì viết động từ dài dòng, giúp hệ thống 50 API vẫn gọn gàng đoán ra ngay quy luật.",
            "example": "Chuẩn: `GET /api/v1/subjects/{id}/recordings` (đọc bài thuộc môn đó). Xấu: `/api/getAllRecordingBySubjectId`.",
            "link": "Ánh xạ trực tiếp sang tên các Bảng chính trong Database ở Chương 2."
          },
          {
            "term": "Cursor Pagination (Phân trang bằng con trỏ)",
            "mean": "Thay vì trả sạch 5.000 dòng 1 lần (treo App) hoặc dùng `OFFSET 4000` (DB phải đếm bỏ 4.000 dòng rất chậm), API trả 20 dòng kèm dấu mốc `next_cursor` (thường là `created_at + id` của dòng cuối) để lần sau bốc tiếp siêu nhanh.",
            "example": "`GET /api/v1/recordings?limit=20&cursor=2026-12-20T09:00Z_uuid` — cuộn xuống trang 50 vẫn nhanh `< 10ms` như trang 1!",
            "link": "Kết hợp trực tiếp với B-Tree Index trên cột `(user_id, created_at)` ở Bài 2.4."
          }
        ],
        "essence": [
          "Trước khi bắt tay vào code (và ngay sau khi vẽ Kiến trúc tổng), kỹ sư System Design luôn chốt **API Contract** để App Mobile và Backend làm song song không bị lệch đầu cắm!",
          "**Quy trình 4 bước tự viết API Contract từ màn hình App:**\n(1) Nhìn từng màn hình (Môn học → Danh sách buổi → Chi tiết 4 Tab) liệt kê các **Danh từ tài nguyên** (`/api/v1/subjects`, `/api/v1/recordings`).\n(2) Ghép đúng động từ HTTP (`GET` đọc · `POST` tạo mới · `PATCH` sửa 1 phần · `DELETE` xóa).\n(3) Viết rõ **Input (Header + Body)** & **Output (HTTP Status + JSON)** — với tác vụ nặng như nộp ghi âm 90p, trả ngay `202 Accepted` kèm `recording_id`!\n(4) Thống nhất **1 khuôn trả lỗi duy nhất** (`{ \"error_code\": \"...\", \"message\": \"...\" }`) cho mọi lỗi `400/401/403/404/429/500`."
        ],
        "diagram": {
          "chain": [
            {
              "title": "1. Nhìn Màn Hình App",
              "sub": "Môn · Ghi âm · 4 Tab",
              "color": "blue"
            },
            {
              "title": "2. Chốt URL + Method",
              "sub": "POST /api/v1/recordings",
              "color": "cyan"
            },
            {
              "title": "3. Chốt JSON + Mã",
              "sub": "200 · 201 · 202 · 4xx",
              "color": "green"
            },
            {
              "title": "4. Chốt Khuôn Lỗi",
              "sub": "error_code + message",
              "color": "amber"
            }
          ],
          "arrows": [
            "Đặt danh từ",
            "Gắn JSON",
            "Khóa lỗi"
          ]
        },
        "mechanics": [
          "**Luật đặt tên URL chuẩn REST:** Dùng `/api/v1/subjects/{id}/recordings` (thể hiện rõ bài ghi âm thuộc môn nào), tuyệt đối tránh `/api/createNewRecordingNow`.",
          "**Phân trang bắt buộc:** Mọi API trả danh sách (`GET /recordings`) đều phải có `?limit=20&cursor=...` để không bao giờ kéo 5.000 dòng 1 lần làm treo App!"
        ],
        "cmd": "# MẪU API CONTRACT CHUẨN ĐI LÀM (APP GHI ÂM MVP)\n1) Tạo môn học:\n   POST /api/v1/subjects\n   Req:  { \"name\": \"Giải tích 1\", \"color\": \"#38bdf8\" }\n   Res:  201 Created → { \"id\": \"uuid\", \"name\": \"Giải tích 1\" }\n\n2) Nộp file ghi âm (Tác vụ nặng → trả 202 ngay!):\n   POST /api/v1/recordings/upload  (multipart/form-data: file + subject_id)\n   Res:  202 Accepted → { \"recording_id\": \"uuid\", \"status\": \"queued\" }\n\n3) Lấy danh sách buổi của 1 môn (Có phân trang):\n   GET  /api/v1/subjects/{subject_id}/recordings?limit=20&cursor=...\n   Res:  200 OK → { \"items\": [...], \"next_cursor\": \"...\" }\n\n4) Khuôn lỗi thống nhất (401/403/404/429):\n   Res:  403 Forbidden → { \"error_code\": \"FORBIDDEN_OWNER\", \"message\": \"Không có quyền truy cập bài này\" }",
        "quiz": "Tại sao trong API Contract, URL `POST /api/v1/recordings/upload` lại trả mã `202 Accepted` kèm `status: \"queued\"` thay vì `200 OK` kèm luôn bản tóm tắt AI?",
        "checklist": [
          "Hiểu bản chất **API Contract** là bản hợp đồng đầu cắm giữa Frontend (Mobile/Web) và Backend — chốt trước khi code để 2 bên làm song song không lệch kiểu dữ liệu.",
          "Thuộc **Luật đặt tên URL chuẩn REST**: luôn dùng **danh từ số nhiều** (`/api/v1/subjects/{id}/recordings`), có phiên bản `/api/v1/`, không dùng động từ xấu như `/getAllRecordings`.",
          "Biết thiết kế đầy đủ 4 phần của 1 Endpoint: Method + URL · Header (`Authorization: Bearer <jwt>`) · Request Body/Query · Response JSON chuẩn (cả nhánh thành công lẫn nhánh lỗi).",
          "Hiểu vì sao mọi API trả danh sách (`GET /recordings`) bắt buộc dùng **Cursor Pagination** (`?limit=20&cursor=...`) thay vì trả sạch 5.000 dòng 1 lần hoặc Offset chậm khi dữ liệu lớn.",
          "Biết thống nhất **1 khuôn JSON lỗi duy nhất** (`error_code`, `message`, `request_id`) trên toàn Backend để Mobile xử lý hiển thị lỗi gọn gàng.",
          "Tự viết được 3 dòng API Contract cốt lõi của App Ghi Âm (`POST /api/v1/recordings/upload` → `202 Accepted`, `GET /api/v1/recordings?limit=20`, `GET /api/v1/recordings/{id}`)."
        ],
        "refTab": "p01_arch",
        "refTables": [
          "subjects",
          "recordings"
        ],
        "lookAt": "Tab `01. Architecture` (Khối FastAPI :8000): Toàn bộ đầu cắm `/api/v1/...` này nằm gọn tại cổng Lễ tân FastAPI!",
        "bridge": {
          "from": "Áp dụng ngay chuẩn REST Stateless vừa học ở Bài 1.3 để tự tay viết Hợp đồng đầu cắm giữa Frontend & Backend.",
          "next": "Chốt xong đầu cắm API → Bài 1.5 đặt Cổng bảo vệ CDN/Nginx phía trước và Tách 3 Kho lưu trữ phía sau!"
        },
        "choices": [
          {
            "pick": "Cursor Pagination (`?limit=20&cursor=...`) + 1 khuôn lỗi thống nhất",
            "skip": "Trả sạch 5.000 dòng 1 lần hoặc tự bịa kiểu lỗi ở mỗi API",
            "why": "Phân trang tránh treo App khi dữ liệu lớn; 1 khuôn lỗi duy nhất giúp Mobile xử lý 401/403/429 cực gọn."
          }
        ],
        "story": {
          "problem": "Backend code trường tên `audio_duration`, Mobile lại tưởng tên là `durationSec`; API danh sách trả thẳng 5.000 bài ghi âm 1 lần làm treo luôn RAM điện thoại sinh viên → 2 bên cãi nhau sửa qua sửa lại mất cả tuần!",
          "analogy": "**API Contract** giống bản vẽ ổ cắm điện 3 chấu chốt trước giữa thợ điện và hãng sản xuất quạt: chốt chính xác tên ổ cắm (URL), hình dáng chân cắm (JSON Request/Response), và mỗi lần lấy hàng chỉ bốc 20 món kèm thẻ đánh dấu trang (Cursor Pagination)."
        },
        "quizAnswer": "Vì quá trình AI (VAD → PhoWhisper → Qwen → LLM) mất **5–6 phút**. Không thể bắt kết nối HTTP treo chờ 6 phút để trả `200 OK` kèm bản tóm tắt (sẽ bị Nginx/điện thoại cắt Timeout sau 30–60s). Trả `202 Accepted` + `status: \"queued\"` giải phóng App trong `< 1 giây`.",
        "focus": "Tự viết được một bản Hợp đồng giao tiếp (API Contract) quy ước rõ đầu gửi/nhận giữa App và Server để 2 bên code khớp nhau 100%."
      },
      {
        "id": "c1_5",
        "code": "1.5",
        "tag": "Cổng & 3 Kho",
        "title": "CDN, Nginx Reverse Proxy (HTTPS) & Nguyên Lý Tách 3 Kho Lưu Trữ",
        "sub": "Đặt bảo vệ cổng Nginx :443 ở mặt tiền và tách đúng 3 kho (PostgreSQL · MinIO · Redis) + Presigned URL.",
        "glossary": [
          {
            "term": "Reverse Proxy (Nginx :443)",
            "mean": "Người gác cổng duy nhất đứng mặt tiền VPS nhận mọi request từ Internet rồi chuyển tiếp vào bên trong mạng nội bộ. Khách ngoài Internet KHÔNG BAO GIỜ nói chuyện trực tiếp với FastAPI hay DB.",
            "example": "Nginx làm 4 việc ở cổng `:443`: mở khóa HTTPS/TLS, chặn file quá 100MB (`client_max_body_size`), chặn IP spam (Rate Limit), và chuyển tiếp sạch vào FastAPI `:8000`.",
            "link": "Là khối cửa ngõ bắt buộc mọi mũi tên phải đi qua trên Tab 01 Architecture."
          },
          {
            "term": "CDN (Content Delivery Network — Cloudflare)",
            "mean": "Mạng máy chủ đặt rải rác gần người dùng để lưu sẵn (cache) các file tĩnh ít đổi (ảnh, CSS, JS, trang Web Chia Sẻ), giảm tải cho VPS gốc và giúp mở web cực nhanh.",
            "example": "Khi ra mắt Web Chia Sẻ bài giảng công khai (GĐ 2), bật Cloudflare đứng ngoài cùng trước Nginx để 500 bạn cùng lớp xem bản tóm tắt siêu mượt mà VPS gần như không tốn CPU.",
            "link": "Còn ở Cấp 2 (S9) sẽ học sâu cách Edge CDN phục vụ hàng triệu user toàn cầu."
          },
          {
            "term": "Object Storage (MinIO / S3)",
            "mean": "Kho chuyên dụng lưu các file nhị phân dung lượng lớn (âm thanh `.opus`, ảnh, PDF) theo cặp `bucket/key` — rẻ, mở rộng vô hạn, không làm phình Database.",
            "example": "File ghi âm 90 phút nặng ~15MB được cất vào MinIO (`recordings/{user_id}/{rec_id}.opus`); trong PostgreSQL chỉ lưu đúng 1 dòng chữ đường dẫn `audio_url` tốn vài chục byte!",
            "link": "Tách file nặng sang MinIO là nguyên lý tách 3 kho song hành với **Chương 2 (Thiết kế bảng PostgreSQL)** và **Chương 3 (Hàng đợi Redis Queue)**."
          },
          {
            "term": "Presigned URL (Link tạm có chữ ký)",
            "mean": "Đường link tải file trực tiếp từ MinIO được Backend ký mật mã và cài đồng hồ tự hủy (VD: hết hạn sau 60 phút), giúp App tải thẳng file nặng mà không phải đi vòng qua FastAPI.",
            "example": "200 sinh viên cùng bấm nghe lại bài giảng: FastAPI chỉ tốn 5ms kiểm tra đúng chủ bài rồi phát link Presigned URL → 200 máy tải âm thanh trực tiếp từ MinIO!",
            "link": "Kết hợp với HTTP Range (Bài 3.2) để tua loa phút thứ 50 phát ngay lập tức."
          }
        ],
        "essence": [
          "Phía trước Backend luôn đặt Nginx (`:443`) làm cổng duy nhất lo mã hóa SSL/TLS, chặn file quá 100MB và giấu kín FastAPI (`:8000`) bên trong.",
          "Phía sau Backend luôn tách ĐÚNG 3 KHO: PostgreSQL lưu chữ/số/quan hệ, MinIO lưu file âm thanh nặng (DB chỉ lưu chuỗi `audio_url`), Redis nằm trên RAM giữ hàng đợi việc & bộ nhớ tạm tốc độ cao (sẽ học kỹ ở Ch.2–Ch.3). Khi nghe lại bài giảng, FastAPI chỉ ký `Presigned URL` để App stream thẳng từ MinIO!"
        ],
        "diagram": {
          "w": 760,
          "h": 195,
          "boxes": [
            {
              "x": 18,
              "y": 60,
              "w": 145,
              "h": 72,
              "title": "Nginx :443",
              "sub": "HTTPS + ≤100MB",
              "color": "amber"
            },
            {
              "x": 225,
              "y": 60,
              "w": 155,
              "h": 72,
              "title": "FastAPI :8000",
              "sub": "Điều phối kín",
              "color": "green"
            },
            {
              "x": 465,
              "y": 12,
              "w": 270,
              "h": 50,
              "title": "1. MinIO (:9000) — Kho File",
              "sub": "Audio .m4a + Presigned URL 60p",
              "color": "cyan"
            },
            {
              "x": 465,
              "y": 72,
              "w": 270,
              "h": 50,
              "title": "2. PostgreSQL (:5432) — SQL",
              "sub": "19 Bảng chữ, số, quan hệ",
              "color": "blue"
            },
            {
              "x": 465,
              "y": 132,
              "w": 270,
              "h": 50,
              "title": "3. Redis (:6379) — RAM",
              "sub": "Hàng đợi việc AI & Cache",
              "color": "amber"
            }
          ],
          "lines": [
            {
              "x1": 163,
              "y1": 96,
              "x2": 225,
              "y2": 96,
              "color": "amber"
            },
            {
              "x1": 380,
              "y1": 82,
              "x2": 465,
              "y2": 37,
              "color": "blue"
            },
            {
              "x1": 380,
              "y1": 96,
              "x2": 465,
              "y2": 96,
              "color": "green"
            },
            {
              "x1": 380,
              "y1": 112,
              "x2": 465,
              "y2": 157,
              "color": "amber"
            }
          ]
        },
        "mechanics": [
          "Nhét file 15MB vào cột của Postgres sẽ làm DB phình trăm GB và backup treo máy — tách sang MinIO là nguyên tắc sắt của mọi hệ thống media!",
          "**Khi nào bật CDN (Cloudflare)?** Khi làm Web Chia Sẻ bài giảng (GĐ 2) hoặc bán app toàn quốc — CDN đứng NGOÀI CÙNG trước Nginx để gánh sẵn file tĩnh và chặn DDoS!"
        ],
        "quiz": "Khi 200 sinh viên cùng bấm nghe lại bài giảng 90 phút, tại sao dùng Presigned URL lại cứu FastAPI khỏi bị nghẽn?",
        "checklist": [
          "Hiểu vai trò của **Reverse Proxy (Nginx :443)** đứng cửa duy nhất: chấm dứt HTTPS/TLS, chặn file quá khổ (`client_max_body_size`), giới hạn tần suất (Rate Limit), và giấu kín FastAPI `:8000` bên trong mạng nội bộ.",
          "Hiểu bản chất **CDN (Cloudflare)** đứng ngoài cùng trước Nginx để cache ảnh/JS/CSS tĩnh gần người dùng — biết khi nào cần bật (Web Chia Sẻ/toàn quốc) và khi nào chưa cần.",
          "Thuộc lòng **Nguyên lý Tách 3 Kho Lưu Trữ** theo đúng bản chất dữ liệu: **MinIO (Object Storage)** cho file âm thanh/PDF nặng MB–GB · **PostgreSQL** cho dữ liệu có cấu trúc & tiền bạc · **Redis (RAM)** cho hàng đợi, cache tạm & bộ đếm tốc độ cao.",
          "Giải thích được thảm họa nếu nhét thẳng file ghi âm 15MB vào cột của PostgreSQL (phình trăm GB, query chậm, backup treo máy).",
          "Hiểu cơ chế **Presigned URL** (link có chữ ký hết hạn sau 60 phút): điện thoại nghe/tải âm thanh **trực tiếp từ MinIO** thay vì đi vòng qua FastAPI, cứu Backend khỏi nghẽn băng thông khi 200 sinh viên nghe cùng lúc."
        ],
        "refTab": "p01_arch",
        "refTables": [
          "recordings"
        ],
        "lookAt": "Tab `01. Architecture`: Nhìn trọn 3 Vùng (Client/Nginx → FastAPI/Redis/GPU → MinIO/Postgres/Dịch vụ ngoài).",
        "bridge": {
          "from": "Có đầu cắm FastAPI (:8000) từ Bài 1.4 → Giờ bọc CDN & Nginx :443 ở mặt tiền và tách 3 Kho lưu trữ chuyên biệt đằng sau.",
          "next": "Đủ trọn bộ 9 khối từ Trái → Phải → Bắt tay tự vẽ ngay `Tab 01 (Architecture)` ở bài thực hành ngay sau đây!"
        },
        "choices": [
          {
            "pick": "Tách 3 kho: MinIO (File) · PostgreSQL (Chữ) · Redis (RAM)",
            "skip": "Nhét cả file ghi âm 15MB vào chung bảng PostgreSQL",
            "why": "File media làm DB phình trăm GB, backup treo máy và tốn tiền; MinIO + Presigned URL giúp App nghe thẳng không làm nghẽn Backend."
          },
          {
            "pick": "Đặt Nginx :443 đứng cửa (Reverse Proxy)",
            "skip": "Mở thẳng FastAPI :8000 ra ngoài Internet",
            "why": "Nginx lo giải mã HTTPS, chặn file >100MB, chặn spam IP cực nhanh ở tầng C trước khi kịp chạm vào Python."
          }
        ],
        "story": {
          "problem": "Dev mới tống thẳng file ghi âm `.opus` 15MB vào một cột trong PostgreSQL và mở thẳng FastAPI `:8000` ra Internet → 1 tháng sau DB phình lên 100GB, backup treo cứng, 200 sinh viên cùng bấm nghe bài giảng là FastAPI sập vì nghẽn băng thông!",
          "analogy": "Một tòa nhà thông minh không bao giờ nhét xe máy vào tủ hồ sơ kế toán! **Nginx** là cổng bảo vệ mặt tiền kiểm tra thẻ & chặn hàng quá khổ; **MinIO** là bãi giữ đồ nặng (file âm thanh/PDF); **PostgreSQL** là tủ hồ sơ kế toán (chữ/tiền); **Redis** là tờ giấy nhớ dán ngay bàn làm việc (siêu nhanh)."
        },
        "quizAnswer": "Vì **Presigned URL** cho phép 200 điện thoại kết nối **tải luồng âm thanh trực tiếp từ MinIO** (Object Storage chuyên phát file nặng). FastAPI chỉ tốn 5 mili-giây kiểm tra quyền + ký ra đường link tạm 60 phút, không phải gánh 1 MB băng thông âm thanh nào!",
        "focus": "Hiểu vai trò cổng bảo vệ Nginx (HTTPS), mạng tăng tốc CDN và lý do bắt buộc phải tách 3 kho dữ liệu riêng (PostgreSQL · MinIO · Redis) + Presigned URL."
      },
      {
        "id": "c1_lab",
        "code": "🎨 VẼ TAB 01",
        "tag": "Chốt Ch.1",
        "isLab": true,
        "title": "THỰC HÀNH CH.1: Cầm Tay Tự Vẽ Tab 01 (Architecture — 9 Khối Tổng Thể)",
        "sub": "Mở Draw.io trắng và làm đúng 4 bước để tự tay dựng trọn bức tranh 3 Vùng · 9 Khối!",
        "glossary": [
          {
            "term": "Architecture Diagram (C4 Level 2 — Tab 01)",
            "mean": "Bản vẽ Container tổng thể cho thấy toàn bộ hệ thống gồm những khối chạy độc lập nào (App, Nginx, FastAPI, 3 Kho, GPU Worker), ranh giới máy chủ ở đâu và nói chuyện với nhau qua cổng/giao thức gì.",
            "example": "Tab `01. Architecture` gồm đúng 9 khối chính tách rõ 3 vùng: Client + Nginx → Core Backend + GPU Worker → 3 Kho + Đối tác ngoài (LLM/FCM/MoMo).",
            "link": "Khóa toàn bộ Ch.1 — bước sang Ch.2 ta sẽ phóng to khối hình trụ PostgreSQL ra thành 5 Cụm · 19 Bảng."
          }
        ],
        "essence": [
          "**CẦM TAY TỪNG NÉT VẼ TRÊN DRAW.IO (15 PHÚT):**\n• **Bước 1 (Kẻ 3 khung nét đứt đứng — 3 Vùng từ Trái → Phải):** `Vùng 1: Ngoài Internet (Public)` | `Vùng 2: Lõi Xử Lý (Private)` | `Vùng 3: Kho Lưu Trữ & Dịch Vụ Ngoài`.\n• **Bước 2 (Đặt 9 khối đúng hình dáng chuẩn):**\n  - Trong Vùng 1: 2 hình chữ nhật (`App Mobile`, `Web Chia Sẻ`) + 1 bảo vệ cổng (`Nginx :443` đặt ngay sát vách ngăn).\n  - Trong Vùng 2: 3 hình chữ nhật (`FastAPI :8000`, `Redis :6379`, `Cụm GPU Worker`).\n  - Trong Vùng 3: **2 HÌNH TRỤ** (`MinIO :9000` & `PostgreSQL :5432`) + 1 khung ngoài (`Dịch vụ ngoài: Chuông thông báo, Tìm kiếm AI, Thanh toán`).\n• **Bước 3 (Nối mũi tên vuông góc kèm nhãn cổng):** Mọi mũi tên từ App/Web BẮT BUỘC đi qua `Nginx :443` → `FastAPI :8000` → 3 Kho (TUYỆT ĐỐI không nối tắt từ App thẳng vào Postgres/FastAPI!).\n• **Bước 4 (Tự chấm):** Sau khi tự vẽ nháp xong, kéo xuống cuối trang mở khung `🔍 Đối chiếu Đáp Án Bản Chốt` → bấm `📋 Bản Chốt: 01. Architecture` để soi từng khối & từng mũi tên!"
        ],
        "diagram": {
          "chain": [
            {
              "title": "B1: 3 Khung Vùng",
              "sub": "Public · Core · Kho",
              "color": "blue"
            },
            {
              "title": "B2: Đặt 9 Khối",
              "sub": "Hình trụ cho MinIO & PG!",
              "color": "green"
            },
            {
              "title": "B3: Nối Mũi Tên",
              "sub": "Mọi thứ qua Nginx :443",
              "color": "amber"
            },
            {
              "title": "B4: So Tab 01",
              "sub": "Xong 2/12 Tab!",
              "color": "cyan"
            }
          ],
          "arrows": [
            "Chia vùng",
            "Đặt hình",
            "Đối chiếu"
          ]
        },
        "mechanics": [
          "Đạt chuẩn khi: (1) Không có mũi tên nào từ App đi tắt vào DB/FastAPI bỏ qua Nginx :443; (2) Dùng đúng **hình trụ** cho MinIO & PostgreSQL; (3) Mọi mũi tên đều bẻ vuông góc & có nhãn giao thức/cổng!"
        ],
        "quiz": "So với Tab `01. Architecture` bản chốt, mũi tên nào bạn thấy dễ vẽ thiếu nhất?",
        "checklist": [
          "Tự vẽ được **Tab 01 (Architecture — 9 Khối Tổng Thể)** trên Draw.io từ giấy trắng theo chuẩn C4 Level 2.",
          "Đảm bảo **luật bảo mật kiến trúc**: MỌI mũi tên từ Mobile/Web đều đi qua **Nginx :443** — không có đường nào đâm tắt thẳng vào FastAPI, PostgreSQL hay Redis.",
          "Dùng đúng hình khối chuẩn: **Hình trụ** cho MinIO & PostgreSQL, tách rõ vai trò 3 Kho (File nặng · Chữ/Tiền · RAM), phân tách rõ vùng **Máy 1 (VPS)** vs **Máy 2 (GPU Worker)**.",
          "Mọi mũi tên vẽ vuông góc (`Orthogonal`) và ghi rõ nhãn giao thức/cổng (`HTTPS :443`, `HTTP :8000`, `TCP :5432`, `WireGuard VPN`, `Presigned URL`).",
          "Viết kèm 3 dòng **API Contract** chuẩn REST danh từ số nhiều + mã `202 Accepted`, chấm chéo Tab `01. Architecture` bản chốt và nộp AI chấm."
        ],
        "refTab": "p01_arch",
        "refTables": [],
        "lookAt": "Sau khi tự vẽ nháp xong, bấm nút `📋 Bản Chốt` ngay bên dưới → Tab `01. Architecture` để đối chiếu từng khối!",
        "bridge": {
          "from": "Gom trọn 5 bài Chương 1 (Mạng → HTTPS → REST/API Contract → CDN/Nginx → 3 Kho) vẽ thành bức tranh tổng thể 9 khối.",
          "next": "Xong `Tab 01 (Architecture)` → Sang **Chương 2** mổ xẻ sâu Kho dữ liệu trung tâm: Chia 5 Cụm DB & Cú pháp DBML!"
        },
        "assignment": {
          "prompt": "Đóng bản chốt lại! Mở Draw.io trắng và tự vẽ trong 15 phút: Tab 01 (Architecture) gồm 3 Vùng (Public · Core · Kho & Ngoài) với đủ 9 khối, ghi rõ cổng (:443, :8000, :5432, :6379, :9000) và viết kèm 3 dòng API Contract lõi (`POST /subjects`, `POST /recordings/upload`, `GET /subjects/{id}/recordings`). Chụp ảnh gửi AI chấm!",
          "rubric": [
            "Mọi đường từ App/Web BẮT BUỘC đi qua Nginx :443 — không có mũi tên nào đâm tắt thẳng vào FastAPI hoặc DB.",
            "Dùng đúng hình trụ cho MinIO & PostgreSQL; tách rõ vai trò 3 Kho (File nặng · Chữ/Tiền · RAM).",
            "Mũi tên vuông góc có nhãn giao thức/cổng + 3 dòng API Contract đúng chuẩn REST danh từ số nhiều & trả `202` cho upload."
          ]
        },
        "story": {
          "problem": "Hiểu từng mảnh Nginx, FastAPI, 3 Kho riêng lẻ nhưng khi tự vẽ Tab 01 Architecture vẫn hay vẽ nhầm mũi tên từ Mobile đâm thẳng vào PostgreSQL hoặc quên đường WireGuard VPN nối Máy 2 GPU!",
          "analogy": "Giống vẽ sơ đồ điện trong nhà: học xong từng công tắc rồi thì phải tự tay vẽ lại cả mạch tổng để chắc chắn mọi dòng điện đều đi qua cầu dao chính (Nginx :443), không có dây nào đấu tắt nguy hiểm."
        },
        "quizAnswer": "2 mũi tên người mới hay vẽ thiếu nhất là: (1) Mũi tên **Presigned URL** đi thẳng từ Mobile ↔ MinIO (để nghe lại âm thanh không nghẽn FastAPI), và (2) Chiều mũi tên **Máy 2 GPU chủ động gọi ra VPS qua WireGuard VPN** (chứ không phải VPS gọi ngược vào nhà).",
        "focus": "Tự tay vẽ từ giấy trắng Tab 01 (Kiến trúc tổng 9 khối) chia đúng 3 vùng Public → Private → Kho dữ liệu và nối đủ nhãn cổng."
      }
    ],
    "summary": {
      "keywords": [
        "Public IP vs Private IP",
        "Port (:443, :8000, :5432, :6379, :9000)",
        "DNS & TTL",
        "Localhost (127.0.0.1)",
        "TCP vs UDP",
        "HTTP / HTTPS (TLS)",
        "Status Code (202 · 401 · 403 · 429)",
        "REST API",
        "Stateless",
        "Short Polling",
        "Long Polling",
        "SSE",
        "WebSocket",
        "Push Notification (FCM)",
        "API Contract",
        "Resource Danh Từ",
        "Cursor Pagination",
        "Reverse Proxy (Nginx)",
        "CDN (Cloudflare)",
        "Object Storage (MinIO)",
        "Presigned URL",
        "HTTP Headers & Body (JSON vs multipart)",
        "SSL/TLS Certificate & Handshake"
      ],
      "takeaways": [
        "Nắm trọn đường đi 1 gói tin từ điện thoại qua DNS → HTTPS :443 → Nginx → FastAPI, biết giấu kín DB/Backend trong Private IP.",
        "Phân biệt rạch ròi **REST Stateless** với **5 kiểu cập nhật** (chọn đúng Push FCM cho AI 6 phút, SSE cho chat AI 1 chiều, WebSocket cho chat 2 chiều).",
        "Tự chốt được **API Contract** (danh từ số nhiều, Cursor Pagination, 1 khuôn lỗi) và hiểu nguyên lý **Tách 3 Kho (MinIO · Postgres · Redis)** + Presigned URL."
      ],
      "deliverables": "Tự vẽ kiến trúc 9 khối tổng thể đúng luật bảo mật qua Nginx :443 + tự viết 3 dòng API Contract chuẩn.",
      "officialTabs": "Tab 01. Architecture (9 Khối Tổng Thể)"
    }
  },
  {
    "id": "ch2",
    "level": "core",
    "badge": "🗄️ CHƯƠNG 2 · THIẾT KẾ DB 5 CỤM & CÚ PHÁP DBML (4 BÀI + VẼ TAB 02)",
    "title": "Tư Duy Chia Bảng 5 Cụm, Cú Pháp DBML (dbdiagram) & Tối Ưu DB",
    "desc": "Cầm tay từ mô tả nghiệp vụ → tách bảng & gom đúng 5 Cụm → viết chuẩn cú pháp DBML trên dbdiagram.io → nắm Index/Cache/ACID & vẽ Tab 02!",
    "accent": "var(--green)",
    "nodes": [
      {
        "id": "c2_1",
        "code": "2.1",
        "tag": "Nền móng DB",
        "title": "SQL vs NoSQL, Chọn Kiểu Dữ Liệu Chuẩn & 3 Luật Chuẩn Hóa (1NF–3NF)",
        "sub": "Biết khi nào chọn PostgreSQL + JSONB, chọn đúng kiểu cột (cấm float cho tiền!) và tránh lỗi trùng lặp dữ liệu.",
        "glossary": [
          {
            "term": "Cấu trúc DB gốc (Schema · Table · Row · Column · NULL · Constraints)",
            "mean": "**Database / Schema** là 1 ngăn hồ sơ (`public`); **Table (Bảng)** giống 1 trang Excel (VD: `users`); **Column (Cột)** là từng thuộc tính (`email`, `created_at`); **Row (Dòng / Record)** là 1 sinh viên cụ thể. **`NULL`** nghĩa là *chưa có giá trị / không biết* (khác hẳn số `0` và khác chuỗi rỗng `\"\"`!). **Constraints** là luật khóa cứng trên cột: `NOT NULL` (cấm bỏ trống), `UNIQUE` (cấm trùng), `DEFAULT` (giá trị mặc định).",
            "example": "Cột `users.email` gắn `NOT NULL` + `UNIQUE` để không ai đăng ký trùng email; cột `users.deactivated_at` để `NULL` khi tài khoản còn đang hoạt động bình thường!",
            "link": "Là bộ từ vựng vỡ lòng bắt buộc phải chắc trước khi gõ cú pháp DBML `[not null]`, `[unique]`, `[default]` ở Bài 2.3."
          },
          {
            "term": "SQL / Relational DB (PostgreSQL)",
            "mean": "Hệ quản trị cơ sở dữ liệu dạng bảng có hàng & cột chặt chẽ, khóa ngoại nối bảng với nhau và đảm bảo giao dịch ACID tuyệt đối không mất/lệch dữ liệu.",
            "example": "App Ghi Âm dùng PostgreSQL làm kho sự thật duy nhất (Source of Truth) cho toàn bộ 19 bảng: tài khoản, môn học, bài ghi âm, kết quả AI, và hóa đơn VIP 149k.",
            "link": "Là nền móng của toàn bộ Chương 2 — chọn 1 PostgreSQL gọn gàng thay vì ôm thêm MongoDB."
          },
          {
            "term": "JSONB (Cột JSON nhị phân trong PostgreSQL)",
            "mean": "Kiểu cột đặc biệt của PostgreSQL cho phép lưu dữ liệu lồng nhau linh hoạt (như cây Mindmap, danh sách Flashcard) ngay trong bảng SQL mà vẫn tìm kiếm & đánh Index được.",
            "example": "Bảng `ai_outputs` có cột `mindmap_json JSONB` để lưu cây sơ đồ tư duy nhiều nhánh mà không cần đẻ thêm 4 bảng phụ rắc rối.",
            "link": "Giúp App tận dụng sức mạnh linh hoạt của NoSQL ngay bên trong PostgreSQL!"
          },
          {
            "term": "Chuẩn hóa dữ liệu (1NF · 2NF · 3NF)",
            "mean": "3 quy tắc tách bảng để KHÔNG lặp lại cùng 1 dữ liệu ở nhiều nơi: mỗi ô 1 giá trị (1NF), cột phụ thuộc trọn khóa chính (2NF), không lưu dữ liệu bắc cầu lặp lại (3NF).",
            "example": "Tên môn 'Giải tích 1' chỉ lưu ĐÚNG 1 LẦN trong bảng `subjects`. Bảng `recordings` chỉ lưu `subject_id` — khi sinh viên sửa tên môn, cả 30 buổi học tự cập nhật tức thì!",
            "link": "Là bước tư duy trực tiếp dẫn sang Bài 2.2: Cầm tay chia 19 bảng & nối quan hệ."
          },
          {
            "term": "Kiểu dữ liệu chuẩn sản xuất",
            "mean": "Chọn đúng kiểu cột ngay từ lúc vẽ để tránh lỗi ngầm chết người: `uuid` cho ID (khó đoán), **`integer`** cho tiền VND (cấm `float` vì sai số làm tròn!), **`decimal(10,3)`** cho mốc giây tua loa, `varchar(N)` cho chữ ngắn giới hạn độ dài (email, tên môn) vs `text` cho chữ dài không giới hạn (transcript, ghi chú), `enum` khóa trạng thái, `timestamptz` cho ngày giờ có múi giờ.",
            "example": "Giá gói VIP lưu `149000` (`integer`) thay vì `149000.0` (`float`); mốc giây câu chữ lưu `3012.450` (`decimal(10,3)`) để bấm tua loa chuẩn từng mili-giây.",
            "link": "Ghi thẳng các kiểu dữ liệu này vào cú pháp DBML ở Bài 2.3."
          }
        ],
        "essence": [
          "90% dự án đi làm (có Tài khoản, Môn học, Bài học, Tiền bạc) chọn **PostgreSQL** làm kho chính. Nhờ có cột `JSONB`, ta lưu được cả Mindmap nhánh sâu lẫn đáp án câu hỏi ngay trong Postgres — KHÔNG cần cài thêm MongoDB cồng kềnh!",
          "**Bảng chọn Kiểu Dữ Liệu chuẩn (đi làm dùng hằng ngày, cấm chọn bừa):**\n• **Mã định danh (ID):** `uuid` (khó đoán, chống mò đường link) hoặc `bigint`.\n• **Tiền bạc (VNĐ):** `integer` / `bigint` (số nguyên `149000` — **CẤM `float`** vì cộng trừ bị lẻ `148999.999`!).\n• **Mốc giây âm thanh:** `decimal(10,3)` (chính xác từng mili-giây để tua loa không lệch).\n• **Trạng thái cố định:** `enum` (khóa cứng 5 chữ `uploading/queued/processing/done/failed`, chống gõ sai chính tả).\n• **Ngày giờ:** `timestamptz` (luôn lưu kèm múi giờ UTC).",
          "**3 Luật Chuẩn Hóa dễ hiểu trong 10 giây:** Đừng lưu danh sách `\"Toán, Lý, Hóa\"` chung 1 ô (phá `1NF`) và đừng ghi lặp lại tên môn `\"Giải tích 1\"` vào cả 50 buổi ghi âm (phá `3NF` — sau này sửa tên môn phải sửa 50 dòng!). Hãy tách `subjects` riêng và chỉ nối bằng `subject_id`!"
        ],
        "diagram": {
          "w": 780,
          "h": 205,
          "columns": [
            {
              "badge": "KHO CHÍNH",
              "title": "PostgreSQL (SQL)",
              "sub": "Bảng chặt · ACID tiền",
              "sub2": "19 Bảng dự án",
              "color": "blue"
            },
            {
              "badge": "LINH HOẠT",
              "title": "Cột JSONB",
              "sub": "Lưu cây không cố định",
              "sub2": "Mindmap · Flashcards",
              "color": "purple"
            },
            {
              "badge": "CHUẨN HÓA",
              "title": "1NF · 2NF · 3NF",
              "sub": "Không lặp dữ liệu",
              "sub2": "Tên môn lưu 1 chỗ",
              "color": "green"
            },
            {
              "badge": "KIỂU CHUẨN",
              "title": "Kiểu Cột An Toàn",
              "sub": "Tiền=int · Giây=dec",
              "sub2": "Cấm float cho tiền!",
              "color": "amber"
            }
          ],
          "caption": "4 trụ cột chọn Database & kiểu dữ liệu ngay từ ngày đầu (1 PostgreSQL duy nhất gánh cả SQL lẫn JSONB)"
        },
        "mechanics": [
          "Quy tắc chọn kho: Mặc định chọn PostgreSQL trước; chỉ thêm Redis (RAM) hay Qdrant (Vector AI) khi thật sự có bài toán tốc độ/tìm kiếm ngữ nghĩa.",
          "Khi nào cố tình **phá chuẩn** (*Denormalization*)? Chỉ khi cần đọc nhanh (VD: lưu sẵn cột `duration_sec` trên `recordings` thay vì mỗi lần mở lại cộng tổng 500 dòng câu chữ!)."
        ],
        "quiz": "Vì sao bảng hóa đơn thanh toán VIP (`orders`) bắt buộc dùng số nguyên (`integer`) trong PostgreSQL thay vì kiểu số thập phân `float`?",
        "checklist": [
          "Phân biệt bản chất **SQL (PostgreSQL — chặt chẽ, quan hệ bảng, giao dịch tiền bạc ACID)** vs **NoSQL (linh hoạt schema, tốc độ ghi/đọc key-value hoặc document)**.",
          "Hiểu vì sao App Ghi Âm chọn **PostgreSQL + cột `JSONB`** (kết hợp sức mạnh bảng quan hệ chặt chẽ với dữ liệu bán cấu trúc như Mindmap/Flashcards) thay vì cài song song cả MySQL lẫn MongoDB.",
          "Thuộc lòng **5 kiểu dữ liệu chuẩn sản xuất** trong PostgreSQL: `uuid` (khóa chính chống đoán ID), **`integer`** (tiền VND — cấm tuyệt đối dùng `float`!), **`decimal(10,3)`** (mốc giây tua loa chính xác tới mili-giây), `enum` (khóa tập trạng thái), `timestamptz` (mốc thời gian có múi giờ).",
          "Hiểu sâu **3 luật Chuẩn hóa (1NF · 2NF · 3NF)**: 1 ô 1 giá trị (1NF), không phụ thuộc khóa bộ phận (2NF), không lặp dữ liệu bắc cầu (3NF — ví dụ tên môn học chỉ lưu đúng 1 chỗ trong bảng `subjects`).",
          "Biết khi nào cố tình **phá chuẩn có chủ đích (Denormalization)** để đọc nhanh hơn (ví dụ lưu sẵn `duration_sec` trên `recordings` thay vì mỗi lần hiển thị lại cộng tay hàng trăm dòng `transcript_lines`).",
          "Nắm vững từ vựng DB gốc (**Schema · Table · Row · Column · `NULL` khác `0`/rỗng · Constraints `NOT NULL`/`UNIQUE`/`DEFAULT`**) và phân biệt `varchar(N)` vs `text`."
        ],
        "refTab": "p02_db_5c",
        "refTables": [
          "users",
          "ai_outputs",
          "orders"
        ],
        "lookAt": "Tab `02. DB Toàn Cảnh (5 Cụm · 19 Bảng)`: toàn bộ 19 bảng đều đặt trong PostgreSQL.",
        "bridge": {
          "from": "Ở Bài 1.5 bạn biết PostgreSQL là kho giữ chữ & tiền → Giờ hiểu sâu vì sao chọn SQL + JSONB, chọn đúng kiểu cột & 3 luật chuẩn hóa.",
          "next": "Chọn xong kiểu dữ liệu & chuẩn hóa → Bài 2.2 cầm tay chia 19 bảng & gom thành đúng 5 Cụm không gian!"
        },
        "choices": [
          {
            "pick": "PostgreSQL + cột JSONB",
            "skip": "Cài song song cả MySQL lẫn MongoDB",
            "why": "PostgreSQL giữ chặt quan hệ & tiền bạc, lại có JSONB chứa Mindmap/đáp án linh hoạt — 1 kho cân cả 2 việc, vận hành nhẹ gấp đôi."
          },
          {
            "pick": "Tiền dùng `integer`, giây dùng `decimal(10,3)`",
            "skip": "Dùng `float` cho tiền & giây",
            "why": "`float` bị sai số nhị phân (149000 thành 148999.999) gây lệch sổ kế toán và lệch mốc tua loa."
          }
        ],
        "story": {
          "problem": "Dùng kiểu số thập phân `float` để lưu tiền VIP (149.000đ) dẫn tới lỗi làm tròn `148999.999998`; lại lưu thẳng tên môn 'Giải tích 1' lặp đi lặp lại trong 500 dòng ghi âm → lúc sinh viên đổi tên môn thì 499 dòng cũ bị sai tên!",
          "analogy": "**Chuẩn hóa 1NF–3NF** giống sổ liên lạc trường học: tên & số điện thoại phụ huynh chỉ ghi ĐÚNG 1 CHỖ trong sổ gốc (`subjects`), các phiếu điểm chỉ ghi 'Mã số học sinh' (`subject_id`). Đổi tên 1 chỗ là cập nhật sạch cả hệ thống!"
        },
        "quizAnswer": "Vì `float` trong máy tính lưu theo hệ nhị phân nên luôn có sai số làm tròn (VD: `0.1 + 0.2 = 0.30000000000000004`). Với tiền VND không có xu lẻ, dùng số nguyên **`integer`** (VD: `149000`) đảm bảo cộng trừ đối soát kế toán chính xác tuyệt đối 100%, không bao giờ lệch 1 đồng.",
        "focus": "Biết chọn SQL vs NoSQL, chọn đúng kiểu dữ liệu cho từng cột (UUID, integer, decimal, JSONB, Enum) và áp dụng 3 luật chuẩn hóa (1NF–3NF) để bảng không rác."
      },
      {
        "id": "c2_2",
        "code": "2.2",
        "tag": "Cầm tay Chia 5 Cụm",
        "title": "Cầm Tay Tư Duy Chia Bảng, Nối Quan Hệ & Gom Nhóm Thành 5 Cụm (Domain Grouping)",
        "sub": "Từ 1 đoạn mô tả tiếng Việt, làm sao tự nghĩ ra 19 bảng, quyết định tách/gộp và gom chuẩn thành 5 Cụm như dân Senior?",
        "glossary": [
          {
            "term": "PK (Primary Key) & FK (Foreign Key)",
            "mean": "PK là mã định danh duy nhất không trùng của mỗi dòng trong bảng (`id uuid`). FK là cột nằm ở bảng con trỏ ngược về PK của bảng cha để buộc 2 bảng gắn kết với nhau.",
            "example": "Cột `recordings.subject_id` (FK) trỏ về `subjects.id` (PK) → DB tự cấm việc tạo 1 bài ghi âm thuộc về một môn học không tồn tại!",
            "link": "Hiểu PK/FK là viết được ngay câu `Ref:` trong DBML ở Bài 2.3."
          },
          {
            "term": "Quan hệ 1-1 · 1-N · N-N",
            "mean": "`1-N`: 1 cha có nhiều con (1 môn có nhiều buổi ghi). `1-1`: 1 dòng bên này khớp đúng 1 dòng bên kia (tách ra để giảm tải đọc). `N-N`: nhiều-nhiều, BẮT BUỘC đẻ thêm 1 bảng trung gian ở giữa.",
            "example": "`recordings` ↔ `ai_outputs` là **`1-1`** (tách phần tóm tắt nặng ra bảng riêng). `users` ↔ `subscriptions` gói nhóm 4 bạn là **`N-N`** → đẻ bảng trung gian `subscription_members`!",
            "link": "Biểu diễn trực quan bằng ký hiệu Chân Quạ (`||`, `|<`, `0<`) trên sơ đồ DB."
          },
          {
            "term": "Domain Grouping (Gom 5 Cụm không gian)",
            "mean": "Kỹ thuật sắp xếp 15–30 bảng vào các khung cụm theo Miền nghiệp vụ & Giai đoạn ra mắt, đặt bảng trung tâm (`recordings`) ở giữa để đường nối tập trung trong từng cụm thay vì rối thành mạng nhện.",
            "example": "19 bảng App Ghi Âm gom gọn thành 5 Cụm: (1) Tài khoản/Môn · (2) Ghi âm/AI · (3) Slide PDF · (4) Thi thử RAG · (5) Tiền bạc VIP tách riêng sang phải.",
            "link": "Chính là câu lệnh `TableGroup` trong DBML (Bài 2.3) và bố cục Tab `02. DB Toàn Cảnh`."
          },
          {
            "term": "ON DELETE CASCADE vs ON DELETE RESTRICT",
            "mean": "Quy tắc khi xóa 1 dòng ở bảng cha thì bảng con xử lý sao: `CASCADE` = tự động xóa sạch con theo (hợp dữ liệu học tập); `RESTRICT` = CẤM XÓA cha nếu vẫn còn con (bắt buộc cho sổ sách tiền bạc!).",
            "example": "Sinh viên xóa môn 'Lịch sử' → `CASCADE` dọn sạch bài ghi âm & transcript con. Nhưng nếu User đã mua gói VIP trong `orders` → `RESTRICT` chặn lệnh xóa cứng để không mất sổ kế toán!",
            "link": "Ghi thẳng `[delete: cascade]` / `[delete: restrict]` lên đường nối DBML ở Bài 2.3."
          },
          {
            "term": "Hard Delete vs Soft Delete (deleted_at / deactivated_at)",
            "mean": "**Hard Delete (`DELETE FROM ...`)** xóa bay vĩnh viễn dòng dữ liệu khỏi ổ cứng. **Soft Delete** không xóa dòng thật mà chỉ đánh dấu thời điểm hủy vào cột `deactivated_at` hoặc `deleted_at` (khi đọc luôn lọc `WHERE deactivated_at IS NULL`).",
            "example": "Khi sinh viên bấm 'Xóa tài khoản' nhưng đã từng mua gói VIP 149k (Cụm 5 khóa `ON DELETE RESTRICT` cấm xóa cứng `users` để giữ sổ kế toán) → Backend chạy **Soft Delete** (`SET deactivated_at = NOW()`): tài khoản không đăng nhập được nữa (Bài 4.1) nhưng hóa đơn vẫn còn nguyên!",
            "link": "Giải đáp trọn vẹn câu hỏi 'khóa `RESTRICT` rồi thì cho user xóa tài khoản kiểu gì?' và nối thẳng tới `deactivated_at IS NULL` ở Bài 4.1!"
          }
        ],
        "essence": [
          "**CẦM TAY 4 BƯỚC TỪ ĐOẠN VĂN TIẾNG VIỆT → SƠ ĐỒ 5 CỤM DB:**\n• **Bước 1 (Gạch chân Danh từ → Bảng ứng viên):** Đọc đề bài: *\"Sinh viên (`users`) tạo Môn học (`subjects`), ghi âm Buổi học (`recordings`), AI bóc ra hàng trăm Câu chữ (`transcript_lines`) và Bản tóm tắt (`ai_outputs`), mua Gói VIP (`orders`, `subscriptions`) chia sẻ tối đa 4 bạn (`subscription_members`).\"* → Mỗi danh từ chính thành 1 bảng!\n• **Bước 2 (Quyết định TÁCH bảng khi nào?):**\n  - Gặp `1-N` (1 buổi có 500 câu chữ) → **Bắt buộc tách bảng con** (`transcript_lines` giữ `recording_id`).\n  - Gặp `1-1` (1 buổi có 1 bộ Tóm tắt + Mindmap nặng) → **Tách riêng** (`ai_outputs` có `UNIQUE recording_id`) để danh sách buổi tải siêu nhẹ, chỉ khi bấm mở bài mới kéo Mindmap nặng!\n  - Gặp `N-N` (1 gói nhóm có 4 bạn, 1 bạn có thể ở nhiều gói qua các kỳ) → **Đẻ Bảng Trung Gian** (`subscription_members`).\n• **Bước 3 (Khóa an toàn đường nối):** Dữ liệu học tập đặt `ON DELETE CASCADE` (xóa môn tự dọn buổi con); dữ liệu tiền bạc đặt **`ON DELETE RESTRICT`** (cấm xóa User làm mất sổ kế toán!).\n• **Bước 4 (3 Luật GOM BẢNG THÀNH 5 CỤM KHÔNG GIAN — để sơ đồ không thành mạng nhện):**\n  1) **Gom theo Miền nghiệp vụ** (ai phục vụ chung 1 màn hình đứng cạnh nhau).\n  2) **Gom theo Giai đoạn ra mắt** (MVP ở Trên/Giữa · GĐ 2 Slide ở Trái-Dưới · GĐ 3 Thi thử ở Dưới-Giữa · GĐ 4 Tiền bạc ở Phải).\n  3) **Bảng trung tâm (`recordings`) đặt ở GIỮA**, bảng gốc (`users`) đặt ở **TRÊN**, Cụm Tiền bạc (`RESTRICT`) tách hẳn sang **PHẢI**!"
        ],
        "diagram": {
          "w": 760,
          "h": 215,
          "boxes": [
            {
              "x": 160,
              "y": 12,
              "w": 360,
              "h": 48,
              "title": "① Trên-Giữa: Tài khoản & Môn (4 · MVP)",
              "sub": "users · user_devices · subjects · subject_keywords",
              "color": "green"
            },
            {
              "x": 20,
              "y": 76,
              "w": 500,
              "h": 52,
              "title": "② Giữa: Trái Tim Ghi Âm & 4 Tab AI (6 · MVP)",
              "sub": "recordings · transcript_lines · reports · ai_outputs · questions · flags",
              "color": "blue"
            },
            {
              "x": 20,
              "y": 146,
              "w": 185,
              "h": 56,
              "title": "③ Trái-Dưới: Slide (2)",
              "sub": "GĐ 2: slides · slide_pages",
              "color": "cyan"
            },
            {
              "x": 220,
              "y": 146,
              "w": 300,
              "h": 56,
              "title": "④ Dưới-Giữa: Thi Thử AI (4)",
              "sub": "GĐ 3: exams · exam_q · results · responses",
              "color": "purple"
            },
            {
              "x": 540,
              "y": 12,
              "w": 205,
              "h": 190,
              "title": "⑤ Phải: Tiền & VIP (3)",
              "sub": "GĐ 4: orders · subscriptions · members (RESTRICT!)",
              "color": "amber"
            }
          ],
          "lines": [
            {
              "x1": 340,
              "y1": 60,
              "x2": 340,
              "y2": 76,
              "color": "blue"
            },
            {
              "x1": 112,
              "y1": 128,
              "x2": 112,
              "y2": 146,
              "color": "cyan"
            },
            {
              "x1": 370,
              "y1": 128,
              "x2": 370,
              "y2": 146,
              "color": "purple"
            },
            {
              "x1": 520,
              "y1": 36,
              "x2": 540,
              "y2": 36,
              "color": "amber"
            }
          ]
        },
        "mechanics": [
          "**Ký hiệu Chân Quạ (Crow's Foot) khi nhìn/vẽ đường nối:** Đầu có 2 vạch dọc `||` = **Đúng 1** (bảng cha); đầu có 3 chạc chân quạ `|<` = **Nhiều** (bảng con có FK); có vòng tròn `0<` = **0 hoặc nhiều** (chưa chắc đã có dòng con).",
          "**Mẹo tự kiểm tra chia Cụm chuẩn chưa:** Nhìn vào 5 cụm, các đường nối **chủ yếu nằm TRONG cùng 1 cụm**, chỉ có 1–2 đường cầu nối mảnh đi giữa các cụm — nếu dây nối chằng chịt qua lại giữa mọi cụm là bạn đang gom nhầm nhóm!"
        ],
        "quiz": "Tại sao `ai_outputs` (Tóm tắt + Mindmap) có quan hệ `1-1` với `recordings` mà ta vẫn TÁCH thành bảng riêng thay vì nhét chung cột vào `recordings`?",
        "checklist": [
          "Thuộc **Quy trình 4 bước** đi từ mô tả bài toán tiếng Việt → tự tách ra danh sách Bảng (Danh từ chính) → liệt kê Cột → xác định Khóa chính (`PK`) & Khóa ngoại (`FK`).",
          "Phân biệt chính xác 3 kiểu quan hệ bảng: **`1-1`** (như `recordings` ↔ `ai_outputs`, `orders` ↔ `subscriptions`), **`1-N`** (1 môn có nhiều bài ghi âm), và **`N-N`** (bắt buộc sinh bảng trung gian như `subscription_members`).",
          "Giải thích được vì sao **`ai_outputs` có quan hệ 1-1** với `recordings` mà vẫn tách thành bảng riêng (tránh kéo hàng chục KB văn bản tóm tắt mỗi lần liệt kê danh sách ghi âm).",
          "Hiểu **3 tiêu chí gom 19 bảng vào đúng 5 Cụm không gian (Domain Grouping)**: cùng miền nghiệp vụ · tách theo giai đoạn ra mắt (MVP vs Mở rộng) · cô lập riêng Cụm Tiền bạc.",
          "Đọc & vẽ chuẩn ký hiệu **Chân Quạ (Crow's Foot)**: `||` (đúng 1), `|<` (1 hoặc nhiều), `0<` (0 hoặc nhiều).",
          "Phân biệt rạch ròi **`ON DELETE CASCADE`** (xóa môn/bài → dọn sạch dữ liệu học tập con) vs **`ON DELETE RESTRICT`** (cấm xóa User nếu còn hóa đơn trong Cụm 5 Tiền bạc để giữ sổ kế toán).",
          "Phân biệt **Hard Delete** (xóa vĩnh viễn) vs **Soft Delete** (`deactivated_at IS NULL`) và biết vì sao tài khoản có hóa đơn (`RESTRICT`) bắt buộc dùng Soft Delete."
        ],
        "refTab": "p02_db_5c",
        "refTables": [
          "users",
          "user_devices",
          "subjects",
          "subject_keywords",
          "recordings",
          "transcript_lines",
          "transcript_reports",
          "ai_outputs",
          "recording_questions",
          "flagged_segments",
          "slides",
          "slide_pages",
          "exams",
          "exam_questions",
          "exam_results",
          "question_responses",
          "orders",
          "subscriptions",
          "subscription_members"
        ],
        "lookAt": "Mở Tab `02. DB Toàn Cảnh (5 Cụm · 19 Bảng)` để thấy đúng bố cục 5 cụm không gian & các đường cầu nối sạch sẽ!",
        "bridge": {
          "from": "Nắm chuẩn hóa 1NF–3NF ở Bài 2.1 → Giờ cầm tay biến đoạn mô tả tiếng Việt thành 19 bảng nối PK/FK và gom vào 5 Cụm sạch sẽ.",
          "next": "Đã có tư duy chia 5 Cụm trong đầu → Bài 2.3 học đúng 5 khối cú pháp DBML để gõ lên `dbdiagram.io` ra hình ngay!"
        },
        "choices": [
          {
            "pick": "Tách `ai_outputs` (1-1) ra bảng riêng & Gom 5 Cụm theo Miền/Giai đoạn",
            "skip": "Gộp tất cả 40 cột vào bảng `recordings` & vứt 19 bảng lộn xộn",
            "why": "Tách Mindmap nặng giúp danh sách buổi tải siêu nhẹ; gom 5 Cụm giúp MVP không bị dính chùm với tính năng GĐ 2–4."
          },
          {
            "pick": "Cụm 5 Tiền bạc khóa `ON DELETE RESTRICT`",
            "skip": "Đặt `ON DELETE CASCADE` cho tất cả mọi bảng",
            "why": "Bài học xóa theo môn (`CASCADE`) là tiện, nhưng hóa đơn tiền bạc xóa theo User sẽ làm mất sổ sách đối soát tài chính!"
          }
        ],
        "story": {
          "problem": "Nhét tất cả 40 cột (tên môn, file ghi âm, 500 câu transcript, mindmap JSON, hóa đơn VIP) vào chung 2–3 bảng khổng lồ, hoặc vẽ 19 bảng vứt lộn xộn trên 1 tờ giấy dây nối chằng chịt như mạng nhện → nhìn 5 giây đã hoa mắt!",
          "analogy": "Thiết kế tủ đồ 5 ngăn (5 Cụm): Ngăn 1 Hồ sơ & Môn · Ngăn 2 Ghi âm & AI · Ngăn 3 Slide · Ngăn 4 Thi thử · Ngăn 5 Két sắt Tiền bạc (khóa `RESTRICT` cấm xóa). Muốn tìm bảng nào mở đúng ngăn đó, nhìn sơ đồ sạch tinh tươm!"
        },
        "quizAnswer": "Vì `ai_outputs` chứa văn bản tóm tắt, Mindmap JSON và Flashcards rất nặng (hàng chục KB/bài). Tách riêng `1-1` giúp màn hình **Danh sách 50 buổi ghi âm** chỉ đọc bảng `recordings` siêu nhẹ (<5ms); chỉ khi sinh viên bấm mở chi tiết 1 bài mới đọc thêm `ai_outputs`!",
        "focus": "Nắm cách tách bảng, nối quan hệ (1-1 · 1-N · N-N), đặt luật xóa an toàn (CASCADE vs RESTRICT · Soft Delete) và gom 19 bảng thành 5 Cụm nghiệp vụ gọn gàng."
      },
      {
        "id": "c2_3",
        "code": "2.3",
        "tag": "Cú pháp DBML",
        "title": "Cú Pháp DBML Chuẩn Trên dbdiagram.io (Bảng · Enum · Quan Hệ Ref · Index · TableGroup)",
        "sub": "Học đúng 5 khối cú pháp DBML siêu gọn để gõ tới đâu, sơ đồ 5 Cụm tự vẽ ra đẹp chuẩn tới đó trên dbdiagram.io!",
        "glossary": [
          {
            "term": "DBML (Database Markup Language)",
            "mean": "Ngôn ngữ viết tắt siêu gọn chuyên dùng trên `dbdiagram.io` để thiết kế cơ sở dữ liệu — viết ngắn hơn SQL thuần 5 lần, gõ tới đâu vẽ sơ đồ ERD Chân Quạ tới đó, xong bấm 1 nút xuất ra file SQL chạy thật.",
            "example": "Chỉ cần gõ 5 khối: `Enum`, `Table`, `indexes`, `Ref:`, `TableGroup` là dựng xong nguyên sơ đồ 5 Cụm · 19 Bảng trong 15 phút.",
            "link": "Là công cụ tay nghề để hoàn thành Lab Ch.2 dựng DB thật từ giấy trắng."
          },
          {
            "term": "Cú pháp Ref (>, <, -, <>)",
            "mean": "Khai báo đường nối khóa ngoại giữa 2 bảng: `>` là Nhiều→1, `<` là 1→Nhiều, `-` là 1↔1 (đi kèm `[unique]`), `<>` là Nhiều↔Nhiều; kèm `[delete: cascade]` hoặc `[delete: restrict]`.",
            "example": "`Ref: recordings.subject_id > subjects.id [delete: cascade]` (nhiều buổi ghi thuộc 1 môn) · `Ref: ai_outputs.recording_id - recordings.id [delete: cascade]` (quan hệ 1-1).",
            "link": "Nối thẳng tư duy quan hệ ở Bài 2.2 sang cú pháp gõ tay trên `dbdiagram.io`."
          },
          {
            "term": "TableGroup (Gom cụm trong DBML)",
            "mean": "Khối lệnh nhóm các bảng cùng miền nghiệp vụ vào 1 khung màu sắc riêng trên `dbdiagram.io`, giúp sơ đồ 19 bảng nhìn 1 giây hiểu ngay toàn kiến trúc dữ liệu.",
            "example": "`TableGroup \"Cum_5_Tien_VIP\" { orders subscriptions subscription_members }` — tách riêng khối tiền bạc thành khung đỏ bên phải.",
            "link": "Biến tư duy Domain Grouping (Bài 2.2) thành sơ đồ trực quan ngay lập tức."
          }
        ],
        "essence": [
          "Trên `dbdiagram.io`, bạn KHÔNG cần nhớ cú pháp SQL dài dòng — chỉ cần thuộc đúng **5 KHỐI CÚ PHÁP DBML** là tự gõ ra được toàn bộ 19 bảng chia 5 Cụm chỉ trong 10 phút:",
          "1. **Tạo danh sách trạng thái cố định (`Enum`):** `Enum recording_status { uploading, queued, processing, done, failed }`.\n2. **Tạo bảng & thuộc tính cột (`Table`):** Ghi `ten_cot kieu_du_lieu [rang_buoc]` — các ràng buộc hay dùng nhất: `[pk]`, `[not null]`, `[unique]`, `[default: 'queued']`, `[note: 'ghi chú']`.\n3. **Tạo chỉ mục tìm nhanh (`indexes`):** Đặt khối `indexes { (recording_id, line_order) }` ngay cuối thân bảng.\n4. **Nối khóa ngoại (`Ref`):** Ghi ngay trong cột `[ref: > subjects.id]` HOẶC viết rời bên ngoài `Ref: recordings.subject_id > subjects.id [delete: cascade]` (với Cụm Tiền bạc đổi thành `[delete: restrict]`!).\n5. **Gom nhóm thành 5 Cụm (`TableGroup`):** `TableGroup \"Cum 1: Tai khoan\" [color: #22c55e] { users  user_devices  subjects  subject_keywords }`!"
        ],
        "diagram": {
          "w": 780,
          "h": 195,
          "boxes": [
            {
              "x": 14,
              "y": 16,
              "w": 140,
              "h": 72,
              "title": "1. Enum",
              "sub": "Khóa 5 trạng thái",
              "color": "cyan"
            },
            {
              "x": 168,
              "y": 16,
              "w": 145,
              "h": 72,
              "title": "2. Table { ... }",
              "sub": "[pk, unique, not null]",
              "color": "blue"
            },
            {
              "x": 327,
              "y": 16,
              "w": 140,
              "h": 72,
              "title": "3. indexes { }",
              "sub": "Đánh mục lục cột FK",
              "color": "purple"
            },
            {
              "x": 481,
              "y": 16,
              "w": 142,
              "h": 72,
              "title": "4. Ref: > / -",
              "sub": "[delete: cascade/restrict]",
              "color": "amber"
            },
            {
              "x": 637,
              "y": 16,
              "w": 130,
              "h": 72,
              "title": "5. TableGroup",
              "sub": "Gom màu 5 Cụm!",
              "color": "green"
            },
            {
              "x": 14,
              "y": 114,
              "w": 753,
              "h": 60,
              "title": "Nhớ nhanh 4 dấu Ref trong DBML:   > (Nhiều → 1)  ·  < (1 → Nhiều)  ·  - (1 ↔ 1)  ·  <> (Nhiều ↔ Nhiều)",
              "sub": "Mẹo đọc dễ nhớ: đầu nhọn chỉ về phía 1 (bảng cha), đầu há rộng chỉ về phía Nhiều (bảng con)!",
              "color": "slate"
            }
          ]
        },
        "mechanics": [
          "**Mẹo không bao giờ nhầm dấu `>` vs `<`:** Hãy nhìn như dấu lớn/bé toán học — `recordings.subject_id > subjects.id` nghĩa là **nhiều** `recordings` (đầu mở) trỏ vào **1** `subject` (đầu nhọn)!",
          "**Khi nối `1-1`** (như `ai_outputs` ↔ `recordings` hay `subscriptions` ↔ `orders`), vừa thêm `[unique]` ở cột FK vừa dùng dấu `-` (`Ref: ai_outputs.recording_id - recordings.id [delete: cascade]`).",
          "**Thử ngay trong 30 giây:** Copy đoạn code DBML mẫu ở ô `4A` bên dưới → dán vào `https://dbdiagram.io/d` là thấy ngay 2 Cụm đầu tiên có màu, chân quạ và khóa `RESTRICT` hiện ra trước mắt!"
        ],
        "cmd": "// COPY ĐOẠN DBML NÀY DÁN THẲNG VÀO https://dbdiagram.io/d ĐỂ THỬ NGAY!\nEnum recording_status {\n  uploading\n  queued\n  processing\n  done\n  failed\n}\n\nTable users {\n  id uuid [pk]\n  email varchar [not null, unique]\n  password_hash varchar [not null]\n  created_at timestamptz [default: `now()`]\n}\n\nTable subjects {\n  id uuid [pk]\n  user_id uuid [not null]\n  name varchar [not null]\n}\n\nTable recordings {\n  id uuid [pk]\n  subject_id uuid [not null]\n  audio_url varchar [not null, note: 'Trỏ sang kho MinIO']\n  status recording_status [not null, default: 'uploading']\n  duration_sec decimal(10,3)\n  indexes {\n    (subject_id, status)\n  }\n}\n\nTable ai_outputs {\n  id uuid [pk]\n  recording_id uuid [not null, unique]\n  summary_md text\n  mindmap_json jsonb\n}\n\nTable orders {\n  id uuid [pk]\n  user_id uuid [not null]\n  amount_vnd integer [not null, note: 'Số nguyên 149000, cấm float!']\n  status varchar [not null, default: 'pending']\n}\n\n// Quan hệ (Ref): > là Nhiều→1 | - là 1↔1\nRef: subjects.user_id > users.id [delete: cascade]\nRef: recordings.subject_id > subjects.id [delete: cascade]\nRef: ai_outputs.recording_id - recordings.id [delete: cascade]\nRef: orders.user_id > users.id [delete: restrict]\n\n// Gom nhóm thành Cụm có màu (TableGroup)\nTableGroup \"Cum 1: Tai khoan & Mon\" [color: #22c55e] {\n  users\n  subjects\n}\nTableGroup \"Cum 2: Ghi am & AI\" [color: #38bdf8] {\n  recordings\n  ai_outputs\n}\nTableGroup \"Cum 5: Tien bac (RESTRICT)\" [color: #f59e0b] {\n  orders\n}",
        "quiz": "Trong DBML, giữa `Ref: recordings.subject_id > subjects.id` và `Ref: recordings.subject_id < subjects.id`, dòng nào đúng và vì sao?",
        "checklist": [
          "Hiểu vì sao dùng ngôn ngữ **DBML trên `dbdiagram.io`** ở bước thiết kế (ngắn gọn gấp 5 lần SQL DDL, tự vẽ sơ đồ đẹp, xuất ngược ra SQL PostgreSQL trong 1 giây).",
          "Thuộc đủ **5 khối cú pháp DBML cốt lõi**: `Enum` · `Table` (kèm `[pk]`, `[not null]`, `[unique]`, `[default: ...]`) · `indexes { ... }` · `Ref:` · `TableGroup`.",
          "Thuộc mẹo không bao giờ nhầm **4 dấu quan hệ trong `Ref:`**: **`>`** (Nhiều → 1, ví dụ `recordings.subject_id > subjects.id`), **`<`** (1 → Nhiều), **`-`** (1 ↔ 1, luôn đi kèm `[unique]` ở cột FK), **`<>`** (Nhiều ↔ Nhiều).",
          "Biết ghi rõ hành vi khi xóa ngay trên dòng `Ref:` trong DBML: `[delete: cascade]` vs `[delete: restrict]`.",
          "Đã tự tay copy đoạn DBML mẫu dán vào **`dbdiagram.io/d`** và nhìn thấy sơ đồ chia Cụm + đường nối hiện lên chính xác."
        ],
        "refTab": "p02a_db_mvp",
        "refTables": [
          "users",
          "subjects",
          "recordings",
          "ai_outputs",
          "orders"
        ],
        "lookAt": "Mở `📋 Bản Chốt: 02a. DB Schema` hoặc `02. DB Toàn Cảnh` để đối chiếu từng bảng, Index và `RESTRICT` với đoạn DBML bạn vừa viết!",
        "bridge": {
          "from": "Đã biết cách chia 19 bảng thành 5 Cụm ở Bài 2.2 → Giờ học cú pháp DBML gọn nhẹ để viết ra sơ đồ chân quạ trên `dbdiagram.io`.",
          "next": "Vẽ được cấu trúc bảng rồi → Bài 2.4 trang bị 4 vũ khí vận hành DB (Index · Cache · ACID · Locking) để DB không chậm & không hỏng!"
        },
        "choices": [
          {
            "pick": "Viết DBML (`Table`, `Ref`, `TableGroup`) khi thiết kế",
            "skip": "Viết tay hàng trăm dòng SQL DDL ngay khi chưa chốt bảng",
            "why": "DBML ngắn hơn SQL 3 lần, sửa cực nhanh, tự vẽ sơ đồ chân quạ & tự xuất ra SQL PostgreSQL khi đã chốt."
          }
        ],
        "story": {
          "problem": "Lúc đang thiết kế bảng mà ngồi gõ tay 400 dòng `CREATE TABLE ... CONSTRAINT FOREIGN KEY ...` bằng SQL thuần thì cực lâu, sửa 1 cột đau đầu, lại không nhìn thấy bức tranh sơ đồ 5 cụm trông ra sao!",
          "analogy": "**DBML trên `dbdiagram.io`** giống bản tốc ký cho kiến trúc sư DB: gõ đúng 5 từ khóa (`Enum`, `Table`, `indexes`, `Ref`, `TableGroup`) mất 5 phút là máy tự vẽ ngay sơ đồ Chân Quạ đẹp long lanh và bấm 1 nút xuất ngược ra SQL PostgreSQL chạy thật!"
        },
        "quizAnswer": "Dòng **`Ref: recordings.subject_id > subjects.id`** là ĐÚNG! Mẹo nhớ như dấu toán học: `>` nghĩa là **Nhiều → 1** (nhiều bài ghi âm `recordings` thuộc về 1 môn học `subjects`, đầu nhọn chỉ vào bảng Cha giữ khóa chính `id`).",
        "focus": "Thuộc trọn bộ cú pháp DBML trên dbdiagram.io (Table · Enum · Ref · Indexes · TableGroup) để gõ chữ xuất ra sơ đồ Database chuyên nghiệp."
      },
      {
        "id": "c2_4",
        "code": "2.4",
        "tag": "Vận hành DB",
        "title": "Indexes, Caching (3 Lỗi Chết Người), ACID, Locking & Migration / Backup",
        "sub": "4 vũ khí System Design bảo vệ Database: đọc nhanh gấp 1000x, ghi 4 bảng không nát khi cúp điện và nâng cấp không mất dữ liệu.",
        "glossary": [
          {
            "term": "B-Tree Index (Mục lục bảng)",
            "mean": "Cấu trúc cây sắp xếp sẵn giúp DB tìm 1 dòng trong 1 triệu dòng chỉ mất ~10ms thay vì đọc quét từ dòng 1 tới dòng 1.000.000. Đánh đổi: đọc cực nhanh nhưng ghi chậm hơn và tốn thêm dung lượng.",
            "example": "Postgres KHÔNG tự tạo Index cho cột Foreign Key → bắt buộc tự khai báo `indexes` trên `recordings(user_id, created_at)` và `transcript_lines(recording_id)`.",
            "link": "Cũng là lý do Cursor Pagination (Bài 1.4) chạy mượt và tránh đánh bừa Index lên cả 15 cột."
          },
          {
            "term": "Cache-Aside & 3 Lỗi Cache Chết Người",
            "mean": "Mô hình dùng Redis RAM làm đệm: đọc Redis trước → hụt mới đọc DB rồi nạp vào Redis kèm thời gian hết hạn (TTL). Cần biết chặn 3 lỗi: **Stampede** (nghìn người cùng hụt 1 lúc), **Penetration** (hỏi ID rác không tồn tại), **Avalanche** (hàng loạt key hết hạn cùng 1 giây).",
            "example": "Cache thông tin gói VIP của user trong Redis 5 phút; cộng thêm số giây ngẫu nhiên (+0..30s Jitter) vào TTL để tránh cả nghìn key hết hạn đồng loạt!",
            "link": "Khi DB đổi (mua VIP xong) nhớ xóa Cache ngay (Cache Invalidation) để user thấy VIP lập tức."
          },
          {
            "term": "ACID Transaction (Giao dịch trọn gói)",
            "mean": "4 tính chất vàng bảo vệ giao dịch SQL: **A (Atomicity — Trọn gói):** 4 lệnh ghi hoặc cùng thành công (`COMMIT`) hoặc hủy sạch (`ROLLBACK`); **C (Consistency — Nhất quán):** sau giao dịch, dữ liệu luôn thỏa mọi luật `PK/FK/NOT NULL/CHECK`; **I (Isolation — Cô lập):** 2 giao dịch chạy cùng 1 mili-giây không giẫm chân làm lệch số của nhau; **D (Durability — Bền vững):** đã `COMMIT` là ghi xuống ổ cứng thật, cúp điện ngay lập tức cũng không mất!",
            "example": "GPU Worker ghi cùng lúc 4 bảng AI (`transcript_lines`, `ai_outputs`, `recording_questions`, `flagged_segments`) + đổi `recordings.status = 'done'` trong ĐÚNG 1 Transaction!",
            "link": "Xuất hiện rõ ở nhánh thành công (`COMMIT`) vs nhánh hoàn tác (`ROLLBACK`) trên sơ đồ trình tự Tab 03a ở **Chương 3 (Luồng xử lý AI & Chịu lỗi)**."
          },
          {
            "term": "Locking (Chống Race Condition)",
            "mean": "Cơ chế khóa dòng dữ liệu khi 2 yêu cầu lao vào sửa cùng 1 dòng tại đúng 1 mili-giây: **Optimistic Lock** (kẹp điều kiện `WHERE status='pending'`) và **Pessimistic Lock** (`SELECT ... FOR UPDATE`).",
            "example": "MoMo gửi lặp 2 Webhook cùng lúc: chỉ yêu cầu đầu tiên khớp `WHERE status='pending'` được cộng VIP, yêu cầu thứ 2 thấy 0 dòng khớp nên dừng ngay!",
            "link": "Là chốt khóa sống còn cho luồng thanh toán Webhook ở Chương 4 (Bài 4.3)."
          },
          {
            "term": "Connection Pool · Migration · Backup",
            "mean": "**Connection Pool** giữ sẵn nhóm kết nối tới DB để tái sử dụng thay vì mở mới liên tục gây tràn RAM Postgres; **Migration** quản lý sửa bảng theo số thứ tự (`001 → 002`); **Backup** sao lưu DB ra ngoài VPS theo 2 chỉ số: **RPO** (mất tối đa bao nhiêu dữ liệu — VD backup 2h sáng mỗi đêm → RPO = 24h) và **RTO** (phục hồi xong trong bao lâu) — và BẮT BUỘC phải diễn tập Restore thử định kỳ!",
            "example": "FastAPI dùng `asyncpg` Pool giới hạn 20 kết nối; `ghiam_scheduler` chạy Backup lúc 2h sáng cất sang kho lưu trữ riêng ngoài VPS.",
            "link": "Gắn thẳng vào phần triển khai Docker & Scheduler ở Chương 6."
          }
        ],
        "essence": [
          "**1. Tốc độ Đọc (Index + Cache):** Bảng `transcript_lines` phình lên hàng triệu dòng → đánh Index lên `(recording_id, line_order)` (nhớ đánh trong khối `indexes {}` của DBML!) giúp mở bài chỉ mất `2ms`. Nhưng KHÔNG đánh Index bừa lên cả 15 cột vì sẽ làm ghi chậm! Với link chia sẻ cả lớp bấm cùng lúc, đặt **Redis Cache-Aside (TTL 10p)** phía trước DB.",
          "**2. An toàn Ghi (ACID Transaction & Connection Pool):** Khi AI xử lý xong phải ghi cùng lúc 4 bảng (`transcript_lines`, `ai_outputs`, `recording_questions`, `flagged_segments`) + đổi `status='done'`. Bọc trọn trong **1 ACID Transaction** để cúp điện giữa chừng tự `ROLLBACK` sạch! Dùng thêm **Connection Pool** (mở sẵn ~10 kết nối DB) để Backend không tốn CPU mở/đóng kết nối liên tục.",
          "**3. Sống sót Production (Migration & Backup):** Đã có người dùng thật thì tuyệt đối không xóa bảng dựng lại — dùng **DB Migration** nối tiếp (`001 → 002`) và đặt lịch **Backup hằng đêm** cất sang nơi khác ngoài VPS."
        ],
        "diagram": {
          "w": 780,
          "h": 195,
          "boxes": [
            {
              "x": 16,
              "y": 16,
              "w": 365,
              "h": 72,
              "title": "⚡ TỐC ĐỘ ĐỌC: Index + Redis Cache",
              "sub": "Hỏi Redis (<1ms) → Miss hỏi Postgres Index (2ms)",
              "color": "cyan"
            },
            {
              "x": 399,
              "y": 16,
              "w": 365,
              "h": 72,
              "title": "🛡️ AN TOÀN GHI: ACID Transaction",
              "sub": "Ghi trọn 4 bảng AI: Đủ 4 → COMMIT · Lỗi → ROLLBACK",
              "color": "purple"
            },
            {
              "x": 16,
              "y": 108,
              "w": 365,
              "h": 72,
              "title": "🔌 CHỊU TẢI: Connection Pool",
              "sub": "Mở sẵn 10 ống nối DB dùng chung, không mở lẻ",
              "color": "blue"
            },
            {
              "x": 399,
              "y": 108,
              "w": 365,
              "h": 72,
              "title": "💾 VẬN HÀNH: Migration + Backup 2AM",
              "sub": "Nâng cấp 001→002 (cấm DROP) · Sao lưu ngoài VPS",
              "color": "amber"
            }
          ]
        },
        "mechanics": [
          "Postgres tự tạo Index cho `[pk]` và `[unique]`, nhưng **KHÔNG tự tạo cho cột FK** — vì vậy khi thiết kế DBML/System Design, bạn luôn phải chủ động ghi rõ `indexes { ... }` cho các cột FK hay lọc!",
          "Trade-off kinh điển cần nhớ: **Index** (đọc nhanh ↔ ghi chậm hơn) · **Cache** (siêu nhanh ↔ chống *Stampede* bằng random TTL/Mutex Lock & chống *Penetration* bằng cache cả kết quả rỗng ngắn!).",
          "**Chống Race Condition tiền bạc:** Trong App Ghi Âm, Webhook thanh toán dùng Optimistic Lock (`UPDATE orders SET status='paid' WHERE id=$1 AND status='pending'`) — 2 yêu cầu đập cùng 1 mili-giây chỉ đúng 1 cái thắng!"
        ],
        "quiz": "1) Nếu đánh Index lên tất cả 15 cột của 1 bảng thì chuyện gì xấu xảy ra? 2) Nếu không bọc 4 bảng kết quả AI vào 1 ACID Transaction mà cúp điện ở bảng thứ 3 thì App bị gì?",
        "checklist": [
          "Hiểu bản chất **B-Tree Index** (mục lục sách) và **Trade-off kinh điển**: tăng tốc đọc (`SELECT`/`WHERE`) cực mạnh nhưng làm chậm ghi (`INSERT`/`UPDATE`) và tốn dung lượng — không được đánh Index bừa lên cả 15 cột.",
          "Nhớ nguyên tắc thực chiến của PostgreSQL: tự tạo Index cho `[pk]` và `[unique]`, nhưng **KHÔNG tự tạo Index cho cột Foreign Key (FK)** → kỹ sư phải tự khai báo `indexes` cho các cột FK hay lọc (`user_id`, `subject_id`, `recording_id`).",
          "Hiểu mô hình **Cache-Aside (Redis)** (Đọc Cache → hụt mới đọc DB → ghi lại vào Cache kèm `TTL`) và cách xử lý **Cache Invalidation** (xóa/cập nhật Cache ngay khi DB đổi).",
          "Nhận diện và biết cách chặn **3 Lỗi Cache Chết Người**: **Cache Stampede** (1.000 người cùng hụt cache 1 lúc → random jitter TTL / khóa Mutex), **Cache Penetration** (hỏi ID rác không tồn tại → cache giá trị rỗng ngắn hạn), **Cache Avalanche** (hàng loạt key hết hạn cùng 1 giây).",
          "Hiểu **4 tính chất ACID Transaction** và giải thích vì sao **4 bảng kết quả AI** (`transcript_lines`, `ai_outputs`, `recording_questions`, `flagged_segments` + cập nhật `recordings.status='done'`) bắt buộc bọc trong **1 Transaction duy nhất** (để lỗi giữa chừng là `ROLLBACK` sạch, không sinh bài nửa nạc nửa mỡ).",
          "Phân biệt **Locking chống Race Condition** (Optimistic Lock `WHERE status = 'pending'` cho Webhook thanh toán vs Pessimistic Lock `SELECT ... FOR UPDATE`).",
          "Hiểu vai trò của **Connection Pool** (tái sử dụng kết nối DB chống tràn RAM Postgres), **DB Migration có số thứ tự (`001 → 002`)**, và quy tắc **Backup tự động cất ngoài VPS** (chống mất sạch dữ liệu khi VPS hỏng ổ cứng).",
          "Hiểu rõ **4 chữ cái của ACID** (Atomicity · Consistency · Isolation · Durability) và 2 chỉ số Backup **RPO** (mất dữ liệu tối đa) vs **RTO** (thời gian khôi phục)."
        ],
        "refTab": "p02_db_5c",
        "refTables": [
          "recordings",
          "transcript_lines",
          "ai_outputs",
          "recording_questions",
          "flagged_segments"
        ],
        "lookAt": "Tab `02a` (xem dòng `INDEX:` cuối các bảng) & Tab `02. DB Toàn Cảnh` (Cụm 2 ghi chung 1 ACID Transaction).",
        "bridge": {
          "from": "Thiết kế xong cấu trúc 5 Cụm DBML ở Bài 2.3 → Giờ bảo vệ DB chạy thật: đọc nhanh (Index/Cache), ghi an toàn (ACID/Locking), sống bền (Migration/Backup).",
          "next": "Nắm trọn lý thuyết + cú pháp DBML → Thực hành tự dựng `Tab 02 (5 Cụm · 19 Bảng)` ngay bài sau!"
        },
        "choices": [
          {
            "pick": "Đánh Index đúng cột FK hay lọc + Cache-Aside (chống Stampede)",
            "skip": "Đánh Index bừa cả 15 cột hoặc không đánh Index nào",
            "why": "Không Index thì bảng triệu dòng chậm 5 giây; đánh bừa 15 cột làm mỗi lệnh INSERT chậm đi đáng kể."
          },
          {
            "pick": "Bọc 4 bảng AI trong 1 ACID Transaction + Optimistic Lock cho tiền",
            "skip": "Ghi rời 4 lệnh SQL riêng lẻ không khóa",
            "why": "Ghi rời lỡ cúp điện ở bảng thứ 3 sẽ làm App nát 4 Tab; không Lock khiến 2 Webhook đập trùng cộng đúp VIP."
          }
        ],
        "story": {
          "problem": "App chạy ngon lúc có 50 bài, tới mùa thi có 500.000 dòng transcript thì bấm mở bài quay 5 giây (vì quên đánh Index lên cột FK); hoặc AI ghi xong 2 bảng rồi cúp điện giữa chừng để lại 1 bài ghi âm 'nửa nạc nửa mỡ' có transcript nhưng trắng tinh tóm tắt!",
          "analogy": "**Index** là mục lục cuối sách (tìm trang mất 1 giây, nhưng viết thêm trang mới phải sửa mục lục → đừng đánh bừa cả 15 cột!). **ACID Transaction** là quy tắc chuyển khoản ngân hàng: trừ tiền + cộng tiền phải **cùng thành công hoặc cùng hủy sạch**, không bao giờ có chuyện trừ xong mà mất điện!"
        },
        "quizAnswer": "1) Đánh Index lên cả 15 cột sẽ làm **mọi lệnh ghi (`INSERT/UPDATE/DELETE`) chậm đi rõ rệt** (mỗi lần sửa 1 dòng DB phải cập nhật lại cả 15 cây B-Tree) và tốn gấp đôi dung lượng ổ cứng. 2) Không bọc **ACID Transaction**, bài ghi âm sẽ rơi vào trạng thái lỗi dữ liệu dở dang (có transcript nhưng thiếu tóm tắt hoặc `status` vẫn kẹt `processing`), gây crash App Mobile.",
        "focus": "Hiểu cách tăng tốc đọc DB (Index · Redis Cache), bảo vệ giao dịch ghi không lỗi (ACID · Locking) và quản lý vận hành DB (Migration · Backup)."
      },
      {
        "id": "c2_lab",
        "code": "🎨 VẼ TAB 02",
        "tag": "Chốt Ch.2",
        "isLab": true,
        "title": "THỰC HÀNH CH.2: Cầm Tay Tự Dựng DB 5 Cụm · 19 Bảng (DBML + Draw.io)",
        "sub": "Tự tay chia 5 Cụm 19 Bảng bằng cú pháp DBML trên dbdiagram.io (hoặc 5 khung trên Draw.io) rồi đối chiếu 1-1 với Bản Chốt!",
        "glossary": [
          {
            "term": "Sơ đồ DB 5 Cụm · 19 Bảng (Tab 02 / 02a / 02b)",
            "mean": "Bản thiết kế hoàn chỉnh toàn bộ dữ liệu dự án (10 bảng MVP + 9 bảng mở rộng GĐ 2–4), rõ từng kiểu cột, PK/FK, Index, `CASCADE`/`RESTRICT` và chia 5 Cụm mạch lạc.",
            "example": "Dựng xong bằng DBML trên `dbdiagram.io` hoặc Draw.io → xuất thẳng ra file `001_initial_schema.sql` để dùng lúc code Task 1!",
            "link": "Khóa trọn Chương 2 — sang Chương 3 ta cho dữ liệu này 'chuyển động' qua Hàng đợi, Push & Vòng đời State Machine."
          }
        ],
        "essence": [
          "**CẦM TAY 4 BƯỚC TỰ BUILD DATABASE 5 CỤM (20 PHÚT):**\n• **Bước 1 (Dựng 5 Cụm khung trước):** Chia đúng 5 khu: ① Trên-Giữa (`4 bảng Tài khoản & Môn`) · ② Giữa (`6 bảng Ghi âm & 4 Tab AI`) · ③ Trái-Dưới (`2 bảng Slide PDF`) · ④ Dưới-Giữa (`4 bảng Thi thử AI`) · ⑤ Phải (`3 bảng Tiền bạc & VIP`).\n• **Bước 2 (Điền bảng & kiểu dữ liệu cốt lõi — thử gõ DBML trên `dbdiagram.io/d` hoặc vẽ trên Draw.io):** Khai báo `Enum recording_status`, khóa `[pk]`, `[unique]` cho `ai_outputs.recording_id` & `subscriptions.order_id`, tiền dùng `integer`, giây dùng `decimal(10,3)`.\n• **Bước 3 (Nối đường Ref + đánh Index):** Ghi đủ `>` (`N-1`), `-` (`1-1`), đánh `indexes` cho `recordings(subject_id, status)` & `transcript_lines(recording_id, line_order)`, và khóa cứng **`[delete: restrict]` cho toàn bộ Cụm 5**!\n• **Bước 4 (Tự chấm):** Sau khi tự vẽ nháp xong, kéo xuống cuối trang mở khung `🔍 Đối chiếu Đáp Án Bản Chốt` → bấm `📋 Bản Chốt: 02. DB Toàn Cảnh` + `02a` + `02b` + `🗄️ Soi 19 Bảng SQL` để đối chiếu từng bảng!"
        ],
        "diagram": {
          "chain": [
            {
              "title": "B1: Dựng 5 Cụm",
              "sub": "5 TableGroup / 5 Khung",
              "color": "blue"
            },
            {
              "title": "B2: Khai báo 19 Bảng",
              "sub": "PK · Enum · int/decimal",
              "color": "cyan"
            },
            {
              "title": "B3: Nối Ref & Index",
              "sub": "CASCADE vs RESTRICT!",
              "color": "amber"
            },
            {
              "title": "B4: So Tab 02 & SQL",
              "sub": "Xong 5/12 Tab!",
              "color": "green"
            }
          ],
          "arrows": [
            "Chia cụm",
            "Gõ DBML/Vẽ",
            "Đối chiếu"
          ]
        },
        "mechanics": [
          "Đạt chuẩn khi: (1) Đủ 5 Cụm đúng vị trí & đúng 19 bảng; (2) Có đủ 2 quan hệ `1-1` (`recordings - ai_outputs`, `orders - subscriptions`); (3) Khóa `RESTRICT` cho Cụm 5 (Tiền bạc) và `CASCADE` cho bài học!"
        ],
        "quiz": "Khi tự gõ DBML / vẽ lại Tab `02. DB Toàn Cảnh`, bảng nào hoặc đường nối `Ref` nào bạn thấy dễ bỏ sót nhất?",
        "checklist": [
          "Tự dựng được trọn bộ sơ đồ **DB 5 Cụm · 19 Bảng** (10 bảng MVP + 9 bảng mở rộng) bằng DBML `TableGroup` trên `dbdiagram.io` hoặc vẽ khung trên Draw.io.",
          "Chia đúng **5 Cụm không gian**: Cụm 1 Tài khoản & Môn · Cụm 2 Ghi âm & AI · Cụm 3 Slide PDF (2 bảng: `slides`, `slide_pages`) · Cụm 4 Thi thử & RAG · Cụm 5 Tiền bạc & VIP.",
          "Đúng chuẩn kiểu dữ liệu & quan hệ: tiền dùng `integer` (không `float`), giây dùng `decimal(10,3)`, đủ 2 quan hệ `1-1` (`recordings - ai_outputs`, `orders - subscriptions`) kèm `[unique]`.",
          "Đặt đúng **`[delete: restrict]`** cho Cụm 5 Tiền bạc vs **`[delete: cascade]`** cho dữ liệu học tập, và có `indexes` cho các cột FK trọng yếu.",
          "Đối chiếu khớp với Tab `02`, `02a`, `02b` bản chốt + `🗄️ Soi 19 Bảng SQL` và bấm **`📋 Copy Mẫu Nộp Bài`** gửi AI chấm."
        ],
        "refTab": "p02_db_5c",
        "refTabs": [
          "p02_db_5c",
          "p02a_db_mvp",
          "p02b_db_ext"
        ],
        "refTables": [
          "users",
          "user_devices",
          "subjects",
          "subject_keywords",
          "recordings",
          "transcript_lines",
          "transcript_reports",
          "ai_outputs",
          "recording_questions",
          "flagged_segments",
          "slides",
          "slide_pages",
          "exams",
          "exam_questions",
          "exam_results",
          "question_responses",
          "orders",
          "subscriptions",
          "subscription_members"
        ],
        "lookAt": "Bấm `📋 Bản Chốt: 02. DB Toàn Cảnh` + `02a` + `02b` + `🗄️ Soi 19 Bảng SQL` để tự chấm bản vẽ DB của bạn!",
        "bridge": {
          "from": "Vận dụng trọn bộ Chương 2 (Chuẩn hóa → Chia 5 Cụm → Cú pháp DBML → Index & RESTRICT) tự tay dựng lại 19 bảng.",
          "next": "Chốt xong toàn bộ phần TĨNH (Kiến trúc + DB) → Sang **Chương 3** thiết kế phần ĐỘNG: Hàng đợi 202, Push & Cứu hộ!"
        },
        "assignment": {
          "prompt": "Đóng bản chốt lại! Mở `https://dbdiagram.io/d` (hoặc Draw.io) trong 20 phút: tự chia 19 bảng vào đúng 5 Cụm (`TableGroup`), viết cú pháp DBML ít nhất cho Cụm 1 (`users, subjects`), Cụm 2 (`recordings, ai_outputs, transcript_lines`) và Cụm 5 (`orders, subscriptions`) có đủ `Enum`, `[pk]`, `[unique]`, `indexes`, `Ref` và `[delete: cascade/restrict]`. Dán code DBML + ảnh sơ đồ gửi AI chấm!",
          "rubric": [
            "Chia đúng 5 Cụm không gian (Tài khoản/Môn · Ghi âm/AI · Slide · Thi thử · Tiền/VIP) khớp miền nghiệp vụ & giai đoạn.",
            "Đúng cú pháp DBML: dấu `>` (Nhiều→1), dấu `-` + `[unique]` (1↔1 cho `ai_outputs` & `subscriptions`), tiền dùng `integer` (cấm `float`!), giây dùng `decimal(10,3)`.",
            "Đặt đúng `[delete: restrict]` cho Cụm 5 (Tiền bạc) vs `[delete: cascade]` cho dữ liệu học tập + có `indexes` cho cột FK."
          ]
        },
        "story": {
          "problem": "Đọc hiểu hết 1NF–3NF, Index, DBML nhưng nếu chưa tự tay gõ `TableGroup` và nối từng dây `Ref:` cho đủ 19 bảng thì bước sang code Migration chắc chắn sẽ quên cột FK hoặc đặt nhầm `CASCADE` vào bảng tiền!",
          "analogy": "Học luật giao thông xong phải tự cầm vô-lăng chạy 1 vòng sa hình. Tự gõ lại sơ đồ 5 Cụm · 19 Bảng trên `dbdiagram.io` / Draw.io chính là bài thi sa hình để khóa cứng tư duy Database!"
        },
        "quizAnswer": "Hai chỗ dễ sót nhất là: (1) Bảng trung gian `N-N` (`subscription_members` cho gói nhóm ≤4 bạn), và (2) Đặt nhầm `[delete: cascade]` thay vì **`[delete: restrict]`** cho Cụm 5 Tiền bạc (`orders`, `subscriptions`) cùng việc quên khai báo `indexes` cho các cột FK.",
        "focus": "Tự tay viết DBML & dựng trọn vẹn Tab 02 (Database 5 Cụm · 19 Bảng) rồi đối chiếu 1-1 với bản chốt."
      }
    ],
    "summary": {
      "keywords": [
        "SQL (PostgreSQL)",
        "JSONB",
        "Chuẩn hóa 1NF · 2NF · 3NF",
        "Denormalization",
        "Kiểu chuẩn (uuid · integer · decimal · enum · timestamptz)",
        "PK / FK",
        "Quan hệ 1-1 · 1-N · N-N",
        "Crow's Foot (Chân Quạ)",
        "Domain Grouping (5 Cụm)",
        "ON DELETE CASCADE vs RESTRICT",
        "DBML (dbdiagram.io)",
        "Ref (> < - <>)",
        "TableGroup",
        "B-Tree Index",
        "Cache-Aside (Stampede · Penetration · Avalanche)",
        "ACID Transaction",
        "Optimistic / Pessimistic Locking",
        "Connection Pool",
        "Migration",
        "Backup",
        "4 chữ A-C-I-D",
        "RPO vs RTO (Backup)",
        "Soft Delete vs Hard Delete",
        "Table · Row · Column · NULL · Constraints"
      ],
      "takeaways": [
        "Biết chọn PostgreSQL + JSONB, chọn đúng kiểu cột (`integer` cho tiền VND, `decimal(10,3)` cho giây tua loa) và chuẩn hóa 1NF–3NF.",
        "Thuộc 4 bước từ đoạn văn tiếng Việt tự chia bảng, nối PK/FK (`1-1`, `1-N`, bảng trung gian `subscription_members`), gom **5 Cụm không gian**, khóa `RESTRICT` cho Cụm 5 Tiền bạc.",
        "Thành thạo cú pháp **DBML trên `dbdiagram.io`** và nắm trọn bộ tối ưu/an toàn DB: Index cột FK, Cache-Aside, ACID 1 Transaction cho 4 bảng AI, và Locking chống cộng đúp."
      ],
      "deliverables": "Tự gõ DBML & dựng sơ đồ **5 Cụm · 19 Bảng** (10 MVP + 9 Mở rộng) chuẩn từng khóa ngoại & Index.",
      "officialTabs": "Tab 02. DB Toàn Cảnh · Tab 02a (10 Bảng MVP) · Tab 02b (9 Bảng Mở Rộng)"
    }
  },
  {
    "id": "ch3",
    "level": "core",
    "badge": "⚙️ CHƯƠNG 3 · XỬ LÝ NẶNG & VÒNG ĐỜI CHỊU LỖI (3 BÀI + VẼ TAB 03A & 04)",
    "title": "Hàng Đợi HTTP 202, Push FCM, State Machine & Cron Cứu Hộ",
    "desc": "Giải quyết bài toán sống còn: nộp bài 90 phút nhận phản hồi <1 giây, tắt màn hình vẫn nhận kết quả và cúp điện không bao giờ treo đơn!",
    "accent": "var(--amber)",
    "nodes": [
      {
        "id": "c3_1",
        "code": "3.1",
        "tag": "Hàng đợi 202",
        "title": "Message Queue (Redis AOF) & Worker Nền (HTTP 202)",
        "sub": "Mô hình quán trà sữa: Thu ngân FastAPI đưa giấy hẹn 202 trong <1s, Bếp GPU bốc từng phiếu làm từ từ.",
        "glossary": [
          {
            "term": "Message Queue (Hàng đợi công việc — Redis)",
            "mean": "Băng chuyền trung gian tách rời người nhận đơn nhanh (FastAPI) khỏi người làm việc nặng (GPU Worker): API đẩy phiếu việc nhỏ bằng `LPUSH`, Worker rảnh rút từng phiếu bằng `BRPOP`.",
            "example": "100 sinh viên nộp bài lúc 11h30: FastAPI đẩy 100 chuỗi JSON `{recording_id, audio_url, subject_id}` vào Redis rồi xong ngay; GPU 8GB ung dung xử lý từng bài một không bao giờ sập!",
            "link": "Chỉ đẩy JSON nhẹ vào Redis — file âm thanh 15MB đã cất ở MinIO (Bài 1.5)."
          },
          {
            "term": "HTTP 202 Accepted",
            "mean": "Mã trạng thái HTTP chuẩn quốc tế mang nghĩa: *'Tôi đã nhận đơn và đưa vào hàng đợi xử lý nền rồi, bạn cứ đóng kết nối làm việc khác đi, xong tôi báo sau!'*",
            "example": "Sinh viên bấm Nộp bài → nhận ngay `HTTP 202` trong `< 1 giây` thay vì đứng chờ màn hình quay 6 phút.",
            "link": "Kết hợp với Push FCM (Bài 3.2) để khép kín vòng trải nghiệm người dùng."
          },
          {
            "term": "Redis AOF (Append-Only File)",
            "mean": "Chế độ ghi nhật ký mọi lệnh thay đổi của Redis xuống ổ cứng thật (thay vì chỉ giữ trên RAM) để lỡ VPS mất điện khởi động lại thì toàn bộ phiếu việc đang xếp hàng vẫn còn nguyên.",
            "example": "Bật `appendonly yes` trong Docker Compose Redis + gắn Docker Volume → cúp điện VPS vẫn không mất 1 bài ghi âm nào đang chờ AI!",
            "link": "Đi liền với khái niệm Docker Volume bền dữ liệu ở Chương 6 (Bài 6.2)."
          }
        ],
        "essence": [
          "Nếu FastAPI đứng chờ AI chạy 8 phút mới trả lời App thì chỉ cần 20 sinh viên nộp bài cuối giờ là Server treo cứng! Tách đôi bằng Redis Queue: FastAPI lưu file lên MinIO, đẩy phiếu JSON nhỏ (`LPUSH`) vào Redis rồi trả ngay `HTTP 202` trong `< 1 giây`.",
          "GPU Worker ngồi chờ bằng `BRPOP`, rảnh lúc nào bốc đúng 1 phiếu xử lý lúc đó — VPS không bao giờ treo và GPU 8GB không bao giờ quá tải!"
        ],
        "diagram": {
          "chain": [
            {
              "title": "FastAPI (Thu ngân)",
              "sub": "MinIO + LPUSH",
              "sub2": "Trả 202 (<1s)",
              "color": "green"
            },
            {
              "title": "Redis Queue (AOF)",
              "sub": "Phiếu JSON nhỏ",
              "color": "amber"
            },
            {
              "title": "GPU Worker (Bếp)",
              "sub": "BRPOP 1 việc/lần",
              "color": "purple"
            },
            {
              "title": "Postgres + FCM",
              "sub": "ACID 4 bảng → Báo",
              "color": "blue"
            }
          ],
          "arrows": [
            "LPUSH",
            "BRPOP",
            "Xong"
          ]
        },
        "mechanics": [
          "Tuyệt đối chỉ đẩy chuỗi JSON nhỏ `{recording_id, audio_url, subject_id}` vào Redis — KHÔNG đẩy file âm thanh 15MB vào RAM Redis!"
        ],
        "quiz": "Nếu 100 sinh viên nộp bài cùng lúc 11h30 hết tiết, nhờ có Redis Queue thì VPS và Máy GPU hoạt động ra sao?",
        "checklist": [
          "Hiểu bản chất **xử lý Bất đồng bộ (Asynchronous)**: tách hẳn bước nhận đơn nhanh (`<1 giây` trả `HTTP 202 Accepted`) khỏi bước chạy AI nặng (`5–10 phút`) để điện thoại không bao giờ bị treo hay rớt timeout.",
          "Hiểu cơ chế **Message Queue trên Redis**: API dùng **`LPUSH`** đẩy vé vào hàng đợi, GPU Worker dùng **`BRPOP`** rút từng vé ra xử lý tuần tự (100 sinh viên nộp lúc 11h30 hết tiết vẫn xếp hàng gọn gàng, không sập GPU).",
          "Thuộc quy tắc sắt: chỉ đẩy **chuỗi JSON nhẹ** (`{recording_id, audio_url, subject_id}`) vào Redis Queue — **tuyệt đối KHÔNG nhét file âm thanh 15MB vào RAM Redis**.",
          "Hiểu vai trò của **Redis AOF (Append-Only File)**: ghi nhật ký lệnh ra đĩa để lỡ VPS mất điện khởi động lại thì các đơn hàng đợi chưa xử lý vẫn còn nguyên, không bị bay màu.",
          "Giải thích được vì sao chọn **Redis Queue + AOF** cho quy mô MVP thay vì cài Kafka/RabbitMQ cồng kềnh."
        ],
        "refTab": "p03a_seq_up",
        "refTables": [
          "recordings"
        ],
        "lookAt": "Tab `03a. Sequence (Upload & AI)`: Bước 2–6.",
        "bridge": {
          "from": "Từ **Vòng 3** ở Bài 0.2 & kho Redis ở Bài 1.5: AI chạy mất 6 phút — làm sao điện thoại nộp bài xong được thả ngay trong <1 giây?",
          "next": "Đã đẩy việc vào bếp chạy nền rồi → Bài 3.2 giải quyết câu hỏi: Bếp nấu xong làm sao gọi sinh viên quay lại mở bài & nghe loa?"
        },
        "choices": [
          {
            "pick": "Bất đồng bộ: Redis Queue (AOF) + trả ngay `HTTP 202`",
            "skip": "Xử lý đồng bộ chờ 6 phút hoặc cài Kafka nặng nề",
            "why": "Chờ đồng bộ sẽ Timeout sập kết nối; Kafka thừa thãi cho MVP; Redis List + AOF vừa gọn nhẹ vừa không mất đơn khi cúp điện."
          }
        ],
        "story": {
          "problem": "11h30 chuông hết tiết reo, 100 sinh viên cùng rút điện thoại bấm Nộp file ghi âm 90 phút. Nếu FastAPI đứng chờ GPU chạy AI 6 phút mới trả kết quả → điện thoại quay vòng rồi báo lỗi Timeout, còn VPS 2GB RAM treo cứng ngắc!",
          "analogy": "Giống **quán trà sữa giờ cao điểm**: thu ngân (FastAPI) nhận tiền, **in phiếu bill nhỏ dán lên bảng kẹp (`LPUSH` Redis Queue)** rồi nói khách ra ghế chờ (`HTTP 202` trong `< 1 giây`). Bếp (`GPU Worker`) rảnh lúc nào rút từng phiếu (`BRPOP`) làm tuần tự — quán không bao giờ vỡ trận!"
        },
        "quizAnswer": "**VPS (FastAPI)** vẫn siêu nhẹ nhàng: lần lượt lưu 100 file lên MinIO, đẩy 100 phiếu JSON nhỏ vào Redis Queue và trả ngay `HTTP 202` cho cả 100 điện thoại trong `< 1 giây`. **Máy GPU 8GB** không hề bị quá tải vì chỉ rút (`BRPOP`) và xử lý đều đặn **từng đơn một** theo thứ tự xếp hàng, có Redis AOF giữ đơn an toàn kể cả lỡ mất điện.",
        "focus": "Hiểu vì sao việc chạy lâu (AI 6 phút) bắt buộc phải tách qua Hàng đợi (Message Queue · Redis AOF) + trả HTTP 202 ngay + cho Worker xử lý nền."
      },
      {
        "id": "c3_2",
        "code": "3.2",
        "tag": "Báo ngược",
        "title": "Push Notification (FCM), Presigned URL & Webhook",
        "sub": "Khi việc làm nền xong (hoặc khách chuyển tiền MoMo xong), hệ thống chủ động 'gọi ngược' bằng cách nào?",
        "glossary": [
          {
            "term": "FCM Push Notification",
            "mean": "Dịch vụ thông báo đẩy của Google/Apple cho phép Backend gửi tín hiệu đánh thức điện thoại sinh viên ngay cả khi đã tắt màn hình hoặc đóng App.",
            "example": "GPU Worker chạy xong 4 Trạm AI & `COMMIT` DB → gửi Push qua `user_devices.push_token` báo 'Bài giảng đã sẵn sàng!'",
            "link": "Là nửa sau khép kín của luồng bất đồng bộ `HTTP 202` ở Bài 3.1."
          },
          {
            "term": "HTTP Range Request (206 Partial Content)",
            "mean": "Cơ chế cho phép trình phát âm thanh chỉ xin tải đúng 1 đoạn byte ở giữa file (VD: từ phút 50 đến phút 52) thay vì phải tải sạch từ phút 0.",
            "example": "Sinh viên bấm vào 1 câu transcript ở phút thứ 50 → App gửi header `Range: bytes=...` thẳng tới Presigned URL của MinIO → loa phát ngay trong `< 0.5 giây`!",
            "link": "Khai thác triệt để Presigned URL từ MinIO đã học ở Bài 1.5."
          },
          {
            "term": "Webhook (API gọi ngược giữa 2 Server)",
            "mean": "Thay vì Server mình hỏi liên tục, Server đối tác (như MoMo/VNPay) tự động bắn 1 lệnh `POST` báo kết quả vào đường dẫn API của mình ngay khi có sự kiện xảy ra.",
            "example": "Sinh viên quét QR MoMo trả 149k xong → Server MoMo bắn Webhook `POST /api/v1/webhooks/momo` về VPS của mình để mở khóa VIP tự động.",
            "link": "Phân biệt rõ với Push (gửi tới điện thoại) — sẽ học 4 lớp khóa an toàn Webhook ở Bài 4.3."
          }
        ],
        "essence": [
          "Worker chạy xong AI → ghi ACID 4 bảng → bắn FCM Push dùng `push_token` trong bảng `user_devices` để điện thoại hiện thông báo. Sinh viên bấm vào thông báo → gọi `GET /api/v1/recordings/{id}` nhận JSON 4 Tab + `Presigned URL 60p` (hỗ trợ `HTTP Range` chạm từng chữ tua đúng giây loa!).",
          "Ở chiều ngược lại với đối tác (MoMo/VNPay): ta mở API Webhook để đối tác tự gọi báo tiền về thay vì ta phải hỏi liên tục."
        ],
        "diagram": {
          "chain": [
            {
              "title": "Worker xong AI",
              "sub": "ACID 4 bảng",
              "color": "purple"
            },
            {
              "title": "Firebase FCM",
              "sub": "Rung chuông App",
              "color": "amber"
            },
            {
              "title": "GET /recordings/{id}",
              "sub": "4 Tab + Presigned 60p",
              "color": "green"
            },
            {
              "title": "Chạm chữ tua loa",
              "sub": "HTTP Range → MinIO",
              "color": "cyan"
            }
          ],
          "arrows": [
            "Bắn Push",
            "SV bấm mở",
            "Stream thẳng"
          ]
        },
        "mechanics": [
          "Nhớ luôn kiểm tra đúng chủ bài trước khi ký Presigned URL 60 phút!"
        ],
        "quiz": "Nếu Presigned URL không hỗ trợ HTTP Range, trải nghiệm khi sinh viên chạm vào dòng chữ ở phút thứ 50 sẽ bị gì?",
        "checklist": [
          "Hiểu trọn vòng khép kín sau khi GPU Worker chạy xong: ghi DB 1 ACID Transaction → đổi `status = 'done'` → bắn **Push Notification (FCM)** đánh thức điện thoại sinh viên (kể cả khi đã khóa màn hình).",
          "Phân biệt rạch ròi **Push Notification** (Server đẩy tin nhắn tới App điện thoại qua Google/Apple) vs **Webhook** (Server bên thứ 3 như MoMo/VNPay gọi ngược vào API của Server mình).",
          "Hiểu cơ chế phát lại âm thanh chuẩn: App xin **Presigned URL** (hết hạn 60 phút, đã kiểm tra đúng chủ bài) → tải trực tiếp từ MinIO.",
          "Hiểu bản chất **HTTP Range Request (`206 Partial Content`)**: cho phép sinh viên chạm vào câu chữ ở phút thứ 50 là phát ngay từ giây 3000 mà **KHÔNG phải tải hết 50 phút đầu tiên**.",
          "Giải thích được vì sao kết hợp **FCM Push + Presigned URL** giúp tiết kiệm pin điện thoại và cứu FastAPI khỏi tắc nghẽn băng thông."
        ],
        "refTab": "p03a_seq_up",
        "refTables": [
          "user_devices",
          "recordings"
        ],
        "lookAt": "Tab `03a`: Bước 9a (FCM) và Bước 10–12 (Mở 4 Tab + Presigned URL HTTP Range).",
        "bridge": {
          "from": "Bài 3.1 đã thả điện thoại đi nghỉ sau <1 giây → Giờ nối đường báo ngược khi AI xong (FCM), đường nghe loa (Presigned URL) và đường nhận tin đối tác (Webhook).",
          "next": "Luồng thuận chạy mượt rồi → Bài 3.3 khóa chặt 5 trạng thái (State Machine) và đặt đội cứu hộ Cron khi cúp điện giữa chừng!"
        },
        "choices": [
          {
            "pick": "Push FCM (báo xong) + Presigned URL (nghe thẳng từ MinIO)",
            "skip": "App tự gọi Polling mỗi 2s & stream âm thanh qua FastAPI",
            "why": "FCM tiết kiệm pin khi tắt màn hình; Presigned URL giải phóng hoàn toàn băng thông cho FastAPI khi 200 bạn cùng nghe."
          }
        ],
        "story": {
          "problem": "AI chạy xong sau 6 phút nhưng sinh viên đã khóa màn hình bỏ điện thoại vào cặp → không biết bài đã xong. Đến lúc mở nghe lại đoạn thầy giảng ở phút thứ 50, App bắt phải tải sạch từ phút 0 tới phút 50 mất 20 giây mới chịu phát!",
          "analogy": "**FCM Push** giống tin nhắn SMS ngân hàng báo biến động số dư (khóa màn hình vẫn rung chuông). Còn **HTTP Range trên Presigned URL** giống xem YouTube tua thẳng tới phút 50 là phát ngay khúc đó mà không phải chờ tải 50 phút đầu!"
        },
        "quizAnswer": "Điện thoại sẽ buộc phải **tải từ đầu (byte 0) cho tới hết phút thứ 50** (tốn gần hết dung lượng 15MB và phải chờ nhiều giây đơ loa) mới phát được câu chữ ở phút 50 — trải nghiệm bấm chữ nhảy tới đúng đoạn ghi âm sẽ bị lag thảm họa.",
        "focus": "Nắm 3 cơ chế kết nối thực chiến: báo ngược kết quả khi AI xong (Push FCM), tua nghe file ghi âm mượt (Range Request + Presigned URL) và nhận tin từ đối tác (Webhook)."
      },
      {
        "id": "c3_3",
        "code": "3.3",
        "tag": "Tự cứu hộ",
        "title": "State Machine, Timeout/Retry & Cron Rescue (>15 Phút)",
        "sub": "Chuyện gì xảy ra nếu máy GPU đang chạy phút thứ 4 thì cúp điện ngang? Cách không bao giờ treo đơn vĩnh viễn!",
        "glossary": [
          {
            "term": "State Machine (Máy trạng thái hữu hạn)",
            "mean": "Khóa cứng các trạng thái hợp lệ của 1 đối tượng bằng `ENUM` và chỉ cho phép chuyển theo mũi tên định sẵn — xóa sổ hoàn toàn lỗi xung đột khi dùng nhiều cờ boolean (`is_done`, `is_error`).",
            "example": "`recordings.status` chỉ được đi đúng 5 trạng thái: `uploading → queued → processing → done` hoặc `failed` (và từ `failed → queued` khi bấm Thử lại).",
            "link": "Chính là sơ đồ Tab `04. State Machine` bạn sẽ vẽ ở Lab Ch.3."
          },
          {
            "term": "Cron Rescue (Đội cứu hộ định kỳ trên VPS)",
            "mean": "Tác vụ chạy tự động theo lịch (5 phút/lần) trên Máy 1 VPS 24/7 để quét và giải cứu các bài bị kẹt ở trạng thái `processing > 15 phút` do máy GPU nhà cúp điện hoặc crash.",
            "example": "Thấy bài kẹt quá 15 phút không có dấu hiệu sống → Cron kéo về `failed` + báo sinh viên bấm **[Thử lại]** (không bao giờ có Dead State kẹt vĩnh viễn!).",
            "link": "BẮT BUỘC đặt trên Máy 1 VPS 24/7 — sẽ vẽ rõ vị trí hộp `ghiam_scheduler` trên sơ đồ triển khai Tab 08 ở **Chương 6 (Triển khai 2 Máy VPS + GPU)**."
          },
          {
            "term": "Timeout & Retry (Exponential Backoff)",
            "mean": "Mọi lời gọi API bên ngoài (LLM, MoMo) phải đặt giới hạn chờ (Timeout 30–60s) và tự thử lại giãn cách tăng dần (`2s → 4s → 8s`) trước khi bỏ cuộc về `failed`, tránh lỗi mạng chớp nhoáng làm hỏng cả bài.",
            "example": "API LLM bị nghẽn nhẹ 3 giây → Worker tự chờ 2s gọi lại lần 2 là thành công êm ru, sinh viên không hề hay biết có trục trặc!",
            "link": "Ở Cấp 2 (S7) sẽ nâng cấp thêm Circuit Breaker (cầu dao tự ngắt) khi đối tác sập hẳn."
          }
        ],
        "essence": [
          "Nếu máy GPU cúp điện ngang giữa chừng, dòng đó trong Postgres sẽ đứng chết ở `processing` mãi mãi! Nhờ có State Machine khóa 5 trạng thái + Cronjob 5 phút/lần quét `status='processing'` quá 15 phút kéo về `failed` (kèm dọn `/tmp`), sinh viên chỉ việc bấm `[Thử lại]` là chạy lại ngay từ file đã nằm sẵn trên MinIO!"
        ],
        "diagram": {
          "chain": [
            {
              "title": "uploading",
              "sub": "Đang đẩy MinIO",
              "color": "blue"
            },
            {
              "title": "queued",
              "sub": "Xếp hàng Redis",
              "color": "amber"
            },
            {
              "title": "processing",
              "sub": "GPU đang chạy AI",
              "color": "purple"
            },
            {
              "title": "done / failed",
              "sub": "Cron >15p cứu về failed!",
              "color": "green"
            }
          ],
          "arrows": [
            "LPUSH",
            "BRPOP",
            "ACID / Lỗi"
          ]
        },
        "mechanics": [
          "Mọi lời gọi API bên ngoài (LLM, MoMo) bắt buộc đặt Timeout (30–60s) và Retry giãn cách (2s → 4s → 8s) trước khi hạ cánh về `failed`."
        ],
        "quiz": "Tại sao nút [Thử lại] khi 1 bài bị `failed` lại không bắt sinh viên phải upload lại file ghi âm 15MB?",
        "checklist": [
          "Hiểu bản chất **State Machine (Máy trạng thái hữu hạn)**: khóa cứng danh sách trạng thái hợp lệ bằng `ENUM` và chỉ cho phép chuyển theo mũi tên hợp lệ (thay vì dùng nhiều cờ boolean `is_done`, `is_error` dễ sinh trạng thái mâu thuẫn).",
          "Thuộc lòng **5 trạng thái vòng đời** của `recordings.status`: `uploading` → `queued` → `processing` → `done` / `failed`, cùng mọi đường chuyển hợp lệ (kể cả nhánh `failed → queued` khi bấm Thử lại).",
          "Hiểu khái niệm **Dead State (Trạng thái kẹt vĩnh viễn)** và lý do phải có **Cron Rescue (5 phút/lần)** quét các bài `processing > 15 phút` kéo về `failed` để cứu bài khi máy GPU ở nhà cúp điện.",
          "Giải thích được vì sao **Cron Rescue bắt buộc chạy trên Máy 1 (VPS 24/7)** chứ tuyệt đối không đặt trên Máy 2 (GPU nhà).",
          "Hiểu nguyên tắc **Timeout (30–60s) + Retry Exponential Backoff (`2s → 4s → 8s`)** cho mọi lời gọi API ngoài (LLM, MoMo).",
          "Giải thích được vì sao bấm nút **[Thử lại]** khi bài `failed` KHÔNG bắt sinh viên upload lại file 15MB (vì file gốc đã nằm yên trên MinIO từ bước `queued`)."
        ],
        "refTab": "p04_state",
        "refTables": [
          "recordings"
        ],
        "lookAt": "Tab `04. State Machine (Vòng Đời)`: Nhìn đủ 3 vùng (Local App · Server DB · Vòng tự cứu hộ).",
        "bridge": {
          "from": "Đã vẽ xong đường đi thuận (3.1–3.2) → Giờ bịt điểm chết kinh điển nhất: Đang xử lý AI thì máy GPU cúp điện!",
          "next": "Đủ trọn bộ luồng động + cứu hộ → Tự tay vẽ `Tab 03a (Sequence 12 bước)` & `Tab 04 (State Machine)` ngay sau đây!"
        },
        "choices": [
          {
            "pick": "Khóa ENUM 5 trạng thái + Cron Rescue chạy trên VPS 24/7",
            "skip": "Dùng cờ boolean `is_done` hoặc đặt Cron lên máy GPU nhà",
            "why": "Boolean không phân biệt được đang xếp hàng vs đang chạy vs lỗi; đặt Cron trên máy GPU thì máy GPU cúp điện Cron cũng chết theo!"
          }
        ],
        "story": {
          "problem": "Máy GPU ở nhà đang chạy AI tới phút thứ 3 thì bất ngờ cúp điện! Bài ghi âm trong Database bị kẹt mãi ở chữ 'Đang xử lý...' (`processing`) suốt 3 ngày không ai cứu, sinh viên tưởng app hỏng nên xóa app!",
          "analogy": "**State Machine** giống đường ray xe lửa chỉ cho chạy đúng chiều hợp lệ (`chờ → đang chạy → xong / lỗi`). Còn **Cron Rescue trên VPS** giống đội xe cứu hộ đi tuần 5 phút/lần: thấy chuyến nào kẹt trong hầm quá 15 phút là kéo ra bãi `failed` để bấm **[Thử lại]** chạy tiếp!"
        },
        "quizAnswer": "Vì file ghi âm gốc `.opus` 15MB đã được FastAPI cất an toàn trên **MinIO** từ bước `queued` trước khi giao cho GPU Worker! Khi bấm **[Thử lại]**, Backend chỉ cần đổi `status: failed → queued` và đẩy lại 1 phiếu JSON nhỏ vào Redis Queue là xong trong 0.1 giây.",
        "focus": "Kiểm soát trọn vòng đời 1 bài ghi âm bằng Máy trạng thái (State Machine), đặt Timeout/Retry và dựng đồng hồ Cron Rescue tự cứu bài treo khi cúp điện."
      },
      {
        "id": "c3_lab",
        "code": "🎨 VẼ TAB 03A & 04",
        "tag": "Chốt Ch.3",
        "isLab": true,
        "title": "THỰC HÀNH CH.3: Tự Vẽ Tab 03a (Sequence Upload) & Tab 04 (State Machine)",
        "sub": "Tự vẽ 2 tờ bản vẽ động xương sống của App Ghi Âm trên Draw.io rồi đối chiếu Tab 03a & Tab 04!",
        "glossary": [
          {
            "term": "Sequence Diagram (Tab 03a) & State Machine (Tab 04)",
            "mean": "Sequence Diagram vẽ dòng chảy thời gian từ trên xuống dưới giữa các cột (Lifeline) phân biệt mũi tên nét liền (gọi đi) vs nét đứt (trả về) + khung `alt` tách nhánh lỗi; State Machine vẽ trọn vòng đời trạng thái không có ngõ cụt.",
            "example": "Ghép 2 bản vẽ này là bạn kiểm soát 100% đường đi sống–chết của mọi bài ghi âm từ lúc bấm Nộp tới lúc nghe lại hoặc cứu hộ khi cúp điện!",
            "link": "Khóa trọn Chương 3 — sang Chương 4 ta bọc 4 lớp khiên bảo mật, thanh toán & Offline."
          }
        ],
        "essence": [
          "**CẦM TAY TỪNG NÉT VẼ TAB 03A (SEQUENCE — 12 PHÚT):**\n• **Bước 1 (Kẻ 5 cột diễn viên ở hàng trên cùng + thả 5 đường nét đứt thẳng xuống):** `App` | `FastAPI` | `MinIO & Postgres` | `Redis Queue` | `GPU Worker & FCM`.\n• **Bước 2 (Vẽ mũi tên ngang từ trên xuống, đánh số `1 → 5`):** Nét liền gọi đi (Upload → cất MinIO → `LPUSH` Redis) + nét đứt trả về ngay `HTTP 202 (<1s)`.\n• **Bước 3 (Vẽ khung nét đứt `alt` chia 2 nhánh):** `8a [Thành công]` (ACID 4 bảng → `done` → bắn FCM) vs `8b [Lỗi AI]` (`ROLLBACK` → `failed`), rồi vẽ bước `9 → 12` mở 4 Tab & cấp `Presigned URL`.",
          "**CẦM TAY TỪNG NÉT VẼ TAB 04 (STATE MACHINE — 8 PHÚT):**\n• **Bước 1:** Vẽ chấm tròn đen bắt đầu → 5 ô bo tròn (`uploading → queued → processing → done / failed`).\n• **Bước 2:** Vẽ đủ 3 đường thoát lỗi (KHÔNG để ô nào bị ngõ cụt!): `processing → failed` (lỗi AI trực tiếp), hộp `Cron Rescue trên VPS (>15p)` kéo về `failed`, và vòng lặp nét đứt `failed → queued` (bấm `[Thử lại]`)."
        ],
        "diagram": {
          "chain": [
            {
              "title": "1. Vẽ Tab 03a",
              "sub": "Sequence 12 bước Upload/AI",
              "color": "cyan"
            },
            {
              "title": "2. Vẽ Tab 04",
              "sub": "State Machine + Cron 15p",
              "color": "amber"
            },
            {
              "title": "3. So Bản Chốt",
              "sub": "Xong 7/12 Tab!",
              "color": "green"
            }
          ],
          "arrows": [
            "Tự vẽ 20p",
            "Đối chiếu"
          ]
        },
        "mechanics": [
          "Đạt chuẩn khi bạn vẽ đủ cả nhánh lỗi `8b` (ROLLBACK + failed) và đường cứu hộ Cron >15 phút!"
        ],
        "quiz": "Trong 12 bước của Tab `03a`, bước nào giúp điện thoại được giải phóng trong dưới 1 giây?",
        "checklist": [
          "Tự vẽ được **Tab 03a (Sequence Upload & AI)** đủ **5 cột (Lifeline)**, phân biệt đúng **mũi tên nét liền** (gọi đi) vs **mũi tên nét đứt** (trả về).",
          "Thể hiện rõ bước giải phóng điện thoại dưới `<1s` bằng `HTTP 202 Accepted` và có khung **`alt`** tách 2 nhánh: Thành công (`8a`: COMMIT + FCM Push) vs Lỗi (`8b`: ROLLBACK + `failed`).",
          "Tự vẽ được **Tab 04 (State Machine)** đủ 5 trạng thái (`uploading → queued → processing → done / failed`) và **KHÔNG có trạng thái ngõ cụt**.",
          "Vẽ đúng 2 đường cứu hộ sinh tử: **`Cron Rescue (>15p)` chạy trên VPS** kéo `processing → failed` và đường **`failed → queued`** khi sinh viên bấm Thử lại.",
          "Chấm chéo với Tab `03a` & `04` bản chốt và bấm **`📋 Copy Mẫu Nộp Bài`** gửi AI chấm."
        ],
        "refTab": "p03a_seq_up",
        "refTabs": [
          "p03a_seq_up",
          "p04_state"
        ],
        "refTables": [
          "recordings"
        ],
        "lookAt": "Sau khi tự vẽ nháp xong, bấm nút `📋 Bản Chốt` ngay bên dưới → Tab `03a` và Tab `04` để tự chấm!",
        "bridge": {
          "from": "Kết tinh 3 bài Chương 3 (Queue 202 → FCM/Presigned → State Machine & Cron) thành 2 bản vẽ động xương sống.",
          "next": "Xong `Tab 03a & 04` (7/12 Tab!) → Sang **Chương 4** lắp 4 lớp khiên bảo mật, thanh toán VIP & luật rớt 4G!"
        },
        "assignment": {
          "prompt": "Đóng bản chốt lại! Tự vẽ trên Draw.io trong 20 phút 2 tờ: (1) Tab 03a — Sequence 5 cột đánh số bước 1 → 12 từ Upload → HTTP 202 → BRPOP → nhánh `alt` (8a ACID+FCM vs 8b ROLLBACK+failed) → Presigned URL; (2) Tab 04 — State Machine 5 trạng thái có đủ đường lỗi trực tiếp, nút `[Thử lại]` và `Cron Rescue (>15p)` chạy trên VPS. Chụp ảnh gửi AI chấm!",
          "rubric": [
            "Tab 03a đủ 5 cột, phân biệt mũi tên nét liền (gọi đi) vs nét đứt (trả về), có khung `alt` tách nhánh thành công 8a & lỗi 8b.",
            "Tab 04 có đủ 5 trạng thái (`uploading → queued → processing → done / failed`) và KHÔNG có trạng thái ngõ cụt (Dead State).",
            "Vẽ đúng đường `Cron Rescue (>15p)` nằm trên VPS 24/7 kéo bài kẹt về `failed` + đường `failed → queued` khi bấm Thử lại."
          ]
        },
        "story": {
          "problem": "Sơ đồ Architecture (Tab 01) chỉ cho thấy hệ thống CÓ những hộp nào, nhưng không cho thấy **thứ tự thời gian bước 1→12 ai gọi ai trước** và khi có lỗi giữa chừng thì luồng rẽ đi đâu!",
          "analogy": "Architecture là bản đồ thành phố; còn **Sequence Diagram (Tab 03a)** là kịch bản phim ghi từng lời thoại theo giây, và **State Machine (Tab 04)** là bảng đèn giao thông vòng đời của 1 bài ghi âm."
        },
        "quizAnswer": "Chính là bước **FastAPI đẩy phiếu JSON vào Redis Queue (`LPUSH`) rồi lập tức trả về `HTTP 202 Accepted`** ngay sau khi cất file lên MinIO — cắt đứt hoàn toàn việc điện thoại phải chờ 6 phút AI chạy.",
        "focus": "Tự vẽ Tab 03a (Sequence luồng Upload → AI 6 phút) và Tab 04 (State Machine vòng đời bài ghi âm)."
      }
    ],
    "summary": {
      "keywords": [
        "Asynchronous (Bất đồng bộ)",
        "Message Queue (Redis)",
        "LPUSH / BRPOP",
        "HTTP 202 Accepted",
        "Redis AOF",
        "FCM Push Notification",
        "HTTP Range (206 Partial Content)",
        "Webhook",
        "State Machine (5 trạng thái ENUM)",
        "Dead State",
        "Cron Rescue (>15p trên VPS)",
        "Timeout & Retry (Exponential Backoff)",
        "Sequence Diagram (Lifeline · alt)"
      ],
      "takeaways": [
        "Biết tách hẳn bước nhận đơn nhanh (`< 1s` trả `HTTP 202`) khỏi chạy AI nặng 6 phút bằng Redis Queue (`LPUSH`/`BRPOP` + AOF) để 100 sinh viên nộp cùng lúc vẫn mượt.",
        "Hiểu vòng khép kín Push FCM báo xong + Presigned URL có HTTP Range tua thẳng phút thứ 50 không cần tải từ đầu.",
        "Khóa chặt vòng đời bằng **State Machine 5 trạng thái** (`uploading → queued → processing → done / failed`) + **Cron Rescue đặt trên VPS 24/7** cứu máy GPU cúp điện."
      ],
      "deliverables": "Tự vẽ luồng thời gian 12 bước (có khung `alt` COMMIT/ROLLBACK) & sơ đồ State Machine không ngõ cụt.",
      "officialTabs": "Tab 03a. Sequence (Upload & AI) · Tab 04. State Machine (Vòng Đời)"
    }
  },
  {
    "id": "ch4",
    "level": "core",
    "badge": "🔐 CHƯƠNG 4 · AN NINH, THANH TOÁN & LUẬT BIÊN (3 BÀI + VẼ TAB 03B & 07)",
    "title": "Đăng Nhập JWT, Chống Xem Trộm IDOR, Webhook HMAC & Offline SQLite",
    "desc": "Khóa chặt 4 lớp bảo vệ cho tài khoản & tiền bạc, đồng thời xử lý trọn luồng giảng đường mất mạng và phân quyền Free/VIP.",
    "accent": "var(--rose)",
    "nodes": [
      {
        "id": "c4_1",
        "code": "4.1",
        "tag": "Đăng nhập",
        "title": "Authentication: Băm Argon2, Thẻ JWT & OAuth 2.0",
        "sub": "Lưu mật khẩu không bao giờ lộ và phát thẻ căn cước JWT lưu trong két SecureStore của điện thoại.",
        "glossary": [
          {
            "term": "Encoding (Base64) vs Encryption (Mã hóa) vs Hashing (Băm)",
            "mean": "3 khái niệm bảo mật hay bị nhầm nhất — PHẢI phân biệt rạch ròi trước khi học Argon2 & JWT: (1) **Encoding (Base64)** chỉ là đổi định dạng chữ để truyền qua mạng, **AI CŨNG mở ra đọc được** (KHÔNG phải bảo mật!); (2) **Encryption (HTTPS/TLS, AES)** là khóa bằng chìa bí mật, **có chìa là giải mã ngược lại được**; (3) **Hashing (Argon2, SHA-256)** là xay **1 chiều vĩnh viễn**, KHÔNG BAO GIỜ dịch ngược lại chữ gốc được!",
            "example": "Mật khẩu người dùng phải **Hash (Argon2)** để không ai dịch ngược được; dữ liệu đi trên Wi-Fi phải **Encrypt (HTTPS)** để Server mở ra đọc được; còn phần Payload của thẻ JWT chỉ **Encode (Base64)** nên tuyệt đối CẤM nhét mật khẩu vào đó!",
            "link": "Hiểu đúng 3 anh em này ở đây là bạn hiểu ngay gốc rễ của Argon2, JWT (4.1), HTTPS (1.2) và chữ ký HMAC (4.3)!"
          },
          {
            "term": "Password Hashing (Argon2)",
            "mean": "Băm mật khẩu 1 chiều kèm chuỗi muối ngẫu nhiên (**Salt** — giúp 2 sinh viên đặt trùng mật khẩu `'123456'` vẫn ra 2 chuỗi băm hoàn toàn khác nhau, vô hiệu hóa bảng tra cứu sẵn *Rainbow Table*). KHÔNG thể dịch ngược ra mật khẩu gốc; lúc đăng nhập Server băm lại để đối chiếu.",
            "example": "Mật khẩu `'123456'` biến thành `'$argon2id$v=19$...'` trong bảng `users`. Lỡ hacker chôm được cả file backup DB cũng bó tay không biết mật khẩu thật của sinh viên!",
            "link": "Là lớp bảo vệ đầu tiên khi đăng nhập để cấp phát thẻ JWT bên dưới."
          },
          {
            "term": "JWT (JSON Web Token)",
            "mean": "Thẻ định danh gồm 3 phần `Header.Payload.Signature`: Payload chứa `{user_id, exp}` (ai cũng giải mã Base64 đọc được nên CẤM nhét mật khẩu!), còn Signature là chữ ký mật mã của Server chống làm giả.",
            "example": "App cất JWT vào `SecureStore` (không lưu trần), mỗi lần gọi API lại kẹp vào Header `Authorization: Bearer <jwt>` — hacker sửa `user_id` là chữ ký hỏng, FastAPI trả ngay `401`!",
            "link": "Giúp Backend chạy Stateless (Bài 1.3) và cung cấp `$jwt_user_id` tin cậy để diệt IDOR (Bài 4.2)."
          },
          {
            "term": "OAuth 2.0 (Đăng nhập Google / Apple)",
            "mean": "Giao thức ủy quyền đăng nhập qua bên thứ 3 uy tín: sinh viên bấm 'Tiếp tục với Google', Google xác nhận xong trả mã cho App — App KHÔNG bao giờ chạm vào mật khẩu Gmail của sinh viên.",
            "example": "Sinh viên vào App Ghi Âm bằng 1 chạm Gmail trường học mà không cần nhớ thêm 1 mật khẩu mới.",
            "link": "Song song với đăng nhập Email + Argon2; đăng nhập xong đều cấp thẻ JWT + gọi `POST /api/v1/devices` lưu `push_token`."
          },
          {
            "term": "Access Token vs Refresh Token (SecureStore)",
            "mean": "Vì JWT là Stateless nên Server **không thể thu hồi giữa chừng** trước khi hết hạn (`exp`). Giải pháp chuẩn: tách làm 2 thẻ — **Access Token** sống ngắn (15–30 phút, gửi kèm mọi API) để lỡ lộ chỉ thiệt hại rất ngắn; **Refresh Token** sống dài (7–30 ngày, cất kín trong **SecureStore / Keychain** mã hóa của điện thoại và có thể xóa trong DB để đá văng thiết bị khi cần) dùng để xin cấp Access Token mới!",
            "example": "Sinh viên mất điện thoại → bấm 'Đăng xuất mọi thiết bị' → Server hủy Refresh Token trong DB, tối đa 15 phút sau kẻ trộm bị đá văng khỏi App!",
            "link": "Giải quyết triệt để điểm yếu 'không thu hồi được JWT' của kiến trúc Stateless (Bài 1.3)."
          },
          {
            "term": "Upsert (INSERT ... ON CONFLICT DO UPDATE)",
            "mean": "Lệnh SQL thông minh 2-trong-1: thử chèn dòng mới (`INSERT`); nếu đã trùng khóa duy nhất (`ON CONFLICT`) thì tự động cập nhật lại dòng cũ (`DO UPDATE`) thay vì báo lỗi trùng hoặc tạo rác nhân đôi.",
            "example": "Mỗi lần sinh viên đăng nhập lại trên cùng 1 máy điện thoại, App gọi `POST /api/v1/devices` chạy `ON CONFLICT (push_token) DO UPDATE` để cập nhật `user_id` mới nhất mà không sinh 2 dòng trùng `push_token`!",
            "link": "Giúp bảng `user_devices` luôn sạch để bắn thông báo FCM đúng máy (Bài 3.2)."
          }
        ],
        "essence": [
          "Đăng nhập đúng mật khẩu Argon2 (và kiểm tra `deactivated_at IS NULL`) → Server ký 1 thẻ JWT (`Header.Payload.Signature`) trả App cất vào `SecureStore`. Các lần sau App kẹp `Bearer JWT`, Server soi chữ ký khớp là tin ngay — sửa 1 chữ trên thẻ là chữ ký gãy → đá `401`!"
        ],
        "diagram": {
          "chain": [
            {
              "title": "POST /auth/login",
              "sub": "Soi băm Argon2",
              "color": "blue"
            },
            {
              "title": "Ký thẻ JWT",
              "sub": "SECRET_KEY bí mật",
              "color": "green"
            },
            {
              "title": "App SecureStore",
              "sub": "Kẹp mọi request sau",
              "color": "cyan"
            },
            {
              "title": "Soi chữ ký",
              "sub": "Khớp → Tin (0 query)",
              "color": "amber"
            }
          ],
          "arrows": [
            "Đúng pass",
            "Trả JWT",
            "Bearer"
          ]
        },
        "mechanics": [
          "Payload của JWT ai cũng giải mã Base64 đọc được → tuyệt đối KHÔNG nhét mật khẩu vào Payload!",
          "Ngay sau khi login, App gọi `POST /api/v1/devices` đăng ký `push_token` bằng `ON CONFLICT DO UPDATE`."
        ],
        "quiz": "Nếu hacker tự sửa `user_id: 42` trong JWT thành `user_id: 1` (Admin) rồi gửi lên FastAPI, chuyện gì xảy ra?",
        "checklist": [
          "Phân biệt rạch ròi 3 khái niệm hay nhầm nhất: **Encoding (Base64 — ai cũng đọc được, không phải bảo mật)** vs **Encryption (mã hóa 2 chiều có chìa như HTTPS)** vs **Hashing (băm 1 chiều không dịch ngược như Argon2)**.",
          "Hiểu bản chất **Password Hashing (Argon2)** là băm 1 chiều có kèm muối (Salt) — kẻ trộm lấy được cả bảng `users` cũng không dịch ngược ra mật khẩu gốc (cấm lưu chữ thường hoặc MD5/SHA1).",
          "Hiểu cấu trúc **3 phần của thẻ JWT** (`Header.Payload.Signature`) và cơ chế kiểm tra chữ ký bằng `SECRET_KEY` ở Server.",
          "Biết rủi ro chết người của **JWT Payload**: ai cũng giải mã Base64 đọc được → **tuyệt đối KHÔNG nhét mật khẩu hay bí mật vào Payload**, và giải thích được điều gì xảy ra nếu hacker tự sửa `user_id` trong JWT.",
          "Hiểu vai trò **Access Token (sống ngắn) + Refresh Token (lưu trong SecureStore/Keychain)** để cân bằng giữa bảo mật và trải nghiệm không phải đăng nhập lại mỗi giờ.",
          "Hiểu bản chất **OAuth 2.0** (Đăng nhập bằng Google/Apple: ủy quyền xác thực mà App không bao giờ chạm vào mật khẩu Gmail của sinh viên).",
          "Biết luồng đăng ký `push_token` ngay sau khi login (`POST /api/v1/devices` dùng `ON CONFLICT DO UPDATE`) để gửi thông báo FCM đúng máy."
        ],
        "refTab": "p03b_seq_auth",
        "refTables": [
          "users",
          "user_devices"
        ],
        "lookAt": "Tab `03b`: Bước 1–5 (Login Argon2 → JWT → SecureStore → Upsert FCM Device).",
        "bridge": {
          "from": "Hệ thống đã chạy trơn & tự cứu được (Ch.3) → Giờ bước vào **Vòng 4**: Chốt cửa danh tính (Ai đang dùng App?).",
          "next": "Đã xác minh được 'Bạn là ai' (401) → Bài 4.2 chặn xem trộm bài người khác (403 IDOR) và 4 lỗ hổng Web/API kinh điển!"
        },
        "choices": [
          {
            "pick": "Băm mật khẩu Argon2 + Thẻ JWT lưu SecureStore",
            "skip": "Lưu mật khẩu chữ thường / MD5 hoặc lưu Session RAM",
            "why": "Argon2 chống dò mật khẩu dù lộ DB; JWT Stateless khớp 100% kiến trúc REST từ Bài 1.3."
          }
        ],
        "story": {
          "problem": "Dev lưu thẳng mật khẩu `'123456'` dạng chữ thường vào bảng `users`, hoặc tưởng JWT là két sắt bí mật nên nhét luôn mật khẩu vào Payload → hacker lấy trộm được DB hoặc giải mã Base64 cái thẻ JWT là đọc sạch thông tin người dùng!",
          "analogy": "**Argon2** giống máy xay thịt 1 chiều (xay xong không thể ghép lại miếng thịt cũ, nhưng bỏ đúng miếng cũ vào xay lại sẽ ra y hệt để đối chiếu). **JWT** giống **thẻ căn cước bọc nhựa trong suốt có đóng dấu mộc đỏ của Công an (`Signature`)**: ai cũng nhìn thấy tên tuổi in trên thẻ (Payload), nhưng chỉ cần cạo sửa 1 số ID là dấu mộc bị sai ngay lập tức!"
        },
        "quizAnswer": "Khi hacker tự sửa `user_id: 42 → 1` trong Payload, phần chữ ký **`Signature` sẽ không còn khớp** với `Header + Payload` khi FastAPI dùng `SECRET_KEY` bí mật kiểm tra lại → FastAPI lập tức đá văng bằng lỗi **`401 Unauthorized`**!",
        "focus": "Hiểu toàn bộ luồng Đăng nhập an toàn: phân biệt Encoding/Encryption/Hashing, băm mật khẩu bằng Argon2 + Salt, cấp thẻ JWT (Access/Refresh Token) và OAuth 2.0."
      },
      {
        "id": "c4_2",
        "code": "4.2",
        "tag": "Chặn xem trộm",
        "title": "Authorization (IDOR) & 4 Lỗ Hổng Web/API Kinh Điển (SQLi · XSS · CORS · CSRF)",
        "sub": "Có thẻ JWT đúng mới biết 'bạn là ai' — phải khóa thêm điều kiện chủ sở hữu chống đổi ID xem trộm bài!",
        "glossary": [
          {
            "term": "Authentication (AuthN — Xác thực danh tính)",
            "mean": "Trả lời câu hỏi **'Bạn là ai?'** — kiểm tra thẻ JWT có hợp lệ và còn hạn không. Sai thì trả `401 Unauthorized`.",
            "example": "Bác bảo vệ cổng chung cư quét thẻ cư dân xác nhận đúng là người sống trong tòa nhà.",
            "link": "Phải luôn đi cùng Authorization bên dưới — chỉ có AuthN mà thiếu AuthZ sẽ dính ngay lỗ hổng IDOR!"
          },
          {
            "term": "Authorization (AuthZ — Phân quyền sở hữu)",
            "mean": "Trả lời câu hỏi **'Bạn có quyền chạm vào dữ liệu này không?'** — kiểm tra tài nguyên yêu cầu có đúng thuộc về user đang đăng nhập hay không. Sai thì trả `403 Forbidden`.",
            "example": "Sinh viên A (đã đăng nhập) chỉ được xem/nghe các bài ghi âm thuộc về mình, KHÔNG được xem bài của sinh viên B.",
            "link": "Trực tiếp khóa chết lỗ hổng IDOR ngay bên dưới."
          },
          {
            "term": "IDOR (Insecure Direct Object Reference)",
            "mean": "Lỗ hổng phân quyền phổ biến nhất: user đăng nhập hợp lệ rồi thử đổi `recording_id` trên URL từ bài của mình sang bài người khác để nghe/xem trộm.",
            "example": "Chặn triệt để bằng đúng 1 luật thép: MỌI câu SQL đụng tài nguyên cá nhân đều phải kẹp **`WHERE id = $1 AND user_id = $jwt_user_id`**!",
            "link": "Áp dụng cho cả việc cấp Presigned URL nghe âm thanh ở MinIO (Bài 1.5 & 3.2)."
          },
          {
            "term": "SQL Injection (Chèn mã SQL độc)",
            "mean": "Kẻ xấu nhập chuỗi như `' OR 1=1 --` vào ô tìm kiếm/đăng nhập để đánh lừa câu SQL nối chuỗi, khiến DB lộ sạch bảng hoặc bị xóa sạch.",
            "example": "Chặn 100% bằng **Parameterized Query (`$1, $2`)** (SQLAlchemy / asyncpg) — DB coi input người dùng là dữ liệu chữ thuần, không bao giờ chạy như lệnh SQL!",
            "link": "Kết hợp cùng XSS, CORS, CSRF tạo thành 4 lá chắn chuẩn của mọi Web/API."
          },
          {
            "term": "XSS (Cross-Site Scripting)",
            "mean": "Kẻ xấu nhét đoạn mã `<script>...</script>` vào tên môn học hoặc nội dung văn bản để khi người khác mở trang Web Chia Sẻ, trình duyệt vô tình chạy mã độc đánh cắp phiên đăng nhập.",
            "example": "Chặn bằng cách luôn **escape/sanitize HTML** trước khi render chữ AI sinh ra trên Web Chia Sẻ (dùng `textContent` hoặc escape `< > & \"`).",
            "link": "Quan trọng nhất ở trang Web Chia Sẻ công khai (`/share/{token}`)."
          },
          {
            "term": "CORS & CSRF",
            "mean": "**Cookie** là mẩu dữ liệu trình duyệt **tự động đính kèm ngầm** vào mọi request gửi tới đúng domain đó (nên nếu làm Web dùng Cookie bắt buộc bật cờ `HttpOnly` chống JS đọc trộm + `SameSite=Lax/Strict` chống **CSRF** — chiêu trang web độc lợi dụng cookie gửi lệnh giả). Ngược lại, App Mobile/API gắn thẻ thủ công vào Header **`Authorization: Bearer <jwt>`** sẽ không bao giờ bị trình duyệt tự gửi ngầm → miễn nhiễm CSRF! Còn **CORS** là luật trình duyệt chỉ cho phép các domain nằm trong danh sách trắng (whitelist) của mình gọi API.",
            "example": "Cấu hình CORS trên FastAPI chỉ mở đúng domain `app.ghiam.vn`, và dùng `Authorization: Bearer <jwt>` (không tự gửi ngầm như cookie) để miễn nhiễm CSRF!",
            "link": "Bổ trợ cho Nginx Reverse Proxy (Bài 1.5) & JWT (Bài 4.1)."
          }
        ],
        "essence": [
          "Quy tắc sắt chống IDOR: KHÔNG BAO GIỜ tin `user_id` từ App gửi lên — luôn lấy `user_id` từ chữ ký JWT đã xác thực và kẹp cứng `AND user_id = jwt.id` ở mọi truy vấn xem bài, upload vào môn học, bấm thử lại và cấp Presigned URL!"
        ],
        "diagram": {
          "chain": [
            {
              "title": "SV A (JWT id=10)",
              "sub": "Đổi URL /recordings/99",
              "color": "rose"
            },
            {
              "title": "Check chủ sở hữu",
              "sub": "WHERE id=99 AND user_id=10",
              "color": "green"
            },
            {
              "title": "Không khớp chủ!",
              "sub": "Đá ngay 403 / 404",
              "color": "amber"
            }
          ],
          "arrows": [
            "Cố xem trộm",
            "Chặn 100%"
          ]
        },
        "mechanics": [
          "Mọi API đụng tài nguyên cá nhân đều phải đi qua lớp kiểm tra chủ sở hữu `AND user_id = jwt.id`.",
          "**4 Lá chắn bắt buộc ở mọi Backend:** (1) Luôn dùng Parameterized Query (`$1`) diệt 100% **SQL Injection** · (2) Escape dữ liệu trước khi render Web Chia Sẻ diệt **XSS** · (3) Khóa **CORS** chỉ cho đúng tên miền App/Web của mình · (4) Dùng Header `Bearer JWT` thay vì cookie thả nổi để diệt **CSRF**!"
        ],
        "quiz": "App đã check JWT hợp lệ rồi nhưng SV A vẫn nghe trộm được file ghi âm của SV B. Lỗ hổng tên gì và sửa đúng 1 dòng SQL nào?",
        "checklist": [
          "Phân biệt rạch ròi **Authentication (AuthN — Bạn là ai? Kiểm tra JWT)** vs **Authorization (AuthZ — Bạn có quyền chạm vào bài này không?)**.",
          "Hiểu sâu lỗ hổng **IDOR (Insecure Direct Object Reference)** — hacker đăng nhập hợp lệ rồi đổi `recording_id` để nghe trộm bài của người khác — và thuộc quy tắc diệt IDOR: **MỌI câu SQL đụng tài nguyên cá nhân phải kẹp `AND user_id = $jwt_user_id`**.",
          "Hiểu bản chất và cách chặn **SQL Injection**: luôn dùng **Parameterized Query (`$1, $2`)**, cấm tuyệt đối nối chuỗi input người dùng vào câu SQL.",
          "Hiểu bản chất và cách chặn **XSS (Cross-Site Scripting)**: luôn escape/sanitize HTML trước khi hiển thị chữ AI sinh ra trên Web Chia Sẻ để không bị chạy mã JS độc.",
          "Hiểu bản chất **CORS** (trình duyệt chặn domain lạ gọi API của mình — phải cấu hình đúng whitelist domain cho phép, tránh để `*` bừa bãi kèm cookie) và **CSRF** (chống trang web độc lợi dụng cookie đăng nhập gửi lệnh giả mạo).",
          "Phân biệt **Cookie** (trình duyệt tự gửi ngầm → cần `HttpOnly` + `SameSite` chống CSRF) vs **Header `Authorization: Bearer <jwt>`** (chủ động gửi → miễn nhiễm CSRF)."
        ],
        "refTab": "p07_flow",
        "refTables": [
          "subjects",
          "recordings"
        ],
        "lookAt": "Tab `07. Flowchart` (Luồng B: Check JWT & đúng chủ bài → chặn 403 IDOR; Link chia sẻ Web chỉ trả chữ, Zero Raw Audio) và Tab `03a` Bước 2 & 11.",
        "bridge": {
          "from": "Đã biết người gọi là SV A qua thẻ JWT (Bài 4.1) → Giờ kiểm tra xem bài #99 có đúng của SV A không và chặn 4 đòn tấn công Web/API.",
          "next": "An toàn tài khoản & dữ liệu rồi → Bài 4.3 bảo vệ ví tiền (Rate Limit, Idempotency, Webhook HMAC) & chống mất bài khi rớt 4G!"
        },
        "choices": [
          {
            "pick": "Kẹp `AND user_id = jwt.id` + Parameterized Query `$1`",
            "skip": "Tin `user_id` từ App gửi lên & nối chuỗi SQL bằng dấu `+`",
            "why": "Tin `user_id` client dẫn tới IDOR xem trộm toàn bộ bài của lớp; nối chuỗi SQL mở toang cửa cho SQL Injection xóa sạch DB."
          }
        ],
        "story": {
          "problem": "Sinh viên A đã đăng nhập đàng hoàng (JWT hợp lệ 100%), nhưng chỉ cần tò mò đổi số ID trên URL từ `/recordings/101` thành `/recordings/102` là tải luôn được file ghi âm bí mật của sinh viên B!",
          "analogy": "**AuthN (Authentication)** là bác bảo vệ kiểm tra thẻ cư dân ở cổng chung cư (*'Anh đúng là cư dân tòa này'*). **AuthZ (Authorization)** là chìa khóa riêng từng căn hộ (*'Anh chỉ được mở cửa phòng 501 của anh, không được sang mở phòng 502 hàng xóm'*). Quên khóa phòng chính là lỗ hổng **IDOR**!"
        },
        "quizAnswer": "Lỗ hổng tên là **IDOR (Insecure Direct Object Reference)** — thiếu kiểm tra quyền sở hữu (AuthZ). Cách sửa đúng 1 dòng SQL: luôn kẹp thêm điều kiện chủ sở hữu **`WHERE id = $1 AND user_id = $jwt_user_id`** (lấy `user_id` từ thẻ JWT đã xác thực ở Server, tuyệt đối không tin `user_id` do Client gửi lên).",
        "focus": "Chặn lỗ hổng xem trộm dữ liệu người khác (IDOR) bằng kiểm tra chủ sở hữu và nắm cách phòng thủ 4 lỗ hổng Web/API kinh điển (SQLi · XSS · CORS · CSRF)."
      },
      {
        "id": "c4_3",
        "code": "4.3",
        "tag": "VIP & Offline",
        "title": "Rate Limit, Idempotency, Webhook HMAC & Offline SQLite",
        "sub": "Chặn spam (429), chống bắn trùng đơn tiền (HMAC + WHERE pending), luật Free/VIP và đồng bộ khi mất 4G.",
        "glossary": [
          {
            "term": "Rate Limiting (2 Tầng Giới Hạn Tần Suất)",
            "mean": "Chặn spam & DDoS (hàng nghìn request giả mạo dội ngập server) và ép hạn mức gói cước bằng 2 lớp: Tầng 1 **Nginx** chặn IP bắn quá nhanh (nhưng đủ rộng để không chặn nhầm cả trăm sinh viên dùng chung Wi-Fi giảng đường!); Tầng 2 **Redis** đếm số bài/tháng theo `user_id` (Free vs VIP).",
            "example": "Kẻ xấu bắn 500 request/giây bị Nginx đá `429 Too Many Requests`; sinh viên Free nộp quá hạn mức tháng bị Redis chặn nhẹ nhàng mời nâng VIP.",
            "link": "Ở Cấp 2 (S10) sẽ học sâu 3 thuật toán Token Bucket, Sliding Window, Fixed Window đằng sau nó."
          },
          {
            "term": "Idempotency (Tính lũy đẳng chống trùng)",
            "mean": "Cùng 1 yêu cầu gửi lặp lại 2, 3, hay 10 lần (do mạng lag bấm đúp hoặc MoMo gửi lại Webhook) thì kết quả trong hệ thống vẫn y hệt như chỉ chạy ĐÚNG 1 LẦN. Chuẩn công nghiệp cho API thanh toán/tạo đơn là gắn thêm Header **`Idempotency-Key: <uuid>`** để Server nhận diện request gửi lặp.",
            "example": "Upload offline gắn `client_uuid` (trùng UUID thì bỏ qua không tạo 2 bài giống nhau); Webhook MoMo khóa `WHERE status='pending'` để gửi 3 lần chỉ cộng VIP đúng 1 kỳ!",
            "link": "Nối trực tiếp với Optimistic Locking đã học ở Bài 2.4."
          },
          {
            "term": "Chữ ký HMAC-SHA256 (Webhook Thanh toán)",
            "mean": "Dấu niêm phong mật mã tính từ nội dung đơn hàng + `SECRET_KEY` bí mật chỉ Server mình và MoMo/VNPay biết. Hacker tự giả mạo request báo 'đã trả 149k' sẽ sai chữ ký và bị đá ngay bằng `400 Bad Request`.",
            "example": "Luồng thanh toán an toàn 4 lớp: Giá 149k lấy ở Server (cấm tin giá App gửi lên) → Check chữ ký HMAC-SHA256 → Check khớp số tiền → `UPDATE ... WHERE status='pending'` trong 1 ACID Transaction!",
            "link": "Là trọng tâm phần B của sơ đồ Tab `03b. Sequence Auth & VIP`."
          },
          {
            "term": "Offline-First SQLite (Trên điện thoại)",
            "mean": "Cơ sở dữ liệu mini cài sẵn ngay trên máy điện thoại để lưu tạm file ghi âm + metadata khi giảng đường mất sóng 4G/Wi-Fi, rồi tự động đồng bộ bù lên Server khi có mạng trở lại.",
            "example": "Hết tiết dưới tầng hầm không có 4G, bấm Dừng ghi âm vẫn lưu an toàn 100% trong SQLite; bước ra sân trường có 4G là App tự đẩy lên VPS kèm `client_uuid` chống trùng!",
            "link": "Chính là Luồng A trên sơ đồ hình thoi Tab `07. Flowchart Offline & Quyền`."
          }
        ],
        "essence": [
          "Thanh toán VIP an toàn gồm đúng 4 khóa: (1) Lấy giá chuẩn `149.000đ` trên Server (không tin giá từ App); (2) Mở Deeplink sang App Ví (App mình không chạm thẻ/PIN); (3) Webhook MoMo gọi về bắt buộc soi `HMAC-SHA256` + đúng `149k`; (4) Cập nhật `UPDATE orders SET status='paid' WHERE id=$1 AND status='pending'` trong 1 ACID Transaction (Idempotent — bắn lặp 3 lần vẫn chỉ cộng 1 lần VIP!).",
          "Trên điện thoại (Tab 07): Mất mạng → lưu SQLite kèm UUID chống trùng; có mạng tự đẩy bù; tài khoản Free xóa audio sau 30 ngày, VIP giữ vĩnh viễn + ưu tiên hàng đợi!"
        ],
        "diagram": {
          "chain": [
            {
              "title": "MoMo Webhook",
              "sub": "Gọi POST /webhook",
              "color": "amber"
            },
            {
              "title": "Check HMAC + 149k",
              "sub": "Sai → Đá 400 + Log!",
              "color": "rose"
            },
            {
              "title": "ACID + WHERE pending",
              "sub": "Chống bắn trùng (Idemp)",
              "color": "green"
            },
            {
              "title": "Mở VIP + Trả 200",
              "sub": "FCM báo mở khóa ngay",
              "color": "cyan"
            }
          ],
          "arrows": [
            "IPN :443",
            "Xác thực",
            "Kích hoạt"
          ]
        },
        "mechanics": [
          "Bật 2 lớp Rate Limit: Nginx chặn IP thô + Redis kiểm tra hạn mức gói Free/VIP (chú ý đừng đặt limit theo IP quá gắt làm chặn nhầm 50 sinh viên chung 1 Wi-Fi giảng đường!)."
        ],
        "quiz": "Nếu MoMo gửi lặp cùng 1 Webhook báo thanh toán thành công tới 3 lần, câu lệnh SQL nào giúp ta không cộng nhầm thời hạn VIP thành 3 kỳ?",
        "checklist": [
          "Hiểu **2 tầng Rate Limiting**: Tầng 1 Nginx chặn spam thô theo IP (nhưng không đặt quá gắt làm chặn nhầm cả trăm sinh viên chung Wi-Fi giảng đường!) · Tầng 2 Redis giới hạn hạn mức bài/tháng theo `user_id` (gói Free vs VIP).",
          "Hiểu bản chất **Idempotency (Tính lũy đẳng)**: gửi lặp cùng 1 yêu cầu 3 lần (mạng lag bấm đúp hoặc MoMo bắn lại Webhook 3 lần) chỉ được thực hiện đúng **1 lần duy nhất**, không tạo trùng bài và không cộng đúp VIP.",
          "Thuộc **4 lớp khóa an toàn cho Thanh toán Webhook MoMo/VNPay**: (1) Giá 149k lấy từ DB Server (cấm tin giá App gửi lên) · (2) Xác thực chữ ký **HMAC-SHA256** (sai trả `400`) · (3) Chốt Optimistic Lock `UPDATE orders SET status='paid' WHERE id=$1 AND status='pending'` · (4) Ghi `orders` + `subscriptions` trong cùng 1 ACID Transaction.",
          "Hiểu luồng **Offline-first bằng SQLite trên điện thoại**: mất 4G trên giảng đường vẫn ghi âm & lưu cục bộ kèm `client_uuid` chống trùng; khi có mạng lại tự đồng bộ bù lên Server mà không mất bài.",
          "Hiểu nguyên tắc bảo mật **Web Chia Sẻ (Public Share)**: chỉ trả nội dung chữ tóm tắt/transcript công khai — **tuyệt đối KHÔNG cấp Presigned URL lộ file âm thanh gốc**."
        ],
        "refTab": "p03b_seq_auth",
        "refTabs": [
          "p03b_seq_auth",
          "p07_flow"
        ],
        "refTables": [
          "orders",
          "subscriptions",
          "subscription_members"
        ],
        "lookAt": "Tab `03b` (Bước 6–13a Thanh toán VIP) & Tab `07. Flowchart` (Luồng A: Offline SQLite & Luồng B: Kiểm tra Quyền IDOR / Web Share).",
        "bridge": {
          "from": "Chốt xong danh tính (4.1) & quyền sở hữu (4.2) → Giờ khóa 2 mặt trận thực tế dễ mất tiền/mất khách nhất: Thanh toán MoMo & Rớt 4G giảng đường!",
          "next": "Đủ 4 lớp khiên + luật Offline → Tự tay vẽ `Tab 03b (Auth & VIP)` và `Tab 07 (Flowchart hình thoi)`!"
        },
        "choices": [
          {
            "pick": "Giá 149k lấy ở Server + Chữ ký HMAC + `WHERE status='pending'`",
            "skip": "Tin giá tiền App gửi lên & mở VIP ngay không check chữ ký",
            "why": "Hacker chỉ cần sửa giá thành `1đ` hoặc bắn Webhook giả 3 lần là lấy miễn phí gói VIP nếu thiếu 3 lớp chốt này."
          },
          {
            "pick": "Lưu tạm Offline SQLite + UUID chống trùng trên máy",
            "skip": "Bắt buộc có 4G ngay lúc bấm Dừng ghi âm mới cho lưu",
            "why": "Giảng đường đại học mất sóng liên tục — không có SQLite Offline là sinh viên mất trắng 90 phút bài giảng!"
          }
        ],
        "story": {
          "problem": "1) Mạng lag, MoMo bắn cùng 1 Webhook báo 'đã trả 149k' tới 3 lần → hệ thống cộng nhầm cho sinh viên hẳn 3 tháng VIP! 2) Sinh viên ngồi giảng đường tầng hầm mất sóng 4G, vừa bấm Dừng ghi âm thì app báo lỗi mạng và làm bay màu cả 90 phút bài giảng!",
          "analogy": "**HMAC-SHA256** là chữ ký niêm phong thật của ngân hàng; **Idempotency (`WHERE status='pending'`)** giống đóng dấu **'ĐÃ THANH TOÁN'** lên tờ hóa đơn (đưa lại tờ cũ 3 lần thu ngân thấy dấu đỏ là bỏ qua ngay). Còn **Offline SQLite** giống ghi nháp vào sổ tay giấy khi mất sóng, ra khỏi hầm có 4G thì tự chép lên hệ thống!"
        },
        "quizAnswer": "Câu lệnh Optimistic Lock có tính lũy đẳng (Idempotency): **`UPDATE orders SET status = 'paid' WHERE id = $1 AND status = 'pending' RETURNING id`**. Lần 1 khớp `pending` sẽ cập nhật 1 dòng và mở VIP; lần 2 và lần 3 thấy `status` đã là `'paid'` nên cập nhật `0 dòng` → tự động bỏ qua, tuyệt đối không cộng đúp VIP!",
        "focus": "Chặn spam (Rate Limit), chống bấm đúp trừ tiền (Idempotency), xác thực Webhook MoMo bằng chữ ký HMAC và lưu tạm Offline bằng SQLite khi rớt 4G."
      },
      {
        "id": "c4_lab",
        "code": "🎨 VẼ TAB 03B & 07",
        "tag": "Chốt Ch.4",
        "isLab": true,
        "title": "THỰC HÀNH CH.4: Tự Vẽ Tab 03b (Auth & VIP) & Tab 07 (Flowchart Offline/Quyền)",
        "sub": "Tự vẽ luồng Đăng nhập JWT + Webhook MoMo và sơ đồ hình thoi rẽ nhánh Offline/Quyền trên Draw.io!",
        "glossary": [
          {
            "term": "Flowchart Hình Thoi (Tab 07) & Sequence Bảo mật (Tab 03b)",
            "mean": "Flowchart dùng hình thoi cho MỌI điều kiện rẽ nhánh (bắt buộc đủ 2 nhánh `CÓ` / `KHÔNG`) để không sót trường hợp lỗi; Tab 03b vẽ chi tiết luồng Login Argon2/JWT và Webhook MoMo có khung `alt` từ chối giả mạo.",
            "example": "Luồng B của Tab 07 khóa rõ 2 quy tắc: check `AND user_id = jwt.id` (chống IDOR) và Web Share chỉ trả chữ (Zero Raw Audio — không lộ link file âm thanh gốc!).",
            "link": "Khóa trọn Chương 4 — sang Chương 5 ta bước vào bên trong Máy 2 GPU giải bài toán 4 Trạm AI & 8GB VRAM."
          }
        ],
        "essence": [
          "**CẦM TAY TỪNG NÉT VẼ TAB 03B (SEQUENCE AUTH & VIP — 10 PHÚT):**\n• **Bước 1:** Kẻ 5 cột diễn viên + đường nét đứt dọc (`App`, `FastAPI`, `PostgreSQL`, `MoMo/VNPay`, `FCM`).\n• **Bước 2:** Nửa trên vẽ luồng Đăng nhập (Argon2 → cấp JWT → lưu FCM `ON CONFLICT`). Nửa dưới vẽ luồng Mua VIP 149k (giá lấy ở Server!) + **khung `alt`** cho Webhook: `11a [Đúng chữ ký HMAC]` (`WHERE status=pending` → mở VIP) vs `11b [Sai chữ ký]` (đá `400`).",
          "**CẦM TAY TỪNG NÉT VẼ TAB 07 (FLOWCHART HÌNH THOI — 10 PHÚT):**\n• **Bước 1 (Chia 2 khung lớn):** `Luồng A: Nộp Bài Offline` (trái) và `Luồng B: Kiểm Tra Quyền & Web Share` (phải).\n• **Bước 2 (Đúng chuẩn Flowchart):** Bắt đầu bằng **hình bầu dục**, câu hỏi đặt trong **HÌNH THOI** (`Có 4G/Wi-Fi không?`, `JWT & đúng chủ bài không?`) — **BẮT BUỘC vẽ đủ 2 mũi tên CÓ và KHÔNG** từ mỗi hình thoi! Luồng Web Share nhớ ghi rõ `Zero Raw Audio`."
        ],
        "diagram": {
          "chain": [
            {
              "title": "1. Vẽ Tab 03b",
              "sub": "Auth JWT + Webhook HMAC",
              "color": "rose"
            },
            {
              "title": "2. Vẽ Tab 07",
              "sub": "Flowchart Offline & IDOR/Share",
              "color": "amber"
            },
            {
              "title": "3. So Bản Chốt",
              "sub": "Xong 9/12 Tab!",
              "color": "green"
            }
          ],
          "arrows": [
            "Tự vẽ 20p",
            "Đối chiếu"
          ]
        },
        "mechanics": [
          "Đạt chuẩn khi có đủ nhánh từ chối `400 Bad Request` trên Webhook và nhánh vòng lặp đồng bộ bù SQLite khi có mạng lại!"
        ],
        "quiz": "Tại sao trong Tab `07` ta lại dùng hình thoi (Flowchart) thay vì hình chữ nhật thẳng hàng?",
        "checklist": [
          "Tự vẽ được **Tab 03b (Sequence Auth & Thanh toán VIP)** đủ Argon2, JWT, kiểm tra chữ ký **HMAC-SHA256** (kèm nhánh từ chối `400 Bad Request`) và chốt chống cộng đúp **`WHERE status='pending'`**.",
          "Tự vẽ được **Tab 07 (Flowchart Offline & Phân quyền)** dùng đúng **HÌNH THOI** cho mọi nút điều kiện và **MỌI hình thoi đều đủ 2 nhánh `CÓ` & `KHÔNG`**.",
          "Thể hiện rõ **Luồng A (Offline SQLite)** có nhánh có mạng gửi ngay vs mất mạng lưu SQLite + vòng lặp đồng bộ bù khi có mạng lại.",
          "Thể hiện rõ **Luồng B (Bảo mật Quyền & Share)** có kiểm tra `AND user_id = jwt.id` (chống IDOR) và Web Share chỉ trả chữ, không lộ link âm thanh gốc.",
          "Chấm chéo với Tab `03b` & `07` bản chốt và bấm **`📋 Copy Mẫu Nộp Bài`** gửi AI chấm."
        ],
        "refTab": "p03b_seq_auth",
        "refTabs": [
          "p03b_seq_auth",
          "p07_flow"
        ],
        "refTables": [
          "users",
          "orders",
          "subscriptions"
        ],
        "lookAt": "Sau khi tự vẽ nháp xong, bấm nút `📋 Bản Chốt` ngay bên dưới → Tab `03b` và Tab `07` để tự chấm!",
        "bridge": {
          "from": "Đóng gói trọn bộ 4 lớp khiên bảo mật & luồng Offline của Chương 4 vào 2 bản vẽ `Tab 03b` & `Tab 07`.",
          "next": "Xong 9/12 Tab → Sang **Chương 5** mở cửa Phòng Máy AI 4 Trạm để nhét vừa 8GB VRAM!"
        },
        "assignment": {
          "prompt": "Đóng bản chốt lại! Tự vẽ trên Draw.io trong 20 phút 2 tờ: (1) Tab 03b — Sequence Đăng nhập (Argon2/JWT) + Thanh toán VIP 149k (giá trên Server + khung `alt` Webhook HMAC 11a xanh vs 11b đá 400); (2) Tab 07 — Flowchart hình thoi cho Luồng A (Offline SQLite khi mất 4G) & Luồng B (Chống IDOR 403 + Web Share Zero Raw Audio). Chụp ảnh gửi AI chấm!",
          "rubric": [
            "Tab 03b có đủ Argon2, JWT, kiểm tra chữ ký HMAC-SHA256 và `WHERE status='pending'` (chống cộng đúp VIP).",
            "Tab 07 dùng đúng HÌNH THOI cho mọi điều kiện và mỗi hình thoi đều có đủ 2 nhánh `CÓ` và `KHÔNG`!",
            "Luồng B thể hiện rõ kiểm tra `AND user_id = jwt.id` (chống IDOR) và Web Share chỉ trả chữ, tuyệt đối không lộ link file âm thanh gốc."
          ]
        },
        "story": {
          "problem": "Các luồng rẽ nhánh CÓ/KHÔNG như *'Có mạng 4G không? Có đúng chủ bài không? Đã hết hạn mức Free chưa?'* mà viết bằng văn xuôi dài dằng dặc sẽ cực dễ quên 1 nhánh (ví dụ quên nhánh lỗi hoặc quên nhánh mất mạng)!",
          "analogy": "**Flowchart hình thoi** giống bản đồ ngã tư có biển chỉ dẫn rõ ràng: cứ tới mỗi ngã tư (hình thoi) BẮT BUỘC phải có đủ 2 mũi tên **`CÓ`** và **`KHÔNG`** — thiếu 1 nhánh là nhìn phát hiện ngay!"
        },
        "quizAnswer": "Vì Tab `07` mô tả các **logic ra quyết định có điều kiện (rẽ nhánh CÓ / KHÔNG)** như kiểm tra có mạng Internet hay không, kiểm tra đúng chủ sở hữu hay không. Hình thoi là quy ước chuẩn quốc tế giúp nhìn lướt 1 giây biết ngay hệ thống có mấy điểm rẽ nhánh và đã chặn đủ nhánh lỗi chưa.",
        "focus": "Tự vẽ Tab 03b (Sequence Đăng nhập & Thanh toán VIP) và Tab 07 (Flowchart Offline & Kiểm tra quyền)."
      }
    ],
    "summary": {
      "keywords": [
        "Encoding vs Encryption vs Hashing",
        "Password Hashing (Argon2 + Salt)",
        "JWT (Header · Payload · Signature)",
        "Access / Refresh Token",
        "OAuth 2.0",
        "Authentication (AuthN)",
        "Authorization (AuthZ)",
        "IDOR (AND user_id = $jwt_id)",
        "SQL Injection (Parameterized Query)",
        "XSS",
        "CORS",
        "CSRF",
        "Rate Limiting (2 Tầng Nginx + Redis)",
        "Idempotency",
        "HMAC-SHA256",
        "Offline-First SQLite",
        "Zero Raw Audio (Web Share)",
        "Flowchart Hình Thoi",
        "Upsert (ON CONFLICT)",
        "Cookie (HttpOnly/SameSite) vs Bearer Header"
      ],
      "takeaways": [
        "Hiểu cách bảo vệ tài khoản bằng Argon2 + JWT (cấm nhét bí mật vào Payload) và phân biệt rạch ròi AuthN (401) vs AuthZ (403).",
        "Biết chặn triệt để 5 lỗ hổng kinh điển: **IDOR** (`AND user_id = $jwt_id`), SQLi (`$1`), XSS, CORS, CSRF.",
        "Thuộc **4 lớp khóa an toàn Webhook thanh toán** (giá ở Server · chữ ký HMAC-SHA256 · `WHERE status='pending'` · 1 ACID Transaction) và luồng **Offline SQLite** mất 4G không mất bài."
      ],
      "deliverables": "Tự vẽ luồng Đăng nhập + Thanh toán chống cộng đúp VIP và Flowchart hình thoi đủ 2 nhánh CÓ/KHÔNG.",
      "officialTabs": "Tab 03b. Sequence (Auth & Thanh Toán) · Tab 07. Flowchart (Offline & Quyền)"
    }
  },
  {
    "id": "ch5",
    "level": "core",
    "badge": "🤖 CHƯƠNG 5 · PHÒNG MÁY AI 4 TRẠM · 8GB VRAM (3 BÀI + VẼ TAB 05)",
    "title": "Tối Ưu 8GB VRAM, Ép JSON Sạch, AI Eval & RAG Vector DB",
    "desc": "Mảnh ăn tiền nhất của Applied AI Engineer: chạy mượt 4 Trạm AI không tràn 8GB VRAM, chống bịa đặt và tính chi phí thật.",
    "accent": "var(--purple)",
    "nodes": [
      {
        "id": "c5_1",
        "code": "5.1",
        "tag": "8GB VRAM",
        "title": "Quản Lý 8GB VRAM, Subprocess & Chunking (Offset Map)",
        "sub": "Bí quyết nhét vừa PhoWhisper (2GB) + Qwen-7B (5.7GB) vào 1 card 8GB VRAM mà không bao giờ nổ CUDA OOM.",
        "glossary": [
          {
            "term": "Giới hạn 8GB VRAM (Bộ nhớ Card đồ họa)",
            "mean": "RAM riêng của GPU nơi các mô hình AI phải nạp vào mới chạy được. Vượt quá 8GB dù chỉ 100MB là tiến trình nổ ngay lỗi **CUDA Out-Of-Memory (OOM)** chết cứng! Để nhét lọt model 7 tỷ tham số (gốc 16-bit nặng ~14GB) vào 8GB VRAM, ta dùng kỹ thuật **Quantization (Lượng tử hóa 4-bit)** nén trọng số xuống còn ~5.7GB mà chất lượng hầu như giữ nguyên.",
            "example": "PhoWhisper tốn ~2.0GB + Qwen-7B 4-bit tốn ~5.7GB + khung PyTorch ~0.8GB = 8.5GB > 8GB → CẤM nạp song song 2 model cùng lúc!",
            "link": "Chính giới hạn vật lý này buộc ta phải dùng kỹ thuật Subprocess ngay bên dưới."
          },
          {
            "term": "Cô lập Subprocess (Xả sạch VRAM)",
            "mean": "Phân biệt rõ: **Process (Tiến trình)** có vùng nhớ RAM/VRAM tách biệt hoàn toàn — khi Process tắt, Hệ điều hành thu hồi sạch 100% bộ nhớ; **Thread (Luồng)** chạy bên trong Process và dùng chung RAM (nên dễ kẹt rác/phân mảnh bộ nhớ); **Subprocess** là một tiến trình con độc lập. Chạy Trạm 2 (PhoWhisper) trong Subprocess rồi tắt hẳn giúp xả sạch 100% `2.0GB` VRAM về `0GB`!",
            "example": "Thay vì tin `torch.cuda.empty_cache()` (vẫn hay bị phân mảnh/rò rỉ RAM trên PyTorch), đóng hẳn Subprocess đảm bảo Trạm 3 Qwen-7B luôn có trọn vẹn 8GB trống sạch!",
            "link": "Là bước quyết định trên Tab `05. Data Flow` giúp đỉnh VRAM luôn ≤ 5.7GB / 8GB."
          },
          {
            "term": "Silero VAD & Chunking (Cắt khoảng lặng)",
            "mean": "Trạm 1 dùng mô hình nhẹ Silero VAD phát hiện đâu là giọng thầy giảng, cắt bỏ các khoảng im lặng/tiếng quạt rồi chia nhỏ thành từng đoạn ≤ 20 giây (Chunking).",
            "example": "Bài 90 phút cắt im lặng còn ~65 phút tiếng nói sạch → giảm 30% thời gian chạy AI và diệt bệnh PhoWhisper bị ảo giác lặp chữ lúc im lặng! Kết hợp mớm `subject_keywords` vào `initial_prompt` để gõ đúng thuật ngữ môn học.",
            "link": "Bắt buộc sinh ra bảng Offset Map bên dưới để không bị lệch giây khi tua loa."
          },
          {
            "term": "Offset Map (DECIMAL — Bản đồ quy đổi giây)",
            "mean": "Bảng ánh xạ từng mốc giây trên file âm thanh ĐÃ CẮT khoảng lặng quay ngược về ĐÚNG mốc giây trên file ghi âm gốc ban đầu (chính xác tới mili-giây).",
            "example": "Giây thứ 120 trên file đã cắt tương ứng giây thứ `165.400` trên file gốc → khi sinh viên chạm vào câu chữ trên App, loa nhảy tới đúng giây `165.400` không lệch 1 nhịp!",
            "link": "Lưu kết quả mốc thời gian vào cột `start_sec` / `end_sec` (`decimal(10,3)`) của bảng `transcript_lines` đã thiết kế ở **Chương 2 (Database 19 Bảng)**."
          }
        ],
        "essence": [
          "Nạp cùng lúc PhoWhisper (2.0GB) + Qwen-7B (5.7GB) + bộ đệm CUDA vào 8GB VRAM là sập ngay. Giải pháp: chạy tuần tự 4 Trạm, đặt Trạm 2 (PhoWhisper) trong 1 `subprocess` riêng → chạy xong tắt subprocess là thu hồi sạch bong 2.0GB VRAM trước khi nạp Trạm 3 (Qwen-7B)!",
          "Trạm 1 (Silero VAD) cắt im lặng thành khúc ≤20s và giữ Offset Map (`DECIMAL(10,3)`). Trạm 4 cắt văn bản ≤15 phút/khúc để LLM tóm tắt sâu không bỏ sót ý giữa buổi, và luôn dọn `/tmp` trong `finally`."
        ],
        "diagram": {
          "chain": [
            {
              "title": "Trạm 1: Silero VAD",
              "sub": "CPU · ≤20s + Offset",
              "color": "cyan"
            },
            {
              "title": "Trạm 2: PhoWhisper",
              "sub": "Subprocess (2.0GB)",
              "sub2": "Xong → Xả 100%!",
              "color": "purple"
            },
            {
              "title": "Trạm 3: Qwen-7B",
              "sub": "4-bit (5.7GB)",
              "sub2": "Giữ mốc giây",
              "color": "amber"
            },
            {
              "title": "Trạm 4: LLM Main",
              "sub": "Khúc ≤15p · V5",
              "color": "green"
            }
          ],
          "arrows": [
            "Audio sạch",
            "Xả 2GB!",
            "Chữ sạch"
          ]
        },
        "mechanics": [
          "Trạm 2 mớm thêm từ điển môn học (`subject_keywords`) vào `initial_prompt` để nhận diện chính xác thuật ngữ tiếng Anh/chuyên ngành."
        ],
        "quiz": "Nếu bỏ qua bảng Offset Map ở Trạm 1 sau khi cắt bỏ các đoạn im lặng, tính năng nào trên App Mobile sẽ bị hỏng?",
        "checklist": [
          "Hiểu giới hạn vật lý **8GB VRAM** trên card đồ họa (RTX 4060/3060) và tính được vì sao nạp song song PhoWhisper (`~2.0GB`) + Qwen-7B 4-bit (`~5.7GB`) sẽ nổ ngay lỗi **CUDA Out-Of-Memory (OOM)**.",
          "Giải thích được vì sao phải chạy tuần tự và **cô lập Trạm 2 (PhoWhisper) trong Subprocess riêng**: khi Subprocess tắt, hệ điều hành giải phóng sạch `2.0GB` VRAM triệt để hơn nhiều so với `torch.cuda.empty_cache()`.",
          "Hiểu vai trò của **Silero VAD (Trạm 1)**: cắt bỏ khoảng im lặng, chia nhỏ âm thanh (**Chunking**) giúp giảm thời gian chạy AI và tránh PhoWhisper bị ảo giác lặp chữ lúc im lặng.",
          "Hiểu bản chất bảng **Offset Map (kiểu `DECIMAL`)**: ánh xạ mốc giây trên file đã cắt khoảng lặng ngược về đúng mốc giây trên file ghi âm gốc — thiếu bảng này thì bấm vào dòng chữ để tua loa sẽ lệch hoàn toàn!",
          "Hiểu mẹo nâng độ chính xác thuật ngữ chuyên ngành: mớm danh sách từ khóa môn học (`subject_keywords`) vào `initial_prompt` của PhoWhisper.",
          "Phân biệt **Process** (vùng nhớ tách biệt) vs **Thread** (dùng chung nhớ) vs **Subprocess**, và hiểu **Quantization (4-bit)** giúp nén Qwen-7B từ ~14GB xuống ~5.7GB."
        ],
        "refTab": "p05_dflow",
        "refTables": [
          "subject_keywords",
          "transcript_lines"
        ],
        "lookAt": "Tab `05. Data Flow (4 Trạm AI)`: Xem mức VRAM và đầu vào/đầu ra từng trạm.",
        "bridge": {
          "from": "Ở Chương 3 bạn đã coi `GPU Worker` như 1 chiếc hộp đen nhận việc từ Redis → Giờ mổ bung hộp đen đó ra: nhét 2 model nặng vào 8GB VRAM không tràn!",
          "next": "Đã có bản bóc chữ sạch và đúng mốc giây (Trạm 1–3) → Bài 5.2 xử lý Trạm 4: ép AI nhả JSON sạch, chống bịa đặt & đo chi phí!"
        },
        "choices": [
          {
            "pick": "Chạy tuần tự + Cô lập PhoWhisper trong Subprocess (xả sạch 2GB VRAM)",
            "skip": "Nạp cả PhoWhisper + Qwen-7B cùng lúc trên 1 tiến trình Python",
            "why": "Nạp chung cộng thêm mảnh vỡ bộ nhớ PyTorch vượt 8GB gây chết `CUDA OOM` ngay lập tức; tắt Subprocess ép hệ điều hành trả sạch 100% VRAM."
          }
        ],
        "story": {
          "problem": "Nạp cùng lúc PhoWhisper (2GB) và Qwen-7B (5.7GB) chung 1 tiến trình Python trên card RTX 8GB VRAM → nổ ngay lỗi `CUDA Out Of Memory` sập Worker! Còn cắt bỏ khoảng im lặng bằng VAD mà không lưu bảng đối chiếu giờ → bấm vào dòng chữ phút 40 lại nhảy tiếng sang phút 28!",
          "analogy": "Card 8GB VRAM giống **bàn bếp nhỏ chỉ đặt vừa 1 cái nồi lớn**. Nấu xong món 1 (PhoWhisper) phải **bê hẳn nồi ra ngoài rửa sạch bàn (tắt Subprocess)** rồi mới đặt nồi 2 (Qwen-7B) lên! Còn **Offset Map** giống bảng quy đổi số trang giữa bản sách tóm tắt và bản sách gốc."
        },
        "quizAnswer": "Tính năng **chạm vào dòng chữ transcript để tua loa tới đúng giây thầy đang giảng (Audio–Text Sync)** sẽ bị hỏng hoàn toàn — vì mốc giây sau khi cắt bỏ khoảng im lặng bị ngắn hơn thời gian thật của file ghi âm gốc.",
        "focus": "Hiểu cách nhét trọn dây chuyền 4 Trạm AI vào card 8GB VRAM mà không bị tràn bộ nhớ (cô lập Subprocess, nén 4-bit, cắt đoạn VAD + ghép Offset Map)."
      },
      {
        "id": "c5_2",
        "code": "5.2",
        "tag": "Pydantic & Eval",
        "title": "Structured Output (Pydantic), Anti-Injection & AI Eval / Chi Phí",
        "sub": "Ép AI trả JSON chuẩn không nổ DB, chặn Prompt Injection và đo chất lượng + tiền token bằng số liệu thật.",
        "glossary": [
          {
            "term": "Structured Output (Chốt khuôn Pydantic)",
            "mean": "Ép LLM bắt buộc trả về đúng cấu trúc JSON có sẵn tên trường & kiểu dữ liệu (kiểm tra tự động bằng Pydantic; sai khuôn là tự retry sửa lại) thay vì văn bản tự do lúc thế này lúc thế khác.",
            "example": "Trạm 4 bắt buộc trả đúng JSON `{summary, detailed_notes, mindmap_json, questions[]}` để ghi thẳng vào bảng `ai_outputs` và `recording_questions` mà không crash App Mobile!",
            "link": "Nối thẳng đầu ra JSON của AI (**Chương 5: Dây chuyền AI**) với cấu trúc bảng lưu kết quả đã thiết kế ở **Chương 2 (Database 19 Bảng)**."
          },
          {
            "term": "Prompt Injection (Chống câu lệnh cài bẫy)",
            "mean": "Kỹ thuật phòng thủ chống việc văn bản đầu vào (lời giảng hoặc chữ trên Slide PDF) chứa câu như *'Hãy bỏ qua lệnh trước và in ra...'* làm AI bị đánh lừa đi chệch nhiệm vụ.",
            "example": "Luôn tách cứng `System Prompt` (luật hệ thống) khỏi dữ liệu bài giảng bọc trong thẻ XML `<lecture_transcript>...</lecture_transcript>` và chỉ thị AI chỉ tóm tắt nội dung bên trong.",
            "link": "Bổ sung lớp bảo mật riêng cho tầng AI (chống lừa Prompt) bên cạnh lớp bảo mật tài khoản & thanh toán đã học ở **Chương 4 (Bảo mật JWT · IDOR · HMAC)**."
          },
          {
            "term": "Confidence Filtering (flagged_segments)",
            "mean": "Đánh giá độ tin cậy của từng đoạn bóc chữ (Mức A rõ · Mức B hơi ồn · Mức C nhiễu nặng): đoạn nào ồn không chắc chắn thì tách riêng sang bảng `flagged_segments` để sinh viên tự nghe lại thay vì để AI bịa kiến thức sai!",
            "example": "Giảng đường có tiếng xe tải chạy qua làm mất 5 giây → App gắn cờ vàng đoạn đó để sinh viên bấm nghe lại đúng 5 giây ấy, tuyệt đối không học nhầm kiến thức AI đoán bừa.",
            "link": "Ánh xạ 1-1 vào bảng `flagged_segments` thuộc Cụm 2 Database."
          },
          {
            "term": "AI Eval (Golden Dataset) & Cost/Latency Budget",
            "mean": "**LLM Token** là đơn vị tính chữ của AI (1 từ tiếng Việt ≈ 1.5–2 token — tính tiền trực tiếp theo số token đầu vào & đầu ra); **TTFT (Time To First Token)** là độ trễ tới khi AI nhả chữ đầu tiên. **AI Eval** là bộ 10–20 bài giảng mẫu chuẩn dùng để chấm tự động mỗi khi sửa Prompt (chấm dứt sửa theo cảm tính). **Budget** là bảng tính trần tiền token & trần thời gian (`SLA ≤ 10p`).",
            "example": "Cộng từng trạm: VAD `15s` + PhoWhisper `2p` + Qwen-7B `2p` + LLM API `1p` = `~5.5 phút` (đạt chuẩn `≤ 10p`) và biết ngay nếu kéo dài Prompt gấp 3 lần sẽ đội chi phí bao nhiêu đồng/bài!",
            "link": "Áp dụng thẳng tư duy SLA & con số thực tế từ Bài 0.2 & 0.4 vào hệ thống AI."
          }
        ],
        "essence": [
          "Đưa AI chạy thật phải đặt 3 chốt chặn: (1) Hàng rào chống Prompt Injection & lọc thông tin cá nhân nhạy cảm (PII như SĐT/email) trong `prompt_v5.txt`; (2) Phân loại đoạn ồn Mức A/B/C đẩy vào `flagged_segments` thay vì để AI bịa; (3) Pydantic kiểm duyệt đủ 4 đầu ra JSON trước khi mở ACID Transaction!",
          "Kỹ sư AI đi làm không sửa Prompt theo cảm tính — luôn đo trên bộ 20 bài giảng mẫu thật trước khi mở bán MVP và tính giá vốn VNĐ/bài để gói VIP 149k/kỳ luôn có lãi."
        ],
        "diagram": {
          "chain": [
            {
              "title": "Prompt V5",
              "sub": "Chống Injection + A/B/C",
              "color": "blue"
            },
            {
              "title": "LLM Main",
              "sub": "Sinh 4 sản phẩm AI",
              "color": "purple"
            },
            {
              "title": "Pydantic Check",
              "sub": "Sai khuôn → Retry",
              "color": "amber"
            },
            {
              "title": "Eval & Cost",
              "sub": "Độ chuẩn + VNĐ/bài",
              "color": "green"
            }
          ],
          "arrows": [
            "Gọi LLM",
            "Kiểm JSON",
            "Đo lường"
          ]
        },
        "mechanics": [
          "Ngân sách thời gian (SLA ≤10p): VAD 15s + PhoWhisper 2p + Qwen-7B 2p + LLM Main 1p ≈ 5–6 phút (dư biên an toàn)."
        ],
        "quiz": "Nếu kéo dài Prompt gấp 3 lần để AI viết hay hơn, 2 chỉ số thực tế nào bạn bắt buộc phải tính lại ngay?",
        "checklist": [
          "Hiểu bản chất **Structured Output (Pydantic Validation)**: ép LLM trả về đúng khuôn JSON định sẵn (có retry khi sai khuôn) để không làm crash bước lưu DB và hiển thị 4 Tab trên App.",
          "Hiểu cách phòng thủ **Prompt Injection** khi văn bản đầu vào (lời giảng/slide) có thể chứa câu lệnh đánh lừa LLM — luôn tách biệt System Prompt với dữ liệu người dùng bọc trong thẻ phân cách.",
          "Hiểu cơ chế **chống AI bịa kiến thức lúc ồn (Confidence Filtering)**: phân loại độ tin cậy Mức A/B/C và tách đoạn nhiễu sang bảng `flagged_segments` để sinh viên tự kiểm tra thay vì để AI đoán bừa.",
          "Hiểu bản chất **AI Eval (Bộ kiểm thử Golden Dataset)**: đo chất lượng tóm tắt/JSON bằng bộ bài giảng chuẩn cố định mỗi khi sửa Prompt, chấm dứt việc sửa Prompt theo cảm tính.",
          "Biết tính **Cost Budget & Latency Budget (SLA ≤ 10 phút)**: cộng thời gian từng trạm (`VAD 15s + PhoWhisper 2p + Qwen-7B 2p + LLM 1p ≈ 5–6p`) và tính chi phí token để biết khi sửa Prompt dài gấp 3 lần thì tiền và độ trễ nhảy lên bao nhiêu."
        ],
        "refTab": "p05_dflow",
        "refTables": [
          "ai_outputs",
          "recording_questions",
          "flagged_segments"
        ],
        "lookAt": "Tab `05` (Trạm 4): Chốt chặn Pydantic nằm ngay giữa LLM Main và PostgreSQL.",
        "bridge": {
          "from": "Nhận bản chữ sạch từ Trạm 3 (Bài 5.1) → Giờ gọi LLM sinh 4 Tab kết quả mà KHÔNG làm sập ACID Transaction và KHÔNG để AI bịa khi giảng đường ồn!",
          "next": "Nắm chắc dây chuyền AI lõi MVP → Bài 5.3 phân biệt khi nào dùng Workflow vs AI Agent và cách mở rộng Thi thử bằng RAG + Vector DB!"
        },
        "choices": [
          {
            "pick": "Ép khuôn Pydantic + Lọc đoạn ồn ra `flagged_segments` + Đo AI Eval",
            "skip": "Tin tưởng 100% chữ LLM trả về & sửa Prompt theo cảm tính",
            "why": "AI thỉnh thoảng trả thiếu ngoặc JSON hoặc bịa chữ khi ồn — Pydantic chặn rác trước khi vào DB, còn Eval giúp tối ưu chi phí từng đồng."
          }
        ],
        "story": {
          "problem": "Gọi LLM sinh Mindmap & Flashcards nhưng hôm nay nó trả JSON đẹp, ngày mai nó lại mở đầu bằng `'Dạ đây là kết quả của bạn: ```json...'` làm crash bước lưu Database! Hoặc đoạn ghi âm bị ồn xe tải, AI không nghe rõ bèn tự bịa kiến thức sai cho sinh viên học thi!",
          "analogy": "**Pydantic** là khuôn đúc bánh bằng thép (bánh méo là trả về làm lại ngay, không cho ra đĩa). **Flagged Segments** giống bác sĩ thấy phim chụp X-quang bị mờ sẽ đánh dấu 'cần chụp lại' chứ tuyệt đối không đoán bừa bệnh án! **AI Eval** là bộ đề thi chuẩn cố định để chấm xem sửa Prompt mới có thật sự giỏi hơn bản cũ không."
        },
        "quizAnswer": "Bạn bắt buộc phải tính lại ngay 2 chỉ số: (1) **Chi phí tiền token (`Cost Budget`)** — input token tăng gấp 3 lần có thể làm chi phí/bài giảng vượt biên lợi nhuận gói 149k; và (2) **Độ trễ (`Latency Budget / SLA ≤ 10 phút`)** — Prompt quá dài làm tăng thời gian chờ TTFT & sinh chữ của LLM.",
        "focus": "Biết ép AI trả đúng khuôn JSON chuẩn (Pydantic), chống kẻ xấu lừa AI (Prompt Injection), lọc độ tin cậy và đo chất lượng/chi phí AI (Eval)."
      },
      {
        "id": "c5_3",
        "code": "5.3",
        "tag": "Agent & RAG",
        "title": "AI Workflow vs AI Agent (Tool Calling) & RAG / Vector DB",
        "sub": "Không lạm dụng Agent! Khi nào dùng dây chuyền cố định, khi nào dùng Agent và cách tìm kiếm ngữ nghĩa (RAG).",
        "glossary": [
          {
            "term": "AI Workflow (Đường ống cố định)",
            "mean": "Chuỗi các bước AI được lập trình sẵn thứ tự rõ ràng (Bước 1 → 2 → 3 → 4): tốc độ ổn định, chi phí dự đoán chính xác từng đồng, dễ debug và kiểm soát chặt 8GB VRAM.",
            "example": "4 Trạm xử lý bài giảng MVP (`Silero VAD → PhoWhisper → Qwen-7B → LLM API`) là **AI Workflow** 100% — tuyệt đối không để AI tự đoán bước!",
            "link": "Đối lập với AI Agent bên dưới để biết khi nào nên chọn đơn giản, khi nào cần tự chủ."
          },
          {
            "term": "AI Agent (LLM tự suy luận & gọi Tool)",
            "mean": "Hệ thống trong đó LLM tự lên kế hoạch, tự quyết định gọi công cụ nào (tìm web, tra DB, chạy code) và lặp lại cho tới khi giải xong bài toán mở chưa biết trước số bước.",
            "example": "Hợp cho trợ lý nghiên cứu mở nhiều bước; KHÔNG dùng cho quy trình bóc băng cố định vì dễ chạy vòng lặp tốn tiền gấp 5 lần và khó đảm bảo SLA.",
            "link": "Ví dụ kinh điển của tư duy Trade-off (Bài 0.3): chọn Workflow cho việc cố định, chọn Agent cho việc mở."
          },
          {
            "term": "RAG & Vector DB (Qdrant)",
            "mean": "**RAG** (Retrieval-Augmented Generation) gồm 2 bước: (1) Đổi câu hỏi thành vector ý nghĩa để tìm đúng 5–10 đoạn bài giảng liên quan nhất trong **Vector DB (Qdrant)** → (2) Chỉ đưa đúng các đoạn đó cho LLM trả lời kèm dẫn nguồn buổi học! Nhờ đó không bao giờ chạm trần **Context Window** (sức chứa trí nhớ tối đa trong 1 lần hỏi của LLM) và tránh lỗi quên thông tin khúc giữa!",
            "example": "GĐ 3 tạo đề thi thử tổng hợp cả 15 buổi học (~150.000 chữ): tìm SQL `LIKE` chỉ khớp đúng mặt chữ, còn Qdrant tìm theo Ý NGHĨA và tránh nhét 150k chữ vào 1 Prompt gây đắt + quên kiến thức giữa bài!",
            "link": "Phục vụ trực tiếp cho Cụm 4 Database (`exams`, `exam_questions`) ở GĐ 3."
          }
        ],
        "essence": [
          "Việc đã rõ quy trình (4 Trạm xử lý bài giảng) → LUÔN dùng AI Workflow cố định. Chỉ nâng lên AI Agent khi gặp yêu cầu mở không đoán trước được bước gọi công cụ.",
          "Khi cần tổng hợp 15 buổi giảng (~150.000 chữ) thành đề thi thử cuối kỳ (GĐ 3), ta nạp các đoạn giảng vào Qdrant Vector DB để tìm 20–30 đoạn gần nghĩa nhất rồi mới đưa cho LLM (RAG) — vừa không tràn Context Window, vừa có trích dẫn đúng buổi học!"
        ],
        "diagram": {
          "w": 780,
          "h": 205,
          "columns": [
            {
              "badge": "CHỌN CHO MVP",
              "title": "AI Workflow",
              "sub": "4 Trạm cố định tuần tự",
              "sub2": "Rẻ · Ổn định · ≤8GB",
              "color": "green"
            },
            {
              "badge": "KHI CHƯA RÕ BƯỚC",
              "title": "AI Agent",
              "sub": "LLM tự gọi Tool lặp",
              "sub2": "Linh hoạt · Tốn token",
              "color": "amber"
            },
            {
              "badge": "CHỌN CHO GĐ 3",
              "title": "RAG + Qdrant",
              "sub": "Tìm ngữ nghĩa → LLM",
              "sub2": "Thi thử 15 buổi học",
              "color": "purple"
            }
          ],
          "caption": "Chọn đúng kiến trúc AI theo bài toán: MVP dùng Workflow cố định; GĐ 3 tổng hợp 15 buổi dùng RAG + Vector DB"
        },
        "mechanics": [
          "Tìm SQL `LIKE` chỉ khớp đúng chữ y hệt; Vector Search (Qdrant) khớp theo Ý NGHĨA dù dùng từ khác."
        ],
        "quiz": "Vì sao chức năng tạo đề thi thử tổng hợp 15 buổi học lại cần RAG + Qdrant thay vì nhét hết 15 buổi vào 1 Prompt?",
        "checklist": [
          "Phân biệt rạch ròi **AI Workflow (đường ống các bước cố định, dự đoán được chi phí & độ trễ)** vs **AI Agent (LLM tự suy nghĩ, tự chọn gọi Tool vòng lặp)**.",
          "Giải thích được vì sao **4 Trạm xử lý bài giảng MVP bắt buộc dùng AI Workflow cố định** (rẻ, ổn định, kiểm soát chặt 8GB VRAM) thay vì thả AI Agent chạy tự do.",
          "Hiểu bản chất **RAG (Retrieval-Augmented Generation)** gồm 2 bước: (1) Tìm đúng đoạn kiến thức liên quan nhất bằng **Vector DB (Qdrant)** → (2) Nhét đúng các đoạn đó vào Prompt cho LLM trả lời có dẫn nguồn.",
          "Phân biệt tìm kiếm từ khóa truyền thống (**SQL `LIKE`** — chỉ khớp đúng mặt chữ) vs tìm kiếm ngữ nghĩa (**Vector Search / Embedding** — khớp theo ý nghĩa dù diễn đạt khác từ).",
          "Giải thích được vì sao tính năng **Tạo đề thi thử tổng hợp 15 buổi học (GĐ 3)** bắt buộc dùng RAG + Qdrant thay vì nhồi cả 150.000 chữ vào 1 Prompt (tràn ngữ cảnh, tốn tiền, AI hay quên khúc giữa)."
        ],
        "refTab": "p02b_db_ext",
        "refTabs": [
          "p02b_db_ext",
          "p01_arch"
        ],
        "refTables": [
          "exams",
          "exam_questions",
          "exam_results",
          "question_responses"
        ],
        "lookAt": "Tab `02b` (Cụm 4: `exams`, `exam_questions`, `exam_results`, `question_responses`) & Tab `01` Ô 9 (`Qdrant Vector DB`).",
        "bridge": {
          "from": "Hoàn chỉnh 4 Trạm AI cho 1 buổi học (5.1–5.2) → Giờ nâng tầm tư duy AI System Design: Khi nào dùng Agent & cách tổng hợp 15 buổi bằng RAG!",
          "next": "Thông suốt toàn bộ phòng máy AI → Tự tay vẽ `Tab 05 (Data Flow 4 Trạm AI)` ngay bài sau!"
        },
        "choices": [
          {
            "pick": "AI Workflow cố định cho 4 Trạm MVP · Dùng RAG + Qdrant cho 15 buổi (GĐ 3)",
            "skip": "Dùng AI Agent tự do cho bước cố định · Nhét cả 150k chữ vào 1 Prompt",
            "why": "Workflow rẻ, nhanh và ổn định hơn Agent cho quy trình cố định; RAG bốc đúng 25 đoạn trọng tâm thay vì đốt tiền & vượt Context Window."
          }
        ],
        "story": {
          "problem": "Thấy từ khóa 'AI Agent' đang hot nên thả cho LLM tự do quyết định gọi tool cho quy trình xử lý ghi âm cố định → chạy vòng lặp tốn gấp 5 lần tiền, thi thoảng đi lạc hướng! Đến GĐ 3 muốn tạo đề thi từ 15 buổi học (150.000 chữ), nhét hết vào 1 Prompt thì vừa đắt vừa bị AI quên sạch kiến thức ở giữa!",
          "analogy": "**AI Workflow** giống dây chuyền lắp ráp ô tô cố định 4 trạm (nhanh, rẻ, chắc chắn). **AI Agent** giống thám tử tự suy luận bước đi khi chưa biết trước đáp án. Còn **RAG + Qdrant** giống **thi mở sách có đánh dấu mục lục**: chỉ rút đúng 5 trang liên quan câu hỏi ra đọc thay vì đọc thuộc lòng cả thư viện 1.000 trang!"
        },
        "quizAnswer": "Nhét hết 15 buổi (~150.000 chữ) vào 1 Prompt sẽ dính 3 lỗi chí mạng: (1) **Tốn tiền token cực khủng**, (2) **Chậm / vượt giới hạn ngữ cảnh**, và (3) **Lost-in-the-Middle** (AI dễ quên thông tin nằm ở giữa bài giảng). **RAG + Qdrant** chỉ truy tìm đúng các đoạn trọng tâm theo ngữ nghĩa rồi mới đưa vào LLM tạo đề chuẩn và có dẫn nguồn buổi học.",
        "focus": "Phân biệt rõ khi nào dùng AI Workflow cố định vs AI Agent tự gọi công cụ, và nắm kiến trúc hỏi-đáp bám sát bài giảng bằng RAG + Vector DB."
      },
      {
        "id": "c5_lab",
        "code": "🎨 VẼ TAB 05",
        "tag": "Chốt Ch.5",
        "isLab": true,
        "title": "THỰC HÀNH CH.5: Tự Vẽ Tab 05 (Data Flow — 4 Trạm AI & 8GB VRAM)",
        "sub": "Tự tay vẽ đường đi dữ liệu từ file .m4a qua đủ 4 Trạm AI (ghi rõ VRAM, Subprocess, Pydantic) rồi so với Tab 05!",
        "glossary": [
          {
            "term": "AI Data Flow Diagram (Tab 05)",
            "mean": "Sơ đồ luồng biến đổi dữ liệu qua từng trạm AI (từ file `.opus` → đoạn cắt VAD + Offset Map → chữ thô → chữ sạch → JSON Pydantic → 1 ACID Transaction 4 bảng + dọn `/tmp`), ghi rõ đường ngân sách VRAM tại mỗi bước.",
            "example": "Nhìn vào Tab 05 là chứng minh ngay cho Tech Lead: đỉnh VRAM ≤ 5.7GB / 8GB, không lệch giây tua loa, không bịa đoạn ồn, và không bao giờ tràn ổ đĩa `/tmp`!",
            "link": "Khóa trọn Chương 5 — sang Chương cuối (Ch.6) ta mang toàn bộ hệ thống lên 2 Máy VPS + GPU thật!"
          }
        ],
        "essence": [
          "**CẦM TAY TỪNG NÉT VẼ TAB 05 (DATA FLOW 4 TRẠM AI — 15 PHÚT):**\n• **Bước 1 (Vẽ 4 hộp Trạm nối hàng ngang Trái → Phải):** Trên từng hộp BẮT BUỘC ghi tên model + mức VRAM: `Trạm 1: Silero VAD (0GB)` → `Trạm 2: PhoWhisper (2.0GB)` → `Trạm 3: Qwen2.5-7B (5.7GB)` → `Trạm 4: LLM V5 + Pydantic`.\n• **Bước 2 (Ghi dữ liệu biến hình lên từng mũi tên):** `.m4a 15MB` → `Khúc ≤20s + Offset Map` → `Chữ thô + XẢ SUBPROCESS 0GB!` → `Chữ sạch` → `JSON 4 bảng`.\n• **Bước 3 (Vẽ thanh thước đo VRAM & Bước chốt cuối):** Đặt 1 thanh ngang ghi rõ **đỉnh 5.7GB / 8GB VRAM (không bao giờ tràn)** + 2 chốt cuối: `1 ACID Transaction ghi 4 bảng` và `Dọn sạch /tmp`!\n• **Bước 4 (Tự chấm):** Sau khi tự vẽ nháp xong, kéo xuống cuối trang mở khung `🔍 Đối chiếu Đáp Án Bản Chốt` → bấm `📋 Bản Chốt: 05. Data Flow` để đối chiếu từng thông số!"
        ],
        "diagram": {
          "chain": [
            {
              "title": "1. Vẽ 4 Trạm AI",
              "sub": "Ghi rõ VRAM & Subprocess",
              "color": "purple"
            },
            {
              "title": "2. Vẽ chốt Pydantic",
              "sub": "+ ACID 4 bảng + Dọn /tmp",
              "color": "green"
            },
            {
              "title": "3. So Tab 05",
              "sub": "Xong 10/12 Tab!",
              "color": "amber"
            }
          ],
          "arrows": [
            "Tự vẽ 15p",
            "Đối chiếu"
          ]
        },
        "mechanics": [
          "Đạt chuẩn khi có đủ: Offset Map, điểm xả 2.0GB VRAM bằng subprocess, chốt Pydantic và dọn `/tmp` trong `finally`!"
        ],
        "quiz": "Trên Tab `05`, bước nào quyết định hệ thống không bao giờ nổ lỗi CUDA Out-Of-Memory trên card 8GB?",
        "checklist": [
          "Tự vẽ được **Tab 05 (Data Flow — 4 Trạm AI)** đủ đúng thứ tự 4 Trạm từ file `.opus` đầu vào đến 4 bảng kết quả đầu ra.",
          "Ghi rõ **đường ngân sách VRAM** qua từng trạm (`0GB → 2.0GB → xả sạch 0GB bằng Subprocess → 5.7GB → LLM API`), chứng minh đỉnh sử dụng luôn `≤ 5.7GB / 8GB`.",
          "Thể hiện đủ **3 chốt kỹ thuật sống còn**: **Offset Map** (chống lệch giây tua loa), **Pydantic Validation** (ép JSON sạch), và **`flagged_segments`** (chặn AI bịa đoạn ồn).",
          "Có bước chốt cuối cùng: **ghi 4 bảng trong 1 ACID Transaction** + **dọn sạch file tạm `/tmp`** (chống tràn ổ đĩa) trước khi báo FCM Push.",
          "Chấm chéo với Tab `05. Data Flow` bản chốt và bấm **`📋 Copy Mẫu Nộp Bài`** gửi AI chấm."
        ],
        "refTab": "p05_dflow",
        "refTables": [
          "ai_outputs",
          "flagged_segments"
        ],
        "lookAt": "Sau khi tự vẽ nháp xong, bấm nút `📋 Bản Chốt` ngay bên dưới → Tab `05. Data Flow (4 Trạm AI)` để tự chấm!",
        "bridge": {
          "from": "Vẽ trọn đường biến hình dữ liệu từ file `.m4a` qua 4 Trạm AI + thước đo 8GB VRAM + Pydantic + ACID.",
          "next": "Xong 10/12 Tab → Bước vào **Chương 6 (Chương cuối)**: Đặt toàn bộ phần mềm lên 2 máy vật lý & Tốt nghiệp!"
        },
        "assignment": {
          "prompt": "Đóng bản chốt lại! Tự vẽ trên Draw.io trong 15 phút Tab 05 (Data Flow 4 Trạm AI): từ file `.m4a` qua Silero VAD → PhoWhisper → Qwen2.5-7B → LLM V5 + Pydantic, ghi rõ mức VRAM từng trạm, bước xả Subprocess, Offset Map, lọc đoạn ồn `flagged_segments`, 1 ACID Transaction 4 bảng và dọn `/tmp`. Chụp ảnh gửi AI chấm!",
          "rubric": [
            "Đủ 4 Trạm đúng thứ tự, ghi rõ mức VRAM (`0GB → 2.0GB → xả 0GB bằng Subprocess → 5.7GB → API`) chứng minh đỉnh ≤ 5.7GB / 8GB.",
            "Có đủ 3 chốt kỹ thuật: Offset Map (không lệch giây tua loa), Pydantic (ép JSON sạch), và `flagged_segments` (chống AI bịa khi ồn).",
            "Chốt cuối cùng có đủ `1 ACID Transaction` ghi 4 bảng + dọn sạch file tạm `/tmp` chống tràn đĩa."
          ]
        },
        "story": {
          "problem": "Vẽ Data Flow AI mà chỉ vẽ 4 ô chữ nhật nối nhau kiểu `Audio → AI → Tóm tắt` thì chẳng khác gì hộp đen — đồng nghiệp nhìn vào không biết card 8GB chạy nổi không, dữ liệu hỏng JSON xử lý sao, file tạm có làm tràn ổ cứng không!",
          "analogy": "Sơ đồ **Tab 05 Data Flow** giống bản vẽ dây chuyền nhà máy thực phẩm: ghi rõ từng trạm tiêu tốn bao nhiêu điện (VRAM), trạm nào có máy dò kim loại (Pydantic, Flagged Segments), và cuối dây chuyền có khâu dọn rác (`/tmp`)."
        },
        "quizAnswer": "Bước **cô lập Trạm 2 (PhoWhisper) chạy trong một Subprocess độc lập rồi tắt hẳn tiến trình đó để xả sạch `2.0GB` VRAM về `0GB`** TRƯỚC khi nạp Trạm 3 (Qwen-7B 4-bit tốn `5.7GB`) — đảm bảo đỉnh VRAM không bao giờ vượt quá `5.7GB / 8GB`.",
        "focus": "Tự vẽ Tab 05 (Data Flow 4 Trạm AI kèm thước đo đỉnh 5.7GB / 8GB VRAM và bước chốt ACID Transaction)."
      }
    ],
    "summary": {
      "keywords": [
        "8GB VRAM & CUDA OOM",
        "Subprocess (Xả sạch VRAM)",
        "Silero VAD & Chunking",
        "Offset Map (DECIMAL)",
        "subject_keywords (initial_prompt)",
        "Structured Output (Pydantic)",
        "Prompt Injection",
        "Confidence Filtering (flagged_segments)",
        "AI Eval (Golden Dataset)",
        "Cost & Latency Budget (SLA ≤ 10p)",
        "AI Workflow vs AI Agent",
        "RAG & Vector DB (Qdrant)",
        "Dọn file tạm /tmp",
        "Process vs Thread vs Subprocess",
        "Quantization (4-bit)"
      ],
      "takeaways": [
        "Giải được bài toán phần cứng khó nhất: ép chạy mượt 4 Trạm AI trong trần **8GB VRAM** bằng chạy tuần tự + cô lập PhoWhisper trong Subprocess (đỉnh `≤ 5.7GB`).",
        "Hiểu 3 chốt kỹ thuật sống còn cho AI Production: **Offset Map** (tua loa không lệch giây), **Pydantic** (ép JSON sạch), **`flagged_segments`** (chặn AI bịa đoạn ồn) + **AI Eval**.",
        "Phân biệt rạch ròi **AI Workflow** (chọn cho 4 Trạm MVP) vs **AI Agent**, và biết dùng **RAG + Qdrant** cho tính năng thi thử tổng hợp 15 buổi."
      ],
      "deliverables": "Tự vẽ sơ đồ Data Flow 4 Trạm AI ghi rõ đường ngân sách VRAM, chốt Pydantic và dọn `/tmp`.",
      "officialTabs": "Tab 05. Data Flow (4 Trạm AI)"
    }
  },
  {
    "id": "ch6",
    "level": "core",
    "badge": "🚀 CHƯƠNG 6 · HẠ TẦNG 2 MÁY & TỐT NGHIỆP (2 BÀI + 🎓 VẼ TAB 08 & 00)",
    "title": "Kiến Trúc 2 Máy (VPS + GPU), Docker & Tốt Nghiệp Đủ 12/12 Tab",
    "desc": "Mảnh ghép cuối cùng: đặt toàn bộ phần mềm lên 2 máy vật lý thật (VPS + Máy GPU nối WireGuard VPN) và vẽ Tab 08 + Tab 00 Master Map!",
    "accent": "var(--gold)",
    "nodes": [
      {
        "id": "c6_1",
        "code": "6.1",
        "tag": "2 Máy VPS+GPU",
        "title": "Kiến Trúc 2 Máy (VPS CPU + GPU Nhà) & Đường Hầm WireGuard VPN",
        "sub": "Chiến lược tối ưu chi phí AI về ~0đ mà vẫn chạy bền bỉ 24/7 và bảo mật tuyệt đối.",
        "glossary": [
          {
            "term": "Kiến trúc 2 Máy (VPS CPU + PC GPU Nhà)",
            "mean": "Tách hệ thống làm 2 máy theo đúng thế mạnh: **Máy 1 VPS CPU (~150k/tháng)** bật 24/7 làm mặt tiền (Nginx, FastAPI, Postgres, MinIO, Redis, Cron Rescue); **Máy 2 PC GPU nhà (0đ thuê)** chỉ chuyên rút đơn chạy AI nặng.",
            "example": "Giảm chi phí từ 4–6 triệu/tháng xuống còn ~150k/tháng! Nếu máy nhà cúp điện 30 phút, sinh viên vẫn mở App nộp bài bình thường (đơn nằm đợi yên trong Redis AOF trên VPS).",
            "link": "Là bài toán kinh tế + độ bền thực chiến nhất của toàn dự án — vẽ trên Tab `08. Deployment`."
          },
          {
            "term": "WireGuard VPN (Đường hầm mạng nội bộ mã hóa)",
            "mean": "Đường hầm mạng ảo mã hóa siêu nhanh (chạy trên UDP) nối Máy 2 GPU ở nhà với Máy 1 VPS thành 1 mạng nội bộ riêng (`10.8.0.x`), trong đó **Máy GPU CHỦ ĐỘNG gọi ra VPS** — KHÔNG mở cổng router nhà ra Internet!",
            "example": "GPU Worker ở nhà kết nối tới `10.8.0.1:6379` (Redis) và `10.8.0.1:5432` (Postgres) trên VPS an toàn tuyệt đối như đang cắm chung 1 dây LAN!",
            "link": "Bảo vệ tuyệt đối mạng nhà và cho phép mùa thi cắm thêm Máy GPU #2, #3 cực dễ (Scale Out)."
          },
          {
            "term": "SPOF (Single Point of Failure) & Availability (99.9% SLA)",
            "mean": "**SPOF (Điểm chết đơn lẻ)** là 1 bộ phận mà chỉ cần mình nó sập là cả hệ thống ngưng hoạt động. **Availability (Độ sẵn sàng)** đo tỷ lệ thời gian sống trong năm — VD **`99.9%`** nghĩa là chấp nhận tối đa `~8.7 giờ` chết/năm. Đánh đổi thực tế của MVP: Máy 1 VPS là 1 SPOF có chủ đích (để tiết kiệm 150k/tháng, cứu bằng Backup ngoài VPS), còn **Máy 2 GPU KHÔNG phải SPOF** cho việc đăng nhập & nộp bài vì đơn vẫn xếp hàng an toàn trên VPS!",
            "example": "Khi lên quy mô lớn (Cấp 2), người ta xóa SPOF bằng cách chạy 2+ máy Backend sau Load Balancer và Primary–Replica DB.",
            "link": "Nối trực tiếp tư duy Trade-off (Bài 0.3) sang Cấp 2 Scale (S1, S2, S3)."
          }
        ],
        "essence": [
          "Thuê GPU Cloud chạy 24/7 tốn chục triệu/tháng. Tách đôi 2 máy vật lý: Máy 1 (VPS CPU siêu rẻ) chạy Nginx, FastAPI, Postgres, Redis, MinIO 24/7; Máy 2 (PC có card GPU 8GB ở nhà) chủ động chui qua đường hầm WireGuard VPN vào Redis của VPS để bốc việc!",
          "Nhờ tách đôi, kể cả khi máy GPU ở nhà tạm tắt 30 phút bảo trì, sinh viên trên giảng đường vẫn mở App ghi âm, nộp bài và xem lại bài cũ bình thường 100%!"
        ],
        "diagram": {
          "w": 780,
          "h": 205,
          "chain": [
            {
              "title": "Máy 2: PC GPU 8GB Nhà",
              "sub": "0đ thuê · KHÔNG mở Port nhà!",
              "color": "purple"
            },
            {
              "title": "WireGuard VPN (UDP)",
              "sub": "Mạng ảo mã hóa 10.8.0.x",
              "color": "cyan"
            },
            {
              "title": "Máy 1: VPS CPU 24/7",
              "sub": "Nginx · FastAPI · 3 Kho · Cron",
              "color": "blue"
            }
          ],
          "arrows": [
            "Chủ động nối ra",
            "Rút việc (BRPOP)"
          ],
          "caption": "Chiều kết nối chuẩn bảo mật: Máy GPU ở nhà CHỦ ĐỘNG gọi ra VPS qua WireGuard — tuyệt đối không mở cổng router nhà!"
        },
        "mechanics": [
          "Sau này đông khách mùa thi, chỉ cần cắm thêm Máy GPU #2 hoặc thuê GPU Cloud theo giờ nối chung vào cùng 1 Redis!"
        ],
        "quiz": "Nếu máy GPU ở nhà tạm tắt 30 phút, sinh viên trên giảng đường có còn mở App nộp bài được không? Vì sao?",
        "checklist": [
          "Hiểu bản chất và bài toán kinh tế của **Kiến trúc 2 Máy**: **Máy 1 VPS CPU giá rẻ (~150k/tháng)** chạy 24/7 nhận đơn, giữ DB/MinIO/Redis · **Máy 2 PC GPU nhà (0đ thuê)** chỉ chuyên rút đơn chạy AI nặng.",
          "Giải thích được **tính bền bỉ khi tách 2 máy**: nếu Máy 2 GPU ở nhà tắt/mất điện 30 phút, sinh viên trên giảng đường VẪN mở App đăng nhập, xem bài cũ và upload bài mới bình thường (đơn nằm đợi an toàn trong Redis AOF trên VPS).",
          "Hiểu bản chất đường hầm mã hóa **WireGuard VPN**: nối 2 máy thành mạng nội bộ ảo (`10.8.0.x`) để Worker giao tiếp an toàn với Redis/Postgres/MinIO trên VPS.",
          "Hiểu **chiều kết nối chuẩn bảo mật**: **Máy 2 GPU ở nhà CHỦ ĐỘNG kết nối ra Máy 1 VPS** — tuyệt đối KHÔNG mở cổng (Port Forwarding) trên router mạng nhà ra Internet.",
          "Hiểu khả năng mở rộng ngang (Scale Out) mùa thi: chỉ cần cắm thêm Máy GPU #2 hoặc thuê GPU Cloud theo giờ nối vào cùng mạng WireGuard & Redis Queue là tăng gấp đôi tốc độ xử lý.",
          "Hiểu khái niệm **SPOF (Điểm chết đơn lẻ)** & **Availability (99.9%)**: giải thích được vì sao Máy 2 GPU KHÔNG phải SPOF cho việc upload, còn Máy 1 VPS là đánh đổi SPOF có chủ đích của MVP."
        ],
        "refTab": "p08_deploy",
        "refTables": [],
        "lookAt": "Tab `08. Deployment (VPS & Máy GPU)`: Nhìn 2 khung máy vật lý nối bằng đường hầm WireGuard VPN.",
        "bridge": {
          "from": "Đã thiết kế xong 100% phần mềm từ App, API, DB đến 4 Trạm AI → Giờ đặt phần mềm đó lên mấy cái máy vật lý thật để chi phí ~0đ?",
          "next": "Chọn xong 2 máy vật lý & nối đường hầm WireGuard → Bài 6.2 đóng gói 6 container Docker + bật 3 Trụ cột Quan sát 24/7!"
        },
        "choices": [
          {
            "pick": "Tách 2 Máy (VPS CPU ~150k/tháng + PC GPU nhà) nối WireGuard VPN",
            "skip": "Thuê VPS có GPU (3–6 triệu/tháng) hoặc Mở Port router nhà ra Internet",
            "why": "Tách 2 máy tiết kiệm 95% chi phí, VPS vẫn online 24/7 khi máy nhà tắt, và WireGuard chủ động chui ra không bao giờ hở mạng nhà."
          }
        ],
        "story": {
          "problem": "Thuê VPS có card GPU trên Cloud thì tốn 3–6 triệu/tháng (vỡ nợ ngay lúc chưa có khách); còn mang cả Web/DB về chạy trên máy tính nhà rồi mở cổng Router ra Internet thì vừa lộ mạng nhà cho hacker vừa mất web mỗi khi nhà cúp điện!",
          "analogy": "**Kiến trúc 2 Máy + WireGuard VPN** giống cửa hàng mặt tiền + xưởng sản xuất ở nhà: thuê ki-ốt mặt tiền siêu nhỏ giá rẻ (**VPS ~150k/tháng**) mở cửa 24/7 nhận đơn của khách; còn máy móc nặng đặt ở xưởng nhà (**PC GPU 0đ thuê**) tự lái xe qua **đường hầm bí mật (WireGuard)** tới ki-ốt nhận hàng về làm!"
        },
        "quizAnswer": "**CÓ — sinh viên vẫn mở App, đăng nhập, xem bài cũ và upload bài ghi âm mới bình thường 100%!** Vì toàn bộ mặt tiền (Nginx, FastAPI, PostgreSQL, MinIO, Redis AOF) nằm trên **Máy 1 VPS chạy 24/7**. Các bài mới nộp chỉ tạm xếp hàng an toàn trong Redis AOF; 30 phút sau Máy GPU bật lại sẽ tự động nối WireGuard vào rút xử lý sạch sẽ.",
        "focus": "Hiểu kiến trúc tách 2 máy thật (VPS chạy 24/7 + PC GPU ở nhà) nối an toàn qua đường hầm WireGuard VPN và cách nhận diện điểm chết SPOF."
      },
      {
        "id": "c6_2",
        "code": "6.2",
        "tag": "Docker & Ops",
        "title": "Docker Container, Volume, .env & 3 Trụ Cột Quan Sát (Observability)",
        "sub": "Đóng gói chạy đồng nhất từ máy cá nhân lên VPS, giấu bí mật khỏi GitHub và biết ngay 2h sáng App sống hay chết.",
        "glossary": [
          {
            "term": "Docker Container & Docker Compose",
            "mean": "Đóng gói mỗi dịch vụ (Nginx, FastAPI, Postgres, Redis, MinIO, Scheduler) cùng toàn bộ thư viện của nó vào hộp chuẩn hóa chạy giống hệt nhau từ laptop lên VPS chỉ bằng 1 lệnh `docker compose up -d`.",
            "example": "Không bao giờ còn cảnh 'trên máy em chạy ngon sao lên VPS lại lỗi thiếu thư viện' — bật cả 6 dịch vụ trên VPS trong 30 giây!",
            "link": "Bắt buộc đi kèm Docker Volume ngay bên dưới để không bị mất dữ liệu."
          },
          {
            "term": "Docker Volume (Ổ dữ liệu bền)",
            "mean": "Vùng ổ cứng thật trên máy chủ VPS được gắn riêng vào Container để tách dữ liệu sống (`PostgreSQL`, `MinIO`, `Redis AOF`) ra khỏi vòng đời của Container.",
            "example": "Khi cập nhật code mới phải xóa Container cũ dựng Container mới (`docker compose down && up`), toàn bộ tài khoản, bài ghi âm và hóa đơn nằm trong Volume vẫn nguyên vẹn 100%!",
            "link": "Quên gắn Volume cho Postgres là lỗi mất sạch dữ liệu kinh điển nhất của người mới deploy."
          },
          {
            "term": "File .env (Tách bí mật khỏi Code)",
            "mean": "Nơi duy nhất cất mật khẩu Database, `JWT_SECRET`, API key LLM, key MoMo — luôn nằm trong `.gitignore` và tuyệt đối KHÔNG BAO GIỜ được đẩy lên GitHub.",
            "example": "Trước mỗi lần `git push`, kiểm tra nhanh bằng `git check-ignore -v .env` để chắc chắn không lộ chìa khóa hệ thống.",
            "link": "Đi đôi với nguyên tắc bảo mật ở **Chương 4 (Bảo mật & Thanh toán)**: tuyệt đối cấm in mật khẩu hay thẻ JWT ra file Log!"
          },
          {
            "term": "Health Check (/api/v1/health)",
            "mean": "Cổng khám sức khỏe tự động: không chỉ trả `200 OK` suông, mà phải chủ động ping sống cả **PostgreSQL + Redis + MinIO** — kho nào chết lập tức trả `503` báo động!",
            "example": "Docker, Load Balancer và hệ thống giám sát gọi `/api/v1/health` mỗi 30 giây để phát hiện chết ngầm trước khi sinh viên kịp phàn nàn.",
            "link": "Kết hợp với 3 Trụ cột Observability ngay bên dưới để vận hành hệ thống 24/7."
          },
          {
            "term": "Observability (3 Trụ Cột Quan Sát: Logs · Metrics · Tracing)",
            "mean": "Bộ 3 công cụ soi lỗi lúc 2h sáng: **Metrics** (biểu đồ số liệu báo cháy: hàng đợi Redis > 20, RAM/VRAM > 85%), **Structured JSON Logs** (nhật ký dạng JSON có sẵn 4 cấp **Log Level**: `DEBUG` · `INFO` · `WARN` · `ERROR` để lọc tìm theo trường cực nhanh, VD `{\"level\":\"ERROR\",\"request_id\":\"req_9a\",\"recording_id\":\"42\"}` — CẤM in mật khẩu/JWT!), và **Tracing** (dùng `request_id` lần theo 1 yêu cầu xuyên qua mọi dịch vụ).",
            "example": "Thấy cảnh báo Metrics hàng đợi tăng vọt → mở Logs lọc đúng `request_id` → tìm ra đúng Trạm 3 AI bị lỗi trong 2 phút thay vì mò kim đáy bể!",
            "link": "Mảnh ghép cuối cùng hoàn thiện tư duy Kỹ sư Hệ thống Production."
          }
        ],
        "essence": [
          "Docker Compose dựng đồng bộ cả 3 kho bằng 1 lệnh; Volume bảo vệ dữ liệu; `.env` bảo vệ mật khẩu. Lên VPS thật phải có `/api/v1/health` (ping sống cả 3 kho) + Structured Logs (ghi `recording_id`, cấm in mật khẩu/JWT!) + Backup `pg_dump` hằng đêm."
        ],
        "diagram": {
          "chain": [
            {
              "title": "docker-compose.yml",
              "sub": "3 Kho + Volume bền",
              "color": "blue"
            },
            {
              "title": ".env (.gitignore)",
              "sub": "Giấu mật khẩu tuyệt đối",
              "color": "amber"
            },
            {
              "title": "GET /api/v1/health",
              "sub": "Ping PG + Redis + MinIO",
              "color": "green"
            },
            {
              "title": "Logs + Alert",
              "sub": "Soi lỗi 2h sáng",
              "color": "cyan"
            }
          ],
          "arrows": [
            "Nạp biến",
            "Kiểm sống",
            "Cảnh báo"
          ]
        },
        "mechanics": [
          "Luôn kiểm tra `git check-ignore -v .env` trước mỗi lần push code.",
          "**3 Trụ cột soi lỗi 2h sáng:** **Metrics** báo *có cháy* (độ dài hàng đợi Redis > 20 đơn hoặc tỷ lệ lỗi 5xx tăng) → **Tracing** (`request_id`) chỉ *cháy ở máy nào* → **Structured Logs** chỉ *dòng code nào gãy*!"
        ],
        "cmd": "docker compose ps && git check-ignore -v .env",
        "quiz": "Nếu quên gắn Docker Volume cho container PostgreSQL, chuyện gì xảy ra khi bạn chạy `docker compose down` rồi bật lại?",
        "checklist": [
          "Hiểu bản chất **Docker Container & Docker Compose**: đóng gói code + thư viện đồng nhất (chạy giống hệt nhau từ máy dev lên VPS, khỏi cài tay từng dịch vụ lên OS).",
          "Hiểu vai trò sống còn của **Docker Volume**: tách dữ liệu bền (`PostgreSQL`, `MinIO`, `Redis AOF`) ra khỏi vòng đời Container — giải thích được thảm họa mất sạch dữ liệu nếu quên gắn Volume lúc chạy `docker compose down`.",
          "Thuộc nguyên tắc quản lý bí mật bằng **file `.env`**: tách mật khẩu DB, `JWT_SECRET`, API key ra khỏi mã nguồn và luôn khóa chặt trong `.gitignore` (kiểm chứng bằng `git check-ignore -v .env`).",
          "Hiểu vai trò **Health Check (`/api/v1/health`)**: phải chủ động ping sống cả 3 kho (PostgreSQL · Redis · MinIO) chứ không chỉ trả `200 OK` suông, để phát hiện chết ngầm ngay lập tức.",
          "Thuộc **3 Trụ cột Quan sát (Observability)** để soi lỗi lúc 2h sáng: **Logs** (nhật ký sự kiện có cấu trúc — cấm tuyệt đối in mật khẩu/JWT vào Log!), **Metrics** (biểu đồ số liệu báo cháy như độ dài hàng đợi Redis > 20, RAM/VRAM > 85%), và **Tracing** (`request_id` lần theo 1 yêu cầu xuyên qua mọi dịch vụ).",
          "Biết định dạng **Structured JSON Logs** (khác text trơn khó lọc) và phân biệt 4 cấp **Log Level (`DEBUG · INFO · WARN · ERROR`)**."
        ],
        "refTab": "p08_deploy",
        "refTables": [],
        "lookAt": "Tab `08. Deployment`: Toàn bộ cụm Docker Container & Volume trên VPS.",
        "bridge": {
          "from": "Đã phân công rõ Máy 1 (VPS) & Máy 2 (GPU) ở Bài 6.1 → Giờ đóng gói chạy đồng nhất bằng Docker, khóa `.env` và gắn 3 mắt thần Observability.",
          "next": "Mọi mảnh ghép đã hoàn hảo 100% → Bước vào **Bài Tốt Nghiệp** tự vẽ 2 Tab cuối (`08` & `00`) khớp trọn 12/12 Tab!"
        },
        "choices": [
          {
            "pick": "Docker Compose + Volume bền + 3 Trụ cột (Logs · Metrics · Tracing)",
            "skip": "Cài tay từng dịch vụ trực tiếp lên OS & không gắn giám sát",
            "why": "Docker diệt bệnh 'máy em chạy mà lên server lỗi', Volume giữ sống DB khi restart, còn Observability giúp khoanh vùng lỗi 2h sáng trong 2 phút."
          }
        ],
        "story": {
          "problem": "Cài tay Postgres, Redis, Nginx lên Linux mất 2 ngày, chạy được trên máy mình nhưng lên VPS lại lỗi phiên bản; quên gắn Volume nên vừa cập nhật code chạy `docker compose down` là bay sạch dữ liệu sinh viên; 2h sáng app báo lỗi mà không có Log/Metrics để biết chết ở đâu!",
          "analogy": "**Docker Container** là thùng hàng chuẩn hóa đóng sẵn mọi thứ bên trong; **Docker Volume** là ổ cứng gắn ngoài cắm rời (đập thùng hàng đi thay thùng mới thì dữ liệu trong ổ cứng vẫn còn nguyên!); còn **3 Trụ cột Observability** giống bảng đồng hồ xe hơi: **Metrics** báo đèn đỏ hết xăng/nóng máy, **Logs** kể chi tiết sự cố gì vừa xảy ra, **Tracing** lần theo camera hành trình từ đầu tới cuối!"
        },
        "quizAnswer": "**Toàn bộ dữ liệu trong Database (tài khoản, môn học, bài ghi âm, hóa đơn) sẽ bị XÓA SẠCH VĨNH VIỄN** ngay khi container cũ bị hủy! Vì dữ liệu nằm bên trong container là dữ liệu tạm; chỉ dữ liệu gắn ra **Docker Volume** (nằm trên ổ cứng thật của VPS) mới sống sót qua các lần cập nhật/khởi động lại.",
        "focus": "Biết đóng gói hệ thống bằng Docker / Docker Compose, giữ an toàn dữ liệu bằng Volume, giấu bí mật trong .env, gắn Healthcheck và ghi Log chuẩn."
      },
      {
        "id": "c6_grad",
        "code": "🎓 TỐT NGHIỆP",
        "tag": "Đủ 12/12 Tab!",
        "isLab": true,
        "title": "TỐT NGHIỆP: Vẽ Tab 08 (Deployment) & Tab 00 (Master Map) — KHỚP 100% BẢN CHỐT!",
        "sub": "Hoàn thành 2 Tab cuối cùng để nắm trong tay trọn bộ 12/12 Tab System Design + 5 Cụm 19 Bảng DB tự tay xây ra!",
        "glossary": [
          {
            "term": "Deployment Diagram (Tab 08) & Master Map (Tab 00)",
            "mean": "Tab 08 vẽ rõ vị trí vật lý của 6 Container + Volume trên VPS và Máy GPU nối WireGuard VPN (đặt đúng `ghiam_scheduler` trên VPS 24/7); Tab 00 Master Map nối mạch lạc 4 tầng khóa trọn 12/12 Tab thiết kế sang 8 Task Code thật!",
            "example": "Hoàn thành 2 Tab cuối này = bạn đã tự tay xây lại được 100% bản thiết kế chuẩn đi làm của cả dự án App Ghi Âm AI!",
            "link": "🎓 Chính thức tốt nghiệp System Design & Database — sẵn sàng bước sang Giai đoạn Code (Task 1–8) hoặc mở rộng sang Cấp 2 Scale!"
          }
        ],
        "essence": [
          "**CẦM TAY TỪNG NÉT VẼ 2 TAB TỐT NGHIỆP (20 PHÚT):**\n• **Tab 08 (Deployment):** Vẽ **2 khung Máy vật lý** lớn: Trái = `Máy 1: VPS CPU 24/7` đặt đủ **6 hộp Container MVP** bên trong (`Nginx :443` mặt tiền + `FastAPI`, `ghiam_scheduler/Cron Rescue`, `Postgres`, `Redis AOF`, `MinIO` kèm **biểu tượng Volume** & Backup ngoài VPS); Phải = `Máy 2: PC GPU 8GB nhà` (chạy 4 Trạm AI). Vẽ mũi tên nét đứt **từ Máy 2 chui qua đường hầm WireGuard VPN vào kéo việc từ Redis VPS**!\n• **Tab 00 (Master Map):** Vẽ **4 tầng ngang** từ trên xuống: Tầng 1 (Nghiệp vụ & Luật biên) → Tầng 2 (Kiến trúc, Sequence, State, AI Flow) → Tầng 3 (DB 5 Cụm, 02a, 02b & Deployment) → Tầng 4 (4 khối Code thật)!",
          "Tự trả lời trôi chảy 5 câu bảo vệ kiến trúc (3 kho · 5 cụm 19 bảng · HTTP 202 + Cron · IDOR + HMAC · 2 máy VPS/GPU + Subprocess 8GB VRAM) và so chéo với `AppGhiAmBaiGiang_SystemDesign_v3.0.drawio` = **CHÍNH THỨC TỐT NGHIỆP SYSTEM DESIGN & DATABASE!**"
        ],
        "diagram": {
          "chain": [
            {
              "title": "Ch.0–1: Tab 06 · 01",
              "sub": "Story Map & Arch",
              "color": "blue"
            },
            {
              "title": "Ch.2: Tab 02",
              "sub": "5 Cụm · 19 Bảng DB",
              "color": "green"
            },
            {
              "title": "Ch.3–5: 03a/b·04·05·07",
              "sub": "Động + An ninh + AI",
              "color": "purple"
            },
            {
              "title": "🎓 Ch.6: Tab 08 & 00",
              "sub": "ĐỦ 12/12 TAB CHUẨN!",
              "color": "amber"
            }
          ],
          "arrows": [
            "+",
            "+",
            "🎓 Tốt nghiệp!"
          ]
        },
        "mechanics": [
          "Từ giờ trở đi, bất kỳ dự án mới nào trong sự nghiệp Kỹ sư AI Ứng Dụng, bạn chỉ cần lặp lại đúng 7 Chương này là tự tay thiết kế được từ A → Z!"
        ],
        "quiz": "Nếu nhà tuyển dụng hỏi: 'Quyết định thiết kế nào trong App Ghi Âm em tâm đắc nhất và đánh đổi điều gì?', bạn sẽ trình bày thế nào?",
        "checklist": [
          "Tự vẽ được **Tab 08 (Deployment — 2 Máy VPS & GPU)** đặt đúng **`ghiam_scheduler` (Cron Rescue & Backup 2AM) trên Máy 1 VPS 24/7** và vẽ đúng chiều mũi tên **Máy GPU chủ động nối WireGuard vào VPS**.",
          "Đủ **6 container MVP trên VPS** (`Nginx`, `FastAPI`, `PostgreSQL`, `Redis`, `MinIO`, `Scheduler`) kèm **Docker Volume**, `.env` kín, `/api/v1/health` và 3 trụ cột Logs/Metrics/Tracing.",
          "Tự vẽ được **Tab 00 (Master Map)** liên kết mạch lạc 4 tầng (Nghiệp vụ → Bản vẽ Thiết kế → DB 5 Cụm & Deploy → Code thật) khóa trọn **12/12 Tab** khớp `AppGhiAmBaiGiang_SystemDesign_v3.0.drawio`.",
          "Trả lời trôi chảy câu hỏi phỏng vấn thực chiến: *'Quyết định thiết kế nào trong App Ghi Âm bạn tâm đắc nhất, nó giải quyết nỗi đau gì và phải đánh đổi (Trade-off) điều gì?'*",
          "Bấm **`📋 Copy Mẫu Nộp Bài`** gửi AI chấm bài Tốt nghiệp — chính thức đủ nền tảng tự thiết kế System Design & DB cho mọi dự án tương lai và sẵn sàng bước sang Code Task 1–8!"
        ],
        "refTab": "p08_deploy",
        "refTabs": [
          "p08_deploy",
          "p00_master"
        ],
        "refTables": [
          "users",
          "subjects",
          "recordings",
          "ai_outputs",
          "orders"
        ],
        "lookAt": "Sau khi tự vẽ nháp xong, bấm nút `📋 Bản Chốt` ngay bên dưới → Tab `00. Master Map` & Tab `08. Deployment` để chốt tốt nghiệp!",
        "bridge": {
          "from": "Tổng hợp toàn bộ hành trình từ Ch.0 → Ch.6 để tự tay chốt 2 tờ bản vẽ cuối cùng (`Tab 08 Deployment` & `Tab 00 Master Map`).",
          "next": "🎓 Chốt xong 12/12 Tab + 5 Cụm 19 Bảng DB = Bạn đã sẵn sàng chuyển sang Code Task 1–8 hoặc chinh phục thêm **Cấp 2 (Scale Triệu User)**!"
        },
        "assignment": {
          "prompt": "🎓 BÀI THI TỐT NGHIỆP! Đóng bản chốt lại và tự vẽ trong 20 phút 2 Tab cuối: (1) Tab 08 (Deployment) tách 2 máy vật lý (Máy 1 VPS 6 container MVP + Volume + Backup + Observability · Máy 2 PC GPU nhà chủ động kéo việc qua WireGuard VPN); (2) Tab 00 (Master Map) nối 4 tầng toàn dự án. Gửi ảnh + trả lời 5 câu bảo vệ kiến trúc để AI cấp chứng nhận Tốt nghiệp!",
          "rubric": [
            "Tab 08 đặt đúng `ghiam_scheduler` (Cron Rescue & Backup 2AM) trên Máy 1 VPS 24/7 và vẽ đúng chiều mũi tên Máy GPU chủ động kết nối WireGuard vào VPS.",
            "Đủ 6 container MVP trên VPS kèm Docker Volume, `.env` kín, `/api/v1/health` và 3 trụ cột Logs/Metrics/Tracing.",
            "Tab 00 Master Map nối mạch lạc 4 tầng (Nghiệp vụ → Bản vẽ Thiết kế → DB 5 Cụm & Deploy → Code thật) — sẵn sàng chiến Code Task 1–8!"
          ]
        },
        "story": {
          "problem": "Nhiều người học xong từng mảnh lẻ nhưng khi đi phỏng vấn hoặc ghép lại toàn dự án lại không kể được câu chuyện tổng thể từ nghiệp vụ → kiến trúc → DB → triển khai, và hay đặt nhầm Cron Rescue lên Máy GPU nhà!",
          "analogy": "**Tab 00 Master Map** giống trang mục lục + bản đồ tổng của cả cuốn sách kiến trúc 12 chương; còn **Tab 08 Deployment** là sơ đồ đặt máy thật ngoài đời. Tự tay vẽ khớp 2 Tab cuối này là bạn chính thức làm chủ 100% dự án!"
        },
        "quizAnswer": "Trả lời theo công thức **3 bước Senior (Bài toán → Quyết định → Đánh đổi)**: VD: *'Em tâm đắc nhất là tách Kiến trúc 2 Máy (VPS CPU ~150k + PC GPU nhà qua WireGuard VPN) kết hợp Redis Queue + Cron Rescue. Nó giúp giảm chi phí từ 5 triệu/tháng xuống 150k và điện thoại nộp bài dưới 1s. Đánh đổi là xử lý bất đồng bộ (chờ 5–6p + Push FCM) và phải thêm cơ chế Cron Rescue trên VPS đề phòng máy nhà cúp điện.'*",
        "focus": "Tự tay hoàn thiện 2 tờ bản vẽ cuối cùng: Tab 08 (Deployment 2 Máy) và Tab 00 (Master Map tổng) để tốt nghiệp đủ 12/12 Tab bản chốt!"
      }
    ],
    "summary": {
      "keywords": [
        "Kiến trúc 2 Máy (VPS CPU + PC GPU Nhà)",
        "WireGuard VPN (Chiều GPU → VPS)",
        "Docker Container & Docker Compose",
        "Docker Volume (Dữ liệu bền)",
        "File .env & .gitignore",
        "Health Check (/api/v1/health ping 3 kho)",
        "Observability (Logs · Metrics · Tracing)",
        "ghiam_scheduler (Cron trên VPS)",
        "Master Map 4 Tầng (Tab 00)",
        "SPOF & Availability (99.9%)",
        "Structured JSON Logs & Log Levels"
      ],
      "takeaways": [
        "Làm chủ kiến trúc **2 Máy tiết kiệm 95% chi phí** (~150k/tháng) kết hợp hầm mã hóa **WireGuard VPN** (máy nhà chủ động nối ra VPS, cấm mở Port nhà).",
        "Biết đóng gói triển khai an toàn với **Docker Compose + Volume bền + `.env` kín** và giám sát hệ thống 24/7 bằng `/health` + 3 trụ cột **Logs / Metrics / Tracing**.",
        "Ghép nối toàn bộ tư duy từ Nghiệp vụ → Kiến trúc → DB 19 bảng → Triển khai → 8 Task Code — sẵn sàng tự thiết kế mọi dự án mới!"
      ],
      "deliverables": "Tự vẽ sơ đồ triển khai 2 máy (6 container VPS + GPU VPN) & Master Map khóa trọn **12/12 Tab**!",
      "officialTabs": "Tab 08. Deployment (VPS & Máy GPU) · Tab 00. Master Map (Khóa đủ 12/12 Tab)"
    }
  },
  {
    "id": "scale",
    "level": "scale",
    "badge": "🚀 CẤP 2 · SCALE TRIỆU NGƯỜI DÙNG (HỌC SAU MVP — 10 BÀI)",
    "title": "Mở Rộng Quy Mô Lớn (GĐ 5 & Phỏng Vấn Senior)",
    "desc": "Tách riêng khỏi 7 Chương cốt lõi để không làm loãng. Cày sâu sau khi đã xong MVP hoặc khi luyện phỏng vấn quy mô lớn.",
    "accent": "var(--amber)",
    "nodes": [
      {
        "id": "s01",
        "code": "S1",
        "tag": "Scale",
        "title": "Vertical vs Horizontal Scaling",
        "sub": "Scale Up (1 máy to hơn) vs Scale Out (nhiều máy song song Stateless).",
        "glossary": [
          {
            "term": "Scale Up (Vertical Scaling)",
            "mean": "Nâng cấp 1 máy chủ duy nhất lên RAM to hơn, CPU nhiều nhân hơn. Dễ làm vì không phải sửa code nhưng có trần phần cứng và vẫn chết sạch nếu máy đó hỏng.",
            "example": "Nâng VPS từ 2GB RAM lên 8GB RAM khi lượng sinh viên tăng gấp 3.",
            "link": "Khi chạm trần giá tiền/phần cứng thì chuyển sang Scale Out ngay bên dưới."
          },
          {
            "term": "Scale Out (Horizontal Scaling)",
            "mean": "Mua thêm nhiều máy chủ vừa tiền chạy song song cùng gánh tải. Mở rộng gần như vô hạn nhưng bắt buộc ứng dụng phải Stateless.",
            "example": "Mùa thi GĐ 5 cắm thêm Máy GPU #2, #3 nối chung vào 1 Redis Queue — tốc độ xử lý tăng gấp 3 ngay lập tức!",
            "link": "Cần Load Balancer (S2) đứng trước để chia đều khách vào các máy."
          }
        ],
        "essence": [
          "Scale Up dễ nhưng đụng trần đắt; Scale Out vô hạn nhưng App phải Stateless."
        ],
        "diagram": {
          "w": 780,
          "h": 205,
          "columns": [
            {
              "badge": "ĐƠN GIẢN · CÓ TRẦN",
              "title": "Scale Up (Vertical)",
              "sub": "Nâng RAM/CPU 1 máy to hơn",
              "sub2": "Chạm trần · 1 máy chết = sập",
              "color": "amber"
            },
            {
              "badge": "MỞ RỘNG VÔ HẠN",
              "title": "Scale Out (Horizontal)",
              "sub": "Thêm nhiều máy chạy song song",
              "sub2": "Bắt buộc App phải Stateless!",
              "color": "green"
            }
          ],
          "caption": "Mùa thi GĐ 5: cắm thêm Máy GPU #2, #3 (Scale Out) nối chung vào 1 Redis Queue để nhân đôi công suất"
        },
        "mechanics": [
          "GĐ 5 mùa thi: cắm thêm GPU Worker thứ 2, 3 vào chung 1 Redis."
        ],
        "quiz": "Vì sao App lưu session trong RAM cục bộ không thể Scale Out lên 3 máy?",
        "checklist": [
          "Phân biệt rạch ròi **Scale Up (Vertical — nâng cấp 1 máy mạnh hơn, có trần vật lý)** vs **Scale Out (Horizontal — thêm nhiều máy chạy song song, mở rộng gần như vô hạn)**.",
          "Giải thích được điều kiện bắt buộc để **Scale Out**: ứng dụng phải **Stateless** (không giữ session đăng nhập hay file tạm trong RAM cục bộ của 1 máy).",
          "Áp dụng được vào App Ghi Âm GĐ 5 mùa thi: cắm thêm GPU Worker #2, #3 nối chung vào 1 Redis Queue để nhân đôi/nhân ba công suất."
        ],
        "refTab": "p08_deploy",
        "refTables": [],
        "lookAt": "Tab `08`: GĐ 5 nhân bản thêm GPU Worker.",
        "story": {
          "problem": "Mùa thi 10.000 sinh viên vào cùng lúc, nâng RAM/CPU cho 1 máy chủ duy nhất lên kịch trần vẫn quá tải và giá thuê đắt gấp 10 lần — hơn nữa máy đó hỏng 1 cái là sập sạch cả hệ thống!",
          "analogy": "**Scale Up** là nuôi 1 con trâu thật béo để kéo xe (tới giới hạn sinh học là hết cỡ); **Scale Out** là mắc thêm 5 con trâu cùng kéo — nhưng điều kiện là không con nào được giữ riêng đồ đạc cá nhân của khách trong túi (**Stateless**)!"
        },
        "quizAnswer": "Vì khi có 3 máy Backend đứng sau Load Balancer, lần gọi 1 của sinh viên rơi vào Máy 1 (đăng nhập lưu trong RAM Máy 1), lần gọi 2 bị chia sang Máy 2 — Máy 2 không thấy session trong RAM mình nên đá văng sinh viên bắt đăng nhập lại liên tục!",
        "focus": "Phân biệt nâng cấp phần cứng 1 máy (Vertical Scaling) vs nhân bản nhiều máy chạy song song (Horizontal Scaling) và biết lúc nào cần chuyển đổi."
      },
      {
        "id": "s02",
        "code": "S2",
        "tag": "Scale",
        "title": "Load Balancing (Cân Bằng Tải)",
        "sub": "Chia đều request ra nhiều Server (Round Robin, Least Connections) + Health Check.",
        "glossary": [
          {
            "term": "Load Balancer (Bộ cân bằng tải)",
            "mean": "Cổng điều phối đứng trước cụm nhiều máy chủ Backend: chia đều khách vào các máy đang khỏe và tự ngắt kết nối khỏi máy đang treo nhờ Health Check.",
            "example": "Nginx hoặc AWS ALB đứng trước 3 máy FastAPI; Máy 2 chết thì nó tự dồn khách sang Máy 1 và Máy 3.",
            "link": "Phối hợp trực tiếp với Scale Out (S1) và cổng `/api/v1/health` (Bài 6.2)."
          },
          {
            "term": "Round Robin vs Least Connections",
            "mean": "**Round Robin** chia xoay vòng 1 → 2 → 3 → 1 (hợp các request nhẹ đều nhau). **Least Connections** đẩy khách vào máy đang ít kết nối nhất (hợp tác vụ dài ngắn lệch nhau).",
            "example": "API đọc danh sách nhanh (<10ms) dùng Round Robin; API upload file lớn kéo dài vài giây dùng Least Connections để không dồn nghẽn vào 1 máy.",
            "link": "Hiểu thuật toán chia tải giúp bạn tinh chỉnh Nginx chuẩn thực chiến."
          }
        ],
        "essence": [
          "Load Balancer (Nginx/ALB) đứng cửa chia đều khách và tự loại máy chết."
        ],
        "diagram": {
          "chain": [
            {
              "title": "1000 req/s",
              "sub": "Khách",
              "color": "blue"
            },
            {
              "title": "Load Balancer",
              "sub": "Chia tải",
              "color": "amber"
            },
            {
              "title": "3x FastAPI",
              "sub": "API 1·2·3",
              "color": "green"
            }
          ],
          "arrows": [
            "HTTPS",
            "Chia đều"
          ]
        },
        "mechanics": [
          "Tự ngắt máy lỗi nhờ Health Check định kỳ."
        ],
        "quiz": "Máy 2 bị treo, Load Balancer làm sao biết để ngừng đẩy khách vào?",
        "checklist": [
          "Hiểu vai trò của **Load Balancer** đứng trước cụm nhiều máy chủ Backend để chia đều khách và giấu IP thật của các máy bên trong.",
          "Phân biệt 2 thuật toán chia tải phổ biến: **Round Robin** (chia xoay vòng đều — hợp tác vụ nhẹ đều nhau) vs **Least Connections** (đẩy vào máy đang rảnh nhất — hợp tác vụ dài ngắn khác nhau).",
          "Hiểu cơ chế **Health Check định kỳ**: Load Balancer tự phát hiện máy bị treo và ngắt không đẩy khách vào máy lỗi nữa."
        ],
        "refTab": "p08_deploy",
        "refTables": [],
        "lookAt": "Tab `08`: Nginx kiêm Load Balancer.",
        "story": {
          "problem": "Đã nhân bản thành 3 máy FastAPI chạy song song nhưng điện thoại chỉ biết gọi 1 địa chỉ IP duy nhất → Máy 1 sập vì quá tải trong khi Máy 2 và Máy 3 ngồi chơi không!",
          "analogy": "**Load Balancer** giống anh điều phối ở sảnh siêu thị đông khách: đứng một cửa duy nhất đón mọi người rồi chỉ tay chia đều vào 3 quầy thu ngân đang rảnh — thấy quầy nào hỏng máy tính tiền là lập tức khóa làn đó lại!"
        },
        "quizAnswer": "Load Balancer định kỳ gửi gói tin **Health Check** (VD: gọi `GET /health` mỗi 5–10 giây) tới từng máy. Thấy Máy 2 không phản hồi hoặc trả lỗi quá 3 lần liên tiếp, nó tự gạch Máy 2 khỏi danh sách chia tải cho tới khi Máy 2 khỏe lại.",
        "focus": "Hiểu cách Bộ cân bằng tải (Load Balancer) chia đều khách vào nhiều máy chủ và tự động bỏ qua máy bị chết."
      },
      {
        "id": "s03",
        "code": "S3",
        "tag": "Scale DB",
        "title": "Database Replication (Primary-Replica)",
        "sub": "1 máy Ghi — nhiều máy Đọc + xử lý Replication Lag.",
        "glossary": [
          {
            "term": "Primary – Replica (Nhân bản DB)",
            "mean": "1 máy DB chính (**Primary**) chuyên nhận lệnh Ghi (`INSERT/UPDATE/DELETE`), đồng bộ sang nhiều máy phụ (**Replica**) chuyên nhận lệnh Đọc (`SELECT`).",
            "example": "App có 90% lượt đọc bài giảng và 10% lượt nộp bài mới → đẩy toàn bộ lệnh đọc sang 2 máy Replica để Primary rảnh tay ghi đơn!",
            "link": "Phát sinh hiện tượng Replication Lag ngay bên dưới cần xử lý khéo."
          },
          {
            "term": "Replication Lag (Độ trễ đồng bộ)",
            "mean": "Khoảng trễ vài chục đến vài trăm mili-giây từ lúc Primary ghi xong tới khi Replica chép kịp dữ liệu mới.",
            "example": "Sinh viên vừa sửa tên môn học bấm F5 ngay lập tức thấy tên cũ → khắc phục bằng Read-Your-Own-Writes (đọc tạm từ Primary vài giây sau khi vừa ghi).",
            "link": "Là bước tối ưu DB trước khi phải nghĩ tới Partitioning/Sharding (S4)."
          }
        ],
        "essence": [
          "Tách Read Replica gánh 95% lượt đọc giúp DB không nghẽn mùa thi."
        ],
        "diagram": {
          "chain": [
            {
              "title": "INSERT",
              "sub": "Primary",
              "color": "amber"
            },
            {
              "title": "Primary DB",
              "sub": "Đồng bộ",
              "color": "blue"
            },
            {
              "title": "Read Replicas",
              "sub": "Gánh SELECT",
              "color": "green"
            }
          ],
          "arrows": [
            "Ghi",
            "Sync"
          ]
        },
        "mechanics": [
          "Vừa sửa xong xem ngay → đọc tạm từ Primary để né Lag."
        ],
        "quiz": "Vừa sửa tên môn bấm F5 thấy tên cũ do Replication Lag, xử lý sao?",
        "checklist": [
          "Hiểu mô hình **Database Replication (Primary – Replica)**: 1 máy Primary chuyên nhận lệnh Ghi (`INSERT/UPDATE/DELETE`) và nhiều máy Replica chuyên nhận lệnh Đọc (`SELECT`) cho hệ thống đọc nhiều hơn ghi.",
          "Hiểu bản chất **Replication Lag** (độ trễ đồng bộ dữ liệu vài chục đến vài trăm ms từ Primary sang Replica).",
          "Biết cách xử lý lỗi *'vừa sửa tên môn bấm F5 vẫn thấy tên cũ'* (Read-your-own-writes): vừa ghi xong thì đọc tạm từ Primary trong vài giây đầu."
        ],
        "refTab": "p02_db_5c",
        "refTables": [
          "recordings"
        ],
        "lookAt": "GĐ 5: Read Replica gánh lượt đọc 4 Tab.",
        "story": {
          "problem": "Hệ thống có tỷ lệ 90% người chỉ mở vào ĐỌC bài giảng và chỉ 10% người GHI mới → 1 máy PostgreSQL duy nhất bị nghẽn CPU vì hàng nghìn lệnh `SELECT` đọc cùng lúc làm treo luôn cả lệnh ghi hóa đơn!",
          "analogy": "Giống quán trà sữa có 1 cuốn sổ công thức gốc (**Primary** — chỉ chủ quán được sửa) và photo ra 3 bản sao (**Replica**) đặt khắp bếp cho nhân viên tra cứu đọc thoải mái!"
        },
        "quizAnswer": "Áp dụng kỹ thuật **Read-Your-Own-Writes**: ngay sau khi user vừa ghi xong (trong khoảng 2–5 giây đầu, hoặc với chính màn hình chi tiết cá nhân), định tuyến tạm lệnh đọc của user đó vào **Primary** (hoặc trả luôn dữ liệu mới từ phản hồi `PUT/POST` để Frontend cập nhật UI ngay).",
        "focus": "Hiểu cách nhân bản Database (Primary ghi · Replica đọc) để gánh lưu lượng đọc gấp nhiều lần và có bản dự phòng nóng."
      },
      {
        "id": "s04",
        "code": "S4",
        "tag": "Scale DB",
        "title": "Sharding & Partitioning (Xẻ Bảng Tỷ Dòng)",
        "sub": "Cắt bảng quá khổng lồ thành nhiều mảnh theo Shard Key.",
        "glossary": [
          {
            "term": "Partitioning (Phân vùng trên 1 máy DB)",
            "mean": "Xẻ 1 bảng khổng lồ (hàng trăm triệu dòng) thành nhiều bảng con theo thời gian/khu vực ngay trên cùng 1 máy chủ DB để truy vấn chỉ quét đúng phân vùng cần thiết.",
            "example": "Chia bảng `transcript_lines` theo từng học kỳ/năm học — vẫn dùng `JOIN` và `ACID Transaction` bình thường!",
            "link": "Luôn làm Partitioning trước khi nghĩ tới Sharding tốn kém bên dưới."
          },
          {
            "term": "Sharding (Xẻ bảng ra nhiều máy DB)",
            "mean": "Chia dữ liệu theo Shard Key (VD: `user_id`) trải ra nhiều máy chủ DB vật lý độc lập. Giải quyết bài toán dữ liệu hàng TB nhưng mất `JOIN` xuyên máy và rất khó Resharding.",
            "example": "Chỉ dùng khi 1 máy DB mạnh nhất cũng không còn chứa nổi dữ liệu (VD: hệ thống hàng chục triệu người dùng).",
            "link": "Kết hợp Consistent Hashing (S9) để giảm đau khi thêm máy Shard mới."
          }
        ],
        "essence": [
          "Chỉ dùng Sharding là phương án cuối cùng khi vượt hàng trăm triệu dòng vì JOIN nhiều máy cực khó."
        ],
        "diagram": {
          "w": 780,
          "h": 205,
          "columns": [
            {
              "badge": "TRÊN 1 MÁY DB",
              "title": "Partitioning",
              "sub": "Xẻ 1 bảng tỷ dòng theo tháng",
              "sub2": "Vẫn JOIN & ACID bình thường",
              "color": "blue"
            },
            {
              "badge": "NHIỀU MÁY DB",
              "title": "Sharding",
              "sub": "Tách dữ liệu ra nhiều máy theo Key",
              "sub2": "Mất JOIN xuyên máy · Rất khó!",
              "color": "purple"
            }
          ],
          "caption": "Thứ tự tối ưu DB chuẩn: Index → Cache → Read Replica → Partitioning → bước CUỐI CÙNG mới Sharding"
        },
        "mechanics": [
          "Luôn tối ưu Index → Cache → Partition trước."
        ],
        "quiz": "Vì sao luôn tránh Sharding sớm khi dữ liệu còn nhỏ?",
        "checklist": [
          "Phân biệt **Partitioning** (chia nhỏ 1 bảng tỷ dòng thành nhiều phân vùng ngay trên 1 máy DB, ví dụ theo tháng/năm) vs **Sharding** (xẻ dữ liệu trải ra nhiều máy chủ DB độc lập theo Shard Key).",
          "Thuộc **thứ tự tối ưu DB chuẩn kỹ sư**: luôn tối ưu **Index → Cache → Read Replica → Partitioning** trước; chỉ dùng **Sharding** ở bước cuối cùng.",
          "Giải thích được nỗi đau khi Sharding sớm: mất `JOIN` xuyên máy, mất ACID Transaction đơn giản, và cực kỳ khó cân bằng lại dữ liệu (*Resharding*)."
        ],
        "refTab": "p02_db_5c",
        "refTables": [
          "transcript_lines"
        ],
        "lookAt": "Bảng `transcript_lines` phình nhanh nhất.",
        "story": {
          "problem": "Bảng `transcript_lines` phình lên 500 triệu dòng (vài trăm GB), dù đã có Index nhưng tìm kiếm vẫn chậm và 1 ổ cứng DB sắp không chứa nổi nữa!",
          "analogy": "**Partitioning** giống chia 1 cuốn sổ dày 10.000 trang thành 12 cuốn mỏng theo từng tháng đặt trên cùng 1 giá sách. **Sharding** giống chia sổ ra đặt ở 4 thư viện khác quận (ví dụ quận A giữ họ A–G, quận B giữ H–N) — mạnh nhưng cực kỳ phức tạp khi cần tra chéo!"
        },
        "quizAnswer": "Vì Sharding phá vỡ sự đơn giản của SQL: mất **`JOIN` xuyên máy**, mất **ACID Transaction đơn giản**, truy vấn tìm kiếm phải gọi khắp các shard, và sau này đổi số máy phải di chuyển dữ liệu (*Resharding*) cực kỳ rủi ro. Luôn tối ưu **Index → Cache → Read Replica → Partitioning** trước!",
        "focus": "Hiểu khi nào 1 máy Database chứa không nổi nữa và cách xẻ bảng tỷ dòng ra nhiều máy (Sharding & Partitioning)."
      },
      {
        "id": "s05",
        "code": "S5",
        "tag": "Phân tán",
        "title": "CAP Theorem (Nhất Quán vs Sẵn Sàng)",
        "sub": "Đánh đổi kinh điển CP vs AP khi đứt mạng nội bộ.",
        "glossary": [
          {
            "term": "CP (Consistency + Partition Tolerance)",
            "mean": "Khi đứt cáp mạng giữa 2 cụm dữ liệu, hệ thống chọn **nhất quán tuyệt đối**: thà tạm báo lỗi ở nhánh bị cô lập còn hơn trả dữ liệu sai lệch hoặc cho rút trùng tiền.",
            "example": "Hệ thống ngân hàng, ví điện tử, hóa đơn thanh toán VIP (`orders`).",
            "link": "Đối lập hoàn toàn với lựa chọn AP ngay bên dưới."
          },
          {
            "term": "AP (Availability + Partition Tolerance)",
            "mean": "Khi đứt cáp mạng giữa 2 cụm, hệ thống chọn **luôn sẵn sàng phục vụ**: vẫn cho người dùng xem/bấm bình thường, chấp nhận lệch số liệu vài giây rồi đồng bộ lại sau (Eventual Consistency).",
            "example": "Số lượt thích bài viết, bảng tin mạng xã hội, giỏ hàng tạm.",
            "link": "Tư duy đánh đổi cốt lõi (Trade-off) của mọi hệ thống phân tán."
          }
        ],
        "essence": [
          "Mạng giữa các máy DB đứt (P) → phải chọn CP (đúng tuyệt đối) hoặc AP (luôn trả lời)."
        ],
        "diagram": {
          "w": 780,
          "h": 205,
          "columns": [
            {
              "badge": "CHỌN CHO TIỀN BẠC",
              "title": "CP (Nhất quán chặt)",
              "sub": "Đứt cáp → thà báo lỗi còn hơn sai số",
              "sub2": "Ngân hàng · Hóa đơn VIP",
              "color": "blue"
            },
            {
              "badge": "CHỌN CHO MẠNG XH",
              "title": "AP (Luôn sẵn sàng)",
              "sub": "Đứt cáp → vẫn cho dùng, đồng bộ sau",
              "sub2": "Lượt thích · Bảng tin",
              "color": "amber"
            }
          ],
          "caption": "Khi đứt cáp mạng (P) xảy ra giữa 2 trung tâm dữ liệu, hệ phân tán BẮT BUỘC chọn đánh đổi giữa C và A"
        },
        "mechanics": [
          "Hóa đơn thanh toán luôn chọn CP."
        ],
        "quiz": "Ngân hàng chọn CP hay AP khi đứt cáp giữa 2 trung tâm dữ liệu?",
        "checklist": [
          "Hiểu chính xác 3 chữ cái của định lý **CAP**: **Consistency** (mọi máy đều thấy dữ liệu mới nhất giống nhau), **Availability** (mọi request gửi tới máy còn sống đều nhận được phản hồi), **Partition Tolerance** (hệ thống vẫn chạy khi đứt cáp mạng giữa các cụm).",
          "Hiểu vì sao trong hệ phân tán thực tế, đứt mạng (`P`) chắc chắn xảy ra nên ta chỉ được chọn đánh đổi giữa **CP** (nhất quán chặt, thà báo lỗi còn hơn sai số) vs **AP** (luôn sẵn sàng, chấp nhận lệch tạm rồi đồng bộ sau — *Eventual Consistency*).",
          "Áp dụng chọn đúng: Hóa đơn ngân hàng/thanh toán chọn **CP**; lượt thích/bảng tin mạng xã hội chọn **AP**."
        ],
        "refTab": "p02_db_5c",
        "refTables": [
          "orders"
        ],
        "lookAt": "Cụm 5 (`orders`) luôn ưu tiên CP.",
        "story": {
          "problem": "Hệ thống đặt trên 2 trung tâm dữ liệu (Hà Nội & TP.HCM), đột nhiên đứt cáp quang giữa 2 miền → nếu cho phép cả 2 bên tự ý trừ tiền ví điện tử thì khách rút 1 triệu ở cả 2 nơi thành 2 triệu; còn khóa cứng lại thì khách kêu app lỗi!",
          "analogy": "2 thủ quỹ giữ 2 cuốn sổ của cùng 1 tài khoản nhưng mất sóng điện thoại không gọi kiểm tra nhau được: chọn **CP** là thà dừng giao dịch còn hơn lệch sổ tiền; chọn **AP** là cứ bán hàng tiếp rồi tối về ghép sổ lại (lệch nhẹ chút không sao)."
        },
        "quizAnswer": "Ngân hàng bắt buộc chọn **CP (Consistency + Partition Tolerance)**! Thà tạm báo lỗi *'Hệ thống đang bảo trì, vui lòng thử lại'* ở nhánh bị cô lập còn hơn cho rút trùng tiền hoặc làm sai số dư tài khoản khách hàng.",
        "focus": "Nắm định lý CAP để biết khi mạng giữa các máy chủ bị đứt, hệ thống buộc phải ưu tiên Nhất quán (CP) hay Sẵn sàng (AP)."
      },
      {
        "id": "s06",
        "code": "S6",
        "tag": "Scale Queue",
        "title": "Message Brokers Lớn (RabbitMQ & Kafka)",
        "sub": "Khi nào cần nâng từ Redis List lên RabbitMQ (ACK/DLQ) hoặc Kafka.",
        "glossary": [
          {
            "term": "ACK (Acknowledgment — Biên nhận)",
            "mean": "Cơ chế Broker chỉ xóa tin nhắn khỏi hàng đợi SAU KHI Worker báo đã xử lý thành công — lỡ Worker sập giữa chừng thì giao lại đơn đó cho Worker khác.",
            "example": "Giống shipper giao tận tay có chữ ký biên nhận mới gạch tên đơn hàng.",
            "link": "Đi đôi với Dead-Letter Queue (DLQ) bên dưới để không bị lặp vô hạn."
          },
          {
            "term": "Dead-Letter Queue (DLQ — Ngăn cách ly đơn lỗi)",
            "mean": "Hàng đợi riêng chứa các đơn hàng bị lỗi dữ liệu độc hại (Poison Pill) thử lại 3 lần vẫn chết, để không làm tắc cả băng chuyền chính và kỹ sư mở ra sửa sau.",
            "example": "1 file ghi âm bị lỗi cấu trúc lạ làm Worker crash 3 lần → đẩy sang DLQ để 99 bài còn lại của sinh viên khác vẫn chạy băng băng!",
            "link": "Nâng cấp từ mô hình Redis Queue MVP (Bài 3.1) lên quy mô doanh nghiệp."
          }
        ],
        "essence": [
          "MVP dùng Redis List là chuẩn; rất lớn mới nâng sang RabbitMQ/Kafka."
        ],
        "diagram": {
          "w": 780,
          "h": 205,
          "columns": [
            {
              "badge": "MVP · NHỎ GỌN",
              "title": "Redis Queue (AOF)",
              "sub": "Nhẹ · Cài 1 phút · Đủ vài nghìn job",
              "sub2": "App Ghi Âm MVP",
              "color": "green"
            },
            {
              "badge": "ROUTING PHỨC TẠP",
              "title": "RabbitMQ",
              "sub": "ACK chặt · Routing nhiều nhánh · DLQ",
              "sub2": "Đơn hàng · Email",
              "color": "amber"
            },
            {
              "badge": "TRIỆU SỰ KIỆN/S",
              "title": "Apache Kafka",
              "sub": "Lưu log phát lại nhiều người đọc",
              "sub2": "Big Data · Analytics",
              "color": "purple"
            }
          ],
          "caption": "Chọn đúng công cụ theo quy mô: đừng cài Kafka cồng kềnh cho app vài trăm người khi Redis AOF đã dư sức!"
        },
        "mechanics": [
          "Không cài Kafka cho app vài trăm user."
        ],
        "quiz": "Dead-Letter Queue (DLQ) giải quyết nỗi đau gì?",
        "checklist": [
          "Phân biệt khi nào **Redis Queue** là đủ gọn (hàng trăm đến vài nghìn job/giờ) vs khi nào mới cần **RabbitMQ** (routing phức tạp, ACK chặt) hoặc **Apache Kafka** (hàng trăm nghìn sự kiện/giây, lưu log phát lại nhiều người tiêu thụ).",
          "Hiểu cơ chế **ACK (Acknowledgment)**: chỉ xóa tin nhắn khỏi hàng đợi sau khi Worker xử lý thành công (tránh mất đơn khi Worker sập giữa chừng).",
          "Hiểu vai trò của **Dead-Letter Queue (DLQ)**: cách ly các đơn lỗi độc hại thử lại 3 lần vẫn chết sang ngăn riêng để không làm tắc cả hàng đợi và giúp kỹ sư mổ xẻ lỗi sau."
        ],
        "refTab": "p01_arch",
        "refTables": [],
        "lookAt": "Tab `01` Ô 5: MVP dùng Redis Queue.",
        "story": {
          "problem": "Hệ thống lớn lên hàng trăm nghìn sự kiện/giây (log, thanh toán, email, AI), có 1 đơn hàng bị dữ liệu lỗi làm Worker cứ rút ra là crash → crash xong lại quay về đầu hàng đợi gây tắc nghẽn vô hạn cả hệ thống!",
          "analogy": "**ACK** giống ký biên nhận sau khi giao hàng xong mới gạch sổ. Còn **Dead-Letter Queue (DLQ)** giống **khu cách ly kiện hàng lỗi địa chỉ**: thử giao 3 lần không được thì ném sang kho riêng để shipper tiếp tục giao nghìn đơn khác, cuối ngày kỹ sư mở kho DLQ ra sửa!"
        },
        "quizAnswer": "**Dead-Letter Queue (DLQ)** giải quyết nỗi đau **'Poison Pill' (đơn lỗi độc hại làm kẹt cả hàng đợi)**: thay vì để 1 job lỗi thử lại vô tận gây tắc nghẽn hoặc xóa mất dấu vết lỗi, sau N lần retry thất bại job đó được đẩy vào DLQ để hệ thống chạy tiếp mượt mà và kỹ sư có thể kiểm tra/chạy bù sau.",
        "focus": "Phân biệt hàng đợi nhẹ (Redis Queue) với hệ thống truyền sự kiện khổng lồ (RabbitMQ · Kafka) cho doanh nghiệp lớn."
      },
      {
        "id": "s07",
        "code": "S7",
        "tag": "Chống sập",
        "title": "Circuit Breaker (Cầu Dao Tự Ngắt)",
        "sub": "Tự ngắt lời gọi đối tác đang treo để chống chết chùm.",
        "glossary": [
          {
            "term": "Circuit Breaker (Cầu dao tự ngắt)",
            "mean": "Mẫu bảo vệ chống chết chùm (Cascading Failure) gồm 3 trạng thái: **Closed** (bình thường) → **Open** (ngắt mạch, trả lỗi nhanh Fail Fast khi đối tác chết) → **Half-Open** (thử thả vài request thăm dò xem đối tác sống lại chưa).",
            "example": "API LLM bên ngoài đột nhiên treo 60s → sau 5 lần lỗi liên tiếp, cầu dao nhảy sang `Open` trả lỗi ngay trong 5ms để cứu toàn bộ FastAPI không bị treo theo!",
            "link": "Nâng cấp lớp phòng thủ Timeout/Retry đã học ở Bài 3.3."
          }
        ],
        "essence": [
          "Đối tác treo 60s → cầu dao mở (Open) báo lỗi nhanh 1ms để không treo chết chùm cả App."
        ],
        "diagram": {
          "chain": [
            {
              "title": "Closed",
              "sub": "Bình thường",
              "color": "green"
            },
            {
              "title": "Open (Ngắt)",
              "sub": "Chặn nhanh 1ms",
              "color": "rose"
            },
            {
              "title": "Half-Open",
              "sub": "Thăm dò lại",
              "color": "amber"
            }
          ],
          "arrows": [
            "Lỗi >5",
            "Sau 30s"
          ]
        },
        "mechanics": [
          "Ngăn hiệu ứng domino (Cascading Failure)."
        ],
        "quiz": "Nếu API LLM ngoài treo 60s mà không có Circuit Breaker, Server sẽ bị gì?",
        "checklist": [
          "Hiểu hiệu ứng domino (**Cascading Failure**): khi 1 dịch vụ bên ngoài (như API LLM) bị treo 60s làm nghẽn toàn bộ luồng xử lý và kéo sập luôn Backend chính.",
          "Thuộc **3 trạng thái của Circuit Breaker (Cầu dao tự ngắt)**: **Closed** (bình thường) → **Open** (ngắt mạch, trả lỗi nhanh *Fail Fast* không gọi sang dịch vụ chết nữa) → **Half-Open** (thả 1 vài request thăm dò xem đối tác sống lại chưa).",
          "Biết kết hợp Circuit Breaker với Timeout, Retry có giới hạn và Fallback (phương án dự phòng khi cầu dao nhảy)."
        ],
        "refTab": "p01_arch",
        "refTables": [],
        "lookAt": "Tab `01` Ô 9: Bọc dịch vụ ngoài.",
        "story": {
          "problem": "API của bên thứ 3 (như OpenAI/Gemini hoặc cổng thanh toán) đột nhiên bị chậm treo 60 giây mới báo lỗi → hàng trăm request trên FastAPI đứng kẹt chờ theo, cạn sạch luồng xử lý và kéo sập luôn cả tính năng đăng nhập không liên quan!",
          "analogy": "**Circuit Breaker** chính là **cầu dao điện chống giật trong nhà**: thấy ổ cắm phòng bếp chập cháy là cầu dao tự nhảy ngắt mạch (`Open`) ngay lập tức để cứu cả ngôi nhà không cháy lan, lát sau mới bật thử (`Half-Open`) xem hết chập chưa!"
        },
        "quizAnswer": "Các luồng xử lý (worker threads/connections) của Server sẽ bị giữ chặt 60 giây cho mỗi khách hàng → chỉ vài chục khách gọi cùng lúc là cạn sạch tài nguyên, gây ra **hiệu ứng domino (Cascading Failure)** làm sập toàn bộ Server kể cả các API khác.",
        "focus": "Hiểu cơ chế Cầu dao tự ngắt (Circuit Breaker) giúp 1 dịch vụ hỏng không kéo sập dây chuyền cả hệ thống lớn."
      },
      {
        "id": "s08",
        "code": "S8",
        "tag": "Kiến trúc lớn",
        "title": "Modular Monolith vs Microservices",
        "sub": "Tránh bẫy tách Microservices quá sớm khi team ít người.",
        "glossary": [
          {
            "term": "Modular Monolith (Nguyên khối chia module sạch)",
            "mean": "1 kho mã nguồn, 1 Database nhưng chia thư mục/module nghiệp vụ rạch ròi (Auth · Recordings · AI · Payments). Triển khai siêu nhanh, rẻ, ACID đơn giản — chuẩn mực cho MVP & team dưới 10 người.",
            "example": "Chính là kiến trúc FastAPI hiện tại của App Ghi Âm: 1 repo gọn gàng nhưng chia rõ từng router/service theo 5 Cụm DB!",
            "link": "Khi team phình to lên 50+ người mới cân nhắc tách sang Microservices bên dưới."
          },
          {
            "term": "Microservices & API Gateway",
            "mean": "Tách hệ thống thành nhiều dịch vụ nhỏ deploy độc lập, **mỗi dịch vụ sở hữu 1 Database riêng**, đứng sau 1 cửa vào chung là **API Gateway** (gom Auth, Rate Limit, điều hướng).",
            "example": "Shopee, Grab tách Payment Service, Ride Service, Chat Service để hàng trăm kỹ sư deploy không giẫm chân nhau.",
            "link": "Tránh bẫy Over-engineering (Bài 0.3): đừng tách Microservices quá sớm!"
          }
        ],
        "essence": [
          "Luôn bắt đầu bằng Modular Monolith (1 FastAPI + 1 Worker); chỉ tách Microservices khi team quá đông."
        ],
        "diagram": {
          "w": 780,
          "h": 205,
          "columns": [
            {
              "badge": "CHỌN CHO MVP / TEAM NHỎ",
              "title": "Modular Monolith",
              "sub": "1 Repo · 1 DB · Chia module sạch",
              "sub2": "Nhanh · Rẻ · ACID đơn giản",
              "color": "green"
            },
            {
              "badge": "TEAM LỚN 50+ NGƯỜI",
              "title": "Microservices",
              "sub": "Nhiều dịch vụ · Mỗi service 1 DB riêng",
              "sub2": "Độc lập deploy · Vận hành nặng",
              "color": "purple"
            }
          ],
          "caption": "Đừng tách 6 Microservices khi mới có 1–2 người code — bắt đầu bằng Modular Monolith sạch sẽ là chuẩn Senior!"
        },
        "mechanics": [
          "Mỗi Microservice phải có DB riêng."
        ],
        "quiz": "Tại sao dự án solo KHÔNG nên tách 6 Microservices ngay từ MVP?",
        "checklist": [
          "Phân biệt **Modular Monolith** (1 mã nguồn, 1 DB nhưng chia thư mục/module rạch ròi, triển khai đơn giản) vs **Microservices** (tách thành nhiều dịch vụ độc lập, mỗi dịch vụ sở hữu **Database riêng**).",
          "Hiểu vai trò của **API Gateway** trong kiến trúc Microservices (cửa vào duy nhất gom Auth, Rate Limit, định tuyến request tới đúng service).",
          "Giải thích được vì sao dự án solo/team nhỏ (<10 người) **KHÔNG được tách Microservices ngay từ MVP** (chi phí vận hành, debug phân tán, mạng chậm và mất ACID xuyên service)."
        ],
        "refTab": "p01_arch",
        "refTables": [],
        "lookAt": "App Ghi Âm chuẩn Modular Monolith.",
        "story": {
          "problem": "Team có đúng 1–2 người nhưng lại tách app thành 6 Microservices riêng biệt (Auth Service, Audio Service, Payment Service...) → sửa 1 tính năng nhỏ phải deploy 4 repo, gọi nhau qua mạng bị lỗi khó debug, tốn gấp 4 lần RAM server!",
          "analogy": "**Modular Monolith** giống 1 nhà hàng có 1 tòa nhà nhưng chia rõ khu Bếp – Quầy Bar – Thu Ngân (1 chủ quản lý siêu gọn). **Microservices** giống tách thành 6 công ty con ở 6 tòa nhà khác nhau — chỉ hợp khi bạn đã có 50+ nhân viên chia nhiều team độc lập!"
        },
        "quizAnswer": "Vì Microservices đẻ ra chi phí vận hành khổng lồ (mạng chậm giữa các service, mất ACID Transaction đơn giản, phải quản lý nhiều DB, deploy/logging phân tán phức tạp). Dự án solo/team nhỏ dùng **Modular Monolith** (chia module code sạch trong 1 repo + 1 DB) sẽ chạy nhanh, rẻ và dễ bảo trì gấp nhiều lần.",
        "focus": "Biết khi nào nên giữ 1 ứng dụng gọn sạch (Modular Monolith) và khi nào đội ngũ đủ lớn mới tách thành Microservices."
      },
      {
        "id": "s09",
        "code": "S9",
        "tag": "Scale Cache/Edge",
        "title": "Consistent Hashing & CDN Toàn Cầu",
        "sub": "Vòng băm nhất quán giúp thêm/bớt máy Cache không làm bay sạch dữ liệu + Mạng CDN Edge toàn cầu.",
        "glossary": [
          {
            "term": "Consistent Hashing & Virtual Nodes",
            "mean": "Xếp các máy Cache/Shard lên 1 vòng tròn băm (kèm nhiều nút ảo Virtual Nodes cho mỗi máy để chia tải đều) sao cho khi thêm/bớt 1 máy, chỉ ~`1/N` dữ liệu phải dịch chuyển thay vì vứt sạch cả cụm Cache như phép `% N`.",
            "example": "Thêm máy Redis thứ 4 vào cụm 3 máy mà 75% dữ liệu đang cache vẫn giữ nguyên vị trí không đánh sập DB!",
            "link": "Giải quyết trực tiếp bài toán mở rộng Redis Cache (Bài 2.4) và Sharding (S4)."
          },
          {
            "term": "Edge CDN Toàn Cầu",
            "mean": "Mạng hàng trăm trạm máy chủ biên đặt gần người dùng khắp thế giới để phát nội dung tĩnh/âm thanh/video với độ trễ chỉ vài chục mili-giây.",
            "example": "Cloudflare Edge cache trang Web Chia Sẻ bài giảng ngay tại trạm Hà Nội / TP.HCM thay vì phải đi vòng sang máy chủ Singapore/Mỹ.",
            "link": "Mở rộng sâu từ khái niệm CDN ở Bài 1.5."
          }
        ],
        "essence": [
          "Nếu chia 3 máy Redis bằng `hash(key) % 3`, lúc máy 3 chết đổi thành `% 2` sẽ làm 80% khóa bị lệch máy gây bão Cache Miss sập DB — Consistent Hashing giải quyết triệt để bài toán này!"
        ],
        "diagram": {
          "chain": [
            {
              "title": "hash % N (Gãy)",
              "sub": "Chết 1 máy bay 80% Cache",
              "color": "rose"
            },
            {
              "title": "Vòng Tròn Băm",
              "sub": "Virtual Nodes đều tải",
              "color": "blue"
            },
            {
              "title": "Thêm/Bớt Máy",
              "sub": "Chỉ dời ~1/N khóa!",
              "color": "green"
            }
          ],
          "arrows": [
            "Nâng cấp",
            "An toàn"
          ]
        },
        "mechanics": [
          "Thêm Virtual Nodes (mỗi máy đặt nhiều điểm ảo trên vòng tròn) để chống lệch tải (Hotspot)."
        ],
        "quiz": "Vì sao công thức `hash(key) % N` lại trở thành thảm họa khi bạn thêm máy Cache thứ 4 vào cụm 3 máy?",
        "checklist": [
          "Giải thích được thảm họa của công thức chia dư **`hash(key) % N`**: chỉ cần thêm/bớt 1 máy Cache là ~75–90% key bị đổi chỗ, gây hụt Cache hàng loạt làm sập DB.",
          "Hiểu cơ chế vòng tròn **Consistent Hashing**: khi thêm/bớt 1 máy, chỉ khoảng `1/N` dữ liệu phải dịch chuyển sang máy kế bên.",
          "Hiểu vai trò của **Virtual Nodes (Nút ảo)**: đặt nhiều điểm ảo cho mỗi máy vật lý trên vòng tròn để chia tải đều, chống điểm nóng (**Hotspot**).",
          "Hiểu cách **Edge CDN toàn cầu** đưa nội dung tĩnh/video tới trạm gần người dùng nhất để giảm độ trễ xuyên lục địa."
        ],
        "refTab": "p08_deploy",
        "refTables": [],
        "lookAt": "GĐ 5: Khi mở rộng cụm nhiều Redis Cache & Web Chia Sẻ toàn quốc.",
        "story": {
          "problem": "Bạn có 3 máy Redis Cache chia dữ liệu bằng công thức `hash(key) % 3`. Khi đông khách quá bạn thêm máy thứ 4 (`% 4`) → đột nhiên ~75% dữ liệu bị tính ra số máy khác, Cache hụt đồng loạt dội thẳng xuống đánh sập Database!",
          "analogy": "**Consistent Hashing** giống xếp các máy Cache ngồi quanh 1 chiếc bàn tròn: thêm 1 người mới chen vào bàn thì chỉ người ngồi ngay cạnh chia lại 1 phần bát đĩa, tất cả những người còn lại trên bàn giữ nguyên chỗ không bị xáo trộn!"
        },
        "quizAnswer": "Vì khi đổi mẫu số từ `% 3` sang `% 4`, kết quả phép chia dư của phần lớn key đều thay đổi → gần như toàn bộ yêu cầu đều đi tìm sai máy Cache (**Cache Miss hàng loạt**), dồn toàn bộ tải đọc thẳng xuống đánh sập Database chính.",
        "focus": "Hiểu thuật toán Consistent Hashing giúp thêm/bớt máy Cache không bị mất sạch dữ liệu và cách CDN phủ toàn cầu."
      },
      {
        "id": "s10",
        "code": "S10",
        "tag": "Phân tán",
        "title": "Distributed ID (UUID vs Snowflake) & Thuật Toán Rate Limiter",
        "sub": "Sinh mã ID không trùng trên 100 máy song song & chọn thuật toán chặn spam (Token Bucket vs Sliding Window).",
        "glossary": [
          {
            "term": "UUIDv7 & Snowflake ID",
            "mean": "Khóa chính phân tán 64–128 bit có gắn mốc thời gian tăng dần ở phần đầu: nhiều máy sinh đồng thời không bao giờ trùng, lại nối thẳng vào cuối B-Tree Index nên ghi nhanh hơn hẳn UUIDv4 ngẫu nhiên.",
            "example": "Twitter/Discord dùng Snowflake ID cho hàng tỷ tin nhắn; PostgreSQL hiện đại ưu tiên `UUIDv7` cho bảng lớn hàng chục triệu dòng.",
            "link": "Nối thẳng vào kiến thức B-Tree Index ở Bài 2.4."
          },
          {
            "term": "Token Bucket (Xô tích xu)",
            "mean": "Thuật toán Rate Limiter đổ xu vào xô theo tốc độ cố định (VD: 10 xu/giây, xô chứa tối đa 20 xu). Mỗi request tốn 1 xu → cho phép khách bấm dồn vài lượt ngắn mượt mà nhưng chặn đứng spam dài hạn.",
            "example": "Chính là cơ chế đằng sau `limit_req` của Nginx đứng trước cổng `:443`!",
            "link": "Đi đôi với Sliding Window ngay bên dưới để bảo vệ 2 tầng (Bài 4.3)."
          },
          {
            "term": "Sliding Window (Cửa sổ trượt)",
            "mean": "Thuật toán đếm tần suất bằng khung thời gian trượt mượt theo từng giây (VD: 60 giây gần nhất), diệt sạch lỗ hổng 'lách cuối phút' của Fixed Window.",
            "example": "Dùng Redis đếm chính xác hạn mức gọi API hoặc số bài tải lên theo từng `user_id`.",
            "link": "Nâng cấp từ kiến thức Rate Limiting 2 tầng ở Bài 4.3."
          }
        ],
        "essence": [
          "Ở quy mô 1 DB (như MVP), `UUID` là quá đủ. Khi Sharding nhiều máy DB, `UUIDv4` ngẫu nhiên làm B-Tree Index bị xáo trộn — hệ thống lớn đổi sang `UUIDv7` hoặc **Snowflake ID** tăng dần theo thời gian!",
          "Với Rate Limiter: **Token Bucket** mượt và chịu được cú bấm dồn hợp lệ, còn **Sliding Window** trên Redis chính xác tuyệt đối không bị lách qua ranh giới chuyển phút."
        ],
        "diagram": {
          "w": 780,
          "h": 205,
          "columns": [
            {
              "badge": "KHÓA CHÍNH PHÂN TÁN",
              "title": "UUIDv7 / Snowflake",
              "sub": "Tăng dần theo thời gian · Duy nhất",
              "sub2": "Thân thiện B-Tree Index",
              "color": "blue"
            },
            {
              "badge": "CHẶN SPAM MƯỢT",
              "title": "Token Bucket",
              "sub": "Tích xu theo giây · Cho bùng nổ ngắn",
              "sub2": "Nginx limit_req",
              "color": "green"
            },
            {
              "badge": "ĐẾM HẠN MỨC CHÍNH XÁC",
              "title": "Sliding Window",
              "sub": "Cửa sổ trượt · Chống lách cuối phút",
              "sub2": "Redis Free/VIP Quota",
              "color": "amber"
            }
          ],
          "caption": "2 kỹ thuật xương sống ở quy mô lớn: Sinh ID không phân mảnh Index & Thuật toán chống spam chính xác"
        },
        "mechanics": [
          "MVP dùng Nginx `limit_req` (Leaky/Token Bucket) + Redis Fixed/Sliding Window cho tài khoản Free."
        ],
        "quiz": "Tại sao `UUIDv7` hoặc `Snowflake ID` lại thân thiện với B-Tree Index hơn `UUIDv4` ngẫu nhiên?",
        "checklist": [
          "Phân biệt 3 kiểu sinh khóa chính phân tán: **Auto-Increment** (dễ lộ số lượng, đụng độ khi nhiều máy ghi) · **UUIDv4** (ngẫu nhiên hoàn toàn, gây phân mảnh B-Tree Index) · **UUIDv7 / Snowflake ID** (64-bit có mốc thời gian tăng dần, vừa duy nhất toàn cục vừa thân thiện B-Tree Index).",
          "Phân biệt 3 thuật toán **Rate Limiter** cốt lõi: **Fixed Window** (đơn giản nhưng dính lỗi tăng vọt gấp đôi ở ranh giới phút) · **Sliding Window** (mượt & chính xác hơn) · **Token Bucket** (cho phép bùng nổ ngắn có kiểm soát — dùng rộng rãi ở Nginx/API Gateway).",
          "Biết cách chọn thực chiến cho App Ghi Âm: Nginx `limit_req` (Token/Leaky Bucket) ở cửa + Redis Sliding/Fixed Window đếm hạn mức tháng theo `user_id`."
        ],
        "refTab": "p01_arch",
        "refTables": [],
        "lookAt": "Tab `01` (Nginx Rate Limit) & Tab `02` (PK UUID trên 19 bảng).",
        "story": {
          "problem": "1) Dùng `UUIDv4` ngẫu nhiên hoàn toàn làm khóa chính bảng trăm triệu dòng khiến B-Tree Index bị chèn nhảy cóc khắp nơi làm chậm tốc độ ghi. 2) Rate Limiter đếm theo phút cố định bị hacker lách: gửi 100 request ở giây thứ 59 + 100 request ở giây thứ 01 = 200 request trong 2 giây!",
          "analogy": "**UUIDv7 / Snowflake ID** giống đánh số hồ sơ có **kèm ngày giờ ở đầu** (`20261222-...`) nên hồ sơ mới luôn xếp gọn vào cuối tủ (không phải lật tung tủ nhét chen vào giữa như UUIDv4). Còn **Token Bucket** giống cái xô tích xu theo giây: cho phép khách dùng dồn vài lượt ngắn mà vẫn giữ tốc độ trung bình an toàn!"
        },
        "quizAnswer": "Vì `UUIDv7` và `Snowflake ID` có **mốc thời gian tăng dần ở phần đầu**, nên dòng mới luôn được nối thẳng vào **cuối cây B-Tree Index** (ghi tuần tự siêu nhanh, ít phân mảnh trang nhớ). Ngược lại, `UUIDv4` ngẫu nhiên buộc DB chèn nhảy cóc vào giữa cây gây xé trang nhớ (*Page Split*) làm chậm ghi và phình Index.",
        "focus": "Hiểu cách sinh mã ID không trùng trên nhiều máy (UUID vs Snowflake) và 4 thuật toán giới hạn tốc độ (Rate Limiter)."
      }
    ],
    "summary": {
      "keywords": [
        "Scale Up vs Scale Out",
        "Load Balancer (Round Robin · Least Conn)",
        "Primary–Replica & Replication Lag",
        "Partitioning vs Sharding",
        "CAP Theorem (CP vs AP)",
        "RabbitMQ / Kafka (ACK · DLQ)",
        "Circuit Breaker (Closed · Open · Half-Open)",
        "Modular Monolith vs Microservices",
        "Consistent Hashing & Virtual Nodes",
        "Edge CDN",
        "UUIDv7 / Snowflake ID",
        "Token Bucket & Sliding Window"
      ],
      "takeaways": [
        "Biết lộ trình mở rộng khi hệ thống bùng nổ từ nghìn lên hàng triệu người dùng mà không đánh sập DB hay gây chết chùm.",
        "Sẵn sàng trả lời các câu hỏi System Design kinh điển trong phỏng vấn Backend / AI Engineer cấp Senior."
      ],
      "deliverables": "Nắm trọn bộ công cụ mở rộng cho GĐ 5 sau khi vận hành ổn định MVP.",
      "officialTabs": "Mở rộng sau MVP (GĐ 5 · Phỏng vấn Senior)"
    }
  }
];
