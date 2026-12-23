# Luồng người dùng — SecureLearn

Căn cứ: đề mục 19 (luồng người dùng phải xong trước khi code). Màn hình lấy theo `design/sitemap.md`.
Ký hiệu: `[màn]` là màn hình, `{...}` là trạng thái dữ liệu.

## 1. Khách — xem thử, góp ý, đăng ký

1. `[index]` → xem giới thiệu khóa, 4 vai trò, 3 cách truyền đạt.
2. "Xem kịch bản mẫu" → `[visitor-attack-preview]`: chọn kịch bản → xem từng bước; không lưu điểm.
3. "Góp ý" → nếu chưa đăng nhập → `[login?next=visitor-topic-feedback]` → `[register]` nếu chưa có tài khoản.
4. `[visitor-topic-feedback]`: nhập tiêu đề/nội dung → validate → gửi → `{pending}` → xem danh sách góp ý đã gửi.
5. Quên mật khẩu → `[forgot-password]` → thông báo trung tính, không lộ email có tồn tại hay không.

## 2. Sinh viên — luyện tập, nộp bài, theo dõi

1. `[login]` → `[student-dashboard]`: điểm trung bình, bài chờ chấm, danh sách bài nộp.
2. `[student-attack-sim]`: chọn kịch bản → đi từng bước → ra quyết định → nộp → `{pending}`.
3. `[student-security-awareness]`: chọn mức → trả lời → chấm điểm + giải thích → nộp.
4. `[student-crypto-auth]`: nhập văn bản → Caesar/Atbash/hash mô phỏng → đo độ mạnh mật khẩu.
5. `[student-defense-guide]`: checklist → thẻ lật → đố nhanh thuật ngữ.
6. `[notifications]` suy ra từ bài nộp; `[profile]` sửa tên/email, đổi mật khẩu.

## 3. Giảng viên — dựng học liệu, chấm, phân tích

1. `[login]` → `[teacher-dashboard]`: bài chờ chấm, phân bố trạng thái.
2. `[teacher-attack-scenario-build]`: tạo kịch bản nhiều bước → thêm/sửa bước → lưu hoặc vô hiệu hóa.
3. `[teacher-exercise-build]`: tạo câu hỏi + đáp án + giải thích → lưu hoặc vô hiệu hóa.
4. `[teacher-grading]`: mở bài nộp → xem câu trả lời → nhập điểm + nhận xét → `{passed|failed}`.
5. `[teacher-class-analysis]`: báo cáo theo loại bài và theo từng sinh viên.

## 4. Quản trị — duyệt, phân quyền, cấu hình

1. `[login]` → `[admin-dashboard]`: số liệu hệ thống, góp ý chờ duyệt.
2. Duyệt hoặc từ chối góp ý → `{approved|rejected}`.
3. `[admin-user-management]`: tìm/lọc → đổi vai trò → khóa/mở tài khoản (`{active|disabled}`); không cho tự khóa chính mình.
4. `[admin-scenario-config]`: khóa học → chương → bật/tắt kịch bản (`{active|disabled}`).

## 5. Dùng chung — hồ sơ, cài đặt, thông báo

- Lối vào đã chốt: `[profile]` (**Hồ sơ**) và `[settings]` (**Cài đặt**) là **hai mục ngang cấp trong menu tài khoản** (không phải đi qua `Hồ sơ` trước, không đưa `Cài đặt` lên thanh điều hướng nghiệp vụ; trên mobile vẫn giữ lối vào cả hai mục trong menu thu gọn).
1. `[profile]`: sửa tên/email → validate; đổi mật khẩu → kiểm tra chính sách mật khẩu.
2. `[settings]`: giao diện sáng/tối/hệ thống; khôi phục dữ liệu mẫu (xác nhận trước khi làm).
3. `[notifications]`: suy ra từ bài nộp/góp ý; đánh dấu đã đọc.

## 6. Quyền và lỗi

- Chưa đăng nhập vào trang nghiệp vụ → `[login?next=<đích>]`; sau đăng nhập quay lại `next` nếu hợp lệ.
- Sai vai trò → `[403?from=<đích>]` hiện đường dẫn bị chặn và vai trò hiện tại.
- URL không tồn tại → `[404]` giữ lối về.
- API lỗi → panel `error` + nút "Thử lại"; dữ liệu rỗng → panel `empty` + gợi ý hành động.
- Tài khoản bị khóa → `[login]` báo lỗi, không tạo phiên.

## 7. Bước kế

`docs/screen-list.md` — bảng 24 màn kèm người phụ trách (Tuấn SV1 / Phong SV2 / Linh SV3), mã video, cột PR.
