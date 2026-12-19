# Holy Quran

Repo của app Muslim - Holy Quran. Hiện có design token: các biến thiết kế của app (Android, khung 360 × 800), lấy từ trang Foundation trong tệp Figma "HQ001 - Holy Quran". Lấy ngày 19/12/2026.

| Tệp | Dùng để |
|---|---|
| `design-tokens/tokens.json` | Nguồn gốc, giữ nguyên tên biến trong Figma. Sửa ở đây. |
| `design-tokens/tokens.css` | Biến CSS, tự sinh từ `tokens.json`. Không sửa tay. |
| `design-tokens/build.mjs` | Sinh lại `tokens.css` và báo lỗi nếu token trỏ sai. |

## Chọn token nào

Màu chia 2 cấp, cấp sau trỏ về cấp trước:

```
palette          semantic
brand/600    →   surface/brand/primary
#02a262          nền màu thương hiệu (xanh lá)
```

1. Trên màn hình, dùng token **semantic** theo vai trò: surface là nền, text là chữ, icon là icon, stroke là viền, state là trạng thái.
2. Không dùng thẳng **palette**. Palette chỉ để semantic trỏ vào.
3. Tệp Figma chưa có token component, nên nút, thẻ, chip... cũng dùng semantic.

Khoảng cách dùng `gap & margin`, bo góc dùng `corner radius`, không dùng `root`. Chữ dùng cả kiểu chữ (ví dụ `body/14px/regular`), không ghép lẻ cỡ chữ với chiều cao dòng.

```css
@import './design-tokens/tokens.css';

.cta {
  background: var(--hq-surface-brand-primary);
  color: var(--hq-text-neutral-inverse);
  padding: var(--hq-gap-margin-12) var(--hq-gap-margin-16);
  border-radius: var(--hq-corner-radius-full);
}
```

Bộ semantic có ba mode: **Light** (mặc định), **Warm** (tông vàng kem, dùng cho chế độ đọc ấm) và **Dark**. Thêm `data-theme="warm"` hoặc `data-theme="dark"` vào thẻ `<html>` để đổi. `tokens.css` không kèm font, dự án cần tự nạp Rethink Sans.

## Cập nhật khi Figma đổi

1. Sửa giá trị trong `tokens.json`.
2. Chạy `node design-tokens/build.mjs` (không cần cài gói nào).
3. Sửa bảng dưới đây nếu thêm, xoá hoặc đổi giá trị token, rồi commit cả ba tệp.

Cách viết trong `tokens.json`: `{palette.brand.600}` là trỏ tới token khác. Màu có `$extensions.mix` là màu gốc nhân độ mờ, `$value` là kết quả đã tính. Giá trị Warm và Dark nằm ở `$extensions.modes.warm` và `.dark`, chỉ ghi khi khác Light.

## Semantic (51)

Cột "Có trên màn" đánh dấu token đã gắn vào ít nhất một lớp ngoài trang Foundation. Ô trống nghĩa là đã khai báo nhưng chưa thấy gắn.

