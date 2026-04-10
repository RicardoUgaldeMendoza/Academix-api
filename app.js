require('./models/db');
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); 

app.use(express.json());

const alumnosRoutes = require('./routes/alumnos.routes');

app.use('/api', alumnosRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});