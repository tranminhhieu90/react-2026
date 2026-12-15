# Đặc tả chung: đăng ký, đăng nhập và quản lý người dùng

**Trạng thái:** Đề xuất để FE và BE triển khai cùng một contract. Đây là nguồn sự thật cho tính năng này; nếu cần đổi contract, cập nhật file và báo cho cả hai phía trước khi sửa mã. Đường dẫn dùng chung: `/home/thinkpad/projects/react-2026/docs/features/AUTH-ADMIN-USERS.md`.

## 1. Phạm vi và quyết định

- Khách chưa đăng nhập có thể đăng ký tài khoản `user` và đăng nhập bằng email/mật khẩu. Đăng ký **không** tự đăng nhập; thành công chuyển tới trang đăng nhập.
- Chỉ `admin` được vào `/admin` và `/admin/users` và gọi API quản lý người dùng. `user` đăng nhập thành công vào `/dashboard`. Không cho phép người đăng ký tự chọn vai trò.
- Admin xem danh sách, tìm kiếm theo `userName`, phân trang, tạo, sửa email/tên và xóa mềm người dùng. Admin mới tạo user chỉ với vai trò `user`; đổi vai trò và đặt lại mật khẩu nằm ngoài phạm vi.
- Tài khoản admin đầu tiên được tạo bằng script/seed an toàn, lấy mật khẩu từ biến môi trường lúc chạy; không có tài khoản/mật khẩu mặc định trong repo.
- Access token là JWT ngắn hạn, **15 phút**, trả trong JSON và được FE lưu bằng Zustand persist vào localStorage. Refresh token là JWT **7 ngày**, lưu hash phía BE và gửi qua cookie `HttpOnly`; không trả refresh token trong JSON và không lưu refresh token vào `localStorage`/`sessionStorage`.
- MVP chỉ hỗ trợ **một phiên đăng nhập đang hoạt động cho mỗi user**. BE lưu hash của refresh token hiện hành và `sessionVersion` của user; cả hai JWT chứa version này. Đăng nhập mới/đăng xuất tăng version để vô hiệu access token cũ. Refresh token có `jti` duy nhất, được xoay vòng và cập nhật hash sau mỗi lần làm mới.
- Sau khi xóa user hoặc hạ quyền, API phải dùng user/role hiện tại từ DB, không chỉ tin role trong JWT còn hạn. User bị xóa mềm không đăng nhập/refresh/gọi API được.

**Ngoài phạm vi:** xác nhận email, quên/đổi mật khẩu, đa phiên/đa thiết bị, phân quyền chi tiết hơn `admin`/`user`, đổi vai trò qua UI. Các endpoint sẵn có cho những chức năng này không cần mở rộng trong đợt triển khai.

## 2. Luồng người dùng và route FE

| Route | Quyền | Hành vi |
| --- | --- | --- |
| `/` | Công khai | Trang giới thiệu hệ thống; dẫn đến đăng nhập, đăng ký hoặc dashboard theo trạng thái |
| `/register` | Khách | Form `userName`, email, mật khẩu, xác nhận mật khẩu; thành công chuyển `/login` |
| `/login` | Khách | Form email/mật khẩu; admin chuyển `/admin`, user chuyển `/dashboard`, hoặc quay lại URL được bảo vệ hợp lệ đã yêu cầu |
| `/dashboard` | User | Dashboard các tính năng dành cho tài khoản thường |
| `/form-demo` | Đã đăng nhập | Form mẫu dùng chung cho user và admin |
| `/admin` | Admin | Dashboard tổng quan quản trị |
| `/admin/users` | Admin | Bảng user, tìm kiếm, phân trang, tạo/sửa/xóa |

Truy cập trực tiếp route được bảo vệ: FE khôi phục phiên qua `/auth/refresh` một lần, hiển thị trạng thái đang kiểm tra; nếu chưa đăng nhập chuyển `/login` và giữ URL quay lại, nếu sai vai trò hiển thị trang không có quyền. Guard FE chỉ phục vụ UX; BE bắt buộc kiểm tra quyền. Refresh thất bại thì xóa access token trong Zustand/localStorage và chuyển tới đăng nhập. Không tạo vòng lặp refresh.

## 3. Kết nối local và quy ước response

