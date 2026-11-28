//importa la dependencia instaladad
import dotenv from "dotenv"

//Carga las variables de el archivo .env a process.env 
dotenv.config();

const PORT = Number(process.env.PORT ?? 3000)

if (!Number.isInteger(PORT) || PORT  < 1 || PORT > 65535) {
    throw new Error("PORT debe de ser un puerto válido entre 1 y 65535")
}

//configuracion de mongoDB 
const MONGO_HOST = process.env.MONGO_HOST
const MONGO_PORT = Number(process.env.MONGO_PORT)
const MONGO_USER = process.env.MONGO_USER
const MONGO_PASSWORD = process.env.MONGO_PASSWORD
const MONGO_DATABASE = process.env.MONGO_DATABASE
const MONGO_AUTH_SOURCE = process.env.MONGO_AUTH_SOURCE

//validad que no flate niniguna variable 
if(
    !MONGO_HOST ||
    !MONGO_USER ||
    !MONGO_PORT ||
    !MONGO_PASSWORD ||
    !MONGO_DATABASE ||
    !MONGO_AUTH_SOURCE 
){
    throw new Error("Faltan variables de configuración de MongoDB");
}

if(
    !Number.isInteger(MONGO_PORT) ||
    MONGO_PORT < 1 ||
    MONGO_PORT >65535
){
    throw new Error("MONGO_PORT debe de ser un puerto valido");
}

//configuracion de SQL Server
const SQL_HOST = process.env.SQL_HOST
const SQL_PORT = Number(process.env.SQL_PORT)
const SQL_USER = process.env.SQL_USER
const SQL_PASSWORD = process.env.SQL_PASSWORD
const SQL_DATABASE = process.env.SQL_DATABASE

if(
    !SQL_HOST ||
    !SQL_PORT ||
    !SQL_USER ||
    !SQL_PASSWORD ||
    !SQL_DATABASE
){
    throw new Error("Faltan variables de configuración de SQL Server");
}

if(
    !Number.isInteger(SQL_PORT) ||
    SQL_PORT < 1 ||
    SQL_PORT > 65535
){
    throw new Error("SQL_PORT debe de ser un puerto valido");
}

export const env = {
    port: PORT, 
    mongo:{  
        host:MONGO_HOST,
        user:MONGO_USER ,
        port:MONGO_PORT,
        password:MONGO_PASSWORD,
        database:MONGO_DATABASE,
        authSource:MONGO_AUTH_SOURCE 
    },
    sql:{
        host:SQL_HOST,
        port:SQL_PORT,
        user:SQL_USER,
        password:SQL_PASSWORD,
        database:SQL_DATABASE
    }
}
