# VERDANT — CV Digital y Portafolio Profesional

Proyecto web estático modular diseñado para presentar el currículum digital y portafolio tecnológico de **Luis Fernando Santos Guerrero**, estudiante de 7.º semestre de Ingeniería en Informática en el Instituto Tecnológico Superior de Irapuato (ITESI).

## Identidad Visual — VERDANT
- **Concepto:** Tecnología moderna, minimalismo editorial, geometría fluida y estética digital orgánica en tonos verde profundo y esmeralda.
- **Temas:** Modo oscuro (`#071B15` / `#123C2C`) y modo claro (`#F4F7F3` / `#FFFFFF`) con persistencia automática en `localStorage`.
- **Hero 3D:** Composición orgánica con CSS, SVG y partículas interactivas en `<canvas>` con reacción sutil al cursor y soporte para `prefers-reduced-motion`.

## Estructura Modular del Proyecto

```text
site/
├── index.html                  # Estructura semántica HTML5
├── css/
│   ├── themes.css              # Variables CSS de Modo Oscuro y Modo Claro
│   ├── animations.css          # Animaciones orgánicas y prefers-reduced-motion
│   └── styles.css              # Estilos principales y diseño responsivo
├── js/
│   ├── main.js                 # Renderizado dinámico, filtros, modales y temas
│   └── animations.js           # Canvas 3D, parallax del hero e IntersectionObserver
├── data/
│   └── portfolio-data.js       # Datos centralizados (perfil, educación, skills, proyectos)
└── assets/
    ├── docs/
    │   └── CV_Harvard.pdf      # Currículum formato Harvard compatible con ATS
    └── img/                    # Evidencias fotográficas reales de proyectos y diplomas
```

## Cómo actualizar tus datos
Para agregar nuevos proyectos, habilidades o actualizar fechas, edita únicamente el archivo `site/data/portfolio-data.js`. Toda la interfaz se genera de forma dinámica a partir de ese módulo.

## Entregables incluidos
1. `CV_VERDANT_Hostinger.zip` — Archivos estáticos listos para extraer directamente en `public_html`.
2. `CV_VERDANT_Source.zip` — Código fuente completo junto con `README.md` y `HOSTINGER.md`.
3. `CV_Harvard.pdf` — Documento CV independiente compatible con sistemas ATS.
4. `README.md` — Documentación general del proyecto.
5. `HOSTINGER.md` — Guía paso a paso para publicación en Hostinger.
