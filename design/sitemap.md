# Sơ đồ trang — SecureLearn

Dựng lại chỉ từ đề. Không dùng bản phân công nào trước đây.

## 1. Căn cứ

- Mục 8: 16 màn nghiệp vụ (index 1 + khách 2 + sinh viên 5 + giảng viên 5 + quản trị 3).
- Mục 8 có khối "Màn hình dùng chung": index.html, login.html, register.html, forgot-password.html, profile.html, settings.html, notifications.html, 403.html, 404.html.
- Mục 15: SV1 = Khách + Sinh viên, kèm "một phần giao diện dùng chung"; SV2 = Giảng viên; SV3 = Quản trị + "tích hợp bố cục, điều hướng, dashboard", "nhất quán toàn dự án".
- Sau khi gộp `index.html` bị trùng, còn đúng 24 tệp `.html` (16 nghiệp vụ + 8 dùng chung) — khớp cây trang bên dưới. Bảng 9 dòng ở mục 8 có cột "Người phụ trách" lệch mục 15 (crypto-auth và student-dashboard ghi SV2, teacher-dashboard ghi SV3); nhóm lấy mục 15 làm chuẩn.

## 2. Suy ra từ đề

| Vai | Người | Màn nghiệp vụ | Trang dùng chung | Tổng |
|---|---|---|---|---|
| SV1 | Tuấn | 8 = index + 2 khách + 5 sinh viên | 1 = 404 | 9 |
| SV2 | Phong | 5 giảng viên (+ `db.json`, `api.js`) | 0 | 5 |
| SV3 | Linh | 3 quản trị | 7 = login, register, forgot-password, profile, settings, notifications, 403 | 10 |
| **Tổng** | | **16** | **8** | **24** |

Đổi vai ngày 2026-12-13: Tuấn = SV1, Linh = SV3; Phong giữ SV2. Mã video giữ theo vai: Tuấn SV1-01..09, Phong SV2-01..05, Linh SV3-01..10.

Đề chỉ nói SV1 làm "một phần giao diện dùng chung", không chỉ định trang nào. Chốt 2026-12-14: Tuấn giữ 404 (index vốn là màn Khách nhưng được mục 8 xếp vào danh sách dùng chung) để thỏa "một phần"; Linh nhận 7 trang còn lại. Lý do: cân tải và gắn với phần tích hợp/trạng thái của SV3; ghi chi tiết ở `docs/team-assignment.md`.

## 3. Cây trang (24 tệp)

```
SecureLearn
├── index.html                                  SV1-01  Khách
├── pages/
│   ├── visitor/
│   │   ├── visitor-attack-preview.html         SV1-02  Khách
│   │   └── visitor-topic-feedback.html         SV1-03  Khách
│   ├── student/
│   │   ├── student-dashboard.html              SV1-04  Sinh viên
│   │   ├── student-attack-sim.html             SV1-05  Sinh viên
│   │   ├── student-security-awareness.html     SV1-06  Sinh viên
│   │   ├── student-crypto-auth.html            SV1-07  Sinh viên
│   │   └── student-defense-guide.html          SV1-08  Sinh viên
│   ├── teacher/
│   │   ├── teacher-dashboard.html              SV2-01  Giảng viên
│   │   ├── teacher-attack-scenario-build.html  SV2-02  Giảng viên
│   │   ├── teacher-exercise-build.html         SV2-03  Giảng viên
│   │   ├── teacher-grading.html                SV2-04  Giảng viên
│   │   └── teacher-class-analysis.html         SV2-05  Giảng viên
│   ├── admin/
│   │   ├── admin-dashboard.html                SV3-01  Quản trị
│   │   ├── admin-user-management.html          SV3-02  Quản trị
│   │   └── admin-scenario-config.html          SV3-03  Quản trị
│   └── shared/
│       ├── login.html                          SV3-04  Dùng chung
│       ├── register.html                       SV3-05  Dùng chung
│       ├── forgot-password.html                SV3-06  Dùng chung
│       ├── profile.html                        SV3-07  Dùng chung
│       ├── settings.html                       SV3-08  Dùng chung
│       ├── notifications.html                  SV3-09  Dùng chung
│       ├── 403.html                            SV3-10  Dùng chung
│       └── 404.html                            SV1-09  Dùng chung
```

## 4. Điều hướng theo vai trò

| Vai trò | Mục trên thanh điều hướng |
|---|---|
| Khách | Trang chủ · Xem kịch bản tấn công · Góp ý · Đăng nhập · Đăng ký |
| Sinh viên | Tổng quan · Mô phỏng tấn công · Nhận thức bảo mật · Mã hóa & xác thực · Cẩm nang phòng thủ · Thông báo · Hồ sơ |
| Giảng viên | Tổng quan · Kịch bản tấn công · Bài tập nhận thức · Chấm bài · Phân tích lớp · Thông báo · Hồ sơ |
| Quản trị | Tổng quan · Người dùng · Khóa học & kịch bản · Thông báo · Hồ sơ |

## 5. Quy tắc truy cập

- Trang nghiệp vụ khai báo vai trò được phép; sai vai trò → `pages/shared/403.html?from=<đường dẫn>`.
- Chưa đăng nhập vào trang Sinh viên/Giảng viên/Quản trị → `login.html?next=<đường dẫn>`.
- Trang Khách mở tự do; gửi góp ý bắt buộc đăng nhập.
- Sau đăng nhập quay về `next` nếu hợp lệ, ngược lại về tổng quan của vai trò.

## 6. Trạng thái dùng chung cho mọi màn gọi dữ liệu

| Trạng thái | Quy ước |
|---|---|
| Đang tải | `[data-state-panel="loading"]` thay nội dung |
| Rỗng | `[data-state-panel="empty"]` kèm gợi ý hành động |
| Lỗi | `[data-state-panel="error"]` kèm nút "Thử lại" |
| Bị chặn | 403 nêu đường dẫn bị chặn và vai trò hiện tại |

## 7. Bước kế

1. `design/user-flow.md` — 4 luồng chính + luồng lỗi.
2. `docs/screen-list.md` — bảng kiểm kê 24 màn kèm người phụ trách, video, PR.
3. `design/wireframes/` — wireframe 1440×900 và 390×844.
4. `design/mockups/` — gồm 2 mockup bắt buộc: Attack Simulation canvas và Security Awareness quiz.
