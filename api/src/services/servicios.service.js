import * as repo from "../repositories/servicios.repository.js";
import { ErrorHttp } from "../utils/http-error.js";
import {
    validarId,
    validarTextoRequerido,
    validarTextoOpcional,
    validarBooleano
} from "../utils/validaciones.js";

const FILTROS = { true: "activos", false: "inactivos", todos: "todos" };

// Por defecto solo activos (igual que el catalogo de Mongo)
export const listarServicios = async (activo) => {
    const clave = activo === undefined ? "true" : String(activo);
    if (!Object.hasOwn(FILTROS, clave)) {
        throw new ErrorHttp(400, "El parámetro activo debe ser true, false o todos.");
    }
    return repo.listarServicios(FILTROS[clave]);
};

export const buscarServicio = async (id) => {
    const idValido = validarId(id);
    const servicio = await repo.obtenerServicioPorId(idValido);
    if (!servicio) throw new ErrorHttp(404, "El servicio no fue encontrado.");
    return servicio;
};

export const registrarServicio = async (cuerpo = {}) => {
    const nombreServicio = validarTextoRequerido(cuerpo.nombreServicio, "nombreServicio", 100);
    const descripcion = validarTextoOpcional(cuerpo.descripcion, "descripcion", 300);
    const activo = cuerpo.activo === undefined ? true : validarBooleano(cuerpo.activo, "activo");
    return repo.crearServicio({ nombreServicio, descripcion, activo });
};

export const modificarServicio = async (id, cuerpo = {}) => {
    const idValido = validarId(id);
    const nombreServicio = validarTextoRequerido(cuerpo.nombreServicio, "nombreServicio", 100);
    const descripcion = validarTextoOpcional(cuerpo.descripcion, "descripcion", 300);
    const servicio = await repo.actualizarServicio(idValido, { nombreServicio, descripcion });
    if (!servicio) throw new ErrorHttp(404, "El servicio no fue encontrado.");
    return servicio;
};

export const cambiarActivo = async (id, cuerpo = {}) => {
    const idValido = validarId(id);
    const activo = validarBooleano(cuerpo.activo, "activo");
    const servicio = await repo.cambiarActivoServicio(idValido, activo);
    if (!servicio) throw new ErrorHttp(404, "El servicio no fue encontrado.");
    return servicio;
};
