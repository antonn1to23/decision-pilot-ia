/**
 * prompts.js - Base de datos de plantillas y motor de generación de prompts
 */

// 1. Base de datos estática unificada (Reemplaza al ejemplos.json)
const plantillasCasos = {
    "1": {
        contexto: "Comité de evaluación final para la beca STEM de la Universidad Tecnológica. El presupuesto se ha reducido este año.",
        decision: "Seleccionar a 1 estudiante de 3 finalistas para otorgar la única beca del 100% disponible, o dividirla en dos del 50%.",
        datos: "Expedientes académicos, nivel de renta familiar, cartas de recomendación y resultados de entrevistas de los candidatos.",
        restricciones: "El presupuesto máximo es de 12.000€. Se debe cumplir con el objetivo institucional de fomento de diversidad.",
        metricas: "1 beca disponible, 3 finalistas técnicos, 500+ solicitudes descartadas.",
        riesgos: "Sesgos inconscientes en la evaluación que puedan provocar una decisión injusta o polémica."
    },
    "2": {
        contexto: "El equipo de Helpdesk está desbordado por tareas repetitivas, afectando a la productividad de otros departamentos críticos.",
        decision: "Implementar un portal de auto-servicio con IA para accesos o contratar más personal externo de nivel 1.",
        datos: "Tiempos medios de resolución, categorización de incidencias, salarios del personal TI, coste de licencias SaaS.",
        restricciones: "Presupuesto máximo anual de 15.000€ y prohibición de realizar contrataciones indefinidas.",
        metricas: "2.000 tickets mensuales, 45% corresponden a reseteo de contraseñas, SLA actual incumplido en un 30%.",
        riesgos: "Brecha de seguridad si la automatización del reseteo de contraseñas no verifica correctamente la identidad."
    },
    "3": {
        contexto: "Aumento alarmante de devoluciones de cajas vacías o productos manipulados en el último trimestre en la tienda online.",
        decision: "Endurecer la política de devoluciones general o implementar inspecciones manuales estrictas solo para perfiles de alto riesgo.",
        datos: "Historial de compras por usuario, peso de los paquetes enviados vs. recibidos en logística, tasa de contracargos.",
        restricciones: "Obligación legal de aceptar devoluciones en 14 días. El reembolso no debe demorar más de 7 días.",
        metricas: "5.000 devoluciones mensuales, aumento del 15% en mermas, coste de inspección de 5€ por paquete.",
        riesgos: "Bloquear o penalizar injustamente a clientes legítimos, provocando una crisis de reputación en redes sociales."
    },
    "4": {
        contexto: "Los empleados pierden horas buscando normativas y políticas dispersas en una intranet obsoleta.",
        decision: "Desarrollar un chatbot LLM interno entrenado con datos de la empresa o centralizar los documentos en un sistema de gestión documental tradicional.",
        datos: "Encuestas de satisfacción interna, horas estimadas perdidas por empleado, presupuestos de proveedores cloud.",
        restricciones: "Los documentos contienen datos confidenciales y no pueden procesarse utilizando APIs públicas o modelos abiertos.",
        metricas: "2.500 empleados, 10.000 documentos indexados, ahorro esperado de 3 horas por empleado al mes.",
        riesgos: "Alucinaciones de la IA que resulten en asesoramiento interno incorrecto sobre normativas legales o beneficios."
    }
};

// 2. Prompt Maestro
const PROMPT_MAESTRO = `
Actúa como un Consultor Experto en Diseño de Sistemas de Información y Toma de Decisiones Estratégicas.
He recopilado los detalles de un escenario complejo de negocio. Tu objetivo es analizar esta información y proporcionar una recomendación altamente estructurada, lógica y accionable, libre de sesgos cognitivos.

DEBES formatear tu respuesta estrictamente utilizando la siguiente estructura Markdown, sin omitir ningún punto:

### 1. Resumen del Problema
(Sintetiza la situación en un párrafo claro y directo).

### 2. Decisión Real a Tomar
(Reformula la decisión de manera objetiva. ¿Cuál es el verdadero trade-off aquí?).

### 3. Datos Faltantes Críticos
(Enumera en viñetas qué información vital no se ha proporcionado y sería necesaria para una decisión perfecta).

### 4. Tres Alternativas Viables
(Propón 3 caminos de acción. Al menos uno conservador, otro tecnológico, y otro disruptivo).

### 5. Comparación de Alternativas (Trade-offs)
(Compara las alternativas en función del contexto y las restricciones dadas, destacando pros y contras).

### 6. Recomendación Razonada
(Indica claramente cuál alternativa eliges y por qué es la mejor opción dadas las restricciones).

### 7. Gobernanza (Automatización vs. Control Humano)
(Define qué parte de este proceso debe ser automatizado por IA y qué parte debe quedar bajo revisión humana).

### 8. KPIs (Indicadores Clave de Rendimiento)
(Propón 3 métricas exactas para medir el éxito de la decisión).

### 9. Veredicto Final
(Concluye ÚNICAMENTE con: **GO**, **NO-GO**, o **GO CON CONDICIONES**).
`;

// 3. Función Ensambladora Actualizada
function ensamblarPrompt(caso, contexto, decision, datos, restricciones, metricas, riesgos) {
    return `${PROMPT_MAESTRO.trim()}

---
A CONTINUACIÓN, LOS DATOS DEL CASO:
---

**CASO DE USO:** ${caso}
**CONTEXTO:** ${contexto}
**DECISIÓN A TOMAR:** ${decision}
**DATOS DISPONIBLES:** ${datos}
**RESTRICCIONES Y CRITERIOS:** ${restricciones}
**MÉTRICAS / VOLUMEN:** ${metricas}
**RIESGO PRINCIPAL:** ${riesgos}

---
Inicia tu análisis experto ahora.`;
}