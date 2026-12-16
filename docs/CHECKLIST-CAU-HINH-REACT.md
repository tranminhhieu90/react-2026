# Checklist cấu hình codebase React

Tài liệu này giúp xác định **cần quyết định gì, cấu hình ở đâu, kiểm tra thế nào** khi bắt đầu một dự án React. Không phải dự án nào cũng cần cài tất cả thư viện từ đầu. Các mục ghi “Đã có” được đối chiếu với codebase này; “Cần khi triển khai” phụ thuộc sản phẩm và backend.

## 0. Chốt yêu cầu trước khi chọn thư viện

1. Xác định ứng dụng là SPA nội bộ hay website cần SEO, SSR, SSG. Vite + React phù hợp với SPA; nếu phần lớn trang cần render trên server, cân nhắc framework hỗ trợ SSR trước khi xây kiến trúc.
2. Liệt kê trang, vai trò người dùng, cách đăng nhập, API/backend, ngôn ngữ, thiết bị hỗ trợ và nơi triển khai.
3. Xác định loại dữ liệu: state chỉ trong component, state dùng chung phía client, dữ liệu lấy từ server. Mỗi loại có cách quản lý khác nhau.
4. Đặt tiêu chí hoàn thành tối thiểu: chạy local, build, lint, các luồng chính hoạt động và có hướng dẫn môi trường.

**Dự án này:** là SPA Vite. Đã có [đặc tả auth/users](features/AUTH-ADMIN-USERS.md) và FE tương ứng; vẫn cần backend triển khai đúng contract và quyết định môi trường production.

## 1. Runtime, package manager và scripts

1. Chọn phiên bản Node được các gói hỗ trợ và dùng cùng phiên bản ở máy lập trình, CI, môi trường build.
2. Chọn một package manager (`npm`, `pnpm` hoặc `yarn`); commit đúng một lockfile tương ứng.
3. Tách dependency dùng lúc chạy khỏi devDependency dùng khi build/kiểm tra.
4. Chuẩn hóa scripts: `dev`, `build`, `lint`, `preview`; khi có test thì thêm `test`.
5. Trên CI hoặc sau khi clone, dùng `npm ci` để cài theo lockfile. Chạy `npm run build` và `npm run lint` trước khi bàn giao.

**Đã có:** `package.json`, `package-lock.json`, `.nvmrc` ghim Node 24 và bốn scripts. Đã xác nhận `npm ci`, build và lint với Node 24.13.0. Mở terminal mới cần chạy `nvm use` vì bản Node mặc định của máy có thể vẫn là 22.12.0.

## 2. TypeScript và quy ước mã nguồn

1. Bật kiểm tra kiểu phù hợp, nhất là `strict`, `noUnusedLocals`, `noUnusedParameters`; xem lỗi TypeScript là lỗi build.
2. Phân biệt `type`/`interface` cho dữ liệu nội bộ, DTO từ API và giá trị form. Không dùng `any` để che lỗi contract.
3. Định nghĩa đường dẫn import: import tương đối đơn giản là đủ cho app nhỏ; khi cấu trúc sâu mới thêm alias và đồng bộ TypeScript + Vite.
4. Chọn quy tắc đặt tên: component `PascalCase`, hook `use...`, file feature theo một cách thống nhất.

**Đã có:** TypeScript `strict` trong `tsconfig.app.json` và `tsconfig.node.json`; script build chạy `tsc -b` trước Vite. Chưa có alias; chưa cần khi số thư mục còn ít.

## 3. Cấu trúc thư mục và ranh giới feature

1. Đặt phần khởi tạo ở `src/main.tsx`, provider/layout/router ở `src/app/`, các tiện ích dùng chung ở `src/shared/`.
2. Nhóm màn hình, component, API, schema và hook theo feature khi ứng dụng lớn lên. Ví dụ: `src/features/users/` chứa `pages/UsersPage.tsx`, `api/users.api.ts`, `hooks/use-users.ts`, `usersSchemas.ts`.
3. Chỉ đưa mã vào `shared/` khi đã có ít nhất hai nơi dùng thật; tránh một thư mục “utils” quá lớn.
4. Tách giao diện mẫu khỏi logic sản phẩm, xóa demo khi bắt đầu làm chức năng thật.

