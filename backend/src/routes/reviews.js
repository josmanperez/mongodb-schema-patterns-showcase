import express from 'express';
import { MongoClient, ObjectId } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();
const router = express.Router();
const client = new MongoClient(process.env.MONGO_URI);
await client.connect();
const db = client.db('ecommerce');
const products = db.collection('products');

router.post('/products/:id/reviews', async (req, res) => {
  const productId = new ObjectId(req.params.id);
  const { userId, rating } = req.body;
  const newReview = { userId, rating };

  const result = await products.findOneAndUpdate(
    { _id: productId }, // Etapa de filtro
    [
      // 1) Añade la nueva review al array
      { $set: { reviews: { $concatArrays: ['$reviews', [newReview]] } } },
      // 2) Recalcula el averageRating
      { $set: { averageRating: { $avg: '$reviews.rating' } } }
    ],
    { returnDocument: 'after' }
  );

  res.json(result.value);
});

export default router;
