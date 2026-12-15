---
name: react-screen-design
description: Thiết kế hoặc cải thiện giao diện React trong dự án này, gồm màn hình auth, admin và các trang theo tính năng. Dùng khi cần tạo UI hoàn chỉnh, responsive, dựa trên code hiện có; không dùng cho công việc backend thuần túy.
---

# Thiết kế màn hình React

Tạo giao diện hoàn chỉnh theo yêu cầu người dùng. Code hiện có là nguồn để giữ luồng chức năng và quy ước kỹ thuật, không mặc nhiên là chuẩn thẩm mỹ. Nếu người dùng cung cấp ảnh mẫu, Figma hoặc phong cách cụ thể, ưu tiên nguồn đó.

## Khảo sát trước khi thiết kế

- Đọc `AGENTS.md`, `package.json`, route, provider, layout cha, style và màn hình liên quan. Kiểm tra các container ở `src/app/App.tsx` và các layout lồng nhau: `max-width`, padding hay background ở cha có thể ngăn màn hình phủ viewport.
- Xác định cấu trúc màn hình trước khi sửa: chiều rộng, chiều cao, vùng điều hướng, vùng nội dung, trạng thái mobile, dữ liệu thật và hành động chính. Nếu thiết kế yêu cầu thay đổi layout cha, thực hiện trong phạm vi cần thiết để các route khác vẫn hiển thị đúng.
- Với auth, đọc `src/features/auth/` và `docs/features/AUTH-ADMIN-USERS.md`. Với admin, đọc `src/features/users/`, guard và router. Nêu mâu thuẫn code/contract có ảnh hưởng đến chức năng trước khi đổi API hay luồng xác thực.

## Tiêu chuẩn giao diện

- Thiết kế có chủ đích: phân cấp chữ rõ, khoảng trắng nhất quán, màu nhấn theo theme xanh hiện tại, chiều rộng nội dung hợp lý, trạng thái hover/focus dễ thấy. Không thêm các khối trang trí hoặc số liệu giả chỉ để lấp khoảng trống.
- Màn hình auth: nền và bố cục phủ ít nhất chiều cao viewport; desktop có thể dùng bố cục hai vùng với form là trọng tâm; mobile đưa form lên trước và không để nội dung quan trọng bị ẩn hoặc buộc cuộn ngang. Giữ nhãn trường, lỗi, trạng thái gửi và lối chuyển giữa đăng nhập/đăng ký rõ ràng. Sidebar quản trị không áp dụng cho auth trừ khi người dùng yêu cầu.
- Khu vực admin: thiết kế một shell dùng chung cho dashboard và các trang admin khi có nhiều route. Desktop có sidebar với logo/tên ứng dụng, điều hướng, mục đang chọn và vùng tài khoản; nội dung chính tận dụng chiều rộng còn lại. Mobile dùng điều hướng gọn có thể mở/đóng, không ép sidebar hẹp cạnh nội dung. Có đường quay lại và đăng xuất nếu luồng hiện có hỗ trợ.
- Với màn hình khác, chọn layout phù hợp mục đích của trang; không sao chép nguyên bố cục auth hoặc admin theo thói quen.
- Ưu tiên Ant Design cho component tương tác và feedback; dùng Tailwind cho layout/spacing, SCSS có scope khi cần style riêng. Không thêm thư viện UI hoặc hệ theme mới nếu yêu cầu chưa cần.

## Giữ đúng chức năng

- Giữ React + TypeScript và cấu trúc tính năng trong `src/features/`; đăng ký/đăng nhập tiếp tục dùng React Hook Form, Zod, `Controller` và API hiện có. Không tạo validation song song bằng Ant Design Form.
- Dùng TanStack Query và API module hiện có cho dữ liệu server. Dashboard chỉ hiển thị số liệu có nguồn thật; thể hiện loading, empty, error và nút thử lại khi phù hợp. Không tự tạo endpoint hoặc giả định thứ tự dữ liệu từ API.
- Giữ route và guard hiện có. Nếu thêm hoặc đổi route, nối điều hướng nhất quán, kiểm tra truy cập trực tiếp và không tự thay đổi cách lưu phiên/token.

## Kiểm tra trước khi bàn giao

- Khi có khả năng chạy giao diện, xem thực tế các route đã sửa ở desktop và mobile; kiểm tra ít nhất khoảng 1440px, 768px và 390px. Sửa overflow ngang, khoảng trống bất thường, sidebar/menu che nội dung, form khó dùng và vùng chạm quá nhỏ trước khi kết luận.
- Kiểm tra các trạng thái quan trọng: đang tải, lỗi, rỗng, validation và điều hướng bằng bàn phím. Tuân thủ giới hạn lệnh trong `AGENTS.md`; không tự chạy lint, build hoặc `git diff`.
- Nếu không xem được giao diện trong trình duyệt, nói rõ chưa kiểm tra trực quan. Báo file/route đã đổi và phần còn phụ thuộc backend hoặc quyết định sản phẩm.
