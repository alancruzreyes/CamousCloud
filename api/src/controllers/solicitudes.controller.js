import {
    listarSolicitudes,
    buscarSolicitud,
    registrarSolicitud,
    actualizarEstado
} from "../services/solicitudes.service.js";

export const listarSolicitudesController = async (req, res) => {
    const { estado, idEstudiante } = req.query;
    const datos = await listarSolicitudes({ estado, idEstudiante });
    res.status(200).json({ mensaje: "Solicitudes CampusCloud", total: datos.length, datos });
};

export const obtenerSolicitudController = async (req, res) => {
    const datos = await buscarSolicitud(req.params.id);
    res.status(200).json({ mensaje: "Solicitud encontrada.", datos });
};

export const crearSolicitudController = async (req, res) => {
    const datos = await registrarSolicitud(req.body);
    res.status(201).json({ mensaje: "Solicitud creada.", datos });
};

export const cambiarEstadoController = async (req, res) => {
    const datos = await actualizarEstado(req.params.id, req.body);
    res.status(200).json({ mensaje: "Estado de la solicitud actualizado.", datos });
};
