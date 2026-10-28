import languages from '../../data/languages'
import profile from '../../data/profile'
import styles from './About.module.css'

const About = () => (
  <section className={styles.about} id="sobre-mi">
    <div className="container">
      <div className={styles.intro}>
        <p className="eyebrow">Sobre mí</p>
        <h2>Tecnología, diseño y producto con foco en problemas reales.</h2>
        <div className={styles.copy}>
          <p>{profile.aboutDescription}</p>
          <p>{profile.aboutContext}</p>
        </div>
      </div>

      <div className={styles.capabilities}>
        {profile.capabilities.map((capability, index) => (
          <article key={capability.title} className={styles.capability}>
            <span className={styles.stageDot} aria-hidden="true" />
            <span className={styles.number}>0{index + 1}</span>
            <h3>{capability.title}</h3>
            <ul>
              {capability.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            {index < profile.capabilities.length - 1 && (
              <span className={styles.stageArrow} aria-hidden="true">→</span>
            )}
          </article>
        ))}
      </div>

      <div className={styles.meta}>
        <div className={styles.metaItem}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 10.5 12 6l9 4.5-9 4.5-9-4.5Z" />
            <path d="M7 13v4.25c2.75 1.75 7.25 1.75 10 0V13M21 11v5" />
          </svg>
          <p><span>Formación</span>{profile.studies}</p>
        </div>
        <div className={styles.metaItem}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3.5 9h17M3.5 15h17M12 3c2 2.4 3 5.4 3 9s-1 6.6-3 9c-2-2.4-3-5.4-3-9s1-6.6 3-9Z" />
          </svg>
          <p>
            <span>Idiomas</span>
            {languages.map((language) => `${language.name} — ${language.level}`).join(' · ')}
          </p>
        </div>
      </div>
    </div>
  </section>
)

export default About
