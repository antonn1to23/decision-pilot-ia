/**
 * app.js - Lógica principal conectada al DOM
 */

const ui = {
    selector: document.getElementById('caso-selector'),
    contexto: document.getElementById('contexto'),
    decision: document.getElementById('decision'),
    datos: document.getElementById('datos'),
    restricciones: document.getElementById('restricciones'),
    metricas: document.getElementById('metricas'),
    riesgos: document.getElementById('riesgos'),
    btnGenerar: document.getElementById('btn-generar'),
    btnLimpiar: document.getElementById('btn-limpiar'),
    btnCopiar: document.getElementById('btn-copiar'),
    resultado: document.getElementById('prompt-resultado')
};

function cargarDatosPredefinidos() {
    const idCaso = ui.selector.value;
    
    if (idCaso && typeof plantillasCasos !== 'undefined' && plantillasCasos[idCaso]) {
        const plantilla = plantillasCasos[idCaso];
        ui.contexto.value = plantilla.contexto || '';
        ui.decision.value = plantilla.decision || '';
        ui.datos.value = plantilla.datos || '';
        ui.restricciones.value = plantilla.restricciones || '';
        ui.metricas.value = plantilla.metricas || '';
        ui.riesgos.value = plantilla.riesgos || '';
    }
    ui.resultado.value = '';
}

function limpiarCampos() {
    ui.selector.value = "";
    ui.contexto.value = '';
    ui.decision.value = '';
    ui.datos.value = '';
    ui.restricciones.value = '';
    ui.metricas.value = '';
    ui.riesgos.value = '';
    ui.resultado.value = '';
}

function procesarPrompt() {
    const contextoVal = ui.contexto.value.trim();
    const decisionVal = ui.decision.value.trim();
    const datosVal = ui.datos.value.trim();
    const restriccionesVal = ui.restricciones.value.trim();
    const metricasVal = ui.metricas.value.trim();
    const riesgosVal = ui.riesgos.value.trim();

    if (!contextoVal || !decisionVal) {
        alert('Por favor, completa al menos los campos de "Contexto" y "Decisión".');
        return;
    }

    let nombreCaso = "Caso personalizado";
    if (ui.selector.value) {
        nombreCaso = ui.selector.options[ui.selector.selectedIndex].text;
    }

    if (typeof ensamblarPrompt === 'function') {
        const promptFinal = ensamblarPrompt(nombreCaso, contextoVal, decisionVal, datosVal, restriccionesVal, metricasVal, riesgosVal);
        ui.resultado.value = promptFinal;
    } else {
        alert('Error: No se encontró la función de estructuración de prompts.');
    }
}

function copiarAlPortapapeles() {
    const textoACopiar = ui.resultado.value;
    if (!textoACopiar) {
        alert('Genera un prompt primero antes de copiar.');
        return;
    }

    navigator.clipboard.writeText(textoACopiar).then(() => {
        const textoOriginal = ui.btnCopiar.textContent;
        ui.btnCopiar.textContent = '¡Copiado con éxito!';
        setTimeout(() => { ui.btnCopiar.textContent = textoOriginal; }, 2000);
    }).catch(err => {
        alert('Error al copiar. Selecciona el texto manualmente.');
    });
}

// Eventos
ui.selector.addEventListener('change', cargarDatosPredefinidos);
ui.btnGenerar.addEventListener('click', procesarPrompt);
ui.btnLimpiar.addEventListener('click', limpiarCampos);
ui.btnCopiar.addEventListener('click', copiarAlPortapapeles);