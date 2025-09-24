function callbackAPromesa(fn) {
  return new Promise((resolve, reject) => {
    fn((err, res) => {
      if (err) reject(err);
      else resolve(res);
    });
  });
}

// Ejemplo
function miCallback(cb) {
  setTimeout(() => cb(null, "Hecho con callback"), 1000);
}

callbackAPromesa(miCallback).then(console.log);
