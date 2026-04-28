const express = require('express'); // Importar Express para crear el servidor
const bodyParser = require('body-parser'); // Importar Body-Parser para manejar solicitudes POST
require('dotenv').config(); // Cargar variables de entorno desde el archivo .env

const app = express(); // Crear una instancia de Express
const PORT = process.env.PORT || 3005; // Definir el puerto desde las variables de entorno o usar 3005 por defecto

// Configuración de Body-Parser
app.use(bodyParser.json());  // Permitir el análisis de solicitudes con formato JSON
app.use(bodyParser.urlencoded({ extended: true })); // Permitir el análisis de solicitudes con formato URL-encoded

app.use(express.static('public')); // Servir archivos estáticos desde la carpeta 'public'

// Ruta principal
app.get('/', (req, res) => {  // Manejar solicitudes GET a la raíz del servidor
    res.send('Servidor funcionando correctamente'); // Enviar una respuesta simple para confirmar que el servidor está funcionando
});

// Ruta con parámetros
app.get('/users/:id', (req, res) => {  // Manejar solicitudes GET a la ruta /users/:id, donde :id es un parámetro dinámico
    res.send(`Usuario ID: ${req.params.id}`); // Enviar una respuesta que incluye el ID del usuario extraído de los parámetros de la ruta
});

// Ruta de búsqueda
app.get('/search', (req, res) => {   // Manejar solicitudes GET a la ruta /search, que espera parámetros de consulta
    const termino = req.query.termino || 'No especificado';  // Extraer el término de búsqueda de los parámetros de consulta, o usar un valor predeterminado si no se proporciona
    const categoria = req.query.categoria || 'No especificada'; // Extraer la categoría de los parámetros de consulta, o usar un valor predeterminado si no se proporciona

    res.json({   // Enviar una respuesta JSON que incluye el término de búsqueda y la categoría
        termino,  // Incluir el término de búsqueda en la respuesta JSON
        categoria  // Incluir la categoría en la respuesta JSON
    });
});

// Iniciar servidor
app.listen(PORT, () => {     // Iniciar el servidor y escuchar en el puerto definido
    console.log(`Servidor: http://localhost:${PORT}`); // Imprimir un mensaje en la consola indicando que el servidor está funcionando y en qué puerto está escuchando
});