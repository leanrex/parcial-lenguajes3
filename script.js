document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("btnEnviar").addEventListener("click", procesarFormulario);
    document.getElementById("btnPreguntas").addEventListener("click", lanzarPreguntasProgresivas);
});

function validarNombre() {
    const nombreInput = document.getElementById("nombre").value.trim();
    const errorDiv = document.getElementById("errorNombre");
    const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

    if (nombreInput.length < 3) {
        errorDiv.innerHTML = "El nombre debe tener al menos 3 caracteres.";
        return false;
    }
    if (!regexLetras.test(nombreInput)) {
        errorDiv.innerHTML = "El nombre solo debe contener letras.";
        return false;
    }
    
    errorDiv.innerHTML = ""; 
    return true;
}

function validarDni() {
    const dniInput = document.getElementById("dni").value.trim();
    const errorDiv = document.getElementById("errorDni");
    
    if (dniInput.length !== 8 || isNaN(dniInput)) {
        errorDiv.innerHTML = "El DNI debe contener exactamente 8 números.";
        return false;
    }

    errorDiv.innerHTML = ""; 
    return true;
}

function validarFechaNacimiento() {
    const fechaInput = document.getElementById("fechaNacimiento").value;
    const errorDiv = document.getElementById("errorFecha");

    if (!fechaInput) {
        errorDiv.innerHTML = "Por favor, seleccione su fecha de nacimiento.";
        return false;
    }
    
    const fechaNac = new Date(fechaInput);
    const hoy = new Date();
    
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mes = hoy.getMonth() - fechaNac.getMonth();
    
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
        edad--;
    }

    
    if (edad < 18) {
        errorDiv.innerHTML = "Debe ser mayor de 18 años para inscribirse.";
        return false;
    }

    errorDiv.innerHTML = ""; 
    return true;
}

function procesarFormulario() {
    const  = validarNombre();
    const esDniValido = validarDni();
    const esFechaValida = validarFechaNacimiento();
    
    const mensajeExito = document.getElementById("mensajeExito");
    
    if (esNombreValido && esDniValido && esFechaValida) {
        mensajeExito.innerHTML = "¡Inscripción realizada con éxito!";
    } else {
        mensajeExito.innerHTML = ""; 
    }
}

function lanzarPreguntasProgresivas() {
    const resultadoDiv = document.getElementById("resultadoPreguntas");
    resultadoDiv.innerHTML = "";
    const preguntas = [
        "¿Cuál es tu nacionalidad?",
        "¿Cuál es tu nivel de conocimiento en programación? (Básico / Intermedio / Avanzado)",
        "¿Por qué elegiste esta carrera?"
    ];
    
    const respuestas = [];
    
    for (let i = 0; i < preguntas.length; i++) {
        let respuesta = prompt(preguntas[i]);
        
        if (respuesta === null || respuesta.trim() === "") {
            respuestas.push(`Pregunta ${i + 1}: No respondió`);
        } else {
            respuestas.push(`Pregunta ${i + 1}: ${respuesta.trim()}`);
        }
    }
    resultadoDiv.style.display = "block";
    respuestas.forEach(res => {
        const parrafo = document.createElement("p");
        parrafo.textContent = res;
        resultadoDiv.appendChild(parrafo);
    });
}