import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import styles from './PrivacyConsent.module.css'

const STORAGE_KEY = 'mpr-analytics-consent'
const GOOGLE_ANALYTICS_ID = 'G-3CP993JV9D'

const readPreference = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

const storePreference = (value) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // If storage is unavailable, the choice remains valid for the current page only.
  }
}

const loadGoogleAnalytics = () => {
  if (document.getElementById('google-analytics-script')) return

  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GOOGLE_ANALYTICS_ID)

  const script = document.createElement('script')
  script.id = 'google-analytics-script'
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`
  document.head.appendChild(script)
}

const deleteGoogleAnalyticsCookies = () => {
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0].trim()
    if (name === '_ga' || name.startsWith('_ga_')) {
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`
    }
  })
}

const PrivacyConsent = () => {
  const [preference, setPreference] = useState(readPreference)
  const [isOpen, setIsOpen] = useState(() => readPreference() === null)

  useEffect(() => {
    const openPreferences = () => setIsOpen(true)
    window.addEventListener('open-privacy-preferences', openPreferences)
    return () => window.removeEventListener('open-privacy-preferences', openPreferences)
  }, [])

  useEffect(() => {
    if (preference === 'accepted') loadGoogleAnalytics()
  }, [preference])

  const choosePreference = (nextPreference) => {
    const shouldReload = preference === 'accepted' && nextPreference !== 'accepted'

    storePreference(nextPreference)
    setPreference(nextPreference)
    setIsOpen(false)

    if (shouldReload) {
      deleteGoogleAnalyticsCookies()
      window.location.reload()
    }
  }

  return (
    <>
      {preference === 'accepted' && <Analytics />}
      {isOpen && (
        <aside className={styles.banner} aria-label="Preferencias de analítica">
          <div>
            <strong>Analítica y privacidad</strong>
            <p>
              Podemos usar Google Analytics y Vercel Analytics para medir visitas y mejorar el sitio.
              No se cargan hasta que aceptes y puedes cambiar tu elección desde el footer.
            </p>
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.reject} onClick={() => choosePreference('rejected')}>
              Rechazar
            </button>
            <button type="button" className={styles.accept} onClick={() => choosePreference('accepted')}>
              Aceptar analítica
            </button>
          </div>
        </aside>
      )}
    </>
  )
}

export default PrivacyConsent
