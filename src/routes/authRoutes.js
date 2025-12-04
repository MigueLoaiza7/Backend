import express from "express";

// Importamos los controladores reales
// ¡Debes asegurarte de que getAllUsers esté exportada en authController.js!
import { registerUser, loginUser, getAllUsers } from "../controllers/authController.js";

const router = express.Router();

/* ================================
   RUTAS
================================ */

// 1. RUTA PARA LISTAR USUARIOS (GET /users)
// El frontend espera esta ruta para cargar la tabla inicial.
router.get("/", getAllUsers);

// 2. RUTA PARA CREAR USUARIO (POST /users)
// El formulario del frontend hace POST a la misma URL.
router.post("/", registerUser);

// 3. Login de usuario
// Mantenemos esta ruta para el login (será /users/login si usas app.use('/users', ...)
router.post("/login", loginUser);

export default router;