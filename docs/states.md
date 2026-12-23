# Ma trận trạng thái 24 màn hình — SecureLearn

Đối chiếu danh sách 24 màn hình tại `docs/screen-list.md` và yêu cầu trạng thái tại mục 8 đề BTL-24.
Mỗi màn hình phải xử lý đủ 4 trạng thái khung (`loading`, `empty`, `error`, `ready`) và các nhãn nghiệp vụ tương ứng.

**Quy ước hiển thị đã chốt (LÀM CHUNG 2):**
- Nhãn hiển thị cho người dùng là **tiếng Việt thuần**, không hiển thị kèm enum kỹ thuật, tên tệp hay đường dẫn API (enum và dữ liệu gốc trong `db.json` giữ nguyên).
- Trạng thái bản nháp hiển thị **`Bản nháp`** bằng nhãn trung tính (`.sl-badge` mặc định), **không đồng nghĩa và không gộp với `Vô hiệu hóa`**; trạng thái lưu trữ hiển thị **`Lưu trữ`**.
- Trạng thái `error` hiển thị dạng khối `.sl-state--error`, kèm nút **`Thử lại`** khi thao tác có thể lặp lại.

## 1. Ánh xạ 9 trạng thái chuẩn theo mục 8 đề BTL-24

| Trạng thái mục 8 | Class / Component áp dụng | Phạm vi sử dụng |
|---|---|---|
| Đang tải | `.sl-state--loading` | Tất cả màn hình có tải dữ liệu/xử lý bất đồng bộ |
| Rỗng | `.sl-state--empty` | Màn danh sách, bảng, lịch sử, thông báo khi chưa có bản ghi |
| Thành công | `.sl-notice--success` / `.sl-badge--success` | Lưu/tạo/cập nhật thành công, `đạt`, `đã duyệt`, `hoạt động` |
| Lỗi | `.sl-state--error` / `.sl-notice--danger` | Lỗi tải API, lỗi validate, `Chưa đạt`, tài khoản bị khóa; kèm nút `Thử lại` khi thao tác lặp lại được |
| Vô hiệu hóa | `.sl-badge--danger` / `[disabled]` | Tài khoản/kịch bản/bài tập ở trạng thái `Vô hiệu hóa` hoặc nút bị khóa (tách riêng với `Bản nháp`) |
| Bản nháp | `.sl-badge` (nhãn trung tính) | Học liệu/kịch bản đang soạn (`Bản nháp`), không dùng màu đỏ của `Vô hiệu hóa` |
| Đang chờ | `.sl-badge--warning` | Góp ý, bài nộp, mô phỏng ở trạng thái `Đang chờ` |
| Bị từ chối | `.sl-badge--danger` | Góp ý chủ đề `Bị từ chối` hoặc truy cập trái phép (`403`) |
| Hoàn thành | `.sl-badge--success` | Bài nhận thức/mô phỏng đã xong (`Đạt`), tiến độ hoàn tất |
| Đã hủy / Lưu trữ | `.sl-badge--info` | Kịch bản/bài tập/dữ liệu khi lưu trữ (`Lưu trữ`) thay cho xóa cứng (mục 9–10) |

## 2. Bảng trạng thái chi tiết 24 màn hình

