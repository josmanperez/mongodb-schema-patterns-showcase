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

  // Inserta ejemplos con Attribute Pattern + Computed Pattern
  const initialProducts = [
    {
      name: 'T-Shirt Classic',
      price: 19.99,
      category: 'Clothing',
      attributes: [
        { key: 'size', value: 'M' },
        { key: 'color', value: 'blue' },
        { key: 'material', value: 'cotton' }
      ],
      reviews: [
        { userId: 'u1', rating: 5 },
        { userId: 'u2', rating: 4 }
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
      ],
      reviews: [
        { userId: 'u3', rating: 3 },
        { userId: 'u4', rating: 4 },
        { userId: 'u5', rating: 5 }
      ]
    }
  ];

  // Calcula averageRating antes de insertar
  const withAvg = initialProducts.map(p => {
    const sum = p.reviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = sum / p.reviews.length;
    return { ...p, averageRating: Number(avg.toFixed(2)) };
  });

  await products.insertMany(withAvg);

  console.log('✅ Seed complete');
  await client.close();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
