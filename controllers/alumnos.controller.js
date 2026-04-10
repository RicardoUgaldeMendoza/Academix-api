const service = require('../services/alumnos.service');

exports.crear = async (req, res) => {
  try {
    const alumno = await service.crearAlumno(req.body);
    res.status(201).json({ success: true, data: alumno });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.message });
  }
};

exports.listar = async (req, res) => {
  try {
    const alumnos = await service.obtenerAlumnos();
    res.json({ success: true, data: alumnos });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.message });
  }
};

exports.obtener = async (req, res) => {
  try {
    const alumno = await service.obtenerAlumno(req.params.id);
    if (!alumno) return res.status(404).json({ success: false, error: "Alumno no encontrado" });
    res.json({ success: true, data: alumno });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    await service.actualizarAlumno(req.params.id, req.body);
    res.json({ success: true, message: "Actualizado" });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    await service.eliminarAlumno(req.params.id);
    res.json({ success: true, message: "Eliminado" });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.message });
  }
};

exports.agregarCalificacion = async (req, res) => {
  try {
    await service.agregarCalificacion(req.params.id, req.body);
    res.status(201).json({ success: true, message: "Calificación agregada" });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.message });
  }
};

exports.calificaciones = async (req, res) => {
  try {
    const data = await service.obtenerCalificaciones(req.params.id);
    res.json({ success: true, data });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.message });
  }
};

exports.promedio = async (req, res) => {
  try {
    const data = await service.obtenerPromedio(req.params.id);
    res.json({ success: true, data });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.message });
  }
};

exports.historial = async (req, res) => {
  try {
    const data = await service.obtenerHistorial(req.params.id);
    res.json({ success: true, data });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.message });
  }
};

exports.eliminarCalificacion = async (req, res) => {
  try {
    await service.borrarNota(req.params.id);
    res.json({ success: true, message: "Calificación eliminada" });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.message });
  }
};

exports.actualizarCalificacion = async (req, res) => {
  try {
    await service.editarNota(req.params.id, req.body);
    res.json({ success: true, message: "Calificación actualizada" });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.message });
  }
};