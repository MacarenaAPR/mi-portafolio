import projects from '../../data/projects'
import FeaturedProject from './FeaturedProject'
import styles from './Projects.module.css'

const SelectedProjects = ({ variant = 'default' }) => {
  const selectedProjects = projects.filter((project) => project.featured)
  const isHome = variant === 'home'
  const heading = selectedProjects.length === 1 ? 'Proyecto destacado' : 'Proyectos destacados'

  return (
    <section className={`${styles.selected} ${isHome ? styles.homeSelected : ''}`} id="proyectos">
      <div className="container">
        {isHome ? (
          <header className={styles.homeHeading}>
            <p>{heading}</p>
          </header>
        ) : (
          <header className={styles.sectionHeading}>
            <p className="eyebrow">Trabajo reciente</p>
            <h1>
              <span>Proyectos</span>
              <span>seleccionados</span>
            </h1>
            <p>Productos y experiencias digitales construidas para resolver necesidades reales.</p>
          </header>
        )}

        <div className={styles.featuredList}>
          {selectedProjects.map((project, index) => (
            <FeaturedProject key={project.id} project={project} index={index} variant={variant} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default SelectedProjects
