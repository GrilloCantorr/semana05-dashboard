# 📋 GUÍA PRÁCTICA SEMANA 05 — Solución Completa
**Asignatura:** Desarrollo de Aplicaciones Web (IS093A)  
**Tema:** React, CSR, JSX, Props & Children, Estrategias de Estilado  
**Modo:** Dark / Cozy Dashboard

---

## ⚙️ PRE-REQUISITOS (antes de empezar)

1. Tener instalado **Node.js LTS ≥ 20.x**  
   - Verificar: abrir terminal y ejecutar `node -v`  
   - Debe mostrar algo como `v20.x.x`  
   - Si no tienes Node.js: descárgalo de https://nodejs.org

2. Tener instalado **Visual Studio Code**

3. Extensiones de VS Code a instalar (ir a la pestaña Extensions → buscar e instalar):
   - `ES7+ React/Redux/React-Native snippets`
   - `Tailwind CSS IntelliSense`
   - `Error Lens`
   - `ESLint`

4. Tener instalado **React DevTools** en tu navegador (Chrome/Firefox)

---

## 🚀 PASO 1 — Scaffold del Proyecto con Vite (7 min)

### En la Terminal de VS Code:

Abre VS Code → menú `Terminal` → `New Terminal`

```bash
# 1. Navega a donde quieras crear el proyecto (ejemplo escritorio)
cd ~/Desktop

# 2. Crea el proyecto con Vite (NO usar create-react-app)
npm create vite@latest semana05-dashboard -- --template react

# 3. Entra a la carpeta del proyecto
cd semana05-dashboard

# 4. Instala las dependencias
npm install

# 5. Ejecuta el servidor de desarrollo
npm run dev
```

### ✅ Verificación del Paso 1:
- Abre el navegador en `http://localhost:5173`
- Deberías ver la página por defecto de Vite + React
- Verifica que `package.json` tenga `"@vitejs/plugin-react"` en devDependencies

### 📌 Concepto Clave — CSR (Client-Side Rendering):
> Haz clic derecho en el navegador → "Ver código fuente de la página"  
> Nota que el `<body>` solo tiene `<div id="root"></div>` — está **vacío**.  
> Esto es CSR: React inyecta el HTML en el cliente mediante JavaScript.

---

## 🗂️ PASO 2 — Limpiar Boilerplate y Estructurar el Proyecto (8 min)

### Abre el proyecto en VS Code:
```bash
code .
```

### Estructura de carpetas a crear:

En el panel de archivos (Explorer) de VS Code, crea estas carpetas dentro de `src/`:

```
src/
├── components/          ← Nueva carpeta
│   ├── Dashboard.jsx    ← Nuevo archivo
│   └── MetricCard.jsx   ← Nuevo archivo
├── styles/              ← Nueva carpeta
│   └── global.css       ← Nuevo archivo
├── App.jsx              ← Modificar
└── main.jsx             ← Modificar
```

#### Cómo crear carpetas/archivos en VS Code:
- Clic derecho sobre `src/` en el Explorer → `New Folder` → escribe `components`
- Clic derecho sobre `src/` → `New Folder` → escribe `styles`
- Clic derecho sobre `components/` → `New File` → escribe `Dashboard.jsx`
- Clic derecho sobre `components/` → `New File` → escribe `MetricCard.jsx`
- Clic derecho sobre `components/` → `New File` → escribe `MetricCard.module.css`
- Clic derecho sobre `styles/` → `New File` → escribe `global.css`

### Archivos a ELIMINAR (no necesarios):
- `src/App.css` → eliminar
- `src/assets/react.svg` → eliminar (opcional)

---

## 📄 PASO 2B — Escribir los archivos base

### `index.html` (en la raíz del proyecto) — Reemplazar contenido:

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <!-- 
      ⚠️ Meta viewport y SEO DEBEN ir aquí en index.html, NO en JSX
      porque en CSR el HTML inicial está vacío antes de que React cargue.
      Si ponemos estas etiquetas en JSX, los bots/crawlers no las verán.
    -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Dashboard de métricas - Semana 05" />
    <title>Dashboard IS093A | Semana 05</title>
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### `src/main.jsx` — Reemplazar contenido:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'

// React inyecta toda la UI dentro de #root (CSR)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### `src/styles/global.css` — Escribir:

```css
/* ============================================
   VARIABLES GLOBALES — TEMA DARK COZY
   ============================================ */
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

:root {
  /* Paleta Dark Cozy — tonos ámbar/cobre sobre oscuro profundo */
  --bg-primary:    #0d0d0f;
  --bg-secondary:  #141418;
  --bg-card:       #1a1a22;
  --bg-card-hover: #20202c;

  --accent-amber:  #f5a623;
  --accent-copper: #c27840;
  --accent-warm:   #e8834a;
  --accent-green:  #4caf82;
  --accent-red:    #e05c5c;
  --accent-blue:   #5b9cf6;

  --text-primary:  #f0ead6;
  --text-secondary:#a09880;
  --text-muted:    #5a5550;

  --border-subtle: rgba(245, 166, 35, 0.12);
  --border-card:   rgba(245, 166, 35, 0.08);

  --shadow-card: 0 4px 24px rgba(0,0,0,0.4), 0 1px 0 var(--border-card);
  --shadow-glow: 0 0 40px rgba(245, 166, 35, 0.06);

  --font-display: 'Syne', sans-serif;
  --font-mono:    'DM Mono', monospace;

  --radius-card:  16px;
  --radius-sm:    8px;

  --transition: 0.22s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Reset base */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-display);
  background-color: var(--bg-primary);
  color: var(--text-primary);
  min-height: 100vh;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;

  /* Textura sutil de ruido */
  background-image:
    radial-gradient(ellipse 80% 50% at 50% -20%, rgba(245,166,35,0.05) 0%, transparent 60%),
    url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
}

#root {
  min-height: 100vh;
}
```

---

## ⚛️ PASO 3 — Implementar Props y Children: Dashboard + MetricCard (12 min)

### `src/components/MetricCard.jsx` — Escribir:

```jsx
import styles from './MetricCard.module.css'

/**
 * Componente MetricCard
 * Muestra una métrica individual con título, valor e indicador de tendencia.
 *
 * @param {Object}  props
 * @param {string}  props.title     - Título de la métrica
 * @param {string}  props.value     - Valor principal a mostrar
 * @param {string}  props.trend     - Porcentaje de cambio (ej: "+12.5%")
 * @param {boolean} props.positive  - Si la tendencia es positiva (verde) o negativa (rojo)
 * @param {string}  props.icon      - Emoji/icono representativo
 * @param {string}  props.color     - Color del acento ('amber' | 'green' | 'red' | 'blue')
 * @param {React.ReactNode} props.children - Contenido adicional anidado (composición)
 */
function MetricCard({ title, value, trend, positive = true, icon, color = 'amber', children }) {
  return (
    <article className={`${styles.card} ${styles[color]}`}>
      <header className={styles.header}>
        <span className={styles.icon} aria-hidden="true">{icon}</span>
        <span className={styles.title}>{title}</span>
      </header>

      <div className={styles.body}>
        <p className={styles.value}>{value}</p>
        <span className={`${styles.trend} ${positive ? styles.trendUp : styles.trendDown}`}>
          {positive ? '▲' : '▼'} {trend}
        </span>
      </div>

      {/* children: permite componer contenido adicional desde el padre */}
      {children && (
        <footer className={styles.footer}>
          {children}
        </footer>
      )}
    </article>
  )
}

export default MetricCard
```

### `src/components/MetricCard.module.css` — Escribir:

```css
/* ================================================
   MetricCard.module.css — CSS Modules (scoped)
   Los nombres de clase se hashean automáticamente
   evitando colisiones globales de estilos
   ================================================ */

.card {
  background: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: var(--radius-card);
  padding: 1.5rem;
  box-shadow: var(--shadow-card);
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
  position: relative;
  overflow: hidden;
  cursor: default;
}

/* Glow sutil en hover */
.card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--radius-card);
  opacity: 0;
  transition: opacity var(--transition);
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-card), var(--shadow-glow);
  border-color: rgba(245, 166, 35, 0.2);
}

.card:hover::before {
  opacity: 1;
}

/* Variantes de color — acento superior */
.amber { border-top: 2px solid var(--accent-amber); }
.green  { border-top: 2px solid var(--accent-green);  }
.red    { border-top: 2px solid var(--accent-red);    }
.blue   { border-top: 2px solid var(--accent-blue);   }

.header {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 1.2rem;
}

.icon {
  font-size: 1.4rem;
  line-height: 1;
}

.title {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--text-secondary);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.body {
  display: flex;
  align-items: flex-end;
  gap: 0.75rem;
}

.value {
  font-family: var(--font-display);
  font-size: 2.4rem;
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1;
  letter-spacing: -0.03em;
}

.trend {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  padding: 0.2rem 0.5rem;
  border-radius: var(--radius-sm);
  margin-bottom: 0.25rem;
}

.trendUp {
  background: rgba(76, 175, 130, 0.15);
  color: var(--accent-green);
}

.trendDown {
  background: rgba(224, 92, 92, 0.15);
  color: var(--accent-red);
}

.footer {
  margin-top: 1.2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-subtle);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-secondary);
}
```

### `src/components/Dashboard.jsx` — Escribir:

```jsx
import MetricCard from './MetricCard'

/**
 * Componente Dashboard
 * Orquesta y muestra el conjunto de MetricCards.
 * Recibe datos como props y los distribuye a los hijos.
 *
 * @param {Object}   props
 * @param {Array}    props.metrics  - Array de objetos con datos de métricas
 * @param {string}   props.title    - Título del dashboard
 * @param {string}   props.subtitle - Subtítulo descriptivo
 * @param {React.ReactNode} props.children - Sección adicional (composición con children)
 */
function Dashboard({ metrics, title, subtitle, children }) {
  const now = new Date()
  const timeStr = now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })
  const dateStr = now.toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>

      {/* ── Cabecera ─────────────────────────────────── */}
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '2.5rem',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '1.5rem'
      }}>
        <div>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            color: 'var(--accent-amber)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '0.4rem'
          }}>
            IS093A · Semana 05
          </p>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 800,
            color: 'var(--text-primary)',
            letterSpacing: '-0.04em',
            lineHeight: 1.1
          }}>
            {title}
          </h1>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            marginTop: '0.5rem'
          }}>
            {subtitle}
          </p>
        </div>

        {/* Reloj / Fecha — inline style para contrastar con CSS Modules */}
        <div style={{
          textAlign: 'right',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-sm)',
          padding: '0.75rem 1.2rem'
        }}>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '1.5rem',
            fontWeight: 500,
            color: 'var(--accent-amber)',
            letterSpacing: '0.05em'
          }}>
            {timeStr}
          </p>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            color: 'var(--text-muted)',
            textTransform: 'capitalize',
            marginTop: '0.2rem'
          }}>
            {dateStr}
          </p>
        </div>
      </header>

      {/* ── Grid de MetricCards ───────────────────────── */}
      <section
        aria-label="Métricas principales"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '1.25rem',
          marginBottom: '2rem'
        }}
      >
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
            {/* children: contenido adicional usando composición */}
            <span>{metric.description}</span>
          </MetricCard>
        ))}
      </section>

      {/* ── Sección children adicional ────────────────── */}
      {children}
    </main>
  )
}

export default Dashboard
```

### `src/App.jsx` — Reemplazar todo el contenido:

```jsx
import Dashboard from './components/Dashboard'

/**
 * App.jsx — Componente raíz orquestador
 * Solo importa hijos y provee datos. Sin lógica de negocio compleja.
 * El flujo de datos es UNIDIRECCIONAL: App → Dashboard → MetricCard
 */

// Datos de métricas (en producción vendrían de una API)
const METRICS_DATA = [
  {
    id: 1,
    title: 'Usuarios Activos',
    value: '24,830',
    trend: '+12.5%',
    positive: true,
    icon: '👥',
    color: 'amber',
    description: 'vs. semana anterior'
  },
  {
    id: 2,
    title: 'Ingresos',
    value: 'S/ 98,400',
    trend: '+8.2%',
    positive: true,
    icon: '💰',
    color: 'green',
    description: 'Meta mensual: S/ 120K'
  },
  {
    id: 3,
    title: 'Tickets Abiertos',
    value: '142',
    trend: '+23.1%',
    positive: false,
    icon: '🎫',
    color: 'red',
    description: 'Requieren atención'
  },
  {
    id: 4,
    title: 'Tiempo de Respuesta',
    value: '1.2s',
    trend: '-0.4s',
    positive: true,
    icon: '⚡',
    color: 'blue',
    description: 'Promedio últimas 24h'
  },
]

function App() {
  return (
    <Dashboard
      title="Panel de Control"
      subtitle="Resumen de métricas en tiempo real"
      metrics={METRICS_DATA}
    >
      {/*
        children de Dashboard: sección adicional usando composición.
        Esto demuestra el patrón "children" en React.
      */}
      <section style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-card)',
        borderRadius: 'var(--radius-card)',
        padding: '1.5rem',
        marginTop: '0.5rem'
      }}>
        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          color: 'var(--accent-amber)',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '0.75rem'
        }}>
          🔬 Nota CSR — Validación Client-Side Rendering
        </p>
        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.8
        }}>
          Al inspeccionar el código fuente (Ctrl+U), el <code style={{ color: 'var(--accent-amber)' }}>&lt;div id="root"&gt;</code> aparece vacío.
          React inyecta el DOM completo en el cliente tras cargar el bundle JS.
          Por eso el meta viewport y las etiquetas SEO deben vivir en <code style={{ color: 'var(--accent-amber)' }}>index.html</code>, no en JSX.
        </p>
      </section>
    </Dashboard>
  )
}

export default App
```

---

## 🎨 PASO 4 — Estrategias de Estilado (10 min)

### Resumen de las 3 estrategias usadas en el proyecto:

