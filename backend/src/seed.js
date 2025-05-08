// backend/src/seed.js
import dotenv from 'dotenv';
import { MongoClient } from 'mongodb';

dotenv.config();

async function seed() {
  const client = new MongoClient(process.env.MONGO_URI);
  await client.connect();
  const db = client.db('ecommerce');
  const products = db.collection('products');

  // Borra datos previos
  await products.deleteMany({});

  // Inserta ejemplos con Attribute Pattern
  await products.insertMany([
    {
      name: 'T-Shirt Classic',
      price: 19.99,
      category: 'Clothing',
      attributes: [
        { key: 'size', value: 'M' },
        { key: 'color', value: 'blue' },
        { key: 'material', value: 'cotton' }
      ]
    },
    {
      name: 'Coffee Mug',
      price: 9.99,
      category: 'Kitchen',
      attributes: [
        { key: 'material', value: 'ceramic' },
        { key: 'capacity', value: '350ml' },
        { key: 'dishwasher_safe', value: true }
      ]
    }
  ]);

  console.log('✅ Seed complete');
  await client.close();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
