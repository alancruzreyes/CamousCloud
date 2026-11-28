import sql from "mssql";
import { obtenerPoolSql } from "../database/sqlserver.js";

const COLUMNAS = `
    IdEstudiante AS idEstudiante,
    Matricula    AS matricula,
    Nombre       AS nombre,
    Correo       AS correo`;

export const listarEstudiantes = async () => {
    const pool = obtenerPoolSql();
    const resultado = await pool.request().query(
        `SELECT ${COLUMNAS} FROM dbo.Estudiantes ORDER BY IdEstudiante`
    );
    return resultado.recordset;
};

export const obtenerEstudiantePorId = async (id) => {
    const pool = obtenerPoolSql();
    const resultado = await pool.request()
        .input("id", sql.Int, id)
        .query(`SELECT ${COLUMNAS} FROM dbo.Estudiantes WHERE IdEstudiante = @id`);
    return resultado.recordset[0] ?? null;
};

export const crearEstudiante = async ({ matricula, nombre, correo }) => {
    const pool = obtenerPoolSql();
    const resultado = await pool.request()
        .input("matricula", sql.VarChar(20), matricula)
        .input("nombre", sql.NVarChar(100), nombre)
        .input("correo", sql.NVarChar(150), correo)
        .query(`
            INSERT INTO dbo.Estudiantes (Matricula, Nombre, Correo)
            VALUES (@matricula, @nombre, @correo);
            SELECT CAST(SCOPE_IDENTITY() AS int) AS id;
        `);
    return obtenerEstudiantePorId(resultado.recordset[0].id);
};

export const actualizarEstudiante = async (id, { matricula, nombre, correo }) => {
    const pool = obtenerPoolSql();
    const resultado = await pool.request()
        .input("id", sql.Int, id)
        .input("matricula", sql.VarChar(20), matricula)
        .input("nombre", sql.NVarChar(100), nombre)
        .input("correo", sql.NVarChar(150), correo)
        .query(`
            UPDATE dbo.Estudiantes
            SET Matricula = @matricula, Nombre = @nombre, Correo = @correo
            WHERE IdEstudiante = @id
        `);
    if (resultado.rowsAffected[0] === 0) return null;
    return obtenerEstudiantePorId(id);
};
