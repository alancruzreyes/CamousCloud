import { env } from "./env.js";

// Configuracion del pool de conexiones de SQL Server (paquete mssql)
export const sqlConfig = {
    server: env.sql.host,
    port: env.sql.port,
    user: env.sql.user,
    password: env.sql.password,
    database: env.sql.database,
    connectionTimeout: 5000,
    requestTimeout: 15000,
    options: {
        encrypt: true,                // SQL Server 2022+ lo exige por defecto
        trustServerCertificate: true  // certificado autofirmado en servidor local
    },
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000
    }
};
