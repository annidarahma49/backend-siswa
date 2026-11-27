const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/siswaController');

router.get('/', ctrl.getAll);
router.get('/:kode_siswa', ctrl.getById);
router.post('/', ctrl.create);
router.put('/:kode_siswa', ctrl.update);
router.delete('/:kode_siswa', ctrl.delete);

module.exports = router;