import {MongoClient} from "mongodb";
import {env} from "../config/env.js";

let mongoClient = null;
let mongoDatabase = null;

export const conectarMongodb = async () => {
    if (mongoClient) {
        return mongoDatabase;
    }

    const {host, port, user, password, database, authSource} = env.mongo;
    const uri = `mongodb://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}/?authSource=${encodeURIComponent(authSource)}`;

    mongoClient = new MongoClient(uri);

    try {
        await mongoClient.connect();
        mongoDatabase = mongoClient.db(database);
        await mongoDatabase.command({ping: 1});
        return mongoDatabase;
    } catch (error) {
        await mongoClient.close();
        mongoClient = null;
        mongoDatabase = null;
        throw error;
    }
};

export const cerrarMongoDB = async () => {
    if (mongoClient) {
        await mongoClient.close();
        mongoClient = null;
        mongoDatabase = null;
    }
};

export const obtenerMongoDB = () => {
    if (!mongoDatabase) {
        throw new Error("MongoDB no está conectado");
    }

    return mongoDatabase;
};