| Estrategia | Archivo | Ventaja | Uso en el proyecto |
|------------|---------|---------|-------------------|
| **CSS Modules** | `MetricCard.module.css` | Scope local, sin colisiones | Estilos de la tarjeta |
| **CSS Variables + Global** | `global.css` | Consistencia de tema | Colores, fuentes, sombras |
| **Inline Styles** | `Dashboard.jsx` | Dinámico, en contexto | Layout del dashboard, reloj |

### ¿Por qué CSS Modules hace hashing?

Cuando usas `import styles from './MetricCard.module.css'`, Vite transforma el nombre de clase:  
`.card` → `.MetricCard_card__xKp2a`  

Esto **evita colisiones** con otros `.card` que pueda haber en la app.

---

## 🔍 PASO 5 — Validar CSR (8 min)

### A. Ver el HTML inicial (antes de React):

1. Con el servidor corriendo (`npm run dev`), abre `http://localhost:5173`
2. Presiona **Ctrl+U** (o clic derecho → "Ver código fuente")
3. Observa que `<div id="root"></div>` está **vacío** ← esto es CSR
4. El contenido lo inyecta React después de descargar el bundle JS

### B. Inspeccionar con React DevTools:

1. Abre DevTools (F12) → pestaña **"Components"** (React DevTools)
2. Explora el árbol: `App → Dashboard → MetricCard (x4)`
3. Haz clic en un `MetricCard` → en el panel derecho verás las **props** que recibe
4. Verifica que `title`, `value`, `trend`, `positive`, `icon`, `color` estén ahí

### C. Analizar la red (JS chunks):

1. DevTools → pestaña **Network** → filtra por **JS**
2. Recarga la página
3. Verás los archivos: `main.jsx` bundleado, los módulos de React, etc.
4. Esto confirma que el navegador descarga JS y luego renderiza la UI

### D. ¿Por qué meta viewport va en index.html y NO en JSX?

```
CSR Flow:
Browser → descarga index.html (con meta tags) → descarga bundle.js
                                                    ↓
                                               Ejecuta React
                                                    ↓
                                           Inyecta DOM en #root
```
Si los meta tags estuvieran en JSX, los crawlers de Google (que no ejecutan JS) **nunca los verían**. Deben estar en `index.html` que sí llega al cliente desde el primer momento.

---

## 🐙 PASO 6 — Subir a GitHub

```bash
# 1. Inicializa el repositorio (si no existe)
git init

# 2. Agrega todos los archivos
git add .

# 3. Primer commit
git commit -m "feat: dashboard dark cozy - Semana 05 IS093A"

# 4. En GitHub.com → New Repository → copia la URL
# 5. Conecta y sube
git remote add origin https://github.com/TU_USUARIO/semana05-dashboard.git
git branch -M main
git push -u origin main
```

---

## 📸 EVIDENCIAS A CAPTURAR

| # | Qué capturar | Cómo |
|---|-------------|------|
| 1 | Terminal con `npm run dev` funcionando | Screenshot de VS Code terminal |
| 2 | Estructura de carpetas en Explorer de VS Code | Screenshot del panel izquierdo |
| 3 | Código de `MetricCard.jsx` abierto en VS Code | Screenshot del editor |
| 4 | Código de `MetricCard.module.css` abierto | Screenshot del editor |
| 5 | Dashboard renderizado en el navegador | Screenshot de `localhost:5173` |
| 6 | View Source mostrando `<div id="root"></div>` vacío | Screenshot Ctrl+U |
| 7 | React DevTools mostrando el árbol de componentes | Screenshot de F12 → Components |
| 8 | React DevTools mostrando props de un MetricCard | Screenshot del panel de props |
| 9 | GitHub con el repositorio subido | Screenshot de github.com |

---

## 🧪 COPILOT — Uso Permitido con Comentarios

Si usas GitHub Copilot, documenta cada sugerencia aceptada así:

```jsx
// IA: Copilot sugirió el template de grid CSS
// Solución manual: ajusté minmax(230px, 1fr) según el diseño y
// agregué el gap de 1.25rem de forma manual para el espaciado correcto
```

---

## ✅ CHECKLIST FINAL

- [ ] Proyecto creado con `npm create vite@latest` (NO create-react-app)
- [ ] `package.json` tiene `@vitejs/plugin-react`
- [ ] Estructura `src/components/` y `src/styles/` creada
- [ ] `App.jsx` solo orquesta, sin lógica de negocio
- [ ] `Dashboard.jsx` recibe props y `children`
- [ ] `MetricCard.jsx` tiene JSDoc documentando las props
- [ ] `MetricCard.module.css` usa `.module.css` explícito
- [ ] NO hay `<style>` global dentro de componentes
- [ ] `index.html` tiene meta viewport y description
- [ ] CSR validado: `<div id="root">` vacío en View Source
- [ ] React DevTools muestra árbol y props correctamente
- [ ] Proyecto subido a GitHub
- [ ] Capturas de pantalla tomadas