| Token Figma | Biến CSS | Light | Warm | Dark | Có trên màn |
|---|---|---|---|---|---|
| surface/brand/primary | `--hq-surface-brand-primary` | `brand/600` `#02a262` | `gold/500` `#b7912a` | `brand/600` `#02a262` | ✓ |
| surface/brand/secondary | `--hq-surface-brand-secondary` | `gold/400` × 20% `#d7b85e33` | `gold/400` × 20% `#d7b85e33` | `gold/400` × 20% `#d7b85e33` | ✓ |
| surface/brand/subtle | `--hq-surface-brand-subtle` | `brand/200` × 60% `#d1ede099` | `gold/300` × 60% `#ead69b99` | `brand/900` × 40% `#01452d66` | ✓ |
| surface/neutral/inverse 1 | `--hq-surface-neutral-inverse-1` | `neutral/900` `#1a1a1a` | `neutral/900` `#1a1a1a` | `neutral/0` `#ffffff` | ✓ |
| surface/neutral/inverse 2 | `--hq-surface-neutral-inverse-2` | `neutral/0` `#ffffff` | `neutral/0` `#ffffff` | `neutral/900` `#1a1a1a` | ✓ |
| surface/neutral/overlay 1 | `--hq-surface-neutral-overlay-1` | `neutral/100` × 50% `#f7f7f780` | `neutral/100` × 50% `#f7f7f780` | `neutral/800` × 50% `#33333380` | ✓ |
| surface/neutral/overlay 2 | `--hq-surface-neutral-overlay-2` | `neutral/900` × 16% `#1a1a1a29` | `neutral/900` × 16% `#1a1a1a29` | `neutral/0` × 16% `#ffffff29` | ✓ |
| surface/neutral/primary | `--hq-surface-neutral-primary` | `neutral/100` `#f7f7f7` | `gold/100` `#fbf7ea` | `neutral/900` `#1a1a1a` | ✓ |
| surface/neutral/screen-overlay | `--hq-surface-neutral-screen-overlay` | `neutral/900` × 90% `#1a1a1ae6` | `neutral/900` × 90% `#1a1a1ae6` | `neutral/900` × 90% `#1a1a1ae6` | ✓ |
| surface/neutral/second | `--hq-surface-neutral-second` | `neutral/200` `#ededed` | `gold/200` `#f5eacb` | `neutral/800` `#333333` | ✓ |
| surface/neutral/tertiary | `--hq-surface-neutral-tertiary` | `neutral/500` `#999999` | `neutral/500` `#999999` | `neutral/500` `#999999` | ✓ |
| surface/state/error | `--hq-surface-state-error` | `red/600` `#f5222d` | `red/600` `#f5222d` | `red/600` `#f5222d` | ✓ |
| surface/state/error-subtle | `--hq-surface-state-error-subtle` | `red/100` `#fff1f0` | `red/100` `#fff1f0` | `red/100` `#fff1f0` | ✓ |
| surface/state/info | `--hq-surface-state-info` | `brand/600` `#02a262` | `brand/600` `#02a262` | `brand/600` `#02a262` |  |
| surface/state/info-subtle | `--hq-surface-state-info-subtle` | `brand/100` `#e8f6ef` | `brand/100` `#e8f6ef` | `brand/100` `#e8f6ef` |  |
| surface/state/success | `--hq-surface-state-success` | `Polar Green/600` `#52c41a` | `Polar Green/600` `#52c41a` | `Polar Green/600` `#52c41a` | ✓ |
| surface/state/success-subtle | `--hq-surface-state-success-subtle` | `Polar Green/100` `#f6ffed` | `Polar Green/100` `#f6ffed` | `Polar Green/100` `#f6ffed` |  |
| surface/state/warning | `--hq-surface-state-warning` | `Calendula Gold/600` `#faad14` | `Calendula Gold/600` `#faad14` | `Calendula Gold/600` `#faad14` | ✓ |
| surface/state/warning-subtle | `--hq-surface-state-warning-subtle` | `Calendula Gold/100` `#fffbe6` | `Calendula Gold/100` `#fffbe6` | `Calendula Gold/100` `#fffbe6` | ✓ |
| text/brand/primary | `--hq-text-brand-primary` | `brand/700` `#028451` | `gold/700` `#725719` | `brand/700` `#028451` | ✓ |
| text/brand/secondary | `--hq-text-brand-secondary` | `gold/500` `#b7912a` | `gold/500` `#b7912a` | `gold/500` `#b7912a` | ✓ |
| text/neutral/Inverse | `--hq-text-neutral-inverse` | `neutral/0` `#ffffff` | `neutral/0` `#ffffff` | `neutral/900` `#1a1a1a` | ✓ |
| text/neutral/primary | `--hq-text-neutral-primary` | `neutral/900` `#1a1a1a` | `neutral/900` `#1a1a1a` | `neutral/0` `#ffffff` | ✓ |
| text/neutral/secondary | `--hq-text-neutral-secondary` | `neutral/700` `#525252` | `neutral/700` `#525252` | `neutral/300` `#d9d9d9` | ✓ |
| text/neutral/tertiary | `--hq-text-neutral-tertiary` | `neutral/500` `#999999` | `neutral/500` `#999999` | `neutral/500` `#999999` | ✓ |
| text/state/error | `--hq-text-state-error` | `red/600` `#f5222d` | `red/600` `#f5222d` | `red/600` `#f5222d` | ✓ |
| text/state/info | `--hq-text-state-info` | `brand/600` `#02a262` | `brand/600` `#02a262` | `brand/600` `#02a262` |  |
| text/state/success | `--hq-text-state-success` | `Polar Green/700` `#389e0d` | `Polar Green/700` `#389e0d` | `Polar Green/700` `#389e0d` | ✓ |
| text/state/warning | `--hq-text-state-warning` | `Calendula Gold/600` `#faad14` | `Calendula Gold/600` `#faad14` | `Calendula Gold/600` `#faad14` | ✓ |
| icon/brand/primary | `--hq-icon-brand-primary` | `brand/600` `#02a262` | `gold/600` `#94731f` | `brand/600` `#02a262` | ✓ |
| icon/brand/secondary | `--hq-icon-brand-secondary` | `gold/500` `#b7912a` | `gold/500` `#b7912a` | `gold/500` `#b7912a` | ✓ |
| icon/neutral/Inverse | `--hq-icon-neutral-inverse` | `neutral/0` `#ffffff` | `neutral/0` `#ffffff` | `neutral/900` `#1a1a1a` | ✓ |
| icon/neutral/primary | `--hq-icon-neutral-primary` | `neutral/900` `#1a1a1a` | `neutral/900` `#1a1a1a` | `neutral/0` `#ffffff` | ✓ |
| icon/neutral/secondary | `--hq-icon-neutral-secondary` | `neutral/700` `#525252` | `neutral/700` `#525252` | `neutral/300` `#d9d9d9` | ✓ |
| icon/neutral/tertiary | `--hq-icon-neutral-tertiary` | `neutral/500` `#999999` | `neutral/500` `#999999` | `neutral/600` `#737373` | ✓ |
| icon/state/error | `--hq-icon-state-error` | `red/600` `#f5222d` | `red/600` `#f5222d` | `red/600` `#f5222d` | ✓ |
| icon/state/info | `--hq-icon-state-info` | `brand/600` `#02a262` | `brand/600` `#02a262` | `brand/600` `#02a262` |  |
| icon/state/success | `--hq-icon-state-success` | `Polar Green/600` `#52c41a` | `Polar Green/600` `#52c41a` | `Polar Green/600` `#52c41a` | ✓ |
| icon/state/warning | `--hq-icon-state-warning` | `Calendula Gold/600` `#faad14` | `Calendula Gold/600` `#faad14` | `Calendula Gold/600` `#faad14` | ✓ |
| stroke/brand/primary | `--hq-stroke-brand-primary` | `brand/600` `#02a262` | `gold/600` `#94731f` | `brand/600` `#02a262` | ✓ |
| stroke/brand/secondary | `--hq-stroke-brand-secondary` | `gold/500` `#b7912a` | `gold/500` `#b7912a` | `gold/500` `#b7912a` | ✓ |
| stroke/neutral/inverse | `--hq-stroke-neutral-inverse` | `neutral/900` `#1a1a1a` | `neutral/900` `#1a1a1a` | `neutral/0` `#ffffff` |  |
| stroke/neutral/overlay-primary | `--hq-stroke-neutral-overlay-primary` | `neutral/0` × 80% `#ffffffcc` | `neutral/0` × 80% `#ffffffcc` | `neutral/700` × 40% `#52525266` | ✓ |
| stroke/neutral/overlay-secondary | `--hq-stroke-neutral-overlay-secondary` | `neutral/200` × 80% `#edededcc` | `neutral/200` × 80% `#edededcc` | `neutral/800` × 80% `#333333cc` | ✓ |
| stroke/neutral/primary | `--hq-stroke-neutral-primary` | `neutral/0` `#ffffff` | `neutral/0` `#ffffff` | `neutral/800` `#333333` | ✓ |
| stroke/neutral/second | `--hq-stroke-neutral-second` | `neutral/400` `#bfbfbf` | `neutral/400` `#bfbfbf` | `neutral/700` `#525252` | ✓ |
| stroke/neutral/tertiary | `--hq-stroke-neutral-tertiary` | `neutral/500` `#999999` | `neutral/500` `#999999` | `neutral/600` `#737373` | ✓ |
| stroke/state/error | `--hq-stroke-state-error` | `red/600` `#f5222d` | `red/600` `#f5222d` | `red/600` `#f5222d` | ✓ |
| stroke/state/info | `--hq-stroke-state-info` | `brand/600` `#02a262` | `brand/600` `#02a262` | `brand/600` `#02a262` |  |
| stroke/state/success | `--hq-stroke-state-success` | `Polar Green/600` `#52c41a` | `Polar Green/600` `#52c41a` | `Polar Green/600` `#52c41a` |  |
| stroke/state/warning | `--hq-stroke-state-warning` | `Calendula Gold/600` `#faad14` | `Calendula Gold/600` `#faad14` | `Calendula Gold/600` `#faad14` | ✓ |

