const Sequelize = require('sequelize');
const db = require('../database/connection');
const bcrypt = require("bcrypt");

const User = db.define('user',{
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
    },
    unique:{
      args: true,
      msg: 'Usuario ya registrado'
    }
    },
    
    password:{
      type:Sequelize.STRING(60),
      allowNull:false,
      validate:{
        noEmpty:{
          msg:'La contraseña no puede ir vacia'
        }
      }
    },
    
    activo:{
      type:Sequelize.INTEGER,
      defaultValue:0
    },

    tokenPassword : Sequelize.STRING,
    expiraToken : Sequelize.DATE



},{
  hooks:{
    beforeCreate(user) {
      usuario.password = bcrypt.hashSync(user.password, bcrypt,genSaltSync(14),
      null);
    }
  }
});

//Metodo para comparar loos passwords
User.prototype.validarPassword = function(password) {
  return bcrypt.compareSync(password, this. password);
}

module.exports = User;