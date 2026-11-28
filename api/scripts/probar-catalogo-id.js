import {conectarMongoDB, cerrarMongoDB} from "../src/config/mongodb.js"
import { ObtenerCatalogo, ObtenerCatalogoPorId } from "../src/repositories/catalogo.repository.js"

const id = "6afe13d53ec679bee1648b5f";

try {
    await conectarMongoDB();
    const documento = await ObtenerCatalogoPorId(id);
    console.log("Resultado de la consulta");
    console.log(JSON.stringify(documento, null, 2));
} catch (error) {
    console.error("Error: ", error.message);
    process.exitCode = 1;
}
finally{
    await cerrarMongoDB();
}