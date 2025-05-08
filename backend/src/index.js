import dotenv from 'dotenv';
import express from 'express';
import { MongoClient } from 'mongodb';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;
const client = new MongoClient(process.env.MONGO_URI);

// Conectar una sola vez al arrancar
await client.connect();
const db = client.db('ecommerce');

// Ruta correcta
app.get('/api/products', async (req, res) => {
  const products = await db.collection('products').find().toArray();
  res.json(products);
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
