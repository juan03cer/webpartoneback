const express = require('express');
const router = require('./src/routes');
const routes = require('./src/routes');

require('dotenv').config({path:'variables.env'})

const app = express();

// habilitar body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// habilitar cors
const cors = require('cors');

app.use(
  cors({
    origin: ['aqui va direccion de el front', 'http://localhost:3000'], //todas las urlss de aqui pueden hacer peticiones
    credentials: true
  })
);


// db
const db = require('./src/database/connection');
require('./src/models/Landing');
db.sync().then(() => console.log('DB conectada')).catch((error) => console.log(error))


//Routing
app.use('/', routes())

app.listen(process.env.PORT, () => {
  console.log('servidor corriendo');
})