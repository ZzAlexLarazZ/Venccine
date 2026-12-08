const express = require('express');
const router = express.Router();
const parroquiaController = require('../controllers/parroquiaController');

router.get('/', parroquiaController.obtenerTodas);
router.get('/municipio/:id_municipio', parroquiaController.obtenerPorMunicipio);
router.post('/', parroquiaController.crear);
router.put('/:id', parroquiaController.actualizar);
router.delete('/:id', parroquiaController.eliminar);

module.exports = router;