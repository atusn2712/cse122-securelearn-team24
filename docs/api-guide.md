# Mock API — hướng dẫn sử dụng

Nguồn dữ liệu duy nhất cho toàn hệ thống. Không có bản tạm riêng: mọi màn đọc/ghi
qua `js/api.js`, dữ liệu nằm trong `db.json`.

## Cách chạy

```bash
npx --yes json-server@0.17.4 --watch db.json --routes routes.json --port 3001 --static .
```

Phải dùng json-server v0.17.4: v1 bỏ flag `--watch`/`--routes`; thiếu `--static .` thì
JSON Server không phục vụ tệp HTML/JS/CSS trong repo. Sau khi chạy, kiểm API tại
`http://localhost:3001/api/users` (khi đã có trang HTML thì mở qua cùng cổng này; hoặc
bật proxy `/api` nếu chạy frontend ở cổng khác). `routes.json` ánh xạ mọi route `/api/*`
về gốc JSON Server để khớp `API_BASE = "/api"` trong `js/api.js`.

## Một cửa vào duy nhất

Chỉ gọi API qua `js/api.js`, không `fetch` rải rác ở các trang khác.

```js
import { api, ApiError } from "/js/api.js";

try {
  const list  = await api.list("attackScenarios");
  const one   = await api.get("users", 4);
  const made  = await api.create("submissions", { userId: 4, questionId: 1, answer: "safe" });
  const saved = await api.patch("submissions", made.id, { status: "passed", score: 10 });
  await api.remove("submissions", made.id);
} catch (err) {
  if (err instanceof ApiError) console.error(err.status, err.message);
}
```

## Endpoint

| Thao tác | HTTP | Route |
|---|---|---|
| list  | GET    | `/api/{resource}` |
| get   | GET    | `/api/{resource}/{id}` |
| create| POST   | `/api/{resource}` |
| update| PUT    | `/api/{resource}/{id}` |
| patch | PATCH  | `/api/{resource}/{id}` |
| remove| DELETE | `/api/{resource}/{id}` |

Mọi lỗi ném `ApiError` kèm `status` (0 khi không kết nối được máy chủ).

## 11 entity

`users`, `courses`, `chapters`, `lessons`, `attackScenarios`,
`awarenessQuestions`, `cryptoLabs`, `submissions`, `passwordPolicies`,
`aiTutorLogs`, `topicSuggestions`.

### Chi tiết hợp đồng dữ liệu cho các entity mở rộng

1. **`cryptoLabs`**:
   - Trường: `{ id, title, algorithm, shift?, status: "published" | "draft" }`.
   - Thuật toán seed: `caesar-demo` (shift: 3), `symmetric-vs-asymmetric-demo`, `atbash-demo` (Atbash đối xứng), `hash-demo` (hàm băm một chiều).

2. **`submissions`**:
   - Hỗ trợ cả 2 dạng bài: nhận thức (`awareness`) và mô phỏng tấn công (`attack-sim`).
   - Bài nhận thức: `{ id, userId, kind: "awareness", module: "awareness", questionId, answer, score, feedback, status, submittedAt }`.
   - Bài mô phỏng tấn công: `{ id, userId, kind: "attack-sim", module: "attack-sim", scenarioId, stepsDone, score, feedback, status, submittedAt }`.
   - Trạng thái `status`: `"pending"` (đang chờ chấm), `"passed"` (đạt), `"failed"` (chưa đạt), `"archived"` (lưu trữ).
   - Tương thích ngược: nếu thiếu `kind`/`module`, client mặc định hiểu là `"awareness"`.

3. **`topicSuggestions`**:
   - Trường: `{ id, userId, topic, note, status, response }`.
   - Trạng thái `status`:
     - `"new"`: đang chờ duyệt (hiển thị "đang chờ" trên giao diện).
     - `"reviewed"`: đã duyệt (hiển thị "đã duyệt").
     - `"rejected"`: bị từ chối (hiển thị "bị từ chối").
   - Trường `response`: chuỗi văn bản chứa phản hồi hoặc lý do từ giảng viên / quản trị viên (chuỗi rỗng khi chưa xử lý).

4. **`attackScenarios[].steps`**:
   - Mảng phẳng: `[{ order, actor: "attacker" | "defender", text }]`.
   - **Cách client dựng 2 làn tấn công / phòng thủ**: Client duyệt mảng `steps` theo `order`. Khi `actor === "attacker"`, phần tử được render sang cột/làn "Tấn công" (bên trái hoặc nhãn Attacker); khi `actor === "defender"`, phần tử được render sang cột/làn "Phòng thủ" (bên phải hoặc nhãn Defender). Không lồng mảng phức tạp.

5. **`aiTutorLogs`**:
   - Giữ mảng rỗng `[]` trong `db.json`. Chức năng AI Tutor là nội dung tùy chọn (mục 12), nhóm không triển khai AI backend nên giữ entity này để dự phòng mở rộng và không gây lỗi khi gọi `GET /api/aiTutorLogs`.

## Cấu trúc cần giữ ổn định

`attackScenarios[].steps` là mảng: `{ order, actor: "attacker" | "defender", text }`
— dùng chung ở `student-attack-sim` (SV1) và `admin-scenario-config` (SV3).
Đổi cấu trúc này phải báo trước.

