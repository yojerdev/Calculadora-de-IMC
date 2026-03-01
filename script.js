// Estos pueden quedarse fuera porque son referencias al elemento, no su valor
let resultado = document.getElementById("imc-resultado");
let categoria = document.getElementById("categoria");

function calcularIMC() {
    // 1. Obtenemos los valores JUSTO AHORA que se llamó a la función
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    // Validar que los campos no estén vacíos o sean cero
    if (!peso || !altura) {
        alert("Por favor, ingresa valores válidos");
        return;
    }

    // 2. Calculamos el IMC con los valores actuales
    let imc = peso / (altura * altura);
    let imcFormateado = imc.toFixed(2);

    // 3. Lógica de categorías
    if (imc < 18.5) {
        resultado.textContent = "Tu IMC es: " + imcFormateado;
        categoria.textContent = "Categoría: Bajo peso";
        categoria.style.color = "skyblue";
    } 
    else if (imc >= 18.5 && imc < 25) {
        resultado.textContent = "Tu IMC es: " + imcFormateado;
        categoria.textContent = "Categoría: Peso saludable";
        categoria.style.color = "green";
    } 
    else if (imc >= 25 && imc < 30) {
        resultado.textContent = "Tu IMC es: " + imcFormateado;
        categoria.textContent = "Categoría: Sobrepeso";
        categoria.style.color = "orange";
    } 
    else if (imc >= 30) {
        resultado.textContent = "Tu IMC es: " + imcFormateado;
        categoria.textContent = "Categoría: Obesidad";
        categoria.style.color = "red";
    }
}

function limpiar() {
    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";
    resultado.textContent = "";
    categoria.textContent = "";
}