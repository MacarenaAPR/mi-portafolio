import profile from '../../data/profile'
import styles from './Footer.module.css'

const openPrivacyPreferences = () => {
  window.dispatchEvent(new Event('open-privacy-preferences'))
}

const Footer = () => (
  <footer className={styles.footer}>
    <div className={`container ${styles.inner}`}>
      <p className={styles.name}>{profile.brand}.ING</p>
      <div className={styles.meta}>
        <button type="button" onClick={openPrivacyPreferences}>Preferencias de privacidad</button>
        <p>© 2026 {profile.displayName}</p>
      </div>
    </div>
  </footer>
)

export default Footer
