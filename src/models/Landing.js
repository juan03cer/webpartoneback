const Sequelize = require('sequelize');
const db = require('../database/connection');
const bcrypt = require("bcrypt");

const Landing = db.define('landing',{
    id:{
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    nombre: Sequelize.STRING(65),
  
    email:{
    type:Sequelize.STRING(35),
    allowNull:false, //email obligatorio
    validate:{
      isEmail:{ msg: 'Agrega un correo valido'}
    }
    },
    
    descripcion : Sequelize.STRING,
});

module.exports = Landing;