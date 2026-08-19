/**
 * ====================================================================
 * BASE DE DATOS - database.js
 * ====================================================================
 * Este archivo se encarga de:
 * 1. Conectarse (o crear) la base de datos SQLite llamada "videojuegos.db".
 * 2. Crear la tabla "Videojuegos" si no existe.
 * 3. Insertar videojuegos de prueba para iniciar el proyecto con datos.
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Definimos la ruta del archivo de la base de datos
const dbPath = path.join(__dirname, 'videojuegos.db');

// Conexión a la base de datos SQLite
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('❌ Error al conectar con la base de datos SQLite:', err.message);
    } else {
        console.log('✅ Conectado exitosamente a la base de datos SQLite (videojuegos.db)');
    }
});

// Inicialización de la tabla y datos de prueba
db.serialize(() => {
    // 1. Crear tabla Videojuegos con los campos solicitados
    const createTableQuery = `
        CREATE TABLE IF NOT EXISTS Videojuegos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titulo TEXT NOT NULL,
            genero TEXT NOT NULL,
            plataforma TEXT NOT NULL,
            puntuacion REAL NOT NULL
        )
    `;

    db.run(createTableQuery, (err) => {
        if (err) {
            console.error('❌ Error al crear la tabla Videojuegos:', err.message);
        } else {
            console.log('📋 Tabla "Videojuegos" verificada/creada correctamente.');
            insertInitialData();
        }
    });
});

// Función para insertar datos iniciales si la tabla está vacía
function insertInitialData() {
    db.get('SELECT COUNT(*) AS count FROM Videojuegos', (err, row) => {
        if (err) {
            console.error('Error al contar filas:', err.message);
            return;
        }

        // Si no hay datos, insertamos registros de ejemplo
        if (row.count === 0) {
            console.log('🌱 Insertando datos iniciales de ejemplo...');
            const insertQuery = `
                INSERT INTO Videojuegos (titulo, genero, plataforma, puntuacion)
                VALUES (?, ?, ?, ?)
            `;

            const videojuegosIniciales = [
                ['The Legend of Zelda: Tears of the Kingdom', 'Aventura', 'Nintendo Switch', 9.8],
                ['Super Mario Odyssey', 'Plataformas', 'Nintendo Switch', 9.7],
                ['Elden Ring', 'RPG', 'PC', 9.5],
                ['God of War Ragnarök', 'Acción', 'PlayStation 5', 9.4],
                ['Cyberpunk 2077', 'RPG', 'PC', 8.6],
                ['Minecraft', 'Sandbox', 'PC', 9.0],
                ['Halo Infinite', 'Acción', 'Xbox Series X', 8.2],
                ['Tetris Effect', 'Puzzle', 'PlayStation 5', 8.8],
                ['Forza Horizon 5', 'Carreras', 'Xbox Series X', 9.2],
                ['Stardew Valley', 'Simulación', 'PC', 9.6]
            ];

            const stmt = db.prepare(insertQuery);
            videojuegosIniciales.forEach((juego) => {
                stmt.run(juego, (err) => {
                    if (err) console.error('Error al insertar videojuego:', err.message);
                });
            });
            stmt.finalize(() => {
                console.log('✅ Datos iniciales de videojuegos insertados exitosamente.');
            });
        }
    });
}

module.exports = db;
