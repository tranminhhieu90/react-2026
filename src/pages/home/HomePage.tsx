import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LanguageSelect } from '../../shared/components/LanguageSelect'
import { getDashboardPath } from '../../features/auth/authRoutes'
import { useAuthStore } from '../../features/auth/authStore'
import './HomePage.scss'

export function HomePage() {
  const { t } = useTranslation()
  const status = useAuthStore((state) => state.status)
  const user = useAuthStore((state) => state.user)
  const destination = user ? getDashboardPath(user.role) : '/login'

  return (
    <div className="home-page">
      <header className="home-page__header">
        <Link to="/" className="home-page__brand"><span aria-hidden="true">R</span> React 2026</Link>
        <nav aria-label={t('nav.main')}>
          <a href="#gioi-thieu">{t('nav.about')}</a>
          {status === 'authenticated' && user ? (
            <Link to={destination}>{t('nav.myDashboard')}</Link>
          ) : (
            <>
              <Link to="/login">{t('login')}</Link>
              <Link to="/register" className="home-page__nav-primary">{t('register')}</Link>
            </>
          )}
          <LanguageSelect />
        </nav>
      </header>

      <main className="home-page__main">
        <section className="home-page__hero" aria-labelledby="home-heading">
          <div className="home-page__hero-copy">
            <span className="home-page__eyebrow">{t('home.eyebrow')}</span>
            <h1 id="home-heading">{t('home.hero.title')}</h1>
            <p>{t('home.hero.description')}</p>
            <div className="home-page__actions">
              {status === 'authenticated' && user ? (
                <Link to={destination} className="home-page__button-primary">{t('home.enterDashboard')} <span aria-hidden="true">→</span></Link>
              ) : (
                <>
                  <Link to="/register" className="home-page__button-primary">{t('home.createAccount')} <span aria-hidden="true">→</span></Link>
                  <Link to="/login" className="home-page__button-secondary">{t('home.hasAccount')}</Link>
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
            <span className="home-page__eyebrow">{t('home.system')}</span>
            <h2 id="features-heading">{t('home.featuresTitle')}</h2>
          </div>
          <div className="home-page__feature-grid">
            <article>
              <span className="home-page__feature-number">01</span>
              <h3>{t('home.feature1.title')}</h3>
              <p>{t('home.feature1.description')}</p>
            </article>
            <article>
              <span className="home-page__feature-number">02</span>
              <h3>{t('home.feature2.title')}</h3>
              <p>{t('home.feature2.description')}</p>
            </article>
            <article>
              <span className="home-page__feature-number">03</span>
              <h3>{t('home.feature3.title')}</h3>
              <p>{t('home.feature3.description')}</p>
            </article>
          </div>
        </section>

        <section className="home-page__callout">
          <div>
            <h2>{t('home.callout.title')}</h2>
            <p>{t('home.callout.description')}</p>
          </div>
          <Link to={destination} className="home-page__button-primary">
            {status === 'authenticated' && user ? t('home.enterDashboard') : t('login')} <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>
      <footer className="home-page__footer">© 2026 React 2026</footer>
    </div>
  )
}
