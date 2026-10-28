import { Link } from 'react-router-dom'
import styles from './Projects.module.css'

const FeaturedProject = ({ project, index, variant = 'default' }) => {
  const composition = styles[`composition${(index % 3) + 1}`]
  const projectNumber = String(index + 1).padStart(2, '0')
  const projectMeta = [project.category, project.year].filter(Boolean).join(' · ')
  const featuredImage = project.featuredImage ?? project.heroImage ?? project.logo

  if (variant === 'home') {
    return (
      <article className={styles.homeFeaturedProject}>
        <div className={styles.homeProjectIntro}>
          <div className={styles.homeProjectMeta}>
            <span>{projectNumber} / {project.title.toUpperCase()}</span>
            <span>{projectMeta}</span>
          </div>
          <h2>{project.title}</h2>
          <p>{project.shortDescription}</p>
        </div>

        <div className={styles.homeFeaturedVisual}>
          <img src={featuredImage} alt={`Imagen destacada de ${project.title}`} />
        </div>

        <div className={styles.homeProjectDetails}>
          <p className={styles.homeRole}><span>Rol</span>{project.role}</p>
          <div className={styles.homeStack}>
            <span>Stack</span>
            <ul aria-label={`Tecnologías de ${project.title}`}>
              {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </div>
          <Link to={`/proyectos/${project.slug}`} className={styles.caseLink}>
            Ver caso de estudio <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    )
  }

  return (
    <article className={`${styles.featuredProject} ${composition}`}>
      <div className={styles.featuredVisual}>
        <img src={featuredImage} alt={`Imagen destacada de ${project.title}`} />
      </div>

      <div className={styles.featuredContent}>
        <div className={styles.projectMeta}>
          <span>{projectNumber} / {project.title.toUpperCase()}</span>
          <span>{projectMeta}</span>
        </div>
        <h3>{project.title}</h3>
        <p className={styles.description}>{project.shortDescription}</p>
        <p className={styles.role}><span>Rol</span>{project.role}</p>
        <ul className={styles.stack} aria-label={`Tecnologías de ${project.title}`}>
          {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <Link to={`/proyectos/${project.slug}`} className={styles.caseLink}>
          Ver caso de estudio <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}

export default FeaturedProject
