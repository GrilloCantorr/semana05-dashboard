import MetricCard from './MetricCard'

/**
 * Componente Dashboard
 * -------------------------------------------------------------------
 * Orquesta el layout principal y distribuye datos a los MetricCards.
 * Estrategia de estilado: Inline styles (objeto JS)
 * → Contrasta con CSS Modules de MetricCard para demostrar ambas estrategias.
 * → Los inline styles son dinámicos y tienen scope implícito (no generan clases).
 * -------------------------------------------------------------------
 *
 * @param {Object}          props
 * @param {Array}           props.metrics   - Array de objetos con datos de cada métrica
 * @param {string}          props.title     - Título principal del dashboard
 * @param {string}          props.subtitle  - Subtítulo descriptivo
 * @param {React.ReactNode} props.children  - Sección adicional usando composición
 */
function Dashboard({ metrics, title, subtitle, children }) {
  // Fecha y hora actuales para el widget del header
  const now = new Date()
  const timeStr = now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })
  const dateStr = now.toLocaleDateString('es-PE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <main style={sx.main}>

      {/* ── CABECERA ──────────────────────────────────────────────── */}
      <header style={sx.header}>
        <div>
          {/* Badge de asignatura */}
          <p style={sx.badge}>IS093A · Semana 05 · React + Vite + CSR</p>

          {/* Título principal */}
          <h1 style={sx.title}>{title}</h1>

          {/* Subtítulo */}
          <p style={sx.subtitle}>{subtitle}</p>
        </div>

        {/*
          Widget de fecha/hora — Inline style para demostrar
          esta estrategia de estilado de forma explícita.
          Ventaja: sin archivos externos, dinámico, con scope automático.
          Desventaja: no reutilizable, mezclado con lógica JSX.
        */}
        <aside style={sx.clockWidget} aria-label="Fecha y hora actual">
          <p style={sx.clockTime}>{timeStr}</p>
          <p style={sx.clockDate}>{dateStr}</p>
        </aside>
      </header>

      {/* ── INDICADORES DE ESTADO ─────────────────────────────────── */}
      <div style={sx.statusBar}>
        <span style={sx.statusDot} />
        <span style={sx.statusText}>Sistema operativo</span>
        <span style={{ ...sx.statusText, marginLeft: 'auto', opacity: 0.5 }}>
          Actualizado: {timeStr}
        </span>
      </div>

      {/* ── GRID DE METRIC CARDS ──────────────────────────────────── */}
      {/*
        Flujo unidireccional: App → Dashboard → MetricCard
        Dashboard recibe `metrics` como prop y mapea cada objeto
        a un componente MetricCard, pasando props individuales.
        La key={metric.id} es requerida en listas para el reconciliador de React.
      */}
      <section style={sx.grid} aria-label="Métricas principales">
        {metrics.map((metric) => (
          <MetricCard
            key={metric.id}
            title={metric.title}
            value={metric.value}
            trend={metric.trend}
            positive={metric.positive}
            icon={metric.icon}
            color={metric.color}
          >
            {/*
              children con composición:
              Cada MetricCard recibe su descripción + barra de progreso
              como nodos JSX anidados. MetricCard no sabe qué recibirá;
              simplemente lo coloca en su <footer>.
            */}
            <div>
              <span>{metric.description}</span>
              {metric.progress !== undefined && (
                <div style={sx.progressWrap}>
                  <div style={{
                    ...sx.progressFill,
                    width: `${metric.progress}%`,
                    background: `linear-gradient(90deg, var(--accent-${metric.color}), var(--accent-copper))`
                  }} />
                </div>
              )}
            </div>
          </MetricCard>
        ))}
      </section>

      {/* ── CHILDREN ADICIONALES ──────────────────────────────────── */}
      {/*
        Patrón children en Dashboard:
        El componente App puede inyectar cualquier sección aquí.
        Dashboard no necesita saber qué es; solo lo renderiza.
        Esto es composición: reutilizamos Dashboard con distintos contenidos.
      */}
      {children}

    </main>
  )
}

// ── Objeto de estilos inline ──────────────────────────────────────
// Separado del JSX para legibilidad (mismo resultado que inline directo)
// Estrategia: inline styles con sx.* en lugar de className
const sx = {
  main: {
    maxWidth: '1120px',
    margin: '0 auto',
    padding: 'clamp(1.5rem, 4vw, 3rem) clamp(1rem, 3vw, 2rem)',
    minHeight: '100vh',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '2rem',
    paddingBottom: '1.75rem',
    borderBottom: '1px solid var(--border-subtle)',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  badge: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.68rem',
    color: 'var(--accent-amber)',
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    marginBottom: '0.5rem',
    opacity: 0.9,
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(2rem, 5vw, 3.2rem)',
    fontWeight: 800,
    color: 'var(--text-primary)',
    letterSpacing: '-0.04em',
    lineHeight: 1.05,
    marginBottom: '0.4rem',
  },
  subtitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.78rem',
    color: 'var(--text-secondary)',
    letterSpacing: '0.02em',
  },
  clockWidget: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-sm)',
    padding: '0.85rem 1.3rem',
    textAlign: 'right',
    flexShrink: 0,
  },
  clockTime: {
    fontFamily: 'var(--font-mono)',
    fontSize: '1.6rem',
    fontWeight: 400,
    color: 'var(--accent-amber)',
    letterSpacing: '0.06em',
    lineHeight: 1,
  },
  clockDate: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.65rem',
    color: 'var(--text-muted)',
    textTransform: 'capitalize',
    marginTop: '0.3rem',
    letterSpacing: '0.04em',
  },
  statusBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '1.5rem',
    padding: '0.6rem 1rem',
    background: 'rgba(76, 175, 130, 0.05)',
    border: '1px solid rgba(76, 175, 130, 0.1)',
    borderRadius: 'var(--radius-sm)',
  },
  statusDot: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    background: 'var(--accent-green)',
    boxShadow: '0 0 8px var(--accent-green)',
    flexShrink: 0,
    animation: 'pulse 2s ease infinite',
  },
  statusText: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.72rem',
    color: 'var(--accent-green)',
    letterSpacing: '0.08em',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '1.25rem',
    marginBottom: '2rem',
  },
  progressWrap: {
    marginTop: '0.6rem',
    height: '3px',
    background: 'var(--bg-secondary)',
    borderRadius: '999px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: '999px',
    transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
  },
}

export default Dashboard
