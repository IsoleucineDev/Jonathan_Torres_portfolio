# Jonathan Torres | Portafolio fotográfico

Portafolio web diseñado para presentar el trabajo profesional de Jonathan Torres con una experiencia visual cuidada, navegación fluida y una arquitectura preparada para escalar.

El proyecto transforma la fotografía en una experiencia editorial: jerarquía clara, composición elegante y contenido optimizado para que las imágenes sean el principal elemento de comunicación.

## Vista general

- Presentación profesional de la identidad y especialidad del fotógrafo
- Galerías visuales organizadas por proyectos o categorías
- Diseño responsive adaptado a escritorio, tablet y dispositivos móviles
- Experiencia de navegación rápida y accesible
- Interfaz diseñada para destacar series fotográficas y detalles de alto impacto
- Preparado para publicar los proyectos, datos de contacto y enlaces profesionales del cliente

> Este repositorio contiene la documentación y la base inicial del proyecto. Las secciones pendientes deben completarse con el contenido definitivo antes del lanzamiento.

## Tecnologías

- React
- Vite
- JavaScript
- CSS

## Funcionalidades previstas

| Área | Descripción |
| --- | --- |
| Inicio | Introducción visual, selección de trabajos destacados y llamada a la acción |
| Portafolio | Navegación por proyectos y categorías fotográficas |
| Detalle | Visualización ampliada de cada serie o sesión |
| Sobre mí | Presentación profesional, trayectoria y enfoque creativo |
| Contacto | Canal directo para solicitudes de trabajo y presupuesto |

## Arquitectura de la experiencia

La interfaz está pensada desde una perspectiva de producto:

- **Jerarquía visual.** Las imágenes tienen prioridad y el texto se mantiene breve y funcional.
- **Navegación predecible.** El usuario puede explorar el trabajo sin perder contexto.
- **Rendimiento percibido.** La estructura contempla carga progresiva y recursos optimizados.
- **Responsive por diseño.** Los layouts se adaptan a distintos tamaños y orientaciones.
- **Base accesible.** El código debe conservar contraste, semántica y navegación por teclado.

## Requisitos

- Node.js 18 o superior
- npm 9 o superior

## Instalación y ejecución local

1. Clona el repositorio:

```bash
git clone https://github.com/IsoleucineDev/Jonathan_Torres_portfolio.git
cd Jonathan_Torres_portfolio
```

2. Instala las dependencias:

```bash
npm install
```

3. Inicia el entorno de desarrollo:

```bash
npm run dev
```

4. Abre la dirección mostrada por Vite en la terminal.

## Comandos disponibles

| Comando | Acción |
| --- | --- |
| `npm run dev` | Ejecuta el proyecto en modo desarrollo |
| `npm run build` | Genera el build de producción |
| `npm run preview` | Previsualiza el build generado |
| `npm run lint` | Ejecuta el análisis de código |

## Calidad y mantenimiento

Antes de publicar una nueva versión, se recomienda verificar:

- Compilación sin errores ni advertencias críticas
- Navegación completa en escritorio y móvil
- Imágenes optimizadas y con formatos adecuados
- Textos alternativos descriptivos
- Estados de carga y enlaces externos
- Contraste, foco visible y navegación por teclado
- Metadatos, título y descripción para motores de búsqueda
- Comprobación de redes sociales y enlaces de contacto

## Estructura sugerida

```text
src/
├── assets/          # Imágenes, iconos y recursos estáticos
├── components/      # Componentes reutilizables
├── pages/           # Vistas principales
├── styles/          # Estilos globales y base visual
├── data/            # Información de proyectos y configuración
└── main.jsx         # Punto de entrada de la aplicación
```

La estructura puede ajustarse a medida que el producto crece, manteniendo componentes, contenido y estilos separados.

## Contenido pendiente

Para preparar el lanzamiento completo se necesita integrar:

- Fotografías finales en resoluciones optimizadas
- Nombre, descripción y categorías de cada proyecto
- Biografía y trayectoria del fotógrafo
- Información de contacto y redes sociales
- Dominio de producción
- Favicons y recursos de compartición social

## Despliegue

El proyecto puede desplegarse en plataformas compatibles con aplicaciones Vite, como GitHub Pages, Vercel o Netlify.

El proceso general consiste en generar el build:

```bash
npm run build
```

Publicar el directorio de salida generado por Vite (`dist`) mediante el proveedor seleccionado.

## Licencia

Pendiente de definir por el propietario del proyecto.
