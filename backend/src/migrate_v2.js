// backend/src/migrate_v2.js
import dotenv from 'dotenv';
import { getDb, client } from './utils/mongo.js';

dotenv.config();

async function migrate() {
  const db = getDb();
  const products = db.collection('products');

  const result = await products.updateMany(
    { schemaVersion: { $lt: 2 } },
    { $set: { inStock: true, schemaVersion: 2 } }
  );
  console.log(`✅ Migrated ${result.modifiedCount} documents to v2.`);
  await client.close();
}

migrate().catch(err => {
  console.error(err);
  process.exit(1);
});
