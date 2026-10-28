import { Link } from 'react-router-dom'
import heroImage from '../../assets/images/mi-fot.jpeg'
import profile from '../../data/profile'
import styles from './Hero.module.css'

const headlineAccent = 'productos digitales'

const Hero = () => {
  const [headlineStart, headlineEnd] = profile.heroHeadline.split(headlineAccent)

  return (
  <section className={styles.hero} id="inicio">
    <div className="container">
      <div className={styles.grid}>
        <div className={styles.content}>
          <p className={styles.name}>{profile.displayName}</p>
          <p className={styles.role}>{profile.title}</p>
          <h1>
            {headlineStart}
            <span>{headlineAccent}</span>
            {headlineEnd}
          </h1>
          <p className={styles.description}>{profile.heroDescription}</p>

          <div className={styles.actions}>
            <Link to="/proyectos" className="btn btn-primary">
              Ver proyectos <span aria-hidden="true">→</span>
            </Link>
            <a href="/#contacto" className="btn btn-secondary">
              Contactarme
            </a>
          </div>

        </div>

        <figure className={styles.portrait}>
          <div className={styles.imageFrame}>
            <img src={heroImage} alt={`Retrato de ${profile.name}`} />
          </div>
          <figcaption>
            <span>{profile.location}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.availability}</span>
          </figcaption>
        </figure>

        <div className={styles.stack} aria-label="Tecnologías principales">
          {profile.primaryStack.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>
    </div>
  </section>
  )
}

export default Hero
