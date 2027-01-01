# Đề xuất dự án — SecureLearn

**Đề tài:** BTL-24 — SecureLearn – Hệ thống hỗ trợ giảng dạy và học tập môn An toàn thông tin
**Học phần:** PHÁT TRIỂN ỨNG DỤNG WEB CƠ BẢN – CSE122
**Nhóm:** 3 sinh viên — Tuấn (SV1), Phong (SV2), Linh (SV3)
**Loại sản phẩm:** Web Frontend (nguyên mẫu), nhiều vai trò, CRUD, responsive, tương tác JavaScript
**Dữ liệu:** mock API (`db.json`, `routes.json`, `js/api.js`)
**Trạng thái tài liệu:** 02/01/2027 — bản tổng hợp từ đề BTL-24 và hồ sơ nhóm đang có

---

## 1. Lĩnh vực

Giáo dục đại học / Khoa học Máy tính — giảng dạy và học tập môn An toàn thông tin: mã hóa, xác thực, tấn công mạng và phòng thủ, nhận thức bảo mật.

## 2. Tóm tắt sản phẩm

SecureLearn giúp giảng viên dựng học liệu trực quan (bài giảng bảo mật, bộ bài tập tình huống, mô phỏng tấn công/phòng thủ) và giúp sinh viên học qua mô phỏng các kiểu tấn công mạng (phishing, brute-force, SQL injection, XSS), bài tập nhận thức bảo mật và thực hành mã hóa/xác thực. Sản phẩm là frontend nhiều trang, nhiều vai trò, dữ liệu qua mock API.

## 3. Ngữ cảnh

An toàn thông tin là môn mang tính tình huống: sinh viên khó hình dung một cuộc tấn công chiếm quyền hay một cuộc lừa đảo diễn ra thế nào nếu chỉ đọc lý thuyết. Giảng viên cần công cụ mô phỏng trực quan và bài nhận thức để sinh viên biết cách ứng phó, thay vì chỉ học thuộc khái niệm.

## 4. Phát biểu vấn đề

```text
P1. Sinh viên khó hình dung diễn biến một cuộc tấn công
    (SQL injection, brute-force, phishing) nếu không thấy trực quan.

P2. Nhận thức bảo mật (email lừa đảo, mật khẩu yếu, liên kết độc) còn hạn chế
    vì thiếu bài tập tình huống sống động.

P3. Kiến thức mã hóa và xác thực trừu tượng; sinh viên dễ nhầm giữa mã hóa
    đối xứng/bất đối xứng, chữ ký số và vai trò của hash.

P4. Giảng viên khó giao và chấm bài mô tả tấn công/cách phòng thủ
    một cách nhất quán và hấp dẫn.
```

## 5. Mục tiêu

| Mã | Mục tiêu | Hướng trong sản phẩm |
|---|---|---|
| O1 | Biến bài toán dạy–học An toàn thông tin thành sản phẩm Frontend có hành trình rõ ràng | Khách → Sinh viên → Giảng viên → Quản trị, mỗi vai trò có màn hình đi từ giới thiệu đến nghiệp vụ và báo cáo |
| O2 | Đủ giao diện cho từng vai trò, tối thiểu 3 màn/vai trò và đủ màn để nghiệp vụ chạy trọn vòng | 24 màn: Khách 3, Sinh viên 5, Giảng viên 5, Quản trị 3, dùng chung 8 |
| O3 | Thể hiện CRUD và trạng thái nghiệp vụ | Chương, bài giảng, bài tập, tình huống, nộp bài, chấm điểm, tiến độ; 9 trạng thái bắt buộc ở `docs/states.md` |
| O4 | Mô phỏng tấn công/phòng thủ từng bước và bài nhận thức tương tác bằng JavaScript/DOM | `student-attack-sim.html` (tiến/lùi từng bước), `student-security-awareness.html` (quiz chọn phương án, giải thích) |
| O5 | Dữ liệu qua mock API | `db.json` + `routes.json` + `js/api.js` |
| O6 | Ý tưởng AI ở Frontend (tùy chọn) | `aiTutorLogs` có trong `db.json` (0 bản ghi); chưa làm tính năng AI |
| O7 | Làm việc nhóm bằng Trello và Git/GitHub | Board `BTL-24`; nhánh `main` / `dev` / `feature/...`; PR, review, merge |

