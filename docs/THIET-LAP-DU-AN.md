# Thiết lập và cấu trúc dự án React

Tài liệu này ghi lại **cấu hình và cấu trúc hiện có** để bạn có thể dựng lại dự án và biết đặt mã mới ở đâu. Nền tảng là React 19 + TypeScript + Vite 8; ESLint đã có sẵn. Các phiên bản bên dưới là dải phiên bản trong `package.json`; `package-lock.json` ghi phiên bản cài chính xác.

## 1. Chuẩn bị môi trường

Dự án ghim **Node.js 24** trong `.nvmrc` và `package.json#engines`. Bản đã kiểm tra là Node 24.13.0 với npm 11.6.2. Nếu dùng nvm, hãy chạy `nvm use` mỗi khi mở terminal mới trong thư mục dự án; bản Node mặc định của máy có thể vẫn là 22.12.0.

```bash
nvm use
node --version
npm --version
```

Nếu đã có bản sao dự án, chạy `nvm use` rồi cài đúng phiên bản từ lockfile bằng `npm ci`. Với dự án mới tạo từ mẫu Vite, dùng `npm install` trước khi thêm các thư viện ở bước tiếp theo. `tsconfig.app.json` và `tsconfig.node.json` đều bật `strict`.

## 2. Cài các thư viện

```bash
npm install antd zustand axios react-router-dom @tanstack/react-query react-hook-form zod @hookform/resolvers lucide-react
npm install -D tailwindcss @tailwindcss/vite sass
```

| Thư viện | Phiên bản khai báo | Vai trò |
| --- | --- | --- |
| `antd` | `^6.7.3` | Component UI như Button, Card, Form; quản lý theme qua ConfigProvider |
| `zustand` | `^5.1.0` | State dùng chung phía trình duyệt |
| `axios` | `^1.22.0` | HTTP client để gọi API |
| `react-router-dom` | `^7.18.7` | Điều hướng theo URL và trang 404 |
| `@tanstack/react-query` | `^5.108.7` | Cache, trạng thái tải và refetch dữ liệu server |
| `react-hook-form` | `^7.93.0` | Quản lý giá trị, lỗi và trạng thái form |
| `zod` | `^4.6.7` | Định nghĩa schema và kiểm tra dữ liệu |
| `@hookform/resolvers` | `^7.0.16` | Kết nối Zod với React Hook Form |
| `lucide-react` | `^1.92.0` | Icon SVG cho giao diện |
| `tailwindcss` | `^4.3.5` | Utility class cho bố cục và giao diện |
| `@tailwindcss/vite` | `^4.3.5` | Tích hợp Tailwind 4 vào Vite |
| `sass` | `^1.109.0` | Biên dịch các file `.scss` |

`antd`, `zustand`, `axios`, `react-router-dom`, `@tanstack/react-query`, `lucide-react` và ba gói form là dependencies; Tailwind và Sass là devDependencies. React, TypeScript, Vite và ESLint đã có từ mẫu ban đầu. Mỗi lần cài bằng npm, `package.json` và `package-lock.json` được cập nhật.

## 3. Kết nối Tailwind với Vite

Trong `vite.config.ts`, thêm plugin Tailwind bên cạnh plugin React:

```ts
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

Trong `src/styles/tailwind.css`, nạp theme và utility của Tailwind:

```css
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/utilities.css' layer(utilities);
```

Dự án **không nạp Tailwind Preflight** (CSS reset của Tailwind) để tránh thay đổi style mặc định của Ant Design. Các utility như `min-h-screen`, `max-w-2xl`, `bg-slate-50` vẫn hoạt động. Với Tailwind 4 và Vite plugin, cấu hình cơ bản này không cần `tailwind.config.js` hay PostCSS riêng.

## 4. Viết style riêng bằng SCSS

Các style toàn trang nằm trong `src/styles/global.scss`. File hiện dùng biến Sass cho font chữ:

```scss
$font-stack: Inter, system-ui, sans-serif;

:root {
  font-family: $font-stack;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
}

body {
  margin: 0;
  min-width: 320px;
}
```

Vite nhận `.scss` khi đã cài `sass`; không cần thêm plugin SCSS. Trong `src/main.tsx`, import theo thứ tự: reset của Ant Design, `styles/tailwind.css`, rồi `styles/global.scss`. Giữ Tailwind directives trong file CSS riêng vì plugin Tailwind xử lý CSS sau Sass; không trộn directives của Tailwind 4 vào SCSS. Với style dành riêng cho một màn hình, có thể tạo file `.scss` cạnh component và import ở component đó. Nên scope selector bằng class của màn hình/component để tránh ảnh hưởng các phần tử Ant Design.

## 5. Cấu hình Ant Design

Trong `src/main.tsx`, import CSS reset của Ant Design. `src/app/AppProviders.tsx` bọc router bằng `ConfigProvider` và `QueryClientProvider`:

```tsx
import { ConfigProvider } from 'antd'
<ConfigProvider theme={{ token: { colorPrimary: '#2563eb' } }}>
  <QueryClientProvider client={queryClient}>
    {children}
  </QueryClientProvider>
