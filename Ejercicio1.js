function contarVocales(texto) {
  const obj = { a: 0, e: 0, i: 0, o: 0, u: 0 };
  for (let letra of texto.toLowerCase()) {
    if (obj.hasOwnProperty(letra)) {
      obj[letra]++;
    }
  }
  return obj;
}

console.log(contarVocales("euforia")); 
// { a: 1, e: 1, i: 1, o: 1, u: 1 }
