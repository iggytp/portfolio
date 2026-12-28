# Portfolio — Ignacio Torres Priego

**Autor:** Ignacio Torres Priego  
**Asignatura:** Desarrollo Web y de Apps  
**Repositorio:** [github.com/iggytp/portfolio](https://github.com/iggytp/portfolio)  
**Web publicada:** [https://iggytp.github.io/portfolio/](https://iggytp.github.io/portfolio/)

## Contenido del portfolio

El portfolio está formado por cuatro páginas HTML:

- **`index.html` — Inicio:** presentación personal y profesional, perfil como graduado en Ingeniería Matemática Aplicada al Análisis de Datos y estudiante de Ingeniería Informática, habilidades técnicas, formación académica, proyectos destacados y disponibilidad.
- **`proyectos.html` — Proyectos:** recopilación de ocho proyectos relacionados con análisis de datos y Machine Learning, modelado de energía solar en Aruba, predicción de mercados financieros, pipelines de datos geográficos y dashboards desarrollados en el entorno profesional de Civitatis, simulación de circuitos con NI Multisim, prototipado UI/UX con Penpot y desarrollo de este portfolio interactivo.
- **`sobre-mi.html` — Sobre mí:** trayectoria personal y académica, cita de Grace Hopper, línea de tiempo con hitos formativos y profesionales, vídeo introductorio sobre Machine Learning, preguntas frecuentes y nivel técnico en Python, SQL y Docker.
- **`contacto.html` — Contacto:** formulario HTML para plantear consultas o proyectos, con campos de contacto, tipo y modalidad del proyecto, servicios solicitados y mensaje. También incluye enlaces al correo electrónico, GitHub y LinkedIn.

## Recursos e imágenes

La carpeta **`img/`** contiene los recursos gráficos del sitio: logotipo SVG, favicon, fotografía de perfil, imágenes de los proyectos y las cuatro imágenes Open Graph utilizadas como vista previa al compartir cada página.

Las imágenes Open Graph son:

- `og-inicio.jpeg`
- `og-proyectos.jpg`
- `og-sobremi.jpg`
- `og-contacto.jpg`

## Estilos

Las cuatro páginas comparten `css/style.css`. La tipografía principal es Roboto, con Arial y `sans-serif` como respaldo. El diseño es mobile first: 48rem activa dos columnas en proyectos y 64rem distribuye el formulario y activa tres columnas en proyectos.

La paleta cumple contraste AA para texto, enlaces y botones:

- **Claro:** fondo `#f4f7fb`, texto `#172033` (15,14:1), superficie `#ffffff` (16,27:1 con el texto), primario/enlaces `#17436b` (9,53:1 sobre el fondo), hover `#0e304f` (12,57:1), botón con texto `#ffffff` (10,24:1), acento `#8a5200` (5,94:1) y error `#b42318` (6,57:1 sobre superficie).
- **Oscuro:** fondo `#111827`, texto `#e8edf5` (15,09:1), superficie `#1c2738` (12,79:1 con el texto), primario/enlaces `#a7d2ff` (11,24:1 sobre el fondo), hover `#d2e7ff` (14,04:1), botón con texto `#132033` (10,38:1), acento `#ffd166` (12,30:1) y error `#ffb4ab` (8,86:1 sobre superficie).

## Fuentes multimedia

- **Vídeo de la página «Sobre mí»:** [¿Qué es el Machine Learning? — YouTube](https://www.youtube.com/watch?v=HcqpanDadyQ). El vídeo está incrustado en `sobre-mi.html` mediante un `iframe`.
- **Canción/audio:** no se incluye audio en el portfolio. El apartado de audio se contempla como opcional en el enunciado de la actividad, por lo que no hay una canción ni una fuente musical que atribuir.

## Publicación

El sitio está publicado mediante GitHub Pages en la siguiente dirección:

[https://iggytp.github.io/portfolio/](https://iggytp.github.io/portfolio/)

Las páginas se encuentran en la raíz del repositorio para que `index.html` sea el punto de entrada del sitio. Las imágenes y demás recursos se cargan desde la carpeta `img/`.

## JavaScript

`js/main.js` carga los proyectos desde `data/proyectos.json` y construye sus tarjetas de forma accesible.
La página de proyectos permite filtrar por tecnología sin recargar y muestra el número de resultados.
El botón de tema recuerda la preferencia en `localStorage` y, si no hay una, sigue la preferencia del sistema.
El formulario de contacto valida cada campo con mensajes accesibles antes de mostrar que el mensaje está listo.