## Palette (138)

Không dùng thẳng trên màn hình, chỉ để token semantic trỏ vào. Biến CSS dạng `--hq-brand-600`.

| Dải | 0 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 1000 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| brand |  | `#e8f6ef` | `#d1ede0` | `#a9dec5` | `#79cda5` | `#3dba82` | `#02a262` | `#028451` | `#016541` | `#01452d` |  |
| neutral | `#ffffff` | `#f7f7f7` | `#ededed` | `#d9d9d9` | `#bfbfbf` | `#999999` | `#737373` | `#525252` | `#333333` | `#1a1a1a` |  |
| red |  | `#fff1f0` | `#ffccc7` | `#ffa39e` | `#ff7875` | `#ff4d4f` | `#f5222d` | `#cf1322` | `#a8071a` | `#820014` | `#5c0011` |
| volcano |  | `#fff2e8` | `#ffd8bf` | `#ffbb96` | `#ff9c6e` | `#ff7a45` | `#fa541c` | `#d4380d` | `#ad2102` | `#871400` | `#610b00` |
| orange |  | `#fff7e6` | `#ffe7ba` | `#ffd591` | `#ffc069` | `#ffa940` | `#fa8c16` | `#d46b08` | `#ad4e00` | `#873800` | `#612500` |
| Calendula Gold |  | `#fffbe6` | `#fff1b8` | `#ffe58f` | `#ffd666` | `#ffc53d` | `#faad14` | `#d48806` | `#ad6800` | `#874d00` | `#613400` |
| Yellow |  | `#feffe6` | `#ffffb8` | `#fffb8f` | `#fff566` | `#ffec3d` | `#fadb14` | `#d4b106` | `#ad8b00` | `#876800` | `#614700` |
| Lime |  | `#fcffe6` | `#f4ffb8` | `#eaff8f` | `#d3f261` | `#bae637` | `#a0d911` | `#7cb305` | `#5b8c00` | `#3f6600` | `#254000` |
| Polar Green |  | `#f6ffed` | `#d9f7be` | `#b7eb8f` | `#95de64` | `#73d13d` | `#52c41a` | `#389e0d` | `#237804` | `#135200` | `#092b00` |
| Cyan |  | `#e6fffb` | `#b5f5ec` | `#87e8de` | `#5cdbd3` | `#36cfc9` | `#13c2c2` | `#08979c` | `#006d75` | `#00474f` | `#002329` |
| Geek Blue |  | `#f0f5ff` | `#d6e4ff` | `#adc6ff` | `#85a5ff` | `#597ef7` | `#2f54eb` | `#1d39c4` | `#10239e` | `#061178` | `#030852` |
| Golden Purple |  | `#f9f0ff` | `#efdbff` | `#d3adf7` | `#b37feb` | `#9254de` | `#722ed1` | `#531dab` | `#391085` | `#22075e` | `#120338` |
| Magenta |  | `#fff0f6` | `#ffd6e7` | `#ffadd2` | `#ff85c0` | `#f759ab` | `#eb2f96` | `#c41d7f` | `#9e1068` | `#780650` | `#520339` |
| gold |  | `#fbf7ea` | `#f5eacb` | `#ead69b` | `#d7b85e` | `#b7912a` | `#94731f` | `#725719` | `#513d12` | `#30240b` |  |

