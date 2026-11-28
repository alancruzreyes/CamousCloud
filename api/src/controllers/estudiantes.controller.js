import {
    listarEstudiantes,
    buscarEstudiante,
    registrarEstudiante,
    modificarEstudiante
} from "../services/estudiantes.service.js";

export const listarEstudiantesController = async (req, res) => {
    const datos = await listarEstudiantes();
    res.status(200).json({ mensaje: "Lista de estudiantes", total: datos.length, datos });
};

export const obtenerEstudianteController = async (req, res) => {
    const datos = await buscarEstudiante(req.params.id);
    res.status(200).json({ mensaje: "Estudiante encontrado.", datos });
};

export const crearEstudianteController = async (req, res) => {
    const datos = await registrarEstudiante(req.body);
    res.status(201).json({ mensaje: "Estudiante creado.", datos });
};

export const actualizarEstudianteController = async (req, res) => {
    const datos = await modificarEstudiante(req.params.id, req.body);
    res.status(200).json({ mensaje: "Estudiante actualizado.", datos });
};
