// backend/src/seed_cart_catalog.js
import dotenv from 'dotenv';
import { getDb, client } from './utils/mongo.js';

dotenv.config();

async function seedCartCatalog() {
  const db = getDb();
  const col = db.collection('cart_catalog');

  // 1) Limpiar la colección
  await col.deleteMany({});

  // 2) Traer productos existentes
  const products = await db.collection('products').find().toArray();

  // 3) Insertar documentos de tipo "product"
  for (const p of products) {
    await col.insertOne({
      docType: 'product',
      sc_id:   p._id.toString(),
      id:      p._id.toString(),
      name:    p.name,
      price:   p.price,
      category: p.category
    });
  }

  // 4) Crear algunos cartItems para el usuario 'u1'
  const userId = 'u1';
  await col.insertOne({
    docType:          'cartItem',
    sc_id:            `${userId}/${products[0]._id}`,
    userId,
    productId:        products[0]._id,
    quantity:         2,
    productSnapshot: {
      id:    products[0]._id.toString(),
      name:  products[0].name,
      price: products[0].price
    },
    addedAt: new Date()
  });
  await col.insertOne({
    docType:          'cartItem',
    sc_id:            `${userId}/${products[1]._id}`,
    userId,
    productId:        products[1]._id,
    quantity:         1,
    productSnapshot: {
      id:    products[1]._id.toString(),
      name:  products[1].name,
      price: products[1].price
    },
    addedAt: new Date()
  });

  console.log('✅ Cart catalog seed complete');
  await client.close();
}

seedCartCatalog().catch(err => {
  console.error(err);
  process.exit(1);
});
