const express = require('express');
const router = express.Router();
const subregionController = require('../controllers/subregionController');

router.get('/', subregionController.obtenerTodas);
router.post('/', subregionController.crear);
router.put('/:id', subregionController.actualizar);
router.delete('/:id', subregionController.eliminar);

module.exports = router;