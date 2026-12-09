const express = require('express');
const router = express.Router();
const solicitudController = require('../controllers/solicitudController');

router.get('/', solicitudController.obtenerTodas);
router.post('/', solicitudController.crear);
router.put('/:id', solicitudController.actualizar);
router.delete('/:id', solicitudController.eliminar);

module.exports = router;