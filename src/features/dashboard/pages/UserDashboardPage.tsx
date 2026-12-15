import { Avatar, Button, Card } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LanguageSelect } from "../../../shared/components/LanguageSelect";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../../auth/authApi";
import { clearAuthSession } from "../../auth/authSession";
import { useAuthStore } from "../../auth/authStore";
import { CounterButtons } from "../../counter/components/CounterButtons";
import "./UserDashboardPage.scss";

export function UserDashboardPage() {
  const { t } = useTranslation();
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
        <nav aria-label={t('dashboard.navigation')}>
          <Link to="/">{t('home')}</Link>
          <Button onClick={() => void logout()} loading={loggingOut}>
            {t('logout')}
          </Button>
          <LanguageSelect />
        </nav>
      </header>

      <main className="user-dashboard__main">
        <section className="user-dashboard__intro">
          <span className="user-dashboard__eyebrow">{t('dashboard.eyebrow')}</span>
          <h1>{t('dashboard.welcome', { name: user?.userName ?? t('dashboard.you') })}</h1>
          <p>
            {t('dashboard.description')}
          </p>
        </section>

        <div className="user-dashboard__grid">
          <Card className="user-dashboard__card user-dashboard__account">
            <span className="user-dashboard__label">{t('dashboard.account')}</span>
            <div className="user-dashboard__identity">
              <Avatar size={52}>
                {user?.userName?.charAt(0).toUpperCase() ?? "U"}
              </Avatar>
              <div>
                <strong>{user?.userName}</strong>
                <span>{user?.email}</span>
              </div>
            </div>
            <p>{t('dashboard.role')}</p>
          </Card>

          <Card className="user-dashboard__card">
            <span className="user-dashboard__label">{t('dashboard.forms')}</span>
            <h2>{t('dashboard.formTitle')}</h2>
            <p>{t('dashboard.formDescription')}</p>
            <Link to="/form-demo" className="user-dashboard__feature-link">
              {t('dashboard.openForm')}
            </Link>
          </Card>

          <Card className="user-dashboard__card">
            <span className="user-dashboard__label">{t('dashboard.interaction')}</span>
            <h2>{t('dashboard.counter')}</h2>
            <p>{t('dashboard.counterDescription')}</p>
            <div className="user-dashboard__counter">
              <CounterButtons />
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
