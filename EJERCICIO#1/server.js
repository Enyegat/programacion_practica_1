const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

let animalGuardado = '';

// vista formulario
app.get('/form', (req, res) => {
  res.render('form');
});

// recibir el animal con validación
app.post('/form', (req, res) => {
  const animal = req.body.animal.trim();

  // validacion: solo letras y espacios
  const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;

  if (!soloLetras.test(animal)) {
    return res.send("Error: Solo puedes escribir letras. <a href='/form'>Volver</a>");
  }

  animalGuardado = animal;
  res.redirect('/display');
});

// mostrar animal guardado
app.get('/display', (req, res) => {
  res.render('display', { animal: animalGuardado });
});

// inicio
app.get('/', (req, res) => res.redirect('/form'));

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
