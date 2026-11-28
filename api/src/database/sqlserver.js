import sql from "mssql";
import { sqlConfig } from "../config/sqlserver.js";

let pool = null;

export const conectarSqlServer = async () => {
    if (pool) {
        return pool;
    }

    const nuevoPool = new sql.ConnectionPool(sqlConfig);

    try {
        await nuevoPool.connect();
        await nuevoPool.request().query("SELECT 1 AS ok");
        pool = nuevoPool;
        console.log("Conexion a SQL Server exitosa");
        return pool;
    } catch (error) {
        await nuevoPool.close().catch(() => {});
        pool = null;
        throw error;
    }
};

export const obtenerPoolSql = () => {
    if (!pool) {
        throw new Error("SQL Server no está conectado");
    }
    return pool;
};

export const cerrarSqlServer = async () => {
    if (pool) {
        await pool.close();
        pool = null;
    }
};
