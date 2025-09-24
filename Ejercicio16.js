// Con promesas
promesaExito().then(console.log);
// Con async/await
async function ejecutarAsync() {
  const res = await promesaExito();
  console.log(res);
}

ejecutarAsync();