## Kích thước (68)

| Nhóm | Token | Giá trị |
|---|---|---|
| root | `0`, `1`, `2`, `4`, `6`, `8`, `10`, `12`, `14`, `16`, `18`, `20`, `24`, `28`, `32`, `36`, `40`, `48`, `56`, `64`, `72`, `80`, `96` | 0px, 1px, 2px, 4px, 6px, 8px, 10px, 12px, 14px, 16px, 18px, 20px, 24px, 28px, 32px, 36px, 40px, 48px, 56px, 64px, 72px, 80px, 96px |
| corner radius | `4`, `6`, `8`, `10`, `12`, `14`, `16`, `20`, `24`, `full` | 4px, 6px, 8px, 10px, 12px, 14px, 16px, 20px, 24px, 999px |
| border | `1`, `2` | 1px, 2px |
| gap & margin | `0`, `2`, `4`, `6`, `8`, `10`, `12`, `14`, `16`, `18`, `20`, `24`, `32`, `40`, `48`, `64` | 0px, 2px, 4px, 6px, 8px, 10px, 12px, 14px, 16px, 18px, 20px, 24px, 32px, 40px, 48px, 64px |
| opacity | `3%`, `8%`, `12%`, `16%`, `24%`, `32%`, `48%`, `64%`, `72%` | 0.03, 0.08, 0.12, 0.16, 0.24, 0.32, 0.48, 0.64, 0.72 |
| layout/android-360 | `width`, `height` | 360px, 800px |
| layout/android | `status-bar`, `header`, `navigation-bar`, `system-navigation`, `grid-margin`, `grid-gutter` | 24px, 64px, 80px, 24px, 16px, 16px |