- FE gọi API tương đối qua `VITE_API_BASE_URL=/api`. Vite proxy `/api/*` sang `http://localhost:3001/*` và bỏ tiền tố `/api`; ví dụ FE gọi `/api/auth/login`, BE nhận `/auth/login`. Swagger BE hiện ở `http://localhost:3001/api`, **không** phải API prefix. Cấu hình `FRONTEND_URL`/allowed `Origin` local là `http://localhost:5173`. Khi deploy, reverse proxy cùng origin dùng cùng quy tắc; SPA fallback chỉ áp dụng route FE.
- Cookie refresh tên `refresh_token`: `HttpOnly`, `SameSite=Lax`, `Secure` trên HTTPS production, **`Path=/api/auth` theo URL trình duyệt** (BE nhận `/auth/*` sau proxy), `Max-Age=7 ngày`, không đặt `Domain`. Dùng kết nối cùng origin qua proxy; BE kiểm tra `Origin` cho các request auth thay đổi trạng thái có cookie. Nếu triển khai khác origin phải thiết kế lại CORS/cookie/CSRF trước khi code. Không bật `Secure` trên HTTP localhost.
- Response thành công giữ envelope hiện tại `{ statusCode, success: true, message, data, meta, path }`; `statusCode` phải khớp HTTP status thật (ví dụ tạo mới là `201`). `meta` là `null` trừ danh sách phân trang.
- Response lỗi giữ envelope `{ statusCode, success: false, message, code, errors, data: null, meta: null, path }`. `code` là mã ổn định để FE xử lý; `message` dùng hiển thị, có thể dịch. Tối thiểu có `AUTH_INVALID_CREDENTIALS`, `AUTH_REQUIRED`, `FORBIDDEN`, `EMAIL_CONFLICT`, `USERNAME_CONFLICT`, `USER_NOT_FOUND`, `VALIDATION_ERROR`, `TOKEN_INVALID`. Không để lộ stack trace, hash hay token.
- `User` trả cho FE: `{ id: number, email: string, userName: string, role: 'admin' | 'user', createdAt: string }`. Có thể thêm `updatedAt`; không bao giờ trả `password`/`hashedRefreshToken` hoặc entity thô chứa trường nhạy cảm.

## 4. API contract

| Method và URL BE | Quyền | Request | `data` khi thành công |
| --- | --- | --- | --- |
| `POST /auth/register` | Khách | `{ userName, email, password }` | `User` mới, role `user`; HTTP 201 |
| `POST /auth/login` | Khách | `{ email, password }` | `{ accessToken, expiresInSeconds: 900, user: User }`; set refresh cookie |
| `POST /auth/refresh` | Refresh cookie | Không có body | `{ accessToken, expiresInSeconds: 900, user: User }`; xoay refresh cookie |
| `POST /auth/logout` | Refresh cookie | Không có body | `null`; hủy hash refresh và xóa cookie; gọi lặp vẫn thành công |
| `GET /auth/me` | Bearer access | Không có | `User` hiện tại từ DB |
| `GET /users?page=1&limit=20&name=an` | Admin | `page`, `limit`, `name` tùy chọn | `User[]`; `meta: { total, page, limit }` |
| `GET /users/:id` | Admin | ID số | `User` |
| `POST /users` | Admin | `{ userName, email, password }` | `User`, role `user`; HTTP 201 |
| `PATCH /users/:id` | Admin | `{ userName?, email? }` | `User` đã sửa |
| `DELETE /users/:id` | Admin | ID số | `null`; xóa mềm |

Ví dụ `GET /users`:

```json
{
  "statusCode": 200,
  "success": true,
  "message": "Success",
  "data": [{ "id": 2, "email": "user@example.com", "userName": "An", "role": "user", "createdAt": "2026-01-01T00:00:00.000Z" }],
  "meta": { "total": 1, "page": 1, "limit": 20 },
  "path": "/users?page=1&limit=20"
}
```

**Validation:** email hợp lệ, chuẩn hóa `trim().toLowerCase()`; `userName` sau trim dài 2–100 ký tự; mật khẩu dài 8–72 ký tự, có chữ hoa, chữ thường, chữ số và ký tự đặc biệt. FE dùng Zod và BE dùng DTO validation theo cùng quy tắc; BE là nguồn quyết định cuối. `page >= 1`, `1 <= limit <= 100`; `name` tìm gần đúng, không phân biệt hoa/thường. Email và `userName` duy nhất; trả 409 với code tương ứng. ID không hợp lệ trả 400, không tìm thấy trả 404. User đã xóa mềm giữ email/userName để không đăng ký lại trùng trong MVP.

**Authorization:** thiếu/hết hạn access trả 401; có access nhưng không phải admin trả 403. Không thể tự xóa tài khoản admin đang thao tác; không xóa admin cuối cùng. BE không cho client truyền `role`, `isEmailConfirmed`, `password` trong `PATCH /users/:id`; unknown fields bị từ chối bởi `ValidationPipe`. Nếu có nhiều admin, chính sách xóa admin khác cần được xác nhận trước khi mở rộng UI (MVP chỉ xóa user thường).

