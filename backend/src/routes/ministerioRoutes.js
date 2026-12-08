const express = require('express');
const router = express.Router();
const ministerioController = require('../controllers/ministerioController');

router.get('/', ministerioController.obtenerTodos);
router.post('/', ministerioController.crear);
router.put('/:id', ministerioController.actualizar);
router.delete('/:id', ministerioController.eliminar);

module.exports = router;