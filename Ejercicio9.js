function promesaExito() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Éxito!"), 3000);
  });
}

promesaExito().then(msg => console.log(msg));
