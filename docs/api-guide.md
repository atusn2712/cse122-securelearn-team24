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

## Cấu trúc cần giữ ổn định

`attackScenarios[].steps` là mảng: `{ order, actor: "attacker" | "defender", text }`
— dùng chung ở `student-attack-sim` (SV1) và `admin-scenario-config` (SV3).
Đổi cấu trúc này phải báo trước.
