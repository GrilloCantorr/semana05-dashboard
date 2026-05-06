import Dashboard from './components/Dashboard'

/**
 * App.jsx — Componente raíz orquestador
 * -------------------------------------------------------------------
 * Responsabilidades:
 *  · Proveer datos al árbol de componentes (flujo unidireccional)
 *  · Importar y componer hijos (Dashboard)
 *  · NO contiene lógica de negocio compleja (eso iría en hooks/services)
 *
 * Árbol de render:
 *   App
 *   └── Dashboard (recibe: title, subtitle, metrics, children)
 *       └── MetricCard × N (recibe: title, value, trend, positive, icon, color, children)
 * -------------------------------------------------------------------
 */

/**
 * Datos de métricas — En producción vendrían de una API (fetch/axios).
 * Los definimos fuera del componente para evitar recrearlos en cada render.
 * @type {Array<{id: number, title: string, value: string, trend: string,
 *              positive: boolean, icon: string, color: string,
 *              description: string, progress?: number}>}
 */
const METRICS_DATA = [
  {
    id: 1,
    title: 'Usuarios Activos',
    value: '24,830',
    trend: '+12.5%',
    positive: true,
    icon: '👥',
    color: 'amber',
    description: 'vs. semana anterior',
    progress: 78,
  },
  {
    id: 2,
    title: 'Ingresos del Mes',
    value: 'S/ 98,400',
    trend: '+8.2%',
    positive: true,
    icon: '💰',
    color: 'green',
    description: 'Meta mensual: S/ 120,000',
    progress: 82,
  },
  {
    id: 3,
    title: 'Tickets Abiertos',
    value: '142',
    trend: '+23.1%',
    positive: false,
    icon: '🎫',
    color: 'red',
    description: 'Requieren atención inmediata',
    progress: 45,
  },
  {
    id: 4,
    title: 'Tiempo de Respuesta',
    value: '1.2s',
    trend: '-0.4s',
    positive: true,
    icon: '⚡',
    color: 'blue',
    description: 'Promedio últimas 24 horas',
    progress: 91,
  },
]

/**
 * Componente App — Raíz de la aplicación SPA
 * Props: ninguna (es el componente raíz)
 */
function App() {
  return (
    <Dashboard
      title="Panel de Control"
      subtitle="Métricas en tiempo real · IS093A Semana 05"
      metrics={METRICS_DATA}
    >
      {/*
        ── SECCIÓN children ─────────────────────────────────────────
        Este JSX se pasa como prop.children a Dashboard.
        Dashboard simplemente lo renderiza en su posición designada.
        Demuestra composición: el padre controla el contenido,
        el hijo controla la estructura/posición.
      */}

      {/* Panel de conceptos CSR */}
      <section style={panelStyle}>
        <p style={labelStyle}>🔬 Validación Client-Side Rendering (CSR)</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>

          <ConceptBox
            icon="🗂️"
            title="View Page Source (Ctrl+U)"
            desc="El HTML inicial tiene el <div id='root'></div> vacío. React inyecta todo el DOM después de descargar y ejecutar el bundle JS."
            highlight="index.html vacío = CSR confirmado"
          />

          <ConceptBox
            icon="🔧"
            title="React DevTools — Árbol"
            desc="En F12 → Components verás: App → Dashboard → MetricCard (×4). Haz clic en cualquier MetricCard para ver sus props en tiempo real."
            highlight="Props: title, value, trend, positive, icon, color"
          />

          <ConceptBox
            icon="📦"
            title="Network — JS Chunks"
            desc="En F12 → Network → JS verás los bundles descargados. El navegador ejecuta estos archivos para construir el DOM virtualmente con React."
            highlight="Sin JS = pantalla en blanco (limitación de CSR)"
          />

          <ConceptBox
            icon="🏷️"
            title="¿Por qué meta tags en index.html?"
            desc="Los crawlers de Google no ejecutan JS. Si los meta viewport/SEO estuvieran en JSX, no serían leídos por buscadores ni bots de redes sociales."
            highlight="SEO en CSR puro = desafío (solución: SSR/SSG)"
          />

        </div>
      </section>

      {/* Panel de estrategias de estilado */}
      <section style={{ ...panelStyle, marginTop: '1rem' }}>
        <p style={labelStyle}>🎨 Estrategias de Estilado Implementadas</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {[
            {
              tag: 'CSS Modules',
              file: 'MetricCard.module.css',
              desc: 'Scope local — clases hasheadas, sin colisiones. Ejemplo: .card → .MetricCard_card__xKp2a',
              color: 'var(--accent-amber)',
            },
            {
              tag: 'CSS Variables + Global',
              file: 'src/styles/global.css',
              desc: 'Variables de tema (--bg-card, --accent-amber, etc.) disponibles en toda la app sin importar',
              color: 'var(--accent-blue)',
            },
            {
              tag: 'Inline Styles',
              file: 'Dashboard.jsx',
              desc: 'Objeto JS como prop style={}. Dinámico, con scope implícito. Usado en layout y widgets de tiempo real.',
              color: 'var(--accent-green)',
            },
          ].map(({ tag, file, desc, color }) => (
            <div key={tag} style={{
              display: 'flex',
              gap: '1rem',
              alignItems: 'flex-start',
              padding: '0.75rem',
              background: 'rgba(255,255,255,0.02)',
              borderRadius: 'var(--radius-sm)',
              borderLeft: `3px solid ${color}`,
            }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                color,
                background: `${color}18`,
                padding: '0.2rem 0.5rem',
                borderRadius: '4px',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}>
                {tag}
              </span>
              <div>
                <code style={{ fontSize: '0.72rem', display: 'block', marginBottom: '0.25rem' }}>
                  {file}
                </code>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </Dashboard>
  )
}

/* ── Sub-componente interno (no exportado) ────────────────────── */
/**
 * ConceptBox — Componente de apoyo para mostrar conceptos CSR
 * Demuestra composición de componentes pequeños y reutilizables.
 *
 * @param {Object} props
 * @param {string} props.icon
 * @param {string} props.title
 * @param {string} props.desc
 * @param {string} props.highlight
 */
function ConceptBox({ icon, title, desc, highlight }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-sm)',
      padding: '1rem',
    }}>
      <p style={{ fontSize: '1.2rem', marginBottom: '0.4rem' }}>{icon}</p>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '0.85rem',
        fontWeight: 700,
        color: 'var(--text-primary)',
        marginBottom: '0.4rem',
      }}>
        {title}
      </p>
      <p style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.72rem',
        color: 'var(--text-secondary)',
        lineHeight: 1.6,
        marginBottom: '0.6rem',
      }}>
        {desc}
      </p>
      <code style={{
        display: 'block',
        fontSize: '0.68rem',
        color: 'var(--accent-amber)',
        background: 'rgba(245, 166, 35, 0.06)',
        padding: '0.3rem 0.6rem',
        borderRadius: '4px',
      }}>
        {highlight}
      </code>
    </div>
  )
}

/* ── Estilos reutilizables del panel ──────────────────────────── */
const panelStyle = {
  background: 'var(--bg-card)',
  border: '1px solid var(--border-card)',
  borderRadius: 'var(--radius-card)',
  padding: '1.5rem',
  marginBottom: '0',
}

const labelStyle = {
  fontFamily: 'var(--font-mono)',
  fontSize: '0.7rem',
  color: 'var(--accent-amber)',
  letterSpacing: '0.15em',
  textTransform: 'uppercase',
  marginBottom: '1rem',
}

export default App
