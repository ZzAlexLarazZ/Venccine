const express = require('express');
const router = express.Router();
const certSaludController = require('../controllers/certSaludController');

router.get('/', certSaludController.obtenerTodos);
router.get('/:codigo', certSaludController.obtenerPorCodigo);
router.post('/', certSaludController.crear);
router.put('/:id', certSaludController.actualizar);
router.delete('/:id', certSaludController.eliminar);

module.exports = router;