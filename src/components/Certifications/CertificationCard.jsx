import { useState } from 'react'
import styles from './Certifications.module.css'

const CertificationCard = ({ certification }) => {
  const [isFlipped, setIsFlipped] = useState(false)
  const toggleLabel = isFlipped
    ? `Volver al frente de ${certification.title}`
    : `Ver detalles de ${certification.title}`

  return (
    <article className={`${styles.coin} ${isFlipped ? styles.isFlipped : ''}`}>
      <div className={styles.coinInner}>
        <button
          type="button"
          className={`${styles.coinFace} ${styles.coinFront}`}
          aria-label={toggleLabel}
          aria-pressed={isFlipped}
          tabIndex={isFlipped ? -1 : 0}
          onClick={() => setIsFlipped(true)}
        >
          {certification.badge ? (
            <img
              className={styles.badge}
              src={certification.badge}
              alt={`Insignia de ${certification.title}`}
            />
          ) : (
            <span className={styles.badgeMissing} aria-hidden="true" />
          )}
          <span className={styles.frontIssuer}>{certification.issuer}</span>
          <strong>{certification.shortTitle}</strong>
          <span className={styles.coinYear}>{certification.year || ' '}</span>
          <span className={styles.flipHint}><i aria-hidden="true">↻</i> Ver detalles</span>
        </button>

        <div className={`${styles.coinFace} ${styles.coinBack}`} aria-hidden={!isFlipped}>
          <button
            type="button"
            className={styles.backToggle}
            aria-label={toggleLabel}
            aria-pressed={isFlipped}
            tabIndex={isFlipped ? 0 : -1}
            onClick={() => setIsFlipped(false)}
          >
            <span className={styles.backType}>{certification.type || 'Certificación'}</span>
            <strong>{certification.title}</strong>
            <span>{certification.issuer}</span>
            {certification.year && <span>{certification.year}</span>}
            <span className={styles.flipHint}><i aria-hidden="true">↻</i> Volver</span>
          </button>
          {certification.credentialUrl && (
            <a href={certification.credentialUrl} target="_blank" rel="noopener noreferrer" tabIndex={isFlipped ? 0 : -1}>
              Ver credencial <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default CertificationCard