</ConfigProvider>
```

Đoạn JSX trên minh họa nội dung provider, không phải toàn bộ file. `src/main.tsx` render `<AppProviders><RouterProvider router={router} /></AppProviders>`. `colorPrimary` là màu chủ đạo cho các component Ant Design. Khi đổi màu chủ đạo, chỉnh token ở `src/app/AppProviders.tsx`; dùng Tailwind chủ yếu cho layout, spacing và các phần tự thiết kế. `src/pages/home/HomePage.tsx` minh họa `Card`, `Space`, `Typography` kết hợp utility class Tailwind.

### Icon với Lucide

`lucide-react` không cần provider hay cấu hình Vite. Import từng icon theo tên trong component. `src/features/admin/AdminLayout.tsx` đang dùng icon cho menu, điều hướng và đăng xuất:

```tsx
import { LayoutDashboard, LogOut, Menu, Users } from 'lucide-react'

<LayoutDashboard size={18} strokeWidth={1.8} aria-hidden="true" />
<Users size={18} strokeWidth={1.8} aria-hidden="true" />
<LogOut size={18} strokeWidth={1.8} aria-hidden="true" />
<Menu size={20} aria-hidden="true" />
```

Icon nhận màu từ `currentColor`, nên đổi màu qua `color` của phần tử chứa hoặc truyền prop `color`. Dùng `size` để chỉnh kích thước và `strokeWidth` để chỉnh độ dày nét. Với nút chỉ có icon, đặt `aria-label` cho nút; icon trang trí dùng `aria-hidden="true"`.

## 6. Tạo state dùng chung với Zustand

Ví dụ hiện có trong `src/features/counter/counterStore.ts`:

```ts
import { create } from 'zustand'

type CounterState = {
  count: number
  increment: () => void
  reset: () => void
}

export const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  reset: () => set({ count: 0 }),
}))
```

Trong component, chọn đúng phần state hoặc action cần dùng:

```tsx
const count = useCounterStore((state) => state.count)
const increment = useCounterStore((state) => state.increment)
```

Đây là store ví dụ cho **client state** như trạng thái UI, bộ lọc hoặc lựa chọn của người dùng. Chưa có cơ chế lưu qua lần tải lại trang. Không cần đưa mọi dữ liệu vào global store; state chỉ dùng trong một component nên để bằng `useState`.

## 7. Tạo Axios instance và biến môi trường

`src/shared/api/http-client.ts` tạo Axios client cho request được bảo vệ và một client riêng cho auth/refresh:

```ts
import axios from 'axios'

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10_000,
  withCredentials: true,
})
```

`.env.example` chứa giá trị mẫu:

```dotenv
VITE_API_BASE_URL=/api
```

Tạo cấu hình riêng cho máy của bạn, rồi chạy lại dev server sau khi đổi biến môi trường:

```bash
cp .env.example .env.local
npm run dev
```

`src/features/auth/authApi.ts` chứa các request phiên đăng nhập. `src/features/users/api/users.api.ts` kế thừa `BaseApi` cho CRUD của user. `vite.config.ts` proxy `/api` tới backend cổng 3001 và bỏ tiền tố `/api`; `src/features/auth/setupAuthInterceptors.ts` gắn access token trong bộ nhớ và làm mới phiên khi request được bảo vệ trả 401. Backend cần triển khai đúng [contract auth/users](features/AUTH-ADMIN-USERS.md) để các request hoạt động.

`src/shared/api/base-api.ts` dùng `http` và kiểu response ở `src/shared/api/types.ts`. `getList()` trả cả `data` và `meta` để phân trang; `getById()`, `create()` và `update()` trả phần `data`. `update()` dùng PATCH theo contract backend, còn `remove()` hoàn tất khi DELETE thành công. Kiểu ID mặc định là `number` nhưng có thể đổi thành `string` khi feature cần. `src/features/users/hooks/use-users.ts` giữ `queryKey` và `useQuery` của danh sách; các mutation có thể gọi phương thức của `usersApi` rồi invalidate key `users`. Interceptor auth vẫn ở `src/features/auth/setupAuthInterceptors.ts` để `shared/api` không phụ thuộc ngược vào feature.

Biến bắt đầu bằng `VITE_` được đóng gói vào mã chạy trên trình duyệt. Không đặt API key bí mật, mật khẩu hoặc private token trong `.env.local` phía frontend.

## 8. Thêm điều hướng với React Router

`src/app/router/router.tsx` tạo **một** `createBrowserRouter`, ghép route công khai, route cần đăng nhập, route theo vai trò và 404. `src/app/App.tsx` là layout chung, render trang con bằng `Outlet`. Form mẫu được tải bằng `lazy` và `Suspense` ở `src/features/form-demo/pages/FormDemoRoute.tsx`.

```tsx
// src/app/App.tsx hiển thị route con trong layout
<Outlet />

