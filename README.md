# 🎮 Proyecto Full Stack: Gestor de Videojuegos (Para alumnos del Curso Full Stack 1)

Un proyecto docente Full Stack **simple, educativo y muy fácil de entender**, diseñado para alumnos que están aprendiendo desarrollo web con **Node.js, Express, SQLite, HTML/CSS y Google Charts**.

---

## 📁 Estructura del Proyecto

```text
proyecto-videojuegos/
├── app.js               # Servidor Backend Express y Rutas de la API REST
├── database.js          # Conexión a SQLite y creación de la tabla con datos iniciales
├── package.json         # Configuración del proyecto y dependencias de Node.js
├── public/
│   ├── index.html       # Interfaz Frontend: Formulario y Tabla de Videojuegos
│   ├── charts.html      # Visualización de datos estadísticos con Google Charts
│   └── style.css        # Estilos CSS Responsivos (Desktop: Azul, Móvil: Verde)
└── README.md            # Guía de uso y guía de desafíos para alumnos
```

---

## ⚙️ Requisitos e Instalación

1. **Tener Node.js instalado** (versión 14 o superior).
2. **Abrir la terminal** en la carpeta del proyecto:
   ```bash
   cd proyecto-videojuegos
   ```
3. **Instalar dependencias**:
   ```bash
   npm install
   ```
4. **Iniciar el servidor**:
   ```bash
   npm start
   ```
   *(También puedes usar `npm run dev` para reinicio automático en caso de cambios)*

5. **Abrir en el navegador**:
   - 📋 **Lista y Gestión**: [http://localhost:3000](http://localhost:3000)
   - 📊 **Gráficos Estadísticos**: [http://localhost:3000/charts.html](http://localhost:3000/charts.html)

---

## 🛠️ Desafíos y TODOs para los Alumnos

El código viene funcionando de manera básica, pero contiene **4 desafíos estratégicos** identificados con la etiqueta `// TODO:` para que los alumnos apliquen lo aprendido.

---

### 🟢 Desafío 1: Implementar la Ruta DELETE en el Backend (`app.js`)
- **Objetivo**: Permitir eliminar un videojuego de la base de datos a través de su `id`.
- **Ubicación**: Buscar `// TODO:` al final del archivo [`app.js`](app.js).
- **Pistas**:
  1. Utiliza `app.delete('/videogames/:id', (req, res) => { ... })`.
  2. Lee el parámetro de la URL: `const id = req.params.id;`.
  3. Ejecuta la consulta SQL: `DELETE FROM Videojuegos WHERE id = ?`.
  4. Retorna una respuesta JSON si se eliminó con éxito.

---

### 🟡 Desafío 2: Validar el Formulario en el Frontend (`index.html`)
- **Objetivo**: Evitar datos inválidos antes de enviar la petición al servidor.
- **Ubicación**: Buscar `// TODO:` dentro de la función de envío del formulario en [`index.html`](public/index.html).
- **Pistas**:
  1. Valida que la `puntuacion` sea un número válido entre `1` y `10`.
  2. Si la validación falla, muestra un mensaje de alerta usando `showAlert('Mensaje de error', 'error')` y corta la ejecución con `return;`.

---

### 🔵 Desafío 3: Personalizar el Diseño CSS Responsivo (`style.css`)
- **Objetivo**: Practicar selectores CSS, Media Queries y estética visual.
- **Ubicación**: Buscar `/* TODO: */` en [`style.css`](public/style.css).
- **Pistas**:
  1. Modifica la paleta de colores del fondo `body` en Desktop (pantallas grandes) y en Móvil (`@media (max-width: 768px)`).
  2. Cambia las fuentes, redondeado de botones (`border-radius`) o bordes de las tarjetas.
  3. Añade efectos `:hover` divertidos a los elementos interactivos.

---

### 🟣 Desafío 4: Agregar un Gráfico de Área (`charts.html`)
- **Objetivo**: Aprender a configurar un nuevo gráfico en Google Charts.
- **Ubicación**: Buscar `// TODO:` dentro de la función `drawAreaChart` en [`charts.html`](public/charts.html).
- **Pistas**:
  1. Construye el arreglo de datos: `[['Juego', 'Puntuación'], [titulo1, puntaje1], ...]`.
  2. Convierte los datos con `google.visualization.arrayToDataTable(chartData)`.
  3. Usa `google.visualization.AreaChart` para inicializar el gráfico en el div `#area_chart_div`.
  4. Llama a `.draw(data, options)` para renderizarlo.

---

## 🗄️ Tabla de la Base de Datos (`Videojuegos`)

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | INTEGER (PK) | Identificador único autoincremental |
| `titulo` | TEXT | Nombre del videojuego |
| `genero` | TEXT | Categoría (Acción, RPG, Aventura, etc.) |
| `plataforma` | TEXT | Consola o sistema (PC, PS5, Switch, Xbox, Mobile) |
| `puntuacion` | REAL | Calificación de 1.0 a 10.0 |

---

¡Disfruta aprendiendo desarrollo Full Stack! 🚀
