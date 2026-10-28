import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import brandLogo from '../../assets/images/logo-mpr-ing.png'
import profile from '../../data/profile'
import styles from './Navbar.module.css'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} onClick={closeMenu} aria-label="Ir al inicio">
          <img className={styles.brandLogo} src={brandLogo} alt="" />
          <span className={styles.brandText}>
            <strong>{profile.brand}.ING</strong>
            <small>UX/UI · Web Design</small>
          </span>
        </Link>

        <button
          type="button"
          className={styles.toggle}
          aria-label={isOpen ? 'Cerrar menú principal' : 'Abrir menú principal'}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          id="main-navigation"
          className={`${styles.nav} ${isOpen ? styles.open : ''}`}
          aria-label="Navegación principal"
        >
          <NavLink to="/proyectos" onClick={closeMenu}>Proyectos</NavLink>
          <a href="/#sobre-mi" onClick={closeMenu}>Sobre mí</a>
          <a href="/#stack" onClick={closeMenu}>Stack</a>
          <a href="/#certificaciones" onClick={closeMenu}>Certificaciones</a>
          <a href="/#contacto" onClick={closeMenu}>Contacto</a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
