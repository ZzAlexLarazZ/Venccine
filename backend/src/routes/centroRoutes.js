const express = require('express');
const router = express.Router();
const centroController = require('../controllers/centroController');

router.get('/', centroController.obtenerTodos);
router.get('/:id', centroController.obtenerPorId);
router.post('/', centroController.crear);
router.put('/:id', centroController.actualizar);
router.delete('/:id', centroController.eliminar);

module.exports = router;