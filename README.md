# React starter

React 19 + TypeScript + Vite, với Ant Design, Tailwind CSS 4, SCSS, Zustand, Axios, React Router, TanStack Query, React Hook Form và Zod.

Xem [hướng dẫn thiết lập và cấu trúc dự án](docs/THIET-LAP-DU-AN.md) để học cách cài đặt, cấu hình và thêm tính năng.

Xem [checklist cấu hình codebase React](docs/CHECKLIST-CAU-HINH-REACT.md) để biết thứ tự triển khai, cách kiểm tra và những quyết định còn phụ thuộc sản phẩm.

## Bắt đầu

Yêu cầu Node.js 24 (xem `.nvmrc`) và npm. Nếu dùng nvm, mở terminal tại thư mục dự án rồi chạy:

```bash
nvm use
npm ci
cp .env.example .env.local
npm run dev
```

Trước khi bàn giao thay đổi, chạy `npm run build` và `npm run lint`. TypeScript bật `strict` cho cả app và cấu hình Vite.

## Cấu trúc

- `src/main.tsx`: entry point, import stylesheet và render app.
- `src/app/`: provider, layout chung và `router/` chứa các nhóm route.
- `src/pages/`: các trang cấp route không thuộc feature riêng.
- `src/features/`: component, store và logic theo tính năng; ví dụ `counter/` và `form-demo/` (form được tải theo route).
- `src/lib/`: Axios instance và TanStack Query client dùng chung.
- `src/styles/`: Tailwind directives và SCSS toàn ứng dụng.

Chỉ các biến môi trường bắt đầu bằng `VITE_` được đưa vào trình duyệt; không đặt secret vào đây. Nếu dùng `/api`, cần cấu hình proxy Vite hoặc backend cùng origin.

## Khi cần mở rộng

- Kiểm thử: thêm Vitest và Testing Library khi bắt đầu viết test.
- Đa ngôn ngữ: thêm i18next khi có yêu cầu chuyển ngôn ngữ.

Không cần cài sẵn các gói này trước khi có tính năng tương ứng.