## 6. Các vai trò

| Vai trò | Trách nhiệm chính | Số màn |
|---|---|---|
| Khách | Xem giới thiệu khóa, xem mô phỏng tấn công mẫu, góp ý chủ đề cần bổ sung | 3 |
| Sinh viên | Học bài giảng bảo mật, xem mô phỏng tấn công/phòng thủ, làm bài nhận thức và bài tập, xem điểm và tiến độ | 5 |
| Giảng viên | Dựng bài giảng và học liệu, xây tình huống mô phỏng, tạo bài tập, chấm và phản hồi, phân tích lớp | 5 |
| Quản trị viên | Quản lý tài khoản, chương trình học, bộ tình huống mẫu, cấu hình hệ thống | 3 |
| Dùng chung | Đăng nhập, đăng ký, quên mật khẩu, hồ sơ, cài đặt, thông báo, 403, 404 | 8 |

Tổng 24 màn; bảng đầy đủ từng tệp ở `docs/screen-list.md`, phân công ở `docs/team-assignment.md`.

## 7. Hành trình người dùng tổng quát

```text
Khám phá / đăng nhập
        ↓
Thực hiện nghiệp vụ chính theo vai trò
(xem mô phỏng tấn công, làm bài nhận thức, dựng học liệu, chấm bài)
        ↓
Xem trạng thái / dữ liệu / phản hồi
        ↓
(Ùy chọn) AI hỗ trợ phân tích, gợi ý hoặc tạo nội dung
        ↓
Người dùng Chấp nhận / Sửa / Từ chối / Lưu
        ↓
Vai trò vận hành duyệt / xử lý
        ↓
Bảng điều khiển / báo cáo / hoàn tất
```

Áp dụng vào SecureLearn:

| Bước | Khách | Sinh viên | Giảng viên | Quản trị viên |
|---|---|---|---|---|
| Khám phá / đăng nhập | `index.html` → xem mô phỏng mẫu | Đăng nhập, vào Bảng điều khiển | Đăng nhập, vào Tổng quan lớp | Đăng nhập, vào Bảng điều khiển Admin |
| Nghiệp vụ chính | Góp ý chủ đề | Xem mô phỏng từng bước, làm quiz nhận thức, thực hành mã hóa, xem checklist | Xây tình huống, tạo bài tập, chấm bài | Quản lý người dùng, cấu hình tình huống |
| Trạng thái / phản hồi | Theo dõi góp ý: chờ duyệt / đã duyệt / bị từ chối | Điểm, tiến độ, phản hồi của giảng viên | Bài nộp đang chờ / đạt / chưa đạt | Trạng thái tài khoản hoạt động / vô hiệu hóa |
| Vận hành duyệt / xử lý | — | Nộp bài nhận thức | Chấm điểm, nhận xét | Duyệt góp ý chủ đề, khóa/mở tài khoản |
| Báo cáo / hoàn tất | — | Bảng điều khiển: % từng module | Phân tích lớp | Bảng điều khiển hệ thống |

## 8. Nguyên tắc phạm vi và bảng kiểm kê màn hình

