import { Avatar, Button, Card } from "antd";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../../auth/authApi";
import { clearAuthSession } from "../../auth/authSession";
import { useAuthStore } from "../../auth/authStore";
import { CounterButtons } from "../../counter/components/CounterButtons";
import "./UserDashboardPage.scss";

export function UserDashboardPage() {
  const user = useAuthStore((state) => state.user);
  const [loggingOut, setLoggingOut] = useState(false);
  const navigate = useNavigate();

  async function logout() {
    setLoggingOut(true);
    await authApi.logout().catch(() => undefined);
    clearAuthSession();
    setLoggingOut(false);
    navigate("/login", { replace: true });
  }

  return (
    <div className="user-dashboard">
      <header className="user-dashboard__header">
        <Link to="/" className="user-dashboard__brand">
          <span aria-hidden="true">R</span> React 2026
        </Link>
        <nav aria-label="Điều hướng người dùng">
          <Link to="/">Trang chủ</Link>
          <Button onClick={() => void logout()} loading={loggingOut}>
            Đăng xuất
          </Button>
        </nav>
      </header>

      <main className="user-dashboard__main">
        <section className="user-dashboard__intro">
          <span className="user-dashboard__eyebrow">KHÔNG GIAN CỦA BẠN</span>
          <h1>Chào mừng, {user?.userName ?? "bạn"}.</h1>
          <p>
            Truy cập thông tin tài khoản và các tính năng hiện có của hệ thống.
          </p>
        </section>

        <div className="user-dashboard__grid">
          <Card className="user-dashboard__card user-dashboard__account">
            <span className="user-dashboard__label">TÀI KHOẢN</span>
            <div className="user-dashboard__identity">
              <Avatar size={52}>
                {user?.userName?.charAt(0).toUpperCase() ?? "U"}
              </Avatar>
              <div>
                <strong>{user?.userName}</strong>
                <span>{user?.email}</span>
              </div>
            </div>
            <p>Vai trò: Người dùng</p>
          </Card>

          <Card className="user-dashboard__card">
            <span className="user-dashboard__label">BIỂU MẪU</span>
            <h2>Khám phá form mẫu</h2>
            <p>Thử biểu mẫu và cách hệ thống hiển thị lỗi nhập liệu.</p>
            <Link to="/form-demo" className="user-dashboard__feature-link">
              Mở form mẫu
            </Link>
          </Card>

          <Card className="user-dashboard__card">
            <span className="user-dashboard__label">TƯƠNG TÁC</span>
            <h2>Bộ đếm</h2>
            <p>Thử một tính năng tương tác có sẵn trong dự án.</p>
            <div className="user-dashboard__counter">
              <CounterButtons />
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
