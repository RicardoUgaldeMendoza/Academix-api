# Academix API

API REST para la gestión de alumnos y calificaciones.

---

## Descripción

Academix API permite registrar alumnos, consultar información, agregar calificaciones y calcular promedios mediante servicios web en formato JSON.

---

## Tecnologías

- Node.js
- Express.js
- MySQL

---

## Instalación

Clonar repositorio:

git clone https://github.com/tu-usuario/acdemix-api.git

Entrar a la carpeta:

cd acdemix-api

Instalar dependencias:

npm install

---

## Base de datos

Crear base de datos:

CREATE DATABASE `academix-api`;

Usar base:

USE `academix-api`;

Crear tablas:

CREATE TABLE alumnos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  correo VARCHAR(100) UNIQUE,
  edad INT
);

CREATE TABLE calificaciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  alumno_id INT,
  materia VARCHAR(100),
  calificacion DECIMAL(4,2),
  FOREIGN KEY (alumno_id) REFERENCES alumnos(id)
);

---

## Ejecutar proyecto

npm start
Servidor en:
http://localhost:3000

---

## Endpoints

POST /api/alumnos  
GET /api/alumnos  
GET /api/alumnos/:id  
PUT /api/alumnos/:id  
DELETE /api/alumnos/:id  

POST /api/alumnos/:id/calificaciones  
GET /api/alumnos/:id/calificaciones  
GET /api/alumnos/:id/promedio  

---

## Ejemplo

Crear alumno:

{
  "nombre": "Juan",
  "correo": "juan@mail.com",
  "edad": 20
}

---

## Notas

- Usa MySQL para guardar datos
- Probado con Postman
- incluye interfaz gráfica
