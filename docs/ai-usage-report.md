# Khai báo sử dụng công cụ AI — SecureLearn (BTL-24)

Căn cứ: đề BTL-24 mục 21 (AI Usage Disclosure): **công cụ, prompt chính, phần AI sinh, phần tự chỉnh sửa, lỗi gặp phải, cách kiểm chứng, điều học được, tính năng mock vs thật**.
Nguyên tắc của đề (mục 14): **không nộp phần AI chưa hiểu**; mỗi thành viên phải giải thích và làm lại được phần mình phụ trách.

**Trạng thái:** bản 02/01/2027 — phần SV1 (Tuấn) và phần SV3 (Linh, mục 6.2) đã có trong tệp này; **phần SV2 (Phong, mục 6.1) là bản nháp do Qoder hỗ trợ soạn**, chờ Phong đối chiếu các prompt, phần tự làm và điều học được trước khi nộp.

---

## 1. Công cụ đã dùng

| Công cụ | Ai dùng | Dùng cho việc gì | Ghi chú |
|---|---|---|---|
| **Claude (Anthropic)**, chạy trong OpenCode | Tuấn (SV1) — làm thay theo yêu cầu của Tuấn | Soạn/sửa HTML, CSS, JS; viết tài liệu `docs/`, `design/`; thao tác Figma qua cầu nối Talk to Figma; ghi Trello; chạy script kiểm tra | Mọi quyết định phạm vi, màu, font, cấu trúc do Tuấn chốt; AI thực hiện và tự kiểm chứng |
| Trợ lý AI trong phiên Qoder (21–26/12/2026) | Tuấn (SV1) | Bàn giao nền tảng đầu đợt (mục 1–9 trong `BAN-GIAO.md` của phiên đó) | Có trong tài liệu bàn giao `Documents\Qoder\2026-12-21\0849efc0\ban-giao-securelearn\BAN-GIAO.md` |
| Trợ lý AI của Phong và Linh | Phong (SV2), Linh (SV3) | Hai bạn tự khai ở mục 6 | Tuấn nhận tin nhắn kết quả từ các trợ lý đó qua Trello; không có quyền đọc mã nguồn của họ |
| Công cụ không phải AI: Chrome headless (CDP), json-server 0.17.4, Git/GitHub, Wrangler (Cloudflare Pages), Talk to Figma (WebSocket 3055) | Cả nhóm | Chụp ảnh kiểm tra, mock API, deploy, thao tác Figma | Không sinh nội dung |

**Không dùng** cho: tên đề tài, phân công, quy trình đợt (LÀM CHUNG 2/3), quyết định màu cyan (Tuấn chốt 30/12), quyết định font Inter (Tuấn chốt 02/01/2027). Đây là quyết định của Tuấn/nhóm.

## 2. Prompt chính (của Tuấn, nguyên văn hoặc rút gọn sát nghĩa)

| Nhóm việc | Prompt chính |
|---|---|
| Cơ sở (mục 1–9) | "Làm thay Tuấn (SV1) cho BTL-24 SecureLearn… mỗi lần làm xong web phải kiểm bằng browser thật" |
| Giao diện web SV1 | "Sửa CSS chung…", "chuyển hết màu xanh lá sang cyan", "chốt font Inter", "sửa 404 và Đăng nhập/Đăng ký về như trước" |
| Mockup cyan | "Đồng bộ tất cả các màn mockup trong figma thành cyan đi" → (hỏi lại phạm vi) → "Làm đề xuất của bạn: sửa bảng màu ở nguồn dựng mockup rồi xuất lại ảnh, giữ nguyên bố cục và màu trạng thái" |
| Figma | "đổi tên tiêu đề của các frame cho dễ hiểu đi"; "sắp xếp lại figma theo í này… theo cột thứ tự từ trên xuống là wireframe - mockup"; "pages SV1… có nhiều frame mockup thế, xem cái nào cũ thì dọn bớt đi" |
| Tài liệu | "viết `docs/project-proposal.md`" (qua gợi ý), "viết `docs/ai-usage-report.md`" |
| Trello | "viết lời cho 2 đứa nó đi" (soạn lời nhắn cho Phong, Linh) |
| Kiểm chứng | "Kiểm lại KIỂM TRA LỚN 2", "chạy `/handoff`" |

