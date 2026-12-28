const presupuesto = 2000;
const gastos = [];

function agregarGasto(descripcion, monto) {
  gastos.push({
    descripcion: descripcion,
    monto: monto
  });
}

function calcularTotal() {
  let suma = 0;
  for (const gasto of gastos) {
    suma = suma + gasto.monto;
  }
  return suma;
}

agregarGasto("Comida", 900);
agregarGasto("Transporte", 450);
agregarGasto("Internet", 800);
const total = calcularTotal();
if (total > presupuesto) {
  console.log("Te pasaste por", total - presupuesto);
} else {
  console.log("Te quedan", presupuesto - total);
}