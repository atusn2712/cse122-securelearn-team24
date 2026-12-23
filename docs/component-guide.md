# Hướng dẫn thành phần tối thiểu — SecureLearn

**Bản hướng dẫn nền:** 2026-12-15 (SV3 — Linh). Phong (SV2) và Tuấn (SV1) tham chiếu các token và cấu trúc class dưới đây để đảm bảo đồng bộ giao diện toàn dự án.

Guide và demo Hacker Zone là nền dùng chung, không phải bằng chứng giao diện từng trang đã được duyệt hoặc bố cục phải giữ nguyên. Mỗi người thiết kế lại/hoàn thiện trang mình phụ trách ở desktop/mobile, trình Tuấn duyệt thực tế trước code; thay đổi token/component dùng chung cần phối hợp với nhóm để tránh lệch nhau.

---

## 1. Design Tokens (Hacker Zone Style)

Theo nền mẫu hiện có (`design/mockups/backgrounds/nen-dong/demo.html`), dự án sử dụng thuần CSS với các biến gốc sau (không thêm font ngoài hoặc thư viện CSS bên thứ ba):

```css
:root {
  /* Màu sắc */
  --bg-base: #050806;
  --bg-surface: rgba(10, 18, 14, 0.88);
  --bg-elevated: rgba(14, 26, 20, 0.95);
  --border-subtle: rgba(0, 255, 156, 0.22);
  --border-strong: #00ff9c;

  --text-primary: #e6fff4;
  --text-muted: rgba(230, 255, 244, 0.68);
  --accent-primary: #00ff9c;
  --accent-hover: #33ffb0;
  --accent-danger: #ff3860;
  --accent-warning: #ffdd57;
  --accent-info: #3298dc;

  /* Typography */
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

```html
<header class="sl-header">
  <a href="/index.html" class="sl-brand">SecureLearn</a>
  <nav class="sl-nav" aria-label="Điều hướng chính">
    <a href="#" class="sl-nav-link is-active">Tổng quan</a>
    <a href="#" class="sl-nav-link">Hồ sơ</a>
    <a href="#" class="sl-nav-link">Cài đặt</a>
  </nav>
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
- **Token**: nền `--bg-elevated`, viền `1px solid var(--border-subtle)`, padding `--space-6`, bo góc `--radius-md`, chữ `--text-primary`, font `--font-mono`. Dùng cho vùng chứa bảng, biểu mẫu, hoặc khu vực nội dung chính.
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
- **Token**: chữ `--text-muted`, tab đang chọn `.is-active` có chữ `--accent-primary` và viền dưới `2px solid var(--accent-primary)`.
- **Trạng thái**: `:hover` sáng chữ `--text-primary`; `:focus-visible` outline `--accent-primary`; `[disabled]` opacity `0.45`, `cursor: not-allowed`.

```html
<div class="sl-tabs" role="tablist">
  <button class="sl-tab is-active" role="tab" aria-selected="true">Tất cả</button>
  <button class="sl-tab" role="tab" aria-selected="false">Hoạt động</button>
  <button class="sl-tab" role="tab" disabled>Đã khóa</button>
</div>
```

### 2.5. Badge trạng thái (`.sl-badge`)
- **Token**: font `--font-mono`, cỡ chữ `--text-xs`, padding `2px 8px`, bo góc `--radius-sm`, rõ nghĩa nghiệp vụ.
- **Trạng thái**: hiển thị tĩnh (không có `:hover`/`:focus`); trạng thái vô hiệu hóa thể hiện bằng `.sl-badge--danger` hoặc `.is-disabled` (`opacity: 0.5`).
- **Biến thể**:
  - `.sl-badge--success`: viền/chữ `--accent-primary` (đạt, đã duyệt, hoạt động)
  - `.sl-badge--warning`: viền/chữ `--accent-warning` (đang chờ, chưa đọc)
  - `.sl-badge--danger`: viền/chữ `--accent-danger` (chưa đạt, bị từ chối, vô hiệu hóa)
  - `.sl-badge--info`: viền/chữ `--accent-info` (đã đọc, lưu)

```html
<span class="sl-badge sl-badge--success">Hoạt động</span>
<span class="sl-badge sl-badge--warning">Đang chờ</span>
<span class="sl-badge sl-badge--danger">Vô hiệu hóa</span>
```

### 2.6. Form Field (`.sl-field`, `.sl-label`, `.sl-input`)
- **Token**: nền `--bg-base`, viền `1px solid var(--border-subtle)`, chữ `--text-primary`, font `--font-mono`, padding `--space-2` `--space-3`.
- **Trạng thái**: `:focus` viền `--accent-primary`; `:disabled` opacity `0.5`; `.is-invalid` viền `--accent-danger`.

```html
<div class="sl-field">
  <label for="email" class="sl-label">Email</label>
  <input id="email" type="email" class="sl-input" placeholder="user@securelearn.local" />
  <span class="sl-field-error">Email không hợp lệ.</span>
</div>
```

### 2.7. Button (`.sl-btn`)
- **Token**: font `--font-mono`, padding `--space-2` `--space-4`, bo góc `--radius-sm`, `cursor: pointer`.
- **Biến thể**:
  - `.sl-btn--primary`: nền `--accent-primary`, chữ `--bg-base`
  - `.sl-btn--ghost`: nền trong suốt, viền `1px solid var(--border-strong)`, chữ `--accent-primary`
  - `.sl-btn--danger`: nền `--accent-danger`, chữ `#ffffff`
- **Trạng thái**: `:hover` tăng độ sáng (`--accent-hover`); `:focus-visible` outline `2px solid var(--accent-primary)`; `:disabled` opacity `0.45`, `cursor: not-allowed`.

```html
<button type="button" class="sl-btn sl-btn--primary">Lưu thay đổi</button>
<button type="button" class="sl-btn sl-btn--ghost" disabled>Đang xử lý</button>
```

### 2.8. Notice (`.sl-notice`)
- **Token**: nền `--bg-surface`, viền trái `4px solid`, padding `--space-3` `--space-4`, chữ `--text-primary`, cỡ chữ `--text-sm`, font `--font-mono`.
- **Trạng thái**: thông báo tĩnh (`role="status"` hoặc `role="alert"`), không có `:hover`/`:disabled`; nếu có nút đóng bên trong thì nút kế thừa trạng thái của `.sl-btn`.
- **Biến thể**: `.sl-notice--info`, `.sl-notice--success`, `.sl-notice--warning`, `.sl-notice--danger`.

```html
<div class="sl-notice sl-notice--info" role="status">
  Nếu email tồn tại trong hệ thống, hướng dẫn khôi phục sẽ được gửi.
</div>
```

### 2.9. State Panel (`.sl-state`)
- Dùng cho 3 trạng thái bắt buộc trên mỗi màn hình: `loading`, `empty`, `error`.
- **Token**: căn giữa trong `.sl-panel`, padding `--space-6`, chữ `--text-muted`, cỡ chữ `--text-sm`, font `--font-mono`, nút thử lại dùng `.sl-btn--ghost`.
- **Trạng thái**: khối hiển thị tĩnh; nút hành động bên trong ("Thử lại") áp dụng đầy đủ `:hover`, `:focus-visible`, `:disabled` của `.sl-btn`.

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
