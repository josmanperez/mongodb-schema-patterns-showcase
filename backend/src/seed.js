// backend/src/seed.js
import dotenv from 'dotenv';
import { MongoClient } from 'mongodb';

dotenv.config();

async function seed() {
  const client = new MongoClient(process.env.MONGO_URI);
  await client.connect();
  const db = client.db('ecommerce');
  const productsCol = db.collection('products');
  const ordersCol   = db.collection('orders');

  // 1. Limpiar colecciones
  await productsCol.deleteMany({});
  await ordersCol.deleteMany({});

  // 2. Semilla de productos
  const initialProducts = [
    {
      name: 'T-Shirt Classic',
      price: 19.99,
      category: 'Clothing',
      schemaVersion: 1,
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
    },
    {
      name: 'Bluetooth Speaker',
      price: 49.99,
      category: 'Electronics',
      attributes: [
        { key: 'connectivity',   value: 'Bluetooth 5.0' },
        { key: 'batteryLife',    value: '12h' },
        { key: 'waterResistant', value: true }
      ],
      reviews: [
        { userId: 'u6', rating: 4 },
        { userId: 'u7', rating: 5 },
        { userId: 'u8', rating: 4 }
      ]
    },
    {
      name: 'Yoga Mat',
      schemaVersion: 1,
      price: 29.99,
      category: 'Sports',
      attributes: [
        { key: 'thickness', value: '6mm' },
        { key: 'material',  value: 'PVC' },
        { key: 'nonSlip',   value: true }
      ],
      reviews: [
        { userId: 'u9',  rating: 5 },
        { userId: 'u10', rating: 4 },
        { userId: 'u11', rating: 3 }
      ]
    }
  ];

  // Calcular averageRating e insertar productos
  const withAvg = initialProducts.map(p => {
    const sum = p.reviews.reduce((acc, r) => acc + r.rating, 0);
    return { 
      ...p, 
      averageRating: Number((sum / p.reviews.length).toFixed(2)) 
    };
  });

  const insertResult = await productsCol.insertMany(withAvg);
  const prodIds = insertResult.insertedIds; // { '0': ObjectId(...), '1': ObjectId(...) }

  // 3. Semilla de órdenes usando Extended Reference Pattern
  await ordersCol.insertMany([
    {
      orderId: 1001,
      product: {
        id:   prodIds['0'],
        name: withAvg[0].name,
        price: withAvg[0].price
      },
      quantity: 2
    },
    {
      orderId: 1002,
      product: {
        id:   prodIds['1'],
        name: withAvg[1].name,
        price: withAvg[1].price
      },
      quantity: 1
    }
  ]);

  console.log('✅ Seed complete');
  await client.close();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
