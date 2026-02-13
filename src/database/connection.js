const Sequelize =require('sequelize');

module.exports = new Sequelize('webpartone','postgres','2004',{
  host:'127.0.0.1',
  port: '5432',
  dialect:'postgres',
  pool:{
    max:5,
    min:0,
    acquire:30000,
    idle:10000
  },
  // define:{
  //   timestamps : false    sirve para quitar el create y update que hace por default pg
  // },


  // logging:false sirve para quitar los mensajes de db en terminal
})