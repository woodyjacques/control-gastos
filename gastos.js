const presupuesto = 2000;
const gastos = [];

function agregarGasto(descripcion, monto, categoria) {
  gastos.push({
    descripcion: descripcion,
    monto: monto,
    categoria: categoria
  });
}

function calcularTotal() {
  let suma = 0;
  for (const gasto of gastos) {
    suma = suma + gasto.monto;
  }
  return suma;
}

agregarGasto("Comida", 900, "Alimentación");
agregarGasto("Transporte", 450, "Transporte");
agregarGasto("Internet", 800, "Servicios");
const total = calcularTotal();

if (total > presupuesto) {
  console.log("Te pasaste por", total - presupuesto);
} else {
  console.log("Te quedan", presupuesto - total);
}

for (const gasto of gastos) {
  console.log(gasto.descripcion, gasto.monto, "→", gasto.categoria);
}