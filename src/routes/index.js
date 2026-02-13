const express = require('express');
const router = express.Router();

const landingController = require('../controllers/landingController')

module.exports = function() {
    router.get('/api/landing', landingController.landing);
    router.post('/api/landing', landingController.registrarLanding);
    

    router.get('/crear-cuenta', (req,res) =>{
        res.send('Crear Cuenta')
    });


    return router;
}