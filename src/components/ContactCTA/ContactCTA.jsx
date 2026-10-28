import profile from '../../data/profile'
import styles from './ContactCTA.module.css'

const contactLinks = [
  { label: 'Email', href: `mailto:${profile.email}` },
  { label: 'LinkedIn', href: profile.linkedin, external: true },
  { label: 'GitHub', href: profile.github, external: true },
  { label: 'WhatsApp', href: profile.whatsapp, external: true },
]

const ContactCTA = () => (
  <section className={styles.contact} id="contacto">
    <div className="container">
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Contacto</p>
          <h2>
            <span>¿Tienes un</span>
            <span><strong>proyecto</strong> en</span>
            <span>mente?</span>
          </h2>
          <p className={styles.lead}>
            ¿Tienes una idea, un proyecto o necesitas mejorar la presencia digital de tu negocio? Hablemos.
          </p>
          <a className={styles.primaryCta} href={`mailto:${profile.email}`}>
            Hablemos <span aria-hidden="true">↗</span>
          </a>
        </div>

        <nav className={styles.links} aria-label="Enlaces de contacto">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
            >
              <span>{link.label}</span>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  </section>
)

export default ContactCTA
