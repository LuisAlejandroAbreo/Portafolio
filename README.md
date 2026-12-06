# Portafolio de Luis Alejandro Abreo

Portafolio personal de una sola página, hecho con HTML, CSS y JavaScript sin frameworks.

🔗 **En vivo:** https://luisalejandroabreo.github.io/Portafolio/

## Qué incluye

- **Hero** con presentación, enlaces a redes y una clase Java que se escribe sola.
- **Sobre mí** con rol actual (Lean Solutions Group) y formación (Campuslands).
- **Stack** agrupado por área; lo marcado en ámbar es lo más reciente: Java, Spring Boot, Spring Security y Maven.
- **Proyectos**: tres destacados de Java y Spring Boot (Minga, Directorio de Funcionarios y ERP Little Horizons) y un índice con filtros (Datos e IA, Web, Python).
- **Trayectoria** en línea de tiempo.
- **GitHub** con repositorios y seguidores en vivo desde la API pública.
- **Contacto** con formulario que abre el correo con el mensaje listo.
- SEO y compartir: metadatos Open Graph y datos estructurados (JSON-LD).
- Accesibilidad: enlace para saltar al contenido, foco visible, menú móvil con teclado y respeto a `prefers-reduced-motion`.

## Estructura

```
├── index.html
├── style.css
├── script.js
└── assets/
    └── FOTO.png
```

## Ejecutar en local

Abre `index.html` en el navegador, o sirve la carpeta con cualquier servidor estático:

```bash
python3 -m http.server 8000
```

## Cómo personalizarlo

- **Proyectos nuevos:** copia un bloque `<article class="row">` en `index.html` y ajusta `data-cat` (`datos`, `web` o `python`) para que el filtro lo detecte.
- **Enlaces de los proyectos Java:** busca `Ver en GitHub` y reemplaza la dirección por la del repositorio de cada uno.
- **LinkedIn:** reemplaza `https://www.linkedin.com/` por la dirección de tu perfil (aparece en el hero y en Contacto).
- **Colores:** están en las variables de `:root` al inicio de `style.css`.

## Despliegue

El sitio se publica con GitHub Pages desde la rama `main` (Settings → Pages).

## Contacto

- GitHub: [LuisAlejandroAbreo](https://github.com/LuisAlejandroAbreo)
- Correo: alejandro.abreo39@gmail.com

## Cyber Developer City (v1.0)

Experiencia opcional en `world/index.html`, con seis estaciones, personaje procedural, cámara orbital, colisiones, minimapa, progreso local, GitHub REST API y calidad gráfica configurable. Acceso directo: `world/index.html?mode=quick`.

### Arquitectura

```mermaid
flowchart TD
 A[Portafolio clásico] --> B[experience.js]
 B --> C[main.js / Three.js]
 B --> D[interactions.js]
 C --> E[player.js / camera.js / city.js]
 C --> F[hud.js]
 C --> D
 D --> G[portfolio-data.js]
 D --> H[github-api.js]
```

### Ejecución y publicación

Usa Live Server o `python -m http.server 8000` desde la raíz. Abre `http://localhost:8000/`. No se requiere compilación ni tokens. Three.js 0.170.0 se carga desde jsDelivr; GitHub aplica límites a las solicitudes públicas. Si WebGL falla, usa el acceso rápido o el portafolio clásico.

En GitHub Pages selecciona Deploy from a branch, `main`, `/ (root)`. Verifica la página principal y `/Portafolio/world/` después del despliegue. No publiques credenciales.

### Controles

WASD/flechas, Shift para correr, arrastrar para cámara, rueda para zoom, R para restablecer, E para interactuar, Escape para cerrar. También hay controles táctiles.

### Mantenimiento

Actualiza `world/portfolio-data.js` para el catálogo 3D y `index.html` para el clásico. El progreso y la calidad se guardan localmente en el navegador.
