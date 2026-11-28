import { ObjectId } from 'mongodb';

import {
    obtenerCatalogo,
    obtenerCatalogoPorId,
    obtenerPorCodigo,
    insertarServicio,
    insertarServicios,
    agregarEtiqueta
} from "../repositories/catalogo.repository.js";

// ==================================
// FUNCIONES AUXILIARES
// ==================================

const crearError = (mensaje, status) => {
    const error = new Error(mensaje);
    error.status = status;
    return error;
};

const idValido = (id) => {
    return typeof id === 'string'
        && /^[a-fA-F0-9]{24}$/.test(id)
        && ObjectId.isValid(id);
};

// ==================================
// GET: CATALOGO ACTIVO
// ==================================

export const listarCatalogoActivo = async () => {
    const documentos = await obtenerCatalogo();

    const activos = documentos.filter(
        (servicio) => servicio.activo === true
    );

    return activos;
};

// ==================================
// GET: SERVICIO POR ID
// ==================================

export const buscarServicioPorId = async (id) => {

    if (!idValido(id)) {
        return {
            estado: "id_invalido",
            documento: null
        };
    }

    const documento = await obtenerCatalogoPorId(id);

    if (!documento || documento.activo !== true) {
        return {
            estado: "No encontrado",
            documento: null
        };
    }

    return {
        estado: "Servicio encontrado",
        documento
    };
};

// ==================================
// VALIDAR NUEVOS SERVICIOS
// ==================================

const validarServicio = (datos) => {

    if (!datos || typeof datos !== "object" || Array.isArray(datos)) {
        throw crearError("Los datos proporcionados no son validos", 400);
    }

    if (
        typeof datos.servicio_id !== "string" ||
        !datos.servicio_id.trim()
    ) {
        throw crearError("El servicio_id es obligatorio", 400);
    }

    if (
        typeof datos.nombre !== "string" ||
        !datos.nombre.trim()
    ) {
        throw crearError("El nombre es obligatorio", 400);
    }

    if (
        datos.activo !== undefined &&
        typeof datos.activo !== "boolean"
    ) {
        throw crearError("Activo debe ser verdadero o falso", 400);
    }

    if (
        datos.etiquetas !== undefined &&
        (
            !Array.isArray(datos.etiquetas) ||
            datos.etiquetas.some(
                etiqueta => typeof etiqueta !== "string" || !etiqueta.trim()
            )
        )
    ) {
        throw crearError("Las etiquetas deben ser un arreglo de textos", 400);
    }

    if (
        datos.detalles !== undefined &&
        (
            datos.detalles === null ||
            typeof datos.detalles !== "object" ||
            Array.isArray(datos.detalles)
        )
    ) {
        throw crearError("Detalles debe ser un objeto", 400);
    }

    if (
        datos.categoria !== undefined &&
        typeof datos.categoria !== "string"
    ) {
        throw crearError("Categoria debe ser un texto", 400);
    }

    if (
        datos.descripcion !== undefined &&
        typeof datos.descripcion !== "string"
    ) {
        throw crearError("Descripcion debe ser un texto", 400);
    }

    return {
        servicio_id: datos.servicio_id.trim(),
        nombre: datos.nombre.trim(),
        categoria: datos.categoria ?? "General",
        descripcion: datos.descripcion ?? "",
        activo: datos.activo ?? true,
        detalles: datos.detalles ?? {},
        etiquetas: [...new Set(
            (datos.etiquetas ?? []).map(e => e.trim())
        )],
        fecha_creacion: new Date()
    };
};

// ==================================
// POST: REGISTRAR UN SERVICIO
// ==================================

export const registrarServicio = async (datos) => {

    const servicio = validarServicio(datos);

    const existente = await obtenerPorCodigo(
        servicio.servicio_id
    );

    if (existente) {
        throw crearError("El servicio_id ya existe", 409);
    }

    try {
        return await insertarServicio(servicio);

    } catch (error) {

        if (error.code === 11000) {
            throw crearError("El servicio_id ya existe", 409);
        }

        throw error;
    }
};

// ==================================
// POST: REGISTRAR VARIOS SERVICIOS
// ==================================

export const registrarServicios = async (datos) => {

    if (!Array.isArray(datos) || datos.length === 0) {
        throw crearError(
            "Debe proporcionar un arreglo de servicios",
            400
        );
    }

    const servicios = datos.map(validarServicio);

    const codigos = new Set();

    for (const servicio of servicios) {

        if (codigos.has(servicio.servicio_id)) {
            throw crearError(
                "Existen codigos repetidos en el lote",
                409
            );
        }

        codigos.add(servicio.servicio_id);

        const existente = await obtenerPorCodigo(
            servicio.servicio_id
        );

        if (existente) {
            throw crearError(
                `El servicio ${servicio.servicio_id} ya existe`,
                409
            );
        }
    }

    try {
        return await insertarServicios(servicios);

    } catch (error) {

        if (error.code === 11000) {
            throw crearError(
                "Se detecto un servicio duplicado",
                409
            );
        }

        throw error;
    }
};

// ==================================
// POST: AGREGAR ETIQUETA
// ==================================

export const registrarEtiqueta = async (id, etiqueta) => {

    if (!idValido(id)) {
        throw crearError("El identificador no es valido", 400);
    }

    if (
        typeof etiqueta !== "string" ||
        !etiqueta.trim()
    ) {
        throw crearError("La etiqueta es obligatoria", 400);
    }

    const documento = await agregarEtiqueta(
        id,
        etiqueta.trim()
    );

    if (!documento) {
        throw crearError("El servicio no fue encontrado", 404);
    }

    return documento;
};