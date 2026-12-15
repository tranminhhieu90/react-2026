import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LanguageSelect } from '../../../shared/components/LanguageSelect'
import './AuthLayout.scss'

type AuthLayoutProps = {
  eyebrow: string
  title: string
  description: string
  children: ReactNode
}

export function AuthLayout({ eyebrow, title, description, children }: AuthLayoutProps) {
  const { t } = useTranslation()
  return (
    <div className="auth-shell">
      <section className="auth-shell__form-side">
        <div className="auth-shell__form-inner">
          <Link to="/" className="auth-shell__brand" aria-label={`React 2026 - ${t('home')}`}>
            <span className="auth-shell__brand-mark" aria-hidden="true">R</span>
            <span>React 2026</span>
          </Link>

          <div className="auth-shell__language"><LanguageSelect /></div>

          <div className="auth-shell__content">
            <span className="auth-shell__eyebrow">{eyebrow}</span>
            <h1 className="auth-shell__title">{title}</h1>
            <p className="auth-shell__description">{description}</p>
            {children}
          </div>

          <p className="auth-shell__copyright">© 2026 React 2026</p>
        </div>
      </section>

      <aside className="auth-shell__feature" aria-label={t('auth.appIntroduction')}>
        <div className="auth-shell__feature-inner">
          <span className="auth-shell__feature-brand">
            <span className="auth-shell__feature-mark" aria-hidden="true">R</span>
            React 2026
          </span>
          <div className="auth-shell__feature-copy">
            <span className="auth-shell__feature-line" aria-hidden="true" />
            <h2>{t('auth.featureTitle')}</h2>
            <p>{t('auth.featureDescription')}</p>
          </div>
          <span className="auth-shell__feature-bottom">{t('auth.featureBottom')}</span>
        </div>
      </aside>
    </div>
  )
}
