const express = require('express');
const router = express.Router();
const dosisController = require('../controllers/dosisController');

router.get('/', dosisController.obtenerTodas);
router.get('/persona/:id_persona', dosisController.obtenerPorPersona);
router.post('/', dosisController.crear);
router.put('/:id', dosisController.actualizar);
router.delete('/:id', dosisController.eliminar);

module.exports = router;