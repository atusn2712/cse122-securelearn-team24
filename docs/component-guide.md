# Hướng dẫn thành phần tối thiểu — SecureLearn

**Bản hướng dẫn nền:** 2026-12-15 (SV3 — Linh); bổ sung quy ước nền đã thống nhất nhóm (LÀM CHUNG 2). Phong (SV2) và Tuấn (SV1) tham chiếu các token và cấu trúc class dưới đây để đảm bảo đồng bộ giao diện toàn dự án.

**Đây là nền tham khảo dùng chung; chưa duyệt thiết kế cuối từng trang.** Guide và demo Hacker Zone là nền dùng chung, không phải bằng chứng giao diện từng trang đã được duyệt hoặc bố cục phải giữ nguyên. Mỗi người thiết kế lại/hoàn thiện trang mình phụ trách ở desktop/mobile, trình Tuấn duyệt thực tế trước code; thay đổi token/component dùng chung cần phối hợp với nhóm để tránh lệch nhau. Không hạ cỡ chữ hay badge chung để khớp ảnh demo; banner “DEMO THAM KHẢO” chỉ là chú thích trên ảnh demo, không đưa vào sản phẩm.

---

## 1. Design Tokens (bộ cyan)

Theo nền mẫu hiện có (`design/mockups/backgrounds/nen-dong/demo.html`), dự án sử dụng thuần CSS với các biến gốc sau (không thêm thư viện CSS bên thứ ba; Inter lấy từ Google Fonts, link trong từng trang). Bộ màu chốt 30/12 là **cyan**, thay bộ Hacker Zone xanh lá cũ:

```css
:root {
  /* Màu sắc */
  --bg-base: #04070f;
  --bg-surface: #0a1322;
  --bg-elevated: #0e1a30;
  --border-control: #527697;
  --border-subtle: rgba(0, 212, 255, 0.18);
  --border-strong: #00d4ff;

  --text-primary: #e9f4f0;
  --text-muted: #93a8b8;
  --accent-primary: #00d4ff;
  --accent-hover: #76e6ff;
  --accent-danger: #ff3b5c;
  --accent-warning: #ffb020;
  --accent-info: #83aeff;

  /* Typography: Inter cho chữ thường; Consolas chỉ cho logo, khung terminal, ô kết quả mã hóa */
  --font-sans: Inter, system-ui, -apple-system, 'Segoe UI', sans-serif;
  --font-mono: 'Consolas', 'Courier New', monospace;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.5rem;

  /* Spacing & Radius */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --radius-sm: 4px;
  --radius-md: 8px;
}
```

---

## 2. Danh sách Component tối thiểu

### 2.1. Header / Nav (`.sl-header`, `.sl-nav`)
- **Token**: nền `--bg-elevated`, viền dưới `1px solid var(--border-subtle)`, chữ `--text-primary`, link active `--accent-primary`.
- **Trạng thái**: `:hover` đổi màu chữ sang `--accent-primary`; `:focus-visible` viền `2px solid var(--accent-primary)`.
- **Quy ước điều hướng & menu tài khoản**: `.sl-nav` chỉ chứa các mục điều hướng nghiệp vụ theo vai trò (không thêm `Cài đặt` vào `.sl-nav`). `Hồ sơ` và `Cài đặt` đặt **ngang cấp trong menu tài khoản** (không bắt người dùng đi qua `Hồ sơ` trước). Trên mobile, dùng menu thu gọn nhưng vẫn giữ lối vào cả `Hồ sơ` và `Cài đặt`.

```html
<header class="sl-header">
  <a href="/index.html" class="sl-brand">SecureLearn</a>
  <nav class="sl-nav" aria-label="Điều hướng chính">
    <a href="#" class="sl-nav-link is-active">Tổng quan</a>
    <a href="#" class="sl-nav-link">Mô phỏng tấn công</a>
    <a href="#" class="sl-nav-link">Thông báo</a>
  </nav>
  <div class="sl-account-menu" aria-label="Menu tài khoản">
    <a href="/pages/shared/profile.html">Hồ sơ</a>
    <a href="/pages/shared/settings.html">Cài đặt</a>
  </div>
</header>
```

### 2.2. Card (`.sl-card`)
- **Token**: nền `--bg-surface`, viền `1px solid var(--border-subtle)`, padding `--space-4`, bo góc `--radius-md`.
- **Trạng thái**: `:hover` viền chuyển `--border-strong`.

```html
<article class="sl-card">
  <h3 class="sl-card-title">Tiêu đề thẻ</h3>
  <p class="sl-card-desc">Mô tả ngắn nội dung nghiệp vụ.</p>
</article>
```