- "3 giao diện mỗi vai trò" là ngưỡng tối thiểu. Nhóm xây đủ màn để nghiệp vụ chạy từ đầu đến cuối: **24 màn** (16 nghiệp vụ + 8 dùng chung, gộp `index.html` trùng với màn Khách).
- Bảng kiểm kê đầy đủ: `docs/screen-list.md` (mã SV1-01…SV3-10, chức năng, CRUD/trạng thái, người phụ trách, cột Video, cột PR).
- Màn dùng chung: nhóm chốt Tuấn giữ `404.html` và `index.html` (được đề xếp trong danh sách dùng chung), Linh nhận 7 trang còn lại; ghi rõ đây là quyết định của nhóm.
- Lệch mục 8 và mục 15 của đề ở 3 dòng: nhóm theo **mục 15**, lý do ghi ở `docs/team-assignment.md`.

### Trạng thái bắt buộc mỗi màn

Đang tải; Rỗng; Thành công; Lỗi; Vô hiệu hóa; Đang chờ; Bị từ chối; Hoàn thành; Đã hủy/Lưu trữ khi phù hợp — định nghĩa chi tiết ở `docs/states.md`.

### Định nghĩa hoàn thành mỗi màn

Bản mô phỏng Figma/Canva → HTML ngữ nghĩa → CSS hoàn chỉnh + responsive → tương tác JavaScript → kiểm tra hợp lệ biểu mẫu → dữ liệu mock API/JSON → trạng thái rỗng, tải, lỗi → khả năng tiếp cận cơ bản → PR đã review, merge `dev` → video OBS giảng giải → README và bảng kiểm kê cập nhật.

## 9. `db.json` gợi ý và CRUD

| Collection | Số bản ghi | Vai trò chính |
|---|---|---|
| `users` | 6 | Tài khoản Sinh viên / Giảng viên / Admin |
| `courses` | 2 | Khóa học An toàn thông tin |
| `chapters` | 4 | Chương: mật mã, xác thực, tấn công, nhận thức |
| `lessons` | 8 | Bài giảng từng chương |
| `attackScenarios` | 4 | Tình huống mô phỏng tấn công/phòng thủ |
| `awarenessQuestions` | 6 | Câu hỏi nhận thức bảo mật (5 active, 1 archived) |
| `cryptoLabs` | 4 | Bài thực hành mã hóa/xác thực |
| `submissions` | 8 | Bài nộp nhận thức: đang chờ / đạt / chưa đạt |
| `passwordPolicies` | 1 | Chính sách mật khẩu |
| `topicSuggestions` | 3 | Góp ý chủ đề: chờ duyệt / đã duyệt / bị từ chối |
| `aiTutorLogs` | 0 | Nhật ký AI (tùy chọn, chưa dùng) |

CRUD theo đề: C = Tạo, R = Đọc, U = Sửa, D = Xóa; với dữ liệu nghiệp vụ thay Xóa bằng Hủy / Lưu trữ / Vô hiệu hóa / Đóng.

## 10. Nguồn dữ liệu giả lập / API

- Chạy thử: `npx --yes json-server@0.17.4 --watch db.json --routes routes.json --port 3001 --static .`
- `routes.json`: `{ "/api/*": "/$1" }` — `/api/users` trả collection `users` trong `db.json`.
- `js/api.js`: lớp gọi API dùng chung; trang Khách fallback đọc `db.json` khi không có mock API.
- Hướng dẫn endpoint và cấu trúc dữ liệu: `docs/api-guide.md`.

## 11. Phân công nhóm 3 sinh viên

| Thành viên | Vai trò | Số màn | Màn chính | Trách nhiệm chéo |
|---|---|---|---|---|
| Tuấn (SV1) | Khách + Sinh viên + một phần dùng chung; nhóm trưởng | 9 | `index.html`, 2 màn Khách, 5 màn Sinh viên, `404.html` | Mô phỏng tấn công/phòng thủ và bài nhận thức bằng JavaScript/DOM; giao diện dùng chung; responsive; CSS |
| Phong (SV2) | Giảng viên | 5 | Bảng điều khiển GV, xây tình huống, xây bài tập, chấm bài, phân tích lớp | JavaScript/dữ liệu/mock API (`db.json`, `routes.json`, `js/api.js`); review PR |
| Linh (SV3) | Quản trị + tích hợp | 10 | 3 màn Quản trị + 7 trang dùng chung | Tích hợp bố cục, điều hướng; thiết kế quiz nhận thức (Tuấn code); bao phủ trạng thái; phát hành |