## Kiểu chữ (26 kiểu, 28 biến)

Font Rethink Sans. Dùng class theo kiểu chữ, ví dụ `.hq-body-14-regular`.

| Style Figma | Class CSS | Cỡ / dòng | Đậm | Có trên màn |
|---|---|---|---|---|
| heading/h1.bold.ag | `.hq-heading-h1-bold` | 64px / 72px | 600 | ✓ |
| heading/h2.bold.ag | `.hq-heading-h2-bold` | 56px / 64px | 600 |  |
| heading/h3.bold.ag | `.hq-heading-h3-bold` | 48px / 56px | 600 | ✓ |
| heading/h4.bold.ag | `.hq-heading-h4-bold` | 32px / 40px | 600 | ✓ |
| heading/h5.bold.ag | `.hq-heading-h5-bold` | 24px / 32px | 600 | ✓ |
| body/24px/regular.ag | `.hq-body-24-regular` | 24px / 32px | 400 | ✓ |
| body/24px/medium.ag | `.hq-body-24-medium` | 24px / 32px | 500 |  |
| body/24px/bold.ag | `.hq-body-24-bold` | 24px / 32px | 600 | ✓ |
| body/16px/regular.ag | `.hq-body-16-regular` | 16px / 24px | 400 | ✓ |
| body/16px/medium.ag | `.hq-body-16-medium` | 16px / 24px | 500 | ✓ |
| body/16px/bold.ag | `.hq-body-16-bold` | 16px / 24px | 600 | ✓ |
| body/14px/regular.ag | `.hq-body-14-regular` | 14px / 20px | 400 | ✓ |
| body/14px/medium.ag | `.hq-body-14-medium` | 14px / 20px | 500 | ✓ |
| body/14px/bold.ag | `.hq-body-14-bold` | 14px / 20px | 600 | ✓ |
| body/12px/regular.ag | `.hq-body-12-regular` | 12px / 18px | 400 | ✓ |
| body/12px/medium.ag | `.hq-body-12-medium` | 12px / 18px | 500 | ✓ |
| body/12px/bold.ag | `.hq-body-12-bold` | 12px / 18px | 600 | ✓ |
| body/10px/regular.ag | `.hq-body-10-regular` | 10px / 14px | 400 | ✓ |
| body/10px/medium.ag | `.hq-body-10-medium` | 10px / 14px | 500 | ✓ |
| body/10px/bold.ag | `.hq-body-10-bold` | 10px / 14px | 600 | ✓ |
| time/64px/regular.ag | `.hq-time-64-regular` | 64px / 72px | 400 | ✓ |
| time/24px/semibold.ag | `.hq-time-24-semibold` | 24px / 28px | 600 | ✓ |
| time/24px/regular.ag | `.hq-time-24-regular` | 24px / 28px | 400 | ✓ |
| body/18px/regular.ag | `.hq-body-18-regular` | 18px / 24px | 400 | ✓ |
| body/18px/medium.ag | `.hq-body-18-medium` | 18px / 24px | 500 | ✓ |
| body/18px/bold.ag | `.hq-body-18-bold` | 18px / 24px | 700 | ✓ |

