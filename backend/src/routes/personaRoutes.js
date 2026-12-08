const express = require('express');
const router = express.Router();
const personaController = require('../controllers/personaController');

router.get('/', personaController.obtenerTodas);
router.get('/:cedula', personaController.obtenerPorCedula);
router.post('/', personaController.crear);
router.put('/:id', personaController.actualizar);
router.delete('/:id', personaController.eliminar);

module.exports = router;