// Error con codigo HTTP; el middleware manejarErrores ya sabe leer error.status
export class ErrorHttp extends Error {
    constructor(status, mensaje) {
        super(mensaje);
        this.name = "ErrorHttp";
        this.status = status;
    }
}
