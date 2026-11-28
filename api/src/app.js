//importar express, que se instalo previamente
import express from "express";
//importar el router salud
import SaludRoutes from "./routes/salud.routes.js";
//importar el router de catalogos (MongoDB)
import CatalogoRoutes from "./routes/catalogo.routes.js";
//importar los routers de SQL Server
import EstudiantesRoutes from "./routes/estudiantes.routes.js";
import ServiciosRoutes from "./routes/servicios.routes.js";
import SolicitudesRoutes from "./routes/solicitudes.routes.js";
import { manejarErrores } from "./middlewares/error.middleware.js";

// crea una aplicación express, a partir de este objeto 
//se podra configurar rutas y middlewares
const app = express();

//Agrega un middleware que permite interpretar cuerpos JSON de las peticiones HTTP
app.use(express.json());

//registrar la ruta 
app.use(SaludRoutes);
app.use(CatalogoRoutes);
app.use(EstudiantesRoutes);
app.use(ServiciosRoutes);
app.use(SolicitudesRoutes);
// middleware
app.use(manejarErrores);

export default app;
