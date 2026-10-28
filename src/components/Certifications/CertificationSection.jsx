import certifications from '../../data/certifications'
import CertificationCard from './CertificationCard'
import styles from './Certifications.module.css'

const CertificationSection = () => (
  <section className={styles.certifications} id="certificaciones">
    <div className="container">
      <header className={styles.heading}>
        <p className="eyebrow">Aprendizaje continuo</p>
        <h2>Certificaciones</h2>
        <p>Formación continua en desarrollo, experiencia de usuario, cloud y networking.</p>
      </header>

      <div className={styles.coinsArea}>
        <div className={styles.grid}>
          {certifications.map((certification) => (
            <CertificationCard key={certification.id} certification={certification} />
          ))}
        </div>
      </div>
      <p className={styles.closingLine}>
        Cada certificación suma una pieza al proceso: diseñar, construir, conectar y mejorar.
      </p>
    </div>
  </section>
)

export default CertificationSection