## Hiệu ứng (4)

| Style Figma | Class CSS | Gồm |
|---|---|---|
| shadow/elevation-2 | `.hq-effect-shadow-elevation-2` | bóng 0px 4px blur 16px `#12141c1f`, bóng 0px 1px blur 4px `#12141c0f` |
| inter shadown/lg | `.hq-effect-inter-shadown-lg` | bóng trong 0px 0px blur 35px `#f9fff080` |
| backgroundblur/scrim | `.hq-effect-backgroundblur-scrim` | blur nền 20px |
| inter shadown/sm | `.hq-effect-inter-shadown-sm` | bóng trong 0px 0px blur 16.6px `#f9fff080` |

## Điểm cần lưu ý trong tệp Figma

- **Tên giữ đúng như Figma, kể cả chỗ sai chính tả**, để tra hai bên khớp nhau: `inter shadown/*` (inner shadow), `font-rethnk sans` (Rethink Sans).
- **Hai cặp token đánh số trỏ ngược nhau:** `surface/neutral/inverse 1` là màu tối ở Light (`neutral/900`), còn `surface/neutral/inverse 2` là màu sáng ở Light (`neutral/0`). Tương tự `overlay 1` và `overlay 2`. Tên không cho biết dùng cái nào, nên đặt lại tên theo vai trò.
- **Chữ hoa lẫn chữ thường:** `text/neutral/Inverse`, `icon/neutral/Inverse` viết hoa chữ I, các token khác viết thường. Biến CSS đã đưa về chữ thường.
- **Mode Warm chỉ đổi 7 token** (nền, màu thương hiệu sang `gold/*`). Chữ, icon trạng thái và viền vẫn dùng giá trị Light, nên cần soát độ tương phản trên nền vàng kem.
- **`surface/brand/secondary` là `gold/400` × 20% ở cả ba mode**, trong khi `text/brand/secondary` và `stroke/brand/secondary` là `gold/500`.
- **Kiểu chữ tên "bold" thật ra là SemiBold (600):** mọi `heading/*.bold.ag` và `body/*/bold.ag`, trừ `body/18px/bold.ag` là Bold (700).
- **`body/20px/*` dùng Inter, không phải Rethink Sans**, và không nằm trên trang Foundation, nên repo này chưa đưa vào. Bộ `arabic/*` (Amiri Quran, 16 đến 40px) cũng chưa có trên trang Foundation dù được dùng trên màn đọc.
- **Còn 4 bộ biến đã xoá vẫn nằm trong tệp:** `7. compass` (2 bộ), `3. general component` và `3. reader theme`. Repo này không đưa vào. Nên kiểm tra các lớp còn gắn vào chúng.
- **`layout/android/grid-gutter` là 16px**, bằng lề, khác thông số thường gặp 12px.
- Effect `Background blur/XLarge` chưa gắn vào lớp nào nên không đưa vào. Các style bàn phím G-Board, style Qibla riêng và các style từ thư viện ngoài (Inter, Outfit, Manrope) cũng không đưa vào.
