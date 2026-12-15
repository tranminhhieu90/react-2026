import { Link } from 'react-router-dom'
import { getDashboardPath } from '../../features/auth/authRoutes'
import { useAuthStore } from '../../features/auth/authStore'
import './HomePage.scss'

export function HomePage() {
  const status = useAuthStore((state) => state.status)
  const user = useAuthStore((state) => state.user)
  const destination = user ? getDashboardPath(user.role) : '/login'

  return (
    <div className="home-page">
      <header className="home-page__header">
        <Link to="/" className="home-page__brand"><span aria-hidden="true">R</span> React 2026</Link>
        <nav aria-label="Điều hướng chính">
          <a href="#gioi-thieu">Giới thiệu</a>
          {status === 'authenticated' && user ? (
            <Link to={destination}>Dashboard của tôi</Link>
          ) : (
            <>
              <Link to="/login">Đăng nhập</Link>
              <Link to="/register" className="home-page__nav-primary">Đăng ký</Link>
            </>
          )}
        </nav>
      </header>

      <main className="home-page__main">
        <section className="home-page__hero" aria-labelledby="home-heading">
          <div className="home-page__hero-copy">
            <span className="home-page__eyebrow">NỀN TẢNG REACT 2026</span>
            <h1 id="home-heading">Một không gian rõ ràng cho mọi tài khoản.</h1>
            <p>React 2026 kết nối trải nghiệm người dùng và công cụ quản trị trong một hệ thống dễ bắt đầu, dễ sử dụng.</p>
            <div className="home-page__actions">
              {status === 'authenticated' && user ? (
                <Link to={destination} className="home-page__button-primary">Vào dashboard <span aria-hidden="true">→</span></Link>
              ) : (
                <>
                  <Link to="/register" className="home-page__button-primary">Tạo tài khoản <span aria-hidden="true">→</span></Link>
                  <Link to="/login" className="home-page__button-secondary">Đã có tài khoản</Link>
                </>
              )}
            </div>
          </div>
          <div className="home-page__preview" aria-hidden="true">
            <div className="home-page__preview-top"><span /><span /><span /></div>
            <div className="home-page__preview-body">
              <div className="home-page__preview-side"><i /><i /><i /></div>
              <div className="home-page__preview-content">
                <div className="home-page__preview-line" />
                <div className="home-page__preview-cards"><span /><span /></div>
                <div className="home-page__preview-table"><i /><i /><i /></div>
              </div>
            </div>
          </div>
        </section>

        <section id="gioi-thieu" className="home-page__features" aria-labelledby="features-heading">
          <div className="home-page__section-head">
            <span className="home-page__eyebrow">HỆ THỐNG</span>
            <h2 id="features-heading">Bắt đầu nhanh, quản lý rõ ràng.</h2>
          </div>
          <div className="home-page__feature-grid">
            <article>
              <span className="home-page__feature-number">01</span>
              <h3>Tài khoản cá nhân</h3>
              <p>Đăng ký, đăng nhập và truy cập dashboard dành cho người dùng.</p>
            </article>
            <article>
              <span className="home-page__feature-number">02</span>
              <h3>Phân quyền truy cập</h3>
              <p>Mỗi vai trò được đưa tới khu vực phù hợp sau khi đăng nhập.</p>
            </article>
            <article>
              <span className="home-page__feature-number">03</span>
              <h3>Quản trị người dùng</h3>
              <p>Quản trị viên xem, tìm kiếm và quản lý tài khoản trong hệ thống.</p>
            </article>
          </div>
        </section>

        <section className="home-page__callout">
          <div>
            <h2>Sẵn sàng bắt đầu?</h2>
            <p>Đăng nhập để tiếp tục hoặc tạo tài khoản mới trong vài bước.</p>
          </div>
          <Link to={destination} className="home-page__button-primary">
            {status === 'authenticated' && user ? 'Vào dashboard' : 'Đăng nhập'} <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>
      <footer className="home-page__footer">© 2026 React 2026</footer>
    </div>
  )
}
