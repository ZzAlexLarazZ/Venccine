const express = require('express');
const router = express.Router();
const examenController = require('../controllers/examenController');

router.get('/', examenController.obtenerTodos);
router.get('/:id', examenController.obtenerPorId);
router.post('/', examenController.crear);
router.put('/:id', examenController.actualizar);
router.delete('/:id', examenController.eliminar);

module.exports = router;