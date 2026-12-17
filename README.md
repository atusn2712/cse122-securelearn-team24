# SecureLearn — CSE122 BTL

Hệ thống hỗ trợ giảng dạy và học tập môn An toàn thông tin (frontend nhiều vai trò, dữ liệu qua mock API). Nhóm 3 sinh viên.

## Trạng thái

Đã hoàn thành đợt nền tảng (LÀM CHUNG 1) trên `dev`:

- Hồ sơ thiết kế: `design/sitemap.md`, `design/user-flow.md`, `docs/screen-list.md`, `docs/component-guide.md`, `docs/states.md`.
- Wireframe **24/24 màn** (48 PNG, 1440×900 và 390×844) trong `design/wireframe/` + `design/figma-link.txt` (Figma chung 63 frame: 15 mockup + 48 wireframe).
- Mock API: `db.json`, `routes.json`, `js/api.js`.

Đang ở đợt mockup + chốt giao diện + CSS dùng chung. Chưa có mã HTML/CSS sản phẩm trên `dev`: nhánh `feature/sv1-guest-screens` có bản thử 3 màn Khách nhưng chưa mở PR, chờ hoàn tất mockup bắt buộc và chốt giao diện theo mục 19.

## Thành viên và phân công

| Thành viên | Vai trò | Số màn | Màn hình |
|---|---|---|---|
| Tuấn (SV1) | Khách + Sinh viên + một phần dùng chung | 9 | index, 2 màn khách, 5 màn sinh viên, 404 |
| Phong (SV2) | Giảng viên | 5 | dashboard, dựng kịch bản, dựng bài tập, chấm bài, phân tích lớp |
| Linh (SV3) | Quản trị + tích hợp | 10 | 3 màn quản trị + 7 trang dùng chung |

Phân công chi tiết và trách nhiệm chéo: `docs/team-assignment.md`. Bảng kiểm kê 24 màn: `docs/screen-list.md`.

## Cấu trúc hiện có

```
db.json
routes.json
js/
  api.js
design/
  figma-link.txt
  sitemap.md
  user-flow.md
  wireframe/
    admin/
    shared/
    sv1/
    teacher/
  mockups/backgrounds/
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

## Chạy thử mock API

```bash
npx --yes json-server@0.17.4 --watch db.json --routes routes.json --port 3001 --static .
```

`--static .` phục vụ tệp tĩnh trong repo; `routes.json` ánh xạ `/api/*` về các collection trong `db.json`. Kiểm tra API tại `http://localhost:3001/api/users` hoặc `http://localhost:3001/api/attackScenarios`. Chi tiết endpoint và cấu trúc dữ liệu: `docs/api-guide.md`.

## Quy trình Git

- Nhánh: `main` / `dev` / `feature/...`.
- Luồng: task → branch → code → commit → push → PR → review → merge `dev` → test → merge `main`.
- Commit theo Conventional Commits: `feat:`, `fix:`, `style:`, `refactor:`, `docs:`; không dùng `update` / `done` / `final`.

## Xem thử nền động

Mở `design/mockups/backgrounds/nen-dong/demo.html` bằng trình duyệt. Đây là nền mưa ký tự dùng cho mockup index, không phải mã của sản phẩm.

## Ghi chú

- `db.json`, `routes.json`, `js/api.js` do Phong (SV2) phụ trách theo mục 15; đã có trên `dev`.
- Mockup bắt buộc trước khi code (mục 19): Attack Simulation canvas và Security Awareness quiz; chưa hoàn tất hai mockup này nên chưa bắt đầu code hoặc merge code màn mới.
- Video OBS và link PR sẽ được cập nhật khi từng màn hình hoàn thành.
