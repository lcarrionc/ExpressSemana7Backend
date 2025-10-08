import express from "express";
import { signup, signin } from "../controllers/auth.controller.js";
import {
    checkDuplicateUsernameOrEmail,
    checkRolesExisted,
} from "../middlewares/verifySignUp.js";

const router = express.Router();

// Ruta para registrar un nuevo usuario
// Aplica dos middlewares antes de ejecutar la función signup:
// 1. checkDuplicate... : asegura que el username y el email no estén repetidos
// 2. checkRoles... : valida que los roles proporcionados existan en la bd
router.post("/signup", [checkDuplicateUsernameOrEmail, checkRolesExisted], signup);

// Ruta para iniciar sesión
// No necesita middlewares previos, va directo al controlador signin
router.post("/signin", signin);

export default router;