# Khai báo sử dụng công cụ AI — SecureLearn (BTL-24)

Căn cứ: đề BTL-24 mục 21 (AI Usage Disclosure): **công cụ, prompt chính, phần AI sinh, phần tự chỉnh sửa, lỗi gặp phải, cách kiểm chứng, điều học được, tính năng mock vs thật**.
Nguyên tắc của đề (mục 14): **không nộp phần AI chưa hiểu**; mỗi thành viên phải giải thích và làm lại được phần mình phụ trách.

**Trạng thái:** bản 02/01/2027 — phần SV1 (Tuấn) do Tuấn và trợ lý AI hoàn thiện; **phần SV2 (Phong), SV3 (Linh) chưa có trong tệp này** — hai bạn tự điền mục 6 trước khi nộp.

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

## 6. Phần SV2 (Phong) và SV3 (Linh) — chờ hai bạn tự khai

Phần này còn trống; mỗi bạn điền theo cùng mục: công cụ (ví dụ trợ lý AI nào), prompt chính, phần AI sinh, phần tự sửa, lỗi gặp phải, cách kiểm chứng, điều học được, mock vs thật.

Ghi nhận hiện có của Tuấn (không thay lời khai cá nhân):
- SV3 (Linh) đã commit 28 ảnh mockup cyan (nhánh `feature/sv3-cyan-mockups` @ `17c0a0c`), 8 ảnh quiz (`b2dde14`), 20 ảnh admin/dùng chung (`ded1d2a`); có tin nhắn từ trợ lý AI của Linh gửi Tuấn.
- SV2 (Phong) đã commit 10 ảnh mockup teacher (`e244a25`), mock API; có tin nhắn từ trợ lý AI của Phong gửi Tuấn. 10 ảnh cyan của Phong chưa nộp lúc 02/01.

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