import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { PrismaClient } from "@prisma/client";

// 🔐 Importamos Passport
import passport from "passport";
// 🔐 Importamos la configuración de la estrategia JWT

import "./config/passport.js";

// Cargamos variables de entorno
dotenv.config();

// Inicializamos express
const app = express();

// Inicializamos Prisma
const prisma = new PrismaClient();

// Puerto donde correrá el servidor
const PORT = process.env.PORT || 3000;

/* -----------------------------------------
   MIDDLEWARES
------------------------------------------ */

// Middleware para poder leer JSON del body (Crucial para POST)
app.use(express.json());

/* -----------------------------------------
   CORS y Rate Limiting
------------------------------------------ */

/* ================================
   CONFIGURACIÓN DE CORS
================================ */
const allowedOrigin = "*";

app.use(
  cors({
    origin: allowedOrigin,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

/* ================================
   RATE LIMITING
================================ */

// Límite especial para rutas de autenticación y registro (/users)
const authLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: {
    error: "Demasiados intentos de autenticación/registro. Intenta de nuevo en un minuto.",
  },
});

// Límite opcional para tareas (/tasks)
const tasksLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 30,
  message: {
    error: "Límite de peticiones excedido.",
  },
});

// Aplicamos limitadores
app.use("/users", authLimiter); // Aplicamos el limitador a la ruta /users (donde está el registro)
app.use("/tasks", tasksLimiter);

/* -----------------------------------------
   🔐 PASSPORT
------------------------------------------ */

// Activamos passport dentro de la app
app.use(passport.initialize());

/* -----------------------------------------
   RUTAS
------------------------------------------ */

// Ruta base para probar que el servidor funciona
app.get("/", (req, res) => {
  res.send("API funcionando correctamente");
});

// Importamos rutas de tareas
import taskRoutes from "./routes/taskroutes.js";

// Conectamos rutas de tareas
app.use("/tasks", taskRoutes);

// Importamos rutas de autenticación
import authRoutes from "./routes/authRoutes.js";

// Conectamos las rutas de USUARIOS y Autenticación.
// El frontend espera GET/POST en /users, por eso mapeamos aquí el authRoutes:
app.use("/users", authRoutes); // <-- ¡LA LÍNEA CLAVE CORREGIDA!

// NOTA: La ruta app.get("/users") antigua se ha eliminado para evitar conflictos.

/* -----------------------------------------
   INICIAR SERVIDOR
------------------------------------------ */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});