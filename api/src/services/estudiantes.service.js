import * as repo from "../repositories/estudiantes.repository.js";
import { ErrorHttp } from "../utils/http-error.js";
import { validarId, validarTextoRequerido } from "../utils/validaciones.js";

const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validarDatos = (cuerpo = {}) => {
    const matricula = validarTextoRequerido(cuerpo.matricula, "matricula", 20);
    const nombre = validarTextoRequerido(cuerpo.nombre, "nombre", 100);
    const correo = validarTextoRequerido(cuerpo.correo, "correo", 150);

    if (!REGEX_CORREO.test(correo)) {
        throw new ErrorHttp(400, "El correo no tiene un formato válido.");
    }
    return { matricula, nombre, correo };
};

export const listarEstudiantes = () => repo.listarEstudiantes();

export const buscarEstudiante = async (id) => {
    const idValido = validarId(id);
    const estudiante = await repo.obtenerEstudiantePorId(idValido);
    if (!estudiante) throw new ErrorHttp(404, "El estudiante no fue encontrado.");
    return estudiante;
};

export const registrarEstudiante = async (cuerpo) => {
    return repo.crearEstudiante(validarDatos(cuerpo));
};

export const modificarEstudiante = async (id, cuerpo) => {
    const idValido = validarId(id);
    const datos = validarDatos(cuerpo);
    const estudiante = await repo.actualizarEstudiante(idValido, datos);
    if (!estudiante) throw new ErrorHttp(404, "El estudiante no fue encontrado.");
    return estudiante;
};
