# Pitch Deck — Arquitectura Multi-Presentación

Sitio 100% estático, sin build step, listo para Vercel.

## Estructura

```
pitch-deck/
├── index.html                          ← Landing con cards
├── vercel.json                         ← Rewrites para URLs limpias
├── shared/
│   ├── css/base.css                    ← Reset, variables CSS, layout, mockups, KPIs
│   └── js/core.js                      ← Contadores, video autoplay, progress bar
├── data/
│   └── equilibra.json                  ← Datos de la marca (métricas, copy, etc.)
└── brands/
    └── equilibra/
        ├── index.html                  ← La presentación completa
        ├── css/theme.css               ← Variables e identidad visual de la marca
        ├── js/main.js                  ← Animaciones GSAP + ScrollTrigger
        └── assets/                     ← Imágenes y videos (agregar aquí)
```

## Deploy en Vercel

1. Sube la carpeta `pitch-deck/` a GitHub
2. Importa el repo en [vercel.com](https://vercel.com)
3. **No configures nada** — Vercel detecta HTML estático automáticamente
4. El `vercel.json` ya tiene los rewrites para URLs limpias

```
/brands/equilibra  →  /brands/equilibra/index.html
```

## Agregar una nueva presentación

1. Copia la carpeta `brands/equilibra/` como `brands/nueva-marca/`
2. Edita `theme.css` para cambiar los colores (solo las variables `:root`)
3. Edita `index.html` con el contenido nuevo
4. Agrega la lógica GSAP en `main.js`
5. Crea `data/nueva-marca.json` con las métricas
6. Agrega una card en `/index.html`

## Stack técnico

| Herramienta | Versión | Uso |
|---|---|---|
| GSAP | 3.12.5 | Animaciones y ScrollTrigger |
| Chart.js | 4.4.3 | Gráfico de crecimiento |
| Google Fonts | — | Syne + DM Sans |
| Vercel | — | Hosting estático |

## Variables CSS clave (base.css)

Cada presentación hereda estas variables y puede sobreescribir en `theme.css`:

```css
:root {
  --color-accent:    #3bffd8;   /* Color principal */
  --color-accent-2:  #1a6fff;   /* Gradiente secundario */
  --font-display:   'Syne';     /* Títulos */
  --font-body:      'DM Sans';  /* Texto */
}
```

## Comportamientos implementados

- ✅ Barra de progreso fija (scroll)
- ✅ Nav con blur al hacer scroll
- ✅ Contadores animados con GSAP (data-target, data-suffix, data-prefix)
- ✅ Animaciones de entrada fade+translate con ScrollTrigger
- ✅ Sistema de tabs con paneles apilados (CSS Grid)
- ✅ Sección diferenciador pinneada (ScrollTrigger pin)
- ✅ Sección cierre pinneada con animación de logo
- ✅ Gráfico Chart.js inicializado lazy (IntersectionObserver)
- ✅ Videos en phone mockup (autoplay en viewport)
- ✅ Videos en cards (play on hover)
- ✅ Mockup de celular (CSS puro)
- ✅ Mockup de laptop (CSS puro)
- ✅ Grid responsive (colapsa a 1 col en mobile)
- ✅ Noise texture overlay sutil
