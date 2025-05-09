// backend/src/utils/mongo.js
import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
dotenv.config();

const client = new MongoClient(process.env.MONGO_URI);
// Con top-level await conectamos una sola vez al importar este módulo
await client.connect();
const db = client.db('ecommerce');

/**
 * Devuelve la instancia de la DB tras la conexión.
 */
export function getDb() {
  return db;
}

export { client };