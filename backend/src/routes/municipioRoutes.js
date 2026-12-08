const express = require('express');
const router = express.Router();
const municipioController = require('../controllers/municipioController');

router.get('/', municipioController.obtenerTodos);
router.get('/estado/:id_estado', municipioController.obtenerPorEstado);
router.post('/', municipioController.crear);
router.put('/:id', municipioController.actualizar);
router.delete('/:id', municipioController.eliminar);

module.exports = router;