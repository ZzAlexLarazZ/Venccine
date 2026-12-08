const express = require('express');
const router = express.Router();
const vacunaController = require('../controllers/vacunaController');

router.get('/', vacunaController.obtenerTodas);
router.get('/:id', vacunaController.obtenerPorId);
router.post('/', vacunaController.crear);
router.put('/:id', vacunaController.actualizar);
router.delete('/:id', vacunaController.eliminar);

module.exports = router;