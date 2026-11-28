import {
    buscarServicioPorId,
    listarCatalogoActivo,
    registrarServicio,
    registrarServicios,
    registrarEtiqueta
} from "../services/catalogo.service.js";

// ==================================
// GET: OBTENER CATALOGO
// ==================================

export const obtenerCatalogoController = async (req, res, next) => {

    try {

        const catalogo = await listarCatalogoActivo();

        res.status(200).json({
            mensaje: "catalogo de servicios CampusCloud",
            total: catalogo.length,
            datos: catalogo
        });

    } catch (error) {
        next(error);
    }
};

// ==================================
// GET: OBTENER SERVICIO POR ID
// ==================================

export const obtenerCatalogoPorIdController = async (req, res, next) => {

    try {

        const id = req.params.id;
        const resultado = await buscarServicioPorId(id);

        if (resultado.estado === "id_invalido") {
            return res.status(400).json({
                mensaje: "El identificador proporcionado no es válido."
            });
        }

        if (resultado.estado === "No encontrado") {
            return res.status(404).json({
                mensaje: "El servicio no fue encontrado."
            });
        }

        return res.status(200).json({
            mensaje: "Servicio encontrado.",
            datos: resultado.documento
        });

    } catch (error) {
        next(error);
    }
};

// ==================================
// POST: CREAR UN SERVICIO
// ==================================

export const crearServicioController = async (req, res, next) => {

    try {

        const servicio = await registrarServicio(req.body);

        return res.status(201).json({
            mensaje: "Servicio registrado correctamente en MongoDB.",
            datos: servicio
        });

    } catch (error) {
        next(error);
    }
};

// ==================================
// POST: CREAR VARIOS SERVICIOS
// ==================================

export const crearServiciosController = async (req, res, next) => {

    try {

        const resultado = await registrarServicios(req.body);

        return res.status(201).json({
            mensaje: "Servicios registrados correctamente en MongoDB.",
            total: resultado.total,
            identificadores: resultado.identificadores
        });

    } catch (error) {
        next(error);
    }
};

// ==================================
// POST: AGREGAR ETIQUETA
// ==================================

export const agregarEtiquetaController = async (req, res, next) => {

    try {

        const id = req.params.id;
        const etiqueta = req.body?.etiqueta;

        const documento = await registrarEtiqueta(
            id,
            etiqueta
        );

        return res.status(200).json({
            mensaje: "Etiqueta procesada correctamente.",
            datos: documento
        });

    } catch (error) {
        next(error);
    }
};