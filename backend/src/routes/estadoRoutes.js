const express = require('express');
const router = express.Router();
const estadoController = require('../controllers/estadoController');

router.get('/', estadoController.obtenerTodos);
router.get('/:id', estadoController.obtenerPorId);
router.post('/', estadoController.crear);
router.put('/:id', estadoController.actualizar);
router.delete('/:id', estadoController.eliminar);

module.exports = router;