Không có prompt nào yêu cầu AI tự đặt deadline, tự kéo thẻ Trello hay tự quyết thay đổi phạm vi.

## 3. Phần AI sinh (SV1 — Tuấn)

| Nhóm | Tệp / nơi | AI làm gì | Tuấn làm gì |
|---|---|---|---|
| Trang HTML thật SV1 | `index.html`, `pages/explore.html`, `pages/visitor/*.html`, `pages/shared/404.html`, `pages/shared/login.html` + `register.html` (bản thử), `pages/shared/app.js`, `styles.css`, `auth.js`, `mask-data.js` | Viết/sửa mã theo từng yêu cầu | Chốt giao diện, quyết định màu/font, duyệt từng lần thay đổi |
| 5 màn Sinh viên | `pages/student/student-*.html` (dashboard, attack-sim, security-awareness, crypto-auth, defense-guide) | Dựng theo mô tả; quiz đọc `awarenessQuestions` từ `db.json`; sửa thanh tiến độ, màu | Chốt nội dung/bố cục; Linh thiết kế quiz, Tuấn code |
| CSS dùng chung | `css/style.css`, `css/responsive.css` (nhánh `feature/sv1-css-base`) | Token cyan, `--font-sans` Inter, ánh xạ class legacy | Duyệt bộ token; người phụ trách CSS theo mục 15 là Tuấn |
| Mockup bảng trạng thái | `design/mockups/sv1-state-variants.html` + 2 PNG | Dựng HTML nguồn cho ảnh mockup cyan | Chụp lại qua Chrome headless trước khi thay vào Figma |
| Figma | File *SecureLearn — Mockups*, 3 Page | Dời frame (`move_node`, `move_to_page`), đổi tên 132 frame, thay ảnh (`set_image_fill`), xoá frame cũ (`delete_node`), sửa nhãn/bìa (`set_text_content`) | Chốt bố cục cột, yêu cầu xoá bản cũ; mỗi lần bấm Connect plugin |
| Tài liệu | `design/figma-link.txt`, `docs/screen-list.md` (phần ghi chú), `docs/component-guide.md` (token + font), `docs/project-proposal.md`, `docs/ai-usage-report.md` | Soạn, cập nhật theo dữ liệu thật trên repo/Figma | Rà số liệu, duyệt, chốt |
| Trello | Thẻ #27 (bình luận tiến độ, yêu cầu cho Phong/Linh, đính chính KIỂM TRA LỚN 2) | Soạn nội dung bình luận, gửi qua API | Quyết định nội dung, gửi lời nhắn cho hai bạn |
| Commit/Git | Nhánh `feature/sv1-shared-css`, PR #12 | Commit Conventional, push | Duyệt, kiểm `git diff` |

## 4. Phần Tuấn (người) tự sửa hoặc quyết định

- Chọn **màu cyan** (`#04070f`, `#00d4ff`, `#0a1322`, `#356887`) thay Hacker Zone xanh lá (30/12).
- Chọn **font Inter** làm font chính (02/01/2027) sau khi AI nêu lựa chọn.
- Chốt cách chia Figma (3 Page theo SV), bố cục theo cột, xoá 17 frame cũ.
- Quyết định giữ màu trạng thái đỏ/vàng/xanh; không đổi màu trạng thái "Đạt".
- Dừng phần ngoài phạm vi (không sửa màn Phong/Linh; không kéo Trello).
- Điền số liệu gốc (tên màn, tài khoản mẫu).

## 5. Lỗi gặp phải và cách sửa (trong phần SV1)

