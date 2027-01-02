# Bảng kiểm kê màn hình — SecureLearn

Lập theo đề BTL-24: mục 8 (16 giao diện nghiệp vụ + 9 tệp dùng chung; index trùng nên còn 24 màn) và mục 15 (phân công).
Cột "Mục tiêu" theo vai trò ghi ở tiêu đề mỗi mục; cột "Chức năng chính" tương ứng "Nhiệm vụ" trong mẫu bảng của đề.
Cột **PR** để trống tới khi có PR code của từng màn (PR #1/#2/#3 đã merge là PR nền tảng/API/thiết kế, không phải PR code màn hình).

## SV1 — Tuấn (9 màn)

Vai trò: Khách + Sinh viên + một phần giao diện dùng chung.
Mục tiêu: Giới thiệu & xem thử; hiểu tấn công/phòng thủ, nhận thức bảo mật, mã hóa/xác thực; theo dõi tiến độ.

| # | Tệp | Chức năng chính (Nhiệm vụ) | CRUD/Trạng thái | Người phụ trách | Video | PR |
|---|---|---|---|---|---|---|
| 1 | `index.html` | Giới thiệu khóa An toàn thông tin; các module tấn công/nhận thức/mã hóa | R | Tuấn (SV1) | SV1-01 | |
| 2 | `pages/visitor/visitor-attack-preview.html` | Xem minh họa một cuộc tấn công phishing/brute-force | R | Tuấn (SV1) | SV1-02 | |
| 3 | `pages/visitor/visitor-topic-feedback.html` | Đề xuất chủ đề bảo mật cần bổ sung | C/R — đang chờ/đã duyệt/bị từ chối | Tuấn (SV1) | SV1-03 | |
| 4 | `pages/student/student-dashboard.html` | Tiến độ, điểm các module tấn công/nhận thức/mã hóa | R | Tuấn (SV1) | SV1-04 | |
| 5 | `pages/student/student-attack-sim.html` | Mô phỏng tấn công/phòng thủ theo từng bước, điều khiển tiến/lùi | C/R — đang chờ/đạt/chưa đạt | Tuấn (SV1) | SV1-05 | |
| 6 | `pages/student/student-security-awareness.html` | Bài nhận thức: nhận diện email/liên kết lừa đảo, chọn phương án đúng | C/R/U — đang chờ/đạt/chưa đạt | Tuấn (SV1) | SV1-06 | |
| 7 | `pages/student/student-crypto-auth.html` | Thử mã hóa đơn giản, xem ma trận xác thực/độ mạnh mật khẩu | C/R/U — lưu | Tuấn (SV1) | SV1-07 | |
| 8 | `pages/student/student-defense-guide.html` | Bộ checklist phòng thủ, quy trình ứng phó sự cố | R | Tuấn (SV1) | SV1-08 | |
| 24 | `pages/shared/404.html` | Trang tĩnh, giữ lối về trang chủ ¹ | R ¹ | Tuấn (SV1) | SV1-09 | |

## SV2 — Phong (5 màn)

Vai trò: Giảng viên.
Mục tiêu: Dựng học liệu; chấm & phản hồi; phân tích lớp.

| # | Tệp | Chức năng chính (Nhiệm vụ) | CRUD/Trạng thái | Người phụ trách | Video | PR |
|---|---|---|---|---|---|---|
| 9 | `pages/teacher/teacher-dashboard.html` | Tổng quan lớp, chương, mức hoàn thành bài nhận thức | R | Phong (SV2) | SV2-01 | |
| 10 | `pages/teacher/teacher-attack-scenario-build.html` | Dựng kịch bản tấn công/phòng thủ cho học liệu | C/R/U — hoạt động/vô hiệu hóa | Phong (SV2) | SV2-02 | |
| 11 | `pages/teacher/teacher-exercise-build.html` | Tạo bài tập nhận thức bảo mật kèm đáp án giải thích | C/R/U/D — hoạt động/vô hiệu hóa | Phong (SV2) | SV2-03 | |
| 12 | `pages/teacher/teacher-grading.html` | Xem bài nộp nhận thức, chấm điểm, nhận xét | R/U — đang chờ/đạt/chưa đạt | Phong (SV2) | SV2-04 | |
| 13 | `pages/teacher/teacher-class-analysis.html` | Báo cáo năng lực bảo mật theo chương/tình huống | R | Phong (SV2) | SV2-05 | |

Kèm `db.json`, `routes.json` và `js/api.js` (mock API dùng chung cho cả 24 màn).

## SV3 — Linh (10 màn)

Vai trò: Quản trị viên + tích hợp.
Mục tiêu: Quản lý & cấu hình; các màn dùng chung còn lại.

| # | Tệp | Chức năng chính (Nhiệm vụ) | CRUD/Trạng thái | Người phụ trách | Video | PR |
|---|---|---|---|---|---|---|
| 14 | `pages/admin/admin-dashboard.html` | Quản trị hệ thống SecureLearn ² | R ² | Linh (SV3) | SV3-01 | |
| 15 | `pages/admin/admin-user-management.html` | Quản lý tài khoản SV/GV, phân quyền | C/R/U/D — hoạt động/vô hiệu hóa | Linh (SV3) | SV3-02 | |
| 16 | `pages/admin/admin-scenario-config.html` | Cấu hình bộ tình huống mẫu, chương trình học, quyền truy cập | C/R/U — hoạt động/vô hiệu hóa | Linh (SV3) | SV3-03 | |
| 17 | `pages/shared/login.html` | Đăng nhập; kiểm tra tài khoản, chặn tài khoản bị khóa ¹ | R ¹ | Linh (SV3) | SV3-04 | |
| 18 | `pages/shared/register.html` | Đăng ký; kiểm tra email trùng, chính sách mật khẩu ¹ | C ¹ | Linh (SV3) | SV3-05 | |
| 19 | `pages/shared/forgot-password.html` | Khôi phục mật khẩu; thông báo trung tính, không lộ email ¹ | C ¹ | Linh (SV3) | SV3-06 | |
| 20 | `pages/shared/profile.html` | Xem/sửa tên, email; đổi mật khẩu ¹ | R/U ¹ | Linh (SV3) | SV3-07 | |
| 21 | `pages/shared/settings.html` | Giao diện sáng/tối/hệ thống, khôi phục dữ liệu ¹ | R/U ¹ | Linh (SV3) | SV3-08 | |
| 22 | `pages/shared/notifications.html` | Thông báo suy ra từ bài nộp; đánh dấu đã đọc ¹ | R/U — đã đọc/chưa đọc ¹ | Linh (SV3) | SV3-09 | |
| 23 | `pages/shared/403.html` | Đường dẫn bị chặn, vai trò hiện tại ¹ | R ¹ | Linh (SV3) | SV3-10 | |

## Ghi chú

- Tổng: 24 màn = 9 + 5 + 10. Số 1–16 giữ đúng thứ tự nghiệp vụ của đề; 17–24 là 8 tệp dùng chung sau khi gộp `index.html` bị trùng với màn Khách #1.
- ¹ Màn dùng chung: đề chỉ liệt kê tên, không quy định CRUD/trạng thái; giá trị do nhóm xác định.
- ² `admin-dashboard`: đề ghi **R**; nếu giữ chức năng duyệt góp ý thì phải ghi rõ là phần nhóm bổ sung (U), không ghi như yêu cầu của đề.
- Phân công theo **mục 15**. Bảng 9 dòng "khởi tạo" ở mục 8 ghi khác ở 3 dòng: `student-crypto-auth`, `student-dashboard` → SV2; `teacher-dashboard` → SV3. Nhóm giữ mục 15; lý do ghi ở `docs/team-assignment.md`.
- Trang dùng chung: đề chỉ nói SV1 có "một phần", không nêu tên trang. Nhóm chốt Tuấn giữ `404.html` (và index vốn là màn Khách, được mục 8 xếp vào danh sách dùng chung); Linh nhận 7 trang còn lại.
- Trạng thái bắt buộc theo mục 8 (đang tải, rỗng, thành công, lỗi, vô hiệu hóa, đang chờ, bị từ chối, hoàn thành, đã hủy/lưu trữ) sẽ bổ sung khi code từng màn.
- Tên frame Figma (chốt 01/01/2027) theo công thức `<mã màn> <tên màn> — <loại> <thiết bị> <bề rộng> (<phạm vi>)`, ví dụ `SV1-04 Bảng điều khiển — Mockup mobile 390 (toàn trang)`; tên màn lấy đúng cột "Giao diện" mục 8 của đề, mã màn = cột Video bảng dưới. Chi tiết quy ước: `design/figma-link.txt` mục 2.
- Mockup bắt buộc trước khi code (mục 19): Attack Simulation (Tuấn) và Security Awareness quiz (Linh thiết kế, Tuấn code).
- `db.json`/`js/api.js` thuộc Phong theo mục 15 ("JavaScript/dữ liệu/mock API"); Tuấn không dựng bản tạm.

## Trạng thái web demo SV1 (30/12/2026 — đang ở LÀM CHUNG 2)

Web thật bằng HTML/CSS dựng từ mockup để nhóm xem và sửa giao diện; **chưa phải thiết kế cuối đã duyệt** và không mở LÀM CHUNG 3.
Bản xem trước: https://securelearn-gallery.pages.dev — nhánh `feature/sv1-shared-css`, PR #12 vào `dev`.

| Màn | Tệp có trong web demo | Ghi chú |
|---|---|---|
| SV1-01 | `index.html` | Từ frame 190:2 (hero + 6 phần), nút `[ KHÁM PHÁ ]` → `pages/explore.html` |
| — | `pages/explore.html` | Trang giới thiệu sơ bộ (không thuộc 24 màn screen-list; tách theo lộ trình Tuấn chốt) |
| — | `pages/shared/login.html`, `register.html` (+ `app.js`, `styles.css`, `mask-data.js`, `auth.js`) | Dựng từ demo nhóm (`secure-learn-login.zip`); thuộc trang dùng chung của Linh (mục 15), bản ở đây là bản thử |
| SV1-02 | `pages/visitor/visitor-attack-preview.html` | Đọc `/api/attackScenarios`; bản tĩnh fallback sang `db.json` |
| SV1-03 | `pages/visitor/visitor-topic-feedback.html` | Đọc `/api/topicSuggestions`; bản tĩnh fallback sang `db.json`; gửi đề xuất vẫn cần đăng nhập |
| SV1-04 | `pages/student/student-dashboard.html` | Cần đăng nhập (phiên `sl_session`); dữ liệu mẫu trong trang |
| SV1-05 | `pages/student/student-attack-sim.html` | Cần đăng nhập; 3 cột kịch bản/canvas/trạng thái |
| SV1-06 | `pages/student/student-security-awareness.html` | Cần đăng nhập; câu hỏi mẫu |
| SV1-07 | `pages/student/student-crypto-auth.html` | Cần đăng nhập; Caesar + độ mạnh mật khẩu + 2FA |
| SV1-08 | `pages/student/student-defense-guide.html` | Cần đăng nhập; checklist + quy trình 5 bước |
| SV1-09 | `pages/shared/404.html` | Trang tĩnh |

Ghi chú kỹ thuật: nền `#04070f`, cyan `#00d4ff`, panel `#0a1322`, viền `#356887`; `pages/shared/auth.js` giữ phiên giả lập trong `localStorage` (chặn 5 màn Sinh viên khi chưa đăng nhập, trang Khách công khai); `css/style.css` + `css/responsive.css` (CSS nền sơ bộ) đã tách sang nhánh `feature/sv1-css-base` cho thẻ #15 — chưa nối vào trang nào trong demo.

## Đã chốt

- **Phân công 9/5/10** ngày 2026-12-14: Tuấn 9 (8 nghiệp vụ + 404), Phong 5, Linh 10 (3 quản trị + 7 trang dùng chung).
- **Mâu thuẫn mục 8 vs mục 15**: chọn mục 15; 3 dòng lệch của bảng mục 8 không dùng làm phân công chính thức.
- **Cách chia trang dùng chung**: quyết định của nhóm, không phải yêu cầu của đề; Tuấn vẫn thỏa "một phần giao diện dùng chung" nhờ index + 404.
