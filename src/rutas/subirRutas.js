const express = require('express');
const multer = require('multer');
const { subirArchivo } = require('../controladores/archivoControlador');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'cargas/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

const upload = multer({ storage });

router.post('/upload', upload.single('file'), subirArchivo);

module.exports = router;
