import skills from '../../data/skills'
import styles from './Skills.module.css'

const Skills = () => (
  <section className={styles.skills} id="stack">
    <div className="container">
      <header className={styles.heading}>
        <div className={styles.headingTitle}>
          <p className="eyebrow">Capacidades</p>
          <h2>Stack &amp; tools</h2>
        </div>
        <div className={styles.headingCopy}>
          <p>Herramientas que utilizo para diseñar, construir y publicar productos digitales.</p>
          <p className={styles.flowLegend}>
            <span>Diseño</span><b aria-hidden="true">→</b><span>Desarrollo</span><b aria-hidden="true">→</b><span>Producción</span>
          </p>
        </div>
      </header>

      <div className={styles.groups}>
        {skills.map((group, index) => (
          <article key={group.title} className={styles.group}>
            <div className={styles.groupHeading}>
              <span>0{index + 1}</span>
              <h3>{group.title}<b aria-hidden="true">→</b></h3>
            </div>
            <p className={styles.groupDescription}>{group.description}</p>
            <ul>
              {group.items.map((item) => (
                <li key={item} className={group.featured.includes(item) ? styles.featuredSkill : undefined}>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default Skills
