const db = require('../models/db');

exports.crearAlumno = (body) => {
  return new Promise((resolve, reject) => {
    const { nombre, correo, edad } = body;

    if (!nombre || !correo || edad === undefined)
      return reject({ message: 'Faltan campos obligatorios', status: 400 });

    if (edad <= 0)
      return reject({ message: 'La edad debe ser un número positivo', status: 400 });

    db.query(
      'INSERT INTO alumnos (nombre, correo, edad) VALUES (?, ?, ?)',
      [nombre, correo, edad],
      (err, result) => {
        if (err) {
          if (err.code === 'ER_DUP_ENTRY')
            return reject({ message: 'El correo ya está registrado', status: 400 });
          return reject({ message: err.message, status: 500 });
        }
        resolve({ id: result.insertId, nombre, correo, edad });
      }
    );
  });
};

exports.obtenerAlumnos = () => {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM alumnos', (err, results) => {
      if (err) return reject({ message: err.message, status: 500 });
      resolve(results);
    });
  });
};

exports.obtenerAlumno = (id) => {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM alumnos WHERE id = ?', [id], (err, results) => {
      if (err) return reject({ message: err.message, status: 500 });
      resolve(results[0]);
    });
  });
};

exports.actualizarAlumno = (id, body) => {
  return new Promise((resolve, reject) => {
    const { nombre, correo, edad } = body;

    if (!nombre || !correo || edad === undefined)
      return reject({ message: 'Faltan campos obligatorios', status: 400 });

    if (edad <= 0)
      return reject({ message: 'La edad debe ser un número positivo', status: 400 });

    db.query(
      'UPDATE alumnos SET nombre=?, correo=?, edad=? WHERE id=?',
      [nombre, correo, edad, id],
      (err, result) => {
        if (err) {
          if (err.code === 'ER_DUP_ENTRY')
            return reject({ message: 'El correo ya está registrado', status: 400 });
          return reject({ message: err.message, status: 500 });
        }
        if (result.affectedRows === 0)
          return reject({ message: 'Alumno no encontrado', status: 404 });
        resolve(result);
      }
    );
  });
};

exports.eliminarAlumno = (id) => {
  return new Promise((resolve, reject) => {
    db.query('DELETE FROM alumnos WHERE id=?', [id], (err, result) => {
      if (err) return reject({ message: err.message, status: 500 });
      if (result.affectedRows === 0)
        return reject({ message: 'Alumno no encontrado', status: 404 });
      resolve(result);
    });
  });
};

exports.agregarCalificacion = (alumnoId, body) => {
  return new Promise((resolve, reject) => {
    const { materia, calificacion } = body;

    if (!materia || calificacion === undefined)
      return reject({ message: 'Faltan campos obligatorios', status: 400 });

    if (calificacion < 0 || calificacion > 10)
      return reject({ message: 'La calificación debe estar entre 0 y 10', status: 400 });

    db.query(
      'INSERT INTO calificaciones (alumno_id, materia, calificacion) VALUES (?, ?, ?)',
      [alumnoId, materia, calificacion],
      (err, result) => {
        if (err) return reject({ message: err.message, status: 500 });
        resolve(result);
      }
    );
  });
};

exports.obtenerCalificaciones = (alumnoId) => {
  return new Promise((resolve, reject) => {
    db.query(
      'SELECT * FROM calificaciones WHERE alumno_id=?',
      [alumnoId],
      (err, results) => {
        if (err) return reject({ message: err.message, status: 500 });
        resolve(results);
      }
    );
  });
};

exports.obtenerPromedio = (alumnoId) => {
  return new Promise((resolve, reject) => {
    db.query(
      'SELECT AVG(calificacion) as promedio FROM calificaciones WHERE alumno_id=?',
      [alumnoId],
      (err, results) => {
        if (err) return reject({ message: err.message, status: 500 });
        resolve(results[0]);
      }
    );
  });
};

exports.obtenerHistorial = (alumnoId) => {
  return new Promise((resolve, reject) => {
    db.query(
      'SELECT * FROM calificaciones WHERE alumno_id = ? ORDER BY id DESC',
      [alumnoId],
      (err, results) => {
        if (err) return reject({ message: err.message, status: 500 });
        resolve(results);
      }
    );
  });
};

exports.borrarNota = (id) => {
  return new Promise((resolve, reject) => {
    db.query('DELETE FROM calificaciones WHERE id = ?', [id], (err, result) => {
      if (err) return reject({ message: err.message, status: 500 });
      resolve(result);
    });
  });
};

exports.editarNota = (id, body) => {
  return new Promise((resolve, reject) => {
    const { materia, calificacion } = body;
    db.query(
      'UPDATE calificaciones SET materia = ?, calificacion = ? WHERE id = ?',
      [materia, calificacion, id],
      (err, result) => {
        if (err) return reject({ message: err.message, status: 500 });
        resolve(result);
      }
    );
  });
};