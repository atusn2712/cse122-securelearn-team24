# SecureLearn — CSE122 BTL

Hệ thống hỗ trợ giảng dạy và học tập môn An toàn thông tin (frontend nhiều vai trò, dữ liệu qua mock API). Nhóm 3 sinh viên.

## Trạng thái

Đang ở giai đoạn thiết kế + triển khai theo mục 19 của đề: đã có sơ đồ trang, luồng người dùng, bảng kiểm kê màn hình, mockup. Đã có mockup + mã cho 3 màn Khách của Tuấn (SV1): trang chủ `index.html` (kèm `js/matrix-bg.js`), `pages/visitor/visitor-attack-preview.html` (Xem kịch bản tấn công), `pages/visitor/visitor-topic-feedback.html` (Góp ý chủ đề). Ba màn này đọc dữ liệu thật qua `js/api.js` (`/api/*` → `db.json`) và có đủ trạng thái loading / empty / error / ready. Năm màn Sinh viên + 404 của SV1 và toàn bộ màn Giảng viên (SV2), Quản trị + trang dùng chung (SV3) chưa có mã nguồn.

## Thành viên và phân công

| Thành viên | Vai trò | Số màn | Màn hình |
|---|---|---|---|
| Tuấn (SV1) | Khách + Sinh viên + một phần dùng chung | 9 | index, 2 màn khách, 5 màn sinh viên, 404 |
| Phong (SV2) | Giảng viên | 5 | dashboard, dựng kịch bản, dựng bài tập, chấm bài, phân tích lớp |
| Linh (SV3) | Quản trị + tích hợp | 10 | 3 màn quản trị + 7 trang dùng chung |

Phân công chi tiết và trách nhiệm chéo: `docs/team-assignment.md`. Bảng kiểm kê 24 màn: `docs/screen-list.md`.

## Cấu trúc hiện có

```
index.html
db.json
routes.json
js/
  api.js
  matrix-bg.js
pages/
  visitor/
    visitor-attack-preview.html
    visitor-topic-feedback.html
design/
  sitemap.md
  user-flow.md
  mockups/
    index-desktop-1440.png
    index-mobile-390x844.png
    visitor-attack-preview-desktop-1440.png
    visitor-attack-preview-mobile-390x844.png
    visitor-topic-feedback-desktop-1440.png
    visitor-topic-feedback-mobile-390x844.png
    backgrounds/
      bg-matrix-1440.png
      bg-matrix-390.png
      nen-dong/
        demo.html
        matrix-bg.js
docs/
  api-guide.md
  component-guide.md
  screen-list.md
  states.md
  team-assignment.md
```

## Chạy thử

Các trang gọi API qua đường dẫn cùng gốc `/api/*` (`js/api.js`) nên cần mở qua JSON Server (không mở trực tiếp `file://`):

```bash
npx --yes json-server@0.17.4 --watch db.json --routes routes.json --port 3001 --static .
```

Mở `http://localhost:3001/index.html`. `--static .` phục vụ luôn tệp HTML/CSS/JS trong repo, `routes.json` ánh xạ `/api/*` về các collection trong `db.json`. Chi tiết endpoint và cấu trúc dữ liệu: `docs/api-guide.md`.

## Quy trình Git

- Nhánh: `main` / `dev` / `feature/...`.
- Luồng: task → branch → code → commit → push → PR → review → merge `dev` → test → merge `main`.
- Commit theo Conventional Commits: `feat:`, `fix:`, `style:`, `refactor:`, `docs:`; không dùng `update` / `done` / `final`.

## Xem thử nền động

Mở `design/mockups/backgrounds/nen-dong/demo.html` bằng trình duyệt. Đây là nền mưa ký tự dùng cho mockup index, không phải mã của sản phẩm.

## Ghi chú

- `db.json`, `routes.json`, `js/api.js` do Phong (SV2) phụ trách theo mục 15, đã có trên nhánh `dev`.
- Mockup bắt buộc trước khi code (mục 19): Attack Simulation canvas và Security Awareness quiz.
- Trang dùng chung `pages/shared/login.html`, `register.html`, ... chưa có (SV3) nên các liên kết đăng nhập/đăng ký tạm thời chưa mở được; form Góp ý chủ đề đang chặn gửi bằng thông báo cần đăng nhập cho tới khi có quy ước phiên đăng nhập của SV3.
- Video OBS và link PR sẽ được cập nhật khi từng màn hình hoàn thành.
