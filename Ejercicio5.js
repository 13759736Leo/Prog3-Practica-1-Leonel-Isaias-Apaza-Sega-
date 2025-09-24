function esPalindromo(cad) {
  let invertida = cad.split("").reverse().join("");
  return cad === invertida;
}

console.log(esPalindromo("oruro")); // true
console.log(esPalindromo("hola"));  // false