Chi tiết, nguyên nhân lệch mục 8/15 và cách giải quyết: `docs/team-assignment.md`.

## 12. Kho mã nguồn GitHub

- Remote: https://github.com/atusn2712/cse122-securelearn-team24.git — nhánh `main`, `dev`, `feature/...`.
- Luồng Git (mục 16): task → branch → code → commit → push → PR → review → merge `dev` → test → merge `main`; commit theo Conventional Commits (`feat:`, `fix:`, `style:`, `refactor:`, `docs:`), không dùng `update` / `done` / `final`.

## 13. Bảng công việc Trello

- Board: https://trello.com/b/ON1ebb1i (BTL-24) — 5 cột TỒN ĐỌNG → CẦN LÀM → ĐANG LÀM → CHỜ DUYỆT → HOÀN THÀNH.
- Mỗi thẻ có tên việc, tệp/giao diện, người phụ trách, nhãn đợt (LÀM CHUNG 2 …), nhánh, link PR/commit, link video OBS.
- Nhóm không đặt deadline trên thẻ — cột deadline ghi "chưa chốt".

## 14. Video OBS giảng giải

Mỗi giao diện thực tế đã duyệt = 1 video OBS do người phụ trách màn quay, có mặt và giọng: mở mockup, sửa nhỏ tại chỗ + commit, làm lại thao tác. Tên: `SVx-NN-screen-name.mp4` (ví dụ `SV1-01-index.mp4`).

## 15. Figma / Canva

- File thiết kế: *SecureLearn — Mockups* — https://www.figma.com/design/q9FGEvNuyPhlRQ1llDwJpi
- 3 Page theo sinh viên (gói Starter giới hạn 3 Page): SV1 (Khách, Sinh viên, Dùng chung), SV2 (Giảng viên), SV3 (Quản trị, Dùng chung).
- Mỗi Page xếp theo cột: mỗi cột một màn theo mã; hàng trên là wireframe, hàng dưới là mockup/demo của đúng màn đó. 132 frame đặt tên theo mã màn.
- Hồ sơ bản đồ frame, nguồn ảnh, quy ước đặt tên: `design/figma-link.txt`, `design/sitemap.md`, `design/user-flow.md`.

## 16. Cấu trúc kho mã nguồn (hiện có)

```text
SecureLearn/
├── README.md
├── db.json
├── routes.json
├── js/
│   └── api.js
├── css/
│   ├── style.css
│   └── responsive.css
├── design/
│   ├── figma-link.txt
│   ├── sitemap.md
│   ├── user-flow.md
│   ├── wireframe/    (48 PNG: 24 màn × 2 khung nhìn)
│   └── mockups/      (57 PNG + backgrounds/)
├── docs/
│   ├── project-proposal.md
│   ├── screen-list.md
│   ├── team-assignment.md
│   ├── api-guide.md
│   ├── component-guide.md
│   └── states.md
├── pages/
│   ├── visitor/
│   │   ├── visitor-attack-preview.html
│   │   └── visitor-topic-feedback.html
│   ├── student/
│   │   ├── student-dashboard.html
│   │   ├── student-attack-sim.html
│   │   ├── student-security-awareness.html
│   │   ├── student-crypto-auth.html
│   │   └── student-defense-guide.html
│   └── shared/
│       ├── 404.html
│       ├── login.html
│       ├── register.html
│       ├── auth.js
│       ├── app.js
│       ├── styles.css
│       └── mask-data.js
└── index.html
```

