# SecureLearn — CSE122 BTL

Hệ thống hỗ trợ giảng dạy và học tập môn An toàn thông tin (frontend nhiều vai trò, dữ liệu qua mock API). Nhóm 3 sinh viên.

## Trạng thái

Đã hoàn thành đợt nền tảng (LÀM CHUNG 1) trên `dev`:

- Hồ sơ thiết kế: `design/sitemap.md`, `design/user-flow.md`, `docs/screen-list.md`, `docs/component-guide.md`, `docs/states.md`.
- Wireframe **24/24 màn** (48 PNG, 1440×900 và 390×844) trong `design/wireframe/`. Xem thứ tự Page, số frame hiện tại và link các bản thử trong [hồ sơ Figma](design/figma-link.txt).
- Mock API: `db.json`, `routes.json`, `js/api.js`.

Đang ở LÀM CHUNG 2: dựng demo tham khảo + thống nhất nền giao diện + CSS dùng chung sơ bộ. Tất cả mockup có màu hiện tại, gồm demo SV1 và các màn Khách, chưa phải thiết kế cuối được duyệt để code. Nhánh `feature/sv1-guest-screens` có bản thử 3 màn Khách, không coi là sản phẩm giao diện đã hoàn tất.

Quy trình thiết kế của nhóm: demo tham khảo → người phụ trách thiết kế lại/hoàn thiện từng trang desktop và mobile → Tuấn xem giao diện thực tế, yêu cầu sửa hoặc chấp nhận rõ trang/phiên bản → mới code trang đó. Duyệt demo/merge PR tài liệu không phải duyệt giao diện cuối. Giữ cổng hoàn tất LÀM CHUNG 2 và KIỂM TRA LỚN 2 đủ 3 lần trước khi mở đợt 3; trong đợt 3 vẫn phải qua cổng thiết kế/duyệt của từng trang trước code. Không cần khóa toàn bộ 24 bố cục cùng lúc.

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
- Luồng Git (mục 16): task → branch → code → commit → push → PR → review → merge `dev` → test → merge `main`.
- Cổng thiết kế trước bước code (mục 19 + quy ước nhóm): thiết kế lại/hoàn thiện từng trang desktop/mobile từ demo tham khảo → duyệt giao diện thực tế của trang đó → code. Review PR code là bước khác, không thay duyệt thiết kế trước code.
- Commit theo Conventional Commits: `feat:`, `fix:`, `style:`, `refactor:`, `docs:`; không dùng `update` / `done` / `final`.

## Xem thử nền động

Mở `design/mockups/backgrounds/nen-dong/demo.html` bằng trình duyệt. Đây là nền mưa ký tự dùng cho mockup index, không phải mã của sản phẩm.

## Ghi chú

- `db.json`, `routes.json`, `js/api.js` do Phong (SV2) phụ trách theo mục 15; đã có trên `dev`.
- Mockup bắt buộc trước khi code (mục 19): Attack Simulation canvas và Security Awareness quiz. Có đủ ảnh demo của hai màn không cho phép bỏ qua thiết kế lại và duyệt giao diện từng trang; quiz do Linh thiết kế, Tuấn code. Số frame Figma/bằng chứng xuất ảnh và trạng thái demo xem tại `design/figma-link.txt`.
- Video OBS và link PR sẽ được cập nhật khi từng màn hình hoàn thành.
