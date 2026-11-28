import { Router } from "express";
import { manejarAsync } from "../utils/async-handler.js";
import {
    listarEstudiantesController,
    obtenerEstudianteController,
    crearEstudianteController,
    actualizarEstudianteController
} from "../controllers/estudiantes.controller.js";

const router = Router();

router.get("/estudiantes", manejarAsync(listarEstudiantesController));
router.get("/estudiantes/:id", manejarAsync(obtenerEstudianteController));
router.post("/estudiantes", manejarAsync(crearEstudianteController));
router.put("/estudiantes/:id", manejarAsync(actualizarEstudianteController));

export default router;
