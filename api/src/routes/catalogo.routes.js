import { Router } from 'express';

import {
    obtenerCatalogoController,
    obtenerCatalogoPorIdController,
    crearServicioController,
    crearServiciosController,
    agregarEtiquetaController
} from "../controllers/catalogo.controller.js";

const router = Router();

// ==================================
// PETICIONES GET
// ==================================

router.get('/catalogo', obtenerCatalogoController);

router.get('/catalogo/:id', obtenerCatalogoPorIdController);

// ==================================
// PETICIONES POST
// ==================================

router.post('/catalogo', crearServicioController);

router.post('/catalogo/lote', crearServiciosController);

router.post('/catalogo/:id/etiquetas', agregarEtiquetaController);

export default router;