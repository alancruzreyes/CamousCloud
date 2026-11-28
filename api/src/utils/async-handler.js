// Envuelve un controller async y manda cualquier error a next()
export const manejarAsync = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);