// src/app/router/publicRoutes.tsx khai báo route công khai
export const publicRoutes: RouteObject[] = [
  { index: true, element: <HomePage /> },
  { element: <GuestOnly />, children: [/* /login, /register */] },
]

// src/app/router/router.tsx ghép các nhóm route
export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [...publicRoutes, ...privateRoutes, { path: '*', element: <NotFoundPage /> }],
  },
])
```

Các đoạn trên lược bớt import, route con và JSX xung quanh; xem các file trong `src/app/router/` để có mã đầy đủ. `src/main.tsx` render một `<RouterProvider router={router} />` bên trong `AppProviders`.

Route `/login`, `/register` nằm trong `publicRoutes.tsx` và qua `GuestOnly`. Route `/form-demo` cần đăng nhập qua `RequireAuth`; `/dashboard` cần role `user`; `/admin` và `/admin/users` cần role `admin` qua `RequireRole`. Chỉ có một `RouterProvider`; guard FE chỉ phục vụ UX, backend vẫn phải kiểm tra quyền ở API. Khi thêm route mới, ghép nhóm tương ứng trước route 404. Dùng `Link` để chuyển trang không tải lại ứng dụng. Khi triển khai browser routing, máy chủ cần trả `index.html` cho các đường dẫn frontend (SPA fallback).

## 9. Thêm TanStack Query cho dữ liệu server

`src/shared/queryClient.ts` tạo `QueryClient` với `staleTime` 60 giây và `retry` một lần cho query thất bại:

```ts
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
    },
  },
})
```

`src/app/AppProviders.tsx` bọc `App` bằng `QueryClientProvider`. Khi có endpoint thật, tạo hàm gọi Axios trong module API của tính năng, rồi dùng hàm đó làm `queryFn` của `useQuery`. Ví dụ minh họa với endpoint `/users` (chưa có trong dự án):

```tsx
const usersQuery = useQuery({
  queryKey: ['users'],
  queryFn: async () => (await api.get<User[]>('/users')).data,
})
```

Đoạn ví dụ trên chỉ minh họa cú pháp. `src/features/users/pages/UsersPage.tsx` hiện dùng `useQuery` với API phân trang thật theo contract; cần backend tương ứng để chạy tích hợp. TanStack Query quản lý dữ liệu server; Zustand giữ state phía client như trạng thái giao diện và auth trong bộ nhớ.

## 10. Kết hợp React Hook Form, Zod và Ant Design

`src/features/form-demo/components/ExampleForm.tsx` là ví dụ có hai trường họ tên và email. Zod khai báo quy tắc, `zodResolver` đưa lỗi vào React Hook Form, còn `Controller` nối các `Input` của Ant Design với state của form:

```tsx
const exampleFormSchema = z.object({
  name: z.string().min(2, 'Tên cần ít nhất 2 ký tự'),
  email: z.email('Email không hợp lệ'),
})

type ExampleFormValues = z.infer<typeof exampleFormSchema>

