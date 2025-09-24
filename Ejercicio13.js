// Promesas anidadas
promesaExito()
  .then(() => promesaExito())
  .then(() => promesaExito());

// Con async/await
async function ejecutar() {
  await promesaExito();
  await promesaExito();
  await promesaExito();
}

ejecutar();
