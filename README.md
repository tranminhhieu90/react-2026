# React starter

React 19 + TypeScript + Vite, với Ant Design, Tailwind CSS 4, SCSS, Zustand, Axios, React Router, TanStack Query, React Hook Form và Zod.

Xem [hướng dẫn thiết lập và cấu trúc dự án](docs/THIET-LAP-DU-AN.md) để học cách cài đặt, cấu hình và thêm tính năng.

Xem [checklist cấu hình codebase React](docs/CHECKLIST-CAU-HINH-REACT.md) để biết thứ tự triển khai, cách kiểm tra và những quyết định còn phụ thuộc sản phẩm.

Xem [đặc tả đăng ký, đăng nhập và quản lý users](docs/features/AUTH-ADMIN-USERS.md) để đối chiếu API contract với backend NestJS.

Xem [luồng xác thực hiện tại](docs/features/AUTH-FLOW.md) để biết cách login, lưu token và xử lý khi token hết hạn.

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
- `src/shared/`: Axios instance và TanStack Query client dùng chung.
- `src/styles/`: Tailwind directives và SCSS toàn ứng dụng.

Chỉ các biến môi trường bắt đầu bằng `VITE_` được đưa vào trình duyệt; không đặt secret vào đây. Vite proxy `/api` sang backend `http://localhost:3001` và bỏ tiền tố `/api`. Chạy backend trước khi thử `/register`, `/login` hoặc `/admin/users`; backend phải triển khai refresh cookie, `/auth/me` và quyền admin theo đặc tả. Access token được lưu trong Zustand và localStorage; refresh token nằm trong cookie HttpOnly do backend đặt.

## Khi cần mở rộng

- Kiểm thử: thêm Vitest và Testing Library khi bắt đầu viết test.
- Đa ngôn ngữ: i18next hỗ trợ tiếng Việt và tiếng Anh; chọn ngôn ngữ trên header, lưu trong localStorage.

Không cần cài sẵn các gói này trước khi có tính năng tương ứng.