const { control, handleSubmit, formState: { errors } } = useForm<ExampleFormValues>({
  resolver: zodResolver(exampleFormSchema),
  defaultValues: { name: '', email: '' },
})
```

Form mẫu dùng thẻ HTML `<form>` và Ant Design `Form.Item` **chỉ để hiển thị nhãn/lỗi**; không dùng Ant Design `Form` để quản lý giá trị hay validation song song với React Hook Form. `onSubmit` hiện chỉ hiển thị thông báo tại chỗ, không gửi API. Khi làm form thật, nối `handleSubmit` với hàm gọi API phù hợp và xử lý lỗi trả về từ server.

## 11. Chạy và kiểm tra

```bash
npm run dev
npm run lint
npm run build
```

Mở địa chỉ Vite in trên terminal. Trang `/` giới thiệu hệ thống công khai. Đăng nhập để vào `/dashboard` (user) hoặc `/admin` (admin). Mở `/form-demo` sau khi đăng nhập để thử validation; thử một URL không tồn tại để xem trang 404. Build hiện cảnh báo bundle JavaScript lớn hơn 500 kB do UI library; các route lớn có thể tải theo nhu cầu như form mẫu.

## 12. Cấu trúc thư mục và cách mở rộng

```text
react-2026/
├── .env.example                 # Biến môi trường mẫu; không chứa bí mật
├── .nvmrc                       # Node 24
├── docs/                        # Tài liệu dự án
├── public/                      # Asset giữ URL cố định khi build
├── src/
│   ├── app/
│   │   ├── App.tsx              # Layout chung với Outlet
│   │   ├── AppProviders.tsx     # Ant Design và TanStack Query
│   │   └── router/
│   │       ├── router.tsx       # Router gốc và trang 404
│   │       ├── publicRoutes.tsx # Route công khai
│   │       └── privateRoutes.tsx # Route admin
│   ├── pages/                   # Home và NotFound
│   ├── features/
│   │   ├── auth/                # Pages, guards, API, store và schema auth
│   │   ├── admin/               # Layout và trang tổng quan admin
│   │   ├── dashboard/           # Dashboard người dùng
│   │   ├── users/               # Page, form, API, schema và types users
│   │   ├── counter/             # UI và Zustand store mẫu
│   │   └── form-demo/           # Form RHF/Zod và route lazy
│   ├── i18n/                   # Cấu hình và bản dịch vi/en
│   ├── shared/
│   │   ├── api/                  # HTTP client, BaseApi, types và lỗi API
│   │   ├── types/                # Kiểu dữ liệu dùng nhiều feature
│   │   ├── validation/           # Quy tắc validation dùng chung
│   │   └── queryClient.ts       # Cấu hình dữ liệu server
│   ├── styles/
│   │   ├── global.scss          # Style toàn ứng dụng
│   │   └── tailwind.css         # Tailwind theme và utilities
│   └── main.tsx                 # CSS, providers, RouterProvider
├── package.json
├── tsconfig.app.json
└── vite.config.ts
```

`src/app/` chứa khởi tạo, layout và router; `src/pages/` ghép giao diện cấp trang; `src/features/<ten>/` chứa logic và UI theo nghiệp vụ; `src/shared/` chứa hạ tầng, kiểu và validation dùng chung, **không** chứa endpoint riêng của từng feature. Luồng phụ thuộc nên đi từ `app`/`pages` đến `features`, rồi từ `features` đến `shared`, không import ngược từ feature lên page/app. `src/assets/` và `public/` vẫn còn asset mẫu của Vite; thay khi có nhận diện sản phẩm.

Tính năng `users` hiện có:

```text
src/features/users/
├── pages/UsersPage.tsx       # Bảng và TanStack Query/mutation
├── components/UserForm.tsx   # Form thêm và sửa user
├── api/users.api.ts          # Kế thừa BaseApi cho /users
├── hooks/use-users.ts        # Query key và useQuery của danh sách
├── usersSchemas.ts           # Schema của form user
└── usersTypes.ts             # Kiểu request và query
```

1. Đặt API, kiểu dữ liệu, hook và form trong feature tương ứng; giữ dữ liệu server trong TanStack Query, state UI dùng chung trong Zustand.
2. Thêm route vào `publicRoutes.tsx` nếu công khai, hoặc vào `privateRoutes.tsx` nếu cần guard; quyền thật vẫn phải được backend kiểm tra.
3. Đặt SCSS riêng cạnh component, scope selector để không ảnh hưởng Ant Design. Đặt test cạnh mã được kiểm tra khi bắt đầu có test suite.
4. Dùng `pages/` và `components/` trong feature có nhiều file giao diện; chỉ thêm `hooks/`, `layouts/` hay alias import khi thực sự cần; nếu dùng alias, cấu hình đồng thời TypeScript và Vite.

Ứng dụng dùng `src/i18n/` cho bản dịch tiếng Việt và tiếng Anh. Bộ chọn ngôn ngữ ở header lưu lựa chọn trong `localStorage` với khóa `app-language`. Thêm khóa dịch tương ứng vào `locales/vi.json` và `locales/en.json` khi bổ sung giao diện.

## 13. Thư viện và thư mục chỉ thêm khi có nhu cầu

| Nhu cầu | Lựa chọn | Vì sao chưa cài sẵn |
| --- | --- | --- |
| Kiểm thử component và logic | `vitest`, `@testing-library/react`, `jsdom` | Chưa có tính năng hoặc test suite để kiểm thử |

Tương tự, chỉ thêm `layouts/`, `shared/components/` hoặc `config/` khi đã có yêu cầu thật. FE đã có auth/users theo contract nhưng chưa kiểm thử tích hợp với backend và chưa có test suite. Không tạo module giả hoặc thư mục rỗng.