## 5. Refresh và xử lý lỗi ở FE

1. Sau login giữ access token trong Zustand persist/localStorage và `user` trong bộ nhớ; browser tự giữ refresh cookie. API cần auth gắn `Authorization: Bearer <accessToken>`.
2. Khi tải lại trang, gọi `POST /auth/refresh` để lấy access token mới rồi tải `/auth/me` hoặc dùng `user` trong response refresh. Không coi trạng thái ban đầu là chưa đăng nhập khi request còn chạy.
3. Khi một request nhận 401 do access hết hạn, chỉ **một** request refresh chạy tại một thời điểm; các request khác chờ cùng kết quả. Retry request ban đầu tối đa một lần. Không refresh/retry chính `/auth/login`, `/auth/register`, `/auth/refresh`.
4. Refresh lỗi: xóa state auth, không retry vô hạn, đưa user về `/login`. 403: hiển thị không có quyền, không refresh. Logout gọi API rồi xóa state dù request lỗi; BE xóa cookie và hash khi có cookie hợp lệ.
5. Tất cả form có loading, disable gửi lặp, lỗi tại trường và thông báo lỗi server. Danh sách có loading/empty/error; sau create/update/delete invalidate query `users`, giữ lại phân trang/tìm kiếm phù hợp.

## 6. Việc giao cho AI ở từng repo

**BE `/home/thinkpad/projects/nestjs-2026`:** giữ route/response envelope đang có, cập nhật auth sang refresh cookie; sửa `expiresIn` login hiện trả nhầm chuỗi access token; thêm `/auth/me`; chuẩn hóa lỗi/code và HTTP status; bảo vệ toàn bộ `/users` bằng `JwtAuthGuard` + `RolesGuard` (`ADMIN`), kiểm tra user/role/`sessionVersion` hiện tại từ DB; tạo migration cho `sessionVersion`, tăng version khi login/logout, dùng `jti` mới mỗi lần xoay refresh token; dùng DTO response an toàn, giới hạn DTO create/update; xóa mềm và bảo vệ admin; tạo seed admin; cập nhật Swagger, test auth/refresh/role/CRUD. Không log token hoặc password.

**FE `/home/thinkpad/projects/react-2026`:** thêm proxy Vite, auth API/client/state bộ nhớ, refresh single-flight, route `/register`, `/login`, `/admin/users` và guard admin; form dùng React Hook Form + Zod + Ant Design, bảng/query/mutation dùng TanStack Query; xử lý 401/403/409/validation, trạng thái tải và responsive. Chỉ lưu access token vào Zustand persist/localStorage; không lưu refresh token vào storage hoặc URL; không tự đổi API contract.

## 7. Thứ tự triển khai và nghiệm thu

1. **Chuẩn bị:** thay mọi credential thật trong `.env.example` BE bằng placeholder; thu hồi/đổi credential đã lộ nếu còn hiệu lực. Chạy DB/Redis và xác nhận cổng BE; tạo admin seed an toàn. Chốt file này trước khi hai AI code.
2. **BE và FE song song:** BE làm auth/guard/API + test; FE làm route, form, bảng theo contract, có thể mock HTTP tạm thời. Mỗi bên ghi câu hỏi/mâu thuẫn contract thay vì tự đoán.
3. **Tích hợp:** chạy BE `3001`, FE Vite; kiểm tra proxy, cookie qua DevTools, response thực tế, Swagger và URL trực tiếp `/admin/users`. Bỏ mock FE.
4. **Nghiệm thu:** đăng ký tạo `user`, không thể tự cấp admin; login/logout; reload vẫn còn phiên; access hết hạn tự refresh và retry đúng một lần; refresh hết hạn/đã dùng lại buộc login; user thường bị 403 ở API admin; admin tìm kiếm/phân trang/tạo/sửa/xóa user; không lộ hash/token trong response; user bị xóa không truy cập được; lỗi 400/401/403/404/409 hiển thị đúng.
5. **Bàn giao:** mỗi AI báo file đã sửa, thay đổi migration/env, test đã chạy và điểm chưa đạt. Chỉ hoàn tất khi kiểm thử tích hợp FE–BE qua HTTP thật thành công.

Prompt mẫu cho mỗi phiên AI: “Đọc `/home/thinkpad/projects/react-2026/docs/features/AUTH-ADMIN-USERS.md`. Chỉ triển khai phần **FE** (hoặc **BE**) trong repo hiện tại theo contract. Trước khi code, liệt kê mâu thuẫn với code hiện có; không tự thay contract. Sau khi code, chạy test phù hợp và báo cách kiểm tra tích hợp.”
