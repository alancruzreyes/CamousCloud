import { ErrorHttp } from "./http-error.js";

// Traduce errores conocidos de SQL Server a errores HTTP
export const traducirErrorSql = (error) => {
    switch (error?.number) {
        case 2627: // violacion de UNIQUE / PRIMARY KEY
        case 2601: // indice unico duplicado
            return new ErrorHttp(409, "Ya existe un registro con ese valor único.");
        case 547: // violacion de FOREIGN KEY o CHECK
            return new ErrorHttp(400, "El registro referencia un dato inexistente o no cumple una restricción.");
        default:
            return error;
    }
};
