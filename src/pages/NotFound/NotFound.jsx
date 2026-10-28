import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

const NotFound = ({ title = 'Página no encontrada' }) => (
  <section className={styles.notFound}>
    <div className="container">
      <p className="eyebrow">Error 404</p>
      <h1>{title}</h1>
      <p>La página que buscas no existe o cambió de ubicación.</p>
      <Link to="/" className="btn btn-primary">Volver al inicio</Link>
    </div>
  </section>
)

export default NotFound
