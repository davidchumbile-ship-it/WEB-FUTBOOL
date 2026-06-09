# ⚽ Mundial Prediction App

Aplicación web avanzada para predecir resultados de partidos del Mundial, competir en salas privadas/públicas con amigos, acumular puntos y escalar en la tabla de posiciones.

## 🚀 Tecnologías Utilizadas

- **Frontend:** React, Vite, TailwindCSS, React Router, Axios, Lucide React.
- **Backend:** Node.js, Express, PostgreSQL (pg Pool), JWT (JsonWebToken), Bcrypt.
- **Base de Datos / Contenedores:** Docker, Docker Compose, PostgreSQL 16.

---

## 🛠️ Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:
1. [Node.js](https://nodejs.org/) (versión v18 o superior recomendada).
2. [Docker Desktop](https://www.docker.com/products/docker-desktop/) (debe estar abierto y corriendo).

---

## ⚙️ Configuración y Despliegue

Sigue estos pasos en orden para levantar el proyecto localmente:

### 1. Clonar e inicializar la Base de Datos con Docker
El puerto de la base de datos de Docker se ha configurado en el **`5435`** para evitar conflictos si ya tienes instalado PostgreSQL de manera nativa en Windows en el puerto predeterminado `5432`.

Abre una terminal en la raíz del proyecto y ejecuta:
```bash
cd backend
docker-compose up db -d
```
*Esto iniciará el contenedor de base de datos de PostgreSQL e inicializará automáticamente el esquema de tablas y el usuario administrador por defecto.*

### 2. Configurar y Ejecutar el Backend
En la misma terminal del backend, realiza lo siguiente:

1. Asegúrate de tener el archivo `.env` configurado. Si no existe, puedes crearlo en la carpeta `/backend` con el siguiente contenido:
   ```env
   DATABASE_URL=postgresql://mundial_user:mundial_pass@localhost:5435/mundial_db
   JWT_SECRET=cambia_esto_por_algo_seguro
   JWT_EXPIRES_IN=7d
   PORT=3000
   ```
2. Instala las dependencias y corre el servidor en modo desarrollo:
   ```bash
   npm install
   npm run dev
   ```
   El backend estará corriendo en **`http://localhost:3000`**.

### 3. Configurar y Ejecutar el Frontend
Abre **otra terminal** distinta en la raíz del proyecto y ejecuta:

1. Entra a la carpeta del frontend:
   ```bash
   cd frontend
   ```
2. Asegúrate de que el archivo `.env` contenga la dirección del backend:
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```
3. Instala las dependencias y levanta el servidor de desarrollo:
   ```bash
   npm install
   npm run dev
   ```
   El frontend estará listo en **`http://localhost:5173`**.

---

## 🔑 Credenciales de Acceso (Admin)

Para acceder al Panel de Administración y crear/gestionar equipos y partidos, o ingresar los resultados reales de los encuentros, inicia sesión con:

- **Correo electrónico:** `admin@mundial.com`
- **Contraseña:** `admin123`

*También puedes registrar cuentas de jugador totalmente nuevas desde la opción "Registrarse" de la interfaz gráfica.*

---

## 📋 Reglas de Puntuación del Sistema

El sistema calcula los puntos de las predicciones de los usuarios automáticamente cuando el administrador registra el resultado de un partido finalizado:

1. **Resultado Exacto:** **+5 puntos** si se acierta exactamente el número de goles de ambos equipos.
2. **Ganador/Empate Correcto:** **+3 puntos** si se predice correctamente cuál equipo gana (o si empatan), pero no el marcador exacto.
3. **Diferencia de Goles Correcta:** **+2 puntos extra** si se acierta la diferencia de goles exacta (aplicable solo si hubo un ganador).
4. **Predicción Anticipada:** **+1 punto extra** si la predicción se registra con más de 24 horas de antelación al inicio del partido.
5. **Bonus por Racha (Streak):** **+2 puntos extra** por cada 3 aciertos consecutivos (predicciones con 3 o más puntos).
6. **Regla de Último Minuto:** Si realizas una predicción faltando **10 minutos o menos** para el inicio del partido, solo acumularás los puntos base y **no calificarás para los bonus extra** (anticipada o racha).