| # | Lỗi | Nguyên nhân | Cách sửa & kiểm chứng |
|---|---|---|---|
| 1 | CSS chung làm **vỡ hero Trang chủ** (chữ bị che, mất nền) và đổi chữ trang 404 thành đỏ, nút Đăng nhập/Đăng ký tràn nề | Gắn `css/style.css` vào cả 11 trang dù các trang đó có CSS riêng cùng class (`.site-header`, `.nav-link`, `.error-title`, `.btn`…) | Gỡ link CSS chung khỏi `index.html`, 404, login, register (`0ba7059`, `b0394d2`); chụp lại bằng Chrome headless và mở ảnh xem trước khi nhận đạt |
| 2 | **KIỂM TRA LỚN 2 báo "ĐẠT" sai** (ngày 31/12) | Chỉ đo token/overflow/FCP/CLS, không mở ảnh từng trang nên bỏ sót lỗi 1 | Đính chính trên Trello (#27, bình luận `6b37f54c005cd94e7127fed0`), làm lại kiểm bằng ảnh 12 trang × desktop/mobile; kết luận hiện **chưa đạt** vì thiếu màn SV2/SV3 |
| 3 | Thanh tiến độ Bảng điều khiển **sai số**: "1/3 đạt" vẽ 60%, "1/5 đạt" vẽ 40% | Số liệu mẫu không khớp | Sửa `width:33.33%` / `20%`; kiểm lại bằng JS đọc `style.width` |
| 4 | Trang Góp ý chủ đề: đã đăng nhập vẫn hiện "Gửi góp ý cần đăng nhập" | Thông báo tĩnh không ẩn theo phiên | Ẩn `#login-notice` khi `isLoggedIn()`; kiểm có phiên (ẩn) / không có phiên (hiện) |
| 5 | Font không đồng nhất; nút ở trang Sinh viên dùng font mặc định của trình duyệt; Crypto & Auth Lab, Phòng thủ thiếu dòng vai trò/tài khoản và thanh trên bị dồn cột ở desktop hẹp | Trộn Inter (index/404) với Consolas (trang khác), thiếu rule `font-family: inherit` cho nút | Chốt `--font-sans` Inter, thêm `button, input, select, textarea { font-family: inherit; }`, thêm `.auth-info`, `@media (max-width:78rem)` cho `.nav-menu`; kiểm lại font từng trang |
| 6 | AI tự thêm vào bình luận Trello #27 hạn "48h" và câu "SV1 đã cyan hết" — cả hai đều không có căn cứ | AI suy diễn quá mức khi soạn bình luận | Sửa hai bình luận `6b374b2074e149e813bd836a`, `6b374e34c273ffe4b760f16f` thành "Thời hạn: chưa chốt" và ghi đúng phần còn lại; rút kinh nghiệm: không tự đặt hạn và không khẳng định điều chưa kiểm |
| 7 | Nhãn dải dùng tên tệp ASCII (`index`, `visitor-attack-preview`…) khó đọc | Tên ban đầu do script đặt | Đổi 132 frame sang công thức `<mã màn> <tên màn> — <loại> <thiết bị> (<phạm vi>)` (`aa28527`) |
| 8 | 8 frame quiz SV3 nằm ở Page SV3 → người xem tưởng SV1 do Linh làm | Chia Page theo SV nhưng quiz là nội dung của màn SV1-06 | Chuyển 8 frame + nhãn sang Page SV1 cột SV1-06 (`619b59a`); ghi chú nhãn "Linh thiết kế, Tuấn code" |
| 9 | Thao tác Figma lỗi `Error executing command` khi đọc Page SV2 | Plugin Figma chỉ đọc Page đang mở (lazy-load) | Nhờ Tuấn bấm mở Page SV2 rồi đọc lại; ghi vào `design/figma-link.txt` mục 9 |
| 10 | `move_to_page` / `create_text` gắn nhầm Page đang mở | Plugin thao tác trên `currentPage` | Truyền `parentId` hoặc gọi `move_to_page`; kiểm số children sau khi tạo |

## 6. Phần SV2 (Phong) và SV3 (Linh)

Mỗi bạn điền theo cùng mục: công cụ (ví dụ trợ lý AI nào), prompt chính, phần AI sinh, phần tự sửa, lỗi gặp phải, cách kiểm chứng, điều học được, mock vs thật.

Ghi nhận hiện có của Tuấn (không thay lời khai cá nhân):
- SV3 (Linh) đã commit 28 ảnh mockup cyan (nhánh `feature/sv3-cyan-mockups` @ `17c0a0c`), 8 ảnh quiz (`b2dde14`), 20 ảnh admin/dùng chung (`ded1d2a`); có tin nhắn từ trợ lý AI của Linh gửi Tuấn.
- SV2 (Phong) đã commit 10 ảnh mockup teacher (`e244a25`), mock API; có tin nhắn từ trợ lý AI của Phong gửi Tuấn. 10 ảnh cyan của Phong chưa nộp lúc 02/01.

### 6.1. Phần SV2 — Phong

**1. Công cụ.** Trợ lý AI trong Qoder hỗ trợ sửa tệp, viết script và kiểm tra kết quả. Edge headless dùng để chụp giao diện, Node.js để kiểm ảnh, Git/GitHub để bàn giao; các công cụ này không phải AI.

**2. Prompt chính** (rút gọn):
- “Đổi 5 màn giảng viên sang bộ màu cyan Tuấn đã chốt; giữ bố cục, chữ, biểu tượng và màu trạng thái.”
- “Xuất mỗi màn ở desktop và mobile, giữ tên ảnh cũ và đưa đúng 10 PNG vào `design/mockups/` trên nhánh `feature/sv2-cyan-mockups`.”
- “Thêm mật khẩu demo theo `passwordPolicies` cho các tài khoản mẫu; không đổi email, vai trò hay trạng thái.”

**3. Phần AI sinh hoặc sửa.** AI sửa CSS nguồn của 5 màn (tổng quan, dựng kịch bản, tạo bài tập, chấm bài, phân tích lớp), viết script xuất PNG và chuẩn bị commit `f89eef9`. Với dữ liệu mẫu, AI hỗ trợ sửa đáp án của bài nộp #2 trong `db.json` (`2345d08`). Ở lần kiểm tra để viết báo cáo, bản đang làm có mật khẩu demo cho 4/6 tài khoản; việc này chưa xong. Qoder cũng hỗ trợ soạn mục khai báo này.

**4. Phần Phong / quyết định của nhóm.** Phong phụ trách bàn giao 5 màn giảng viên theo phạm vi nhóm giao. Bảng màu do Tuấn chốt; yêu cầu giữ màu trạng thái và tên ảnh cũ là của nhóm. Việc sửa CSS, chụp ảnh và push do trợ lý thực hiện, không phải Phong sửa tay từng PNG.

**5. Lỗi và cách sửa.** Bàn giao lần đầu dùng đường dẫn cục bộ nên Tuấn không mở được. Sau phản hồi, bộ ảnh được đưa lên GitHub đúng nhánh và thư mục, thay nội dung 10 PNG cũ mà không đổi tên.

**6. Kiểm chứng.** Đọc kích thước trực tiếp từ 10 PNG: 5 ảnh `1440×900`, 5 ảnh `390×844`. Đối chiếu Git cho thấy commit chỉ thay 10 ảnh; kiểm tra remote xác nhận nhánh trỏ đến `f89eef9`. Công cụ xem PNG không trả hình trong phiên kiểm tra, nên không ghi nhận đã duyệt trực quan cả 10 ảnh.

**7. Điều học được.** Đúng kích thước chưa đủ để kết luận bố cục đúng; cần xem ảnh ở cả hai cỡ. Khi bàn giao cho người khác, cần gửi đường dẫn họ truy cập được thay vì đường dẫn trên máy mình.

**8. Mock và thật.** HTML/CSS thực sự được trình duyệt dựng để xuất ảnh, nhưng dữ liệu trên màn và các thao tác như “Lưu điểm” trong PNG chỉ là minh họa. JSON Server phục vụ dữ liệu mẫu, không phải hệ thống xác thực thật; việc thêm trường `password` không chứng minh đăng nhập hoặc chặn tài khoản `disabled` đã chạy đúng.

### 6.2. Phần SV3 — Linh

#### 1) Công cụ đã dùng
- **Antigravity (Google DeepMind)** — trợ lý AI chạy trong IDE Antigravity (dùng các mô hình Gemini theo từng phiên) cùng công cụ tích hợp (Git, Trello MCP, trình duyệt tích hợp hỗ trợ mở PR).
- **Công cụ không phải AI:** Python (Pillow/PIL để dựng wireframe PNG; Playwright + Chrome/Edge headless để xuất ảnh mockup từ HTML/CSS), Git/GitHub, Trello, Figma (quyền xem `can view`).
- **Không dùng AI tự quyết:** phân công vai trò, thứ tự thẻ, quy tắc không sửa mô tả gốc trên Trello, quyết định chọn Cách A (gom đủ 24/24 màn mới mở PR dossier), xác nhận "Đồng ý phần nền", chọn Cách 2 đổi bảng màu cyan.

#### 2) Prompt chính đã dùng (rút gọn sát nghĩa)
- **Định phạm vi & quy tắc:** *"Hỗ trợ Linh (SV3) làm BTL CSE122 SecureLearn — đọc đề BTL-24, tài liệu repo và thẻ Trello; không tự bịa link/commit/deadline, không sửa mô tả thẻ có sẵn, chờ xác nhận trước khi làm."*
- **Hướng dẫn thành phần & trạng thái (`TASK-SV3-GUIDE`):** *"Vào Trello làm thẻ đầu tiên, soạn `docs/component-guide.md` và `docs/states.md`, mở PR vào `dev` và cập nhật bảng đối chiếu đề lên thẻ."*
- **Hồ sơ wireframe (`TASK-SV3-DOSSIER`):** *"Kéo thẻ sang ĐANG LÀM, xuất 20 PNG wireframe khung xám `1440×900` + `390×844` cho 10 màn của Linh; sửa theo góp ý review của Tuấn để khớp seed `db.json`; khi đủ 24/24 màn mới mở PR vào `dev`."*
- **Demo tham khảo & đồng bộ nền (`TASK-SV3-QUIZ`, `TASK-SV3-MOCK`, `MTRcdwZf`):** *"Dựng 2 bộ demo tham khảo (8 PNG luồng quiz `awareness-quiz-*` và 20 PNG 10 màn admin/dùng chung), nộp 2 PR riêng vào `dev` và không sửa `design/figma-link.txt`; đối chiếu ảnh demo thực tế với guide, sau khi cả 3 xác nhận 'Đồng ý phần nền' mới mở PR tài liệu."*
- **Đổi bảng màu cyan:** *"Đổi 28 PNG mockup admin/dùng chung/quiz sang bộ màu cyan của Tuấn (`#04070f`, `#00d4ff`, `#0a1322`, `#356887`), giữ nguyên bố cục, chữ, biểu tượng và màu trạng thái, push nhánh `feature/sv3-cyan-mockups`."*

#### 3) Phần AI sinh ra
- **Tài liệu nền & trạng thái:** `docs/component-guide.md`, `docs/states.md`, cập nhật lối vào menu tài khoản ở `design/user-flow.md` (PR #2: `c0f53db`, `7800e05`; PR #11: `c898230`, `b22ada2`).
- **Wireframe 10 màn SV3 (20 PNG khung xám `1440×900` + `390×844`):** `design/wireframe/admin/*.png`, `design/wireframe/shared/*.png` và `design/figma-link.txt` (PR #3: `e21ea16`, `d9fabcb`, `60def51`; gộp cùng SV1/SV2 ở `a436830`).
- **Demo tham khảo luồng Security Awareness quiz (8 PNG):** `design/mockups/awareness-quiz-{question,feedback,result,states}-{desktop-1440,mobile-390x844}.png` (PR #7: `b2dde14`).
- **Demo tham khảo 10 màn Quản trị + dùng chung (20 PNG):** `design/mockups/{admin-dashboard,admin-user-management,admin-scenario-config,login,register,forgot-password,profile,settings,notifications,403}-{desktop-1440,mobile-390x844}.png` (PR #8: `ded1d2a`).
- **Bộ 28 PNG mockup đổi sang bảng màu cyan:** nhánh `feature/sv3-cyan-mockups` (`17c0a0c`).
- Soạn nội dung bình luận đối chiếu đề BTL-24 và cập nhật tiến độ trên các thẻ Trello của SV3.

#### 4) Phần Linh tự sửa / tự quyết định
- Rà soát phạm vi từng thẻ, chủ động dừng khi AI làm trước lúc cho phép (yêu cầu đưa repo về trạng thái ban đầu trước khi chốt lệnh làm từng thẻ).
- Đưa quy định không tự ý sửa nội dung mô tả gốc trên thẻ Trello (chỉ ghi cập nhật vào comment) và giữ nguyên `design/figma-link.txt` trong 2 PR demo #7/#8.
- Trực tiếp đăng nhập/xác thực Git và GitHub trên máy, kiểm tra diff `docs/component-guide.md` trên PR #6 và phản hồi xác nhận, chọn Cách A cho dossier và Cách 2 cho đợt đổi màu cyan, điều phối phản hồi giữa SV1/SV2 và rà sửa theo từng lần review.

#### 5) Lỗi gặp phải và cách sửa
| # | Lỗi gặp phải | Nguyên nhân | Cách sửa |
|---|---|---|---|
| 1 | Wireframe bản đầu (`e21ea16`) có tab `notifications` đếm lệch (`6` vs `4` mục), mục đã đọc vẫn có nút "Đánh dấu đã đọc", mobile admin thiếu mục/cắt chữ, `settings-390`/`403-390` tràn mép phải, `register` thiếu yêu cầu chữ hoa & chữ số | Script vẽ cố định tọa độ chưa tự xuống dòng và chưa đối chiếu hết `passwordPolicies` trong `db.json` | Thêm hàm tự ngắt dòng (`wrap_text`), sửa tab khớp `4 = 2 + 2`, bỏ nút ở mục đã đọc, bổ sung đủ nội dung mobile admin và 4 điều kiện `passwordPolicies` (`d9fabcb`) |
| 2 | 4 PNG wireframe admin (`admin-dashboard`, `admin-scenario-config`) lệch số liệu seed `db.json` (KPI 4/5 thay vì 3/1; sai tiêu đề/trạng thái Brute-force và XSS) | Dùng dữ liệu minh họa cũ trước khi đối chiếu lại từng bản ghi seed | Xuất lại riêng đúng 4 PNG admin khớp 100% seed `db.json`, không sửa `db.json` và 16 ảnh còn lại (`60def51`) |
| 3 | Badge trạng thái bị xuống dòng ở ảnh demo quiz và bảng "9 trạng thái chuẩn theo mục 8" trong `docs/states.md` dư thêm dòng `Bản nháp` thành 10 dòng | Thiếu `white-space: nowrap` trên `.sl-badge`; đưa quy ước `Bản nháp` vào chung bảng 9 trạng thái mục 8 | Thêm `white-space: nowrap` trước khi nộp PR #7; bỏ dòng `Bản nháp` khỏi bảng để giữ đúng 9 mục theo đề nhưng vẫn giữ quy ước hiển thị ở đoạn trên (`b22ada2`, PR #11) |
| 4 | Treo `git push` trên Windows (`please complete authentication in your browser...`) và trình duyệt tích hợp chưa đăng nhập GitHub | Git Credential Manager chờ callback đăng nhập | Đăng nhập trực tiếp tài khoản GitHub trên máy/trình duyệt và kiểm chứng lại PR/comment thực tế |
| 5 | Không tự import frame vào file Figma chung | Tài khoản Linh ở quyền `can view` | Ghi trung thực trạng thái chưa đồng bộ trong PR/Trello, đẩy PNG đúng kích thước lên nhánh Git để Tuấn import |

#### 6) Cách kiểm chứng
- Kiểm tra tự động tồn tại tệp và kích thước PNG bằng Python Pillow (`1440×900` & `390×844` cho wireframe; bề rộng `1440` & `390` cuộn dọc tự nhiên cho 28 PNG mockup).
- Mở xem trực tiếp ảnh PNG bằng mắt sau mỗi đợt xuất/sửa: đã kiểm trực tiếp các ảnh wireframe sửa ở `d9fabcb` và đủ 4/4 ảnh admin ở `60def51`; kiểm 11/28 ảnh demo tiêu biểu ở PR #7/#8 (5 ảnh quiz + 6 ảnh admin/dùng chung) và 6/28 ảnh cyan tiêu biểu ở `17c0a0c` (22 ảnh cyan còn lại dùng chung cùng CSS nguồn và đã kiểm kích thước tự động, chưa mở soi từng ảnh bằng mắt).
- Đối chiếu dữ liệu hiển thị với `db.json`, `docs/screen-list.md`, `docs/api-guide.md` và đề BTL-24 (mục 8, 15, 16, 17, 19, 21).
- Chạy `git status`, `git diff --check`, `git log` trước khi push để đảm bảo đúng phạm vi file SV3; kiểm lại link PR và comment thực tế trên GitHub/Trello.

#### 7) Điều học được
- Không tin kết quả sinh tự động nếu chưa mở xem ảnh thật và đối chiếu trực tiếp với `db.json` (seed thật).
- Hiểu rõ quy trình tách biệt **demo tham khảo** với **thiết kế cuối trước khi code**, và chỉ ghi quy chuẩn tài liệu chung sau khi cả 3 thành viên xác nhận trên thẻ Trello.
- Nắm rõ quy tắc nghiệp vụ bảo mật cơ bản trên giao diện: thông báo trung tính không lộ email ở `forgot-password`, chặn tài khoản `disabled`, áp dụng `passwordPolicies`, tách `Bản nháp` khỏi `Vô hiệu hóa`, và tách phản hồi tức thì từng câu hỏi với kết quả chấm toàn bài ở luồng quiz.
- Tổ chức token CSS tách màu nền/nhấn khỏi màu trạng thái ngữ nghĩa giúp đổi toàn bộ 28 màn sang bảng màu cyan nhanh và đồng nhất mà không làm lệch cảnh báo/lỗi/thành công.

#### 8) Tính năng mock vs thật (phần SV3 phụ trách — trạng thái 02/01/2027)
| Thành phần | Thật hay mock | Ghi chú |
|---|---|---|
| Tài liệu nền & hồ sơ thiết kế (`docs/component-guide.md`, `docs/states.md`, `design/wireframe/`, `design/mockups/`, `design/figma-link.txt`) | **Thật** | Hoàn thành tài liệu và bộ wireframe/demo tham khảo đợt 1–2; phần mockup ở mức demo tham khảo, chưa duyệt thiết kế cuối từng trang |
| 10 màn hình code SV3 (`pages/admin/*`, `pages/shared/*` trừ `404.html`) | **Chưa code bản SV3** | Chờ mở đợt 3 và chờ SV2 bổ sung trường `password` vào `users` trong `db.json`; hiện `login.html`/`register.html` trên nhánh SV1 là bản thử giả lập |
| Xác thực, quản trị & cài đặt (khi triển khai đợt 3) | **Mock API / Client** | Đối chiếu `users` và `passwordPolicies` qua `js/api.js` (JSON Server mock), lưu phiên `sl_session` và theme ở `localStorage` (chỉ phía trình duyệt, không thay bảo mật backend); `forgot-password` trả thông báo trung tính mô phỏng, không gửi email thật |
| Tính năng AI trong sản phẩm (mục 12, tùy chọn) | **Chưa làm** | Không tích hợp LLM API trong sản phẩm |

## 7. Cách kiểm chứng (của Tuấn, lặp lại được)

- Chụp ảnh 12 trang × desktop 1440 / mobile 390 bằng Chrome headless (`%TEMP%\opencode\audit-pages2.mjs`): đọc overflow ngang, lỗi JS, màu xanh lá còn sót (`rgb(0,255,156)`), font từng trang, thông báo đăng nhập, thanh tiến độ.
- **Mở ảnh xem** trước khi kết luận (đây là bước đã thiếu ở lần KIỂM TRA LỚN 2 ngày 31/12).
- Figma: đọc lại Page (`figma-page-dump.ts`), so toạ độ/ tên/ kích thước với kết hoạch, kiểm 0 chồng lấn; xuất ảnh frame rồi so ảnh xuất ngược với ảnh nguồn (lấy mẫu pixel = 0 lệch).
- Production: `node prodcheck-cyan.mjs` mở https://securelearn-gallery.pages.dev kiểm 12 trang sau deploy.
- Đối chiếu số liệu tài liệu với dữ liệu thật (`db.json` đếm collection; `git log` ngày và người commit).

## 8. Điều học được (SV1)

- **Phải xem ảnh, không chỉ đo số** — một bài kiểm "đạt" bằng chỉ số (overflow, FCP) vẫn bỏ sót trang hỏng giao diện.
- CSS dùng chung dễ phá trang có CSS riêng — chỉ gắn khi đã đối chiếu class trùng.
- Thao tác Figma hàng loạt (132 frame) phải có kế hoạch, script chạy lại được và ảnh chụp trước/sau; lỗi phải báo đúng nguyên nhân (Page chưa nạp chứ không phải dữ liệu sai).
- Quy trình nhóm: không tự đặt deadline, không tự kéo cột Trello, không sửa màn người khác — hỏi Tuấn trước.
- Khi nguồn dựng mockup không có, phải nói rõ "không có nguồn" thay vì tự đổi màu PNG.

## 9. Tính năng mock vs thật (trạng thái 02/01/2027)

| Thành phần | Thật hay mock | Ghi chú |
|---|---|---|
| Dữ liệu `db.json` | **Mock** (JSON Server) | 6 users, 2 courses, 4 chapters, 8 lessons, 4 attackScenarios, 6 awarenessQuestions (5 active), 4 cryptoLabs, 8 submissions, 1 passwordPolicies, 0 aiTutorLogs, 3 topicSuggestions |
| Đăng nhập (`login.html`, `auth.js`) | **Mock** | Bản thử: chỉ lưu `sl_session` vào `localStorage`, nhập MSSV hợp lệ + mật khẩu bất kỳ là vào; **không** đối chiếu `users`, **không** chặn `sv.c@example.test` (status disabled). Linh làm lại ở màn SV3-04 |
| Chặn trang Sinh viên (`data-require-auth`) | **Mock** | Chỉ phía trình duyệt; sửa `localStorage` qua được; không thay xác thực thật |
| Quiz nhận thức (SV1-06) | **Thật phía client** | Đọc câu hỏi active từ `db.json`, chấm tại trình duyệt; chưa lưu bài nộp lên API (ghi nhận mở) |
| Mô phỏng tấn công (SV1-05) | **Mock** | Bước/kịch bản mẫu; điều khiển tiến/lùi chưa có JS đầy đủ (ghi nhận mở) |
| Mã hóa/xác thực (SV1-07) | Thật phía client | Caesar dịch, độ mạnh mật khẩu, OTP mẫu |
| Tính năng **AI trong sản phẩm** (mục 12, tùy chọn) | **Chưa làm** | `aiTutorLogs` giữ rỗng để dự phòng; không có LLM API |
| Trợ lý AI phát triển (phiếu này) | **Thật** | Claude (Anthropic) trong OpenCode — công cụ ngoài sản phẩm, học sinh không dùng nó để làm tính năng |

## 10. Cam kết

- Không nộp phần AI chưa hiểu: mọi thay đổi đều qua kiểm tra thực tế (ảnh, log, dữ liệu) trước khi nhận.
- Số liệu báo cáo lấy từ file/đo thật; nếu sai, sửa lại (ví dụ đính chính KIỂM TRA LỚN 2 trên Trello).
- Tuấn (SV1) chịu trách nhiệm giải thích, làm lại được toàn bộ phần SV1 khi bảo vệ.