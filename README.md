Decision Pilot IA
Decision Pilot IA es una aplicación web educativa diseñada para enseñar a estudiantes y profesionales a estructurar prompts avanzados y efectivos, facilitando la toma de decisiones complejas mediante el uso de Inteligencia Artificial.

🎯 Objetivo
Proporcionar una herramienta interactiva, visual y sin fricciones que guíe a los usuarios en la creación de instrucciones estructuradas. La aplicación funciona como un "simulador", asegurando que el LLM (como Gemini, ChatGPT o Claude) reciba el contexto, las restricciones y los datos necesarios para emitir recomendaciones lógicas y libres de sesgos.

💡 ¿Qué problema resuelve?
Al interactuar con modelos de lenguaje, los usuarios suelen redactar prompts ambiguos o carentes de contexto, lo que genera respuestas genéricas o inaplicables en entornos profesionales. Decision Pilot IA soluciona esto imponiendo un marco de trabajo riguroso que obliga al usuario a definir el contexto, la decisión exacta, los datos disponibles y las restricciones antes de interactuar con la IA.

📂 Casos de Uso Incluidos
La aplicación cuenta con 4 escenarios empresariales precargados para practicar:

Admisión y becas universitarias: Gestión de recursos limitados con criterios de equidad y excelencia.

Tickets internos de soporte TI: Resolución de cuellos de botella operativos mediante automatización vs. contratación.

Devoluciones y fraude en e-commerce: Equilibrio entre la experiencia del cliente y la prevención de pérdidas financieras.

Asistente interno de documentación corporativa: Implementación de IA interna para la gestión del conocimiento salvaguardando la confidencialidad.

🏗️ Estructura de Archivos
El proyecto sigue una arquitectura estática (Frontend puro) ideal para entornos académicos:

index.html: Esqueleto semántico de la aplicación y la interfaz de usuario.

style.css: Hoja de estilos con diseño minimalista, responsivo y sin frameworks externos.

app.js: Lógica principal del DOM, validación de formularios y manejo del portapapeles.

prompts.js: Motor generador que contiene el prompt maestro y la función ensambladora.

data/ejemplos.json: Base de datos simulada con la información precargada de los 4 casos.

README.md: Documentación del repositorio.

🚀 Instrucciones de Uso
Abre el archivo index.html en cualquier navegador web moderno.

Utiliza el menú desplegable para seleccionar uno de los 4 casos de estudio.

Observa cómo se autocompletan los campos y edítalos si deseas experimentar con diferentes variables.

Haz clic en el botón "Generar Prompt Final".

Revisa el texto generado en la caja de resultados, cópialo al portapapeles y pégalo en tu IA de preferencia para ver la respuesta estructurada.

🌐 Cómo desplegar en GitHub Pages
Al ser una aplicación web estática, su despliegue es nativo, gratuito y rápido:

Sube todos los archivos a un repositorio público en tu cuenta de GitHub.

Ve a la pestaña Settings (Configuración) del repositorio.

En el menú lateral izquierdo, haz clic en Pages.

En la sección Build and deployment, bajo Source, selecciona Deploy from a branch.

En el selector de ramas (Branch), elige main (o master) y la carpeta / (root). Haz clic en Save.

Espera un par de minutos y recarga la página; GitHub te proporcionará una URL pública (ej. https://tu-usuario.github.io/decision-pilot-ia/) donde la app estará activa.

⚠️ Limitaciones del Proyecto
Sin conexión directa a APIs: Por motivos de seguridad y control de costes, la aplicación no envía el prompt a ninguna IA automáticamente. Su función es estrictamente ensamblar la instrucción para que el usuario la ejecute manualmente.

Persistencia de datos: Al ser estática, la aplicación no guarda el historial de prompts generados una vez que se recarga la página.

Datos simulados: La información en ejemplos.json tiene fines puramente académicos y no representa datos reales de ninguna empresa.

👥 Equipo y Autores
Diego Gomez