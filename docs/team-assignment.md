# Phân công nhóm — SecureLearn

Căn cứ: đề mục 15 (phân công và trách nhiệm chéo), mục 8 (bảng kiểm kê mẫu), mục 19 (thiết kế trước khi code), mục 16–18 (Git, Trello, video OBS).
Chốt ngày 2026-12-14.

## 1. Chênh lệch giữa mục 8 và mục 15

Bảng 9 dòng ở mục 8 có cột "Người phụ trách" ghi khác mục 15 ở 3 dòng:

| Tệp | Mục 8 ghi | Mục 15 suy ra |
|---|---|---|
| `student-crypto-auth.html` | SV2 | SV1 (Sinh viên) |
| `student-dashboard.html` | SV2 | SV1 (Sinh viên) |
| `teacher-dashboard.html` | SV3 | SV2 (Giảng viên) |

Nhóm chọn **mục 15** làm phân công chính thức vì đây là mục phân công của đề; bảng ở mục 8 là bảng khởi tạo mẫu và không đồng bộ với mục 15. Ba dòng trên giữ theo mục 15.

## 2. Trang dùng chung

- Mục 8 liệt kê 9 tệp: `index.html`, `login.html`, `register.html`, `forgot-password.html`, `profile.html`, `settings.html`, `notifications.html`, `403.html`, `404.html`.
- Mục 15 chỉ ghi SV1 có "**một phần** giao diện dùng chung", không nêu tên trang; SV2 và SV3 không được giao trang dùng chung.
- Nhóm chốt: Tuấn giữ `404.html`; index vốn là màn Khách nhưng được mục 8 xếp vào danh sách dùng chung nên vẫn tính là phần của Tuấn → thỏa "một phần". Linh nhận 7 trang còn lại.
- Đây là quyết định của nhóm, không phải yêu cầu của đề; đổi được nếu nhóm thống nhất lại.

## 3. Bảng phân công

| Người | Số màn | Màn nghiệp vụ | Trang dùng chung | Mã video |
|---|---|---|---|---|
| Tuấn (SV1) | 9 | index, visitor-attack-preview, visitor-topic-feedback, student-dashboard, student-attack-sim, student-security-awareness, student-crypto-auth, student-defense-guide | `404.html` | SV1-01..09 |
| Phong (SV2) | 5 | teacher-dashboard, teacher-attack-scenario-build, teacher-exercise-build, teacher-grading, teacher-class-analysis | — | SV2-01..05 |
| Linh (SV3) | 10 | admin-dashboard, admin-user-management, admin-scenario-config | login, register, forgot-password, profile, settings, notifications, 403 | SV3-01..10 |
| **Tổng** | **24** | **16** | **8** | |

Kèm theo: Phong phụ trách `db.json`, `routes.json` và `js/api.js` theo mục 15; Linh phụ trách sitemap, user-flow, hướng dẫn thành phần tối thiểu, bao phủ trạng thái và phát hành; Tuấn phụ trách `css/responsive.css` theo mục 15. Tuấn làm CSS gốc/responsive dùng chung theo TASK-SV1-CSS của nhóm; đợt demo chỉ dựng nền sơ bộ, không áp đặt bố cục cuối của 24 trang. Các phần khung khác chưa được đề định (auth.js, validators/filter) sẽ được nhóm thống nhất trước khi triển khai phần liên quan.

## 4. Trách nhiệm chéo (mục 15)

| Thành viên | Trách nhiệm chéo |
|---|---|
| Tuấn (SV1) | Mô phỏng tấn công/phòng thủ và bài nhận thức bằng JavaScript/DOM; một phần giao diện dùng chung; responsive |
| Phong (SV2) | Xây tình huống mô phỏng, tạo bài tập, chấm điểm; JavaScript/dữ liệu/mock API; review PR |
| Linh (SV3) | Tích hợp bố cục, điều hướng, dashboard; thiết kế bộ nhận thức bảo mật; bao phủ trạng thái; nhất quán toàn dự án; phát hành |

Mockup bắt buộc trước khi code (mục 19): Attack Simulation do Tuấn thiết kế và code; Security Awareness quiz do Linh thiết kế, Tuấn code.

## 5. Quy trình làm việc

- **Thiết kế trước code (mục 19 + quy ước nhóm):** toàn bộ mockup có màu hiện tại chỉ là demo tham khảo. LÀM CHUNG 2 dựng demo, thống nhất nền chung và CSS sơ bộ; hoàn tất KIỂM TRA LỚN 2 đủ 3 lần trước khi mở đợt 3. Trong đợt 3, người phụ trách thiết kế lại/hoàn thiện từng trang desktop/mobile → Tuấn xem giao diện thực tế và chấp nhận rõ trang/phiên bản → mới code trang đó. Quiz vẫn do Linh thiết kế, Tuấn code. Không đồng nhất chấp nhận demo hoặc merge tài liệu với duyệt thiết kế cuối; không bắt mọi người giữ nguyên bố cục demo.

- **Git (mục 16)**: nhánh `main` / `dev` / `feature/...`; luồng task → branch → code → commit → push → PR → review → merge `dev` → test → merge `main`. Phong review PR theo mục 15; Tuấn duyệt merge cuối (quy ước nhóm). Commit theo Conventional Commits; không dùng `update` / `done` / `final`.
- **Trello (mục 17)**: board 5 cột TỒN ĐỌNG → CẦN LÀM → ĐANG LÀM → CHỜ DUYỆT → HOÀN THÀNH (đã tạo, board `BTL-24`); mỗi card có mã, tệp/giao diện, người phụ trách, nhãn đợt, nhánh, link PR/commit, link video OBS. Nhóm không đặt deadline hay ngày bắt đầu trên thẻ; Tuấn tự bổ sung nếu cần.
- **Video OBS (mục 18)**: 1 video/màn do người phụ trách màn quay, có mặt + giọng, mở mockup, sửa nhỏ tại chỗ + commit, làm lại thao tác; tên `SVx-NN-screen-name.mp4`.
- **AI (mục 21)**: ghi `docs/ai-usage-report.md` với công cụ, prompt chính, phần AI sinh, phần tự sửa, cách kiểm chứng, điều học được; không nộp phần AI chưa hiểu.
