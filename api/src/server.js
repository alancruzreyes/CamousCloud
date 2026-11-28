import app from "./app.js";
import {env} from "./config/env.js"
import {
    conectarMongodb,
    cerrarMongoDB
} from "./database/conection.js"
import {
    conectarSqlServer,
    cerrarSqlServer
} from "./database/sqlserver.js"

const iniciarServidor = async() =>{
    try{
        await conectarMongodb();
        await conectarSqlServer();
        app.listen (env.port, () => {
            console.log(`CampusCloud API ejecutandose en http://localhost:${env.port}`)
        })
    }catch(error){
        console.error("No se pudo iniciar CampusCloud API:", error.message);
        await cerrarMongoDB();
        await cerrarSqlServer();
        process.exitCode = 1;
    }
}

iniciarServidor();
