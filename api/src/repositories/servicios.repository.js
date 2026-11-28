import sql from "mssql";
import { obtenerPoolSql } from "../database/sqlserver.js";

const COLUMNAS = `
    IdServicio     AS idServicio,
    NombreServicio AS nombreServicio,
    Descripcion    AS descripcion,
    Activo         AS activo`;

// filtro: "activos" | "inactivos" | "todos"
export const listarServicios = async (filtro) => {
    const pool = obtenerPoolSql();

    let where = "";
    if (filtro === "activos") where = "WHERE Activo = 1";
    if (filtro === "inactivos") where = "WHERE Activo = 0";

    const resultado = await pool.request().query(
        `SELECT ${COLUMNAS} FROM dbo.Servicios ${where} ORDER BY IdServicio`
    );
    return resultado.recordset;
};

export const obtenerServicioPorId = async (id) => {
    const pool = obtenerPoolSql();
    const resultado = await pool.request()
        .input("id", sql.Int, id)
        .query(`SELECT ${COLUMNAS} FROM dbo.Servicios WHERE IdServicio = @id`);
    return resultado.recordset[0] ?? null;
};

export const crearServicio = async ({ nombreServicio, descripcion, activo }) => {
    const pool = obtenerPoolSql();
    const resultado = await pool.request()
        .input("nombre", sql.NVarChar(100), nombreServicio)
        .input("descripcion", sql.NVarChar(300), descripcion)
        .input("activo", sql.Bit, activo)
        .query(`
            INSERT INTO dbo.Servicios (NombreServicio, Descripcion, Activo)
            VALUES (@nombre, @descripcion, @activo);
            SELECT CAST(SCOPE_IDENTITY() AS int) AS id;
        `);
    return obtenerServicioPorId(resultado.recordset[0].id);
};

export const actualizarServicio = async (id, { nombreServicio, descripcion }) => {
    const pool = obtenerPoolSql();
    const resultado = await pool.request()
        .input("id", sql.Int, id)
        .input("nombre", sql.NVarChar(100), nombreServicio)
        .input("descripcion", sql.NVarChar(300), descripcion)
        .query(`
            UPDATE dbo.Servicios
            SET NombreServicio = @nombre, Descripcion = @descripcion
            WHERE IdServicio = @id
        `);
    if (resultado.rowsAffected[0] === 0) return null;
    return obtenerServicioPorId(id);
};

export const cambiarActivoServicio = async (id, activo) => {
    const pool = obtenerPoolSql();
    const resultado = await pool.request()
        .input("id", sql.Int, id)
        .input("activo", sql.Bit, activo)
        .query(`UPDATE dbo.Servicios SET Activo = @activo WHERE IdServicio = @id`);
    if (resultado.rowsAffected[0] === 0) return null;
    return obtenerServicioPorId(id);
};