### 2.3. Panel (`.sl-panel`)
- **Token**: nền `--bg-elevated`, viền `1px solid var(--border-subtle)`, padding `--space-6`, bo góc `--radius-md`, chữ `--text-primary`, font `--font-sans`. Dùng cho vùng chứa bảng, biểu mẫu, hoặc khu vực nội dung chính.
- **Trạng thái**: container tĩnh (không có `:hover`/`:focus` trực tiếp); khi vô hiệu hóa toàn vùng dùng `.is-disabled` (`opacity: 0.5; pointer-events: none`).

```html
<section class="sl-panel">
  <header class="sl-panel-header">
    <h2>Quản lý người dùng</h2>
  </header>
  <div class="sl-panel-body">...</div>
</section>
```

### 2.4. Tab (`.sl-tabs`, `.sl-tab`)
- **Token**: chữ `--text-muted`; tab đang chọn `.is-active` **dùng gạch chân** (`border-bottom: 2px solid var(--accent-primary)`) và chữ `--accent-primary`.
- **Trạng thái**: `:hover` sáng chữ `--text-primary`; `:focus-visible` outline `--accent-primary`; `[disabled]` opacity `0.45`, `cursor: not-allowed`.

```html
<div class="sl-tabs" role="tablist">
  <button class="sl-tab is-active" role="tab" aria-selected="true">Tất cả</button>
  <button class="sl-tab" role="tab" aria-selected="false">Hoạt động</button>
  <button class="sl-tab" role="tab" disabled>Đã khóa</button>
</div>
```

### 2.5. Badge trạng thái (`.sl-badge`)
- **Token**: font `--font-sans`, cỡ chữ `--text-xs`, padding `2px 8px`, bo góc `--radius-sm`, rõ nghĩa nghiệp vụ. Không hạ cỡ chữ hay thu gọn padding chung để khớp ảnh demo.
- **Quy ước chữ hiển thị**: Nhãn người dùng đọc là **tiếng Việt thuần**, không hiển thị kèm enum kỹ thuật, tên tệp hay đường dẫn API. Trạng thái bản nháp hiển thị **`Bản nháp`** với nhãn trung tính (không gộp với `Vô hiệu hóa`); trạng thái lưu trữ hiển thị **`Lưu trữ`**.
- **Trạng thái**: hiển thị tĩnh (không có `:hover`/`:focus`); trạng thái vô hiệu hóa thể hiện bằng `.sl-badge--danger` hoặc `.is-disabled` (`opacity: 0.5`).
- **Biến thể**:
  - `.sl-badge--success`: viền/chữ `--accent-primary` (`Đạt`, `Đã duyệt`, `Hoạt động`)
  - `.sl-badge--warning`: viền/chữ `--accent-warning` (`Đang chờ`, `Chưa đọc`)
  - `.sl-badge--danger`: viền/chữ `--accent-danger` (`Chưa đạt`, `Bị từ chối`, `Vô hiệu hóa`)
  - `.sl-badge--info`: viền/chữ `--accent-info` (`Đã đọc`, `Lưu trữ`, `Lưu`)
  - Nhãn trung tính (`.sl-badge` mặc định, viền `--border-subtle`, chữ `--text-muted`): dùng cho `Bản nháp` (không dùng màu đỏ của `Vô hiệu hóa`).

```html
<span class="sl-badge sl-badge--success">Hoạt động</span>
<span class="sl-badge sl-badge--warning">Đang chờ</span>
<span class="sl-badge sl-badge--danger">Vô hiệu hóa</span>
```

### 2.6. Form Field (`.sl-field`, `.sl-label`, `.sl-input`)
- **Token**: nền `--bg-base`, viền `1px solid var(--border-subtle)`, chữ `--text-primary`, font `--font-sans`, padding `--space-2` `--space-3`. Áp dụng thống nhất cho `input`, `select` và `textarea`.
- **Trạng thái**: `:focus` viền `--accent-primary`; `:disabled` opacity `0.5`; `.is-invalid` viền `--accent-danger`.

```html
<div class="sl-field">
  <label for="email" class="sl-label">Email</label>
  <input id="email" type="email" class="sl-input" placeholder="user@securelearn.local" />
  <span class="sl-field-error">Email không hợp lệ.</span>
</div>
```

### 2.7. Button (`.sl-btn`)
- **Token**: font `--font-sans`, padding `--space-2` `--space-4`, bo góc `--radius-sm`, `cursor: pointer`.
- **Biến thể**:
  - `.sl-btn--primary`: nền `--accent-primary`, chữ `--bg-base`
  - `.sl-btn--ghost`: nền trong suốt, viền `1px solid var(--border-strong)`, chữ `--accent-primary`
  - `.sl-btn--danger`: giữ nền đặc `--accent-danger`, chữ `#ffffff` (kiểm tra độ tương phản khi triển khai CSS dùng chung)
