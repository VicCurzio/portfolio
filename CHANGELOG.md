# Changelog

Historial de cambios del portfolio.
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/);
las versiones siguen [SemVer](https://semver.org/lang/es/).

Este repo no muestra las novedades en pantalla — es un sitio de presentación,
no una herramienta con usuarios que vuelven. El changelog es para llevar la
cuenta de qué se tocó y cuándo. Se cierra una versión con `npm run release`.

## [Sin publicar]

### Arreglado

- Al elegir un proyecto en la grilla con el teclado, el foco va a su tarjeta. Antes quedaba en la grilla.
- Un lector de pantalla ya no lee un proyecto nuevo cada vez que el mouse pasa por la grilla.
- Los botones de tema e idioma se pueden apretar por voz diciendo lo que muestran.
- La barra de arriba ya no tapa lo que recibe el foco con Tab.
- Más contraste en las ayudas y en los bordes de los botones de la barra, y nombres más grandes en la grilla del celular.

## [1.2.0] - 2026-12-23

### Agregado

- Botón "Ver proyectos" en la portada. En el celular la barra no muestra las secciones y no había forma de saltar a ellos.
- Enlace al sitio de Dovvy en su tarjeta.
- La intro se saltea también con Escape, y el teclado ya no se va a la página que está tapada.
- La medición de Lighthouse exige un piso de 95 en accesibilidad y suma la página en inglés.

### Cambiado

- Al entrar corre solo el título de la intro, menos de tres segundos en vez de nueve. La completa queda en "Ver intro".
- Los proyectos van antes que la experiencia, y CV Match es el primero: es el que aparece abierto y se puede probar.
- 2winGs pasa a llamarse Dovvy en el sitio y en todos los CV, y figura en producción, con carátula nueva.
- El trabajo en Cognitive Link se cuenta como hecho en equipo, en el sitio y en todos los CV. Antes decía "desde cero" y contradecía a Proyectos.
- Los textos más chicos de la portada y del pie pasan de 8 a 11 píxeles.

### Arreglado

- La página en inglés decía que su CV estaba en español.
- La página en inglés se declaraba en español ante el navegador, que podía ofrecer traducirla.
- Felanix figuraba como empleo en Experiencia y como pasantía en Proyectos: fue un empleo.
- El README y la tarjeta del portfolio decían "seis CV", y son más.

### Quitado

- OfiJobs, que no pasó de la idea.

## [1.1.0] - 2026-12-23

### Agregado

- Variante del CV para búsquedas de Ruby on Rails, en los dos idiomas: `npm run cv -- rails` y `npm run cv -- rails en`. Sube Rails al resumen y al primer grupo de habilidades, y recorta los dos puestos actuales para entrar en dos páginas.
- GitLab y GitLab CI declarados donde se usan: en el stack de Grupo DELSUD y en Habilidades. El sitio ya decía que el despliegue de SGD sale de un GitLab self-hosted, pero el CV no los nombraba.

### Cambiado

- La experiencia de 2winGs y de Grupo DELSUD queda al día a noviembre de 2026. Las dos frases que ya eran falsas salieron: la plataforma no está en su primera etapa y la identidad de marca ya la definió el cliente. Entran el perfil del talento, la validación, la reputación con ranking, el espacio de empresa y el back office; y del lado de Grupo DELSUD, la auditoría cerrada, los cinco backends preparados para la entrega y el cambio de proveedor de archivos.
- El CV general vuelve a entrar en dos páginas: los dos puestos actuales tenían 12 y 13 bullets y lo empujaban a tres. Los bullets están consolidados, no recortados de contenido.
- En el CV en inglés, Habilidades decía "Microservicios" sin traducir.
- La tarjeta de 2winGs en Proyectos traía su propia copia de las dos frases falsas, que el CV no toca: la primera etapa y la marca sin definir. Entran el perfil, la validación, el ranking, el espacio de empresa, el back office y las dos auditorías cerradas.
- Las siete variantes que se piden a mano (`ai`, `security`, `nextjs`, `node-python`, `integrations`, `cloud-infra`, `backend-ia`) quedan al día con sus PDF regenerados: cinco repetían la primera etapa en su propio texto, tres clavaban cuántas personas trackean su jornada —un número que vence— y la de seguridad daba la auditoría por en curso cuando ya está cerrada. GitLab entró en todas. Las dieciséis salidas de `cv/` salen en dos páginas.
- Salen "15 personas" y "más de 200 contratos" del Sistema de Gestión de Desarrollos Del Sud: no tenían respaldo. Estaban en el CV general, en las diez variantes y en la tarjeta de Proyectos, en los dos idiomas.

## [1.0.0] - 2026-10-03

### Agregado

- Intro animada al arrancar, en el estilo de la pantalla de presentación de una consola de 8 bits: ciudad de noche con los créditos subiendo, paneo por una torre y pantalla de título. Dura nueve segundos, se saltea con el botón de la esquina y no aparece si el sistema pide menos movimiento. Queda un botón en la barra de arriba para volver a verla.
- Pantalla de selección de proyectos: celdas con el perfil al centro, cursor que se mueve con las flechas del teclado y cartel con el nombre abajo. Lleva a la tarjeta del proyecto, que sigue estando en la página. Las filas salen de la cantidad de proyectos, así uno nuevo no se pierde.
- Favicon propio, una V en pixel art. Se genera con `npm run favicon` desde el mismo dibujo que usa el sitio, sin dependencias.
- El CV se descarga desde el sitio: botón en la portada y link en Contacto. El archivo se genera con `npm run cv` a partir del mismo contenido que muestra la página, así el CV y el portfolio no pueden decir cosas distintas.
- El pie de Contacto suma GitHub, que antes no figuraba en ningún lado.
- SGD, el sistema de gestión interno de Grupo DELSUD, en la lista de repositorios donde participo como colaborador.
- Sitemap, robots y datos estructurados (schema.org/Person): los buscadores ahora leen la página como una persona con puesto y lugar, no como texto suelto.
- Verificación automática antes de publicar: el linter y el chequeo de tipos corren en cada push y en cada pull request, y el despliegue depende de que pasen.
- README con puesta en marcha, verificación, despliegue y las decisiones técnicas del proyecto.
- Medición automática con Lighthouse después de cada publicación, con presupuesto de carga y de peso.
- Sección de proyectos: qué es cada uno, qué hice y cómo está resuelto, más una lista de repositorios donde participé como colaborador.
- PWA y Vitest en la lista de habilidades.
- Versión en inglés del sitio en `/en`, con botón para cambiar de idioma que conserva la sección en la que estabas. Cada idioma descarga su CV.
- Tema claro, con botón para cambiarlo; sin elegir nada, sigue la preferencia del sistema.
- CV en tres variantes (completo, Front-end y Back-end) y en dos idiomas: `npm run cv:all` genera los seis.
- Cuadro de diálogo en la selección de proyectos, al estilo de Mega Man X: el resumen del proyecto se escribe letra por letra junto al retrato. Con el sistema pidiendo menos movimiento, aparece entero.
- Imagen para compartir el link en redes y mensajería, una por idioma, generada con `npm run og`. El nombre del archivo lleva un hash del contenido: LinkedIn reconocía la imagen en español por su contenido y seguía mostrando una copia de 160 px aunque cambiara de nombre.
- Tarjetas de 2winGs y CV Match, y 2winGs como experiencia en el CV.
- Carátula en cada proyecto: la primera pantalla del sistema (inicio o login), enmarcada como una ventana más. Están las ocho tarjetas y seis de los otros repositorios; se descargan recién al abrir cada tarjeta.
- "Escribime" y el mail de Contacto, además de abrir el correo, copian la dirección y avisan "Mail copiado": a quien usa el correo desde el navegador el enlace solo no le abría nada.

### Cambiado

- El sitio entero pasa al estilo de 8 bits: ventanas de borde duro, botones que se hunden al apretarlos, menú de contacto con cursor y líneas de barrido sobre toda la página. Antes era una intro linda pegada a un sitio que no tenía nada que ver.
- Tipografía nueva: Press Start 2P para títulos y controles, VT323 para el texto. Se van Bricolage Grotesque y DM Sans.
- El nombre visible del sitio es "Victor R. Curzio".
- Al tocar un ítem del menú, la página se desliza hasta la sección en vez de saltar.
- La tarjeta de Desarrollos Del Sud se corrigió contra los repos: son cinco y no siete, el Sistema de Gestión figura como terminado, el CRM usa TanStack Query y no Redux, y lo de GitLab es un despliegue automático, no integración continua. Se sacó la mención a paquetes compartidos, que no existen.
- Musik actualizado con todo lo que se le sumó: volumen parejo, letras, listas automáticas, integración con el sistema y aviso de novedades. Se corrigió el stack: es JavaScript, no TypeScript.
- Dial Sport y Bot de WhatsApp mencionan su sistema de novedades.
- Experiencia al día: Desarrollos Del Sud contado en pasado y con su entrega en agosto de 2026, y el SGD en presente. Felanix sin "(Pasantía)" y "Full-Stack" escrito igual en todos lados.
- Dashboard Financiero, Landing Grupo DELSUD y Job Alerts pasan de tarjeta a la lista de otros repositorios: arriba quedan ocho proyectos. "Este portfolio" pasa a llamarse "Portfolio".
- La empresa se escribe "Grupo DELSUD" en todos lados, y la tarjeta de Desarrollos Del Sud la nombra.
- Formación con los cursos en su propia tarjeta; habilidades reagrupadas (bases de datos con sus ORMs, infraestructura aparte) y más cortas. En el CV, idiomas y competencias son secciones propias.
- El inicio muestra un resumen de dos frases; el CV sigue con el completo.
- README reescrito contra el estado real del proyecto: qué tiene, requisitos (los scripts que generan archivos piden Node 22.6), archivos generados, cómo actualizar el contenido con sus traducciones y las decisiones técnicas al día.
- Los datos para buscadores suman el perfil de GitHub.
- La página declara su autor, que LinkedIn marcaba como faltante al inspeccionar el link.
- Los botones muestran un contorno marcado al recibir el foco con el teclado; el anillo por defecto casi no se veía en el tema oscuro.
- Datos al día contra el estado real de cada proyecto: la tarjeta del portfolio describía el sitio de antes del estilo de 8 bits; 2winGs ya tiene el panel y la API desplegados, no solo definidos; CV Match pasó de 282 a más de 300 tests y suma pruebas de punta a punta.
- La ayuda de la selección de proyectos dice "Tocá un proyecto" en pantallas táctiles, donde no hay flechas ni Enter.
- Las bajadas de cada sección entran en una línea en vez de cortarse dejando palabras sueltas, y el pie tiene menos espacio vacío abajo.

### Arreglado

- GitHub avisaba en cada publicación que las acciones del workflow estaban hechas para Node 20, que ya no tiene soporte. Se actualizaron a las versiones que corren en Node 24 (`checkout` y `setup-node` v7, `upload-pages-artifact` v5), y el build pasa de Node 20 a 22.
- Se quitó el script `npm run start`: con el sitio exportado como estático, `next start` no funciona.
- La configuración local de Claude Code (`.claude/`) ya no se versiona, y `AGENTS.md` quedó solo con las reglas del proyecto.
- En el tema claro, la selección de proyectos y el diálogo seguían negros, y bordes y sombras usaban el azul del tema oscuro.
- Contraste de texto: algunos grises, el acento y el ámbar del tema claro, y el gris de las ayudas del oscuro, quedaban por debajo de 4,5:1. Ahora todos lo superan sobre cualquier fondo.
- Con el mouse, el primer click en un proyecto no hacía nada (completaba el texto del diálogo); ahora entra directo. Seleccionar texto en el diálogo dejaba ver la parte todavía no escrita.
- La precarga de la página en inglés dejaba un 404 en la consola de cada visita en GitHub Pages.
- El README indicaba abrir `/portfolio` en desarrollo y servir `out/` en la raíz, donde el sitio carga sin estilos.
- En desarrollo, `localhost:3000` devolvía 404: el prefijo `/portfolio`, que existe solo porque GitHub Pages sirve el sitio en un subdirectorio, se aplicaba también en local. Ahora se agrega únicamente al compilar.

## [0.1.0] - 2026-08-06

### Agregado

- Sitio personal: presentación, experiencia, stack y contacto.
- Workflow de GitHub Actions para el deploy automático.
