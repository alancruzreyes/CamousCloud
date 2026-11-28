import { traducirErrorSql } from "../utils/sql-errors.js";

export const manejarErrores = (errorOriginal, req, res, next) => {

    // Registrar el error real en el servidor
    console.error("Error de CampusCloud:", errorOriginal);

    // Evitar enviar una segunda respuesta
    if (res.headersSent) {
        return next(errorOriginal);
    }

    // Convierte errores de SQL Server conocidos (duplicados, FK, CHECK)
    const error = traducirErrorSql(errorOriginal);

    // Obtener el codigo HTTP del error
    const status = Number(error.status ?? error.statusCode ?? 500);

    const codigo = Number.isInteger(status) &&
        status >= 400 && status <= 599
        ? status
        : 500;

    // Enviar respuesta al cliente
    return res.status(codigo).json({
        mensaje: codigo >= 500
            ? "Error interno del servidor"
            : error.message
    });
};