**Đã có:** `src/app/`, `src/pages/`, `src/shared/`, `src/features/counter/`, `src/features/form-demo/`, `src/features/auth/`, `src/features/users/`. Counter và form demo chỉ là ví dụ học cách kết nối thư viện. Xem [cấu trúc thư mục](THIET-LAP-DU-AN.md#12-cấu-trúc-thư-mục-và-cách-mở-rộng).

## 4. UI, CSS và theme

1. Chọn vai trò từng công cụ: Ant Design cho component và theme token; Tailwind cho utility/layout; SCSS cho style tự viết theo component.
2. Quyết định CSS reset. Với Ant Design, kiểm tra kỹ Tailwind Preflight trước khi bật vì các quy tắc toàn cục có thể làm thay đổi component.
3. Đặt màu, font, kích thước chung ở một nguồn rõ ràng. Với Ant Design, đổi component qua `ConfigProvider` và token; tránh override selector nội bộ của thư viện.
4. Scope SCSS theo component/feature; tránh selector toàn cục như `button`, `input` nếu không cố ý tác động toàn app.
5. Kiểm tra responsive, keyboard navigation, trạng thái lỗi/loading, độ tương phản và giao diện mobile.

**Đã có:** `src/styles/tailwind.css` chỉ nạp theme/utility (không Preflight), `src/styles/global.scss` cho style toàn trang, `ConfigProvider` trong `src/app/AppProviders.tsx`. Chưa có hệ token sản phẩm hoặc dark mode.

## 5. Biến môi trường và cấu hình theo môi trường

1. Liệt kê biến cần ở frontend; đặt tên `VITE_...` để Vite đưa vào mã trình duyệt.
2. Tạo `.env.example` với giá trị mẫu; đặt giá trị riêng trong `.env.local` và giữ file này ngoài version control.
3. Validate các biến bắt buộc lúc khởi động nếu dự án cần nhiều endpoint/config. Tránh để ứng dụng chạy với URL sai âm thầm.
4. Không đưa mật khẩu, API key bí mật hoặc private token vào biến `VITE_`; chúng có thể đọc được trong bundle.
5. Xác định cách frontend tới backend: cùng origin, Vite proxy khi phát triển, hoặc URL khác origin với CORS do backend cấu hình.

**Đã có:** `.env.example` với `VITE_API_BASE_URL=/api`; Vite proxy `/api` tới backend local cổng 3001 và bỏ tiền tố `/api`. Chưa kiểm thử kết nối tích hợp.

## 6. Điều hướng và phân quyền trang

1. Lập bảng URL, layout, trang 404 và trang yêu cầu đăng nhập. Chọn BrowserRouter hay cách routing khác theo môi trường triển khai.
2. Dùng `Link`/navigation của router để chuyển trang trong SPA; đưa thông tin cần chia sẻ/bookmark vào URL khi phù hợp.
3. Nếu có route bảo vệ, kiểm tra trạng thái đăng nhập và quyền truy cập từ dữ liệu đáng tin cậy. Backend vẫn phải kiểm tra quyền cho mọi API; chặn ở frontend chỉ là UX.
4. Cấu hình server production trả `index.html` cho URL frontend khi dùng BrowserRouter (SPA fallback).
5. Với trang nặng, dùng lazy loading theo route và kiểm tra fallback/loading.

**Đã có:** một router gốc, `publicRoutes.tsx` cho `/`, `/login`, `/register`; `RequireAuth` bảo vệ `/form-demo`, `RequireRole` bảo vệ `/dashboard` cho user và `/admin`, `/admin/users` cho admin; route 404. Guard FE cần backend kiểm tra quyền thật.

## 7. State phía client và dữ liệu từ server

1. Dùng `useState`/`useReducer` cho state chỉ dùng trong một vùng nhỏ.
2. Dùng Zustand cho state client chia sẻ giữa nhiều màn hình, ví dụ bộ lọc UI, modal hoặc lựa chọn tạm. Chỉ bật persist khi thật sự cần lưu sau reload.
3. Dùng TanStack Query cho dữ liệu server: `queryKey`, `queryFn`, loading/error, cache, refetch, invalidation sau mutation.
4. Không sao chép dữ liệu query sang Zustand nếu không có lý do rõ ràng; hai bản dữ liệu dễ lệch nhau.
5. Chọn `staleTime`, `retry` theo từng API; dữ liệu nhạy thời gian có thể cần cấu hình khác mặc định.

**Đã có:** counter store và auth state trong bộ nhớ bằng Zustand; `QueryClient` có `staleTime` 60 giây và `retry: 1`; `UsersPage` dùng query/mutation theo contract BE.

## 8. HTTP client và contract API

1. Xác định base URL, timeout, cách truyền cookie/token, định dạng response và mã lỗi cùng backend.
2. Tạo một Axios instance dùng chung; viết hàm API theo feature, ví dụ `getUsers`, `createUser`. Component gọi hàm qua query/mutation khi cần cache.
3. Xác định cách hiển thị lỗi mạng, 401, 403, validation 422, timeout và lỗi server. Không dùng một thông báo chung cho mọi lỗi nếu người dùng cần hành động khác nhau.
4. Nếu cần auth, thêm interceptor/refresh token sau khi biết cơ chế backend; tránh tự đặt token vào localStorage theo thói quen. Quyết định cookie, CSRF và refresh flow cùng backend.
5. Nếu API trả dữ liệu không đáng tin hoặc thay đổi thường xuyên, cân nhắc validate response ở ranh giới API bằng schema.

**Đã có:** Axios instance với base URL/timeout 10 giây, auth interceptor refresh một lần, module API auth/users và thông báo lỗi theo code. Cần xác nhận response thực tế của BE khớp contract.

## 9. Form và validation

1. Viết schema phản ánh yêu cầu nghiệp vụ; xác định trường bắt buộc, độ dài, định dạng, quan hệ giữa các trường.
2. Dùng React Hook Form để quản lý giá trị, touched/dirty, submit; nối Zod bằng `zodResolver`.
3. Với input Ant Design, dùng `Controller` khi component cần điều khiển `value`/`onChange`. Hiển thị lỗi tại trường và thông báo lỗi server khi submit.
4. Mỗi form chỉ có **một nguồn quản lý state/validation**. Nếu dùng React Hook Form, có thể dùng `Form.Item` để bố cục/hiển thị lỗi nhưng không để Ant Design `Form` quản lý form song song.
5. Kiểm tra cả tình huống hợp lệ, không hợp lệ, đang gửi, lỗi server và gửi lặp.

**Đã có:** form demo và form đăng ký/đăng nhập/tạo/sửa user dùng React Hook Form + Zod + Ant Design; các form thật gửi API theo contract.

## 10. Chất lượng mã và kiểm thử

1. Chạy ESLint để bắt lỗi cú pháp, TypeScript, React Hooks; chọn formatter nếu nhóm cần chuẩn định dạng tự động và lưu cấu hình vào repo.
2. Viết test cho logic quan trọng và luồng người dùng có rủi ro. Với Vite, thường dùng Vitest + Testing Library cho unit/component; chọn E2E khi có luồng cần kiểm tra trình duyệt.
3. Test hành vi thay vì sao chép chi tiết triển khai; mock API tại ranh giới network khi cần.
4. Đưa `lint`, `build`, test (khi đã có) vào CI để mỗi thay đổi được kiểm tra cùng cách.
5. Xác định quy tắc review, cách đặt tên PR và mức coverage phù hợp với rủi ro sản phẩm.

**Đã có:** ESLint và TypeScript build. Chưa có formatter riêng, test suite hoặc CI; thêm khi team thống nhất quy trình và có chức năng cần kiểm thử.

## 11. Hiệu năng, bảo mật và quan sát lỗi

1. Theo dõi bundle production, ảnh lớn, thư viện nặng; chia route hoặc component lớn khi thời gian tải thực tế cần cải thiện.
2. Đo Web Vitals và kiểm tra trên thiết bị/mạng mục tiêu trước khi tối ưu sâu.
3. Không tin dữ liệu từ trình duyệt: validate và phân quyền ở backend; frontend chỉ hỗ trợ UX. Tránh render HTML không tin cậy; xử lý token/cookie theo thiết kế auth.
4. Thiết lập nơi ghi lỗi frontend/monitoring khi triển khai; tránh log dữ liệu cá nhân hoặc secret.
5. Kiểm tra accessibility cơ bản: label của input, focus, phím Tab, thông báo lỗi và màu sắc.

**Hiện trạng:** build chạy được nhưng bundle chính còn cảnh báo >500 kB; form demo đã được tách theo route. Chưa có monitoring hoặc ngân sách hiệu năng.

## 12. Build, triển khai và tài liệu vận hành

1. Xác định nơi host, URL frontend/backend, cách cấu hình biến môi trường cho từng môi trường.
2. Chạy `npm ci`, `npm run lint`, `npm run build` trong pipeline. Deploy thư mục `dist/` và cấu hình cache asset cùng SPA fallback.
3. Kiểm tra smoke test sau deploy: tải trang chủ, tải một URL trực tiếp, gọi API, đăng nhập (nếu có), mở form.
4. Ghi vào README cách chạy local, biến môi trường, scripts, cấu trúc, quy trình deploy và lỗi thường gặp.
5. Có kế hoạch rollback khi bản deploy lỗi; theo dõi lỗi sau phát hành.

**Đã có:** README hướng dẫn local, Vite proxy cho backend cổng 3001 và đặc tả auth/users. Chưa có hosting, CI/CD hay reverse proxy production; cần kiểm thử tích hợp FE–BE.

## Thứ tự ưu tiên cho dự án này

1. **Ngay bây giờ:** chạy `nvm use` khi mở terminal dự án; giữ build/lint chạy sạch; thay demo bằng feature thực tế khi bắt đầu sản phẩm.
2. **Khi có backend:** chốt contract API, biến môi trường, auth, phân quyền, xử lý lỗi, query/mutation và form submit.
3. **Khi có luồng nghiệp vụ:** viết test cho luồng quan trọng, thêm CI, xây quy ước thư mục theo feature.
4. **Trước production:** cấu hình hosting và SPA fallback, kiểm tra accessibility, bảo mật, bundle, monitoring và rollback.

Xem [hướng dẫn thiết lập thư viện](THIET-LAP-DU-AN.md) để biết lệnh cài và ví dụ mã cụ thể của codebase này.