- **Trạng thái**: `:hover` tăng độ sáng (`--accent-hover`); `:focus-visible` outline `2px solid var(--accent-primary)`; `:disabled` opacity `0.45`, `cursor: not-allowed`.

```html
<button type="button" class="sl-btn sl-btn--primary">Lưu thay đổi</button>
<button type="button" class="sl-btn sl-btn--ghost" disabled>Đang xử lý</button>
```

### 2.8. Notice (`.sl-notice`)
- **Token**: nền `--bg-surface`, viền trái `4px solid`, padding `--space-3` `--space-4`, chữ `--text-primary`, cỡ chữ `--text-sm`, font `--font-sans`.
- **Trạng thái**: thông báo tĩnh (`role="status"` hoặc `role="alert"`), không có `:hover`/`:disabled`; nếu có nút đóng bên trong thì nút kế thừa trạng thái của `.sl-btn`.
- **Biến thể**: `.sl-notice--info`, `.sl-notice--success`, `.sl-notice--warning`, `.sl-notice--danger`.

```html
<div class="sl-notice sl-notice--info" role="status">
  Nếu email tồn tại trong hệ thống, hướng dẫn khôi phục sẽ được gửi.
</div>
```

### 2.9. State Panel (`.sl-state`)
- Dùng dạng khối cho 3 trạng thái bắt buộc trên mỗi màn hình gọi dữ liệu: `loading`, `empty`, `error`.
- **Token**: căn giữa trong `.sl-panel`, padding `--space-6`, chữ `--text-muted`, cỡ chữ `--text-sm`, font `--font-sans`, nút thử lại dùng `.sl-btn--ghost`.
- **Trạng thái**: khối hiển thị tĩnh; hiển thị nút **`Thử lại`** ở trạng thái lỗi khi thao tác có thể lặp lại (áp dụng đầy đủ `:hover`, `:focus-visible`, `:disabled` của `.sl-btn`).

```html
<!-- Loading -->
<div class="sl-state sl-state--loading" role="status">Đang tải dữ liệu...</div>

<!-- Empty -->
<div class="sl-state sl-state--empty">Chưa có dữ liệu hiển thị.</div>

<!-- Error -->
<div class="sl-state sl-state--error" role="alert">
  <p>Không thể tải dữ liệu. Vui lòng thử lại.</p>
  <button type="button" class="sl-btn sl-btn--ghost">Thử lại</button>
</div>
```

---

## 3. Phạm vi nền CSS đợt 2 & Mục chưa chuẩn hóa

### 3.1. Quy ước nền đã thống nhất cho CSS dùng chung
- **Khung trang rộng / hẹp**: phân biệt vùng trang nội dung rộng (dashboard, bảng, biểu mẫu hai cột) và vùng trang hẹp (đăng nhập, đăng ký, quên mật khẩu, 403); không ấn định cứng một chiều rộng pixel hay breakpoint cố định trong guide. Dùng bề rộng `390px` làm mốc kiểm tra mobile, không lấy làm breakpoint cứng.
- **Bảng dữ liệu & trường form**: ưu tiên chuẩn hóa bảng dữ liệu dùng chung cùng `select` / `textarea` theo token gốc. Không bắt buộc mọi bảng phải chuyển thành thẻ trên mobile; cách hiển thị bảng trên mobile chọn theo từng màn khi thiết kế lại.
- **Khối trạng thái `.sl-state`**: ưu tiên chuẩn hóa dạng khối cho `loading`, `empty`, `error` và hiển thị nút `Thử lại` khi thao tác có thể lặp lại.
- **Font (Tuấn chốt 02/01/2027)**: chữ thường, nhãn, nút, ô nhập dùng **Inter** (`--font-sans`, lấy từ Google Fonts). Consolas (`--font-mono`) chỉ dùng cho logo, khung terminal và ô kết quả mã hóa. Phần 2.1–2.9 và bảng token ở mục 1 đã cập nhật theo bộ cyan + font Inter; mô tả từng component giữ nguyên cấu trúc.

### 3.2. Các mục còn mở (chưa chuẩn hóa trong đợt này)
- **Toolbar (thanh lọc/tìm kiếm), thẻ KPI, thanh tiến độ (progress) và khối lựa chọn quiz**: chưa chuẩn hóa thành quy chuẩn dùng chung trong đợt 2.
- **Giao diện sáng**: chế độ Sáng / Tối / Hệ thống vẫn là yêu cầu nghiệp vụ của trang `Cài đặt`, nhưng **chưa chốt bảng màu giao diện sáng** trong đợt này.
