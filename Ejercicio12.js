// Anidamiento de callbacks (difícil de leer)
setTimeout(() => {
  console.log("Paso 1");
  setTimeout(() => {
    console.log("Paso 2");
    setTimeout(() => {
      console.log("Paso 3");
    }, 1000);
  }, 1000);
}, 1000);

// Con async/await
async function proceso() {
  await new Promise(res => setTimeout(res, 1000));
  console.log("Paso 1");
  await new Promise(res => setTimeout(res, 1000));
  console.log("Paso 2");
  await new Promise(res => setTimeout(res, 1000));
  console.log("Paso 3");
}

proceso();
