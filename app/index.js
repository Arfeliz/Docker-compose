const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

// Conexión a MongoDB usando el nombre del servicio de Docker
const mongoURI = process.env.MONGO_URI || 'mongodb://db:27017/registro_db';

mongoose.connect(mongoURI)
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error('Error de conexión:', err));

const UserSchema = new mongoose.Schema({
  nombre: String,
  apellido: String,
  cedula: String
});

const User = mongoose.model('User', UserSchema);

app.post('/api/usuarios', async (req, res) => {
  try {
    const nuevoUsuario = new User(req.body);
    await nuevoUsuario.save();
    res.status(201).send(nuevoUsuario);
  } catch (error) {
    res.status(400).send(error);
  }
});

app.get('/api/usuarios', async (req, res) => {
  const usuarios = await User.find();
  res.send(usuarios);
});

app.get('/', async (req, res) => {
  res.send('API de Registro de Usuarios');
});

app.listen(3000, () => console.log('API escuchando en puerto 3000'));