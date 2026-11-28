import { Router } from "express";
import { manejarAsync } from "../utils/async-handler.js";
import {
    listarSolicitudesController,
    obtenerSolicitudController,
    crearSolicitudController,
    cambiarEstadoController
} from "../controllers/solicitudes.controller.js";

const router = Router();

router.get("/solicitudes", manejarAsync(listarSolicitudesController));
router.get("/solicitudes/:id", manejarAsync(obtenerSolicitudController));
router.post("/solicitudes", manejarAsync(crearSolicitudController));
router.patch("/solicitudes/:id/estado", manejarAsync(cambiarEstadoController));

export default router;
