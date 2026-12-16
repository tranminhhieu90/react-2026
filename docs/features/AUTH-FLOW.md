# Luồng xác thực hiện tại

Frontend ở repo `react-2026`, backend ở repo `nestjs-2026` cùng cấp. Trình duyệt gọi API qua `/api`; Vite proxy bỏ tiền tố này trước khi chuyển tới backend. Ví dụ `/api/auth/login` tới backend là `/auth/login`.

## 1. Đăng nhập

1. `src/features/auth/pages/LoginPage.tsx` kiểm tra form rồi gọi `authApi.login()` trong `src/features/auth/authApi.ts`: `POST /api/auth/login`, body `{ email, password }`.
2. `src/modules/auth/auth.service.ts` của backend kiểm tra email/mật khẩu, tạo access token và refresh token. Backend lưu **hash của refresh token** ở bản ghi user qua `src/modules/users/users.service.ts`.
3. `src/modules/auth/auth.controller.ts` đặt refresh token vào cookie `refresh_token` (`HttpOnly`, `SameSite=Lax`, `Path=/api/auth`; `Secure` trên production HTTPS). Response JSON chỉ chứa `data: { accessToken, expiresInSeconds, user }`; không trả refresh token trong JSON.
4. Frontend gọi `setAuthSession()` trong `src/features/auth/authSession.ts`. `src/features/auth/authStore.ts` giữ access token, user và `status: 'authenticated'` trong Zustand; **chỉ access token** được Zustand `persist` ghi vào `localStorage` (key `auth-session`). User và status chỉ nằm trong bộ nhớ. Cookie do trình duyệt giữ; JavaScript không đọc được refresh token.
5. `src/features/auth/authRoutes.ts` chuyển admin tới `/admin`, user tới `/dashboard`, hoặc trở lại URL hợp lệ đã yêu cầu trước khi login.

## 2. Dùng API và mở lại trang

- `src/features/auth/setupAuthInterceptors.ts` lấy access token từ store và gắn `Authorization: Bearer <accessToken>` vào request của Axios `api`.
- Khi tải lại trang, token được khôi phục từ `localStorage`, nhưng trạng thái vẫn là `loading` vì token đó có thể đã hết hạn. `src/features/auth/AuthProvider.tsx` gọi `refreshAuthSession()` → `POST /api/auth/refresh` (không có body; cookie được gửi nhờ `withCredentials: true` trong `src/shared/api/http-client.ts`).
- Backend đọc và xác thực cookie tại `src/modules/auth/jwt-refresh.strategy.ts` và `src/modules/auth/refresh-cookie.ts`; `auth.service.ts` đối chiếu token với hash trong DB, tạo cặp token mới và cập nhật hash. Controller đặt cookie mới và trả `data: { accessToken, expiresInSeconds, user }`. Frontend cập nhật store và `localStorage`.
- Trong lúc chờ, `RequireAuth.tsx` và `GuestOnly.tsx` hiện màn chờ. Sau đó `RequireAuth.tsx` cho vào trang hoặc chuyển `/login`. `RequireRole.tsx` hiện trang “Không có quyền truy cập” nếu đã đăng nhập nhưng sai role. Theo `src/app/router/privateRoutes.tsx`, `/form-demo` dành cho cả admin và user.

## 3. Token hết hạn

**Access token hết hạn khi đang dùng app:** Backend kiểm tra JWT tại `src/modules/auth/jwt.strategy.ts` và trả `401`. Response interceptor trong `src/features/auth/setupAuthInterceptors.ts` chỉ xử lý request `api` đã có header Authorization: gọi `refreshAuthSession()`, lấy access token mới rồi thử lại request gốc **một lần**. Các request refresh đồng thời dùng chung một promise tại `authSession.ts`.

**Refresh token hết hạn, thiếu hoặc không hợp lệ:** Guard backend từ chối `POST /auth/refresh` (JWT thiếu/hết hạn thường `401`; token không khớp hash DB là `403`). Trong `authSession.ts`, lỗi refresh gọi `clearAuthSession()`: xóa access token/user khỏi store, ghi access token `null` vào `localStorage`, đặt status `anonymous` và xóa cache React Query. `RequireAuth.tsx` chuyển người dùng tới `/login`; request API ban đầu trả lỗi, không thử refresh lặp lại.

## 4. Đăng xuất

`AdminLayout.tsx` hoặc `UserDashboardPage.tsx` gọi `POST /api/auth/logout` qua `authApi.logout()`. Nếu cookie hợp lệ, backend xóa hash refresh token trong DB và xóa cookie. Frontend gọi `clearAuthSession()` rồi chuyển `/login`, kể cả khi request logout lỗi. Nếu request logout lỗi, cookie phía trình duyệt có thể vẫn còn; lần tải trang sau có thể khôi phục phiên nếu cookie còn hợp lệ.

> Access token trong `localStorage` có thể bị đọc nếu ứng dụng gặp XSS; tránh đưa dữ liệu không tin cậy vào HTML/JavaScript thực thi.
