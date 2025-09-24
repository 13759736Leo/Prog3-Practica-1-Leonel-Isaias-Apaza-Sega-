function promesaACallback(promise, cb) {
  promise.then(res => cb(null, res)).catch(err => cb(err));
}

promesaACallback(promesaExito(), (err, res) => {
  if (err) console.error(err);
  else console.log(res);
});
