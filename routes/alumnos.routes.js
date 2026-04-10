const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/alumnos.controller');

// --- RUTAS DE ALUMNOS (Funcionan como antes) ---
router.post('/alumnos', ctrl.crear);
router.get('/alumnos', ctrl.listar);
router.get('/alumnos/:id', ctrl.obtener);
router.put('/alumnos/:id', ctrl.actualizar);
router.delete('/alumnos/:id', ctrl.eliminar);

router.post('/alumnos/:id/calificaciones', ctrl.agregarCalificacion);
router.get('/alumnos/:id/calificaciones', ctrl.calificaciones);

router.delete('/alumnos/:alumnoId/calificaciones/:id', ctrl.eliminarCalificacion);
router.put('/alumnos/:alumnoId/calificaciones/:id', ctrl.actualizarCalificacion);

router.get('/alumnos/:id/promedio', ctrl.promedio);
router.get('/alumnos/:id/historial', ctrl.historial);

module.exports = router;