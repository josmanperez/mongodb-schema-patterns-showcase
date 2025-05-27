// backend/src/seed_cart_catalog.js
import dotenv from 'dotenv';
import { getDb, client } from './utils/mongo.js';

dotenv.config();

async function seedCartCatalog() {
  const db = getDb();
  const col = db.collection('cart_catalog');

  // 1) Limpiar la colección
  await col.deleteMany({});

  // 2) Obtener un par de productos de ejemplo desde products
  const [p1, p2] = await db
    .collection('products')
    .find({}, { projection: { name:1, price:1 } })
    .limit(2)
    .toArray();

  // 3) Semilla de cartItems para usuario 'u1'
  const userId = 'u1';
  await col.insertMany([
    {
      docType:         'cartItem',
      sc_id:           `${userId}/${p1._id}`,
      userId,
      productId:       p1._id,
      quantity:        2,
      productSnapshot: { id: p1._id.toString(), name: p1.name, price: p1.price },
      addedAt:         new Date()
    },
    {
      docType:         'cartItem',
      sc_id:           `${userId}/${p2._id}`,
      userId,
      productId:       p2._id,
      quantity:        1,
      productSnapshot: { id: p2._id.toString(), name: p2.name, price: p2.price },
      addedAt:         new Date()
    }
  ]);

  console.log('✅ Cart catalog seed complete');
  await client.close();
}

seedCartCatalog().catch(err => {
  console.error(err);
  process.exit(1);
});