| # | Tệp màn hình | Phụ trách | Loading | Empty | Error | Ready & Nhãn nghiệp vụ thật |
|---|---|---|---|---|---|---|
| 1 | `index.html` | Tuấn (SV1) | Đang tải danh sách module... | Chưa có module học tập. | Không tải được dữ liệu giới thiệu. | Hiển thị giới thiệu & các module tấn công/nhận thức/mã hóa |
| 2 | `pages/visitor/visitor-attack-preview.html` | Tuấn (SV1) | Đang tải kịch bản minh họa... | Chưa có kịch bản xem thử. | Lỗi tải kịch bản minh họa. | Hiển thị các bước minh họa phishing/brute-force |
| 3 | `pages/visitor/visitor-topic-feedback.html` | Tuấn (SV1) | Đang tải danh sách góp ý... | Chưa có đề xuất chủ đề nào. | Không tải được danh sách góp ý. | Nhãn: `đang chờ`, `đã duyệt`, `bị từ chối` |
| 4 | `pages/student/student-dashboard.html` | Tuấn (SV1) | Đang tải tiến độ học tập... | Chưa có dữ liệu tiến độ. | Lỗi tải bảng tiến độ. | Hiển thị tiến độ, điểm các module |
| 5 | `pages/student/student-attack-sim.html` | Tuấn (SV1) | Đang tải mô phỏng... | Chưa có tình huống mô phỏng. | Lỗi tải dữ liệu mô phỏng. | Điều khiển tiến/lùi; nhãn: `đang chờ`, `đạt`, `chưa đạt` |
| 6 | `pages/student/student-security-awareness.html` | Tuấn (SV1) | Đang tải bài nhận thức... | Chưa có câu hỏi nhận thức. | Lỗi tải/nộp bài nhận thức. | Chọn đáp án, phản hồi; nhãn: `đang chờ`, `đạt`, `chưa đạt` |
| 7 | `pages/student/student-crypto-auth.html` | Tuấn (SV1) | Đang tải công cụ mã hóa... | Chưa có lịch sử thử nghiệm. | Lỗi xử lý dữ liệu mã hóa. | Thử mã hóa, ma trận xác thực; nhãn: `lưu` |
| 8 | `pages/student/student-defense-guide.html` | Tuấn (SV1) | Đang tải checklist phòng thủ... | Chưa có mục hướng dẫn. | Không tải được tài liệu phòng thủ. | Hiển thị checklist phòng thủ & quy trình ứng phó |
| 9 | `pages/teacher/teacher-dashboard.html` | Phong (SV2) | Đang tải tổng quan lớp... | Chưa có dữ liệu lớp học. | Lỗi tải thống kê lớp. | Hiển thị tổng quan lớp, chương, mức hoàn thành |
| 10 | `pages/teacher/teacher-attack-scenario-build.html` | Phong (SV2) | Đang tải danh sách kịch bản... | Chưa có kịch bản nào. | Lỗi lưu/tải kịch bản. | Tạo/sửa kịch bản; nhãn: `hoạt động`, `vô hiệu hóa` |
| 11 | `pages/teacher/teacher-exercise-build.html` | Phong (SV2) | Đang tải ngân hàng bài tập... | Chưa có bài tập nhận thức. | Lỗi lưu/xóa bài tập. | CRUD bài tập; nhãn: `hoạt động`, `vô hiệu hóa` |
| 12 | `pages/teacher/teacher-grading.html` | Phong (SV2) | Đang tải danh sách bài nộp... | Chưa có bài nộp cần chấm. | Lỗi tải/lưu điểm chấm. | Xem bài nộp, nhận xét; nhãn: `đang chờ`, `đạt`, `chưa đạt` |
| 13 | `pages/teacher/teacher-class-analysis.html` | Phong (SV2) | Đang tải báo cáo phân tích... | Chưa có dữ liệu phân tích. | Không tải được báo cáo lớp. | Hiển thị báo cáo năng lực theo chương/tình huống |
| 14 | `pages/admin/admin-dashboard.html` | Linh (SV3) | Đang tải số liệu quản trị... | Chưa có dữ liệu thống kê. | Lỗi tải bảng điều khiển. | Hiển thị KPI hệ thống (`R`); phần duyệt góp ý là bổ sung của nhóm |
| 15 | `pages/admin/admin-user-management.html` | Linh (SV3) | Đang tải danh sách tài khoản... | Không tìm thấy tài khoản phù hợp. | Lỗi cập nhật tài khoản. | CRUD tài khoản SV/GV; nhãn: `hoạt động`, `vô hiệu hóa` |
| 16 | `pages/admin/admin-scenario-config.html` | Linh (SV3) | Đang tải cấu hình tình huống... | Chưa có tình huống mẫu. | Lỗi lưu cấu hình hệ thống. | Cấu hình tình huống/quyền; nhãn: `hoạt động`, `vô hiệu hóa` |
| 17 | `pages/shared/login.html` | Linh (SV3) | Đang xác thực phiên... | — (luôn hiển thị form) | Sai thông tin hoặc tài khoản bị khóa. | Đăng nhập, lưu phiên `localStorage`, chặn tài khoản vô hiệu hóa |
| 18 | `pages/shared/register.html` | Linh (SV3) | Đang kiểm tra đăng ký... | — (luôn hiển thị form) | Email trùng hoặc mật khẩu không đạt. | Tạo tài khoản mới theo chính sách mật khẩu |
| 19 | `pages/shared/forgot-password.html` | Linh (SV3) | Đang gửi yêu cầu... | — (luôn hiển thị form) | Lỗi kết nối hệ thống. | Trả thông báo trung tính, không lộ email có tồn tại hay không |
| 20 | `pages/shared/profile.html` | Linh (SV3) | Đang tải hồ sơ cá nhân... | Chưa có thông tin hồ sơ. | Lỗi cập nhật hồ sơ. | Xem/sửa tên, email; đổi mật khẩu |
| 21 | `pages/shared/settings.html` | Linh (SV3) | Đang tải cài đặt... | — (luôn hiển thị tùy chọn) | Lỗi lưu cài đặt. | Chọn giao diện sáng/tối/hệ thống, khôi phục dữ liệu |
| 22 | `pages/shared/notifications.html` | Linh (SV3) | Đang tải thông báo... | Không có thông báo mới. | Lỗi tải danh sách thông báo. | Thông báo từ bài nộp; nhãn: `đã đọc`, `chưa đọc` |
| 23 | `pages/shared/403.html` | Linh (SV3) | — (trang tĩnh) | — | — | Hiển thị đường dẫn bị chặn và vai trò hiện tại |
| 24 | `pages/shared/404.html` | Tuấn (SV1) | — (trang tĩnh) | — | — | Trang tĩnh báo không tìm thấy đường dẫn, giữ lối về |
