// Seleccionar elementos
const inputSalario = document.querySelector("#salarioBruto");
const boton = document.querySelector("#btnCalcular");
const resultado = document.querySelector("#resultado");
const montoNeto = document.querySelector("#montoNeto");
const porcentaje = document.querySelector("#porcentaje");

// Evento click
boton.addEventListener("click", () => {
  const salario = parseFloat(inputSalario.value);

  if (isNaN(salario) || salario <= 0) {
    alert("Introduce un salario válido");
    return;
  }

  let retencion;

  // Lógica de impuestos
  if (salario > 30000) {
    retencion = 20;
  } else {
    retencion = 15;
  }

  // Cálculos
  const salarioNetoAnual = salario * (1 - retencion / 100);
  const salarioNetoMensual = salarioNetoAnual / 12;

  // Mostrar resultados
  montoNeto.textContent = salarioNetoMensual.toFixed(2);
  porcentaje.textContent = retencion;

  resultado.classList.remove("hidden");

  // Cambiar color según el monto
  if (salarioNetoMensual > 2000) {
    montoNeto.classList.add("alto");
    montoNeto.classList.remove("bajo");
  } else {
    montoNeto.classList.add("bajo");
    montoNeto.classList.remove("alto");
  }
});