import * as repo from "../repositories/solicitudes.repository.js";
import { obtenerEstudiantePorId } from "../repositories/estudiantes.repository.js";
import { obtenerServicioPorId } from "../repositories/servicios.repository.js";
import { ErrorHttp } from "../utils/http-error.js";
import { validarId } from "../utils/validaciones.js";

export const ESTADOS = ["Pendiente", "En proceso", "Atendida", "Cancelada"];

// Estados a los que se puede pasar desde cada estado.
// Atendida y Cancelada son finales.
const TRANSICIONES = {
    "Pendiente": ["En proceso", "Atendida", "Cancelada"],
    "En proceso": ["Atendida", "Cancelada"],
    "Atendida": [],
    "Cancelada": []
};

const validarEstado = (estado) => {
    if (!ESTADOS.includes(estado)) {
        throw new ErrorHttp(400, `El estado debe ser uno de: ${ESTADOS.join(", ")}.`);
    }
    return estado;
};

export const listarSolicitudes = async ({ estado, idEstudiante } = {}) => {
    return repo.listarSolicitudes({
        estado: estado === undefined ? null : validarEstado(estado),
        idEstudiante: idEstudiante === undefined ? null : validarId(idEstudiante, "idEstudiante")
    });
};

export const buscarSolicitud = async (id) => {
    const idValido = validarId(id);
    const solicitud = await repo.obtenerSolicitudPorId(idValido);
    if (!solicitud) throw new ErrorHttp(404, "La solicitud no fue encontrada.");
    return solicitud;
};

export const registrarSolicitud = async (cuerpo = {}) => {
    const idEstudiante = validarId(cuerpo.idEstudiante, "idEstudiante");
    const idServicio = validarId(cuerpo.idServicio, "idServicio");

    const estudiante = await obtenerEstudiantePorId(idEstudiante);
    if (!estudiante) throw new ErrorHttp(404, "El estudiante no fue encontrado.");

    const servicio = await obtenerServicioPorId(idServicio);
    if (!servicio) throw new ErrorHttp(404, "El servicio no fue encontrado.");
    if (servicio.activo !== true) {
        throw new ErrorHttp(409, "El servicio no está activo, no se puede solicitar.");
    }

    return repo.crearSolicitud({ idEstudiante, idServicio });
};

export const actualizarEstado = async (id, cuerpo = {}) => {
    const idValido = validarId(id);
    const nuevoEstado = validarEstado(cuerpo.estado);

    const solicitud = await repo.obtenerSolicitudPorId(idValido);
    if (!solicitud) throw new ErrorHttp(404, "La solicitud no fue encontrada.");

    if (solicitud.estado === nuevoEstado) {
        throw new ErrorHttp(409, `La solicitud ya está en estado ${nuevoEstado}.`);
    }

    const permitidos = TRANSICIONES[solicitud.estado] ?? [];
    if (!permitidos.includes(nuevoEstado)) {
        throw new ErrorHttp(
            409,
            `No se puede pasar de ${solicitud.estado} a ${nuevoEstado}.`
        );
    }

    return repo.cambiarEstadoSolicitud(idValido, nuevoEstado);
};
