import { ObjectId } from "mongodb";
import { obtenerMongoDB } from "../database/conection.js";

// GET: Obtener todos los documentos
export const obtenerCatalogo = async () => {
    const db = obtenerMongoDB();
    const coleccion = db.collection("servicios_detalles");

    const documentos = await coleccion.find({}).toArray();

    return documentos;
};

// GET: Obtener un documento por ID
export const obtenerCatalogoPorId = async (id) => {
    const db = obtenerMongoDB();
    const coleccion = db.collection("servicios_detalles");

    const documento = await coleccion.findOne({
        _id: new ObjectId(id)
    });

    return documento;
};

// Buscar un servicio por su codigo
export const obtenerPorCodigo = async (codigo) => {
    const db = obtenerMongoDB();
    const coleccion = db.collection("servicios_detalles");

    const documento = await coleccion.findOne({
        servicio_id: codigo
    });

    return documento;
};

// POST: Insertar un nuevo servicio
export const insertarServicio = async (servicio) => {
    const db = obtenerMongoDB();
    const coleccion = db.collection("servicios_detalles");

    const resultado = await coleccion.insertOne(servicio);

    return {
        ...servicio,
        _id: resultado.insertedId
    };
};

// POST: Insertar varios servicios
export const insertarServicios = async (servicios) => {
    const db = obtenerMongoDB();
    const coleccion = db.collection("servicios_detalles");

    const resultado = await coleccion.insertMany(servicios);

    return {
        total: resultado.insertedCount,
        identificadores: resultado.insertedIds
    };
};

// POST: Agregar una etiqueta a un servicio
export const agregarEtiqueta = async (id, etiqueta) => {
    const db = obtenerMongoDB();
    const coleccion = db.collection("servicios_detalles");

    const documento = await coleccion.findOneAndUpdate(
        { _id: new ObjectId(id) },
        {
            $addToSet: {
                etiquetas: etiqueta
            }
        },
        {
            returnDocument: "after",
            includeResultMetadata: false
        }
    );

    return documento;
};