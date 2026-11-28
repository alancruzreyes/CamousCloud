import { ErrorHttp } from "./http-error.js";

export const validarId = (valor, nombre = "id") => {
    const texto = String(valor ?? "");
    if (!/^[1-9]\d{0,9}$/.test(texto) || Number(texto) > 2147483647) {
        throw new ErrorHttp(400, `El ${nombre} proporcionado no es válido.`);
    }
    return Number(texto);
};

export const validarTextoRequerido = (valor, campo, max) => {
    if (typeof valor !== "string" || valor.trim() === "") {
        throw new ErrorHttp(400, `El campo ${campo} es obligatorio.`);
    }
    const texto = valor.trim();
    if (texto.length > max) {
        throw new ErrorHttp(400, `El campo ${campo} no puede superar ${max} caracteres.`);
    }
    return texto;
};

export const validarTextoOpcional = (valor, campo, max) => {
    if (valor === undefined || valor === null || valor === "") return null;
    return validarTextoRequerido(valor, campo, max);
};

export const validarBooleano = (valor, campo) => {
    if (typeof valor !== "boolean") {
        throw new ErrorHttp(400, `El campo ${campo} debe ser true o false.`);
    }
    return valor;
};
