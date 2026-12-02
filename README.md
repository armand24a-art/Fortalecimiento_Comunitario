# Humedal «Del Pueblo» — sitio de sistematización (ESIIC 2026)

Sitio estático, responsivo, de una sola página, que sistematiza el proyecto
**"Fortalecimiento Social y Planificación Comunitaria para el Rescate del
Humedal «Del Pueblo» en la Villa Luis Gil Pérez"** (ECOSUR, Unidad
Villahermosa, modalidad B — continuidad ESIIC 2025), a partir del informe
técnico de cierre y su presentación.

No requiere build ni dependencias: es HTML + CSS + JS puro, listo para
publicarse en **GitHub Pages**.

## Estructura

```
.
├── index.html          # Página principal (todas las secciones)
├── css/style.css        # Estilos, paleta, tipografía, animaciones
├── js/script.js          # Menú móvil, scroll-reveal, acordeón de anexos
├── assets/favicon.svg    # Ícono del sitio
└── README.md
```

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (o usa uno existente) y sube estos
   archivos a la raíz (o a una carpeta `/docs`).
2. En el repositorio: **Settings → Pages**.
3. En "Build and deployment" elige **Deploy from a branch**, selecciona la
   rama (`main`) y la carpeta (`/root` o `/docs` según dónde subiste los
   archivos).
4. Guarda. GitHub publicará la URL `https://usuario.github.io/repositorio/`
   en unos minutos.

También puedes arrastrar la carpeta completa a servicios como Netlify o
Vercel sin configuración adicional: es HTML estático.

## Sobre las imágenes

El informe original describe numerosas fotografías (jornadas de limpieza,
talleres, reuniones institucionales, Voces del Agua, etc.), pero los
archivos entregados para esta sistematización fueron extractos de texto del
informe y la presentación, **sin los archivos de imagen originales
incrustados**. Por eso el sitio usa ilustraciones propias en SVG/CSS
(oleaje, juncos, mapa esquemático, gráficas) inspiradas en el paisaje del
humedal, en vez de las fotografías reales.

Para incorporar las fotografías reales del proyecto:

1. Crea una carpeta `assets/img/` y coloca ahí los archivos (por ejemplo
   `jornada-3-15ago.jpg`, `voces-del-agua-01feb.jpg`, `taller-11abr.jpg`,
   `coplaDET-01jul.jpg`, etc.).
2. En `index.html`, dentro de cada sección (línea de tiempo, resultados,
   equipo), agrega una etiqueta `<img>` o sustituye el panel ilustrativo
   correspondiente (busca los comentarios `<!-- ===== -->` que delimitan
   cada sección).
3. Conserva los créditos de autoría fotográfica indicados en el informe
   ("Autoría fotográfica: archivo fotográfico del proyecto") como `alt` o
   leyenda, y evita publicar fotografías con datos personales visibles
   (firmas, teléfonos) conforme señala el propio informe.

## Accesibilidad y rendimiento

- Navegación por teclado con foco visible, enlace "Saltar al contenido".
- Respeta `prefers-reduced-motion` (desactiva animaciones si el usuario lo
  pide en su sistema).
- Responsivo desde ~320 px hasta pantallas de escritorio grandes.
- Sin dependencias externas salvo Google Fonts (Fraunces + Work Sans); si
  prefieres un sitio 100 % autocontenido, puedes descargar las fuentes y
  enlazarlas localmente.

## Contenido y fuentes

Todo el texto proviene del informe técnico de cierre (noviembre de 2026) y
la presentación ESIIC 2026 de ECOSUR, incluyendo los 11 anexos del
expediente y la lista de 28 fuentes documentales. Donde el informe marca
una cifra como "por conciliar" o "pendiente de acreditar", el sitio
conserva esa misma salvedad.
