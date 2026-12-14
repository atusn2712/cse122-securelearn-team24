# SecureLearn — CSE122 BTL

Hệ thống hỗ trợ giảng dạy và học tập môn An toàn thông tin (frontend nhiều vai trò, dữ liệu qua mock API). Nhóm 3 sinh viên.

## Trạng thái

Đang ở giai đoạn thiết kế theo mục 19 của đề: sơ đồ trang, luồng người dùng, bảng kiểm kê màn hình, mockup. **Chưa có mã nguồn HTML/CSS/JavaScript**; repo hiện chỉ chứa tài liệu thiết kế.

## Thành viên và phân công

| Thành viên | Vai trò | Số màn | Màn hình |
|---|---|---|---|
| Tuấn (SV1) | Khách + Sinh viên + một phần dùng chung | 9 | index, 2 màn khách, 5 màn sinh viên, 404 |
| Phong (SV2) | Giảng viên | 5 | dashboard, dựng kịch bản, dựng bài tập, chấm bài, phân tích lớp |
| Linh (SV3) | Quản trị + tích hợp | 10 | 3 màn quản trị + 7 trang dùng chung |

Phân công chi tiết và trách nhiệm chéo: `docs/team-assignment.md`. Bảng kiểm kê 24 màn: `docs/screen-list.md`.

## Cấu trúc hiện có

```
design/
  sitemap.md
  user-flow.md
  mockups/backgrounds/
    bg-matrix-1440.png
    bg-matrix-390.png
    nen-dong/
      demo.html
      matrix-bg.js
docs/
  screen-list.md
  team-assignment.md
```

## Quy trình Git

- Nhánh: `main` / `dev` / `feature/...`.
- Luồng: task → branch → code → commit → push → PR → review → merge `dev` → test → merge `main`.
- Commit theo Conventional Commits: `feat:`, `fix:`, `style:`, `refactor:`, `docs:`; không dùng `update` / `done` / `final`.

## Xem thử nền động

Mở `design/mockups/backgrounds/nen-dong/demo.html` bằng trình duyệt. Đây là nền mưa ký tự dùng cho mockup index, không phải mã của sản phẩm.

## Ghi chú

- `db.json` và `js/api.js` do Phong (SV2) phụ trách theo mục 15; chưa có trong repo.
- Mockup bắt buộc trước khi code (mục 19): Attack Simulation canvas và Security Awareness quiz.
- Video OBS và link PR sẽ được cập nhật khi từng màn hình hoàn thành.