Ghi chú: `pages/teacher/` (SV2) và `pages/admin/` (SV3) chưa có trong repo. Còn 5 trang dùng chung thuộc Linh chưa có: `forgot-password`, `profile`, `settings`, `notifications`, `403`; `login.html`, `register.html` hiện là bản thử Tuấn dựng (thuộc Linh theo mục 15). `pages/explore.html` ngoài 24 màn, theo lộ trình Tuấn chốt.

## 17. Khai báo công cụ hỗ trợ (AI Usage Disclosure)

Theo mục 21 của đề, khai báo ở `docs/ai-usage-report.md`: công cụ (Claude / ChatGPT / Gemini / Copilot …), prompt chính, phần AI sinh, phần tự sửa, cách kiểm chứng, điều học được. Không nộp phần AI chưa hiểu. Đã viết `docs/ai-usage-report.md` ngày 02/01/2027 — phần SV1 (Tuấn) xong; phần SV2 (Phong) và SV3 (Linh) để trống cho hai bạn tự khai (mục 6 của tệp đó).

## 18. Phạm vi MVP

- **Có trong MVP:** 24 màn theo bảng kiểm kê; 4 vai trò; mock API `db.json`; mô phỏng tấn công từng bước; quiz nhận thức tương tác; thực hành mã hóa/xác thực; trạng thái tải/rỗng/lỗi; responsive desktop 1440 và mobile 390; khai báo AI.
- **Chưa làm / chưa bắt buộc:** tính năng AI nâng cao (O6, tùy chọn); giao diện sáng (yêu cầu của trang Cài đặt, chưa chốt bảng màu sáng); giao diện admin/teacher với dữ liệu thật (Linh/Phong làm).

## 19. Tiêu chí duyệt đề và thang điểm (tóm tắt theo đề)

- MVP đủ màn để nghiệp vụ chạy từ đầu đến cuối; mỗi vai trò có hành trình rõ ràng.
- Mỗi sinh viên tự hoàn thành ít nhất một luồng end-to-end và giảng giải được.
- Bảo vệ: giảng viên yêu cầu thay đổi nhỏ 5–10 phút (thêm filter, đổi bảng thành card, thêm field + validation, xử lý API rỗng, đổi responsive, thêm trạng thái).
- Điểm: hồ sơ thiết kế, bảng kiểm kê, mã nguồn, video OBS, khai báo AI, Git/GitHub + Trello chiếm 15%.

## 20. Trạng thái hiện tại (cập nhật 02/01/2027)

| Hạng mục | Trạng thái |
|---|---|
| Hồ sơ thiết kế + bảng kiểm kê 24 màn | Có (`design/`, `docs/`) |
| Wireframe 24/24 màn (48 PNG) | Có |
| Mockup màu theo bộ cyan + font Inter | SV1 xong (27 ảnh), SV3 dựng xong 28 ảnh, SV2 dựng 10 ảnh cũ và chờ bản cyan của Phong |
| Figma 3 Page, 132 frame đặt tên theo mã, xếp theo cột | Có |
| Trang HTML thật trong repo | 11/24 (9 màn SV1 + `login`, `register` bản thử của SV3) |
| CSS dùng chung `css/style.css` + `css/responsive.css` | Có bản sơ bộ, gắn cho 8 trang (`explore.html`, 2 trang Khách, 5 trang Sinh viên); không gắn Trang chủ, 404, login, register |
| Mock API `db.json` + `routes.json` + `js/api.js` | Có |
| Deploy bản xem trước | https://securelearn-gallery.pages.dev (nhánh `feature/sv1-shared-css`, PR #12 → `dev`) |
| KIỂM TRA LỚN 2 | **Chưa đạt** — còn thiếu màn của SV2/SV3; lỗi SV1 đã sửa ngày 02/01 |
| `docs/ai-usage-report.md` | Đã viết phần SV1; chờ Phong, Linh tự khai phần của họ |
| Video OBS | Chưa quay |
| `docs/project-proposal.md` | Tệp này |