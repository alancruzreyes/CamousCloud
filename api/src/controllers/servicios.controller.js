import {
    listarServicios,
    buscarServicio,
    registrarServicio,
    modificarServicio,
    cambiarActivo
} from "../services/servicios.service.js";

export const listarServiciosController = async (req, res) => {
    const datos = await listarServicios(req.query.activo);
    res.status(200).json({ mensaje: "Servicios CampusCloud", total: datos.length, datos });
};

export const obtenerServicioController = async (req, res) => {
    const datos = await buscarServicio(req.params.id);
    res.status(200).json({ mensaje: "Servicio encontrado.", datos });
};

export const crearServicioController = async (req, res) => {
    const datos = await registrarServicio(req.body);
    res.status(201).json({ mensaje: "Servicio creado.", datos });
};

export const actualizarServicioController = async (req, res) => {
    const datos = await modificarServicio(req.params.id, req.body);
    res.status(200).json({ mensaje: "Servicio actualizado.", datos });
};

export const cambiarActivoController = async (req, res) => {
    const datos = await cambiarActivo(req.params.id, req.body);
    res.status(200).json({ mensaje: "Estado activo del servicio actualizado.", datos });
};
