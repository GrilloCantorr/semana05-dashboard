import styles from './MetricCard.module.css'

/**
 * Componente MetricCard
 * -------------------------------------------------------------------
 * Muestra una métrica individual con título, valor e indicador de tendencia.
 * Implementa patrón "children" para composición de contenido adicional.
 *
 * Estrategia de estilado: CSS Modules (MetricCard.module.css)
 * → Scope local: los nombres de clase son hasheados por Vite
 * → Sin colisiones con otros componentes que usen .card, .header, etc.
 * -------------------------------------------------------------------
 *
 * @param {Object}          props
 * @param {string}          props.title       - Título de la métrica
 * @param {string}          props.value       - Valor principal a mostrar
 * @param {string}          props.trend       - Porcentaje/valor de cambio (ej: "+12.5%")
 * @param {boolean}         props.positive    - true = tendencia positiva (verde) | false = negativa (rojo)
 * @param {string}          props.icon        - Emoji o símbolo representativo
 * @param {'amber'|'green'|'red'|'blue'|'purple'} props.color - Acento de color de la tarjeta
 * @param {React.ReactNode} props.children    - Contenido adicional anidado (composición)
 */
function MetricCard({ title, value, trend, positive = true, icon, color = 'amber', children }) {
  return (
    // className con CSS Modules: styles.card + styles[color] (variante dinámica)
    // En HTML generado: class="MetricCard_card__xKp2a MetricCard_amber__7zBnQ"
    <article className={`${styles.card} ${styles[color]}`}>

      {/* Cabecera: icono + título */}
      <header className={styles.header}>
        <span className={styles.icon} role="img" aria-label={title}>
          {icon}
        </span>
        <span className={styles.title}>{title}</span>
      </header>

      {/* Cuerpo: valor numérico + badge de tendencia */}
      <div className={styles.body}>
        <p className={styles.value}>{value}</p>
        <span
          className={`${styles.trend} ${positive ? styles.trendUp : styles.trendDown}`}
          aria-label={`Tendencia: ${positive ? 'positiva' : 'negativa'} ${trend}`}
        >
          {positive ? '▲' : '▼'} {trend}
        </span>
      </div>

      {/*
        PATRÓN CHILDREN — Composición en React
        Los datos adicionales se pasan como nodos JSX anidados desde el padre.
        Esto es composición vs herencia: el padre decide QUÉ mostrar,
        MetricCard solo define DÓNDE y CÓMO mostrarlo.
      */}
      {children && (
        <footer className={styles.footer}>
          {children}
        </footer>
      )}

    </article>
  )
}

export default MetricCard
