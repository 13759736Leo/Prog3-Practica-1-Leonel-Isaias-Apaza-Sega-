function ejecutarCallback(cb) {
  setTimeout(cb, 2000);
}

ejecutarCallback(() => console.log("Callback ejecutado"));
