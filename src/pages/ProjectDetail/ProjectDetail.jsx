import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import projects from '../../data/projects'
import NotFound from '../NotFound/NotFound'
import styles from './ProjectDetail.module.css'

const createThemeVariables = (project) => {
  const theme = project?.theme || {}

  return {
    '--project-bg': theme.background || '#faf9fc',
    '--project-surface': theme.surface || '#ffffff',
    '--project-surface-alt': theme.surfaceAlt || '#f4f1f8',
    '--project-text': theme.text || '#19171c',
    '--project-muted': theme.mutedText || '#66616b',
    '--project-accent': theme.accent || '#6827e8',
    '--project-accent-text': theme.accentText || theme.accent || '#4a198f',
    '--project-accent-contrast': theme.accentContrast || '#ffffff',
    '--project-accent-soft': theme.accentSoft || '#eee7fb',
    '--project-border': theme.border || '#e5e0ea',
    '--project-footer': theme.footer || '#171020',
    '--project-footer-text': theme.footerText || '#ffffff',
    '--project-footer-accent': theme.footerAccent || theme.accent || '#8b35f5',
    '--project-hero-bg': theme.heroBackground || theme.background || '#faf9fc',
    '--project-hero-text': theme.heroText || theme.text || '#19171c',
    '--project-hero-muted': theme.heroMutedText || theme.mutedText || '#66616b',
    '--project-logo-blend': theme.logoBlendMode || 'normal',
    '--project-hero-image-width': project?.heroImageScale || '72%',
  }
}

const getValidYouTubeUrl = (value) => {
  if (typeof value !== 'string' || !value.trim()) return null

  try {
    const url = new URL(value.trim())
    const hostname = url.hostname.toLowerCase().replace(/^www\./, '')
    const isWebUrl = url.protocol === 'https:' || url.protocol === 'http:'

    if (!isWebUrl) return null

    if (hostname === 'youtu.be') {
      return url.pathname.split('/').filter(Boolean)[0] ? url.href : null
    }

    const isYouTubeHost = hostname === 'youtube.com' || hostname.endsWith('.youtube.com')
    if (!isYouTubeHost) return null

    const hasWatchId = url.pathname === '/watch' && Boolean(url.searchParams.get('v'))
    const hasVideoPath = /^\/(embed|shorts|live)\/[^/]+/.test(url.pathname)

    return hasWatchId || hasVideoPath ? url.href : null
  } catch {
    return null
  }
}

const ProjectDetail = () => {
  const { slug } = useParams()
  const project = useMemo(() => projects.find((item) => item.slug === slug), [slug])
  const projectTheme = useMemo(() => createThemeVariables(project), [project])

  useEffect(() => {
    if (!project) return undefined

    const previousTitle = document.title
    const descriptionMeta = document.querySelector('meta[name="description"]')
    const previousDescription = descriptionMeta?.getAttribute('content')

    document.title = `${project.title} | Caso de estudio | Makarena Pérez`
    descriptionMeta?.setAttribute('content', project.shortDescription)

    return () => {
      document.title = previousTitle
      if (descriptionMeta && previousDescription) descriptionMeta.setAttribute('content', previousDescription)
    }
  }, [project])

  useEffect(() => {
    if (!project) return undefined

    const root = document.documentElement
    const previousValues = Object.keys(projectTheme).map((property) => [property, root.style.getPropertyValue(property)])

    Object.entries(projectTheme).forEach(([property, value]) => root.style.setProperty(property, value))

    return () => {
      previousValues.forEach(([property, value]) => {
        if (value) root.style.setProperty(property, value)
        else root.style.removeProperty(property)
      })
    }
  }, [project, projectTheme])

  if (!project) return <NotFound title="Proyecto no encontrado" />

  const projectMeta = [project.category, project.year].filter(Boolean).join(' · ')
  const caseStudyImage = project.heroImage ?? project.featuredImage ?? project.logo
  const youtubeUrl = getValidYouTubeUrl(project.youtubeUrl)

  return (
    <article className={styles.caseStudy} style={projectTheme}>
      <header className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Link to="/proyectos" className={styles.backLink}>← Todos los proyectos</Link>
          <p className={styles.meta}>{projectMeta}</p>
          <h1>{project.title}</h1>
          <p className={styles.intro}>{project.shortDescription}</p>
          <div className={styles.actions}>
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Visitar proyecto <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
            {youtubeUrl && (
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <span aria-hidden="true">▶</span> Ver demostración
              </a>
            )}
          </div>
          {project.logo && (
            <img className={styles.projectLogo} src={project.logo} alt={`Logo de ${project.title}`} />
          )}
        </div>
      </header>

      <div className={`container ${styles.visual}`}>
        <img src={caseStudyImage} alt={`Imagen principal de ${project.title}`} />
      </div>

      <div className={`container ${styles.body}`}>
        <section className={styles.narrative}>
          <div>
            <p className={styles.sectionLabel}>El desafío</p>
            <h2>El problema a resolver</h2>
          </div>
          <p>{project.problem}</p>
        </section>

        <section className={styles.narrative}>
          <div>
            <p className={styles.sectionLabel}>La solución</p>
            <h2>Una respuesta centrada en el producto</h2>
          </div>
          <p>{project.solution}</p>
        </section>

        <section className={styles.roleSection}>
          <div>
            <p className={styles.sectionLabel}>Mi rol</p>
            <h2>{project.role}</h2>
          </div>
          <div>
            <p className={styles.sectionLabel}>Stack</p>
            <ul className={styles.stack}>
              {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </div>
        </section>

        <section className={styles.lists}>
          <div>
            <p className={styles.sectionLabel}>Funcionalidades</p>
            <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </div>
          <div>
            <p className={styles.sectionLabel}>Resultado / aprendizajes</p>
            <ul>{project.learnings.map((learning) => <li key={learning}>{learning}</li>)}</ul>
          </div>
        </section>

        {project.gallery?.length > 0 && (
          <section className={styles.gallery} aria-labelledby="gallery-title">
            <h2 id="gallery-title">Galería</h2>
            <div>
              {project.gallery.map((image, index) => (
                <img key={image.src} src={image.src} alt={image.alt || `${project.title}, captura ${index + 1}`} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  )
}

export default ProjectDetail
