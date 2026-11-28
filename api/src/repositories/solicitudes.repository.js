import sql from "mssql";
import { obtenerPoolSql } from "../database/sqlserver.js";

const SELECT_BASE = `
    SELECT
        s.IdSolicitud    AS idSolicitud,
        s.IdEstudiante   AS idEstudiante,
        e.Matricula      AS matricula,
        e.Nombre         AS nombreEstudiante,
        s.IdServicio     AS idServicio,
        sv.NombreServicio AS nombreServicio,
        s.FechaSolicitud AS fechaSolicitud,
        s.Estado         AS estado
    FROM dbo.Solicitudes s
    INNER JOIN dbo.Estudiantes e ON e.IdEstudiante = s.IdEstudiante
    INNER JOIN dbo.Servicios sv  ON sv.IdServicio  = s.IdServicio`;

export const listarSolicitudes = async ({ estado = null, idEstudiante = null } = {}) => {
    const pool = obtenerPoolSql();
    const resultado = await pool.request()
        .input("estado", sql.VarChar(20), estado)
        .input("idEstudiante", sql.Int, idEstudiante)
        .query(`
            ${SELECT_BASE}
            WHERE (@estado IS NULL OR s.Estado = @estado)
              AND (@idEstudiante IS NULL OR s.IdEstudiante = @idEstudiante)
            ORDER BY s.FechaSolicitud DESC, s.IdSolicitud DESC
        `);
    return resultado.recordset;
};

export const obtenerSolicitudPorId = async (id) => {
    const pool = obtenerPoolSql();
    const resultado = await pool.request()
        .input("id", sql.Int, id)
        .query(`${SELECT_BASE} WHERE s.IdSolicitud = @id`);
    return resultado.recordset[0] ?? null;
};

// La solicitud siempre nace "Pendiente" y con la fecha del servidor
export const crearSolicitud = async ({ idEstudiante, idServicio }) => {
    const pool = obtenerPoolSql();
    const resultado = await pool.request()
        .input("idEstudiante", sql.Int, idEstudiante)
        .input("idServicio", sql.Int, idServicio)
        .query(`
            INSERT INTO dbo.Solicitudes (IdEstudiante, IdServicio, FechaSolicitud, Estado)
            VALUES (@idEstudiante, @idServicio, SYSDATETIME(), 'Pendiente');
            SELECT CAST(SCOPE_IDENTITY() AS int) AS id;
        `);
    return obtenerSolicitudPorId(resultado.recordset[0].id);
};

export const cambiarEstadoSolicitud = async (id, estado) => {
    const pool = obtenerPoolSql();
    const resultado = await pool.request()
        .input("id", sql.Int, id)
        .input("estado", sql.VarChar(20), estado)
        .query(`UPDATE dbo.Solicitudes SET Estado = @estado WHERE IdSolicitud = @id`);
    if (resultado.rowsAffected[0] === 0) return null;
    return obtenerSolicitudPorId(id);
};
