import { Link } from 'react-router-dom'
import styles from './Projects.module.css'

const OtherProjectCard = ({ project }) => {
  const cardImage = project.cardImage ?? project.logo
  const projectColors = {
    '--project-accent': project.accentColor,
    '--project-accent-secondary': project.accentSecondary || project.accentColor,
    '--project-soft': project.accentSoft,
    '--project-text': project.accentText,
    '--project-category': project.categoryColor || project.accentText,
    '--project-title': project.titleColor,
    '--project-chip-bg': project.chipBackground || project.accentSoft,
    '--project-chip-text': project.chipText || project.accentText,
    '--project-link': project.linkColor || project.accentText,
    '--project-link-hover': project.linkHover || project.accentColor,
    '--project-shape': project.shapeColor,
    '--project-shape-secondary': project.shapeSecondary,
    '--project-image-scale': project.imageScale || '72%',
    '--project-image-max-height': project.imageMaxHeight || '86%',
    '--project-hover-lift': project.hoverLift || '-6px',
  }

  return (
    <article className={styles.otherCard} style={projectColors}>
      <div className={styles.otherImage}>
        <img src={cardImage} alt={`Logo de ${project.title}`} />
      </div>
      <div className={styles.otherContent}>
        <p className={styles.otherCategory}>{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>
        <div className={styles.otherCardFooter}>
          <ul className={styles.otherStack} aria-label={`Tecnologías de ${project.title}`}>
            {project.stack.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <Link to={`/proyectos/${project.slug}`} className={styles.detailLink}>
            Ver proyecto <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  )
}

export default OtherProjectCard
