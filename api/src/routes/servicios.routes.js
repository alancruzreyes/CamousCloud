import { Router } from "express";
import { manejarAsync } from "../utils/async-handler.js";
import {
    listarServiciosController,
    obtenerServicioController,
    crearServicioController,
    actualizarServicioController,
    cambiarActivoController
} from "../controllers/servicios.controller.js";

const router = Router();

router.get("/servicios", manejarAsync(listarServiciosController));
router.get("/servicios/:id", manejarAsync(obtenerServicioController));
router.post("/servicios", manejarAsync(crearServicioController));
router.put("/servicios/:id", manejarAsync(actualizarServicioController));
router.patch("/servicios/:id/activo", manejarAsync(cambiarActivoController));

export default router;
